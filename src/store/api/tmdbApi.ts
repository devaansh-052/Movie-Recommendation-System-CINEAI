import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type {
  CastMember,
  Movie,
  MovieDetail,
  Review,
  TMDBSearchResult,
  Genre,
} from '../../types'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p'

interface TmdbCrewMember {
  job?: string
  name?: string
}

interface TmdbVideo {
  type?: string
  site?: string
  key?: string
  name?: string
  official?: boolean
  iso_639_1?: string | null
  published_at?: string
  size?: number
}

const VIDEO_LANGUAGES = 'en,null,hi,te,ta,ml,kn,bn,mr,ja,ko,zh,fr,es,de,it,pt,ru,tr,th,id'
const TRAILER_PENALTY_RE =
  /fan|reaction|review|re-?release|35mm|70mm|anniversary|\d+\s*years|tv spot|\bspot\b|promo|motion poster|glimpse|recap|breakdown|explained|parody|teaser poster/i

export function pickBestTrailer(
  videos: TmdbVideo[] | undefined,
  originalLanguage?: string
): TmdbVideo | undefined {
  const candidates = (videos ?? []).filter(
    (v) =>
      v.site === 'YouTube' &&
      Boolean(v.key && v.key.trim()) &&
      (v.type === 'Trailer' || v.type === 'Teaser')
  )
  if (candidates.length === 0) return undefined

  const scoreVideo = (v: TmdbVideo): number => {
    let score = v.type === 'Trailer' ? 100 : 40
    if (v.official === true) score += 30
    const name = v.name ?? ''
    if (/official trailer/i.test(name)) score += 25
    else if (/\btrailer\b/i.test(name)) score += 5
    if (TRAILER_PENALTY_RE.test(name)) score -= 60
    if (originalLanguage && v.iso_639_1 === originalLanguage) score += 20
    if (v.iso_639_1 === 'en') score += 15
    return score
  }

  return [...candidates].sort((a, b) => {
    const scoreDiff = scoreVideo(b) - scoreVideo(a)
    if (scoreDiff !== 0) return scoreDiff

    const timeA = a.published_at ? Date.parse(a.published_at) : Number.POSITIVE_INFINITY
    const timeB = b.published_at ? Date.parse(b.published_at) : Number.POSITIVE_INFINITY
    if (timeA !== timeB) return timeA - timeB

    return (b.size ?? 0) - (a.size ?? 0)
  })[0]
}

interface TmdbMovieDetailResponse extends Movie {
  credits?: { cast?: CastMember[]; crew?: TmdbCrewMember[] }
  videos?: { results?: TmdbVideo[] }
  similar?: { results?: Movie[] }
  reviews?: { results?: Review[] }
}

// ─── Image URL helpers ────────────────────────────────────────────────────────
export const getPosterUrl = (
  path: string | null,
  size: 'w200' | 'w300' | 'w500' | 'w780' | 'original' = 'w500'
): string => {
  if (!path) return 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=500&auto=format&fit=crop'
  return `${TMDB_IMAGE_BASE}/${size}${path}`
}

export const getBackdropUrl = (
  path: string | null,
  size: 'w780' | 'w1280' | 'original' = 'w1280'
): string => {
  if (!path) return 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1280&auto=format&fit=crop'
  return `${TMDB_IMAGE_BASE}/${size}${path}`
}

export const getProfileUrl = (
  path: string | null,
  size: 'w185' | 'h632' | 'original' = 'w185'
): string => {
  if (!path) return 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=185&auto=format&fit=crop'
  return `${TMDB_IMAGE_BASE}/${size}${path}`
}

// ─── API ──────────────────────────────────────────────────────────────────────
export const tmdbApi = createApi({
  reducerPath: 'tmdbApi',
  baseQuery: fetchBaseQuery({
    baseUrl: TMDB_BASE,
    prepareHeaders: (headers) => {
      // Use TMDB API key. If not provided, fallback to a public mock header or demo mode in UI
      const token = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN || ''
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      headers.set('Content-Type', 'application/json')
      return headers
    },
  }),
  tagTypes: ['Movie', 'Genre'],
  endpoints: (builder) => ({

    // ── Trending movies (homepage hero section) ──────────────────────────────
    getTrending: builder.query<TMDBSearchResult, { period?: 'day' | 'week' }>({
      query: ({ period = 'week' }) => `/trending/movie/${period}`,
      keepUnusedDataFor: 300,
    }),

    // ── Now playing in theatres ──────────────────────────────────────────────
    getNowPlaying: builder.query<TMDBSearchResult, { page?: number }>({
      query: ({ page = 1 }) => `/movie/now_playing?page=${page}&language=en-US`,
      keepUnusedDataFor: 600,
    }),

    // ── Top rated all time ───────────────────────────────────────────────────
    getTopRated: builder.query<TMDBSearchResult, { page?: number }>({
      query: ({ page = 1 }) => `/movie/top_rated?page=${page}&language=en-US`,
      keepUnusedDataFor: 600,
    }),

    // ── Popular right now ────────────────────────────────────────────────────
    getPopular: builder.query<TMDBSearchResult, { page?: number }>({
      query: ({ page = 1 }) => `/movie/popular?page=${page}&language=en-US`,
      keepUnusedDataFor: 300,
    }),

    // ── Upcoming releases ────────────────────────────────────────────────────
    getUpcoming: builder.query<TMDBSearchResult, { page?: number }>({
      query: ({ page = 1 }) => `/movie/upcoming?page=${page}&language=en-US`,
      keepUnusedDataFor: 600,
    }),

    // ── Full movie detail (with cast, videos, similar) ───────────────────────
    getMovieDetail: builder.query<MovieDetail, number>({
      query: (movieId) =>
        `/movie/${movieId}?append_to_response=credits,videos,similar,reviews&language=en-US&include_video_language=${VIDEO_LANGUAGES}`,
      transformResponse: (response: unknown): MovieDetail => {
        const raw = response as TmdbMovieDetailResponse
        const trailer = pickBestTrailer(raw.videos?.results, raw.original_language)
        return {
        id: raw.id,
        title: raw.title,
        overview: raw.overview,
        poster_path: raw.poster_path,
        backdrop_path: raw.backdrop_path,
        release_date: raw.release_date,
        vote_average: raw.vote_average,
        vote_count: raw.vote_count,
        popularity: raw.popularity,
        genres: raw.genres,
        runtime: raw.runtime,
        budget: raw.budget,
        revenue: raw.revenue,
        status: raw.status,
        tagline: raw.tagline,
        imdb_id: raw.imdb_id,
        original_language: raw.original_language,
        production_companies: raw.production_companies,
        cast: raw.credits?.cast?.slice(0, 10) ?? [],
        director:
          raw.credits?.crew?.find((crewMember) => crewMember.job === 'Director')?.name ??
          'Unknown',
        trailer_key: trailer?.key,
        trailer_name: trailer?.name,
        similar: raw.similar?.results?.slice(0, 10) ?? [],
        reviews: raw.reviews?.results?.slice(0, 5) ?? [],
        }
      },
      providesTags: (_, __, id) => [{ type: 'Movie', id }],
      keepUnusedDataFor: 600,
    }),

    // ── Search ───────────────────────────────────────────────────────────────
    searchMovies: builder.query<
      TMDBSearchResult,
      { query: string; page?: number; year?: number }
    >({
      query: ({ query, page = 1, year }) => {
        let url = `/search/movie?query=${encodeURIComponent(query)}&page=${page}&language=en-US`
        if (year) url += `&year=${year}`
        return url
      },
    }),

    // ── Discover with filters ─────────────────────────────────────────────────
    discoverMovies: builder.query<
      TMDBSearchResult,
      {
        page?: number
        genreIds?: number[]
        sortBy?: string
        minRating?: number
        year?: number
        language?: string
      }
    >({
      query: ({
        page = 1,
        genreIds,
        sortBy = 'popularity.desc',
        minRating,
        year,
        language,
      }) => {
        let url = `/discover/movie?page=${page}&sort_by=${sortBy}&language=en-US`
        if (genreIds?.length) url += `&with_genres=${genreIds.join(',')}`
        if (minRating) url += `&vote_average.gte=${minRating}`
        if (year) url += `&primary_release_year=${year}`
        if (language) url += `&with_original_language=${language}`
        return url
      },
      keepUnusedDataFor: 300,
    }),

    // ── Genre list ───────────────────────────────────────────────────────────
    getGenres: builder.query<{ genres: Genre[] }, void>({
      query: () => '/genre/movie/list?language=en-US',
      keepUnusedDataFor: 86400, // cache 24h — genres don't change
      providesTags: ['Genre'],
    }),

    // ── Similar movies (for "more like this") ────────────────────────────────
    getSimilarMovies: builder.query<TMDBSearchResult, number>({
      query: (movieId) =>
        `/movie/${movieId}/similar?language=en-US&page=1`,
      keepUnusedDataFor: 600,
    }),

    // ── Movies by genre ──────────────────────────────────────────────────────
    getMoviesByGenre: builder.query<
      TMDBSearchResult,
      { genreId: number; page?: number }
    >({
      query: ({ genreId, page = 1 }) =>
        `/discover/movie?with_genres=${genreId}&sort_by=popularity.desc&page=${page}&language=en-US`,
      keepUnusedDataFor: 300,
    }),
  }),
})

export const {
  useGetTrendingQuery,
  useGetNowPlayingQuery,
  useGetTopRatedQuery,
  useGetPopularQuery,
  useGetUpcomingQuery,
  useGetMovieDetailQuery,
  useSearchMoviesQuery,
  useLazySearchMoviesQuery,
  useDiscoverMoviesQuery,
  useGetGenresQuery,
  useGetSimilarMoviesQuery,
  useGetMoviesByGenreQuery,
} = tmdbApi
