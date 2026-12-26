import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { MoodType } from '../../types'

interface UIState {
  selectedMovieId: number | null
  isDetailModalOpen: boolean
  searchQuery: string
  activeMood: MoodType | null
  activeSection: 'home' | 'discover' | 'taste' | 'architecture' | 'search' | 'profile' | 'movieDetail'
  activeGenreFilter: number | null
  isSearchFocused: boolean
}

const initialState: UIState = {
  selectedMovieId: null,
  isDetailModalOpen: false,
  searchQuery: '',
  activeMood: null,
  activeSection: 'home',
  activeGenreFilter: null,
  isSearchFocused: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openMovieDetail(state, action: PayloadAction<number>) {
      state.selectedMovieId = action.payload
      state.isDetailModalOpen = true
      state.activeSection = 'movieDetail'
    },
    closeMovieDetail(state) {
      state.isDetailModalOpen = false
      state.selectedMovieId = null
      state.activeSection = 'home'
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
      if (action.payload) state.activeSection = 'search'
    },
    setActiveMood(state, action: PayloadAction<MoodType | null>) {
      state.activeMood = action.payload
    },
    setActiveSection(state, action: PayloadAction<UIState['activeSection']>) {
      state.activeSection = action.payload
    },
    setActiveGenreFilter(state, action: PayloadAction<number | null>) {
      state.activeGenreFilter = action.payload
    },
    setSearchFocused(state, action: PayloadAction<boolean>) {
      state.isSearchFocused = action.payload
    },
  },
})

export const {
  openMovieDetail,
  closeMovieDetail,
  setSearchQuery,
  setActiveMood,
  setActiveSection,
  setActiveGenreFilter,
  setSearchFocused,
} = uiSlice.actions

export default uiSlice.reducer
