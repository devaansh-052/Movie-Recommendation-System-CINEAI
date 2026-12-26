# 🎬 CineAI — End-to-End Movie Recommendation System & Data Platform
## Complete Technical Architecture, Data Engineering & Machine Learning Workflow Documentation

---

## 📑 Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [High-Level System Architecture](#2-high-level-system-architecture)
3. [Technology Stack](#3-technology-stack)
4. [Complete Directory & Codebase Map](#4-complete-directory--codebase-map)
5. [Data Pipeline & Warehouse Architecture (Data Engineering)](#5-data-pipeline--warehouse-architecture-data-engineering)
   - [5.1 Medallion Data Flow (Bronze → Silver → Gold)](#51-medallion-data-flow-bronze--silver--gold)
   - [5.2 Quality Rules & Anomaly Filtering](#52-quality-rules--anomaly-filtering)
   - [5.3 Dimensional Model (Star Schema)](#53-dimensional-model-star-schema)
   - [5.4 Pipeline Orchestration (Airflow & Standalone Runner)](#54-pipeline-orchestration-airflow--standalone-runner)
6. [Machine Learning & Recommendation Engine](#6-machine-learning--recommendation-engine)
   - [6.1 Offline Feature Engineering (`train.py`)](#61-offline-feature-engineering-trainpy)
   - [6.2 TF-IDF Vectorization & Sparse Matrix](#62-tf-idf-vectorization--sparse-matrix)
   - [6.3 IMDB Bayesian Weighted Rating Formula](#63-imdb-bayesian-weighted-rating-formula)
   - [6.4 Online Re-Ranking Engine (`recommender.py`)](#64-online-re-ranking-engine-recommenderpy)
   - [6.5 Relevance Safeguard & Explainable AI Output](#65-relevance-safeguard--explainable-ai-output)
7. [Backend API Architecture (FastAPI)](#7-backend-api-architecture-fastapi)
   - [7.1 Endpoint Catalog](#71-endpoint-catalog)
   - [7.2 Detail-Page Multi-Tier Fallback Strategy](#72-detail-page-multi-tier-fallback-strategy)
   - [7.3 Feedback & User Interaction Logging](#73-feedback--user-interaction-logging)
8. [Frontend Application Architecture (React + Redux + TypeScript)](#8-frontend-application-architecture-react--redux--typescript)
   - [8.1 Redux Toolkit & RTK Query State Management](#81-redux-toolkit--rtk-query-state-management)
   - [8.2 Component Hierarchy & Views](#82-component-hierarchy--views)
   - [8.3 Ambient UI & Dynamic Theming](#83-ambient-ui--dynamic-theming)
9. [How to Run & Verify the Entire System](#9-how-to-run--verify-the-entire-system)
10. [Academic / Viva Evaluation Q&A Cheat Sheet](#10-academic--viva-evaluation-qa-cheat-sheet)

---

## 1. Executive Summary

**CineAI** is an enterprise-grade hybrid movie recommendation and analytics platform. It bridges modern **Full-Stack Development**, **Machine Learning (NLP Content Filtering + Bayesian Ranking)**, and **Data Engineering (Medallion ETL + Star Schema Warehouse)** into a single cohesive product.

### Core Highlights:
- **Scalable Hybrid Recommendations:** Combines sub-millisecond sparse TF-IDF cosine retrieval with a 5-signal domain-weighted re-ranker (Genre Jaccard, Franchise Title Tokens, Production Studio, Director, and Thematic Semantics).
- **Quality-Guaranteed Content Engine:** Solves cold-start and genre-drift issues with deterministic safeguards and Bayesian popularity weighting.
- **Fault-Tolerant Multi-Tier Fallback:** Detail-page recommendations query the live TMDB graph first, gracefully degrading to local sparse TF-IDF ML, and finally to same-genre Bayesian popularity if offline.
- **Enterprise Data Warehouse:** A fully functional ETL pipeline parsing raw data into Bronze (raw JSON), Silver (validated records + rejected rows log), and Gold (SQLite dimensional Star Schema with bridge tables).
- **Modern Streaming UI:** Built with Vite, React 18, TypeScript, Redux Toolkit, and vanilla CSS modules featuring ambient dynamic background lighting, hero carousels, instant autocomplete search, and platform curation.

---

## 2. High-Level System Architecture

```
                             ┌──────────────────────────────────────┐
                             │       User Browser (Client)          │
                             │  Vite + React 18 + Redux + TS        │
                             │        (Port 5173)                   │
                             └───────────────┬──────────────────────┘
                                             │
                       ┌─────────────────────┴─────────────────────┐
                       │ HTTP / REST                               │ Direct TMDB CDN / API
                       ▼                                           ▼
         ┌───────────────────────────┐               ┌───────────────────────────┐
         │     FastAPI Backend       │               │      TMDB Public API      │
         │       (Port 8004)         │               │ (Posters, Backdrops, Cast)│
         └─────────────┬─────────────┘               └───────────────────────────┘
                       │
       ┌───────────────┼────────────────────────┐
       ▼               ▼                        ▼
┌──────────────┐ ┌──────────────┐    ┌───────────────────────────┐
│  train.py    │ │recommender.py│    │  Data Pipeline (ETL)      │
│(Model Train) │ │ (2-Stage ML) │    │ Bronze → Silver → Gold    │
└──────┬───────┘ └──────┬───────┘    └─────────────┬─────────────┘
       │                │                          │
       ▼                ▼                          ▼
┌───────────────────────────────┐    ┌───────────────────────────┐
│     models/ Storage           │    │ SQLite Data Warehouse     │
│ - movies_clean.pkl            │    │ - dim_movie, dim_genre    │
│ - content_matrix.npz (CSR)    │    │ - fact_movie_metrics      │
│ - content_vectorizer.pkl      │    │ - bridge_movie_genre      │
└───────────────────────────────┘    └───────────────────────────┘
```

---

## 3. Technology Stack

| Layer | Technologies Used | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18, TypeScript, Vite | Fast build times, type safety, modular component tree |
| **State & Cache** | Redux Toolkit, RTK Query | Normalized API caching, automatic deduplication, UI state |
| **Styling** | Vanilla CSS Modules, CSS Variables | High performance, zero runtime overhead, dynamic glassmorphism |
| **Backend API** | Python 3.10+, FastAPI, Uvicorn, Pydantic | Async endpoints, request validation, CORS, Swagger documentation |
| **Machine Learning** | Scikit-learn, SciPy, NumPy, Pandas | TF-IDF vectorization, sparse CSR matrix dot product, Bayesian score |
| **Data Engineering** | SQLite3, Python Dataclasses, Apache Airflow (DAG) | Medallion architecture, star schema warehouse, orchestration |
| **External Integrations** | TMDB REST API v3 | Live trailers, poster/backdrop imagery, TMDB recommendation graph |

---

## 4. Complete Directory & Codebase Map

```
MOVIE RECOMMENDATION SYSTEM-PRO/
├── start.ps1                               # 🚀 1-Click launcher (starts FastAPI & Vite simultaneously)
├── TMDB_all_movies.csv                     # Raw TMDB dataset (700k+ movies, 742MB)
│
├── backend/                                # 🐍 PYTHON ML & API SERVICE
│   ├── main.py                             # FastAPI service: endpoints, CORS, multi-tier fallback
│   ├── train.py                            # Model training: feature weighting, TF-IDF fitting, matrix export
│   ├── recommender.py                      # Recommender classes: Content, Trending, and Hybrid algorithms
│   ├── tmdb_recommendations.py             # Client wrapper with in-memory TTL caching for TMDB API
│   ├── validate_recommendations.py         # Test script: checks model diversity, relevance, zero-duplicates
│   ├── validate_tmdb_recommendations.py    # Test script: verifies fallback cascade and API integrity
│   ├── requirements.txt                    # Python dependencies (fastapi, scikit-learn, pandas, scipy, etc.)
│   ├── models/                             # Generated ML artifacts
│   │   ├── content_matrix.npz              # Compressed CSR sparse TF-IDF matrix
│   │   ├── content_vectorizer.pkl          # Pickled Scikit-Learn vectorizer vocabulary
│   │   └── movies_clean.pkl                # Deterministically ordered, validated movie dataframe
│   └── data_pipeline/                      # 📊 DATA ENGINEERING SUBSYSTEM
│       ├── tmdb_source.py                  # Ingestion boundary extracting raw source data
│       ├── etl.py                          # Bronze to Silver cleaning, validation, and rejection logger
│       ├── warehouse.py                    # Gold warehouse: DDL, Star Schema tables, SQL insert statements
│       ├── run_pipeline.py                 # Standalone local orchestrator with CLI logging
│       ├── airflow_dag.py                  # Production Airflow DAG configuration
│       └── pipeline_output/                # Generated artifacts
│           ├── bronze_movies.json          # Untouched raw ingest snapshot
│           ├── silver_movies.json          # Cleaned, standardized records
│           ├── rejected_rows.json          # Bad records isolated with validation failure reasons
│           ├── movie_analytics.db          # SQLite Star Schema analytics warehouse
│           └── pipeline_status.json        # Execution summary and stage metrics
│
└── src/                                    # ⚛️ REACT + TYPESCRIPT FRONTEND
    ├── main.tsx                            # React root mount point with Redux Provider
    ├── App.tsx                             # Master layout shell: routing, active section, scroll triggers
    ├── index.css                           # Core design system tokens (colors, gradients, glass styles)
    ├── globals.css                         # App-wide structural layout definitions
    ├── mockData.ts                         # Offline fallback movie dataset for zero-network resilience
    ├── types/                              # TypeScript interfaces (Movie, RecommendationResult, User)
    ├── store/                              # REDUX TOOLKIT STATE MANAGEMENT
    │   ├── store.ts                        # Root Redux store registering reducers and RTK middleware
    │   ├── slices/                         # UI and User slices (watchlist, ratings, active tabs)
    │   └── api/
    │       ├── recommendationApi.ts        # RTK Query client connecting to Python FastAPI (port 8004)
    │       └── tmdbApi.ts                  # RTK Query client connecting directly to TMDB API & CDN
    └── components/                         # MODULAR UI COMPONENTS
        ├── Header/                         # Fixed navbar, live search input, tab navigation
        ├── HeroCarousel/                   # Billboard hero with backdrop transition and actions
        ├── MovieCard/                      # Reusable card with hover zoom, rating badge, watchlist icon
        ├── MovieRowCarousel/               # Horizontal scroll row with left/right slider controls
        ├── MovieDetailsPage/               # Rich detail view: metadata, trailers, ratings, and rec row
        ├── MovieGrid/                      # Responsive grid layout for search results & catalog
        ├── DiscoverPage/                   # Advanced filter panel (genre, year, vote count, sort)
        ├── DataEngineeringShowcase/        # Interactive visual breakdown of the ETL & Star Schema
        ├── AmbientBackground/              # Atmospheric color background shifting with active content
        ├── PlatformDropdown/               # OTT filter (Netflix, Prime, Disney+, Apple TV+)
        └── ProfileView/                    # User profile viewing watchlist and rated movies
```

---

## 5. Data Pipeline & Warehouse Architecture (Data Engineering)

The data engineering subsystem follows the industry-standard **Medallion Architecture** to guarantee data governance and auditability.

```
┌──────────────────┐      ┌──────────────────┐      ┌─────────────────────────┐
│   BRONZE LAYER   │ ───► │   SILVER LAYER   │ ───► │       GOLD LAYER        │
│  Raw JSON Dump   │      │ Validated Data   │      │  Star Schema Warehouse  │
│(Traceable Audit) │      │(Deduplicated DFs)│      │  (Facts, Dims, Marts)   │
└──────────────────┘      └────────┬─────────┘      └─────────────────────────┘
                                   │
                                   ▼
                          ┌──────────────────┐
                          │  REJECTED ROWS   │
                          │(Data Quality DLQ)│
                          └──────────────────┘
```

### 5.1 Medallion Data Flow (Bronze → Silver → Gold)

1. **Bronze (`bronze_movies.json`):** Raw payload ingested directly from the TMDB extraction boundary ([`tmdb_source.py`](./backend/data_pipeline/tmdb_source.py)). No modifications or type castings are performed.
2. **Silver (`silver_movies.json`):** Processed by [`etl.py:clean_movies()`](./backend/data_pipeline/etl.py#L87-L114). Enforces strict data contracts:
   - Type conversions (integers, floats, ISO-formatted dates).
   - ISO-639-1 language code mapping (`en` → `English`, `fr` → `French`, etc.).
   - Deduplication by `movie_id`. If duplicates exist, the record with the most complete attributes is retained.
3. **Dead-Letter Queue (`rejected_rows.json`):** Any malformed row is rejected and written to disk alongside the specific failure reason (e.g., negative budget, missing title, vote average > 10).
4. **Gold (`movie_analytics.db`):** Transformed into a dimensional SQLite database designed for OLAP aggregation queries.

### 5.2 Quality Rules & Anomaly Filtering

Implemented in [`backend/data_pipeline/etl.py`](./backend/data_pipeline/etl.py#L27-L85):
- `id`: Must be a positive non-zero integer.
- `title`: Must be a non-empty stripped string.
- `release_date`: Must parse into a valid `YYYY-MM-DD` ISO calendar date.
- `vote_average`: Must fall strictly in the range `[0.0, 10.0]`.
- `genres`: Must contain at least one valid genre object.
- `budget` & `revenue`: Must be non-negative integers.

### 5.3 Dimensional Model (Star Schema)

Defined in [`backend/data_pipeline/warehouse.py`](./backend/data_pipeline/warehouse.py#L14-L85):

```
                        ┌──────────────┐
                        │   dim_date   │
                        └──────┬───────┘
                               │
┌──────────────┐        ┌──────┴──────────────┐        ┌──────────────┐
│  dim_movie   │ ◄───── │  fact_movie_metrics │ ─────► │ dim_language │
└──────┬───────┘        └─────────────────────┘        └──────────────┘
       │
       ▼
┌──────────────────┐
│bridge_movie_genre│
└──────┬───────────┘
       │
       ▼
┌──────────────┐
│  dim_genre   │
└──────────────┘
```

#### Detailed Schema Description:

1. **`dim_date` (Role-Playing Time Dimension):**
   - Keys: `date_key` (PK, e.g., `20240518`), `calendar_date`, `year`, `quarter`, `month`, `day`.
2. **`dim_movie` (SCD Type 1 Entity):**
   - Keys: `movie_key` (PK), `tmdb_id` (NK / natural business key), `title`, `release_date_key` (FK), `runtime_minutes`, `budget_usd`.
3. **`dim_language` & `dim_genre`:**
   - Standardized lookup dimensions for ISO language codes and TMDB genre IDs.
4. **`bridge_movie_genre` (Many-to-Many Bridge Table):**
   - Columns: `movie_key` (FK), `genre_key` (FK).
   - **Architectural significance:** Prevents fact metric inflation (Cartesian product issue). If a movie belongs to 3 genres, joining through a bridge table prevents budget and revenue figures from being multiplied by 3 during BI aggregations.
5. **`fact_movie_metrics` (Grain: One row per movie per snapshot date):**
   - Keys & Measures: `metric_key` (PK), `movie_key` (FK), `date_key` (FK), `language_key` (FK), `vote_count`, `average_rating`, `popularity_score`, `revenue_usd`.
6. **`fact_user_feedback` (Grain: One row per user interaction):**
   - Keys & Attributes: `feedback_key` (PK), `user_key` (FK), `movie_key` (FK), `date_key` (FK), `action_type` (`clicked`, `watched`, `rated`, `saved`, `disliked`), `rating_value`.
7. **`mart_genre_performance` (Analytical Datamart View):**
   - Aggregates average rating, total revenue, and movie counts grouped by genre for dashboard reporting.

### 5.4 Pipeline Orchestration

- **Standalone Execution:** Running `python run_pipeline.py` executes `extract → transform → load → serve`, outputting detailed terminal metrics and writing artifacts to `pipeline_output/`.
- **Airflow DAG:** [`airflow_dag.py`](./backend/data_pipeline/airflow_dag.py) wraps the Python operators into a directed acyclic graph scheduled daily with task dependencies:
  $$\text{extract\_task} \longrightarrow \text{transform\_task} \longrightarrow \text{load\_task}$$

---

## 6. Machine Learning & Recommendation Engine

The core recommendation system is implemented in [`backend/train.py`](./backend/train.py) and [`backend/recommender.py`](./backend/recommender.py).

### 6.1 Offline Feature Engineering (`train.py`)

1. **Filtering:** Retains only released titles with at least 10 votes (`vote_count >= 10`). Drops invalid titles and enforces unique TMDB IDs.
2. **Title & Franchise Token Extraction:**
   - Identifies multi-word phrases (e.g., `spider_man`, `harry_potter`).
   - Applies frequency caps (`TITLE_TOKEN_MAX_DOCUMENTS = 350`) to discard high-frequency generic terms (e.g., "man", "movie") while preserving franchise names.
3. **Domain-Weighted Composite Feature Construction:**
   ```python
   parts = (
       genres * 8 +               # 8x weight: Genre compatibility is paramount
       title_tokens * 7 +         # 7x weight: Franchise continuity
       production_companies * 4 + # 4x weight: Studio style (Pixar, Marvel, A24)
       directors * 2 +            # 2x weight: Director signature aesthetic
       [overview, tagline]        # 1x weight: Free-text thematic semantics
   )
   ```
   > **Design Decision (Why Cast is Excluded):** TMDB raw datasets do not reliably preserve principal cast billing order. In testing, weighting the first 5 cast members caused incidental bit-part actors to pollute recommendations. Studio and director metadata proved far more predictive of stylistic alignment.

### 6.2 TF-IDF Vectorization & Sparse Matrix

- Uses Scikit-learn's `TfidfVectorizer`:
  - `max_features = 35,000` (captures nuanced vocabulary without RAM bloat).
  - `ngram_range = (1, 2)` (unigrams and bigrams).
  - `min_df = 2` (discards singleton typos).
  - `strip_accents = 'unicode'`.
- The fitted document matrix is exported to `backend/models/content_matrix.npz` as a **SciPy Compressed Sparse Row (CSR) matrix**, allowing sub-10ms matrix multiplications in memory.

### 6.3 IMDB Bayesian Weighted Rating Formula

To rank trending and cold-start items fairly, we use the Bayesian weighted rating:

$$WR = \left(\frac{v}{v + m}\right) \cdot R + \left(\frac{m}{v + m}\right) \cdot C$$

Where:
- $v$ = Number of votes for the movie (`vote_count`)
- $m$ = Minimum votes required to be in the chart (70th percentile of votes)
- $R$ = Average rating of the movie (`vote_average`)
- $C$ = Mean rating across the whole dataset

This score is combined with recency and normalized popularity to create the **Trending Score**:

$$\text{Trending Score} = 0.5 \cdot \text{Norm}(WR) + 0.3 \cdot \text{Norm}(\text{Popularity}) + 0.2 \cdot \text{Recency}$$

### 6.4 Online Re-Ranking Engine (`recommender.py`)

When a user requests recommendations for a movie ID:

1. **Stage 1 (Sub-Millisecond Candidate Retrieval):**
   ```python
   # Dot product of source row vector against transposed sparse matrix
   semantic_scores = self.matrix.getrow(source_index).dot(self.matrix.T).toarray().ravel()
   candidate_indexes = np.argpartition(semantic_scores, -1500)[-1500:]
   ```
2. **Stage 2 (Multi-Signal Composite Re-Ranking):**
   Each candidate in the top-1500 pool is scored using a multi-factor linear equation:

   $$\text{Final Score} = 0.45 \cdot S_{\text{semantic}} + 0.30 \cdot J_{\text{genre}} + 0.20 \cdot J_{\text{title}} + 0.08 \cdot J_{\text{company}} + 0.04 \cdot D_{\text{director}}$$

   - $S_{\text{semantic}}$: Cosine similarity over the weighted TF-IDF document.
   - $J_{\text{genre}}$: Jaccard overlap between the source and candidate genre sets.
   - $J_{\text{title}}$: Overlap of franchise title tokens.
   - $J_{\text{company}}$: Overlap of production studios.
   - $D_{\text{director}}$: Binary match (1.0 if same director, else 0.0).

### 6.5 Relevance Safeguard & Explainable AI Output

- **Relevance Safeguard:** If a candidate has $0\%$ genre overlap, $0\%$ franchise overlap, and $0\%$ studio overlap, it is **discarded immediately**, regardless of its overview semantic score. This prevents nonsensical recommendations.
- **Explainable Reasoning:** The engine dynamically formats user-facing explanations:
  - *"Shared genres: Action, Sci-Fi · Same director"*
  - *"Shared franchise/title signal · Shared production company"*

---

## 7. Backend API Architecture (FastAPI)

Implemented in [`backend/main.py`](./backend/main.py).

### 7.1 Endpoint Catalog

| HTTP Method | Endpoint Path | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Server status and model load health check | None |
| `GET` | `/api/v1/recommendations/personalized` | Home page curated feed | `n` (default 20), `page`, `genre_filter` |
| `GET` | `/api/v1/recommendations/similar/{movie_id}` | Content-based recommendations | `movie_id` (path), `n` (default 10) |
| `GET` | `/api/v1/movies/{movie_id}/recommendations` | Detail-page multi-tier fallback | `movie_id` (path), `n` (default 18) |
| `GET` | `/api/v1/recommendations/trending` | Trending movies | `period` (`day`, `week`, `month`) |
| `GET` | `/api/v1/movies/search` | Fast substring search on title | `q` (query string), `limit` |
| `GET` | `/api/v1/movies/{movie_id}` | Metadata lookup for single movie | `movie_id` (path) |
| `POST`| `/api/v1/recommendations/feedback/{id}`| Logs interactions (`clicked`, `watched`, etc.) | `action` |
| `POST`| `/api/v1/movies/{id}/rate` | Submit user star rating (1–10) + review | `rating`, optional JSON body |

### 7.2 Detail-Page Multi-Tier Fallback Strategy

When a user visits a movie's detail page, CineAI calls `/api/v1/movies/{movie_id}/recommendations`. To guarantee 100% uptime and zero blank carousels, it uses a 4-tier waterfall:

```
[1] Live TMDB Recommendation Graph
          │
          ├── Success? ──► Cache result (10 min TTL) & return {source: "tmdb"}
          ▼
[2] TMDB Similar Movies Endpoint
          │
          ├── Success? ──► Cache result & return {source: "tmdb_similar"}
          ▼
[3] Local TF-IDF Content Engine (Offline CSR Matrix)
          │
          ├── Success? ──► Return {source: "local_content"}
          ▼
[4] Same-Genre Bayesian Popularity Fallback
          │
          └── Guaranteed Return {source: "same_genre_popular"}
```

### 7.3 Feedback & User Interaction Logging

User actions are received and appended to in-memory buffers with timestamped metadata, ready for periodic batch ingestion into the data warehouse's `fact_user_feedback` table.

---

## 8. Frontend Application Architecture (React + Redux + TypeScript)

The client application is built with React 18 and TypeScript, using Vite for HMR and compilation.

### 8.1 Redux Toolkit & RTK Query State Management

- **Store Configuration ([`src/store/store.ts`](./src/store/store.ts)):**
  Combines UI slices with two specialized RTK Query services.
- **`recommendationApi.ts`:** Handles all calls to the Python FastAPI backend (Port 8004). Uses RTK Query tags (`['Recommendations']`) so submitting a rating or feedback automatically invalidates stale caches.
- **`tmdbApi.ts`:** Communicates directly with TMDB's edge CDN for movie posters (`w500`, `original`), YouTube trailers, cast photos, and discovery filters.
- **`uiSlice.ts` & `userSlice.ts`:** Manages client-only state such as current modal state, search query string, active navigation tab, user watchlist array, and local ratings dictionary.

### 8.2 Component Hierarchy & Views

```
<App>
  ├── <Header />                  # Search input, section tabs (Home, Discover, Data Flow, Profile)
  ├── <AmbientBackground />       # Dynamic canvas adapting to current visual tone
  └── <main.mainContainer>
        ├── [home view]
        │     ├── <HeroCarousel />            # Auto-cycling top banners with play/watchlist CTAs
        │     ├── <MovieRowCarousel (Recs) />  # "Recommended for You" (from Python ML)
        │     ├── <MovieRowCarousel (Trend) /> # "Trending Now"
        │     ├── <MovieRowCarousel (Genre) /> # Rows for Action, Comedy, Horror, Sci-Fi...
        │     └── <PlatformDropdown />        # Filter by Netflix, Prime Video, Disney+
        ├── [discover view]   ──► <DiscoverPage />
        ├── [data flow view]  ──► <DataEngineeringShowcase /> # Interactive Star Schema & ETL visualizer
        ├── [search view]     ──► <MovieGrid />
        └── [detail view]     ──► <MovieDetailsPage />
                                    ├── Hero backdrop & poster
                                    ├── Metadata badges (runtime, release date, rating)
                                    ├── 10-Star interactive rating control
                                    ├── Trailer playback modal
                                    └── <RecommendationRow /> # Powered by multi-tier fallback
```

### 8.3 Ambient UI & Dynamic Theming

The user interface uses an **Ambient Lighting System** ([`AmbientBackground.tsx`](./src/components/AmbientBackground/AmbientBackground.tsx)):
- Sections have HTML `data-ambient` tags (e.g., `trending`, `action`, `series`).
- An `IntersectionObserver` detects which row is currently dominant in the viewport.
- Smoothly blends background radial gradients to match the mood of the visible content without causing DOM reflows.

---

## 9. How to Run & Verify the Entire System

### Step 1: Environment Setup
Ensure Python 3.10+ and Node.js 18+ are installed.

```powershell
# In project root, install frontend packages:
npm install

# In backend folder, install python packages:
cd backend
pip install -r requirements.txt
cd ..
```

### Step 2: One-Click Startup (Recommended)
Run the root PowerShell script:
```powershell
.\start.ps1
```
This automatically launches:
- **FastAPI ML Backend:** `http://localhost:8004` (Swagger Docs: `http://localhost:8004/docs`)
- **React Vite Frontend:** `http://localhost:5173`

### Step 3: Retrain the Recommendation Model (Optional)
```powershell
cd backend
python train.py
```
*Validates the CSV, computes TF-IDF vectors, and writes `content_matrix.npz` and `movies_clean.pkl`.*

### Step 4: Run the Data Engineering ETL Pipeline
```powershell
cd backend\data_pipeline
python run_pipeline.py
```
*Executes Bronze → Silver → Gold transforms and generates `pipeline_output/movie_analytics.db`.*

### Step 5: Run Automated Verification Tests
```powershell
cd backend
python validate_recommendations.py
python validate_tmdb_recommendations.py
```

---

## 10. Academic / Viva Evaluation Q&A Cheat Sheet

Use these clear, prepared answers if asked by an examiner or teacher:

#### Q1: "What type of recommendation algorithm did you implement?"
> *"We implemented a 2-stage hybrid recommendation system. In the first stage, we use an offline-trained sparse TF-IDF matrix with unigrams and bigrams over domain-weighted metadata (genres, title tokens, production companies, and directors) to retrieve candidate movies via cosine similarity. In the second stage, we re-rank these candidates using a multi-factor formula combining semantic similarity, Jaccard genre overlap, franchise token overlap, production company match, and director match."*

#### Q2: "Why didn't you use Collaborative Filtering or Deep Learning Embeddings?"
> *"Collaborative filtering suffers heavily from the cold-start problem when new movies or users enter the system with no interaction history. Dense deep learning embeddings (like Word2Vec or BERT) can hallucinate thematic links between completely different genres. Our domain-weighted TF-IDF approach provides sub-millisecond sparse matrix inference, zero cold-start latency, complete explainability, and deterministic genre safeguards."*

#### Q3: "How does your system handle the Cold Start problem?"
> *"For unrated movies or users without viewing history, our system utilizes a Bayesian weighted rating formula (IMDB formula) combined with recency decay to surface high-confidence trending titles. In addition, users can immediately select genres or platforms on the frontend to get instant personalized filtering."*

#### Q4: "Explain your Data Engineering architecture."
> *"We designed a Medallion Architecture data pipeline. Raw data enters the Bronze layer untouched for auditing. The Silver layer cleans, types, and validates the records while logging any malformed records into a rejected-rows dead-letter queue. The Gold layer loads the clean data into a dimensional Star Schema warehouse in SQLite with `fact_movie_metrics`, descriptive dimensions like `dim_movie` and `dim_date`, and a `bridge_movie_genre` table that prevents metric inflation during many-to-many joins."*

#### Q5: "What happens if the external TMDB API goes offline or fails?"
> *"Our detail-page recommendation service uses a multi-tier fallback cascade: it attempts to fetch from TMDB's recommendation graph first. If that times out or fails, it falls back to our local offline TF-IDF ML model. If the movie is not in our local TF-IDF model, it falls back to top-rated movies in the same genre using our Bayesian ranking. The user never sees a broken or blank carousel."*

#### Q6: "Why is cast excluded from your feature engineering?"
> *"In TMDB's raw data, the cast field contains unweighted lists where incidental background actors often appear first. Including cast tokens diluted recommendation accuracy by matching movies based on shared minor actors rather than true narrative and genre similarity. Replacing cast with production company and franchise title tokens increased genre and franchise relevance significantly."*

---

*Document compiled and maintained for CineAI project repository.*
