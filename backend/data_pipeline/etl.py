"""Extract and transform functions for the movie analytics ETL pipeline."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date
from typing import Any

from tmdb_source import fetch_tmdb_movies


LANGUAGE_NAMES = {"en": "English", "fr": "French", "hi": "Hindi"}


@dataclass
class TransformResult:
    clean_rows: list[dict[str, Any]]
    rejected_rows: list[dict[str, Any]]
    duplicate_count: int


def extract_tmdb_movies() -> list[dict[str, Any]]:
    """Extract raw records from the isolated TMDB source boundary."""
    return fetch_tmdb_movies()


def _as_non_negative_int(value: Any, field: str) -> int:
    try:
        converted = int(value)
    except (TypeError, ValueError) as exc:
        raise ValueError(f"{field} must be an integer") from exc
    if converted < 0:
        raise ValueError(f"{field} cannot be negative")
    return converted


def _as_non_negative_float(value: Any, field: str) -> float:
    try:
        converted = float(value)
    except (TypeError, ValueError) as exc:
        raise ValueError(f"{field} must be numeric") from exc
    if converted < 0:
        raise ValueError(f"{field} cannot be negative")
    return converted


def _normalise_movie(raw: dict[str, Any]) -> dict[str, Any]:
    movie_id = _as_non_negative_int(raw.get("id"), "id")
    if movie_id == 0:
        raise ValueError("id must be positive")

    title = str(raw.get("title") or "").strip()
    if not title:
        raise ValueError("title is required")

    release_date = date.fromisoformat(str(raw.get("release_date") or ""))
    rating = _as_non_negative_float(raw.get("vote_average"), "vote_average")
    if rating > 10:
        raise ValueError("vote_average must be between 0 and 10")

    raw_genres = raw.get("genres") or []
    genres = [
        {"genre_id": _as_non_negative_int(item.get("id"), "genre id"), "genre_name": str(item.get("name") or "").strip()}
        for item in raw_genres
        if isinstance(item, dict) and str(item.get("name") or "").strip()
    ]
    if not genres:
        raise ValueError("at least one valid genre is required")

    language_code = str(raw.get("original_language") or "und").lower().strip()
    return {
        "movie_id": movie_id,
        "title": title,
        "release_date": release_date.isoformat(),
        "language_code": language_code,
        "language_name": LANGUAGE_NAMES.get(language_code, "Unknown"),
        "genres": genres,
        "runtime_minutes": _as_non_negative_int(raw.get("runtime"), "runtime"),
        "budget_usd": _as_non_negative_int(raw.get("budget"), "budget"),
        "revenue_usd": _as_non_negative_int(raw.get("revenue"), "revenue"),
        "average_rating": round(rating, 2),
        "vote_count": _as_non_negative_int(raw.get("vote_count"), "vote_count"),
        "popularity_score": round(_as_non_negative_float(raw.get("popularity"), "popularity"), 2),
    }


def clean_movies(raw_movies: list[dict[str, Any]]) -> TransformResult:
    """Validate and deduplicate raw records into the silver data contract."""
    accepted: dict[int, dict[str, Any]] = {}
    rejected_rows: list[dict[str, Any]] = []
    duplicate_count = 0

    for raw in raw_movies:
        try:
            clean = _normalise_movie(raw)
        except ValueError as exc:
            rejected_rows.append({"source_id": raw.get("id"), "reason": str(exc), "raw": raw})
            continue

        previous = accepted.get(clean["movie_id"])
        if previous is not None:
            duplicate_count += 1
            # Pick the record with the most votes: it is the fresher source snapshot.
            if clean["vote_count"] > previous["vote_count"]:
                accepted[clean["movie_id"]] = clean
        else:
            accepted[clean["movie_id"]] = clean

    return TransformResult(
        clean_rows=sorted(accepted.values(), key=lambda row: row["movie_id"]),
        rejected_rows=rejected_rows,
        duplicate_count=duplicate_count,
    )
