import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { User, Bookmark, Sparkles, Film, Clock, Star, Award, Edit3, Compass } from 'lucide-react'
import type { RootState } from '../../store/store'
import type { Movie } from '../../types'
import { setProfile } from '../../store/slices/userSlice'
import { setActiveSection } from '../../store/slices/uiSlice'
import { MOCK_USER_PROFILE } from '../../mockData'
import { MovieGrid } from '../MovieGrid/MovieGrid'
import styles from './ProfileView.module.css'

export const ProfileView: React.FC = () => {
  const dispatch = useDispatch()
  const profile = useSelector((s: RootState) => s.user.profile)
  const watchlist = useSelector((s: RootState) => s.user.watchlist)
  const movieCache = useSelector((s: RootState) => s.user.movieCache)

  useEffect(() => {
    if (!profile) dispatch(setProfile(MOCK_USER_PROFILE))
  }, [profile, dispatch])

  if (!profile) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-text-tertiary)' }}>
            {/**/}
          </div>
        </div>
      </div>
    )
  }

  const resolvedMovies: Movie[] = watchlist.map((id) => movieCache[id] || ({
    id,
    title: `Movie #${id}`,
    poster_path: null,
    backdrop_path: null,
    overview: '',
    vote_average: 0,
    vote_count: 0,
    popularity: 0,
    release_date: '',
  }))

  const watchTimeHours = Math.round(profile.watchTime / 60)

  const handleBrowseMovies = () => {
    dispatch(setActiveSection('discover'))
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* ─── Profile Header ──────────────────────────────────── */}
        <div className={styles.header}>
          <div className={styles.avatarRing}>
            <div className={styles.avatar}>
              <User size={36} />
            </div>
          </div>
          <div className={styles.headerInfo}>
            <span className={styles.badge}>Premium Cinephile</span>
            <h1 className={styles.username}>{profile.username}</h1>
            <p className={styles.bio}>
              {profile.watchedCount} films watched · {watchlist.length} saved
            </p>
          </div>
          <button className={styles.editBtn} title="Edit profile">
            <Edit3 size={15} />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* ─── Stats Grid ──────────────────────────────────────── */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statBorder} style={{ background: 'var(--color-accent)' }} />
            <div className={styles.statIcon} style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}>
              <Film size={20} />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statVal}>{profile.watchedCount}</span>
              <span className={styles.statLabel}>Films Watched</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statBorder} style={{ background: 'var(--color-blue)' }} />
            <div className={styles.statIcon} style={{ background: 'var(--color-blue-light)', color: 'var(--color-blue)' }}>
              <Clock size={20} />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statVal}>{watchTimeHours}h</span>
              <span className={styles.statLabel}>Watch Time</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statBorder} style={{ background: '#F5C518' }} />
            <div className={styles.statIcon} style={{ background: 'var(--color-amber-light)', color: '#F5C518' }}>
              <Star size={20} />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statVal}>{profile.avgRating.toFixed(1)}</span>
              <span className={styles.statLabel}>Avg Rating</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statBorder} style={{ background: 'var(--color-coral)' }} />
            <div className={styles.statIcon} style={{ background: 'var(--color-coral-light)', color: 'var(--color-coral)' }}>
              <Award size={20} />
            </div>
            <div className={styles.statContent}>
              <span className={styles.statVal}>{profile.modelAccuracy}%</span>
              <span className={styles.statLabel}>ML Match</span>
            </div>
          </div>
        </div>

        {/* ─── Main Layout ──────────────────────────────────────── */}
        <div className={styles.layout}>
          {/* Genres Panel */}
          <div className={styles.genresPanel}>
            <h2 className={styles.panelTitle}>
              <Sparkles size={16} style={{ color: 'var(--color-accent)' }} />
              Favorite Genres
            </h2>
            <div className={styles.genreList}>
              {(profile.favoriteGenres || []).map((genre, idx) => (
                <div key={idx} className={styles.genreRow} style={{ animationDelay: `${idx * 0.08}s` }}>
                  <div className={styles.genreLabelRow}>
                    <span className={styles.genreName}>{genre.name}</span>
                    <span className={styles.genreCount}>{genre.count} films</span>
                  </div>
                  <div className={styles.progressBar}>
                    <div
                      className={styles.progressFill}
                      style={{
                        width: `${genre.percentage}%`,
                        background: `linear-gradient(90deg, ${genre.color || 'var(--color-accent)'}, ${genre.color || 'var(--color-accent-dark)'})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Watchlist Panel */}
          <div className={styles.watchlistPanel}>
            <h2 className={styles.panelTitle}>
              <Bookmark size={16} style={{ color: 'var(--color-accent)' }} />
              My Watchlist
              <span className={styles.panelCount}>{watchlist.length}</span>
            </h2>
            {watchlist.length === 0 ? (
              <div className={styles.emptyWatchlist}>
                <div className={styles.emptyIcon}>
                  <Bookmark size={40} />
                </div>
                <h3 className={styles.emptyTitle}>Your watchlist is empty</h3>
                <p className={styles.emptyText}>
                  Movies you add will appear here. Start exploring to build your list.
                </p>
                <button className={styles.browseBtn} onClick={handleBrowseMovies}>
                  <Compass size={16} />
                  Browse Movies
                </button>
              </div>
            ) : (
              <MovieGrid movies={resolvedMovies} emptyMessage="" />
            )}
          </div>
        </div>
      </div>

      {/* ─── Footer ─────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <span>CineAI · AI-powered movie discovery</span>
        <span className={styles.footerSep}>|</span>
        <span>{profile.watchedCount} films indexed · v2.0</span>
      </footer>
    </div>
  )
}

export default ProfileView
