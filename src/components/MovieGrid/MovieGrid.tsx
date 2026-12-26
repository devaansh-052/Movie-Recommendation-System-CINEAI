import React from 'react'
import { Film } from 'lucide-react'
import type { Movie, RecommendationResult } from '../../types'
import { MovieCard } from '../MovieCard/MovieCard'
import styles from './MovieGrid.module.css'

interface MovieGridProps {
  movies?: Movie[]
  recommendations?: RecommendationResult[]
  isLoading?: boolean
  gridSize?: 4 | 5 | 6 | 'auto'
  emptyMessage?: string
  className?: string
}

export const MovieGrid: React.FC<MovieGridProps> = ({
  movies,
  recommendations,
  isLoading = false,
  gridSize = 'auto',
  emptyMessage = 'No movies found.',
  className = '',
}) => {
  const getGridClass = () => {
    switch (gridSize) {
      case 4: return styles.grid4
      case 5: return styles.grid5
      case 6: return styles.grid6
      default: return styles.gridAuto
    }
  }

  if (isLoading) {
    return (
      <div className={`${styles.grid} ${getGridClass()} ${className}`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className={styles.skeletonCard}>
            <div className={styles.skeletonPoster} />
            <div className={styles.skeletonInfo}>
              <div className={styles.skeletonLine} style={{ width: '60%' }} />
              <div className={styles.skeletonLine} style={{ width: '40%' }} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  const hasRecs = recommendations && recommendations.length > 0
  const hasMovies = movies && movies.length > 0

  if (!hasRecs && !hasMovies) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}><Film size={24} /></div>
        <span>{emptyMessage}</span>
      </div>
    )
  }

  return (
    <div className={`${styles.grid} ${getGridClass()} ${className}`}>
      {hasRecs
        ? recommendations.map((rec) => (
            <MovieCard
              key={rec.movie.id}
              movie={rec.movie}
              recommendation={{ score: rec.score, rank: rec.rank, algorithm: rec.algorithm, confidence: rec.confidence, reason: rec.reason }}
            />
          ))
        : (movies || []).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
    </div>
  )
}

export default MovieGrid
