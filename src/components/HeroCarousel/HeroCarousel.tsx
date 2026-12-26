import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { ChevronLeft, ChevronRight, Play, Plus, Info, Check, Sparkles } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import type { Movie, RecommendationResult } from '../../types'
import { toggleWatchlist } from '../../store/slices/userSlice'
import { openMovieDetail } from '../../store/slices/uiSlice'
import { getBackdropUrl, getPosterUrl, useGetTrendingQuery } from '../../store/api/tmdbApi'
import type { RootState } from '../../store/store'
import styles from './HeroCarousel.module.css'

interface HeroCarouselProps {
  movies?: Movie[]
  recommendations?: RecommendationResult[]
  isLoading?: boolean
}

const GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
}

const SPOTLIGHT_BADGES = [
  '🔥 #1 Trending This Week',
  '⚡ Latest Blockbuster Premiere',
  '🎬 Now in Theatres',
  '🌟 Top Rated Release',
  '✨ CineAI Featured Spotlight',
  '🍿 Must-Watch Hit',
  '💥 Global Sensation',
  '🏆 Critic Recommended',
]

// High-res fallback movies in case TMDB network request is delayed
const FALLBACK_HERO_MOVIES: Movie[] = [
  {
    id: 969681,
    title: 'Spider-Man: Brand New Day',
    overview: 'Peter Parker navigates a fractured New York City after the multiverse incursion, facing brand new enemies and confronting a lingering darkness that threatens everything he loves.',
    poster_path: '/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
    backdrop_path: '/qeQJx07rK2xm8SD2sJxFKhE7gs0.jpg',
    release_date: '2026-07-29',
    vote_average: 8.1,
    vote_count: 1420,
    popularity: 690.8,
    genre_ids: [28, 12, 878],
  },
  {
    id: 1423191,
    title: 'Resident Evil',
    overview: 'A pulse-pounding return to Raccoon City. An elite tactical unit investigates a catastrophic biological containment breach deep inside the subterranean Umbrella Hive facility.',
    poster_path: '/wPL3Xf7bEa2j6qjV9B5lH6q1n2T.jpg',
    backdrop_path: '/1CIaRYKf3zg2Xyce1CSfCMg2Vfw.jpg',
    release_date: '2026-09-16',
    vote_average: 8.1,
    vote_count: 850,
    popularity: 580.4,
    genre_ids: [27, 28, 878],
  },
  {
    id: 1204680,
    title: 'Coyote vs. Acme',
    overview: 'Wile E. Coyote takes the Acme Corporation to court after their defective products repeatedly fail him in his quest to catch the Road Runner, hiring a down-on-his-luck human billboard lawyer.',
    poster_path: '/9bT5V9wZf8w3X3yR1n9B2L1vK.jpg',
    backdrop_path: '/7GOW6jod9lLurW5utokAatxg7ql.jpg',
    release_date: '2026-08-20',
    vote_average: 7.6,
    vote_count: 920,
    popularity: 540.2,
    genre_ids: [35, 16, 10751],
  },
  {
    id: 1368337,
    title: 'The Odyssey',
    overview: 'Ten years after the fall of Troy, the Greek king Odysseus embarks on a treacherous, mythical journey across perilous seas to return home to Ithaca and reclaim his kingdom.',
    poster_path: '/r2Q3q1L2V3n4P5m6K7l8W9j0A.jpg',
    backdrop_path: '/RMXG8myu1aGlNUsRjtxzmpdMK0.jpg',
    release_date: '2026-07-15',
    vote_average: 8.0,
    vote_count: 1100,
    popularity: 383.2,
    genre_ids: [12, 18, 36],
  },
]

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  movies,
  recommendations,
  isLoading = false,
}) => {
  const dispatch = useDispatch()
  const watchlist = useSelector((state: RootState) => state.user.watchlist)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [textVisible, setTextVisible] = useState(true)
  const [prevIndex, setPrevIndex] = useState(0)

  // Secondary fallback: fetch TMDB trending directly if no movies or recommendations passed
  const { data: trendingData, isLoading: trendingLoading } = useGetTrendingQuery(
    { period: 'day' },
    { skip: Boolean((movies && movies.length > 0) || (recommendations && recommendations.length > 0)) }
  )

  // Derive the active hero list
  const heroMovies: Movie[] = useMemo(() => {
    // 1. Direct movies array (preferred: passed latest movies)
    if (movies && movies.length > 0) {
      const filtered = movies.filter(m => m && m.backdrop_path && m.title)
      if (filtered.length > 0) return filtered.slice(0, 8)
    }

    // 2. Recommendations array
    if (recommendations && recommendations.length > 0) {
      const recMovies = recommendations
        .map(r => r.movie)
        .filter(m => m && m.backdrop_path && m.title)
      if (recMovies.length > 0) return recMovies.slice(0, 8)
    }

    // 3. TMDB trending query results
    if (trendingData?.results && trendingData.results.length > 0) {
      const filtered = trendingData.results.filter(m => m && m.backdrop_path && m.title)
      if (filtered.length > 0) return filtered.slice(0, 8)
    }

    // 4. Fallback latest blockbusters
    return FALLBACK_HERO_MOVIES
  }, [movies, recommendations, trendingData])

  const currentMovie = heroMovies[currentIndex] || heroMovies[0]

  // Auto-cycle every 8 seconds
  useEffect(() => {
    if (isPaused || heroMovies.length <= 1) return
    const id = setInterval(() => {
      setPrevIndex(currentIndex)
      setCurrentIndex(prev => (prev + 1) % heroMovies.length)
    }, 8000)
    return () => clearInterval(id)
  }, [isPaused, heroMovies.length, currentIndex])

  // Text fade transition on slide change
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const frame = requestAnimationFrame(() => {
      setTextVisible(false)
      timer = setTimeout(() => setTextVisible(true), 250)
    })
    return () => {
      cancelAnimationFrame(frame)
      if (timer) clearTimeout(timer)
    }
  }, [currentIndex])

  const goToPrev = useCallback(() => {
    setPrevIndex(currentIndex)
    setCurrentIndex(prev => (prev - 1 + heroMovies.length) % heroMovies.length)
  }, [heroMovies.length, currentIndex])

  const goToNext = useCallback(() => {
    setPrevIndex(currentIndex)
    setCurrentIndex(prev => (prev + 1) % heroMovies.length)
  }, [heroMovies.length, currentIndex])

  const handleSelectSlide = (idx: number) => {
    if (idx === currentIndex) return
    setPrevIndex(currentIndex)
    setCurrentIndex(idx)
  }

  const handlePlay = () => {
    if (currentMovie) dispatch(openMovieDetail(currentMovie.id))
  }

  const handleWatchlist = () => {
    if (currentMovie) dispatch(toggleWatchlist(currentMovie))
  }

  const isInWatchlist = currentMovie ? watchlist.includes(currentMovie.id) : false

  if ((isLoading || trendingLoading) && heroMovies.length === 0) {
    return (
      <div className={styles.heroSkeleton}>
        <div className={styles.skeletonGradient} />
      </div>
    )
  }

  if (!currentMovie) return null

  const year = currentMovie.release_date ? currentMovie.release_date.slice(0, 4) : ''
  const rating = currentMovie.vote_average ? currentMovie.vote_average.toFixed(1) : ''
  const overview = currentMovie.overview || ''
  const spotlightBadge = SPOTLIGHT_BADGES[currentIndex % SPOTLIGHT_BADGES.length]

  // Resolve genres accurately from genre_ids or genres array
  const heroGenres: string[] = []
  if (currentMovie.genres && currentMovie.genres.length > 0) {
    currentMovie.genres.forEach(g => {
      const name = typeof g === 'string' ? g : g.name
      if (name) heroGenres.push(name)
    })
  } else if (currentMovie.genre_ids && currentMovie.genre_ids.length > 0) {
    currentMovie.genre_ids.forEach(id => {
      if (GENRE_MAP[id]) heroGenres.push(GENRE_MAP[id])
    })
  }
  if (heroGenres.length === 0) heroGenres.push('Action', 'Blockbuster')

  const backdropSrc = getBackdropUrl(
    currentMovie.backdrop_path || currentMovie.poster_path || null,
    'original'
  )

  const prevMovie = heroMovies[prevIndex]
  const prevBackdropSrc = prevMovie
    ? getBackdropUrl(prevMovie.backdrop_path || prevMovie.poster_path || null, 'original')
    : null

  return (
    <div
      className={styles.hero}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Crossfade backdrop: previous image fading out */}
      {prevIndex !== currentIndex && prevBackdropSrc && (
        <img
          key={`prev-${prevMovie?.id}-${prevIndex}`}
          className={`${styles.backdrop} ${styles.backdropExit}`}
          src={prevBackdropSrc}
          alt=""
          draggable={false}
        />
      )}

      {/* Current backdrop fading in */}
      <img
        key={`curr-${currentMovie.id}-${currentIndex}`}
        className={`${styles.backdrop} ${styles.backdropActive}`}
        src={backdropSrc}
        alt={currentMovie.title}
        draggable={false}
      />

      {/* Cinematic Gradient Overlays */}
      <div className={styles.gradientLeft} />
      <div className={styles.gradientBottom} />
      <div className={styles.gradientTop} />
      <div className={styles.ambientVignette} />

      {/* Nav Arrows */}
      <button
        className={`${styles.navArrow} ${styles.navArrowLeft}`}
        onClick={goToPrev}
        aria-label="Previous movie"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        className={`${styles.navArrow} ${styles.navArrowRight}`}
        onClick={goToNext}
        aria-label="Next movie"
      >
        <ChevronRight size={28} />
      </button>

      {/* Hero Content */}
      <div className={styles.content}>
        <div className={`${styles.textContent} ${textVisible ? styles.textVisible : ''}`}>
          {/* Spotlight Pill Badge */}
          <div className={styles.spotlightRow}>
            <span className={styles.spotlightBadge}>
              <Sparkles size={14} className={styles.badgeSparkle} />
              {spotlightBadge}
            </span>
            <span className={styles.qualityBadge}>4K ULTRA HD</span>
            <span className={styles.qualityBadge}>HDR10</span>
            <span className={styles.qualityBadge}>5.1 AUDIO</span>
          </div>

          {/* Genre Badges */}
          <div className={styles.genreBadges}>
            {heroGenres.slice(0, 3).map(g => (
              <span key={g} className={styles.genreBadge}>
                {g}
              </span>
            ))}
          </div>

          {/* Glowing Cinematic Title */}
          <h1 className={styles.title}>{currentMovie.title}</h1>

          {/* Metadata Row */}
          <div className={styles.metaRow}>
            {rating && (
              <span className={styles.ratingBadge}>
                <span className={styles.starIcon}>★</span> {rating} / 10
              </span>
            )}
            {year && <span className={styles.metaSep}>•</span>}
            {year && <span className={styles.metaYear}>{year}</span>}
            {currentMovie.original_language && (
              <>
                <span className={styles.metaSep}>•</span>
                <span className={styles.metaLang}>{currentMovie.original_language.toUpperCase()}</span>
              </>
            )}
            {heroGenres[0] && (
              <>
                <span className={styles.metaSep}>•</span>
                <span className={styles.metaPrimaryGenre}>{heroGenres[0]}</span>
              </>
            )}
          </div>

          {/* Overview / Logline */}
          {overview && <p className={styles.overview}>{overview}</p>}

          {/* Action Buttons */}
          <div className={styles.actions}>
            <button className={styles.playBtn} onClick={handlePlay}>
              <Play size={20} fill="currentColor" />
              <span>Watch Now</span>
            </button>

            <button
              className={`${styles.circleBtn} ${isInWatchlist ? styles.circleBtnActive : ''}`}
              onClick={handleWatchlist}
              aria-label={isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              title={isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            >
              {isInWatchlist ? <Check size={20} /> : <Plus size={20} />}
            </button>

            <button
              className={styles.infoBtn}
              onClick={handlePlay}
              aria-label="More movie details"
            >
              <Info size={18} />
              <span>More Info</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Carousel Thumbnail Previews & Progress Dock */}
      <div className={styles.bottomDock}>
        {/* Quick-switch Mini Thumbnails */}
        <div className={styles.thumbnailTrack}>
          {heroMovies.map((m, i) => {
            const isActive = i === currentIndex
            const thumbUrl = getPosterUrl(m.poster_path, 'w200')
            return (
              <button
                key={`thumb-${m.id}-${i}`}
                className={`${styles.thumbnailCard} ${isActive ? styles.thumbnailActive : ''}`}
                onClick={() => handleSelectSlide(i)}
                aria-label={`Jump to ${m.title}`}
                title={m.title}
              >
                <img
                  src={thumbUrl}
                  alt={m.title}
                  className={styles.thumbImage}
                  loading="lazy"
                />
                <span className={styles.thumbOverlay}>
                  <span className={styles.thumbNumber}>{i + 1}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Progress Bars */}
        <div className={styles.progressContainer}>
          {heroMovies.map((_, i) => (
            <div
              key={`bar-${i}`}
              className={`${styles.progressBar} ${i === currentIndex ? styles.progressBarActive : ''}`}
              onClick={() => handleSelectSlide(i)}
            >
              <div
                className={styles.progressFill}
                style={{
                  animation:
                    i === currentIndex && !isPaused ? 'progress 8s linear forwards' : 'none',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HeroCarousel
