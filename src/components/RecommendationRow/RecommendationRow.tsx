import React, { useCallback, useMemo, useRef, useState } from 'react'
import { Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, Play, Star } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import type { Movie } from '../../types'
import type { RootState } from '../../store/store'
import { openMovieDetail } from '../../store/slices/uiSlice'
import { toggleWatchlist } from '../../store/slices/userSlice'
import { getBackdropUrl, getPosterUrl } from '../../store/api/tmdbApi'
import { ImageWithFallback } from '../ImageWithFallback/ImageWithFallback'
import styles from './RecommendationRow.module.css'

export interface RecommendationEntry {
  movie: Movie
  score?: number
  reason?: string
}

interface RecommendationRowProps {
  recommendations: RecommendationEntry[]
  genreNamesById?: Record<number, string>
  isLoading?: boolean
}

const getReleaseYear = (releaseDate?: string) => {
  if (!releaseDate) return null
  const date = new Date(releaseDate)
  return Number.isNaN(date.getTime()) ? null : date.getFullYear()
}

const formatMatch = (score?: number) => {
  if (typeof score !== 'number' || !Number.isFinite(score) || score <= 0) return null
  const percentage = score <= 1 ? score * 100 : score
  return `${Math.round(Math.min(100, Math.max(0, percentage)))}% Match`
}

export const RecommendationRow: React.FC<RecommendationRowProps> = ({
  recommendations,
  genreNamesById = {},
  isLoading = false,
}) => {
  const dispatch = useDispatch()
  const watchlist = useSelector((state: RootState) => state.user.watchlist)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollState = useCallback(() => {
    const element = scrollRef.current
    if (!element) return
    setCanScrollLeft(element.scrollLeft > 2)
    setCanScrollRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 2)
  }, [])

  const scroll = useCallback((direction: 'left' | 'right') => {
    const element = scrollRef.current
    if (!element) return
    element.scrollBy({
      left: (direction === 'left' ? -1 : 1) * Math.max(element.clientWidth * 0.82, 320),
      behavior: 'smooth',
    })
  }, [])

  const resolvedEntries = useMemo(
    () => recommendations.filter(({ movie }) => Boolean(movie?.tmdb_id ?? movie?.id)),
    [recommendations],
  )

  if (isLoading) {
    return (
      <div className={styles.skeletonRow} aria-label="Loading similar movies">
        {Array.from({ length: 5 }).map((_, index) => <div className={styles.skeletonCard} key={index} />)}
      </div>
    )
  }

  if (!resolvedEntries.length) {
    return <p className={styles.empty}>No related titles are available for this movie yet.</p>
  }

  return (
    <div className={styles.carousel} onMouseEnter={updateScrollState}>
      {canScrollLeft && (
        <button className={`${styles.arrow} ${styles.leftArrow}`} onClick={() => scroll('left')} aria-label="Scroll similar movies left">
          <ChevronLeft size={22} />
        </button>
      )}

      <div className={styles.scroller} ref={scrollRef} onScroll={updateScrollState}>
        {resolvedEntries.map(({ movie, score, reason }) => (
          <RecommendationCard
            key={movie.tmdb_id ?? movie.id}
            movie={movie}
            score={score}
            reason={reason}
            genres={movie.genre_names?.length
              ? movie.genre_names
              : (movie.genres || []).map((genre) => genre.name).filter(Boolean).length
              ? (movie.genres || []).map((genre) => genre.name)
              : (movie.genre_ids || []).map((id) => genreNamesById[id]).filter(Boolean)}
            isInWatchlist={watchlist.includes(movie.id)}
            onOpen={() => dispatch(openMovieDetail(movie.tmdb_id ?? movie.id))}
            onWatchlistToggle={() => dispatch(toggleWatchlist(movie))}
          />
        ))}
      </div>

      {canScrollRight && (
        <button className={`${styles.arrow} ${styles.rightArrow}`} onClick={() => scroll('right')} aria-label="Scroll similar movies right">
          <ChevronRight size={22} />
        </button>
      )}
    </div>
  )
}

interface RecommendationCardProps {
  movie: Movie
  score?: number
  reason?: string
  genres: string[]
  isInWatchlist: boolean
  onOpen: () => void
  onWatchlistToggle: () => void
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({
  movie,
  score,
  reason,
  genres,
  isInWatchlist,
  onOpen,
  onWatchlistToggle,
}) => {
  const match = formatMatch(score)
  const year = getReleaseYear(movie.release_date)
  const rating = Number(movie.vote_average) > 0 ? Number(movie.vote_average).toFixed(1) : null
  const imageSource = movie.poster_path
    ? getPosterUrl(movie.poster_path, 'w500')
    : movie.backdrop_path
      ? getBackdropUrl(movie.backdrop_path, 'w780')
      : undefined

  return (
    <article className={styles.card} onClick={onOpen}>
      <div className={styles.imageWrap}>
        <ImageWithFallback
          src={imageSource}
          alt={movie.title}
          className={styles.image}
          fallbackClassName={styles.imageFallback}
          fallbackLabel={movie.title}
        />
        <div className={styles.imageOverlay} />
        <div className={styles.quickActions} aria-hidden="true">
          <span className={styles.playIcon}><Play size={16} fill="currentColor" /></span>
          <span className={styles.addIcon}>{isInWatchlist ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}</span>
        </div>
        <button
          className={`${styles.watchlistButton} ${isInWatchlist ? styles.watchlistButtonActive : ''}`}
          onClick={(event) => { event.stopPropagation(); onWatchlistToggle() }}
          aria-label={isInWatchlist ? `Remove ${movie.title} from My List` : `Add ${movie.title} to My List`}
        >
          {isInWatchlist ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
        </button>
      </div>

      <div className={styles.cardInfo}>
        <h3>{movie.title}</h3>
        <div className={styles.meta}>
          {match && <span className={styles.match}>{match}</span>}
          {rating && <span><Star size={12} fill="currentColor" /> {rating}</span>}
          {year && <span>{year}</span>}
        </div>
        {genres.length > 0 && <p className={styles.genres}>{genres.slice(0, 2).join(' · ')}</p>}
        {reason && <p className={styles.reason} title={reason}>{reason}</p>}
      </div>
    </article>
  )
}

export default RecommendationRow
