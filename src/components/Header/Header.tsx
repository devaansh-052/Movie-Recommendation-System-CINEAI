import React, { useState, useRef, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Search, X, Menu, Film, Sparkles, Home, User, Database } from 'lucide-react'
import { Compass } from 'lucide-react'
import type { RootState } from '../../store/store'
import { closeMovieDetail, setSearchQuery, setActiveSection } from '../../store/slices/uiSlice'
import styles from './Header.module.css'

export const Header: React.FC = () => {
  const dispatch = useDispatch()
  const activeSection = useSelector((state: RootState) => state.ui.activeSection)
  const searchQuery = useSelector((state: RootState) => state.ui.searchQuery)
  const [showSearchInput, setShowSearchInput] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        if (!searchQuery) setShowSearchInput(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [searchQuery])

  useEffect(() => {
    if (showSearchInput && inputRef.current) inputRef.current.focus()
  }, [showSearchInput])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value))
  }

  const handleClearSearch = () => {
    dispatch(setSearchQuery(''))
    setShowSearchInput(false)
  }

  const handleNav = useCallback((section: 'home' | 'discover' | 'taste' | 'architecture' | 'profile') => {
    if (activeSection === 'movieDetail') {
      dispatch(closeMovieDetail())
      window.history.replaceState(
        { ...(window.history.state || {}), cineaiMovie: undefined },
        '',
        `${window.location.pathname}${window.location.search}`,
      )
    }
    dispatch(setActiveSection(section))
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${section === 'taste' ? '#for-you' : ''}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setMobileMenuOpen(false)
  }, [activeSection, dispatch])

  const getActiveTab = () => {
    if (activeSection === 'home' || activeSection === 'movieDetail') return 'home'
    if (activeSection === 'discover') return 'discover'
    if (activeSection === 'taste') return 'taste'
    if (activeSection === 'architecture') return 'architecture'
    if (activeSection === 'profile') return 'profile'
    return 'home'
  }

  const currentTab = getActiveTab()

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      <div className={styles.headerInner}>
        {/* Logo */}
        <div className={styles.logo} onClick={() => handleNav('home')}>
          <div className={styles.logoIcon}>
            <Film size={16} />
          </div>
          <span className={styles.logoText}>Cine<span className={styles.logoAccent}>AI</span></span>
        </div>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          <button className={`${styles.navBtn} ${currentTab === 'home' ? styles.navBtnActive : ''}`} onClick={() => handleNav('home')}>
            <Home size={15} /> Home
            {currentTab === 'home' && <span className={styles.navActiveDot} />}
          </button>
          <button className={`${styles.navBtn} ${currentTab === 'discover' ? styles.navBtnActive : ''}`} onClick={() => handleNav('discover')}>
            <Sparkles size={15} /> Discover
            {currentTab === 'discover' && <span className={styles.navActiveDot} />}
          </button>
          <button className={`${styles.navBtn} ${currentTab === 'taste' ? styles.navBtnActive : ''}`} onClick={() => handleNav('taste')}>
            <Compass size={15} /> For You
          </button>
          <button className={`${styles.navBtn} ${currentTab === 'architecture' ? styles.navBtnActive : ''}`} onClick={() => handleNav('architecture')}>
            <Database size={15} /> Data Flow
            {currentTab === 'architecture' && <span className={styles.navActiveDot} />}
          </button>
          <button className={`${styles.navBtn} ${currentTab === 'profile' ? styles.navBtnActive : ''}`} onClick={() => handleNav('profile')}>
            <User size={15} /> My List
            {currentTab === 'profile' && <span className={styles.navActiveDot} />}
          </button>
        </nav>

        {/* Right Side */}
        <div className={styles.actions}>
          {/* Search */}
          <div className={styles.searchArea} ref={searchRef}>
            {showSearchInput ? (
              <div className={styles.searchWrapper}>
                <Search size={16} className={styles.searchIcon} />
                <input ref={inputRef} type="text" value={searchQuery} onChange={handleSearchChange}
                  placeholder="Search movies, genres, actors..." className={styles.searchInput} />
                <button className={styles.searchClearBtn} onClick={handleClearSearch}><X size={16} /></button>
              </div>
            ) : (
              <button className={styles.iconBtn} onClick={() => setShowSearchInput(true)} aria-label="Search">
                <Search size={19} />
              </button>
            )}
          </div>

          {/* Mobile Menu */}
          <button className={`${styles.iconBtn} ${styles.mobileBtn}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
            <Menu size={19} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <button className={styles.mobileNavBtn} onClick={() => handleNav('home')}><Home size={16} /> Home</button>
          <button className={styles.mobileNavBtn} onClick={() => handleNav('discover')}><Sparkles size={16} /> Discover</button>
          <button className={styles.mobileNavBtn} onClick={() => handleNav('taste')}><Compass size={16} /> For You</button>
          <button className={styles.mobileNavBtn} onClick={() => handleNav('architecture')}><Database size={16} /> Data Flow</button>
          <button className={styles.mobileNavBtn} onClick={() => handleNav('profile')}><User size={16} /> My List</button>
        </div>
      )}
    </header>
  )
}

export default Header
