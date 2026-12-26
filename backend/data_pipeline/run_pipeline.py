"""Run the movie analytics ETL pipeline and build the warehouse.

This script is intentionally not imported by backend/main.py or the frontend.
"""

from __future__ import annotations

import json
from datetime import date, datetime, timezone
from pathlib import Path
from typing import Any

from etl import clean_movies, extract_tmdb_movies
from warehouse import connect, create_schema, genre_performance_mart, load_warehouse


PIPELINE_DIR = Path(__file__).resolve().parent
OUTPUT_DIR = PIPELINE_DIR / "pipeline_output"
BRONZE_FILE = OUTPUT_DIR / "bronze_movies.json"
SILVER_FILE = OUTPUT_DIR / "silver_movies.json"
REJECTS_FILE = OUTPUT_DIR / "rejected_rows.json"
WAREHOUSE_FILE = OUTPUT_DIR / "movie_analytics.db"
STATUS_FILE = OUTPUT_DIR / "pipeline_status.json"


def write_json(path: Path, payload: Any) -> None:
    path.write_text(json.dumps(payload, indent=2), encoding="utf-8")


def write_status(status: dict[str, Any]) -> None:
    write_json(STATUS_FILE, status)


def print_mart(rows: list[dict[str, Any]]) -> None:
    print("\n[serve] mart_genre_performance")
    print("  Genre              Movies   Allocated revenue       Avg rating")
    print("  " + "-" * 64)
    for row in rows:
        print(
            f"  {row['genre_name']:<18} {row['movie_count']:>3}"
            f"     ${row['allocated_revenue_usd']:>14,.0f}"
            f"       {row['average_rating']:>4.2f}"
        )


def main() -> None:
    OUTPUT_DIR.mkdir(exist_ok=True)
    snapshot_date = date.today().isoformat()
    started_at = datetime.now(timezone.utc).isoformat()
    status: dict[str, Any] = {
        "pipeline": "movie_analytics_etl",
        "status": "RUNNING",
        "started_at_utc": started_at,
        "snapshot_date": snapshot_date,
        "stages": [],
    }
    write_status(status)

    print("=" * 70)
    print("MOVIE ANALYTICS ETL PIPELINE")
    print(f"Batch date: {snapshot_date} | Status: RUNNING")
    print("=" * 70)
    try:
        print("[1/4] EXTRACT    Reading TMDB source records ...")
        raw_movies = extract_tmdb_movies()
        write_json(BRONZE_FILE, raw_movies)
        status["stages"].append({"stage": "extract", "status": "COMPLETED", "rows": len(raw_movies)})
        print(f"      COMPLETE  {len(raw_movies)} rows written to bronze layer")

        print("[2/4] TRANSFORM Validating, standardising, and deduplicating ...")
        result = clean_movies(raw_movies)
        write_json(SILVER_FILE, result.clean_rows)
        write_json(REJECTS_FILE, result.rejected_rows)
        status["stages"].append({
            "stage": "transform", "status": "COMPLETED", "accepted_rows": len(result.clean_rows),
            "duplicate_rows": result.duplicate_count, "rejected_rows": len(result.rejected_rows),
        })
        print(
            f"      COMPLETE  accepted={len(result.clean_rows)} | duplicates={result.duplicate_count} | "
            f"rejected={len(result.rejected_rows)}"
        )

        print("[3/4] LOAD       Creating the star schema and loading warehouse tables ...")
        connection = connect(str(WAREHOUSE_FILE))
        create_schema(connection)
        counts = load_warehouse(connection, result.clean_rows, snapshot_date)
        mart_rows = genre_performance_mart(connection)
        status["stages"].append({"stage": "load", "status": "COMPLETED", "table_counts": counts})
        print("      COMPLETE  " + " | ".join(f"{table}={count}" for table, count in counts.items()))

        print("[4/4] SERVE      Refreshing the genre-performance analytics mart ...")
        status["stages"].append({"stage": "serve", "status": "COMPLETED", "mart_rows": len(mart_rows)})
        print(f"      COMPLETE  mart_genre_performance contains {len(mart_rows)} rows")
        print_mart(mart_rows)
    except Exception as exc:
        status["status"] = "FAILED"
        status["error"] = str(exc)
        print(f"\nPIPELINE FAILED: {exc}")
        raise
    else:
        status["status"] = "COMPLETED"
        status["artifacts"] = {
            "bronze": BRONZE_FILE.name,
            "silver": SILVER_FILE.name,
            "rejected_rows": REJECTS_FILE.name,
            "warehouse": WAREHOUSE_FILE.name,
        }
        print("\nPIPELINE STATUS: COMPLETED")
        print(f"Status report: {STATUS_FILE}")
    finally:
        if "connection" in locals():
            connection.close()
        status["completed_at_utc"] = datetime.now(timezone.utc).isoformat()
        write_status(status)


if __name__ == "__main__":
    main()
