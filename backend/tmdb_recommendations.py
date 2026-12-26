"""TMDB recommendation ingestion, normalization, and per-movie caching."""

from __future__ import annotations

import json
import os
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Literal
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen


TMDB_API_BASE = "https://api.themoviedb.org/3"
DEFAULT_CACHE_SECONDS = 10 * 60


def _read_dotenv_value(name: str) -> str:
    """Read the existing project .env without adding a dotenv dependency."""
    env_path = Path(__file__).resolve().parent.parent / ".env"
    if not env_path.exists():
        return ""

    for line in env_path.read_text(encoding="utf-8").splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#") or "=" not in stripped:
            continue
        key, value = stripped.split("=", 1)
        if key.strip() == name:
            return value.strip().strip('"').strip("'")
    return ""


def get_tmdb_access_token() -> str:
    """Support a server-only variable while remaining compatible with this app's .env."""
    return (
        os.getenv("TMDB_READ_ACCESS_TOKEN", "")
        or os.getenv("VITE_TMDB_READ_ACCESS_TOKEN", "")
        or _read_dotenv_value("TMDB_READ_ACCESS_TOKEN")
        or _read_dotenv_value("VITE_TMDB_READ_ACCESS_TOKEN")
    )


@dataclass(frozen=True)
class CachedRecommendations:
    expires_at: float
    source: str
    results: list[dict[str, Any]]


class TmdbRecommendationService:
    """Small, in-memory, movie-ID keyed cache around TMDB's recommendation graph."""

    def __init__(self, access_token: str | None = None, cache_seconds: int = DEFAULT_CACHE_SECONDS):
        self.access_token = access_token if access_token is not None else get_tmdb_access_token()
        self.cache_seconds = cache_seconds
        self._cache: dict[int, CachedRecommendations] = {}

    @staticmethod
    def _normalize_movie(raw: dict[str, Any]) -> dict[str, Any] | None:
        try:
            tmdb_id = int(raw.get("id"))
        except (TypeError, ValueError):
            return None
        if tmdb_id <= 0:
            return None

        title = raw.get("title") or raw.get("original_title")
        if not isinstance(title, str) or not title.strip():
            return None

        return {
            # CineAI uses TMDB IDs as Movie.id. Keep tmdb_id explicit so this
            # contract remains safe if internal IDs are introduced later.
            "id": tmdb_id,
            "tmdb_id": tmdb_id,
            "title": title.strip(),
            "original_title": raw.get("original_title") or title.strip(),
            "overview": raw.get("overview") or "",
            "poster_path": raw.get("poster_path") or None,
            "backdrop_path": raw.get("backdrop_path") or None,
            "release_date": raw.get("release_date") or "",
            "vote_average": float(raw.get("vote_average") or 0),
            "vote_count": int(raw.get("vote_count") or 0),
            "popularity": float(raw.get("popularity") or 0),
            "genre_ids": [int(genre_id) for genre_id in raw.get("genre_ids", []) if isinstance(genre_id, int)],
            "original_language": raw.get("original_language") or "",
        }

    def _request_results(self, tmdb_id: int, endpoint: Literal["recommendations", "similar"]) -> list[dict[str, Any]]:
        if not self.access_token:
            raise RuntimeError("TMDB access token is not configured for the CineAI backend.")

        query = urlencode({"language": "en-US", "page": 1})
        request = Request(
            f"{TMDB_API_BASE}/movie/{tmdb_id}/{endpoint}?{query}",
            headers={"Authorization": f"Bearer {self.access_token}", "Accept": "application/json"},
        )
        payload: dict[str, Any] | None = None
        last_error: Exception | None = None
        for attempt in range(2):
            try:
                with urlopen(request, timeout=10) as response:
                    payload = json.loads(response.read().decode("utf-8"))
                break
            except HTTPError as error:
                # Retrying an invalid ID or rejected request is not useful.
                raise RuntimeError(f"TMDB {endpoint} request failed for {tmdb_id}: {error}") from error
            except (URLError, TimeoutError, json.JSONDecodeError) as error:
                last_error = error
                if attempt == 0:
                    time.sleep(0.35)

        if payload is None:
            raise RuntimeError(f"TMDB {endpoint} request failed for {tmdb_id}: {last_error}") from last_error

        raw_results = payload.get("results", [])
        return [movie for movie in raw_results if isinstance(movie, dict)]

    def _filter_and_normalize(self, tmdb_id: int, raw_results: list[dict[str, Any]], n: int) -> list[dict[str, Any]]:
        seen_tmdb_ids = {tmdb_id}
        ordered: list[dict[str, Any]] = []
        with_posters: list[dict[str, Any]] = []

        # Keep TMDB's response order. Missing-poster entries can be skipped
        # only when there are enough poster-backed results to fill the rail.
        for raw_movie in raw_results:
            movie = self._normalize_movie(raw_movie)
            if not movie or movie["tmdb_id"] in seen_tmdb_ids:
                continue
            seen_tmdb_ids.add(movie["tmdb_id"])
            ordered.append(movie)
            if movie["poster_path"]:
                with_posters.append(movie)

        return with_posters[:n] if len(with_posters) >= n else ordered[:n]

    def get(self, tmdb_id: int, n: int = 18) -> tuple[str, list[dict[str, Any]]]:
        if tmdb_id <= 0:
            raise ValueError("tmdb_id must be positive")
        n = max(1, min(n, 20))

        cached = self._cache.get(tmdb_id)
        if cached and cached.expires_at > time.monotonic():
            return cached.source, cached.results[:n]

        source = "recommendations"
        try:
            raw_results = self._request_results(tmdb_id, "recommendations")
            results = self._filter_and_normalize(tmdb_id, raw_results, n)
        except RuntimeError:
            raw_results = []
            results = []

        if not results:
            source = "similar"
            try:
                raw_results = self._request_results(tmdb_id, "similar")
                results = self._filter_and_normalize(tmdb_id, raw_results, n)
            except RuntimeError:
                results = []

        if results:
            self.cache(tmdb_id, source, results)
        return source, results

    def cache(self, tmdb_id: int, source: str, results: list[dict[str, Any]]) -> None:
        """Cache a normalized fallback too, always under its own TMDB ID."""
        if not results:
            return
        self._cache[tmdb_id] = CachedRecommendations(
            expires_at=time.monotonic() + self.cache_seconds,
            source=source,
            results=results,
        )
