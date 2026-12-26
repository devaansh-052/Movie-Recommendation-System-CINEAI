"""SQLite star-schema loader for the movie analytics data pipeline.

The table design maps directly to Snowflake/BigQuery concepts; SQLite is used
here so the pipeline can run with Python's standard library.
"""

from __future__ import annotations

import sqlite3
from datetime import date
from typing import Any


SCHEMA_SQL = """
PRAGMA foreign_keys = ON;

CREATE TABLE dim_date (
    date_key INTEGER PRIMARY KEY,
    calendar_date TEXT NOT NULL UNIQUE,
    year INTEGER NOT NULL,
    quarter INTEGER NOT NULL,
    month INTEGER NOT NULL,
    day INTEGER NOT NULL
);

CREATE TABLE dim_language (
    language_key INTEGER PRIMARY KEY AUTOINCREMENT,
    language_code TEXT NOT NULL UNIQUE,
    language_name TEXT NOT NULL
);

CREATE TABLE dim_movie (
    movie_key INTEGER PRIMARY KEY AUTOINCREMENT,
    tmdb_id INTEGER NOT NULL UNIQUE,
    title TEXT NOT NULL,
    release_date_key INTEGER NOT NULL REFERENCES dim_date(date_key),
    runtime_minutes INTEGER NOT NULL,
    budget_usd INTEGER NOT NULL
);

CREATE TABLE dim_genre (
    genre_key INTEGER PRIMARY KEY AUTOINCREMENT,
    source_genre_id INTEGER NOT NULL UNIQUE,
    genre_name TEXT NOT NULL
);

CREATE TABLE bridge_movie_genre (
    movie_key INTEGER NOT NULL REFERENCES dim_movie(movie_key),
    genre_key INTEGER NOT NULL REFERENCES dim_genre(genre_key),
    allocation_pct REAL NOT NULL CHECK (allocation_pct > 0 AND allocation_pct <= 1),
    PRIMARY KEY (movie_key, genre_key)
);

CREATE TABLE fact_movie_metrics (
    movie_key INTEGER NOT NULL REFERENCES dim_movie(movie_key),
    snapshot_date_key INTEGER NOT NULL REFERENCES dim_date(date_key),
    language_key INTEGER NOT NULL REFERENCES dim_language(language_key),
    revenue_usd INTEGER NOT NULL,
    average_rating REAL NOT NULL CHECK (average_rating BETWEEN 0 AND 10),
    vote_count INTEGER NOT NULL,
    popularity_score REAL NOT NULL,
    PRIMARY KEY (movie_key, snapshot_date_key)
);

CREATE TABLE dim_user (
    user_key INTEGER PRIMARY KEY AUTOINCREMENT,
    user_label TEXT NOT NULL UNIQUE,
    created_date_key INTEGER NOT NULL REFERENCES dim_date(date_key)
);

CREATE TABLE fact_user_feedback (
    feedback_key INTEGER PRIMARY KEY AUTOINCREMENT,
    user_key INTEGER NOT NULL REFERENCES dim_user(user_key),
    movie_key INTEGER NOT NULL REFERENCES dim_movie(movie_key),
    action_date_key INTEGER NOT NULL REFERENCES dim_date(date_key),
    action TEXT NOT NULL CHECK (action IN ('clicked', 'watched', 'saved', 'rated')),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5)
);

CREATE VIEW mart_genre_performance AS
SELECT
    g.genre_name,
    COUNT(DISTINCT f.movie_key) AS movie_count,
    ROUND(SUM(f.revenue_usd * b.allocation_pct), 2) AS allocated_revenue_usd,
    ROUND(AVG(f.average_rating), 2) AS average_rating,
    SUM(f.vote_count) AS total_votes
FROM fact_movie_metrics AS f
JOIN bridge_movie_genre AS b ON b.movie_key = f.movie_key
JOIN dim_genre AS g ON g.genre_key = b.genre_key
GROUP BY g.genre_name;
"""


def connect(db_path: str) -> sqlite3.Connection:
    connection = sqlite3.connect(db_path)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def create_schema(connection: sqlite3.Connection) -> None:
    """Create a fresh warehouse for the pipeline's latest batch."""
    tables = [
        "fact_user_feedback", "dim_user", "fact_movie_metrics", "bridge_movie_genre",
        "dim_genre", "dim_movie", "dim_language", "dim_date",
    ]
    for table in tables:
        connection.execute(f"DROP TABLE IF EXISTS {table}")
    connection.execute("DROP VIEW IF EXISTS mart_genre_performance")
    connection.executescript(SCHEMA_SQL)
    connection.commit()


def _date_key(iso_date: str) -> int:
    return int(iso_date.replace("-", ""))


def _upsert_date(connection: sqlite3.Connection, iso_date: str) -> int:
    parsed = date.fromisoformat(iso_date)
    key = _date_key(iso_date)
    connection.execute(
        """INSERT OR IGNORE INTO dim_date(date_key, calendar_date, year, quarter, month, day)
           VALUES (?, ?, ?, ?, ?, ?)""",
        (key, iso_date, parsed.year, (parsed.month - 1) // 3 + 1, parsed.month, parsed.day),
    )
    return key


def _key(connection: sqlite3.Connection, table: str, key_column: str, where_column: str, value: Any) -> int:
    row = connection.execute(
        f"SELECT {key_column} FROM {table} WHERE {where_column} = ?", (value,)
    ).fetchone()
    if row is None:
        raise RuntimeError(f"Missing key in {table}: {where_column}={value!r}")
    return int(row[key_column])


def load_warehouse(connection: sqlite3.Connection, clean_movies: list[dict[str, Any]], snapshot_date: str) -> dict[str, int]:
    """Load dimensions, facts, the multi-genre bridge, and sample feedback."""
    snapshot_date_key = _upsert_date(connection, snapshot_date)
    movie_keys: dict[int, int] = {}

    for movie in clean_movies:
        release_date_key = _upsert_date(connection, movie["release_date"])
        connection.execute(
            "INSERT OR IGNORE INTO dim_language(language_code, language_name) VALUES (?, ?)",
            (movie["language_code"], movie["language_name"]),
        )
        language_key = _key(connection, "dim_language", "language_key", "language_code", movie["language_code"])
        connection.execute(
            """INSERT INTO dim_movie(tmdb_id, title, release_date_key, runtime_minutes, budget_usd)
               VALUES (?, ?, ?, ?, ?)""",
            (movie["movie_id"], movie["title"], release_date_key, movie["runtime_minutes"], movie["budget_usd"]),
        )
        movie_key = _key(connection, "dim_movie", "movie_key", "tmdb_id", movie["movie_id"])
        movie_keys[movie["movie_id"]] = movie_key

        genres = movie["genres"]
        allocation_pct = round(1 / len(genres), 6)
        for genre in genres:
            connection.execute(
                "INSERT OR IGNORE INTO dim_genre(source_genre_id, genre_name) VALUES (?, ?)",
                (genre["genre_id"], genre["genre_name"]),
            )
            genre_key = _key(connection, "dim_genre", "genre_key", "source_genre_id", genre["genre_id"])
            connection.execute(
                "INSERT INTO bridge_movie_genre(movie_key, genre_key, allocation_pct) VALUES (?, ?, ?)",
                (movie_key, genre_key, allocation_pct),
            )

        connection.execute(
            """INSERT INTO fact_movie_metrics(
                    movie_key, snapshot_date_key, language_key, revenue_usd,
                    average_rating, vote_count, popularity_score
                ) VALUES (?, ?, ?, ?, ?, ?, ?)""",
            (
                movie_key, snapshot_date_key, language_key, movie["revenue_usd"],
                movie["average_rating"], movie["vote_count"], movie["popularity_score"],
            ),
        )

    for user_label in ("analyst_01", "analyst_02"):
        connection.execute(
            "INSERT OR IGNORE INTO dim_user(user_label, created_date_key) VALUES (?, ?)",
            (user_label, snapshot_date_key),
        )

    feedback_events = [
        ("analyst_01", 101, "watched", 5),
        ("analyst_01", 103, "saved", None),
        ("analyst_02", 102, "rated", 4),
    ]
    for user_label, tmdb_id, action, rating in feedback_events:
        user_key = _key(connection, "dim_user", "user_key", "user_label", user_label)
        connection.execute(
            """INSERT INTO fact_user_feedback(user_key, movie_key, action_date_key, action, rating)
               VALUES (?, ?, ?, ?, ?)""",
            (user_key, movie_keys[tmdb_id], snapshot_date_key, action, rating),
        )

    connection.commit()
    return {
        "dim_movie": connection.execute("SELECT COUNT(*) FROM dim_movie").fetchone()[0],
        "dim_genre": connection.execute("SELECT COUNT(*) FROM dim_genre").fetchone()[0],
        "fact_movie_metrics": connection.execute("SELECT COUNT(*) FROM fact_movie_metrics").fetchone()[0],
        "fact_user_feedback": connection.execute("SELECT COUNT(*) FROM fact_user_feedback").fetchone()[0],
    }


def genre_performance_mart(connection: sqlite3.Connection) -> list[dict[str, Any]]:
    rows = connection.execute(
        "SELECT * FROM mart_genre_performance ORDER BY allocated_revenue_usd DESC, genre_name"
    ).fetchall()
    return [dict(row) for row in rows]
