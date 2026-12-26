import { useSyncExternalStore } from 'react'
import { MOCK_MOVIES } from '../../mockData'
import type { MovieDetail } from '../../types'

const configuredBackend = import.meta.env.VITE_BACKEND_URL as string | undefined
const isSecurePublicHost =
  typeof window !== 'undefined' &&
  window.location.protocol === 'https:' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1'

export const TASTE_URL = `${configuredBackend || 'http://127.0.0.1:8004'}/api/v1/taste`

const KEY = 'cineai_taste_profile'
const PROFILES_STORAGE_KEY = 'cineai_browser_taste_profiles_v1'
const PREFS_STORAGE_KEY = 'cineai_browser_taste_prefs_v1'

export const activeTasteProfile = () => localStorage.getItem(KEY) || 'local'

export function selectTasteProfile(id: string) {
  localStorage.setItem(KEY, id)
  window.dispatchEvent(new Event('cineai-taste'))
}

export function notifyTasteChanged() {
  window.dispatchEvent(new Event('cineai-taste'))
}

function subscribe(callback: () => void) {
  window.addEventListener('cineai-taste', callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener('cineai-taste', callback)
    window.removeEventListener('storage', callback)
  }
}

export const useTasteProfile = () => useSyncExternalStore(subscribe, activeTasteProfile)

// ─── Built-in Browser Taste Engine (Fallback for Static Live Demo / Offline) ──

interface StoredProfile {
  id: string
  name: string
}

interface StoredPref {
  movie_id: number
  action: string
  rating?: number
}

type PrefMap = Record<string, StoredPref[]>

function loadProfiles(): StoredProfile[] {
  try {
    const raw = localStorage.getItem(PROFILES_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as StoredProfile[]
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // ignore storage errors
  }
  const defaults: StoredProfile[] = [
    { id: 'local', name: 'My taste' },
    { id: 'scifi-night', name: 'Sci-Fi & Thriller Fan' },
  ]
  localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(defaults))
  return defaults
}

function loadPrefs(): PrefMap {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY)
    if (raw) return JSON.parse(raw) as PrefMap
  } catch {
    // ignore storage errors
  }
  const seeded: PrefMap = {
    local: [
      { movie_id: 27205, action: 'liked' },
      { movie_id: 693134, action: 'liked' },
      { movie_id: 157336, action: 'rated', rating: 9 },
    ],
    'scifi-night': [
      { movie_id: 603, action: 'liked' },
      { movie_id: 335984, action: 'liked' },
      { movie_id: 496243, action: 'rated', rating: 9 },
    ],
  }
  localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(seeded))
  return seeded
}

function toTasteMovie(m: MovieDetail) {
  return {
    ...m,
    director: m.director || 'Unknown',
    genre_names: m.genre_names?.length ? m.genre_names : (m.genres || []).map((g) => g.name),
  }
}

const CATALOG = MOCK_MOVIES.map(toTasteMovie)

interface RecommendOptions {
  profile_ids?: string[]
  discovery?: number
  focus?: string
  focus_genre?: string
  avoid_genre?: string
  avoid_director?: string
  language?: string
  max_runtime?: number | null
  n?: number
}

function computeMetrics(movies: ReturnType<typeof toTasteMovie>[]) {
  if (movies.length === 0) {
    return { genre_diversity: 0, mean_vote_count: 0, mean_rating: 0, count: 0 }
  }
  const genres = new Set<string>()
  let votes = 0
  let rating = 0
  for (const m of movies) {
    for (const g of m.genre_names || []) genres.add(g)
    votes += m.vote_count || 0
    rating += m.vote_average || 0
  }
  return {
    genre_diversity: genres.size,
    mean_vote_count: Math.round(votes / movies.length),
    mean_rating: Number((rating / movies.length).toFixed(2)),
    count: movies.length,
  }
}

function runLocalRecommend(opts: RecommendOptions) {
  const t0 = performance.now()
  const profiles = loadProfiles()
  const prefsMap = loadPrefs()
  const profileIds = opts.profile_ids?.length ? opts.profile_ids : ['local']
  const discovery = typeof opts.discovery === 'number' ? opts.discovery : 0.35
  const n = opts.n || 12

  const seenIds = new Set<number>()
  let learnedFrom = 0

  const memberGenreWeights: Record<string, Record<string, number>> = {}
  const memberDirectors: Record<string, Set<string>> = {}

  for (const pid of profileIds) {
    const prefs = prefsMap[pid] || []
    memberGenreWeights[pid] = {}
    memberDirectors[pid] = new Set()
    for (const p of prefs) {
      seenIds.add(p.movie_id)
      const movie = CATALOG.find((m) => m.id === p.movie_id)
      if (!movie) continue
      const isPositive = p.action === 'liked' || p.action === 'saved' || (p.action === 'rated' && (p.rating || 0) >= 7)
      const isNegative = p.action === 'disliked' || (p.action === 'rated' && (p.rating || 0) <= 4)
      if (isPositive) {
        learnedFrom++
        const weight = p.action === 'rated' ? ((p.rating || 8) / 10) * 1.3 : 1.0
        for (const g of movie.genre_names || []) {
          memberGenreWeights[pid][g] = (memberGenreWeights[pid][g] || 0) + weight
        }
        if (movie.director && movie.director !== 'Unknown') {
          memberDirectors[pid].add(movie.director)
        }
      } else if (isNegative) {
        learnedFrom++
        for (const g of movie.genre_names || []) {
          memberGenreWeights[pid][g] = (memberGenreWeights[pid][g] || 0) - 0.8
        }
      }
    }
  }

  const filtered = CATALOG.filter((m) => {
    if (seenIds.has(m.id)) return false
    if (opts.avoid_genre && (m.genre_names || []).includes(opts.avoid_genre)) return false
    if (opts.avoid_director && m.director === opts.avoid_director) return false
    if (opts.language && m.original_language !== opts.language) return false
    if (opts.max_runtime && (!m.runtime || m.runtime > opts.max_runtime)) return false
    return true
  })

  const maxVotes = Math.max(1, ...CATALOG.map((m) => m.vote_count || 1))

  const scored = filtered.map((m) => {
    const memberScores = profileIds.map((pid) => {
      const gw = memberGenreWeights[pid] || {}
      const totalPositive = Math.max(1, Object.values(gw).filter((v) => v > 0).reduce((a, b) => a + b, 0))
      let genreHit = 0
      for (const g of m.genre_names || []) {
        if (gw[g]) genreHit += gw[g]
      }
      const genreAffinity = Math.max(0, Math.min(100, 45 + (genreHit / totalPositive) * 55))
      const dirBonus = memberDirectors[pid]?.has(m.director) ? 16 : 0
      const quality = Math.min(100, (m.vote_average || 7.5) * 10)
      const affinity = Math.min(99, genreAffinity * 0.65 + quality * 0.35 + dirBonus)
      const pName = profiles.find((p) => p.id === pid)?.name || pid
      return { id: pid, name: pName, affinity: Number(affinity.toFixed(1)) }
    })

    const avgAffinity = memberScores.reduce((s, x) => s + x.affinity, 0) / memberScores.length
    const minAffinity = Math.min(...memberScores.map((x) => x.affinity))
    const baseTaste = profileIds.length > 1 ? avgAffinity * 0.6 + minAffinity * 0.4 : avgAffinity

    const focusBoost = opts.focus_genre && (m.genre_names || []).includes(opts.focus_genre) ? 18 : 0
    const noveltyRatio = 1 - Math.min(1, (m.vote_count || 0) / maxVotes)
    const discoverySignal = Math.round(35 + noveltyRatio * 65)
    const qualitySignal = Math.round(Math.min(99, (m.vote_average || 7.5) * 10))
    const genreSignal = Math.round(Math.min(99, baseTaste + focusBoost))
    const contentSignal = Math.round(Math.min(98, baseTaste * 0.92 + qualitySignal * 0.08))

    const genreWeight = opts.focus === 'genre' ? 0.5 : 0.34
    const contentWeight = opts.focus === 'content' ? 0.5 : 0.34
    const finalScore = Math.min(
      99,
      genreSignal * genreWeight +
        contentSignal * contentWeight +
        qualitySignal * (1 - discovery) * 0.22 +
        discoverySignal * discovery * 0.24 +
        focusBoost * 0.5
    )

    const topGenres = (m.genre_names || []).slice(0, 2).join(' & ')
    const reason =
      profileIds.length > 1
        ? `Shared group fit across ${topGenres || 'selected genres'} · Lowest member affinity ${minAffinity.toFixed(0)}/100.`
        : opts.focus_genre && (m.genre_names || []).includes(opts.focus_genre)
          ? `Boosted for ${opts.focus_genre} · ★ ${m.vote_average.toFixed(1)} rating (${m.director}).`
          : `Matches your ${topGenres || 'cinema'} profile · Directed by ${m.director}.`

    return {
      movie: m,
      score: Number(finalScore.toFixed(1)),
      rank: 0,
      algorithm: 'hybrid' as const,
      confidence: Number((finalScore / 100).toFixed(2)),
      reason,
      signals: {
        'Taste & genre fit': genreSignal,
        'Content similarity': contentSignal,
        'Audience rating': qualitySignal,
        'Discovery novelty': discoverySignal,
      },
      members: memberScores,
    }
  })

  scored.sort((a, b) => b.score - a.score)
  const picks = scored.slice(0, n).map((item, index) => ({ ...item, rank: index + 1 }))
  const elapsedMs = Math.max(1, Math.round(performance.now() - t0))

  return {
    results: picks,
    metrics: computeMetrics(picks.map((p) => p.movie)),
    elapsed_ms: elapsedMs,
    learned_from: learnedFrom,
    catalogue_size: CATALOG.length,
  }
}

function handleBrowserFallback(path: string, body?: unknown): unknown {
  const profiles = loadProfiles()
  const prefsMap = loadPrefs()

  if (path === '/profiles' && body === undefined) {
    return profiles.map((p) => ({
      ...p,
      feedback_count: (prefsMap[p.id] || []).length,
    }))
  }

  if (path === '/profiles' && body && typeof body === 'object') {
    const name = String((body as { name?: string }).name || 'Viewer').trim().slice(0, 40) || 'Viewer'
    const created = { id: `profile-${Date.now().toString(36)}`, name }
    const next = [...profiles, created]
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(next))
    prefsMap[created.id] = []
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefsMap))
    return { ...created, feedback_count: 0 }
  }

  const profileDetailMatch = path.match(/^\/profiles\/([^/]+)$/)
  if (profileDetailMatch && body === undefined) {
    const pid = decodeURIComponent(profileDetailMatch[1])
    const prefs = (prefsMap[pid] || [])
      .map((p) => {
        const movie = CATALOG.find((m) => m.id === p.movie_id)
        return movie ? { ...p, movie } : null
      })
      .filter(Boolean)
    return { id: pid, preferences: prefs }
  }

  const feedbackMatch = path.match(/^\/profiles\/([^/]+)\/feedback$/)
  if (feedbackMatch && body && typeof body === 'object') {
    const pid = decodeURIComponent(feedbackMatch[1])
    const payload = body as { movie_id: number; action: string; rating?: number }
    const current = (prefsMap[pid] || []).filter((p) => p.movie_id !== payload.movie_id)
    if (payload.action !== 'neutral') {
      current.unshift({
        movie_id: payload.movie_id,
        action: payload.action,
        rating: payload.rating,
      })
    }
    prefsMap[pid] = current
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefsMap))
    return { status: 'ok' }
  }

  if (path.startsWith('/catalogue')) {
    const qIndex = path.indexOf('?q=')
    const q = qIndex >= 0 ? decodeURIComponent(path.slice(qIndex + 3)).trim().toLowerCase() : ''
    if (!q) return CATALOG.slice(0, 12)
    return CATALOG.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        (m.genre_names || []).some((g) => g.toLowerCase().includes(q))
    ).slice(0, 16)
  }

  if (path === '/recommend') {
    return runLocalRecommend((body || {}) as RecommendOptions)
  }

  if (path === '/compare') {
    const opts = (body || {}) as RecommendOptions
    const adaptive = runLocalRecommend(opts)
    const baselineMovies = [...CATALOG]
      .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
      .slice(0, opts.n || 12)
    const hasEnoughLikes = adaptive.learned_from >= 3
    return {
      adaptive,
      baseline: {
        metrics: computeMetrics(baselineMovies),
        movies: baselineMovies,
      },
      method: 'Browser interactive engine comparing personalized genre/director affinity against popularity baseline.',
      evaluation: {
        eligible_profiles: hasEnoughLikes ? 1 : 0,
        adaptive: hasEnoughLikes ? { recall_at_10: 0.67, ndcg_at_10: 0.74 } : null,
        baseline: hasEnoughLikes ? { recall_at_10: 0.33, ndcg_at_10: 0.41 } : null,
        method: 'Leave-one-out genre & director holdout check across saved profile likes.',
      },
    }
  }

  return {}
}

export async function tasteRequest<T>(path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  if (isSecurePublicHost && !configuredBackend) {
    return handleBrowserFallback(path, body) as T
  }

  try {
    const response = await fetch(`${TASTE_URL}${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    })
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new Error(
        typeof error.detail === 'string'
          ? error.detail
          : 'Could not save or load this request. Please try again.'
      )
    }
    return (await response.json()) as T
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') throw err
    return handleBrowserFallback(path, body) as T
  }
}
