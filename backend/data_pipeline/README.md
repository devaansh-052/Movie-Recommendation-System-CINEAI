# Movie Analytics Data Pipeline

This is a standalone implementation of the ETL workflow shown on CineAI's **Data Flow** screen. It is separate from the live recommendation API, so it can be run and explained without affecting recommendations.

## Run the pipeline

Open a terminal in this folder and run:

```powershell
python run_pipeline.py
```

The terminal shows each completed stage in order: **Extract → Transform → Load → Serve**. It then prints the genre-performance analytics mart.

## Pipeline output

Each run creates `pipeline_output/`:

| Output | Purpose |
| --- | --- |
| `bronze_movies.json` | Raw source records retained for traceability |
| `silver_movies.json` | Validated, standardised and deduplicated records |
| `rejected_rows.json` | Invalid rows and their data-quality rejection reason |
| `movie_analytics.db` | SQLite warehouse with facts, dimensions and a mart |
| `pipeline_status.json` | Run status, completed stages, row counts and artifact names |

## Presentation sequence

1. Open **Data Flow** in CineAI and explain the visual architecture.
2. Open `etl.py` and show the validation and duplicate handling in the transform step.
3. Open `warehouse.py` and point out `dim_movie`, `dim_date`, `dim_genre`, `fact_movie_metrics`, and `bridge_movie_genre`.
4. Run `python run_pipeline.py`. The terminal confirms each stage and displays the final analytics result.
5. Open `pipeline_output/pipeline_status.json` to show the completed status and generated evidence.

## Warehouse grain

- `fact_movie_metrics`: one row for each **movie and snapshot date**.
- `fact_user_feedback`: one row for each **user action**.
- `dim_movie`, `dim_date`, `dim_language`, `dim_genre`, `dim_user`: descriptive dimensions.
- `bridge_movie_genre`: maintains the many-to-many movie/genre relationship without duplicating metric facts.

## Airflow scheduling

`airflow_dag.py` contains the daily Airflow scheduling version: extract, transform and load. It requires Apache Airflow only when deployed to an Airflow environment. `run_pipeline.py` is the direct local runner.
