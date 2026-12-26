"""Behaviour checks with a small, isolated catalogue and temporary database."""
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace

import numpy as np
from scipy.sparse import csr_matrix

from taste import TasteEngine, TasteStore, RecommendBody


class AdaptiveRecommendationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.store = TasteStore(Path(self.temp.name) / 'taste.sqlite3')
        self.records = []
        matrix = []
        for i in range(12):
            genre = 'Science Fiction' if i < 6 else 'Comedy'
            self.records.append({'id': i + 1, 'title': f'Film {i + 1}', 'genres': genre,
                'director': 'Director A' if i % 2 == 0 else 'Director B',
                'vote_count': 100 + i * 100, 'wr_score': 7.0, 'vote_average': 7.0,
                'runtime': 0 if i == 0 else 80 + i * 5, 'original_language': 'en' if i % 2 == 0 else 'te',
                'release_date': '2020-01-01', 'poster_path': None, 'trending_score': .8})
            matrix.append([1, 0] if i < 6 else [0, 1])
        content = SimpleNamespace(records=self.records, matrix=csr_matrix(matrix, dtype=np.float32),
            id_to_index={r['id']: i for i, r in enumerate(self.records)},
            genre_sets=[{r['genres'].lower()} for r in self.records],
            directors=[r['director'].lower() for r in self.records])
        self.engine = TasteEngine(content, self.store)
        with self.store.connect() as db:
            db.execute("INSERT INTO profiles(id,name) VALUES ('other','Other viewer')")

    def tearDown(self):
        self.temp.cleanup()

    def test_likes_change_ranking_and_stay_with_profile(self):
        self.store.feedback('local', 1, 'liked')
        self.store.feedback('other', 7, 'liked')
        a = self.engine.recommend(RecommendBody(profile_ids=['local'], discovery=0, n=3))
        b = self.engine.recommend(RecommendBody(profile_ids=['other'], discovery=0, n=3))
        self.assertTrue(all('Science Fiction' in r['movie']['genre_names'] for r in a['results']))
        self.assertTrue(all('Comedy' in r['movie']['genre_names'] for r in b['results']))
        self.assertNotIn(1, [r['movie']['id'] for r in a['results']])

    def test_feedback_survives_reopening_database(self):
        self.store.feedback('local', 3, 'rated', 9)
        reopened = TasteStore(self.store.path)
        self.assertEqual(reopened.preferences('local')[0]['rating'], 9)

    def test_passive_events_do_not_overwrite_explicit_dislike(self):
        self.store.feedback('local', 1, 'disliked')
        self.store.feedback('local', 1, 'clicked')
        self.store.feedback('local', 1, 'saved')
        self.assertEqual(self.store.preferences('local')[0]['action'], 'disliked')
        result = self.engine.recommend(RecommendBody(discovery=0, n=1))
        self.assertIn('Comedy', result['results'][0]['movie']['genre_names'])

    def test_hard_constraints_exclude_unknown_runtime_and_wrong_language(self):
        options = RecommendBody(language='en', max_runtime=110, avoid_genre='Comedy', avoid_director='Director B', n=12)
        result = self.engine.recommend(options)
        self.assertTrue(result['results'])
        for r in result['results']:
            self.assertEqual(r['movie']['original_language'], 'en')
            self.assertTrue(0 < r['movie']['runtime'] <= 110)
            self.assertNotIn('Comedy', r['movie']['genre_names'])
        self.assertNotIn(1, [r['movie']['id'] for r in result['results']])

    def test_group_excludes_every_members_known_movies(self):
        self.store.feedback('local', 1, 'liked')
        self.store.feedback('other', 7, 'liked')
        result = self.engine.recommend(RecommendBody(profile_ids=['local', 'other'], n=10))
        ids = [r['movie']['id'] for r in result['results']]
        self.assertNotIn(1, ids)
        self.assertNotIn(7, ids)
        self.assertEqual(len(ids), len(set(ids)))
        self.assertTrue(all(len(r['members']) == 2 for r in result['results']))

    def test_removing_feedback_restores_candidate_eligibility(self):
        self.store.feedback('local', 1, 'liked')
        self.store.feedback('local', 1, 'neutral')
        self.assertEqual(self.store.preferences('local'), [])
        result = self.engine.recommend(RecommendBody(n=50))
        self.assertIn(1, [r['movie']['id'] for r in result['results']])

    def test_invalid_profiles_and_repeated_members_are_rejected(self):
        from fastapi import HTTPException
        with self.assertRaises(HTTPException):
            self.engine.recommend(RecommendBody(profile_ids=['missing']))
        with self.assertRaises(HTTPException):
            self.engine.recommend(RecommendBody(profile_ids=['local', 'local']))

    def test_empty_constraints_are_honest_and_holdout_does_not_mutate_profile(self):
        result = self.engine.recommend(RecommendBody(language='xx'))
        self.assertEqual(result['results'], [])
        self.assertEqual(result['metrics']['count'], 0)
        self.store.feedback('local', 1, 'liked')
        trial = self.engine.recommend(RecommendBody(n=50), {'local': []})
        self.assertIn(1, [r['movie']['id'] for r in trial['results']])
        self.assertEqual(len(self.store.preferences('local')), 1)


if __name__ == '__main__':
    unittest.main()
