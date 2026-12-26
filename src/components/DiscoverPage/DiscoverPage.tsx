import React, { useState, useMemo, useCallback } from 'react'
import { Sparkles, Sword, Laugh, Skull, Heart, Puzzle, Ghost, Bot } from 'lucide-react'
import type { Movie } from '../../types'
import { MovieGrid } from '../MovieGrid/MovieGrid'
import { AskAI } from '../AskAI/AskAI'
import { MOODS } from '../../mockData'
import { useDiscoverMoviesQuery } from '../../store/api/tmdbApi'
import styles from './DiscoverPage.module.css'

/*
 * MOOD ICON MAP — unified Lucide icons, same style throughout
 */
const MOOD_ICONS: Record<string, React.ReactNode> = {
  epic: <Sword size={22} />,
  funny: <Laugh size={22} />,
  tense: <Skull size={22} />,
  emotional: <Heart size={22} />,
  mystery: <Puzzle size={22} />,
  horror: <Ghost size={22} />,
}

const MOOD_GRADIENTS: Record<string, string> = {
  epic: 'linear-gradient(135deg, rgba(245,197,24,0.2), rgba(245,158,11,0.05))',
  funny: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))',
  tense: 'linear-gradient(135deg, rgba(239,68,68,0.2), rgba(239,68,68,0.05))',
  emotional: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(59,130,246,0.05))',
  mystery: 'linear-gradient(135deg, rgba(124,92,252,0.2), rgba(124,92,252,0.05))',
  horror: 'linear-gradient(135deg, rgba(220,38,38,0.2), rgba(127,29,29,0.05))',
}

const MOOD_COLORS: Record<string, string> = {
  epic: '#F5C518',
  funny: '#10B981',
  tense: '#EF4444',
  emotional: '#3B82F6',
  mystery: '#7C5CFC',
  horror: '#DC2626',
}

// Mood -> TMDB genre ids
const MOOD_GENRES: Record<string, number[]> = {
  epic: [878, 12, 28],  // Sci-Fi, Adventure, Action
  funny: [35, 10749],    // Comedy, Romance
  tense: [53, 80, 9648], // Thriller, Crime, Mystery
  emotional: [18, 10749, 36], // Drama, Romance, History
  mystery: [9648, 878, 53], // Mystery, Sci-Fi, Thriller
  horror: [27, 53],      // Horror, Thriller
}

const MOOD_LABELS: Record<string, string> = {
  epic: 'Epic',
  funny: 'Funny',
  tense: 'Tense',
  emotional: 'Emotional',
  mystery: 'Mystery',
  horror: 'Horror',
}

const GRID_HEADINGS: Record<string, string> = {
  epic: 'Sword & Sorcery · Epic Adventures',
  funny: 'Laugh Out Loud · Comedy Gold',
  tense: 'Edge of Your Seat · Thrillers',
  emotional: 'Heartfelt · Emotional Dramas',
  mystery: 'Brain Teasers · Mysteries',
  horror: 'Nightmare Fuel · Horror',
}

interface DiscoverPageProps {
  popularMovies?: Movie[]
  popularLoading?: boolean
}

export const DiscoverPage: React.FC<DiscoverPageProps> = ({ popularMovies, popularLoading }) => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [chatResults, setChatResults] = useState<Movie[] | null>(null)
  const [chatQuery, setChatQuery] = useState<string | null>(null)
  const [resultSource, setResultSource] = useState<'mood' | 'chat' | 'default'>('default')

  // Fetch movies by selected mood genre
  const genreIds = selectedMood ? MOOD_GENRES[selectedMood] || [] : []
  const { data: moodData, isFetching: moodLoading } = useDiscoverMoviesQuery(
    { genreIds, sortBy: 'popularity.desc' },
    { skip: !selectedMood }
  )

  // Determine what to show in the grid
  const displayMovies = useMemo(() => {
    if (chatResults && resultSource === 'chat') return chatResults
    if (selectedMood) {
      if (moodData?.results?.length) return moodData.results
      const targetGenres = MOOD_GENRES[selectedMood] || []
      return (popularMovies || []).filter((m) =>
        m.genre_ids?.some((gid) => targetGenres.includes(gid))
      )
    }
    return popularMovies || []
  }, [chatResults, resultSource, selectedMood, moodData, popularMovies])

  const isLoading =
    (selectedMood && moodLoading && displayMovies.length === 0) ||
    (popularLoading && resultSource === 'default' && displayMovies.length === 0)

  // Dynamic heading
  const gridHeading = useMemo(() => {
    if (chatResults && resultSource === 'chat' && chatQuery) {
      return `Recommended based on your request`
    }
    if (selectedMood) {
      return GRID_HEADINGS[selectedMood] || `${MOOD_LABELS[selectedMood] || selectedMood} Movies`
    }
    return 'Popular Picks'
  }, [chatResults, resultSource, chatQuery, selectedMood])

  // Handle mood click
  const handleMoodClick = useCallback((key: string) => {
    if (selectedMood === key) {
      setSelectedMood(null)
      if (chatResults && resultSource === 'chat') {
        // keep chat results showing
      } else {
        setResultSource('default')
      }
    } else {
      setSelectedMood(key)
      setResultSource('mood')
      setChatResults(null)
    }
  }, [selectedMood, chatResults, resultSource])

  // Handle chat recommendations
  const handleChatRecommend = useCallback((movies: Movie[], query: string) => {
    setChatResults(movies)
    setChatQuery(query)
    setResultSource('chat')
    setSelectedMood(null)
  }, [])

  return (
    <div className={styles.page}>
      {/* ─── LEFT COLUMN: Control Panel ─────────────────────────── */}
      <div className={styles.leftPanel}>
        {/* Title */}
        <div className={styles.panelHeader}>
          <Sparkles size={18} style={{ color: 'var(--color-accent)' }} />
          <h1 className={styles.panelTitle}>Discover</h1>
        </div>

        {/* Mood Selector */}
        <div className={styles.moodSection}>
          <h2 className={styles.sectionLabel}>How are you feeling?</h2>
          <div className={styles.moodGrid}>
            {MOODS.filter(m => MOOD_ICONS[m.key]).map((mood) => {
              const isActive = selectedMood === mood.key
              return (
                <button
                  key={mood.key}
                  className={`${styles.moodCard} ${isActive ? styles.moodCardActive : ''}`}
                  onClick={() => handleMoodClick(mood.key)}
                  style={{
                    background: isActive ? MOOD_GRADIENTS[mood.key] : undefined,
                    borderColor: isActive ? MOOD_COLORS[mood.key] : undefined,
                    boxShadow: isActive ? `0 0 20px ${MOOD_COLORS[mood.key]}33` : undefined,
                  }}
                >
                  <div className={styles.moodIconWrap} style={{ color: MOOD_COLORS[mood.key] }}>
                    {MOOD_ICONS[mood.key]}
                  </div>
                  <span className={styles.moodLabel}>{mood.label}</span>
                  {isActive && <span className={styles.moodCheck}>✓</span>}
                </button>
              )
            })}
          </div>
        </div>

        {/* Chat Widget */}
        <div className={styles.chatSection}>
          <AskAI onRecommend={handleChatRecommend} />
        </div>
      </div>

      {/* ─── DIVIDER ─────────────────────────────────────────────── */}
      <div className={styles.divider} />

      {/* ─── RIGHT COLUMN: Results Grid ──────────────────────────── */}
      <div className={styles.rightPanel}>
        {/* Dynamic heading */}
        <div className={styles.resultsHeader}>
          <h2 className={styles.resultsTitle}>
            {resultSource === 'chat' && <Bot size={18} style={{ color: 'var(--color-accent)' }} />}
            {resultSource === 'mood' && <Sparkles size={16} style={{ color: MOOD_COLORS[selectedMood || ''] || 'var(--color-accent)' }} />}
            {gridHeading}
          </h2>
          <span className={styles.resultsCount}>{displayMovies.length} titles</span>
        </div>

        {/* Grid */}
        <div className={styles.resultsGrid}>
          <MovieGrid
            movies={displayMovies}
            isLoading={isLoading}
            emptyMessage={
              selectedMood
                ? `No matches for "${MOOD_LABELS[selectedMood] || selectedMood}". Try a different mood!`
                : 'Start by selecting a mood or asking CineAI for recommendations.'
            }
          />
        </div>
      </div>
    </div>
  )
}

export default DiscoverPage
