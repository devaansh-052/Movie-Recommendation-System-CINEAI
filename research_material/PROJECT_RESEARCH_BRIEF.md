# CineAI Movie Recommendation System — evidence-based technical research brief

**Purpose of this file:** Source material for a separate academic paper, not a paper or literature review. Findings reflect the checked-in workspace and the local checks described below. Repository-relative links identify implementation evidence. Avoid replacing the distinctions between verified functionality, heuristic validation, and untested research claims.

## 1. Title, overview, problem, and motivation

**Project title:** CineAI Movie Recommendation System and Analytics Demonstration. The application helps a viewer discover films by text search, curated TMDB catalogue rows, fixed mood-to-genre browsing, a ranked home feed, and related titles from a selected movie. Search retrieves titles matching words; a recommendation pathway instead starts from a movie or score and suggests alternatives. The project also contains a standalone teaching/demo ETL and SQLite star schema for movie analytics. Intended users are movie browsers; the data-flow screen and ETL are suitable for demonstration to students/analysts. [src/App.tsx:108-148](../src/App.tsx), [src/components/DiscoverPage/DiscoverPage.tsx:42-88](../src/components/DiscoverPage/DiscoverPage.tsx), [backend/data_pipeline/README.md](../backend/data_pipeline/README.md).

The practical problem is that a large catalogue is hard to navigate by exact title alone. Related-title ranking can provide leads from a film the viewer already knows, and popularity/mood rows provide broad discovery. The implementation demonstrates full-stack integration and a local content-similarity model. It does **not yet demonstrate** user-personalized preference learning or a scientifically validated improvement in recommendation relevance. [backend/recommender.py:167-275](../backend/recommender.py), [src/store/slices/userSlice.ts:14-59](../src/store/slices/userSlice.ts).

## 2. Objectives and actually implemented features

- Search movies through TMDB `/search/movie`; open TMDB detail pages with cast, director, trailer, reviews, images, financial fields when present. [src/store/api/tmdbApi.ts:107-180](../src/store/api/tmdbApi.ts), [src/components/MovieDetailsPage/MovieDetailsPage.tsx:61-106](../src/components/MovieDetailsPage/MovieDetailsPage.tsx).
- Show current TMDB trending, now-playing, popular, top-rated, upcoming, and genre-discovery rows. Merge duplicate IDs across fetched pages. [src/App.tsx:34-47](../src/App.tsx), [src/App.tsx:114-148](../src/App.tsx), [src/App.tsx:183-278](../src/App.tsx).
- Show a home feed from locally saved movie scores. Its endpoint is named `personalized`, but there is no user-specific input in the scoring path. Show another locally scored trend row. [src/App.tsx:108-111](../src/App.tsx), [backend/recommender.py:205-275](../backend/recommender.py).
- Show a movie-detail related carousel based first on TMDB's ordered recommendations, then TMDB similar results, then the local content model, then same-genre scored candidates. [backend/main.py:160-241](../backend/main.py), [backend/tmdb_recommendations.py:140-175](../backend/tmdb_recommendations.py).
- Provide browser-local watchlist and ratings; acknowledge ratings/feedback in backend process memory. A mock profile and fixed mood rules are present. The “Ask AI” box is a text-processing wrapper around TMDB search, with no LLM. [src/store/slices/userSlice.ts:14-59](../src/store/slices/userSlice.ts), [backend/main.py:256-273](../backend/main.py), [src/components/ProfileView/ProfileView.tsx:13-20](../src/components/ProfileView/ProfileView.tsx), [src/components/AskAI/AskAI.tsx:50-78](../src/components/AskAI/AskAI.tsx).
- Run a separate six-record synthetic ETL with JSON stages, SQLite star-schema tables, and a genre mart. The backend recommender does not read that warehouse. [backend/data_pipeline/run_pipeline.py:1-4](../backend/data_pipeline/run_pipeline.py), [backend/data_pipeline/warehouse.py:11-91](../backend/data_pipeline/warehouse.py).

## 3. Technology stack and role

React 19/TypeScript/Vite render and build the client. Redux Toolkit holds UI/user state; RTK Query caches and issues TMDB and FastAPI requests. FastAPI/Uvicorn host recommendation endpoints. pandas handles CSV and saved metadata; scikit-learn fits `TfidfVectorizer`; SciPy stores and loads sparse matrices; NumPy partitions similarity candidates. SQLite's standard-library driver supports the standalone warehouse. An Airflow DAG source exists but Airflow is not in `backend/requirements.txt` and no deployment is shown. `start.ps1` launches local Vite on 5173 and FastAPI on 8004. No Docker/cloud hosting configuration was found. [package.json](../package.json), [backend/requirements.txt](../backend/requirements.txt), [src/store/store.ts](../src/store/store.ts), [backend/train.py:14-25](../backend/train.py), [start.ps1](../start.ps1), [backend/data_pipeline/airflow_dag.py](../backend/data_pipeline/airflow_dag.py).

The existing README/workflow says React 18, whereas the actual dependency declares React 19; use the package declaration when describing the current code. The README's roughly 700k-movie description also differs from the measured 1,210,051-row CSV. [README.md:1-3](../README.md), [PROJECT_WORKFLOW.md:102](../PROJECT_WORKFLOW.md), [package.json](../package.json), [TMDB_all_movies.csv](../TMDB_all_movies.csv).

## 4. Dataset details and provenance

The offline model reads `TMDB_all_movies.csv` (742,164,972 bytes). A full streaming scan found **1,210,051 rows and 28 columns**, no null or duplicate IDs. Columns: `id,title,vote_average,vote_count,status,release_date,revenue,runtime,budget,imdb_id,original_language,original_title,overview,popularity,tagline,genres,production_companies,production_countries,spoken_languages,cast,director,director_of_photography,writers,producers,music_composer,imdb_rating,imdb_votes,poster_path`. These are movie-level data; votes and ratings are aggregates. There are no user IDs, individual ratings/reviews, watch events, keywords column, or interaction timestamps. The exact download source, snapshot/version date, and license of this CSV are **unverified** in the repository. Its name and schema suggest TMDB-derived data, but a paper must establish provenance independently. [TMDB_all_movies.csv](../TMDB_all_movies.csv), [backend/train.py:114-124](../backend/train.py).

The largest raw null counts include `tagline` 1,025,510; `music_composer` 1,071,793; `director_of_photography` 882,401; `imdb_rating` and `imdb_votes` 738,284 each; `production_companies` 626,785; `imdb_id` 537,682; `cast` 384,177; `genres` 325,610; `overview` 185,817; `release_date` 128,206; `title` 11. Full column-wise counts are in [DATASET_ANALYSIS.md](DATASET_ANALYSIS.md). Missing values, low-vote titles, and language variation constrain similarity coverage. [TMDB_all_movies.csv](../TMDB_all_movies.csv).

Training reads 18 selected columns, coerces six numeric features to zero on parse failure, removes missing ID/title, requires `vote_count>=10` and `status='released'` case-insensitively, and enforces unique integer IDs. The resulting saved frame has **98,386** unique movie rows. Remaining nulls include 53,513 taglines, 8,937 companies, 2,653 cast strings, 659 directors, 618 overviews, 580 genres, 478 posters, and 34 release dates. Text features are built from genres, distinctive title tokens, companies, director, overview, and tagline; cast is saved but excluded from scoring. [backend/train.py:114-176](../backend/train.py), [backend/models/movies_clean.pkl](../backend/models/movies_clean.pkl).

Live TMDB API responses are a *different, changing* source for search, details, lists, images, and related movies. The backend recommendation service returns only the first TMDB response page. The separate ETL source is **six locally authored TMDB-compatible fixture rows**, including a duplicate and invalid row; it is not a real TMDB feed. Its two users and three feedback entries are synthetic. The saved 2026-09-18 run accepted four unique movies. None of this analytics data trains the recommendation model. External TMDB usage rights need current verification; no license assertion is made here. [src/store/api/tmdbApi.ts:59-244](../src/store/api/tmdbApi.ts), [backend/tmdb_recommendations.py:92-118](../backend/tmdb_recommendations.py), [backend/data_pipeline/tmdb_source.py](../backend/data_pipeline/tmdb_source.py), [backend/data_pipeline/pipeline_output/pipeline_status.json](../backend/data_pipeline/pipeline_output/pipeline_status.json).

## 5. Complete architecture

```mermaid
flowchart LR
  Viewer --> React[React UI + Redux]
  React --> BrowserTMDB[RTK Query direct TMDB client]
  BrowserTMDB --> TMDB[TMDB API and image CDN]
  React --> BackendClient[RTK Query FastAPI client]
  BackendClient --> API[FastAPI]
  API --> Saved[Clean pandas frame + sparse TF-IDF matrix]
  API --> TMDBService[TMDB request + per-ID memory cache]
  TMDBService --> TMDB
  Raw[Local 1.21M-row CSV] --> Train[Offline train.py]
  Train --> Saved
  Fixture[Six-record synthetic snapshot] --> ETL[Standalone ETL]
  ETL --> Warehouse[JSON outputs + SQLite mart]
```

The viewer interacts with React. Its direct TMDB client supplies search, browse, details, and images. Its backend client supplies the home feed and detail recommendation response. FastAPI loads saved model artifacts at startup, uses them for local ranking, and contacts TMDB independently for detail-page recommendations. Offline `train.py` creates those artifacts from the CSV; startup does not refit. The separate fixture-to-ETL-to-warehouse branch exists for analytics demonstration and has no connection to live API ranking. [src/main.tsx](../src/main.tsx), [src/store/api/tmdbApi.ts](../src/store/api/tmdbApi.ts), [src/store/api/recommendationApi.ts](../src/store/api/recommendationApi.ts), [backend/main.py:51-68](../backend/main.py), [backend/data_pipeline/run_pipeline.py:1-4](../backend/data_pipeline/run_pipeline.py).

There is no operational recommendation database, authenticated account service, collaborative-filtering service, automatic model refresh scheduler, production deployment manifest, or monitoring pipeline in inspected files. `localStorage` holds browser watchlist/ratings; backend feedback/rating lists and TMDB recommendation cache are in-memory and reset by process restart. [src/store/slices/userSlice.ts:14-59](../src/store/slices/userSlice.ts), [backend/main.py:40-41](../backend/main.py), [backend/tmdb_recommendations.py:53-58](../backend/tmdb_recommendations.py).

## 6. Data preparation and local algorithm mathematics

For each qualifying movie, `build_weighted_features` repeats normalized genre tokens eight times, distinctive title tokens seven, company tokens four, and director tokens twice; it appends cleaned overview and tagline once. Title tokens are restricted by a stop-word list and a maximum document frequency of 350, with a first-two-token phrase. `TfidfVectorizer(max_features=35000,ngram_range=(1,2),min_df=2,strip_accents='unicode')` fits the corpus. The active sparse matrix has shape **98,386 × 35,000** and **6,271,855 nonzeros**; `movies_clean.pkl` rows have the same order. The saved vectorizer is not loaded for normal inference. `tfidf_matrix.npz`, `tfidf_vectorizer.pkl`, and `content_sim.pkl` are present but unused in current source, so their origin and status are unknown. [backend/train.py:26-104](../backend/train.py), [backend/train.py:142-176](../backend/train.py), [backend/recommender.py:87-113](../backend/recommender.py).

For source movie `i`, the model computes cosine `c(i,j)=x_i·x_j/(||x_i||||x_j||)` against every stored movie. With normalized TF-IDF rows this is their dot product. It removes the source and selects the highest `K=min(N−1,max(1500,100n))` cosine candidates. For source-set-relative genre, title, and company overlap `O_A(i,j)=|A_i∩A_j|/|A_i|` (zero when empty), and same-director indicator `D`, the reranker computes

`s(i,j)=min(1,0.45c(i,j)+0.30O_genre+0.20O_title+0.08O_company+0.04D)`.

It rejects candidates with nonpositive cosine. If the source has genres, a candidate with zero overlap in **all three** genre/title/company sets is rejected even if the plot matches. It sorts the rest by `s` and returns the top `n`, excluding self and duplicate IDs. `score=100s` and `confidence=s` are heuristic display fields, not calibrated probabilities. Per request, it computes a source-to-all sparse product, materializes `N` scores, selects `K`, then sorts roughly `K` candidates; no active precomputed full all-pairs similarity matrix is used. [backend/recommender.py:115-202](../backend/recommender.py).

The static quality component is `WR_i=(v_i/(v_i+m))R_i+(m/(v_i+m))C`, with `v_i` votes, `R_i` average vote, `m` the 70th percentile of vote counts, and `C` the corpus mean vote average. The saved `trending_score=0.5 WR_i/max(WR)+0.3 popularity_i/max(popularity)+0.2(year_i−1900)/(training_year−1900)`. `TrendingRecommender` applies release-date windows of 90 days for label `day`, 365 for `week`, and 1,095 for `month`, then sorts by saved score. The homepage “personalized” method takes top 500 `month` trend candidates, optional requested genre filtering, and pagination; it never uses its stored content recommender or user state. It is a rule-based score feed despite the `hybrid` label. [backend/train.py:106-157](../backend/train.py), [backend/recommender.py:205-275](../backend/recommender.py).

## 7. End-to-end user execution and a real example

The browser opens with home TMDB lists and two backend-ranked rows. Typing in the header updates Redux and calls TMDB `/search/movie`. Selecting a card sends its TMDB ID to `MovieDetailsPage`, which calls TMDB detail and backend `/api/v1/movies/{id}/recommendations` in parallel. Backend service order: cache; TMDB `/recommendations`; TMDB `/similar` if empty/error; local TF-IDF content fallback; same-genre scored fallback; 404 if none. TMDB results preserve TMDB order after ID/title validation and self/duplicate removal. The frontend filters self/duplicate IDs again, then clicking another result repeats the path. [src/App.tsx:159-161](../src/App.tsx), [src/components/MovieDetailsPage/MovieDetailsPage.tsx:71-106](../src/components/MovieDetailsPage/MovieDetailsPage.tsx), [backend/main.py:217-241](../backend/main.py), [src/components/RecommendationRow/RecommendationRow.tsx:64-109](../src/components/RecommendationRow/RecommendationRow.tsx).

**Executed example, local model:** for ID 557, *Spider-Man*, `ContentRecommender.similar(557,5)` yielded *Spider-Man 2* (558, 95.80), *Spider-Man 3* (559, 90.83), another *Spider-Man* (225914, 80.51), *Spider-Man: Homecoming* (315635, 80.36), and *Spider-Man: Far From Home* (429617, 79.71). Shared genres/title/company/director explain the first result. The similarly named movie at 225914 is a different ID; duplicate protection is by ID, not title. [backend/recommender.py:167-202](../backend/recommender.py), [backend/models/movies_clean.pkl](../backend/models/movies_clean.pkl).

**Executed example, active detail path:** an in-process request to `/api/v1/movies/557/recommendations?n=3` returned `source='recommendations'` with *The Amazing Spider-Man*, *Spider-Man: Brand New Day*, and *Spider-Man: Homecoming* at inspection time. This path used live TMDB ranking, not the local content model; results can change. An unknown local ID returns no local similarity, but may still receive TMDB results if valid there. If both sources fail and no local fallback exists, the API returns 404 and the carousel shows an empty state. [backend/tmdb_recommendations.py:140-175](../backend/tmdb_recommendations.py), [backend/main.py:217-241](../backend/main.py), [src/components/RecommendationRow/RecommendationRow.tsx:75-82](../src/components/RecommendationRow/RecommendationRow.tsx).

## 8. Existing evidence, results, and their limits

An executed `python backend/validate_recommendations.py` run passed ten fixed movie IDs, checking no self-ID, no duplicate IDs, at least five results, and >=80% “relevance.” All printed 100%. Its relevance rule is shared genre **or** explanation mention of title/company, which is largely the same evidence used by the algorithm. It is a useful invariant/sanity test, **not an independent accuracy estimate**. `npm run lint` and `npx tsc -p tsconfig.app.json --noEmit` exited 0. In-process FastAPI startup loaded 98,386 movies; health, local similarity, home feed, and one live TMDB recommendation call returned 200. A GET to local `/api/v1/movies/search?q=Spider` returned **422** because `/movies/{movie_id}` is registered first. The separate saved ETL status records a completed 2026-09-18 fixture run, 6 raw/4 accepted/1 duplicate/1 rejected, 4 movie facts and 3 synthetic feedback facts. [backend/validate_recommendations.py:18-69](../backend/validate_recommendations.py), [backend/main.py:277-298](../backend/main.py), [backend/data_pipeline/pipeline_output/pipeline_status.json](../backend/data_pipeline/pipeline_output/pipeline_status.json), [tsconfig.app.json](../tsconfig.app.json).

No held-out train/test split, independently judged relevance, precision/recall/NDCG/MAP, recommendation user study, comparison baseline, A/B test, latency benchmark, or documented deployment performance was found. `validate_tmdb_recommendations.py` is available but was not executed here. The hard-coded genre distribution graphic and mock profile are not analytic results. [backend/validate_tmdb_recommendations.py](../backend/validate_tmdb_recommendations.py), [src/App.tsx:281-299](../src/App.tsx), [src/components/ProfileView/ProfileView.tsx:13-20](../src/components/ProfileView/ProfileView.tsx).

## 9. Technical strengths and limitations

Strengths demonstrated in code: large local catalogue reduced to a unique-ID, aligned sparse representation; interpretable content features and reason text; self/duplicate filtering; clear multi-stage fallback; decoupled browser API, backend, offline preprocessing, and independent ETL; reproducible script-based local checks. These are design/functional observations, **not comparative quality evidence**. [backend/train.py:114-176](../backend/train.py), [backend/recommender.py:87-202](../backend/recommender.py), [backend/main.py:217-241](../backend/main.py).

Limitations: no true user personalization/collaborative filtering; 98,386/1,210,051 local coverage after eligibility rules; missing metadata; lexical similarity and fixed untuned weights; franchise/genre concentration risk; static scores and misleading `day/week/month` windows; no independent evaluation; a broken local search route; process-memory feedback and no authentication; external TMDB behavior/availability and opaque ranking; no measured scalability; mock analytics/profile/UI claims; unverified CSV provenance/license. The TMDB service caches only the result count requested on its first call for a movie, so a later larger-`n` call within ten minutes can receive too few results. The code's broad CORS and browser-exposed `VITE_` TMDB credential require production review, without implying an observed compromise. [backend/recommender.py:205-275](../backend/recommender.py), [backend/main.py:30-41](../backend/main.py), [backend/tmdb_recommendations.py:140-175](../backend/tmdb_recommendations.py), [src/store/api/tmdbApi.ts:65-78](../src/store/api/tmdbApi.ts), [src/store/slices/userSlice.ts:14-59](../src/store/slices/userSlice.ts).

## 10. Research opportunities and required experiments

**Priority 1 — measure and tune current content ranking.** Create independent query–candidate relevance judgments; compare cosine-only, genre-only, popularity-only, current reranker, and tested ablations of metadata/weights/veto. Hold out query movies for evaluation and report precision@K, NDCG@K, MAP/recall, coverage, uncertainty, and latency. This most directly converts the existing implementation into a defensible research baseline. [backend/recommender.py:120-202](../backend/recommender.py).

**Priority 2 — semantic plot representation.** Compare a versioned plot embedding with lexical plot TF-IDF and the present structured+TF-IDF model on the same held-out judgments. Measure relevance, language/missing-plot subgroups, memory, and latency. Semantic improvement is a hypothesis until measured. [backend/train.py:80-104](../backend/train.py).

**Priority 3 — cold-start and coverage.** Use a time-split cohort of newly added/low-vote movies; test on-the-fly content vectors and fallback strategies against the current waterfall and popularity-only baselines. Report availability, NDCG/Recall@K, failure rate, and latency without using later popularity/votes in earlier predictions. [backend/train.py:114-141](../backend/train.py), [backend/main.py:160-241](../backend/main.py).

**Priority 4 — relevance/diversity/explanation tradeoff.** Re-rank scored candidates with diversity constraints, compare to present top-score ordering, and measure NDCG plus intra-list diversity, catalogue coverage, novelty, and explanation faithfulness with human judgments. [backend/recommender.py:152-202](../backend/recommender.py).

**Priority 5 — genuine user-based hybrid.** Collect consented, persistent user–movie interactions or a licensed user–item dataset with compatible IDs. Implement user-level/chronological splits, compare content, popularity, collaborative, and combined models, and evaluate cold users/items and privacy implications. Current aggregate movie votes and synthetic warehouse feedback cannot support this study. [TMDB_all_movies.csv](../TMDB_all_movies.csv), [backend/data_pipeline/warehouse.py:183-207](../backend/data_pipeline/warehouse.py).

## 11. Paper-ready facts versus prohibited unsupported claims

**Evidence-backed facts:** a React/Redux/Vite + FastAPI application exists; it consumes live TMDB APIs; local CSV size is 1,210,051 records; 98,386 released movies with >=10 votes were saved; a 35,000-feature TF-IDF matrix with 6,271,855 nonzeros supports local content matching; local ranking uses the explicit weighted formula above; detail pages prefer TMDB ranking and only fall back to local methods; the ten-case heuristic script passed; one live TMDB request succeeded; the demo ETL saved 4 accepted fictional movie rows. State measurement methods and dates when citing these. [package.json](../package.json), [backend/train.py](../backend/train.py), [backend/main.py](../backend/main.py), [backend/validate_recommendations.py](../backend/validate_recommendations.py), [backend/data_pipeline/pipeline_output/pipeline_status.json](../backend/data_pipeline/pipeline_output/pipeline_status.json).

**Do not claim without new evidence:** novel algorithm, superior relevance/accuracy, 100% recommendation accuracy, calibrated confidence, trained hybrid/collaborative model, personalized output from user behavior, real-user warehouse analytics, real AI chat/LLM, real platform availability, production reliability, zero blank carousels, improved performance, published dataset license, or that TMDB's opaque ranking was developed here. The README and UI contain some promotional wording that should not be repeated as scientific fact. [README.md](../README.md), [PROJECT_WORKFLOW.md](../PROJECT_WORKFLOW.md), [src/App.tsx:193-228](../src/App.tsx), [backend/recommender.py:231-275](../backend/recommender.py).

## 12. Exact source map for a paper-writing assistant

- `backend/train.py`: `main`, `clean_text`, `build_title_tokens`, `build_weighted_features`, `weighted_rating` — raw filtering, features, TF-IDF fitting, static scores.
- `backend/recommender.py`: `ContentRecommender.__init__`, `_score_candidate`, `_reason`, `similar`; `TrendingRecommender.trending`; `HybridRecommender.personalized` — active local ranking and its limitations.
- `backend/main.py`: `load_models`, `get_personalized`, `get_similar`, `_local_content_fallback`, `_same_genre_popular_fallback`, `get_tmdb_recommendations`, `get_trending`, `submit_feedback`, `rate_movie`, `get_movie`, `search_movies` — API routes and fallback order.
- `backend/tmdb_recommendations.py`: `TmdbRecommendationService._request_results`, `_filter_and_normalize`, `get`, `cache` — live external recommendation calls and cache.
- `src/App.tsx`: `mergePages`, `App`, `renderHome`, `renderSearch` — startup fetches and sections.
- `src/store/api/tmdbApi.ts`: `tmdbApi` endpoints — browser TMDB requests, detail transform, search/discover.
- `src/store/api/recommendationApi.ts`: `recommendationApi` endpoints — FastAPI client contract.
- `src/components/MovieDetailsPage/MovieDetailsPage.tsx`: `MovieDetailsPage` — detail calls, selected-ID filtering, rating, recommendation display/navigation.
- `src/components/DiscoverPage/DiscoverPage.tsx`: `MOOD_GENRES`, `DiscoverPage` — fixed mood discovery; `src/components/AskAI/AskAI.tsx`: `handleSend` — text-search widget.
- `src/store/slices/userSlice.ts`: `userSlice` — browser-local watchlist/ratings/token state; `src/components/ProfileView/ProfileView.tsx`: `ProfileView` — mock profile.
- `backend/data_pipeline/tmdb_source.py`: `TMDB_MOVIES`, `fetch_tmdb_movies`; `etl.py`: `clean_movies`; `warehouse.py`: `SCHEMA_SQL`, `load_warehouse`, `genre_performance_mart`; `run_pipeline.py`: `main` — standalone synthetic ETL.
- `backend/validate_recommendations.py`: `is_relevant`, `main` — local heuristic sanity test, including its validity limit.

## 13. Missing information to resolve before drafting a scientific paper

Locate original CSV URL, publisher, acquisition/snapshot date, permitted license/use and content version/hash. Obtain ethically sourced, independent relevance judgments or licensed user interactions. Define research question, target population, baselines, train/validation/test split, evaluation K/metrics, uncertainty method, and reproducible artifact versions. Freeze or record TMDB responses and API dates for any comparison. Benchmark runtime/memory and failure tiers if making systems claims. Resolve the local route defect if including that API in experiments. Keep results for the external TMDB service separate from results for the local model. These items are prerequisites for empirical contribution claims, not evidence that they already exist. [backend/main.py:277-298](../backend/main.py), [backend/validate_recommendations.py](../backend/validate_recommendations.py).

## 14. Main logic code from the implementation

The following are focused excerpts of the **existing code**, arranged in execution order. Each block belongs to its named source file. For a runnable single-file entry point to the same backend classes and fallback helpers, open [main_logic.py](main_logic.py). The [pipeline image](MAIN_LOGIC_PIPELINE.png) shows how they connect.

### A. Offline: prepare features and fit the local model

Source: [backend/train.py:80-104](../backend/train.py), [backend/train.py:126-168](../backend/train.py). The training script first filters the CSV, then makes a weighted text document for each retained movie and fits TF-IDF:

```python
df = df.dropna(subset=['id', 'title']).copy()
df['id'] = df['id'].astype(int)
df = df[df['vote_count'] >= MIN_VOTES].copy()
df = df[df['status'].fillna('').str.lower() == 'released'].copy()
df = df.drop_duplicates(subset='id').sort_values('id').reset_index(drop=True)

title_counts = Counter(token for title in df['title'] for token in raw_title_tokens(title))
df['title_tokens'] = df['title'].map(lambda title: '|'.join(build_title_tokens(title, title_counts)))
df['combined_features'] = df.apply(build_weighted_features, axis=1)

vectorizer = TfidfVectorizer(
    max_features=MAX_FEATURES,
    ngram_range=(1, 2),
    min_df=2,
    strip_accents='unicode',
)
content_matrix = vectorizer.fit_transform(df['combined_features'])
save_npz(os.path.join(MODELS_DIR, 'content_matrix.npz'), content_matrix)
```

The feature weighting itself is implemented as follows. `metadata_tokens` and `clean_text` are defined earlier in that same file:

```python
def build_weighted_features(row: pd.Series) -> str:
    genres = metadata_tokens(row.get('genres'), 'genre')
    title_tokens = [token for token in str(row.get('title_tokens') or '').split('|') if token]
    companies = metadata_tokens(row.get('production_companies'), 'company')
    directors = metadata_tokens(row.get('director'), 'director')
    overview = clean_text(row.get('overview'))
    tagline = clean_text(row.get('tagline'))

    parts = (
        genres * 8
        + title_tokens * 7
        + companies * 4
        + directors * 2
        + [overview, tagline]
    )
    return ' '.join(part for part in parts if part)
```

### B. At request time: find and rank local similar movies

Source: [backend/recommender.py:115-150](../backend/recommender.py), [backend/recommender.py:167-202](../backend/recommender.py). `self.matrix` is the saved TF-IDF matrix; `id_to_index` maps TMDB IDs to its aligned rows. The excerpt below shows candidate generation, filtering, and ranking:

```python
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
    if source_genres and signals['genre'] == 0 and signals['title'] == 0 and signals['company'] == 0:
        continue
    ranked.append((final_score, int(candidate_index), signals))

ranked.sort(key=lambda item: item[0], reverse=True)
```

The actual `_score_candidate` calculation is:

```python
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
```

The full `similar` method converts `ranked[:n]` to result objects with movie details, score, rank, and reason. The snippets omit that response-formatting code; it remains in the linked source file.

### C. Live detail page: use TMDB first, then local fallbacks

Source: [backend/tmdb_recommendations.py:140-167](../backend/tmdb_recommendations.py). The TMDB service checks its per-movie cache, asks TMDB for its ordered `recommendations`, and tries TMDB `similar` only if the first call yields no usable results:

```python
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
```

Source: [backend/main.py:217-241](../backend/main.py). The FastAPI route then tries local content similarity and same-genre score ranking if TMDB supplied nothing:

```python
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
```

### D. Frontend: request and display the result

Source: [src/components/MovieDetailsPage/MovieDetailsPage.tsx:71-106](../src/components/MovieDetailsPage/MovieDetailsPage.tsx). The detail page starts separate queries for full TMDB movie information and the backend recommendation waterfall:

```tsx
const { data: apiMovie, isLoading, isError } = useGetMovieDetailQuery(selectedMovieId ?? 0, {
  skip: !selectedMovieId,
})
const { currentData: tmdbRecommendationData, isFetching: isTmdbRecommendationsLoading } = useGetTmdbRecommendationsQuery(
  { tmdbId: selectedMovieId ?? 0, n: 18 },
  { skip: !selectedMovieId },
)
```

The same component converts `tmdbRecommendationData.results` into cards and filters out the selected movie and repeated TMDB IDs before rendering `RecommendationRow`. Clicking a recommendation dispatches its movie ID, repeating this detail-page pipeline. [src/components/MovieDetailsPage/MovieDetailsPage.tsx:93-106](../src/components/MovieDetailsPage/MovieDetailsPage.tsx), [src/components/RecommendationRow/RecommendationRow.tsx:87-109](../src/components/RecommendationRow/RecommendationRow.tsx).
