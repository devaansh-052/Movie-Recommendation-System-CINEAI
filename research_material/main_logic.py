"""Runnable map of CineAI's *existing* recommendation flow.

This is a research companion, not a module imported by the application. It
calls the same model classes and fallback helpers that backend/main.py uses;
the scoring implementation remains in backend/recommender.py and the offline
model build remains in backend/train.py.

Examples from the repository root:
    python research_material/main_logic.py --mode local --movie-id 557 --count 5
    python research_material/main_logic.py --mode home --count 5
    python research_material/main_logic.py --mode detail --movie-id 557 --count 5

"detail" contacts TMDB when a backend access token is configured. No token
value is printed. Local and home modes use saved model artifacts only.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


# Let this file import the real backend code without changing application files.
BACKEND_DIR = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(BACKEND_DIR))

import main as api  # noqa: E402  # FastAPI service and its shared model objects


def load_saved_model() -> None:
    """Load movies_clean.pkl and content_matrix.npz, as FastAPI does at startup."""
    api.load_models()
    if api.content_rec is None or api.trending_rec is None or api.hybrid_rec is None:
        raise RuntimeError("Saved local model is missing; see backend/train.py.")


def local_similar_movies(movie_id: int, count: int) -> list[dict[str, Any]]:
    """Use the real ID-aligned TF-IDF cosine and metadata reranker.

    ContentRecommender.similar performs source-ID lookup, cosine candidate
    selection, genre/title/company/director reranking, the genre safeguard,
    and final score sorting. Its implementation is backend/recommender.py.
    """
    assert api.content_rec is not None
    return api.content_rec.similar(movie_id=movie_id, n=count)


def homepage_movies(count: int, genre_ids: list[int] | None) -> list[dict[str, Any]]:
    """Use the real static trend-score feed, optionally filtered by genre.

    Despite the API name, this path does not read a user profile, watchlist,
    feedback log, or personal ratings.
    """
    assert api.hybrid_rec is not None
    return api.hybrid_rec.personalized(n=count, genre_filter=genre_ids, page=1)


def detail_page_movies(movie_id: int, count: int) -> dict[str, Any]:
    """Follow the same first-nonempty waterfall as backend/main.py.

    1. TMDB recommendations (or a valid per-movie cache entry).
    2. TMDB similar movies if recommendations are empty/failed. Both are
       handled by TmdbRecommendationService.get.
    3. Locally trained TF-IDF content recommendations.
    4. Same-genre candidates sorted by saved trending_score.
    5. No recommendations (the FastAPI route returns HTTP 404 here).
    """
    assert api.tmdb_rec is not None
    source, results = api.tmdb_rec.get(movie_id, n=count)
    if results:
        return {"tmdb_id": movie_id, "source": source, "results": results}

    results = api._local_content_fallback(movie_id, count)
    if results:
        api.tmdb_rec.cache(movie_id, "local_content", results)
        return {"tmdb_id": movie_id, "source": "local_content", "results": results}

    results = api._same_genre_popular_fallback(movie_id, count)
    if results:
        api.tmdb_rec.cache(movie_id, "same_genre_popular", results)
        return {"tmdb_id": movie_id, "source": "same_genre_popular", "results": results}

    return {"tmdb_id": movie_id, "source": "none", "results": []}


def summarize_items(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Print only essential fields; avoid full plot text in terminal output."""
    return [
        {
            "rank": index,
            "id": item.get("movie", item).get("id"),
            "title": item.get("movie", item).get("title"),
            **({"score": item["score"]} if "score" in item else {}),
            **({"reason": item["reason"]} if "reason" in item else {}),
        }
        for index, item in enumerate(items, 1)
    ]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mode", choices=("local", "home", "detail"), default="local")
    parser.add_argument("--movie-id", type=int, help="TMDB ID; required for local/detail")
    parser.add_argument("--count", type=int, default=5)
    parser.add_argument("--genre", type=int, action="append", help="TMDB genre ID; home mode only")
    args = parser.parse_args()

    if args.count < 1 or args.count > 20:
        parser.error("--count must be from 1 to 20")
    if args.mode != "home" and (args.movie_id is None or args.movie_id <= 0):
        parser.error("--movie-id must be positive for local/detail mode")

    load_saved_model()
    if args.mode == "local":
        payload = {
            "mode": "local_content",
            "movie_id": args.movie_id,
            "results": summarize_items(local_similar_movies(args.movie_id, args.count)),
        }
    elif args.mode == "home":
        payload = {
            "mode": "homepage_static_score",
            "genre_ids": args.genre,
            "results": summarize_items(homepage_movies(args.count, args.genre)),
        }
    else:
        detail = detail_page_movies(args.movie_id, args.count)
        payload = {
            "mode": "detail_waterfall",
            "movie_id": args.movie_id,
            "source": detail["source"],
            "results": summarize_items(detail["results"]),
        }
    print(json.dumps(payload, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
