import React, { useRef, useState, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Movie, RecommendationResult } from '../../types'
import { MovieCard } from '../MovieCard/MovieCard'
import styles from './MovieRowCarousel.module.css'

interface MovieRowCarouselProps {
  movies?: Movie[]
  recommendations?: RecommendationResult[]
  isLoading?: boolean
  title?: React.ReactNode
  subtitle?: string
  showSeeAll?: boolean
  onSeeAllClick?: () => void
  /** Apple TV+ style: no text under posters, just the image */
  minimal?: boolean
}

export const MovieRowCarousel: React.FC<MovieRowCarouselProps> = ({
  movies,
  recommendations,
  isLoading = false,
  title,
  subtitle,
  showSeeAll = false,
  onSeeAllClick,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(true)
  const [isScrolling, setIsScrolling] = useState(false)

  const hasRecs = recommendations && recommendations.length > 0
  const hasMovies = movies && movies.length > 0

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setShowLeft(el.scrollLeft > 0)
    setShowRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1)
  }, [])

  const scroll = useCallback((dir: 'left' | 'right') => {
    if (isScrolling || !scrollRef.current) return
    setIsScrolling(true)
    const amount = 195 * 3
    scrollRef.current.scrollTo({
      left: scrollRef.current.scrollLeft + (dir === 'left' ? -amount : amount),
      behavior: 'smooth',
    })
    setTimeout(() => { setIsScrolling(false); checkScroll() }, 400)
  }, [isScrolling, checkScroll])

  if (isLoading) {
    return (
      <div className={styles.section}>
        {title && (
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <h2 className={styles.title}>{title}</h2>
              {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
            </div>
          </div>
        )}
        <div className={styles.skeletonRow}>
          {Array.from({ length: 10 }).map((_, i) => <div key={i} className={styles.skeletonCard} />)}
        </div>
      </div>
    )
  }

  if (!hasRecs && !hasMovies) return null

  return (
    <div className={styles.section}>
      {(title || subtitle || showSeeAll) && (
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            {title && (typeof title === 'string' ? <h2 className={styles.title}>{title}</h2> : title)}
            {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
          </div>
          {showSeeAll && (
            <button className={styles.seeAll} onClick={onSeeAllClick}>
              View All <ChevronRight size={16} />
            </button>
          )}
        </div>
      )}

      <div className={styles.wrapper} onMouseEnter={checkScroll}>
        {showLeft && (
          <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={() => scroll('left')} aria-label="Scroll left">
            <ChevronLeft size={24} />
          </button>
        )}

        <div ref={scrollRef} className={styles.scrollContainer} onScroll={checkScroll}>
          {hasRecs
            ? recommendations.map((rec) => (
                <div key={rec.movie.id} className={styles.cardItem}>
                  <MovieCard movie={rec.movie} recommendation={{ score: rec.score, rank: rec.rank, algorithm: rec.algorithm, confidence: rec.confidence, reason: rec.reason }} />
                </div>
              ))
            : (movies || []).map((movie) => (
                <div key={movie.id} className={styles.cardItem}>
                  <MovieCard movie={movie} />
                </div>
              ))}
        </div>

        {showRight && (
          <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={() => scroll('right')} aria-label="Scroll right">
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </div>
  )
}

export default MovieRowCarousel
