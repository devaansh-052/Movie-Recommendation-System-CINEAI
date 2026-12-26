"""Airflow DAG for scheduling the movie analytics ETL pipeline.

`run_pipeline.py` is the dependency-free local runner for this same flow.
"""

from __future__ import annotations

from datetime import date, datetime
from pathlib import Path

# Requires Apache Airflow only if this example is deployed to an Airflow host.
from airflow import DAG
from airflow.operators.python import PythonOperator

from etl import clean_movies, extract_tmdb_movies
from warehouse import connect, create_schema, load_warehouse


def extract_task(**context):
    raw_movies = extract_tmdb_movies()
    context["ti"].xcom_push(key="raw_movies", value=raw_movies)


def transform_task(**context):
    raw_movies = context["ti"].xcom_pull(key="raw_movies", task_ids="extract_tmdb")
    result = clean_movies(raw_movies)
    context["ti"].xcom_push(key="clean_movies", value=result.clean_rows)


def load_task(**context):
    clean_movies = context["ti"].xcom_pull(key="clean_movies", task_ids="transform_and_validate")
    output_db = Path(__file__).resolve().parent / "pipeline_output" / "movie_analytics_airflow.db"
    output_db.parent.mkdir(exist_ok=True)
    connection = connect(str(output_db))
    try:
        create_schema(connection)
        load_warehouse(connection, clean_movies, date.today().isoformat())
    finally:
        connection.close()


with DAG(
    dag_id="movie_analytics_etl",
    start_date=datetime(2025, 1, 1),
    schedule="@daily",
    catchup=False,
    tags=["cineai", "movie-analytics", "etl"],
) as dag:
    extract = PythonOperator(task_id="extract_tmdb", python_callable=extract_task)
    transform = PythonOperator(task_id="transform_and_validate", python_callable=transform_task)
    load = PythonOperator(task_id="load_star_warehouse", python_callable=load_task)
    extract >> transform >> load
