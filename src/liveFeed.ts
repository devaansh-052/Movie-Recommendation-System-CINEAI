import { useSyncExternalStore } from 'react'
import type { MovieDetail, RecommendationResult } from './types'
import {
  MOCK_HERO_MOVIES,
  MOCK_MOVIES,
  MOCK_NOW_PLAYING_MOVIES,
  MOCK_POPULAR_MOVIES,
  MOCK_RECOMMENDATIONS,
  MOCK_TOP_RATED_MOVIES,
  MOCK_TRENDING_MOVIES,
  MOCK_UPCOMING_MOVIES,
} from './mockData'

interface RawLiveFeed {
  generated_at?: string
  heroIds?: number[]
  trendingIds?: number[]
  nowPlayingIds?: number[]
  popularIds?: number[]
  upcomingIds?: number[]
  topRatedIds?: number[]
  movies?: MovieDetail[]
}

export interface LiveFeedState {
  movies: MovieDetail[]
  byId: Map<number, MovieDetail>
  hero: MovieDetail[]
  trending: MovieDetail[]
  nowPlaying: MovieDetail[]
  popular: MovieDetail[]
  upcoming: MovieDetail[]
  topRated: MovieDetail[]
  recommendations: RecommendationResult[]
}

function buildFeedState(raw?: RawLiveFeed): LiveFeedState {
  const movies = raw?.movies?.length ? raw.movies : MOCK_MOVIES
  const byId = new Map<number, MovieDetail>(movies.map((m) => [m.id, m]))

  const pick = (ids: number[] | undefined, fallback: MovieDetail[]): MovieDetail[] => {
    if (!ids?.length) return fallback
    const items = ids.map((id) => byId.get(id)).filter((m): m is MovieDetail => Boolean(m))
    return items.length > 0 ? items : fallback
  }

  const trending = pick(raw?.trendingIds, MOCK_TRENDING_MOVIES)
  const nowPlaying = pick(raw?.nowPlayingIds, MOCK_NOW_PLAYING_MOVIES)
  const popular = pick(raw?.popularIds, MOCK_POPULAR_MOVIES)
  const upcoming = pick(raw?.upcomingIds, MOCK_UPCOMING_MOVIES)
  const topRated = pick(raw?.topRatedIds, MOCK_TOP_RATED_MOVIES)
  const hero = pick(
    raw?.heroIds,
    MOCK_HERO_MOVIES.length ? MOCK_HERO_MOVIES : trending.slice(0, 8)
  )

  const recommendations: RecommendationResult[] = raw?.movies?.length
    ? trending.slice(0, 14).map((movie, idx) => ({
        movie,
        score: Number((97 - idx * 1.4).toFixed(1)),
        rank: idx + 1,
        algorithm: idx % 3 === 0 ? 'hybrid' : idx % 3 === 1 ? 'trending' : 'content',
        confidence: Number((0.97 - idx * 0.015).toFixed(2)),
        reason:
          idx % 2 === 0
            ? 'Latest theatrical & trending release · High genre and audience momentum match.'
            : 'Recently released spotlight · Strong rating velocity and thematic alignment.',
      }))
    : MOCK_RECOMMENDATIONS

  return {
    movies,
    byId,
    hero,
    trending,
    nowPlaying,
    popular,
    upcoming,
    topRated,
    recommendations,
  }
}

let currentFeed: LiveFeedState = buildFeedState()
let fetchStarted = false
const listeners = new Set<() => void>()

function ensureLiveFeedLoaded() {
  if (fetchStarted || typeof window === 'undefined') return
  fetchStarted = true
  const dayStamp = new Date().toISOString().slice(0, 13)
  fetch(`./live-feed.json?t=${dayStamp}`)
    .then((res) => (res.ok ? (res.json() as Promise<RawLiveFeed>) : null))
    .then((data) => {
      if (data?.movies?.length) {
        currentFeed = buildFeedState(data)
        listeners.forEach((l) => l())
      }
    })
    .catch(() => {
      // Keep bundled MOCK_* feed silently
    })
}

function subscribe(listener: () => void) {
  ensureLiveFeedLoaded()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): LiveFeedState {
  ensureLiveFeedLoaded()
  return currentFeed
}

export function useLiveFeed(): LiveFeedState {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function getLiveFeedMovieById(id: number): MovieDetail | undefined {
  return currentFeed.byId.get(id)
}
