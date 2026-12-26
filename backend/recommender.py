"""CineAI recommendation classes loaded by the FastAPI service."""

import os
from typing import Optional

import numpy as np
import pandas as pd
from scipy.sparse import load_npz


MODELS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'models')


def _metadata_set(value: object, separator: str = ',') -> set[str]:
    if not isinstance(value, str):
        return set()
    return {item.strip().lower() for item in value.split(separator) if item and item.strip()}


def _genre_names(value: object) -> list[str]:
    if not isinstance(value, str):
        return []
    return [item.strip() for item in value.split(',') if item and item.strip()]


def _as_float(value: object) -> float:
    try:
        return float(value) if pd.notna(value) else 0.0
    except (TypeError, ValueError):
        return 0.0


def _as_int(value: object) -> int:
    return int(_as_float(value))


def _build_recommendation_result(
    movie: dict,
    score: float,
    rank: int,
    algorithm: str,
    confidence: float,
    reason: str,
) -> dict:
    """Map cleaned dataframe data to the frontend's recommendation contract."""
    return {
        'movie': {
            'id': int(movie.get('id', 0)),
            'title': str(movie.get('title', '')),
            'overview': str(movie.get('overview', '') or ''),
            'poster_path': movie.get('poster_path') or None,
            'backdrop_path': None,
            'release_date': str(movie.get('release_date', '') or '')[:10],
            'vote_average': _as_float(movie.get('vote_average')),
            'vote_count': _as_int(movie.get('vote_count')),
            'popularity': _as_float(movie.get('popularity')),
            'genre_ids': [],
            'genre_names': _genre_names(movie.get('genres', '')),
            'original_language': str(movie.get('original_language', 'en') or 'en'),
        },
        'score': round(max(0.0, min(float(score), 1.0)) * 100, 2),
        'rank': rank,
        'algorithm': algorithm,
        'confidence': round(max(0.0, min(float(confidence), 1.0)), 4),
        'reason': reason,
    }


GENRE_MAP = {
    28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
    80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
    14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
    9648: 'Mystery', 10749: 'Romance', 878: 'Science Fiction',
    10770: 'TV Movie', 53: 'Thriller', 10752: 'War', 37: 'Western',
}


class ContentRecommender:
    """
    ID-aligned hybrid content recommender.

    The model maps real TMDB IDs to dataframe rows before using the sparse
    matrix. It then re-ranks cosine candidates with actual genre, distinctive
    title/franchise, production-company, and director signals.
    """

    def __init__(self, movies_df: pd.DataFrame):
        matrix_path = os.path.join(MODELS_DIR, 'content_matrix.npz')
        if not os.path.exists(matrix_path):
            raise FileNotFoundError(f'Model file not found: {matrix_path}. Run python train.py first.')

        print('[ContentRecommender] Loading ID-aligned content matrix ...')
        self.matrix = load_npz(matrix_path).tocsr()
        self.df = movies_df.reset_index(drop=True).copy()
        if len(self.df) != self.matrix.shape[0]:
            raise ValueError('movies_clean.pkl and content_matrix.npz have different row counts. Retrain the model.')
        if not self.df['id'].is_unique:
            raise ValueError('movies_clean.pkl contains duplicate movie IDs. Retrain the model.')

        self.id_to_index = {int(movie_id): index for index, movie_id in enumerate(self.df['id'])}
        self.records = self.df.to_dict(orient='records')
        self.genre_sets = [_metadata_set(value) for value in self.df['genres']]
        self.company_sets = [
            _metadata_set(value)
            for value in self.df.get('production_companies', pd.Series('', index=self.df.index))
        ]
        self.directors = [str(value).strip().lower() if isinstance(value, str) else '' for value in self.df['director']]
        self.title_token_sets = [
            _metadata_set(value, separator='|')
            for value in self.df.get('title_tokens', pd.Series('', index=self.df.index))
        ]
        print(f'[ContentRecommender] Loaded {len(self.id_to_index):,} stable movie-ID mappings')

    @staticmethod
    def _overlap(source: set[str], candidate: set[str]) -> float:
        if not source or not candidate:
            return 0.0
        return len(source.intersection(candidate)) / len(source)

    def _score_candidate(
        self,
        source_index: int,
        candidate_index: int,
        semantic_score: float,
    ) -> tuple[float, dict[str, float]]:
        genre_overlap = self._overlap(self.genre_sets[source_index], self.genre_sets[candidate_index])
        title_overlap = self._overlap(self.title_token_sets[source_index], self.title_token_sets[candidate_index])
        company_overlap = self._overlap(self.company_sets[source_index], self.company_sets[candidate_index])
        same_director = float(
            bool(self.directors[source_index])
            and self.directors[source_index] == self.directors[candidate_index]
        )

        # semantic_score is cosine similarity over the weighted TF-IDF document.
        # Genre/title terms receive explicit weight so weak overview wording or
        # incidental cast ordering cannot dominate clear thematic matches.
        final_score = (
            0.45 * semantic_score
            + 0.30 * genre_overlap
            + 0.20 * title_overlap
            + 0.08 * company_overlap
            + 0.04 * same_director
        )
        return min(final_score, 1.0), {
            'genre': genre_overlap,
            'title': title_overlap,
            'company': company_overlap,
            'director': same_director,
            'semantic': semantic_score,
        }

    def _reason(self, source_index: int, candidate_index: int, signals: dict[str, float]) -> str:
        reasons: list[str] = []
        shared_genres = sorted(self.genre_sets[source_index].intersection(self.genre_sets[candidate_index]))
        if shared_genres:
            reasons.append(f"Shared genres: {', '.join(shared_genres[:3])}")
        if signals['title'] > 0:
            reasons.append('Shared franchise/title signal')
        if signals['company'] > 0:
            reasons.append('Shared production company')
        if signals['director'] > 0:
            reasons.append('Same director')
        if not reasons and signals['semantic'] > 0:
            reasons.append('Similar overview and thematic metadata')
        return ' · '.join(reasons) or 'Related content metadata'

    def similar(self, movie_id: int, n: int = 10, movies_df: Optional[pd.DataFrame] = None) -> list[dict]:
        source_index = self.id_to_index.get(int(movie_id))
        if source_index is None:
            return []

        semantic_scores = self.matrix.getrow(source_index).dot(self.matrix.T).toarray().ravel()
        semantic_scores[source_index] = -np.inf
        candidate_count = min(len(semantic_scores) - 1, max(1_500, n * 100))
        candidate_indexes = np.argpartition(semantic_scores, -candidate_count)[-candidate_count:]

        ranked: list[tuple[float, int, dict[str, float]]] = []
        source_genres = self.genre_sets[source_index]
        for candidate_index in candidate_indexes:
            semantic_score = float(semantic_scores[candidate_index])
            if not np.isfinite(semantic_score) or semantic_score <= 0:
                continue
            final_score, signals = self._score_candidate(source_index, int(candidate_index), semantic_score)

            # Genre relevance safety: a no-overlap title is only retained when
            # actual franchise/title or production-company evidence exists.
            if source_genres and signals['genre'] == 0 and signals['title'] == 0 and signals['company'] == 0:
                continue
            ranked.append((final_score, int(candidate_index), signals))

        ranked.sort(key=lambda item: item[0], reverse=True)
        return [
            _build_recommendation_result(
                movie=self.records[candidate_index],
                score=final_score,
                rank=rank,
                algorithm='content',
                confidence=final_score,
                reason=self._reason(source_index, candidate_index, signals),
            )
            for rank, (final_score, candidate_index, signals) in enumerate(ranked[:n], 1)
        ]


class TrendingRecommender:
    def __init__(self, movies_df: pd.DataFrame):
        self.df = movies_df.copy()

    def trending(self, period: str = 'week', n: int = 20) -> list[dict]:
        df = self.df.copy()
        now = pd.Timestamp.now()
        cutoff = now - pd.Timedelta(days=90 if period == 'day' else 365 if period == 'week' else 365 * 3)
        df['release_dt'] = pd.to_datetime(df['release_date'], errors='coerce')
        recent = df[df['release_dt'] >= cutoff]
        if len(recent) < n:
            recent = df

        results = []
        for rank, (_, row) in enumerate(recent.nlargest(n, 'trending_score').iterrows(), 1):
            results.append(_build_recommendation_result(
                movie=row.to_dict(),
                score=_as_float(row.get('trending_score')),
                rank=rank,
                algorithm='trending',
                confidence=_as_float(row.get('trending_score')),
                reason=f"Trending in {', '.join(_genre_names(row.get('genres', ''))[:3]) or 'CineAI'}",
            ))
        return results


class HybridRecommender:
    """Homepage personalisation based on quality/trending signals and genre filters."""

    def __init__(self, content_rec: ContentRecommender, trending_rec: TrendingRecommender, movies_df: pd.DataFrame):
        self.content = content_rec
        self.trending = trending_rec
        self.df = movies_df

    def personalized(
        self,
        n: int = 20,
        genre_filter: Optional[list[int]] = None,
        page: int = 1,
    ) -> list[dict]:
        candidates = self.trending.trending(period='month', n=min(500, len(self.df)))
        if genre_filter:
            required_genres = {GENRE_MAP[genre_id].lower() for genre_id in genre_filter if genre_id in GENRE_MAP}
            candidates = [
                item for item in candidates
                if required_genres.intersection({genre.lower() for genre in item['movie'].get('genre_names', [])})
            ]
            if not candidates:
                fallback = self.df[
                    self.df['genres'].apply(
                        lambda value: bool(required_genres.intersection(_metadata_set(value)))
                    )
                ]
                candidates = [
                    _build_recommendation_result(
                        movie=row.to_dict(), score=_as_float(row['trending_score']), rank=rank,
                        algorithm='trending', confidence=_as_float(row['trending_score']),
                        reason=f"Matches your {', '.join(sorted(required_genres))} interest",
                    )
                    for rank, (_, row) in enumerate(fallback.nlargest(100, 'trending_score').iterrows(), 1)
                ]

        start = (page - 1) * n
        page_results = candidates[start:start + n]
        return [
            _build_recommendation_result(
                movie=item['movie'], score=_as_float(item['score']) / 100.0,
                rank=rank, algorithm='hybrid', confidence=min(0.98, _as_float(item['score']) / 100.0 + 0.1),
                reason=item['reason'],
            )
            for rank, item in enumerate(page_results, 1)
        ]
