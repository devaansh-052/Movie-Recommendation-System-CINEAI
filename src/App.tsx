import React, { useState, useMemo, useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ChevronUp } from 'lucide-react'
import type { RootState } from './store/store'
import type { Movie } from './types'
import { closeMovieDetail, openMovieDetail, setActiveSection } from './store/slices/uiSlice'
import { TasteStudio } from './components/TasteStudio/TasteStudio'
import { useTasteProfile } from './components/TasteStudio/tasteClient'
import { Header } from './components/Header/Header'
import { MovieGrid } from './components/MovieGrid/MovieGrid'
import { MovieRowCarousel } from './components/MovieRowCarousel/MovieRowCarousel'
import { HeroCarousel } from './components/HeroCarousel/HeroCarousel'
import { MovieDetailsPage } from './components/MovieDetailsPage/MovieDetailsPage'
import { ProfileView } from './components/ProfileView/ProfileView'
import AmbientBackground from './components/AmbientBackground/AmbientBackground'
import PlatformDropdown, { PLATFORMS, type Platform } from './components/PlatformDropdown/PlatformDropdown'
import { DiscoverPage } from './components/DiscoverPage/DiscoverPage'
import { DataEngineeringShowcase } from './components/DataEngineeringShowcase/DataEngineeringShowcase'
import {
  useSearchMoviesQuery,
  useGetTrendingQuery,
  useGetNowPlayingQuery,
  useGetTopRatedQuery,
  useGetPopularQuery,
  useGetUpcomingQuery,
  useDiscoverMoviesQuery,
} from './store/api/tmdbApi'
import {
  useGetPersonalizedQuery,
  useGetBackendTrendingQuery,
} from './store/api/recommendationApi'
import { useLiveFeed } from './liveFeed'

/*
 * Merge multiple TMDB result pages into one deduplicated array.
 */
function mergePages(...pages: (readonly Movie[] | undefined)[]): Movie[] {
  const seen = new Set<number>()
  const out: Movie[] = []
  for (const page of pages) {
    if (!page) continue
    for (const item of page) {
      if (!seen.has(item.id)) {
        seen.add(item.id)
        out.push(item)
      }
    }
  }
  return out
}

export const App: React.FC = () => {
  const dispatch = useDispatch()
  const tasteProfile = useTasteProfile()
  const liveFeed = useLiveFeed()
  const activeSection = useSelector((state: RootState) => state.ui.activeSection)
  const searchQuery = useSelector((state: RootState) => state.ui.searchQuery)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [ambientSection, setAmbientSection] = useState<string>('default')
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>(PLATFORMS[0])

  // The existing app uses Redux navigation rather than a router. Mirror the
  // movie hash on browser Back/Forward so detail navigation remains intuitive.
  useEffect(() => {
    const syncMovieFromHistory = () => {
      const match = window.location.hash.match(/^#movie\/(\d+)$/)
      const movieId = match ? Number(match[1]) : 0
      if (movieId > 0) dispatch(openMovieDetail(movieId))
      else {
        dispatch(closeMovieDetail())
        if (window.location.hash === '#for-you') dispatch(setActiveSection('taste'))
      }
    }

    window.addEventListener('popstate', syncMovieFromHistory)
    window.addEventListener('hashchange', syncMovieFromHistory)
    if (window.location.hash) syncMovieFromHistory()
    return () => {
      window.removeEventListener('popstate', syncMovieFromHistory)
      window.removeEventListener('hashchange', syncMovieFromHistory)
    }
  }, [dispatch])

  // Scroll listener for back-to-top
  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 600)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // IntersectionObserver for ambient background
  useEffect(() => {
    const sectionEls = document.querySelectorAll('[data-ambient]')
    if (!sectionEls.length) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setAmbientSection(entry.target.getAttribute('data-ambient') || 'default')
          break
        }
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -50% 0px' })
    sectionEls.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // ─── Python ML Backend ──────────────────────────────────────────────
  const { data: personalizedRecs, isLoading: personalizedLoading } =
    useGetPersonalizedQuery({ n: 12, page: 1, profileId: tasteProfile })
  const { data: backendTrending } = useGetBackendTrendingQuery({ period: 'week' })

  // ─── TMDB Multi-page fetches ───────────────────────────────────────
  const t1 = useGetTrendingQuery({ period: 'week' })
  const t2 = useGetTrendingQuery({ period: 'day' })
  const np1 = useGetNowPlayingQuery({ page: 1 })
  const np2 = useGetNowPlayingQuery({ page: 2 })
  const np3 = useGetNowPlayingQuery({ page: 3 })
  const tr1 = useGetTopRatedQuery({ page: 1 })
  const tr2 = useGetTopRatedQuery({ page: 2 })
  const tr3 = useGetTopRatedQuery({ page: 3 })
  const p1 = useGetPopularQuery({ page: 1 })
  const p2 = useGetPopularQuery({ page: 2 })
  const p3 = useGetPopularQuery({ page: 3 })
  const up1 = useGetUpcomingQuery({ page: 1 })
  const up2 = useGetUpcomingQuery({ page: 2 })
  const up3 = useGetUpcomingQuery({ page: 3 })

  // Genre discover queries (1 page each — adds diversity)
  const action = useDiscoverMoviesQuery({ genreIds: [28], sortBy: 'popularity.desc' })
  const comedy = useDiscoverMoviesQuery({ genreIds: [35], sortBy: 'popularity.desc' })
  const horror = useDiscoverMoviesQuery({ genreIds: [27], sortBy: 'popularity.desc' })
  const scifi = useDiscoverMoviesQuery({ genreIds: [878], sortBy: 'popularity.desc' })
  const romance = useDiscoverMoviesQuery({ genreIds: [10749], sortBy: 'popularity.desc' })
  const thriller = useDiscoverMoviesQuery({ genreIds: [53], sortBy: 'popularity.desc' })
  const animation = useDiscoverMoviesQuery({ genreIds: [16], sortBy: 'popularity.desc' })

  // ─── Merged data: 40-60 movies per row (with live-feed fallback) ──
  const trendingMovies = useMemo(() => {
    const merged = mergePages(t1.data?.results, t2.data?.results)
    return merged.length > 0 ? merged : liveFeed.trending
  }, [t1.data, t2.data, liveFeed.trending])
  const nowPlayingMovies = useMemo(() => {
    const merged = mergePages(np1.data?.results, np2.data?.results, np3.data?.results)
    return merged.length > 0 ? merged : liveFeed.nowPlaying
  }, [np1.data, np2.data, np3.data, liveFeed.nowPlaying])
  const topRatedMovies = useMemo(() => {
    const merged = mergePages(tr1.data?.results, tr2.data?.results, tr3.data?.results)
    return merged.length > 0 ? merged : liveFeed.topRated
  }, [tr1.data, tr2.data, tr3.data, liveFeed.topRated])
  const popularMovies = useMemo(() => {
    const merged = mergePages(p1.data?.results, p2.data?.results, p3.data?.results)
    return merged.length > 0 ? merged : liveFeed.popular
  }, [p1.data, p2.data, p3.data, liveFeed.popular])
  const upcomingMovies = useMemo(() => {
    const merged = mergePages(up1.data?.results, up2.data?.results, up3.data?.results)
    return merged.length > 0 ? merged : liveFeed.upcoming
  }, [up1.data, up2.data, up3.data, liveFeed.upcoming])

  const byGenreFallback = useCallback(
    (genreId: number) =>
      liveFeed.movies
        .filter((m) => m.genre_ids?.includes(genreId))
        .sort((a, b) => (b.release_date || '').localeCompare(a.release_date || '')),
    [liveFeed.movies]
  )

  const actionMovies = action.data?.results?.length ? action.data.results : byGenreFallback(28)
  const comedyMovies = comedy.data?.results?.length ? comedy.data.results : byGenreFallback(35)
  const horrorMovies = horror.data?.results?.length ? horror.data.results : byGenreFallback(27)
  const scifiMovies = scifi.data?.results?.length ? scifi.data.results : byGenreFallback(878)
  const romanceMovies = romance.data?.results?.length ? romance.data.results : byGenreFallback(10749)
  const thrillerMovies = thriller.data?.results?.length ? thriller.data.results : byGenreFallback(53)
  const animationMovies = animation.data?.results?.length ? animation.data.results : byGenreFallback(16)

  // ─── Search ─────────────────────────────────────────────────────────
  const { data: searchResults, isLoading: searchLoading } = useSearchMoviesQuery(
    { query: searchQuery }, { skip: !searchQuery }
  )
  const effectiveSearchMovies = useMemo(() => {
    if (searchResults?.results?.length) return searchResults.results
    if (!searchQuery.trim()) return []
    const q = searchQuery.toLowerCase()
    return liveFeed.movies.filter(
      (m) => m.title.toLowerCase().includes(q) || m.overview.toLowerCase().includes(q)
    )
  }, [searchResults, searchQuery, liveFeed.movies])

  // ─── Backend trending & personalized recs (with latest-release fallback) ─
  const effectivePersonalizedRecs = personalizedRecs?.length ? personalizedRecs : liveFeed.recommendations
  const backendMovies = useMemo(() => {
    if (backendTrending?.length) return backendTrending
    return [...liveFeed.nowPlaying, ...liveFeed.trending]
      .filter((m, idx, arr) => arr.findIndex((x) => x.id === m.id) === idx)
      .sort((a, b) => b.vote_average - a.vote_average)
  }, [backendTrending, liveFeed.nowPlaying, liveFeed.trending])

  const handleBrowseDiscover = useCallback(() => dispatch(setActiveSection('discover')), [dispatch])

  // ─── Latest Blockbusters for Top Hero Section ────────────────────────
  const latestHeroMovies = useMemo(() => {
    // Merge latest day trending, week trending, and now playing in theatres
    const pool = mergePages(
      t2.data?.results,
      t1.data?.results,
      np1.data?.results
    )
    // Filter for movies with high-res backdrop and valid title
    const filtered = pool.filter(m => m && m.backdrop_path && m.title && m.overview)
    return filtered.length > 0 ? filtered.slice(0, 8) : liveFeed.hero
  }, [t1.data, t2.data, np1.data, liveFeed.hero])

  // ─── HOME ──────────────────────────────────────────────────────────
  const renderHome = () => (
    <div>
      <AmbientBackground activeSection={ambientSection} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <HeroCarousel
          movies={latestHeroMovies}
          isLoading={t1.isLoading && np1.isLoading && latestHeroMovies.length === 0}
        />
      </div>

      <div className="homeContent" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', padding: '20px 24px', marginBottom: 28, borderRadius: 16, border: '1px solid #7c5cfc44', background: 'linear-gradient(110deg, #7c5cfc22, #111827)'}}>
          <div><strong style={{fontSize: 18}}>Your taste. Your next great film.</strong><p style={{fontSize: 12, color: '#b3a7c9', marginTop: 7}}>Teach CineAI what you love, explore hidden gems, or find a film together.</p></div>
          <button onClick={() => { dispatch(setActiveSection('taste')); window.history.replaceState(null, '', '#for-you'); window.scrollTo(0, 0) }} style={{background: '#7c5cfc', color: 'white', padding: '11px 18px', borderRadius: 9, border: 0, cursor: 'pointer', fontSize: 12}}>Shape your recommendations →</button>
        </div>
        {/* AI Recommended */}
        <div data-ambient="trending">
          <MovieRowCarousel
            recommendations={effectivePersonalizedRecs}
            isLoading={personalizedLoading && !personalizedRecs}
            title="Recommended for You"
            showSeeAll
            onSeeAllClick={handleBrowseDiscover}
          />
        </div>

        {/* Trending Movies — multi-page merged */}
        <div data-ambient="trending">
          <MovieRowCarousel
            movies={trendingMovies}
            title="Trending Movies"
          />
        </div>

        {/* Now Playing / Trending Series */}
        <div data-ambient="series">
          <MovieRowCarousel
            movies={nowPlayingMovies}
            title="Now Playing"
          />
        </div>

        {/* Popular */}
        <div data-ambient="popular">
          <MovieRowCarousel
            movies={popularMovies}
            title="Popular Picks"
          />
        </div>

        {/* Backend ML-powered */}
        <div data-ambient="trending">
          <MovieRowCarousel
            movies={backendMovies}
            title="Curated by AI"
          />
        </div>

        {/* Top Rated — 3 pages */}
        <div data-ambient="topRated">
          <MovieRowCarousel
            movies={topRatedMovies}
            title="Top Rated"
          />
        </div>

        {/* Genre rows */}
        <div data-ambient="default">
          <MovieRowCarousel movies={actionMovies} title="Action" />
        </div>
        <div data-ambient="default">
          <MovieRowCarousel movies={comedyMovies} title="Comedy" />
        </div>
        <div data-ambient="series">
          <MovieRowCarousel movies={horrorMovies} title="Horror" />
        </div>
        <div data-ambient="series">
          <MovieRowCarousel movies={scifiMovies} title="Science Fiction" />
        </div>
        <div data-ambient="default">
          <MovieRowCarousel movies={romanceMovies} title="Romance" />
        </div>
        <div data-ambient="default">
          <MovieRowCarousel movies={thrillerMovies} title="Thriller" />
        </div>
        <div data-ambient="default">
          <MovieRowCarousel movies={animationMovies} title="Animation" />
        </div>

        {/* Platform row */}
        <div data-ambient={selectedPlatform.id}>
          <MovieRowCarousel
            movies={upcomingMovies}
            title={
              <span style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                Coming Soon on
                <PlatformDropdown selected={selectedPlatform} onSelect={setSelectedPlatform} />
              </span>
            }
          />
        </div>

        {/* Genre Distribution */}
        <div data-ambient="default" className="genreBreakdownBarChart">
          <h3 className="genreBreakdownTitle">Genre Distribution</h3>
          <div className="genreSegmentedBar">
            <div className="genreSegment" style={{ width: '28%', background: '#7C5CFC' }} />
            <div className="genreSegment" style={{ width: '24%', background: '#3B82F6' }} />
            <div className="genreSegment" style={{ width: '22%', background: '#10B981' }} />
            <div className="genreSegment" style={{ width: '16%', background: '#F59E0B' }} />
            <div className="genreSegment" style={{ width: '10%', background: '#EF4444' }} />
          </div>
          <div className="genreLegendsRow">
            <div className="genreLegendItem"><span className="genreLegendColor" style={{ background: '#7C5CFC' }} /> Drama</div>
            <div className="genreLegendItem"><span className="genreLegendColor" style={{ background: '#3B82F6' }} /> Action</div>
            <div className="genreLegendItem"><span className="genreLegendColor" style={{ background: '#10B981' }} /> Comedy</div>
            <div className="genreLegendItem"><span className="genreLegendColor" style={{ background: '#F59E0B' }} /> Thriller</div>
            <div className="genreLegendItem"><span className="genreLegendColor" style={{ background: '#EF4444' }} /> Sci-Fi</div>
          </div>
        </div>
      </div>
    </div>
  )

  // ─── SEARCH ─────────────────────────────────────────────────────────
  const renderSearch = () => (
    <div className="pageContainer" style={{ paddingTop: 100 }}>
      <h1 className="searchPageTitle">
        Results for <span className="searchPageHighlight">"{searchQuery}"</span>
      </h1>
      <MovieGrid movies={effectiveSearchMovies} isLoading={searchLoading && effectiveSearchMovies.length === 0} />
    </div>
  )

  // ─── DISCOVER ───────────────────────────────────────────────────────
  const popularLoading = p1.isLoading
  const renderDiscover = () => (
    <DiscoverPage popularMovies={popularMovies} popularLoading={popularLoading} />
  )

  const renderSection = () => {
    switch (activeSection) {
      case 'taste': return <TasteStudio />
      case 'profile': return <ProfileView />
      case 'discover': return renderDiscover()
      case 'architecture': return <DataEngineeringShowcase />
      case 'search': return renderSearch()
      case 'movieDetail': return <MovieDetailsPage />
      case 'home':
      default: return renderHome()
    }
  }

  return (
    <div className="appLayout">
      <Header />
      <main className="mainContainer">{renderSection()}</main>
      <button
        className={`backToTop ${showBackToTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ChevronUp size={22} />
      </button>
    </div>
  )
}

export default App
