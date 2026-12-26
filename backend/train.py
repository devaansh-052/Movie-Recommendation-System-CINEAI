"""
CineAI Recommendation Engine

Builds a reproducible, ID-aligned content model from TMDB_all_movies.csv.
The sparse matrix is queried at request time, avoiding a stale precomputed
top-N list and allowing the recommender to apply relevance safeguards.
"""

import os
import re
import pickle
import time
from collections import Counter

import numpy as np
import pandas as pd
from scipy.sparse import save_npz
from sklearn.feature_extraction.text import TfidfVectorizer


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_PATH = os.path.join(BASE_DIR, '..', 'TMDB_all_movies.csv')
MODELS_DIR = os.path.join(BASE_DIR, 'models')
os.makedirs(MODELS_DIR, exist_ok=True)

MIN_VOTES = 10
MAX_FEATURES = 35_000
TITLE_TOKEN_MAX_DOCUMENTS = 350
TITLE_STOP_WORDS = {
    'a', 'an', 'and', 'at', 'for', 'from', 'in', 'of', 'on', 'part', 'the',
    'to', 'with', 'movie', 'film', 'story', 'return', 'returns', 'revenge',
}


def clean_text(value: object) -> str:
    """Normalise text deterministically without turning nulls into tokens."""
    if not isinstance(value, str):
        return ''
    return re.sub(r'[^a-zA-Z0-9\s]', ' ', value).lower().strip()


def split_metadata(value: object) -> list[str]:
    """Read the dataset's comma-separated metadata fields safely."""
    if not isinstance(value, str):
        return []
    return [item.strip() for item in value.split(',') if item and item.strip()]


def metadata_tokens(value: object, prefix: str) -> list[str]:
    tokens = []
    for item in split_metadata(value):
        normalised = '_'.join(clean_text(item).split())
        if normalised:
            tokens.append(f'{prefix}_{normalised}')
    return tokens


def raw_title_tokens(title: object) -> list[str]:
    return [
        token for token in clean_text(title).split()
        if len(token) >= 3 and token not in TITLE_STOP_WORDS
    ]


def build_title_tokens(title: object, title_counts: Counter[str]) -> list[str]:
    """
    Preserve distinctive title/franchise signals (e.g. spider-man) while
    excluding high-frequency words such as "man" that would create noise.
    """
    raw_tokens = raw_title_tokens(title)
    unique_tokens = [
        f'title_{token}' for token in raw_tokens
        if title_counts[token] <= TITLE_TOKEN_MAX_DOCUMENTS
    ]
    if len(raw_tokens) >= 2:
        unique_tokens.append(f'title_phrase_{"_".join(raw_tokens[:2])}')
    return unique_tokens


def build_weighted_features(row: pd.Series) -> str:
    """
    Construct an explainable weighted feature document.

    Genre, distinctive title/franchise, and production-company metadata carry
    stronger signals than free text. Overview/tagline retain semantic recall.
    Cast is deliberately excluded: this dataset's cast order is not billing
    order, and the previous model over-weighted incidental crew/minor names.
    """
    genres = metadata_tokens(row.get('genres'), 'genre')
    title_tokens = [token for token in str(row.get('title_tokens') or '').split('|') if token]
    companies = metadata_tokens(row.get('production_companies'), 'company')
    directors = metadata_tokens(row.get('director'), 'director')
    overview = clean_text(row.get('overview'))
    tagline = clean_text(row.get('tagline'))

    parts = (
        genres * 8
        + title_tokens * 7
        + companies * 4
        + directors * 2
        + [overview, tagline]
    )
    return ' '.join(part for part in parts if part)


def weighted_rating(df: pd.DataFrame, percentile: float = 0.7) -> pd.Series:
    votes = df['vote_count']
    rating = df['vote_average']
    minimum_votes = votes.quantile(percentile)
    average_rating = rating.mean()
    return (votes / (votes + minimum_votes)) * rating + (minimum_votes / (votes + minimum_votes)) * average_rating


def main() -> None:
    started_at = time.time()
    print(f'[1/5] Loading TMDB dataset from {CSV_PATH} ...')
    df = pd.read_csv(
        CSV_PATH,
        usecols=[
            'id', 'title', 'overview', 'tagline', 'genres', 'cast', 'director',
            'production_companies', 'vote_average', 'vote_count', 'imdb_rating',
            'imdb_votes', 'popularity', 'release_date', 'poster_path', 'runtime',
            'original_language', 'status',
        ],
        low_memory=False,
    )

    print('[2/5] Cleaning and validating stable TMDB IDs ...')
    for column in ('vote_average', 'vote_count', 'imdb_rating', 'imdb_votes', 'popularity', 'runtime'):
        df[column] = pd.to_numeric(df[column], errors='coerce').fillna(0)
    df['id'] = pd.to_numeric(df['id'], errors='coerce')
    df = df.dropna(subset=['id', 'title']).copy()
    df['id'] = df['id'].astype(int)
    df = df[df['vote_count'] >= MIN_VOTES].copy()
    df = df[df['status'].fillna('').str.lower() == 'released'].copy()
    df = df.drop_duplicates(subset='id').sort_values('id').reset_index(drop=True)
    if not df['id'].is_unique:
        raise ValueError('Training dataset contains duplicate movie IDs after cleaning.')
    print(f'      {len(df):,} released titles with unique TMDB IDs')

    print('[3/5] Engineering weighted content features ...')
    title_counts = Counter(token for title in df['title'] for token in raw_title_tokens(title))
    df['title_tokens'] = df['title'].map(lambda title: '|'.join(build_title_tokens(title, title_counts)))
    df['combined_features'] = df.apply(build_weighted_features, axis=1)

    df['wr_score'] = weighted_rating(df)
    release_dates = pd.to_datetime(df['release_date'], errors='coerce')
    current_year = pd.Timestamp.now().year
    df['year'] = release_dates.dt.year.fillna(2000).astype(int)
    df['recency'] = (df['year'] - 1900) / max(current_year - 1900, 1)
    df['popularity_norm'] = df['popularity'] / max(float(df['popularity'].max()), 1.0)
    df['trending_score'] = (
        0.5 * df['wr_score'] / max(float(df['wr_score'].max()), 1.0)
        + 0.3 * df['popularity_norm']
        + 0.2 * df['recency']
    )

    print('[4/5] Fitting sparse TF-IDF matrix ...')
    vectorizer = TfidfVectorizer(
        max_features=MAX_FEATURES,
        ngram_range=(1, 2),
        min_df=2,
        strip_accents='unicode',
    )
    content_matrix = vectorizer.fit_transform(df['combined_features'])
    print(f'      Matrix shape: {content_matrix.shape}')
    save_npz(os.path.join(MODELS_DIR, 'content_matrix.npz'), content_matrix)
    with open(os.path.join(MODELS_DIR, 'content_vectorizer.pkl'), 'wb') as vectorizer_file:
        pickle.dump(vectorizer, vectorizer_file, protocol=4)

    print('[5/5] Saving ID-aligned movie metadata ...')
    keep_columns = [
        'id', 'title', 'overview', 'tagline', 'genres', 'cast', 'director',
        'production_companies', 'title_tokens', 'vote_average', 'vote_count',
        'imdb_rating', 'popularity', 'release_date', 'poster_path', 'runtime',
        'original_language', 'wr_score', 'trending_score', 'year',
    ]
    df[keep_columns].to_pickle(os.path.join(MODELS_DIR, 'movies_clean.pkl'))

    elapsed = time.time() - started_at
    print(f'\n[DONE] Training complete in {elapsed:.1f}s')
    print(f'       IDs and matrix rows are aligned: {len(df):,}')


if __name__ == '__main__':
    main()
