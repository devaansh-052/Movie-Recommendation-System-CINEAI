import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Bookmark, BookmarkCheck, Play, Star } from 'lucide-react'
import type { Movie, RecommendationResult } from '../../types'
import { toggleWatchlist } from '../../store/slices/userSlice'
import { openMovieDetail } from '../../store/slices/uiSlice'
import type { RootState } from '../../store/store'
import { getPosterUrl } from '../../store/api/tmdbApi'
import styles from './MovieCard.module.css'

interface MovieCardProps {
  movie: Movie
  recommendation?: Omit<RecommendationResult, 'movie'>
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const dispatch = useDispatch()
  const watchlist = useSelector((state: RootState) => state.user.watchlist)
  const isWatched = watchlist.includes(movie.id)

  const handleCardClick = () => {
    dispatch(openMovieDetail(movie.id))
  }

  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch(toggleWatchlist(movie))
  }

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : null

  const rating = movie.vote_average > 0 ? movie.vote_average.toFixed(1) : null

  // Extract genres for display
  const movieGenres = movie.genre_names?.length
    ? movie.genre_names
    : movie.genres?.map((genre) => genre.name) || []

  return (
    <div className={styles.card} onClick={handleCardClick}>
      {/* Poster */}
      <div className={styles.posterWrapper}>
        <img
          src={getPosterUrl(movie.poster_path, 'w300')}
          alt={movie.title}
          className={styles.poster}
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className={styles.posterOverlay} />

        {/* Top-right action button */}
        <button
          className={`${styles.bookmarkBtn} ${isWatched ? styles.bookmarkBtnActive : ''}`}
          onClick={handleWatchlistClick}
          aria-label={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          {isWatched ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
        </button>

        {/* Rating Badge */}
        {rating && (
          <div className={styles.ratingBadge}>
            <Star size={10} fill="#F5C518" color="#F5C518" />
            <span>{rating}</span>
          </div>
        )}

        {/* Hover Actions */}
        <div className={styles.hoverActions}>
          <button className={styles.hoverActionBtn} onClick={(e) => { e.stopPropagation(); handleCardClick() }}>
            <Play size={16} fill="currentColor" />
          </button>
          <button className={styles.hoverActionBtnOutline} onClick={handleWatchlistClick}>
            {isWatched ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          </button>
        </div>

        {/* Bottom gradient info */}
        <div className={styles.posterInfo}>
          <span className={styles.posterTitle}>{movie.title}</span>
          <div className={styles.posterMeta}>
            {releaseYear && <span>{releaseYear}</span>}
            {movie.runtime && <span>· {movie.runtime} min</span>}
          </div>
        </div>
      </div>

      {/* Genre tags below poster */}
      {movieGenres.length > 0 && (
        <div className={styles.genreRow}>
          {movieGenres.slice(0, 3).map((g, i) => (
            <span key={i} className={styles.genreTag}>{g}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export default MovieCard
