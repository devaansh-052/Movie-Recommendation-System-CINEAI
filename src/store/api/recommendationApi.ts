import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RecommendationResult, Movie, TmdbRecommendationResponse } from '../../types'
import type { RootState } from '../store'

import { activeTasteProfile } from '../../components/TasteStudio/tasteClient'

const configuredBackend = import.meta.env.VITE_BACKEND_URL as string | undefined
const isSecurePublicHost =
  typeof window !== 'undefined' &&
  window.location.protocol === 'https:' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1'

const BACKEND_URL = configuredBackend || 'http://127.0.0.1:8004'

const rawBaseQuery = fetchBaseQuery({
  baseUrl: `${BACKEND_URL}/api/v1`,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).user.accessToken
    if (token) headers.set('Authorization', `Bearer ${token}`)
    headers.set('X-CineAI-Profile', activeTasteProfile())
    return headers
  },
})

export const recommendationApi = createApi({
  reducerPath: 'recommendationApi',
  baseQuery: async (args, api, extraOptions) => {
    if (isSecurePublicHost && !configuredBackend) {
      return { error: { status: 'CUSTOM_ERROR', error: 'Static demo mode' } }
    }
    return rawBaseQuery(args, api, extraOptions)
  },
  tagTypes: ['Recommendations'],
  endpoints: (builder) => ({

    // ── Personalized recs from your ML backend ───────────────────────────────
    getPersonalized: builder.query<
      RecommendationResult[],
      { n?: number; page?: number; genres?: number[]; profileId?: string }
    >({
      query: ({ n = 20, page = 1, genres, profileId }) => ({
        url: '/recommendations/personalized',
        params: { n, page, genre_filter: genres?.join(','), profile_id: profileId },
      }),
      providesTags: ['Recommendations'],
      keepUnusedDataFor: 300,
    }),

    // ── Similar movies from your ML backend ──────────────────────────────────
    getTmdbRecommendations: builder.query<TmdbRecommendationResponse, { tmdbId: number; n?: number }>({
      query: ({ tmdbId, n = 18 }) => `/movies/${tmdbId}/recommendations?n=${n}`,
      keepUnusedDataFor: 600,
    }),

    getSimilar: builder.query<RecommendationResult[], { movieId: number; n?: number }>({
      query: ({ movieId, n = 10 }) => `/recommendations/similar/${movieId}?n=${n}`,
      keepUnusedDataFor: 600,
    }),

    // ── Trending from your backend ───────────────────────────────────────────
    getTrending: builder.query<Movie[], { period?: 'day' | 'week' | 'month' }>({
      query: ({ period = 'week' }) => `/recommendations/trending?period=${period}`,
      keepUnusedDataFor: 300,
    }),

    // ── Submit feedback (clicked, watched, rated, saved) ─────────────────────
    submitFeedback: builder.mutation<
      void,
      { movieId: number; action: 'clicked' | 'watched' | 'rated' | 'saved' | 'disliked' }
    >({
      query: ({ movieId, action }) => ({
        url: `/recommendations/feedback/${movieId}`,
        method: 'POST',
        params: { action },
      }),
      invalidatesTags: ['Recommendations'],
    }),

    // ── Rate a movie ─────────────────────────────────────────────────────────
    rateMovie: builder.mutation<
      void,
      { movieId: number; rating: number; review?: string }
    >({
      query: ({ movieId, rating, review }) => ({
        url: `/movies/${movieId}/rate`,
        method: 'POST',
        params: { rating },
        body: review ? { review } : undefined,
      }),
      invalidatesTags: ['Recommendations'],
    }),
  }),
})

export const {
  useGetPersonalizedQuery,
  useGetTmdbRecommendationsQuery,
  useGetSimilarQuery,
  useGetTrendingQuery: useGetBackendTrendingQuery,
  useSubmitFeedbackMutation,
  useRateMovieMutation,
} = recommendationApi
