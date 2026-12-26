import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { ArrowRight, Check, Compass, Film, Heart, Info, Plus, Search, SlidersHorizontal, Sparkles, ThumbsDown, Users, X } from 'lucide-react'
import type { Movie, RecommendationResult } from '../../types'
import { openMovieDetail } from '../../store/slices/uiSlice'
import { recommendationApi } from '../../store/api/recommendationApi'
import { notifyTasteChanged, selectTasteProfile, tasteRequest, useTasteProfile } from './tasteClient'
import styles from './TasteStudio.module.css'

type TasteMovie = Movie & { director: string }
type Profile = { id: string; name: string; feedback_count: number }
type Preference = { movie_id: number; action: string; rating?: number; movie: TasteMovie }
type Pick = RecommendationResult & { movie: TasteMovie; signals: Record<string, number>; members: { id: string; name: string; affinity: number }[] }
type Metrics = { genre_diversity: number; mean_vote_count: number; mean_rating: number; count: number }
type Result = { results: Pick[]; metrics: Metrics; elapsed_ms: number; learned_from: number; catalogue_size: number }
type Accuracy = { recall_at_10: number; ndcg_at_10: number }
type Comparison = { adaptive: Result; baseline: { metrics: Metrics; movies: TasteMovie[] }; method: string;
  evaluation: { eligible_profiles: number; adaptive: Accuracy | null; baseline: Accuracy | null; method: string } }
const GENRES = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror', 'Mystery', 'Romance', 'Science Fiction', 'Thriller']
const LANGUAGES = [['', 'Any language'], ['en', 'English'], ['hi', 'Hindi'], ['te', 'Telugu'], ['ta', 'Tamil'], ['ml', 'Malayalam'], ['kn', 'Kannada'], ['ko', 'Korean'], ['ja', 'Japanese'], ['fr', 'French'], ['es', 'Spanish']]

function Poster({ movie }: { movie: TasteMovie }) {
  const [broken, setBroken] = useState(false)
  return movie.poster_path && !broken
    ? <img src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`} alt={movie.title} loading="lazy" onError={() => setBroken(true)} />
    : <div className={styles.posterFallback}><Film size={32} /><span>{movie.title}</span></div>
}

export function TasteStudio() {
  const dispatch = useDispatch()
  const profileId = useTasteProfile()
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [preferences, setPreferences] = useState<Preference[]>([])
  const [tab, setTab] = useState<'personal' | 'group' | 'evidence'>('personal')
  const [members, setMembers] = useState<string[]>([])
  const [newName, setNewName] = useState('')
  const [addingProfile, setAddingProfile] = useState(false)
  const [search, setSearch] = useState('')
  const [catalogue, setCatalogue] = useState<TasteMovie[]>([])
  const [searching, setSearching] = useState(false)
  const [showSeeds, setShowSeeds] = useState(true)
  const [discovery, setDiscovery] = useState(35)
  const [focus, setFocus] = useState('balanced')
  const [focusGenre, setFocusGenre] = useState('')
  const [avoidGenre, setAvoidGenre] = useState('')
  const [avoidDirector, setAvoidDirector] = useState('')
  const [language, setLanguage] = useState('')
  const [runtime, setRuntime] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [comparison, setComparison] = useState<Comparison | null>(null)
  const [loading, setLoading] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [revision, setRevision] = useState(0)
  const [expanded, setExpanded] = useState<number | null>(null)
  const profile = profiles.find(p => p.id === profileId)
  const liked = preferences.filter(p => p.action === 'liked' || p.action === 'saved' || (p.action === 'rated' && (p.rating || 0) >= 7))
  const groupReady = tab !== 'group' || members.length >= 2
  const visibleResult = groupReady ? result : null
  const visibleLoading = groupReady && loading

  useEffect(() => {
    const controller = new AbortController()
    Promise.all([tasteRequest<Profile[]>('/profiles', undefined, controller.signal),
      tasteRequest<{preferences: Preference[]}>(`/profiles/${profileId}`, undefined, controller.signal)])
      .then(([items, detail]) => { setProfiles(items); setPreferences(detail.preferences) })
      .catch(e => { if (e.name !== 'AbortError') setError(e.message) })
    return () => controller.abort()
  }, [profileId, revision])

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      setSearching(true)
      tasteRequest<TasteMovie[]>(`/catalogue?q=${encodeURIComponent(search)}`, undefined, controller.signal)
        .then(setCatalogue).catch(e => { if (e.name !== 'AbortError') setError(e.message) })
        .finally(() => { if (!controller.signal.aborted) setSearching(false) })
    }, 250)
    return () => { window.clearTimeout(timer); controller.abort() }
  }, [search])

  useEffect(() => {
    if (!groupReady) return
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      setLoading(true)
      setError('')
      setComparison(null)
      const options = { profile_ids: tab === 'group' ? members : [profileId], discovery: discovery / 100,
        focus, focus_genre: focusGenre, avoid_genre: avoidGenre, avoid_director: avoidDirector,
        language, max_runtime: runtime ? Number(runtime) : null, n: 12 }
      tasteRequest<Result | Comparison>(tab === 'evidence' ? '/compare' : '/recommend', options, controller.signal)
        .then(data => {
          if ('adaptive' in data) { setComparison(data); setResult(data.adaptive) }
          else setResult(data)
        }).catch(e => { if (e.name !== 'AbortError') { setError(e.message); setResult(null) } })
        .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    }, 250)
    return () => { window.clearTimeout(timer); controller.abort() }
  }, [profileId, tab, members, discovery, focus, focusGenre, avoidGenre, avoidDirector, language, runtime, revision, groupReady])

  async function saveFeedback(movie: TasteMovie, action: string, rating?: number) {
    setPending(true); setError('')
    try {
      await tasteRequest(`/profiles/${profileId}/feedback`, { movie_id: movie.id, action, rating })
      setNotice(action === 'neutral' ? `Removed ${movie.title} from your taste profile.` : `Saved for ${profile?.name || 'you'}. Recommendations updated.`)
      setRevision(r => r + 1)
      dispatch(recommendationApi.util.invalidateTags(['Recommendations']))
      notifyTasteChanged()
    } catch (e) { setError((e as Error).message) }
    finally { setPending(false) }
  }
  async function createProfile(event: React.FormEvent) {
    event.preventDefault(); setPending(true); setError('')
    try {
      const created = await tasteRequest<Profile>('/profiles', { name: newName })
      selectTasteProfile(created.id); setNewName(''); setAddingProfile(false); setShowSeeds(true)
      setRevision(r => r + 1)
      setNotice(`Created ${created.name}. Choose a few favourites to get started.`)
    } catch (e) { setError((e as Error).message) }
    finally { setPending(false) }
  }
  function resetControls() {
    setDiscovery(35); setFocus('balanced'); setFocusGenre(''); setAvoidGenre(''); setAvoidDirector(''); setLanguage(''); setRuntime('')
    setNotice(''); setExpanded(null)
  }
  function switchProfile(id: string) {
    selectTasteProfile(id); setResult(null); setPreferences([]); setNotice(''); setExpanded(null)
    dispatch(recommendationApi.util.invalidateTags(['Recommendations']))
  }
  function exportComparison() {
    if (!comparison) return
    const url = URL.createObjectURL(new Blob([JSON.stringify(comparison, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a'); link.href = url; link.download = 'cineai-comparison.json'; link.click(); URL.revokeObjectURL(url)
  }

  return <div className={styles.page}>
    <div className={styles.hero}>
      <div><span className={styles.eyebrow}><Sparkles size={14} /> A LITTLE MORE YOU. A LITTLE LESS SCROLLING.</span>
        <h1>Your taste.<br /><span>Your next great film.</span></h1>
        <p>Teach CineAI what you love. Shape the discovery. See why every pick made the cut.</p>
      </div>
      <div className={styles.profileBox}><label htmlFor="taste-profile">WHO’S WATCHING?</label>
        <div className={styles.profileSelect}><span className={styles.avatar}>{(profile?.name || 'M').slice(0, 1).toUpperCase()}</span>
          <select id="taste-profile" value={profileId} onChange={e => switchProfile(e.target.value)}>
            {profiles.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select><button onClick={() => setAddingProfile(!addingProfile)} aria-label="Add taste profile"><Plus size={18} /></button>
        </div><small>Local profiles · preferences saved on this server</small>
        {addingProfile && <form onSubmit={createProfile} className={styles.newProfile}>
          <input aria-label="New profile name" placeholder="Profile name" maxLength={40} value={newName} onChange={e => setNewName(e.target.value)} required />
          <button disabled={pending || !newName.trim()} type="submit">Create</button>
        </form>}
      </div>
    </div>

    <div className={styles.tabs} role="tablist" aria-label="Recommendation modes">
      {([['personal', Compass, 'For you'], ['group', Users, 'Movie night'], ['evidence', SlidersHorizontal, 'Compare results']] as const).map(([value, Icon, label]) =>
        <button key={value} role="tab" aria-selected={tab === value} className={tab === value ? styles.activeTab : ''} onClick={() => setTab(value)}><Icon size={17} />{label}</button>)}
    </div>
    {error && <div role="alert" className={styles.error}>{error}<button onClick={() => setRevision(r => r + 1)}>Retry</button></div>}
    <div className={styles.notice} role="status" aria-live="polite">{notice}</div>

    {tab === 'group' ? <section className={styles.panel}>
      <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>GOOD FILMS. COMMON GROUND.</span><h2>Find something everyone can enjoy.</h2><p>Choose 2–5 profiles. We balance the average taste match with the lowest member match.</p></div><Users size={32} /></div>
      <div className={styles.chips}>{profiles.map(p => <button key={p.id} aria-pressed={members.includes(p.id)} className={members.includes(p.id) ? styles.selected : ''}
        disabled={!members.includes(p.id) && members.length >= 5}
        onClick={() => setMembers(current => current.includes(p.id) ? current.filter(id => id !== p.id) : [...current, p.id])}>
        {members.includes(p.id) ? <Check size={14} /> : <Plus size={14} />}{p.name}<small>{p.feedback_count} preferences</small></button>)}</div>
      {profiles.length < 2 && <p className={styles.hint}>Use the + beside your profile to add another viewer, then give each viewer a few likes.</p>}
      {members.some(id => !profiles.find(p => p.id === id)?.feedback_count) && <p className={styles.hint}>A viewer without feedback starts with quality and popularity signals. Add likes for a meaningful group match.</p>}
    </section> : <section className={styles.panel}>
      <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>START WITH WHAT YOU LOVE</span><h2>{liked.length ? `${liked.length} ${liked.length === 1 ? 'favourite' : 'favourites'}. A taste that’s yours.` : 'Pick a few favourites.'}</h2>
        <p>Five is a great start. Likes and ratings change your next recommendations immediately.</p></div>
        <button className={styles.secondary} onClick={() => setShowSeeds(!showSeeds)}>{showSeeds ? 'Hide picker' : 'Edit your taste'}<Plus size={16} /></button></div>
      {preferences.length > 0 && <div className={styles.savedChips}>{preferences.map(p => <span key={p.movie_id}>
        {p.action === 'disliked' ? '↓' : '♥'} {p.movie.title}{p.action === 'rated' ? ` · ${p.rating}/10` : ''}
        <button disabled={pending} aria-label={`Remove preference for ${p.movie.title}`} onClick={() => saveFeedback(p.movie, 'neutral')}><X size={12} /></button></span>)}</div>}
      {showSeeds && <><div className={styles.search}><Search size={17} /><input aria-label="Find your favourite movies" placeholder="Search your favourites — Interstellar, RRR, Spirited Away…" value={search} onChange={e => setSearch(e.target.value)} />{search && <button aria-label="Clear favourite search" onClick={() => setSearch('')}><X size={16} /></button>}</div>
        <div className={styles.seedGrid} aria-busy={searching}>{catalogue.slice(0, search ? 12 : 8).map(movie => {
          const isLiked = liked.some(p => p.movie_id === movie.id)
          return <button key={movie.id} aria-label={`${isLiked ? 'Remove like for' : 'Like'} ${movie.title}`} aria-pressed={isLiked} disabled={pending || searching}
            className={`${styles.seed} ${isLiked ? styles.seedSelected : ''}`} onClick={() => saveFeedback(movie, isLiked ? 'neutral' : 'liked')}>
            <div className={styles.seedPoster}><Poster movie={movie} /><span>{isLiked ? <Check size={16} /> : <Plus size={16} />}</span></div>
            <strong>{movie.title}</strong><small>{movie.release_date?.slice(0, 4)} · ★ {movie.vote_average.toFixed(1)}</small>
          </button>
        })}</div>{!searching && catalogue.length === 0 && <p className={styles.hint}>No local catalogue matches. Try another movie title.</p>}</>}
    </section>}

    <section className={`${styles.panel} ${styles.controls}`} aria-label="Adjust recommendations">
      <div className={styles.discovery}><div className={styles.sectionHeading}><h2><Compass size={19} /> Choose your discovery</h2><span className={styles.modePill}>{discovery < 25 ? 'Comfort zone' : discovery < 65 ? 'A little adventure' : 'Off the beaten path'}</span></div>
        <label htmlFor="discovery-slider" className={styles.srOnly}>Discovery level</label><input id="discovery-slider" type="range" min="0" max="100" step="5" value={discovery} onChange={e => setDiscovery(Number(e.target.value))} />
        <div className={styles.rangeLabels}><span>Familiar favourites</span><span>Hidden gems · {discovery}%</span></div>
        <p>Explore less widely rated films and more varied genres while keeping your taste in the mix.</p></div>
      <div className={styles.filters}>
        <label>Match emphasis<select value={focus} onChange={e => setFocus(e.target.value)}><option value="balanced">Balanced</option><option value="content">Content similarity</option><option value="genre">Genre match</option></select></label>
        <label>More of<select value={focusGenre} onChange={e => setFocusGenre(e.target.value)}><option value="">Any genre</option>{GENRES.map(g => <option key={g}>{g}</option>)}</select></label>
        <label>Leave out<select value={avoidGenre} onChange={e => setAvoidGenre(e.target.value)}><option value="">No genre excluded</option>{GENRES.map(g => <option key={g}>{g}</option>)}</select></label>
        <label>Language<select value={language} onChange={e => setLanguage(e.target.value)}>{LANGUAGES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}</select></label>
        <label>Time available<select value={runtime} onChange={e => setRuntime(e.target.value)}><option value="">Any runtime</option><option value="90">Up to 90 min</option><option value="120">Up to 2 hours</option><option value="150">Up to 2½ hours</option><option value="180">Up to 3 hours</option></select></label>
      </div>
      <div className={styles.controlsFooter}>{avoidDirector && <button onClick={() => setAvoidDirector('')}>Different director: {avoidDirector}<X size={14} /></button>}<button onClick={resetControls}>Reset adjustments</button><small>Adjustments apply to this session. Likes stay with your profile.</small></div>
    </section>

    {tab === 'evidence' && <section className={styles.panel}>
      <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>MEASURE THE DIFFERENCE</span><h2>Trending baseline vs your recommendations</h2><p>Live calculations from the local catalogue and your saved feedback.</p></div><button className={styles.secondary} onClick={exportComparison} disabled={!comparison || visibleLoading}>Export results<ArrowRight size={16} /></button></div>
      {comparison && !visibleLoading && <><div className={styles.metricGrid}>
        {([['Genre diversity', 'genre_diversity'], ['Average vote count', 'mean_vote_count'], ['Average movie rating', 'mean_rating']] as const).map(([label, key]) => <div className={styles.metric} key={key}><span>{label}</span><div><small>Trending</small><strong>{comparison.baseline.metrics[key].toLocaleString()}</strong></div><div><small>Your picks</small><strong>{comparison.adaptive.metrics[key].toLocaleString()}</strong></div></div>)}
      </div><p className={styles.hint}>{comparison.method}</p>
        <div className={styles.evaluation}><h3>Held-out recommendation check</h3>{comparison.evaluation.adaptive ? <p>On {comparison.evaluation.eligible_profiles} eligible profile(s): Recall@10 {comparison.evaluation.adaptive.recall_at_10} vs baseline {comparison.evaluation.baseline?.recall_at_10}; NDCG@10 {comparison.evaluation.adaptive.ndcg_at_10} vs baseline {comparison.evaluation.baseline?.ndcg_at_10}.</p> : <p>Add at least three strong likes or high ratings to this profile to run the held-out check. No accuracy result is available yet.</p>}<small>{comparison.evaluation.method}</small></div>
        <details><summary>See the baseline’s movie list</summary><p>{comparison.baseline.movies.map(m => m.title).join(' · ') || 'No matches for the current filters.'}</p></details>
      </>}
    </section>}

    <section className={styles.results} aria-busy={visibleLoading}>
      <div className={styles.resultHeading}><div><span className={styles.eyebrow}>{tab === 'group' ? 'THE SHARED SHORTLIST' : 'MADE FOR YOUR NEXT MOVIE NIGHT'}</span><h2>{tab === 'group' ? 'Meet in the middle. Watch something great.' : liked.length ? `Picked for ${profile?.name || 'you'}` : 'A starting point. Make it yours.'}</h2></div>
        <span className={styles.live}><span />{visibleLoading ? 'Finding your next film…' : visibleResult ? `${visibleResult.results.length} picks · ${visibleResult.elapsed_ms} ms` : 'Choose your viewers'}</span></div>
      <p className={styles.hint}><Info size={14} /> Scores show relative ranking signals, not a probability that you will enjoy a film.</p>
      {!groupReady && <div className={styles.empty}><Users size={32} /><h3>Bring everyone to the couch.</h3><p>Select at least two profiles above to build your shared shortlist.</p></div>}
      {visibleLoading && <div className={styles.loading}>Updating picks from your taste and adjustments…</div>}
      {!visibleLoading && groupReady && visibleResult?.results.length === 0 && <div className={styles.empty}><Compass size={32} /><h3>No films match these adjustments.</h3><p>Try a longer runtime or remove a language or genre restriction.</p><button className={styles.secondary} onClick={resetControls}>Reset adjustments</button></div>}
      {!visibleLoading && visibleResult && <div className={styles.movieGrid}>{visibleResult.results.map(pick => <article className={styles.card} key={pick.movie.id}>
        <button className={styles.posterButton} onClick={() => dispatch(openMovieDetail(pick.movie.id))} aria-label={`Open ${pick.movie.title}`}><Poster movie={pick.movie} /><span className={styles.rank}>#{pick.rank}</span><span className={styles.rating}>★ {pick.movie.vote_average.toFixed(1)}</span></button>
        <div className={styles.cardBody}><div className={styles.cardMeta}><span>{pick.movie.release_date?.slice(0, 4)}{pick.movie.runtime ? ` · ${pick.movie.runtime} min` : ''}</span><span>{pick.score.toFixed(0)} score</span></div><h3>{pick.movie.title}</h3>
          <p className={styles.genres}>{pick.movie.genre_names?.slice(0, 3).join(' / ')}</p>
          <p className={styles.reason}>{pick.reason}</p>
          {tab === 'group' && <div className={styles.memberScores}>{pick.members.map(m => <span key={m.id}>{m.name}<strong>{m.affinity.toFixed(0)} affinity</strong></span>)}</div>}
          <button className={styles.why} aria-expanded={expanded === pick.movie.id} onClick={() => setExpanded(expanded === pick.movie.id ? null : pick.movie.id)}><Sparkles size={14} />Why this movie? <span>{expanded === pick.movie.id ? '−' : '+'}</span></button>
          {expanded === pick.movie.id && <div className={styles.explanation}><p>Signals used in ranking</p>{Object.entries(pick.signals).map(([label, value]) => <div className={styles.signal} key={label}><span>{label}</span><meter min="0" max="100" value={value} aria-label={`${label} signal`} /><small>{value.toFixed(0)}</small></div>)}
            <p>Make the next picks more you</p><div className={styles.corrections}>{pick.movie.genre_names?.slice(0, 2).map(g => <button key={g} onClick={() => { setFocusGenre(g); setNotice(`Reranked with more ${g}.`) }}>More {g}</button>)}
              {pick.movie.director && <button onClick={() => { setAvoidDirector(pick.movie.director); setNotice(`Excluding director ${pick.movie.director} for this session.`) }}>Different director</button>}
              <button onClick={() => { setAvoidGenre('Action'); setNotice('Action films excluded for this session.') }}>Less action</button></div></div>}
          {tab !== 'group' && <div className={styles.feedback}><button disabled={pending} onClick={() => saveFeedback(pick.movie, 'liked')} aria-label={`Like ${pick.movie.title}`}><Heart size={15} />More like this</button><button disabled={pending} onClick={() => saveFeedback(pick.movie, 'disliked')} aria-label={`Dislike ${pick.movie.title}`}><ThumbsDown size={15} />Not for me</button>
            <label className={styles.srOnly} htmlFor={`rate-${pick.movie.id}`}>Rate {pick.movie.title}</label><select id={`rate-${pick.movie.id}`} disabled={pending} value="" onChange={e => saveFeedback(pick.movie, 'rated', Number(e.target.value))}><option value="" disabled>Rate /10</option>{Array.from({length: 10}, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}/10</option>)}</select></div>}
        </div></article>)}</div>}
    </section>
    <footer className={styles.footer}><Sparkles size={15} />Your taste, explained. Powered by CineAI’s local content model.<span>{visibleResult?.catalogue_size.toLocaleString() || '98,386'} films to explore</span></footer>
  </div>
}
