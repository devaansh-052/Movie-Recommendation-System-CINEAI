import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Play,
  Share2,
  Star,
  X,
} from 'lucide-react'
import type { RootState } from '../../store/store'
import { closeMovieDetail } from '../../store/slices/uiSlice'
import { setRating, toggleWatchlist } from '../../store/slices/userSlice'
import {
  getBackdropUrl,
  getPosterUrl,
  getProfileUrl,
  useGetGenresQuery,
  useGetMovieDetailQuery,
} from '../../store/api/tmdbApi'
import { useGetTmdbRecommendationsQuery, useRateMovieMutation } from '../../store/api/recommendationApi'
import { MOCK_MOVIES } from '../../mockData'
import { useLiveFeed } from '../../liveFeed'
import { ImageWithFallback } from '../ImageWithFallback/ImageWithFallback'
import { RecommendationRow, type RecommendationEntry } from '../RecommendationRow/RecommendationRow'
import styles from './MovieDetailsPage.module.css'

const getYear = (releaseDate?: string) => {
  if (!releaseDate) return null
  const release = new Date(releaseDate)
  return Number.isNaN(release.getTime()) ? null : release.getFullYear()
}

const formatRuntime = (minutes?: number) => {
  const totalMinutes = Number(minutes)
  if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) return null
  const hours = Math.floor(totalMinutes / 60)
  const remainingMinutes = totalMinutes % 60
  return hours ? `${hours}h ${remainingMinutes}m` : `${remainingMinutes}m`
}

const formatDate = (date?: string) => {
  if (!date) return null
  const value = new Date(date)
  if (Number.isNaN(value.getTime())) return null
  return value.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const formatCurrency = (amount?: number) => {
  const value = Number(amount)
  if (!Number.isFinite(value) || value <= 0) return null
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
    notation: value >= 1_000_000 ? 'compact' : 'standard',
  }).format(value)
}

export const MovieDetailsPage: React.FC = () => {
  const dispatch = useDispatch()
  const selectedMovieId = useSelector((state: RootState) => state.ui.selectedMovieId)
  const watchlist = useSelector((state: RootState) => state.user.watchlist)
  const userRatings = useSelector((state: RootState) => state.user.ratings)
  const [isOverviewExpanded, setIsOverviewExpanded] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [shareStatus, setShareStatus] = useState<string | null>(null)
  const [hoverRating, setHoverRating] = useState<number | null>(null)

  const { data: apiMovie, isLoading, isError } = useGetMovieDetailQuery(selectedMovieId ?? 0, {
    skip: !selectedMovieId,
  })
  const { currentData: tmdbRecommendationData, isFetching: isTmdbRecommendationsLoading } = useGetTmdbRecommendationsQuery(
    { tmdbId: selectedMovieId ?? 0, n: 18 },
    { skip: !selectedMovieId },
  )
  const { data: genreData } = useGetGenresQuery()
  const [rateMovie] = useRateMovieMutation()

  const liveFeed = useLiveFeed()
  const mockMovie = selectedMovieId
    ? liveFeed.byId.get(selectedMovieId) || MOCK_MOVIES.find((entry) => entry.id === selectedMovieId)
    : undefined
  const movie = apiMovie || mockMovie
  const isInWatchlist = movie ? watchlist.includes(movie.id) : false
  const rating = movie && Number(movie.vote_average) > 0 ? Number(movie.vote_average).toFixed(1) : null
  const genres = movie?.genres?.map((genre) => genre.name).filter(Boolean) || []
  const year = getYear(movie?.release_date)
  const runtime = formatRuntime(movie?.runtime)

  const genreNamesById = useMemo(() => Object.fromEntries(
    (genreData?.genres || []).map((genre) => [genre.id, genre.name]),
  ), [genreData])

  const recommendations = useMemo<RecommendationEntry[]>(() => {
    if (!movie) return []
    const rawList = tmdbRecommendationData?.results?.length
      ? tmdbRecommendationData.results
      : movie.similar?.length
        ? movie.similar
        : MOCK_MOVIES
    const source: RecommendationEntry[] = rawList.map((recommendation) => ({
      movie: recommendation,
    }))
    const selectedTmdbId = movie.tmdb_id ?? movie.id
    const seen = new Set<number>([selectedTmdbId])

    return source.filter(({ movie: recommendation }) => {
      const recommendationTmdbId = recommendation?.tmdb_id ?? recommendation?.id
      if (!recommendationTmdbId || seen.has(recommendationTmdbId)) return false
      seen.add(recommendationTmdbId)
      return true
    })
  }, [movie, tmdbRecommendationData])

  useEffect(() => {
    if (!selectedMovieId) return
    const frame = window.requestAnimationFrame(() => {
      setIsOverviewExpanded(false)
      setTrailerOpen(false)
      setShareStatus(null)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })

    // Redux owns navigation in this project. This lightweight history entry
    // lets the browser Back button step through movie selections.
    if ((window.history.state as { cineaiMovie?: number } | null)?.cineaiMovie !== selectedMovieId) {
      const detailPath = `${window.location.pathname}${window.location.search}#movie/${selectedMovieId}`
      const updateHistory = window.location.hash === `#movie/${selectedMovieId}`
        ? window.history.replaceState.bind(window.history)
        : window.history.pushState.bind(window.history)
      updateHistory({ ...(window.history.state || {}), cineaiMovie: selectedMovieId }, '', detailPath)
    }
    return () => window.cancelAnimationFrame(frame)
  }, [selectedMovieId])

  const handleBack = () => {
    if ((window.history.state as { cineaiMovie?: number } | null)?.cineaiMovie) {
      window.history.back()
      return
    }
    dispatch(closeMovieDetail())
  }

  const handleWatchlist = () => {
    if (movie) dispatch(toggleWatchlist(movie))
  }

  const handleShare = async () => {
    if (!movie) return
    const shareUrl = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: movie.title, text: movie.overview, url: shareUrl })
        return
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl)
        setShareStatus('Link copied')
      } else {
        setShareStatus('Copy this page URL to share')
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') setShareStatus('Unable to share right now')
    }
  }

  const handleRate = async (value: number) => {
    if (!movie) return
    dispatch(setRating({ movieId: movie.id, rating: value }))
    try {
      await rateMovie({ movieId: movie.id, rating: value }).unwrap()
    } catch {
      // A local rating remains useful if the optional backend is offline.
    }
  }

  if (!selectedMovieId) return null
  if (isLoading && !mockMovie) return <MovieDetailSkeleton />

  if (!movie) {
    return (
      <div className={styles.errorPage}>
        <h1>{isError ? 'We could not find that movie.' : 'Movie details are unavailable.'}</h1>
        <p>Please return to browsing and choose another title.</p>
        <button className={styles.backButton} onClick={handleBack}><ArrowLeft size={18} /> Back to CineAI</button>
      </div>
    )
  }

  const heroImage = movie.backdrop_path
    ? getBackdropUrl(movie.backdrop_path, 'w1280')
    : movie.poster_path
      ? getPosterUrl(movie.poster_path, 'w780')
      : undefined
  const localRating = userRatings[movie.id] || 0
  const overviewNeedsToggle = (movie.overview || '').length > 430
  const reviews = movie.reviews || []
  const productionCompanies = movie.production_companies?.map((company) => company.name).filter(Boolean) || []
  const budget = formatCurrency(movie.budget)
  const revenue = formatCurrency(movie.revenue)

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <ImageWithFallback
          key={movie.id}
          src={heroImage}
          alt={movie.title}
          className={styles.heroImage}
          fallbackClassName={styles.heroImageFallback}
          fallbackLabel={movie.title}
          loading="eager"
        />
        <div className={styles.heroLeftGradient} />
        <div className={styles.heroBottomGradient} />
        <div className={styles.heroTopGradient} />

        <button className={styles.backButton} onClick={handleBack} aria-label="Back to browsing">
          <ArrowLeft size={20} /> <span>Back</span>
        </button>

        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>CineAI movie detail</p>
            <h1>{movie.title}</h1>
            {genres.length > 0 && <p className={styles.heroGenres}>{genres.join(' · ')}</p>}
            {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}
            <div className={styles.meta}>
              {rating && <span className={styles.rating}><Star size={15} fill="currentColor" /> {rating} / 10</span>}
              {year && <span>{year}</span>}
              {runtime && <span>{runtime}</span>}
            </div>
            {movie.overview && (
              <>
                <p className={`${styles.heroOverview} ${isOverviewExpanded ? styles.heroOverviewExpanded : ''}`}>{movie.overview}</p>
                {overviewNeedsToggle && (
                  <button className={styles.heroTextButton} onClick={() => setIsOverviewExpanded((expanded) => !expanded)}>
                    {isOverviewExpanded ? 'Show less' : 'Read more'}
                  </button>
                )}
              </>
            )}
            <div className={styles.actions}>
              {movie.trailer_key && (
                <button className={styles.playButton} onClick={() => setTrailerOpen(true)}>
                  <Play size={18} fill="currentColor" /> Play
                </button>
              )}
              <button className={`${styles.listButton} ${isInWatchlist ? styles.listButtonActive : ''}`} onClick={handleWatchlist}>
                {isInWatchlist ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                {isInWatchlist ? 'In My List' : 'My List'}
              </button>
              <button className={styles.shareButton} onClick={handleShare}>
                {shareStatus === 'Link copied' ? <Check size={18} /> : <Share2 size={18} />}
                {shareStatus || 'Share'}
              </button>
            </div>
          </div>
          <aside className={styles.heroDetailPanel} aria-label="Movie metadata">
            <p className={styles.panelLabel}>Movie details</p>
            <div className={styles.panelDetails}>
              {formatDate(movie.release_date) && <div><span>Release</span><strong>{formatDate(movie.release_date)}</strong></div>}
              {runtime && <div><span>Runtime</span><strong>{runtime}</strong></div>}
              {movie.original_language && <div><span>Language</span><strong>{movie.original_language.toUpperCase()}</strong></div>}
              {movie.director && movie.director !== 'Unknown' && <div><span>Director</span><strong>{movie.director}</strong></div>}
              {movie.status && <div><span>Status</span><strong>{movie.status}</strong></div>}
              {budget && <div><span>Budget</span><strong>{budget}</strong></div>}
              {revenue && <div><span>Revenue</span><strong>{revenue}</strong></div>}
            </div>
            {productionCompanies.length > 0 && (
              <div className={styles.productionCompanies}>
                <span>Production</span>
                <strong title={productionCompanies.join(', ')}>{productionCompanies.slice(0, 3).join(' · ')}</strong>
              </div>
            )}
          </aside>
        </div>
      </section>

      <main className={styles.content}>
        <section className={`${styles.section} ${styles.detailsSection}`} aria-label="Movie details">
          <div className={styles.detailItem}>
            <span>Release</span><strong>{formatDate(movie.release_date) || 'Not available'}</strong>
          </div>
          {runtime && <div className={styles.detailItem}><span>Runtime</span><strong>{runtime}</strong></div>}
          {rating && <div className={styles.detailItem}><Star size={16} /><span>Rating</span><strong>{rating} / 10</strong></div>}
          {movie.original_language && <div className={styles.detailItem}><span>Language</span><strong>{movie.original_language.toUpperCase()}</strong></div>}
          {genres.length > 0 && <div className={styles.detailItem}><span>Genres</span><strong title={genres.join(', ')}>{genres.join(' · ')}</strong></div>}
          {movie.director && movie.director !== 'Unknown' && <div className={styles.detailItem}><span>Director</span><strong>{movie.director}</strong></div>}
          {productionCompanies.length > 0 && <div className={styles.detailItem}><span>Production</span><strong title={productionCompanies.join(', ')}>{productionCompanies.slice(0, 3).join(' · ')}</strong></div>}
          {budget && <div className={styles.detailItem}><span>Budget</span><strong>{budget}</strong></div>}
          {revenue && <div className={styles.detailItem}><span>Revenue</span><strong>{revenue}</strong></div>}
          {movie.status && <div className={styles.detailItem}><span>Status</span><strong>{movie.status}</strong></div>}
        </section>

        {movie.cast?.length > 0 && (
          <section className={styles.section}>
            <h2>Cast</h2>
            <div className={styles.castScroller}>
              {movie.cast.map((member) => (
                <article className={styles.castCard} key={member.id}>
                  <ImageWithFallback
                    src={member.profile_path ? getProfileUrl(member.profile_path) : undefined}
                    alt={member.name}
                    className={styles.castPhoto}
                    fallbackClassName={styles.castPhoto}
                    fallbackLabel={member.name.slice(0, 1)}
                  />
                  <strong>{member.name}</strong>
                  <span>{member.character || 'Cast'}</span>
                </article>
              ))}
            </div>
          </section>
        )}

        {movie.trailer_key && (
          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <div><h2>Trailers &amp; Videos</h2><p>{movie.trailer_name || 'Official Trailer'}</p></div>
              <button className={styles.textButton} onClick={() => setTrailerOpen(true)}>Watch trailer</button>
            </div>
            <button className={styles.trailerCard} onClick={() => setTrailerOpen(true)} aria-label={`Play the ${movie.title} official trailer`}>
              <ImageWithFallback
                src={heroImage}
                alt=""
                className={styles.trailerImage}
                fallbackClassName={styles.trailerImageFallback}
                fallbackLabel={movie.title}
              />
              <span className={styles.trailerShade} />
              <span className={styles.trailerPlay}><Play size={22} fill="currentColor" /></span>
              <span className={styles.trailerCaption}>{movie.trailer_name || 'Official Trailer'}</span>
            </button>
          </section>
        )}

        {reviews.length > 0 && (
          <section className={styles.section}>
            <h2>Reviews</h2>
            <div className={styles.reviewList}>
              {reviews.slice(0, 3).map((review) => (
                <article className={styles.reviewCard} key={review.id}>
                  <div><strong>{review.author}</strong>{review.rating && <span><Star size={13} fill="currentColor" /> {review.rating}/10</span>}</div>
                  <p>{review.content}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className={`${styles.section} ${styles.rateSection}`}>
          <div>
            <h2>Rate this movie</h2>
            <p>Your rating is saved locally and submitted to the CineAI feedback API when it is available.</p>
          </div>
          <div className={styles.ratingButtons} aria-label="Rate this movie out of five stars">
            {Array.from({ length: 5 }, (_, index) => {
              const value = index + 1
              const filled = (hoverRating ?? localRating) >= value
              return (
                <button
                  key={value}
                  className={filled ? styles.starButtonActive : styles.starButton}
                  onClick={() => handleRate(value)}
                  onMouseEnter={() => setHoverRating(value)}
                  onMouseLeave={() => setHoverRating(null)}
                  aria-label={`Rate ${value} out of 5`}
                ><Star size={24} fill="currentColor" /></button>
              )
            })}
          </div>
        </section>

        <section className={`${styles.section} ${styles.recommendationSection}`}>
          <div className={styles.sectionHeading}>
            <div>
              <h2>You Might Also Like</h2>
              <p>{tmdbRecommendationData?.source === 'recommendations' ? 'Recommendations from TMDB' : 'Related titles'}</p>
            </div>
          </div>
          <RecommendationRow
            recommendations={recommendations}
            genreNamesById={genreNamesById}
            isLoading={isTmdbRecommendationsLoading && recommendations.length === 0}
          />
        </section>
      </main>

      <footer className={styles.footer}>
        <strong>Cine<span>AI</span></strong>
        <p>Discover your next great watch.</p>
      </footer>

      {trailerOpen && movie.trailer_key && (
        <div className={styles.trailerModal} role="dialog" aria-modal="true" aria-label={`${movie.title} trailer`} onClick={() => setTrailerOpen(false)}>
          <div className={styles.trailerDialog} onClick={(event) => event.stopPropagation()}>
            <button className={styles.trailerClose} onClick={() => setTrailerOpen(false)} aria-label="Close trailer"><X size={22} /></button>
            <iframe
              src={`https://www.youtube.com/embed/${movie.trailer_key}?autoplay=1&rel=0`}
              title={`${movie.title} official trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <a
              href={`https://www.youtube.com/watch?v=${movie.trailer_key}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.trailerExternal}
            >
              Watch on YouTube
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

const MovieDetailSkeleton: React.FC = () => (
  <div className={styles.skeletonPage} aria-label="Loading movie details">
    <div className={styles.heroSkeleton}>
      <div className={styles.skeletonTitle} />
      <div className={styles.skeletonLine} />
      <div className={styles.skeletonLineShort} />
    </div>
    <div className={styles.skeletonContent}>
      <div className={styles.skeletonHeading} />
      <div className={styles.skeletonParagraph} />
      <div className={styles.skeletonParagraph} />
      <div className={styles.skeletonHeading} />
      <div className={styles.skeletonCards}>{Array.from({ length: 5 }, (_, index) => <span key={index} />)}</div>
    </div>
  </div>
)

export default MovieDetailsPage
