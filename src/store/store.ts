import { configureStore } from '@reduxjs/toolkit'
import { tmdbApi } from './api/tmdbApi'
import { recommendationApi } from './api/recommendationApi'
import userReducer from './slices/userSlice'
import uiReducer from './slices/uiSlice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    ui: uiReducer,
    [tmdbApi.reducerPath]: tmdbApi.reducer,
    [recommendationApi.reducerPath]: recommendationApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(tmdbApi.middleware)
      .concat(recommendationApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
