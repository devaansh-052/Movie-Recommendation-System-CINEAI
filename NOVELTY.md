# CineAI: explainable, feedback-adaptive movie discovery

Open **For You** in the navigation. The original browsing and data-flow pages remain available.

## Demonstration

1. Choose or create a local taste profile. Like five films in the favourite picker; title search uses the local trained catalogue.
2. Open “Why this movie?” on a recommendation. Its content, genre and director signals come from the actual engine. Use “More [genre]”, “Different director” or “Less action” to change the shortlist.
3. Move Discovery from 0 to 100. Higher values increase the weight on less widely rated films and penalise repeated genres. Relevance and Bayesian quality remain ranking factors.
4. Change language or runtime; these are hard constraints. Unknown runtimes are excluded when a time limit is set. “More of” is a soft genre preference.
5. Use “More like this”, “Not for me”, or Rate /10. The next list excludes movies already in the profile and learns from the new opinion. Remove a saved preference with its × to undo it.
6. Create another profile with different favourites. In Movie night select 2–5 profiles. Each candidate is scored using 50% average and 50% lowest member affinity; explicit session constraints still apply.
7. Open Compare results. It computes genre diversity, average vote count, and average catalogue rating for the existing trending-score baseline and adaptive shortlist. Export captures the full comparison as JSON.

## Algorithm

The existing ID-aligned sparse TF-IDF content matrix is reused. Each local profile has weighted positive and negative preferences. Likes weigh 1, saves 0.6, watched 0.2, clicks 0.05; ratings are centred on 5.5 and scaled to [-1,1]. Explicit opinions are not overwritten by passive events.

The profile's content centroid retrieves affinity for the full catalogue, combined with genre overlap and director agreement. Balanced weights are 0.65/0.25/0.10, Content similarity uses 0.90/0.08/0.02, Genre match uses 0.20/0.75/0.05. The content representation already weights metadata, so “Content similarity” is not a pure plot-only model.

For discovery d in [0,1], base score = (0.45 + 0.05d) × affinity + 0.25 × Bayesian quality + 0.30(1-d) × normalised log vote count + 0.25d × (1 - normalised log vote count). The best 600 candidates are reranked greedily, subtracting 0.22d × maximum genre similarity to an already selected film. These are heuristic, adjustable weights, not learned accuracy guarantees. Movies need at least 30 votes and Bayesian quality 4.5/10. No LLM or additional paid service is required.

Scores and per-member affinities are relative signals, not calibrated probabilities. Explanations report related positive examples and shared metadata. They do not invent thematic, emotional or content-safety labels.

## Evaluation and limits

Genre diversity is mean pairwise Jaccard distance between genre sets. Lower average vote count indicates reduced popularity exposure; it does not prove relevance or quality. The baseline and adaptive comparison share known-item exclusions, vote/quality floors and explicit language/runtime/genre/director exclusions. The baseline sorts the full eligible catalogue by the existing stored trending score.

The held-out check requires at least three strong positive preferences in the selected profile. It removes the most recently updated eligible positive film, recomputes the taste profile from remaining feedback and measures whether the hidden film appears in the top 10. Recall@10 and NDCG@10 are compared with the trending-score baseline. This check uses a single held-out film per eligible profile, so a small demo is exploratory evidence, not proof of superiority to commercial recommenders. For a report, gather independent ratings from consenting participants, freeze a split and weights, and evaluate many profiles before making performance claims. A user study can also measure choice satisfaction and time to select a film.

Profiles and interactions are stored in `backend/data/taste.sqlite3` (ignored by Git). These are local demo profiles, without login or access separation. Restarting the backend preserves preferences; browser storage remembers the selected profile. Existing My List watchlists remain browser-wide. Movies absent from the trained catalogue can be logged from the existing detail page but will not influence content affinity until the catalogue is retrained.

## Run and verify

Use the existing frontend on port 5173 and backend on port 8004. Backend startup initialises the local taste database. New API routes are under `/api/v1/taste` and appear in `/docs`.

Frontend validation: `npm run build`.

Backend behaviour checks: from `backend`, run `python -m unittest test_taste -v`. These use temporary SQLite data and a small deterministic catalogue, leaving real profiles unchanged.
