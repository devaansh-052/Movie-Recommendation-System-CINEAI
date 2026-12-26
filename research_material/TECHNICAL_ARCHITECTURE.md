# Technical architecture

## Runtime architecture

```mermaid
flowchart LR
  U[Browser user] --> R[React App and Redux]
  R --> Q1[RTK Query TMDB client]
  R --> Q2[RTK Query backend client]
  Q1 --> T[TMDB REST API and image CDN]
  Q2 --> F[FastAPI :8004]
  F --> M[Saved movies_clean.pkl and content_matrix.npz]
  F --> X[TMDB recommendation service and 10-minute memory cache]
  X --> T
  C[TMDB_all_movies.csv] --> P[Offline train.py]
  P --> M
  S[Six-record synthetic TMDB-compatible snapshot] --> E[Standalone ETL]
  E --> W[JSON stages and SQLite analytics warehouse]
```

`src/main.tsx` mounts `App` and Redux. `src/store/api/tmdbApi.ts` calls TMDB directly for home lists, text search, movie details, genres, and discovery; its image helpers create TMDB CDN URLs. `src/store/api/recommendationApi.ts` calls FastAPI at `VITE_BACKEND_URL` or `localhost:8004`. `backend/main.py` loads saved artifacts and routes requests. `backend/tmdb_recommendations.py` makes backend-side TMDB recommendation/similar requests and caches successful responses by movie ID for ten minutes. `backend/train.py` is an offline build step; startup does not retrain. `backend/data_pipeline` is separate and has no data flow into the API. [src/main.tsx](../src/main.tsx), [src/store/api/tmdbApi.ts:25-69](../src/store/api/tmdbApi.ts), [src/store/api/recommendationApi.ts:1-23](../src/store/api/recommendationApi.ts), [backend/main.py:51-68](../backend/main.py), [backend/tmdb_recommendations.py:53-58](../backend/tmdb_recommendations.py), [backend/data_pipeline/run_pipeline.py:1-4](../backend/data_pipeline/run_pipeline.py).

The browser and backend can run through `start.ps1` on ports 5173 and 8004. `package.json` provides Vite `dev`, `build`, `lint`, and `preview`. There is no Dockerfile, cloud deployment manifest, or hosting configuration found. The API sets broad CORS, including `*`. A project `.env` exists; token values were not read or recorded. The browser TMDB client expects a `VITE_` token, which would be embedded in a browser build. The backend reads either a server token or the transitional `VITE_` name. [start.ps1](../start.ps1), [package.json](../package.json), [backend/main.py:30-36](../backend/main.py), [src/store/api/tmdbApi.ts:65-78](../src/store/api/tmdbApi.ts), [backend/tmdb_recommendations.py:20-44](../backend/tmdb_recommendations.py).

## Data and request flow

```mermaid
sequenceDiagram
  participant User
  participant React
  participant TMDB
  participant API as FastAPI
  participant Local as Local TF-IDF model
  User->>React: Search movie text
  React->>TMDB: /search/movie
  TMDB-->>React: Search results
  User->>React: Open movie ID
  par Details
    React->>TMDB: /movie/{id}?append_to_response=...
    TMDB-->>React: Detail, cast, video, reviews
  and Recommendations
    React->>API: /api/v1/movies/{id}/recommendations
    API->>TMDB: /movie/{id}/recommendations
    alt TMDB results usable
      TMDB-->>API: Ordered results
    else Empty/error
      API->>TMDB: /movie/{id}/similar
      alt Still empty
        API->>Local: Content similar then same-genre score
      end
    end
    API-->>React: source + normalized results
  end
  React-->>User: Detail and related-title carousel
```

TMDB's exact ranking is external and opaque. The browser does not call local `/recommendations/similar/{id}` in the detail view; that local model is invoked inside backend fallback. `useGetSimilarQuery` is exported but has no component call site. The frontend also filters self-references/duplicate IDs before displaying recommendations. [src/components/MovieDetailsPage/MovieDetailsPage.tsx:71-106](../src/components/MovieDetailsPage/MovieDetailsPage.tsx), [backend/main.py:217-241](../backend/main.py), [src/store/api/recommendationApi.ts:43-49](../src/store/api/recommendationApi.ts).

## Directory and API map

- `src/components`: Header/search, home carousels, movie grid/card, detail page, discovery/chat-like search, profile, and static data-flow showcase.
- `src/store`: Redux UI/user slices and two RTK Query services. `src/mockData.ts` supplies detail fallback entries and a fake profile.
- `backend/main.py`: `/health`, `/api/v1/recommendations/personalized`, `/similar/{movie_id}`, `/trending`, `/api/v1/movies/{movie_id}/recommendations`, movie lookup/search, and process-memory feedback/rating posts.
- `backend/train.py`, `backend/recommender.py`, `backend/models`: preprocessing, saved artifacts, content similarity, score ranking.
- `backend/data_pipeline`: six-record snapshot, validation/ETL, SQLite star schema, optional Airflow DAG, and saved output.

API details: `get_personalized(n 1..100, page>=1, genre_filter)` returns recommendation contracts; `get_similar(movie_id,n 1..50)` returns local content results or 404; `get_tmdb_recommendations(movie_id,n 1..20)` returns `{tmdb_id,source,results}` or 404; `get_trending(period)` returns movie objects; `rate_movie` and `submit_feedback` return acknowledgments but only mutate lists in memory. The local search handler matches title substrings and sorts by `wr_score`, but is currently unreachable at its route because `/movies/{movie_id}` is declared before `/movies/search`; a TestClient GET returned 422. The UI's search uses TMDB and is unaffected by this backend defect. [backend/main.py:91-118](../backend/main.py), [backend/main.py:217-298](../backend/main.py), [src/App.tsx:159-161](../src/App.tsx).

## Storage boundaries and absent components

The 98,386-row pandas pickle and sparse matrix are read at API startup; the backend has no operational database. Redux is transient, RTK Query caches requests, localStorage holds watchlist/ratings, and the TMDB service cache is per process. SQLite is an analytics demo with synthetic users and feedback, and the API does not query it. No authenticated identity, centralized user store, background training service, online feedback learner, monitoring, deployment/hosting provider, or API-level persistence is implemented in examined code. [backend/recommender.py:87-113](../backend/recommender.py), [src/store/slices/userSlice.ts:14-59](../src/store/slices/userSlice.ts), [backend/main.py:40-41](../backend/main.py), [backend/data_pipeline/warehouse.py:138-208](../backend/data_pipeline/warehouse.py).
