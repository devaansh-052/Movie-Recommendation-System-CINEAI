import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { UserProfile, Movie } from '../../types'

interface UserState {
  accessToken: string | null
  profile: UserProfile | null
  watchlist: number[]  // movie IDs
  ratings: Record<number, number>  // movieId -> rating
  isAuthenticated: boolean
  movieCache: Record<number, Movie> // Cache of movie metadata
}

const initialState: UserState = {
  accessToken: localStorage.getItem('cineai_token'),
  profile: null,
  watchlist: JSON.parse(localStorage.getItem('cineai_watchlist') || '[]'),
  ratings: JSON.parse(localStorage.getItem('cineai_ratings') || '{}'),
  isAuthenticated: !!localStorage.getItem('cineai_token'),
  movieCache: JSON.parse(localStorage.getItem('cineai_movie_cache') || '{}'),
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string>) {
      state.accessToken = action.payload
      state.isAuthenticated = true
      localStorage.setItem('cineai_token', action.payload)
    },
    setProfile(state, action: PayloadAction<UserProfile>) {
      state.profile = action.payload
    },
    logout(state) {
      state.accessToken = null
      state.profile = null
      state.isAuthenticated = false
      localStorage.removeItem('cineai_token')
    },
    toggleWatchlist(state, action: PayloadAction<Movie>) {
      const movie = action.payload
      const id = movie.id
      const idx = state.watchlist.indexOf(id)
      if (idx >= 0) {
        state.watchlist.splice(idx, 1)
      } else {
        state.watchlist.unshift(id)
        state.movieCache[id] = movie
        localStorage.setItem('cineai_movie_cache', JSON.stringify(state.movieCache))
      }
      localStorage.setItem('cineai_watchlist', JSON.stringify(state.watchlist))
    },
    setRating(state, action: PayloadAction<{ movieId: number; rating: number }>) {
      state.ratings[action.payload.movieId] = action.payload.rating
      localStorage.setItem('cineai_ratings', JSON.stringify(state.ratings))
    },
  },
})

export const { setToken, setProfile, logout, toggleWatchlist, setRating } = userSlice.actions
export default userSlice.reducer
