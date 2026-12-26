"""Persistent local profiles and controllable, explainable content recommendations.

Profiles are local demo identities, not authenticated accounts. No external AI
service is used: explanations are derived from the exact ranking inputs.
"""
from __future__ import annotations

import os
import sqlite3
import time
import uuid
from contextlib import contextmanager
from pathlib import Path
from typing import Literal

import numpy as np
from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field
from scipy.sparse import csr_matrix

from recommender import _as_float, _as_int, _build_recommendation_result


class ProfileBody(BaseModel):
    name: str = Field(min_length=1, max_length=40)


class FeedbackBody(BaseModel):
    movie_id: int = Field(gt=0)
    action: Literal['liked', 'disliked', 'saved', 'watched', 'rated', 'clicked', 'neutral']
    rating: float | None = Field(default=None, ge=1, le=10)


class RecommendBody(BaseModel):
    profile_ids: list[str] = Field(default_factory=lambda: ['local'], min_length=1, max_length=5)
    discovery: float = Field(default=0.35, ge=0, le=1)
    focus: Literal['balanced', 'content', 'genre'] = 'balanced'
    focus_genre: str = Field(default='', max_length=40)
    avoid_genre: str = Field(default='', max_length=40)
    avoid_director: str = Field(default='', max_length=150)
    language: str = Field(default='', max_length=8)
    max_runtime: int | None = Field(default=None, ge=30, le=400)
    n: int = Field(default=12, ge=1, le=50)


class TasteStore:
    def __init__(self, path: str | Path):
        self.path = str(path)
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        with self.connect() as db:
            db.executescript('''
                CREATE TABLE IF NOT EXISTS profiles (
                    id TEXT PRIMARY KEY, name TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
                CREATE TABLE IF NOT EXISTS preferences (
                    profile_id TEXT NOT NULL REFERENCES profiles(id), movie_id INTEGER NOT NULL,
                    action TEXT NOT NULL, rating REAL, updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
                    PRIMARY KEY(profile_id, movie_id));
                CREATE TABLE IF NOT EXISTS interactions (
                    id INTEGER PRIMARY KEY, profile_id TEXT NOT NULL REFERENCES profiles(id),
                    movie_id INTEGER NOT NULL, action TEXT NOT NULL, rating REAL,
                    created_at TEXT DEFAULT CURRENT_TIMESTAMP);
                INSERT OR IGNORE INTO profiles(id,name) VALUES ('local','My taste');
            ''')

    @contextmanager
    def connect(self):
        db = sqlite3.connect(self.path, timeout=15)
        db.row_factory = sqlite3.Row
        db.execute('PRAGMA foreign_keys=ON')
        try:
            with db:
                yield db
        finally:
            db.close()

    def profiles(self):
        with self.connect() as db:
            return [dict(row) for row in db.execute('''
                SELECT p.*, COUNT(f.movie_id) AS feedback_count FROM profiles p
                LEFT JOIN preferences f ON p.id=f.profile_id AND f.action!='neutral'
                GROUP BY p.id ORDER BY p.created_at, p.rowid''')]

    def require(self, profile_id):
        with self.connect() as db:
            if not db.execute('SELECT 1 FROM profiles WHERE id=?', (profile_id,)).fetchone():
                raise HTTPException(404, 'Taste profile not found.')

    def preferences(self, profile_id):
        self.require(profile_id)
        with self.connect() as db:
            return [dict(row) for row in db.execute(
                "SELECT * FROM preferences WHERE profile_id=? AND action!='neutral' ORDER BY updated_at, rowid",
                (profile_id,))]

    def feedback(self, profile_id, movie_id, action, rating=None):
        self.require(profile_id)
        if action == 'rated' and rating is None:
            raise HTTPException(422, 'A rating is required for rated feedback.')
        with self.connect() as db:
            db.execute('INSERT INTO interactions(profile_id,movie_id,action,rating) VALUES (?,?,?,?)',
                       (profile_id, movie_id, action, rating))
            # Clicks and watch events are logged without overwriting explicit opinions.
            previous = db.execute('SELECT action FROM preferences WHERE profile_id=? AND movie_id=?',
                                  (profile_id, movie_id)).fetchone()
            if not (previous and previous['action'] in ('liked', 'disliked', 'rated')
                    and action in ('clicked', 'watched', 'saved')):
                db.execute('''INSERT INTO preferences(profile_id,movie_id,action,rating) VALUES (?,?,?,?)
                    ON CONFLICT(profile_id,movie_id) DO UPDATE SET action=excluded.action,
                    rating=excluded.rating, updated_at=CURRENT_TIMESTAMP''',
                           (profile_id, movie_id, action, rating))


def weight(preference):
    if preference['action'] == 'rated':
        return (float(preference['rating']) - 5.5) / 4.5
    return {'liked': 1.0, 'disliked': -1.0, 'saved': .6, 'watched': .2,
            'clicked': .05}.get(preference['action'], 0.0)


class TasteEngine:
    def __init__(self, content, store):
        self.content = content
        self.store = store
        self.records = content.records
        self.ids = np.array([int(row['id']) for row in self.records])
        self.genre_labels = sorted(set().union(*content.genre_sets))
        self.genres = np.array([[float(g in gs) for g in self.genre_labels]
                               for gs in content.genre_sets], dtype=np.float32)
        self.votes = np.array([_as_float(r.get('vote_count')) for r in self.records])
        # Bayesian quality is already trained on the catalogue; scale is 0..10.
        self.quality = np.clip(np.array([_as_float(r.get('wr_score')) for r in self.records]) / 10, 0, 1)
        log_votes = np.log1p(self.votes)
        self.exposure = np.clip(log_votes / max(float(np.quantile(log_votes, .99)), 1), 0, 1)
        self.runtimes = np.array([_as_float(r.get('runtime')) for r in self.records])
        self.languages = np.array([str(r.get('original_language', '')) for r in self.records])

    def movie(self, index):
        row = self.records[index]
        result = _build_recommendation_result(row, 0, 0, 'hybrid', 0, '')['movie']
        result['runtime'] = _as_int(row.get('runtime'))
        result['director'] = str(row.get('director') or '')
        return result

    def profile_signals(self, preferences, focus):
        pairs = [(self.content.id_to_index[p['movie_id']], weight(p)) for p in preferences
                 if p['movie_id'] in self.content.id_to_index]
        positive = [(i, w) for i, w in pairs if w > 0]
        negative = [(i, -w) for i, w in pairs if w < 0]
        semantic = np.zeros(len(self.records))
        genre = np.zeros(len(self.records))
        director = np.zeros(len(self.records))
        for values, sign in ((positive, 1), (negative, -.55)):
            if not values:
                continue
            indexes, weights = zip(*values)
            weights = np.array(weights)
            centroid = csr_matrix(weights.reshape(1, -1)) @ self.content.matrix[list(indexes)]
            centroid = centroid / max(float(weights.sum()), .01)
            semantic += sign * np.asarray((self.content.matrix @ centroid.T).toarray()).ravel()
            taste = np.average(self.genres[list(indexes)], axis=0, weights=weights)
            genre += sign * (self.genres @ taste) / np.maximum(self.genres.sum(axis=1), 1)
            for i, w in values:
                if self.content.directors[i]:
                    director += sign * w / weights.sum() * np.array(
                        [d == self.content.directors[i] for d in self.content.directors])
        negative_genre_penalty = np.clip(-genre, 0, 1)
        semantic = np.clip(semantic * 2.5, 0, 1)
        genre = np.clip(genre, 0, 1)
        director = np.clip(director, 0, 1)
        coefficients = {'balanced': (.65, .25, .10), 'content': (.90, .08, .02), 'genre': (.20, .75, .05)}[focus]
        relevance = sum(c * v for c, v in zip(coefficients, (semantic, genre, director)))
        if not positive:
            relevance = np.clip(.65 * self.quality + .35 * self.exposure - .25 * negative_genre_penalty, 0, 1)
        return relevance, semantic, genre, director, positive

    def recommend(self, options, overrides=None):
        started = time.perf_counter()
        profile_ids = list(dict.fromkeys(options.profile_ids))
        if len(profile_ids) != len(options.profile_ids):
            raise HTTPException(422, 'Choose different profiles for a group.')
        preferences = [overrides[p] if overrides and p in overrides else self.store.preferences(p)
                       for p in profile_ids]
        signals = [self.profile_signals(p, options.focus) for p in preferences]
        individual = np.array([s[0] for s in signals])
        relevance = .5 * individual.mean(axis=0) + .5 * individual.min(axis=0)
        if options.focus_genre:
            if options.focus_genre.lower() not in self.genre_labels:
                raise HTTPException(422, 'Unknown genre.')
            relevance = .7 * relevance + .3 * self.genres[:, self.genre_labels.index(options.focus_genre.lower())]
        known = {p['movie_id'] for prefs in preferences for p in prefs}
        mask = ~np.isin(self.ids, list(known))
        # Require useful metadata and a modest evidence floor for hidden gems.
        mask &= (self.votes >= 30) & (self.quality >= .45)
        if options.language:
            mask &= self.languages == options.language
        if options.max_runtime:
            mask &= (self.runtimes > 0) & (self.runtimes <= options.max_runtime)
        if options.avoid_genre:
            mask &= np.array([options.avoid_genre.lower() not in gs for gs in self.content.genre_sets])
        if options.avoid_director:
            mask &= np.array([d != options.avoid_director.lower() for d in self.content.directors])
        exploration = options.discovery
        novelty = 1 - self.exposure
        base = ((.45 + .05 * exploration) * relevance + .25 * self.quality
                + .30 * (1 - exploration) * self.exposure + .25 * exploration * novelty)
        eligible = np.flatnonzero(mask)
        pool = eligible[np.argsort(-base[eligible], kind='stable')[:600]]
        selected = []
        redundancy = np.zeros(len(pool))
        while len(selected) < min(options.n, len(pool)):
            objective = base[pool] - .22 * exploration * redundancy
            if selected:
                objective[np.isin(pool, selected)] = -np.inf
            best = int(pool[int(np.argmax(objective))])
            selected.append(best)
            a = self.genres[pool]
            b = self.genres[best]
            overlap = (a * b).sum(axis=1)
            similarity = overlap / np.maximum(a.sum(axis=1) + b.sum() - overlap, 1)
            redundancy = np.maximum(redundancy, similarity)
        names = {p['id']: p['name'] for p in self.store.profiles()}
        results = []
        for rank, index in enumerate(selected, 1):
            reasons = []
            seeds = signals[0][4]
            if seeds:
                seed_indexes = [s[0] for s in seeds]
                similarities = (self.content.matrix[seed_indexes] @ self.content.matrix[index].T).toarray().ravel()
                best_seed = seed_indexes[int(np.argmax(similarities))]
                shared = sorted(self.content.genre_sets[index] & self.content.genre_sets[best_seed])
                if similarities.max() > .01:
                    reasons.append(f"Content related to {self.records[best_seed]['title']}")
                if shared:
                    reasons.append('Shared genres: ' + ', '.join(shared[:3]))
                if self.content.directors[index] and self.content.directors[index] == self.content.directors[best_seed]:
                    reasons.append('Same director: ' + str(self.records[index].get('director', '')))
            else:
                reasons.append('Quality and popularity starting point; add likes to personalise')
            if options.focus_genre and options.focus_genre.lower() in self.content.genre_sets[index]:
                reasons.append('Matches your ' + options.focus_genre + ' adjustment')
            if exploration >= .5 and self.exposure[index] < .5:
                reasons.append('Less widely rated discovery')
            if len(profile_ids) > 1:
                reasons.insert(0, 'Balances average and lowest member affinity')
            results.append({
                'movie': self.movie(index), 'rank': rank, 'score': round(float(base[index]) * 100, 1),
                'algorithm': 'hybrid', 'confidence': float(relevance[index]), 'reason': ' · '.join(reasons),
                'signals': {label: round(float(np.mean([s[i][index] for s in signals])) * 100, 1)
                            for label, i in [('Content', 1), ('Genres', 2), ('Director', 3)]},
                'members': [{'id': p, 'name': names.get(p, p), 'affinity': round(float(individual[j, index]) * 100, 1)}
                            for j, p in enumerate(profile_ids)],
            })
        return {'results': results, 'metrics': self.metrics(selected),
                'elapsed_ms': round((time.perf_counter() - started) * 1000, 1),
                'profile_count': len(profile_ids), 'catalogue_size': len(self.records),
                'learned_from': sum(len(s[4]) for s in signals),
                'score_note': 'Ranking scores and affinities are relative signals, not probabilities of enjoyment.'}

    def metrics(self, indexes):
        pairs = []
        for pos, i in enumerate(indexes):
            for j in indexes[:pos]:
                a, b = self.content.genre_sets[i], self.content.genre_sets[j]
                pairs.append(1 - len(a & b) / max(len(a | b), 1))
        return {'genre_diversity': round(float(np.mean(pairs)) if pairs else 0, 3),
                'mean_vote_count': round(float(np.mean(self.votes[indexes])) if indexes else 0),
                'mean_rating': round(float(np.mean([_as_float(self.records[i].get('vote_average')) for i in indexes])) if indexes else 0, 2),
                'count': len(indexes)}


router = APIRouter(prefix='/api/v1/taste', tags=['Adaptive discovery'])
engine: TasteEngine | None = None
store: TasteStore | None = None


def initialise(content):
    global engine, store
    store = TasteStore(os.getenv('CINEAI_TASTE_DB', str(Path(__file__).parent / 'data' / 'taste.sqlite3')))
    engine = TasteEngine(content, store)


def ready():
    if engine is None or store is None:
        raise HTTPException(503, 'Recommendation models are still loading.')


@router.get('/profiles')
def profiles():
    ready()
    return store.profiles()


@router.post('/profiles', status_code=201)
def create_profile(body: ProfileBody):
    ready()
    name = body.name.strip()
    if not name:
        raise HTTPException(422, 'Enter a profile name.')
    profile_id = uuid.uuid4().hex
    with store.connect() as db:
        db.execute('INSERT INTO profiles(id,name) VALUES (?,?)', (profile_id, name))
    return next(p for p in store.profiles() if p['id'] == profile_id)


@router.get('/profiles/{profile_id}')
def get_profile(profile_id: str):
    ready()
    preferences = store.preferences(profile_id)
    return {'preferences': [{**p, 'movie': engine.movie(engine.content.id_to_index[p['movie_id']])}
                            for p in preferences if p['movie_id'] in engine.content.id_to_index]}


@router.post('/profiles/{profile_id}/feedback')
def feedback(profile_id: str, body: FeedbackBody):
    ready()
    if body.movie_id not in engine.content.id_to_index:
        raise HTTPException(404, 'This movie is not in the local recommendation catalogue.')
    store.feedback(profile_id, body.movie_id, body.action, body.rating)
    return {'status': 'ok'}


@router.get('/catalogue')
def catalogue(q: str = Query('', max_length=100)):
    ready()
    query = q.strip().casefold()
    matches = [i for i, r in enumerate(engine.records) if not query or query in str(r['title']).casefold()]
    matches.sort(key=lambda i: (str(engine.records[i]['title']).casefold() == query, engine.votes[i]), reverse=True)
    return [engine.movie(i) for i in matches[:24]]


@router.post('/recommend')
def recommend(body: RecommendBody):
    ready()
    return engine.recommend(body)


@router.post('/compare')
def compare(body: RecommendBody):
    ready()
    adaptive = engine.recommend(body)
    known = {p['movie_id'] for pid in body.profile_ids for p in store.preferences(pid)}
    baseline = [r for r in engine.records if int(r['id']) not in known
                and (not body.language or r.get('original_language') == body.language)
                and (not body.max_runtime or 0 < _as_float(r.get('runtime')) <= body.max_runtime)
                and (not body.avoid_genre or body.avoid_genre.lower() not in engine.content.genre_sets[engine.content.id_to_index[int(r['id'])]])
                and (not body.avoid_director or body.avoid_director.lower() != engine.content.directors[engine.content.id_to_index[int(r['id'])]])
                and _as_float(r.get('vote_count')) >= 30 and _as_float(r.get('wr_score')) >= 4.5]
    baseline.sort(key=lambda r: _as_float(r.get('trending_score')), reverse=True)
    indexes = [engine.content.id_to_index[int(r['id'])] for r in baseline[:body.n]]
    heldout = []
    for pid in body.profile_ids:
        prefs = store.preferences(pid)
        positives = [p for p in prefs if weight(p) >= .55 and p['movie_id'] in engine.content.id_to_index
                     and engine.votes[engine.content.id_to_index[p['movie_id']]] >= 30
                     and engine.quality[engine.content.id_to_index[p['movie_id']]] >= .45]
        if len(positives) < 3:
            continue
        target = positives[-1]['movie_id']
        training = [p for p in prefs if p['movie_id'] != target]
        # Hold out the last positive preference, using no session filters or group signals.
        trial = engine.recommend(RecommendBody(profile_ids=[pid], discovery=body.discovery, n=10), {pid: training})
        ranks = [i + 1 for i, item in enumerate(trial['results']) if item['movie']['id'] == target]
        baseline_ids = [int(r['id']) for r in sorted(engine.records, key=lambda r: _as_float(r.get('trending_score')), reverse=True)
                        if int(r['id']) not in {p['movie_id'] for p in training}
                        and _as_float(r.get('vote_count')) >= 30 and _as_float(r.get('wr_score')) >= 4.5][:10]
        baseline_rank = baseline_ids.index(target) + 1 if target in baseline_ids else None
        heldout.append({'profile': pid, 'target_movie_id': target, 'adaptive_rank': ranks[0] if ranks else None,
                        'baseline_rank': baseline_rank})
    def accuracy(kind):
        values = [r[kind + '_rank'] for r in heldout]
        return {'recall_at_10': round(sum(r is not None for r in values) / len(values), 3),
                'ndcg_at_10': round(sum(1 / np.log2(r + 1) if r else 0 for r in values) / len(values), 3)} if values else None
    return {'adaptive': adaptive, 'baseline': {'metrics': engine.metrics(indexes),
            'movies': [engine.movie(i) for i in indexes]},
            'evaluation': {'eligible_profiles': len(heldout), 'adaptive': accuracy('adaptive'),
                           'baseline': accuracy('baseline'), 'holdouts': heldout,
                           'method': 'Leave the most recently updated positive movie out of each eligible profile; train on remaining feedback. At least three positive preferences required. Small local samples are exploratory, not proof of superiority.'},
            'method': 'Same catalogue, exclusions and hard constraints; baseline sorted by existing trending score. Diversity is mean pairwise genre Jaccard distance (0–1). Vote count measures exposure, not accuracy.'}
