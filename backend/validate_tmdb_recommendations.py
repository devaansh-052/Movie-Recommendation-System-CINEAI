"""Exercise CineAI's TMDB-backed detail-page recommendation endpoint.

The IDs below are test inputs only. Recommendation titles are always read from
the live API response; no expected recommendation lists are encoded here.
"""

from __future__ import annotations

import argparse
import json
from urllib.request import urlopen


TEST_MOVIES = [
    ("The End of Oak Street", 1101383),
    ("Obsession", 1339713),
    ("Spider-Man", 557),
    ("Interstellar", 157336),
    ("The Avengers", 24428),
    ("Get Out", 419430),
    ("Titanic", 597),
    ("Toy Story", 862),
    ("Superbad", 8363),
    ("Se7en", 807),
    ("The Matrix", 603),
]


def fetch(url: str) -> dict:
    with urlopen(url, timeout=20) as response:
        return json.loads(response.read().decode("utf-8"))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", default="http://127.0.0.1:8004")
    parser.add_argument("--count", type=int, default=12)
    args = parser.parse_args()

    failures: list[str] = []
    for selected_title, tmdb_id in TEST_MOVIES:
        payload = fetch(f"{args.base_url}/api/v1/movies/{tmdb_id}/recommendations?n={args.count}")
        results = payload.get("results", [])
        recommendation_ids = [movie.get("tmdb_id") for movie in results]
        titles = [movie.get("title", "") for movie in results]

        print(f"{selected_title} (TMDB {tmdb_id}) | source={payload.get('source')} | {len(results)} results")
        for rank, title in enumerate(titles, 1):
            print(f"  {rank}. {title}")

        if payload.get("tmdb_id") != tmdb_id:
            failures.append(f"{selected_title}: response TMDB ID did not match request")
        if tmdb_id in recommendation_ids:
            failures.append(f"{selected_title}: selected movie appeared in its own results")
        if len(recommendation_ids) != len(set(recommendation_ids)):
            failures.append(f"{selected_title}: duplicate TMDB recommendation IDs returned")
        if len(results) < min(5, args.count):
            failures.append(f"{selected_title}: fewer than five usable recommendations returned")

    if failures:
        raise SystemExit("\nFAIL:\n- " + "\n- ".join(failures))
    print("\nPASS: each test movie received its own ordered, unique TMDB-ID recommendation response.")


if __name__ == "__main__":
    main()
