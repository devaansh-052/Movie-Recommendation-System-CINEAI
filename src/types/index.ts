export interface Movie {
  id: number
  /** Explicit external ID. CineAI currently uses this same TMDB ID as `id`. */
  tmdb_id?: number
  title: string
  original_title?: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  popularity: number
  genre_ids?: number[]
  genres?: Genre[]
  /** Genre labels returned by CineAI's ML API when TMDB genre IDs are unavailable. */
  genre_names?: string[]
  runtime?: number
  budget?: number
  revenue?: number
  status?: string
  tagline?: string
  imdb_id?: string
  original_language?: string
  production_companies?: ProductionCompany[]
}

export interface Genre {
  id: number
  name: string
}

export interface ProductionCompany {
  id: number
  name: string
  logo_path: string | null
}

export interface CastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
  order: number
}

export interface MovieDetail extends Movie {
  cast: CastMember[]
  director: string
  trailer_key?: string | null
  trailer_name?: string | null
  similar: Movie[]
  reviews?: Review[]
}

export interface Review {
  id: string
  author: string
  content: string
  rating: number | null
  created_at: string
}

export interface RecommendationResult {
  movie: Movie
  score: number
  rank: number
  algorithm: 'hybrid' | 'content' | 'collaborative' | 'trending'
  confidence: number
  reason: string
}

export interface TmdbRecommendationResponse {
  tmdb_id: number
  source: 'recommendations' | 'similar' | 'local_content' | 'same_genre_popular'
  results: Movie[]
}

export interface GenreStat {
  name: string
  count: number
  color: string
  percentage: number
}

export interface UserProfile {
  id: string
  username: string
  avatar?: string
  watchedCount: number
  avgRating: number
  watchTime: number
  modelAccuracy: number
  favoriteGenres: GenreStat[]
  watchlist: Movie[]
}

export interface TMDBSearchResult {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}

export interface AIChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export type MoodType = 'epic' | 'funny' | 'tense' | 'emotional' | 'mystery' | 'horror'

export interface Mood {
  key: MoodType
  label: string
  icon: string
  genres: string[]
}
