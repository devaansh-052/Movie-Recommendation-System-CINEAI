# 🎬 CineAI — End-to-End Movie Recommendation System & Data Platform

[![Deploy Live Demo to GitHub Pages](https://github.com/devaansh-052/Movie-Recommendation-System-CINEAI/actions/workflows/deploy.yml/badge.svg)](https://github.com/devaansh-052/Movie-Recommendation-System-CINEAI/actions/workflows/deploy.yml)

A full-stack movie recommendation and data engineering platform built with **React 19 + TypeScript + Vite + Redux Toolkit**, **Python FastAPI**, **Scikit-Learn (Sparse TF-IDF + Multi-Signal Hybrid Re-Ranking + IMDB Bayesian Ranking)**, and a **Medallion ETL Data Warehouse (Bronze → Silver → Gold Star Schema)**.

---

## 🌐 Live Demo

- **Live Web App (GitHub Pages):** **[https://devaansh-052.github.io/Movie-Recommendation-System-CINEAI/](https://devaansh-052.github.io/Movie-Recommendation-System-CINEAI/)**
  *(Automatically built and deployed via GitHub Actions on every push to `main`. Works out-of-the-box with built-in curated fallback data, or connects to live TMDB + FastAPI ML services when configured.)*
- **Technical Architecture & Viva Workflow:** **[PROJECT_WORKFLOW.md](./PROJECT_WORKFLOW.md)**

---

## 📸 Live Application Proof & Screenshots

### 1. Streaming Home Dashboard & AI Personalized Feed
*Hero spotlight carousel, ambient lighting, AI-curated recommendation rows (`98,386` indexed films), and multi-genre discovery.*

![CineAI Home Dashboard](./docs/screenshots/01-home-dashboard.png)

### 2. Movie Details, Multi-Language Official Trailer & Multi-Tier Recommendations
*Smart trailer ranker prioritizing official theatrical trailers across original & English languages, interactive star rating, cast credits, and 4-tier recommendation fallback.*

![CineAI Movie Details & Trailer](./docs/screenshots/02-movie-details-trailer.png)

### 3. Interactive Taste Studio (Explainable AI & Group Movie Night)
*Real-time preference tuning, discovery vs. familiarity slider, group consensus ranking, and per-movie signal explanations.*

![CineAI Taste Studio](./docs/screenshots/03-taste-studio.png)

### 4. FastAPI ML Microservice — Interactive OpenAPI / Swagger Docs
*Live Python FastAPI backend serving hybrid recommendations, content similarity, search, and user feedback endpoints.*

![CineAI FastAPI Swagger UI](./docs/screenshots/04-fastapi-swagger.png)

---

## ✅ Verified System Benchmarks

| Subsystem | Verification Check | Result |
| :--- | :--- | :--- |
| **ML Content Engine** | Sparse TF-IDF matrix `(98,386 × 35,000)` + 5-signal domain re-ranker | **98,386 movies aligned (`100%` relevance check pass)** |
| **Adaptive Taste Engine** | Profile persistence, group shortlist, holdout NDCG@10 / Recall@10 | **8 / 8 unit tests passing (`test_taste.py`)** |
| **Multi-Tier Detail Recs** | Live TMDB graph → TMDB Similar → Local TF-IDF → Same-Genre Bayesian | **11 / 11 test movies verified (`0` duplicates)** |
| **Medallion Data Warehouse** | Bronze JSON → Silver validation & DLQ → Gold SQLite Star Schema | **All 9 Star Schema tables & mart views verified** |
| **Frontend Quality** | TypeScript strict build (`tsc -b && vite build`) + ESLint | **0 TypeScript errors, 0 ESLint warnings/errors** |

---

## ⚡ Local Full-Stack Quick Start

### 1. Configure Environment Variables
Copy the template and add your own [TMDB API Read Access Token](https://www.themoviedb.org/settings/api) (never commit `.env`):

```powershell
Copy-Item .env.example .env
```

### 2. Install Dependencies

```powershell
# Frontend packages
npm install

# Backend Python packages
pip install -r backend/requirements.txt
```

### 3. Train Local ML Artifacts (First-Time Setup)
Place `TMDB_all_movies.csv` in the project root and build the sparse TF-IDF matrix and cleaned catalog:

```powershell
cd backend
python train.py
cd ..
```

### 4. Start Frontend & Backend Simultaneously (1-Click)

```powershell
.\start.ps1
```

- **Frontend Application:** `http://localhost:5173`
- **FastAPI Backend:** `http://localhost:8004`
- **Swagger API Docs:** `http://localhost:8004/docs`
- **Health Check:** `http://localhost:8004/health`

---

## 🔐 Enabling Full Live TMDB Catalog on GitHub Pages (Optional)

1. Go to **Repository Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
2. *(Optional)* Under **Settings → Secrets and variables → Actions**, add a repository secret named `VITE_TMDB_READ_ACCESS_TOKEN` with your TMDB v4 Read Access Token, then re-run the **Deploy CineAI Live Demo to GitHub Pages** workflow. Even without this secret, the live demo automatically runs in interactive demo mode.
