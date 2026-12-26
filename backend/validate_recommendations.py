"""Repeatable quality checks against representative movies in the real dataset."""

import os
import sys

import pandas as pd

from recommender import ContentRecommender, _metadata_set


MODELS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'models')

# These are validation inputs only, never model rules or expected-title lists.
# They cover superhero, horror, romance, animation, sci-fi, crime, comedy, and thriller content.
VALIDATION_MOVIE_IDS = (557, 419430, 597, 862, 157336, 603, 238, 8363, 27205, 550)


def is_relevant(source_genres: set[str], recommendation: dict) -> bool:
    movie = recommendation['movie']
    recommendation_genres = {genre.lower() for genre in movie.get('genre_names', [])}
    reason = recommendation.get('reason', '').lower()
    return bool(source_genres.intersection(recommendation_genres)) or any(
        signal in reason for signal in ('franchise/title', 'production company')
    )


def main() -> int:
    dataframe = pd.read_pickle(os.path.join(MODELS_DIR, 'movies_clean.pkl'))
    recommender = ContentRecommender(dataframe)
    rows_by_id = dataframe.set_index('id')
    failures: list[str] = []

    for movie_id in VALIDATION_MOVIE_IDS:
        if movie_id not in rows_by_id.index:
            failures.append(f'Missing validation movie ID {movie_id}')
            continue
        source = rows_by_id.loc[movie_id]
        recommendations = recommender.similar(movie_id, n=10)
        recommendation_ids = [item['movie']['id'] for item in recommendations]
        source_genres = _metadata_set(source['genres'])
        relevance_ratio = (
            sum(is_relevant(source_genres, item) for item in recommendations) / len(recommendations)
            if recommendations else 0.0
        )
        titles = ', '.join(item['movie']['title'] for item in recommendations[:3])
        print(f"{source['title']} [{source['genres']}] -> {relevance_ratio:.0%} relevant: {titles}")

        if movie_id in recommendation_ids:
            failures.append(f'{source["title"]}: selected movie appeared in its own results')
        if len(recommendation_ids) != len(set(recommendation_ids)):
            failures.append(f'{source["title"]}: duplicate recommendation IDs returned')
        if len(recommendations) < 5:
            failures.append(f'{source["title"]}: returned fewer than five recommendations')
        if relevance_ratio < 0.8:
            failures.append(f'{source["title"]}: relevance ratio {relevance_ratio:.0%} is below 80%')

    if failures:
        print('\nFAILED')
        print('\n'.join(f'- {failure}' for failure in failures))
        return 1
    print('\nPASS: all representative recommendation checks succeeded.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
