"""TMDB-compatible source snapshot for the movie analytics pipeline.

The source boundary is deliberately isolated in this module. It can be
replaced with a live TMDB request without changing transformation or warehouse
code. The included records make the pipeline reproducible during presentation.
"""

from __future__ import annotations

from copy import deepcopy
from typing import Any


TMDB_MOVIES: list[dict[str, Any]] = [
    {
        "id": 101,
        "title": "Nebula Run",
        "release_date": "2024-05-17",
        "original_language": "en",
        "genres": [{"id": 878, "name": "Science Fiction"}, {"id": 28, "name": "Action"}],
        "runtime": 118,
        "budget": 115_000_000,
        "revenue": 382_400_000,
        "vote_average": 7.8,
        "vote_count": 4_260,
        "popularity": 324.7,
    },
    {
        "id": 102,
        "title": "Paper Kingdom",
        "release_date": "2023-10-02",
        "original_language": "en",
        "genres": [{"id": 18, "name": "Drama"}],
        "runtime": 104,
        "budget": 18_000_000,
        "revenue": 74_200_000,
        "vote_average": 8.1,
        "vote_count": 2_138,
        "popularity": 92.4,
    },
    {
        "id": 103,
        "title": "Monsoon Letters",
        "release_date": "2025-01-24",
        "original_language": "hi",
        "genres": [{"id": 10749, "name": "Romance"}, {"id": 18, "name": "Drama"}],
        "runtime": 129,
        "budget": 7_500_000,
        "revenue": 29_900_000,
        "vote_average": 7.3,
        "vote_count": 880,
        "popularity": 146.2,
    },
    {
        "id": 104,
        "title": "The Last Frame",
        "release_date": "2022-07-08",
        "original_language": "fr",
        "genres": [{"id": 9648, "name": "Mystery"}, {"id": 53, "name": "Thriller"}],
        "runtime": 111,
        "budget": 12_000_000,
        "revenue": 46_600_000,
        "vote_average": 7.6,
        "vote_count": 1_401,
        "popularity": 61.9,
    },
    # Intentional duplicate: the transformation keeps the more complete record.
    {
        "id": 101,
        "title": "Nebula Run",
        "release_date": "2024-05-17",
        "original_language": "en",
        "genres": [{"id": 878, "name": "Science Fiction"}, {"id": 28, "name": "Action"}],
        "runtime": 118,
        "budget": 115_000_000,
        "revenue": 382_400_000,
        "vote_average": 7.8,
        "vote_count": 4_259,
        "popularity": 319.3,
    },
    # Intentional bad record: it exercises the reject path in the ETL log.
    {
        "id": 105,
        "title": "Unreleased Test Film",
        "release_date": "not-a-date",
        "original_language": "en",
        "genres": [],
        "runtime": -5,
        "budget": 0,
        "revenue": 0,
        "vote_average": 12.2,
        "vote_count": 0,
        "popularity": 1.0,
    },
]


def fetch_tmdb_movies() -> list[dict[str, Any]]:
    """Return a copy so transform steps cannot mutate the source payload."""
    return deepcopy(TMDB_MOVIES)
