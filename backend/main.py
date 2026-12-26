"""
CineAI FastAPI Server
Matches the RTK Query endpoints defined in src/store/api/recommendationApi.ts
Run:  uvicorn main:app --reload --port 8004
"""

from __future__ import annotations

import os
import pickle
import pandas as pd
from typing import Any, Optional

from fastapi import FastAPI, HTTPException, Query, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from recommender import ContentRecommender, TrendingRecommender, HybridRecommender
from tmdb_recommendations import TmdbRecommendationService
import taste

# ─── Paths ────────────────────────────────────────────────────────────────────
MODELS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'models')

# ─── App ──────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="CineAI Recommendation API",
    description="Hybrid ML movie recommender backend for CineAI dashboard",
    version="1.0.0",
)

app.include_router(taste.router)

# Allow calls from the Vite dev server on port 5173
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── In-memory stores ─────────────────────────────────────────────────────────
_feedback_log: list[dict] = []
_ratings_log:  list[dict] = []

# ─── Startup: load models ────────────────────────────────────────────────────
movies_df: pd.DataFrame = pd.DataFrame()
content_rec:  Optional[ContentRecommender]  = None
trending_rec: Optional[TrendingRecommender] = None
hybrid_rec:   Optional[HybridRecommender]   = None
tmdb_rec: Optional[TmdbRecommendationService] = None


@app.on_event("startup")
def load_models():
    global movies_df, content_rec, trending_rec, hybrid_rec, tmdb_rec

    # This service has its own short-lived cache keyed by TMDB ID. It is
    # intentionally separate from the local experimentation/personalization model.
    tmdb_rec = TmdbRecommendationService()

    clean_path = os.path.join(MODELS_DIR, 'movies_clean.pkl')
    if not os.path.exists(clean_path):
        print("⚠️  Model files not found. Run  python train.py  first.")
        return

    print("[startup] Loading movies_clean.pkl ...")
    movies_df = pd.read_pickle(clean_path)
    print(f"[startup] {len(movies_df):,} movies loaded")

    content_rec  = ContentRecommender(movies_df)
    trending_rec = TrendingRecommender(movies_df)
    hybrid_rec   = HybridRecommender(content_rec, trending_rec, movies_df)
    taste.initialise(content_rec)
    print("[startup] All recommenders ready - OK")


# ─── Pydantic Schemas ────────────────────────────────────────────────────────
class RateBody(BaseModel):
    review: Optional[str] = None


# ─── Health ───────────────────────────────────────────────────────────────────
@app.get("/health")
def health():
    return {
        "status": "ok",
        "movies_loaded": len(movies_df),
        "models_ready": hybrid_rec is not None,
        "tmdb_recommendations_configured": bool(tmdb_rec and tmdb_rec.access_token),
    }


# ─── Personalized Recommendations ────────────────────────────────────────────
@app.get("/api/v1/recommendations/personalized")
def get_personalized(
    n: int           = Query(20, ge=1, le=100),
    page: int        = Query(1, ge=1),
    genre_filter: Optional[str] = Query(None, description="Comma-separated genre IDs"),
    profile_id: Optional[str] = Query(None),
):
    if hybrid_rec is None:
        raise HTTPException(503, detail="Models not loaded. Run train.py first.")

    genre_ids: Optional[list[int]] = None
    if genre_filter:
        try:
            genre_ids = [int(g) for g in genre_filter.split(',') if g.strip()]
        except ValueError:
            genre_ids = None

    if profile_id and taste.engine:
        # Preserve the legacy genre-filter path; adaptive homepage requests use the profile.
        if not genre_ids:
            return taste.engine.recommend(taste.RecommendBody(profile_ids=[profile_id], n=min(50, n * page)))['results'][(page - 1) * n:page * n]
    results = hybrid_rec.personalized(n=n, genre_filter=genre_ids, page=page)
    return results


# ─── Content-Similar Movies ──────────────────────────────────────────────────
@app.get("/api/v1/recommendations/similar/{movie_id}")
def get_similar(movie_id: int, n: int = Query(10, ge=1, le=50)):
    if content_rec is None:
        raise HTTPException(503, detail="Models not loaded. Run train.py first.")

    results = content_rec.similar(movie_id=movie_id, n=n, movies_df=movies_df)
    if not results:
        raise HTTPException(404, detail=f"No similarity data found for movie_id={movie_id}")
    return results


def _local_movie_payload(movie: dict[str, Any]) -> dict[str, Any] | None:
    """Normalize a local-dataset record to the same Movie contract as TMDB."""
    try:
        tmdb_id = int(movie.get("id"))
    except (TypeError, ValueError):
        return None
    if tmdb_id <= 0:
        return None

    def as_float(value: Any) -> float:
        try:
            return float(value) if pd.notna(value) else 0.0
        except (TypeError, ValueError):
            return 0.0

    def as_int(value: Any) -> int:
        return int(as_float(value))

    genres = movie.get("genres", "")
    return {
        "id": tmdb_id,
        "tmdb_id": tmdb_id,
        "title": str(movie.get("title", "") or ""),
        "original_title": str(movie.get("original_title") or movie.get("title", "") or ""),
        "overview": str(movie.get("overview", "") or ""),
        "poster_path": movie.get("poster_path") or None,
        "backdrop_path": movie.get("backdrop_path") or None,
        "release_date": str(movie.get("release_date", "") or "")[:10],
        "vote_average": as_float(movie.get("vote_average")),
        "vote_count": as_int(movie.get("vote_count")),
        "popularity": as_float(movie.get("popularity")),
        "genre_ids": [],
        "genre_names": [genre.strip() for genre in str(genres).split(",") if genre.strip()],
        "original_language": str(movie.get("original_language", "") or ""),
    }


def _local_content_fallback(tmdb_id: int, n: int) -> list[dict[str, Any]]:
    if content_rec is None:
        return []
    results: list[dict[str, Any]] = []
    seen = {tmdb_id}
    for recommendation in content_rec.similar(movie_id=tmdb_id, n=n * 2, movies_df=movies_df):
        movie = _local_movie_payload(recommendation.get("movie", {}))
        if movie and movie["tmdb_id"] not in seen:
            seen.add(movie["tmdb_id"])
            results.append(movie)
        if len(results) == n:
            break
    return results


def _same_genre_popular_fallback(tmdb_id: int, n: int) -> list[dict[str, Any]]:
    """Final non-random fallback when TMDB and local similarity return nothing."""
    if movies_df.empty or "id" not in movies_df or "genres" not in movies_df:
        return []
    source_rows = movies_df[movies_df["id"] == tmdb_id]
    if source_rows.empty:
        return []

    source_genres = {
        genre.strip().lower()
        for genre in str(source_rows.iloc[0].get("genres", "")).split(",")
        if genre.strip()
    }
    if not source_genres:
        return []

    candidates = movies_df[movies_df["id"] != tmdb_id].copy()
    candidates = candidates[candidates["genres"].apply(
        lambda value: bool(source_genres.intersection(
            {genre.strip().lower() for genre in str(value).split(",") if genre.strip()}
        ))
    )]
    if candidates.empty:
        return []

    candidates["_ranking_score"] = pd.to_numeric(
        candidates.get("trending_score", candidates.get("popularity", 0)), errors="coerce"
    ).fillna(0)
    candidates = candidates.sort_values("_ranking_score", ascending=False)

    results: list[dict[str, Any]] = []
    seen = {tmdb_id}
    for row in candidates.to_dict(orient="records"):
        movie = _local_movie_payload(row)
        if movie and movie["tmdb_id"] not in seen:
            seen.add(movie["tmdb_id"])
            results.append(movie)
        if len(results) == n:
            break
    return results


@app.get("/api/v1/movies/{movie_id}/recommendations")
def get_tmdb_recommendations(movie_id: int, n: int = Query(18, ge=1, le=20)):
    """Serve TMDB's ordered recommendation graph for the detail-page carousel.

    CineAI's current Movie.id is the TMDB ID. The response still includes an
    explicit tmdb_id so future internal IDs cannot be accidentally sent to TMDB.
    """
    if tmdb_rec is None:
        raise HTTPException(503, detail="TMDB recommendation service is not initialized.")

    source, results = tmdb_rec.get(movie_id, n=n)
    if results:
        return {"tmdb_id": movie_id, "source": source, "results": results}

    results = _local_content_fallback(movie_id, n)
    if results:
        tmdb_rec.cache(movie_id, "local_content", results)
        return {"tmdb_id": movie_id, "source": "local_content", "results": results}

    results = _same_genre_popular_fallback(movie_id, n)
    if results:
        tmdb_rec.cache(movie_id, "same_genre_popular", results)
        return {"tmdb_id": movie_id, "source": "same_genre_popular", "results": results}

    raise HTTPException(404, detail=f"No recommendations found for TMDB movie_id={movie_id}")


# ─── Trending ────────────────────────────────────────────────────────────────
@app.get("/api/v1/recommendations/trending")
def get_trending(period: str = Query("week", regex="^(day|week|month)$")):
    if trending_rec is None:
        raise HTTPException(503, detail="Models not loaded. Run train.py first.")

    results = trending_rec.trending(period=period, n=20)
    # Return just the movie objects for the trending endpoint
    return [r["movie"] for r in results]


# ─── Feedback ────────────────────────────────────────────────────────────────
@app.post("/api/v1/recommendations/feedback/{movie_id}")
def submit_feedback(
    movie_id: int,
    action: str = Query(..., regex="^(clicked|watched|rated|saved|disliked)$"),
    x_cineai_profile: str = Header(default="local"),
):
    if taste.store and action != 'rated':
        taste.store.feedback(x_cineai_profile, movie_id, action)
    _feedback_log.append({"movie_id": movie_id, "action": action})
    return {"status": "ok", "movie_id": movie_id, "action": action}


# ─── Rate Movie ───────────────────────────────────────────────────────────────
@app.post("/api/v1/movies/{movie_id}/rate")
def rate_movie(movie_id: int, rating: float = Query(..., ge=1, le=10), body: RateBody = None, x_cineai_profile: str = Header(default="local")):
    if taste.store:
        taste.store.feedback(x_cineai_profile, movie_id, "rated", rating)
    _ratings_log.append({
        "movie_id": movie_id,
        "rating":   rating,
        "review":   body.review if body else None,
    })
    return {"status": "ok", "movie_id": movie_id, "rating": rating}


# ─── Search ───────────────────────────────────────────────────────────────────
@app.get("/api/v1/movies/search")
def search_movies(q: str = Query(..., min_length=1), limit: int = Query(20, ge=1, le=100)):
    if movies_df.empty:
        raise HTTPException(503, "Models not loaded.")
    mask = movies_df['title'].str.contains(q, case=False, na=False)
    results = movies_df[mask].nlargest(limit, 'wr_score')
    return results.fillna("").to_dict(orient="records")


# ─── Movie lookup by ID ───────────────────────────────────────────────────────
@app.get("/api/v1/movies/{movie_id}")
def get_movie(movie_id: int):
    if movies_df.empty:
        raise HTTPException(503, "Models not loaded.")
    row = movies_df[movies_df['id'] == movie_id]
    if row.empty:
        raise HTTPException(404, f"movie_id={movie_id} not found")
    return row.iloc[0].fillna("").to_dict()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8004, reload=True)
