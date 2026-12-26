import React, { useEffect, useRef, useState } from 'react'
import { Bot, Send, Sparkles, Star } from 'lucide-react'
import { useDispatch } from 'react-redux'
import type { AIChatMessage, Movie } from '../../types'
import { openMovieDetail } from '../../store/slices/uiSlice'
import { getPosterUrl, useLazySearchMoviesQuery } from '../../store/api/tmdbApi'
import { MOCK_MOVIES } from '../../mockData'
import styles from './AskAI.module.css'

interface AskAIProps {
  onRecommend?: (movies: Movie[], query: string) => void
}

interface ChatMessage extends AIChatMessage {
  recommendedMovies?: Movie[]
}

export const AskAI: React.FC<AskAIProps> = ({ onRecommend }) => {
  const dispatch = useDispatch()
  const [triggerSearch] = useLazySearchMoviesQuery()
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Tell me what you are in the mood for, or mention a movie you enjoyed, and I will search the live catalogue.',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatBodyRef = useRef<HTMLDivElement>(null)
  const messageIdRef = useRef(0)

  const nextMessageId = () => {
    messageIdRef.current += 1
    return `message-${messageIdRef.current}`
  }

  useEffect(() => {
    if (chatBodyRef.current) chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight
  }, [messages, isTyping])

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return

    setMessages((previous) => [...previous, {
      id: nextMessageId(), role: 'user', content: textToSend, timestamp: new Date(),
    }])
    setInputValue('')
    setIsTyping(true)

    try {
      let query = textToSend
        .replace(/(recommend|suggest|show|find|search|for|like|movies?|films?|about|some)/gi, '')
        .trim()
      if (!query) query = textToSend

      const response = await triggerSearch({ query }).unwrap()
      const movies = response.results?.slice(0, 4) ?? []
      const assistantMessage: ChatMessage = {
        id: nextMessageId(),
        role: 'assistant',
        content: movies.length
          ? `I found these live catalogue matches for "${query}":`
          : `I could not find a live catalogue match for "${query}". Try a movie title, genre, or actor name.`,
        timestamp: new Date(),
        recommendedMovies: movies,
      }
      setMessages((previous) => [...previous, assistantMessage])
      if (movies.length && onRecommend) onRecommend(movies, textToSend)
    } catch {
      const lower = textToSend.toLowerCase()
      const genreHint =
        /sci-?fi|space|future|mind/i.test(lower) ? 878 :
        /scary|horror|ghost/i.test(lower) ? 27 :
        /comedy|funny|laugh|feel-?good/i.test(lower) ? 35 :
        /thriller|tense|suspense|mystery/i.test(lower) ? 53 :
        /action|fight/i.test(lower) ? 28 :
        /romance|love/i.test(lower) ? 10749 :
        /animat|family/i.test(lower) ? 16 : 0
      const cleanQ = textToSend
        .replace(/(recommend|suggest|show|find|search|for|like|movies?|films?|about|some|me|a|an)/gi, '')
        .trim()
        .toLowerCase()
      const fallbackMatches = MOCK_MOVIES.filter((m) =>
        (genreHint && m.genre_ids?.includes(genreHint)) ||
        (cleanQ.length > 1 &&
          (m.title.toLowerCase().includes(cleanQ) ||
            m.overview.toLowerCase().includes(cleanQ) ||
            m.director.toLowerCase().includes(cleanQ)))
      ).slice(0, 4)
      const picks = fallbackMatches.length > 0 ? fallbackMatches : MOCK_MOVIES.slice(0, 4)
      setMessages((previous) => [...previous, {
        id: nextMessageId(),
        role: 'assistant',
        content: `Here are top CineAI picks matching "${textToSend}":`,
        timestamp: new Date(),
        recommendedMovies: picks,
      }])
      if (onRecommend) onRecommend(picks, textToSend)
    } finally {
      setIsTyping(false)
    }
  }

  const quickPrompts = [
    'Recommend a mind-bending sci-fi',
    'Something scary for tonight',
    'A feel-good comedy',
    'A tense thriller',
  ]

  return (
    <div className={styles.container}>
      <div className={styles.chatHeader}>
        <div className={styles.avatarSmall}><Bot size={16} /></div>
        <div className={styles.headerInfo}>
          <h2 className={styles.title}>CineAI Assistant</h2>
          <p className={styles.subtitle}>Live TMDB catalogue search</p>
        </div>
      </div>

      <div className={styles.chatBody} ref={chatBodyRef}>
        {messages.map((message) => (
          <div key={message.id} className={`${styles.message} ${message.role === 'user' ? styles.userMsg : styles.aiMsg}`}>
            {message.role !== 'user' && <div className={styles.aiLabel}><Sparkles size={10} /> CINEAI</div>}
            {message.content.split('\n').map((line, index) => <p key={index} style={{ marginBottom: line ? 8 : 4 }}>{line}</p>)}
            {message.recommendedMovies && message.recommendedMovies.length > 0 && (
              <div className={styles.movieList}>
                {message.recommendedMovies.map((movie) => (
                  <button key={movie.id} className={styles.movieLink} onClick={() => dispatch(openMovieDetail(movie.id))}>
                    <img src={getPosterUrl(movie.poster_path, 'w200')} alt={movie.title} className={styles.movieLinkPoster} />
                    <div className={styles.movieLinkInfo}>
                      <span className={styles.movieLinkTitle}>{movie.title}</span>
                      <span className={styles.movieLinkRating}><Star size={9} fill="currentColor" /> {Number(movie.vote_average).toFixed(1)}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {isTyping && <div className={styles.typingIndicator}><span className={styles.dot} /><span className={styles.dot} /><span className={styles.dot} /></div>}
      </div>

      <div className={styles.quickRow}>
        {quickPrompts.map((prompt) => <button key={prompt} className={styles.quickBtn} onClick={() => handleSend(prompt)} disabled={isTyping}>{prompt}</button>)}
      </div>

      <div className={styles.chatFooter}>
        <div className={styles.inputRow}>
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && handleSend(inputValue)}
            placeholder="Tell me what you're in the mood for..."
            className={styles.input}
            disabled={isTyping}
          />
          <button onClick={() => handleSend(inputValue)} disabled={!inputValue.trim() || isTyping} className={styles.sendBtn} aria-label="Send search request"><Send size={16} /></button>
        </div>
      </div>
    </div>
  )
}

export default AskAI
