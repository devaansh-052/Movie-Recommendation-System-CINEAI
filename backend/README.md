# CineAI Backend

## Train the recommender

```powershell
cd backend
python train.py
```

Training reads `TMDB_all_movies.csv`, validates stable TMDB IDs, builds an
ID-aligned sparse TF-IDF model, and writes these artefacts to `backend/models/`:

| File | Purpose |
| --- | --- |
| `movies_clean.pkl` | Cleaned movie metadata in deterministic matrix-row order |
| `content_matrix.npz` | Sparse content feature matrix |
| `content_vectorizer.pkl` | Reproducible TF-IDF vocabulary/configuration |

The API maps `movie_id -> dataframe row` before calculating the selected
movie's cosine-similarity row. It then re-ranks candidates with real genre
overlap, distinctive title/franchise tokens, production-company metadata, and
director matches. A genre safeguard removes no-overlap candidates unless a
genuine title/franchise or production-company signal exists.

Current ranking features: genres, title/franchise tokens, production companies,
director, overview, and tagline. Cast is intentionally excluded because the
source dataset does not preserve principal-cast order; weighting its first five
entries caused misleading matches.

Run the representative relevance, self-reference, and duplicate checks with:

```powershell
cd backend
python validate_recommendations.py
```

## Run the API

```powershell
cd backend
uvicorn main:app --reload --port 8004
```

Swagger UI: `http://localhost:8004/docs`

## TMDB-backed movie-detail recommendations

`You Might Also Like` uses TMDB's ordered recommendation graph rather than the
local content model. CineAI currently uses the TMDB movie ID as `Movie.id`; the
backend response also includes `tmdb_id` explicitly to keep that mapping safe.

The backend reads `TMDB_READ_ACCESS_TOKEN` (or the existing
`VITE_TMDB_READ_ACCESS_TOKEN` during this project's transition) from the
environment or project `.env`. The frontend never sends the token for this
endpoint.

The per-movie cache key is the TMDB ID and has a 10-minute TTL. Fallback order:

1. TMDB `/movie/{id}/recommendations`
2. TMDB `/movie/{id}/similar`
3. CineAI local content recommender
4. Same-genre local popular titles

Run the live endpoint verification after starting the API:

```powershell
cd backend
python validate_tmdb_recommendations.py
```

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/v1/recommendations/personalized?n=20&page=1` | Homepage recommendations |
| GET | `/api/v1/recommendations/similar/{movie_id}?n=10` | ID-aligned content recommendations |
| GET | `/api/v1/movies/{movie_id}/recommendations?n=18` | TMDB graph for the detail-page carousel |
| GET | `/api/v1/recommendations/trending?period=week` | Trending titles |
| POST | `/api/v1/recommendations/feedback/{movie_id}?action=watched` | Log a user action |
| POST | `/api/v1/movies/{movie_id}/rate?rating=4` | Submit a rating |
| GET | `/api/v1/movies/search?q=inception` | Search the local movie dataset |
| GET | `/health` | Backend health |
