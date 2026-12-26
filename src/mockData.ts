import type { MovieDetail, RecommendationResult, UserProfile, Mood, Genre } from './types'

export const MOCK_GENRES: Genre[] = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 14, name: 'Fantasy' },
  { id: 36, name: 'History' },
  { id: 27, name: 'Horror' },
  { id: 10402, name: 'Music' },
  { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Science Fiction' },
  { id: 10770, name: 'TV Movie' },
  { id: 53, name: 'Thriller' },
  { id: 10752, name: 'War' },
  { id: 37, name: 'Western' }
]

export const MOCK_MOVIES: MovieDetail[] = [
  {
    id: 823464,
    title: 'Dune: Part Two',
    overview: 'Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.',
    poster_path: '/1pdfPmNdcgOUJZUFZ5xDR6oiR9S.jpg',
    backdrop_path: '/xOMo8j3i03go48K62rZas5nZ4aC.jpg',
    release_date: '2024-02-27',
    vote_average: 8.2,
    vote_count: 4200,
    popularity: 185.4,
    genre_ids: [878, 12, 28],
    genres: [
      { id: 878, name: 'Science Fiction' },
      { id: 12, name: 'Adventure' },
      { id: 28, name: 'Action' }
    ],
    runtime: 166,
    budget: 190000000,
    revenue: 711844358,
    status: 'Released',
    tagline: 'Long live the fighters.',
    imdb_id: 'tt15239678',
    original_language: 'en',
    director: 'Denis Villeneuve',
    trailer_key: 'Way9Dexny3o',
    cast: [
      { id: 1190668, name: 'Timothée Chalamet', character: 'Paul Atreides', profile_path: '/tim.jpg', order: 0 },
      { id: 505710, name: 'Zendaya', character: 'Chani', profile_path: '/zen.jpg', order: 1 },
      { id: 224513, name: 'Rebecca Ferguson', character: 'Lady Jessica', profile_path: '/reb.jpg', order: 2 }
    ],
    reviews: [
      { id: '1', author: 'ArrakisFan', content: 'An absolute masterpiece. Denises direction is flawless.', rating: 10, created_at: '2024-03-01' }
    ],
    similar: []
  },
  {
    id: 872585,
    title: 'Oppenheimer',
    overview: 'The story of J. Robert Oppenheimer’s role in the development of the atomic bomb during World War II.',
    poster_path: '/8Gxv2jgaarYdlywZ7X8XgR2ZAIq.jpg',
    backdrop_path: '/rM54608sC21lU2HlO851V1j6.jpg',
    release_date: '2023-07-19',
    vote_average: 8.1,
    vote_count: 8200,
    popularity: 92.4,
    genre_ids: [18, 36],
    genres: [
      { id: 18, name: 'Drama' },
      { id: 36, name: 'History' }
    ],
    runtime: 180,
    budget: 100000000,
    revenue: 957000000,
    status: 'Released',
    tagline: 'The world forever changes.',
    imdb_id: 'tt15353374',
    original_language: 'en',
    director: 'Christopher Nolan',
    trailer_key: 'uYPbbWRjJgA',
    cast: [
      { id: 2037, name: 'Cillian Murphy', character: 'J. Robert Oppenheimer', profile_path: '/cil.jpg', order: 0 }
    ],
    reviews: [],
    similar: []
  },
  {
    id: 792307,
    title: 'Poor Things',
    overview: 'Brought back to life by an unorthodox scientist, a young woman runs off with a lawyer on a whirlwind adventure across the continents. Free from the prejudices of her times, she grows steadfast in her purpose to stand for equality and liberation.',
    poster_path: '/k19Ld6lh5z45t37691aK.jpg',
    backdrop_path: '/bPoorThings.jpg',
    release_date: '2023-12-07',
    vote_average: 7.9,
    vote_count: 3100,
    popularity: 75.3,
    genre_ids: [35, 14, 878],
    genres: [
      { id: 35, name: 'Comedy' },
      { id: 14, name: 'Fantasy' },
      { id: 878, name: 'Science Fiction' }
    ],
    runtime: 141,
    director: 'Yorgos Lanthimos',
    cast: [{ id: 1621, name: 'Emma Stone', character: 'Bella Baxter', profile_path: '/emma.jpg', order: 0 }],
    reviews: [],
    similar: []
  },
  {
    id: 466420,
    title: 'Killers of the Flower Moon',
    overview: 'When oil is discovered in 1920s Oklahoma under Osage Nation land, the Osage people are murdered one by one until the FBI steps in to unravel the mystery.',
    poster_path: '/dB6Krk806ze169aK.jpg',
    backdrop_path: '/bKillers.jpg',
    release_date: '2023-10-18',
    vote_average: 7.8,
    vote_count: 2800,
    popularity: 64.2,
    genre_ids: [18, 36, 80],
    genres: [
      { id: 18, name: 'Drama' },
      { id: 36, name: 'History' },
      { id: 80, name: 'Crime' }
    ],
    runtime: 206,
    director: 'Martin Scorsese',
    cast: [{ id: 6193, name: 'Leonardo DiCaprio', character: 'Ernest Burkhart', profile_path: '/leo.jpg', order: 0 }],
    reviews: [],
    similar: []
  },
  {
    id: 299054,
    title: 'The Creator',
    overview: 'Amid a future war between the human race and the forces of artificial intelligence, a hardened ex-special forces agent grieving the disappearance of his wife is recruited to hunt down and kill the Creator.',
    poster_path: '/vBZ0qsaJHu169aK.jpg',
    backdrop_path: '/bCreator.jpg',
    release_date: '2023-09-27',
    vote_average: 6.7,
    vote_count: 2400,
    popularity: 58.6,
    genre_ids: [28, 878, 12, 53],
    genres: [
      { id: 28, name: 'Action' },
      { id: 878, name: 'Science Fiction' },
      { id: 12, name: 'Adventure' },
      { id: 53, name: 'Thriller' }
    ],
    runtime: 133,
    director: 'Gareth Edwards',
    cast: [{ id: 12052, name: 'John David Washington', character: 'Joshua', profile_path: '/john.jpg', order: 0 }],
    reviews: [],
    similar: []
  },
  {
    id: 940721,
    title: 'All of Us Strangers',
    overview: 'One night in his near-empty tower block in contemporary London, Adam has a chance encounter with a mysterious neighbor Harry, which punctures the rhythm of his everyday life.',
    poster_path: '/allofus.jpg',
    backdrop_path: '/bStrangers.jpg',
    release_date: '2023-12-22',
    vote_average: 7.9,
    vote_count: 850,
    popularity: 42.1,
    genre_ids: [18, 14, 10749],
    genres: [
      { id: 18, name: 'Drama' },
      { id: 14, name: 'Fantasy' },
      { id: 10749, name: 'Romance' }
    ],
    runtime: 105,
    director: 'Andrew Haigh',
    cast: [{ id: 11023, name: 'Andrew Scott', character: 'Adam', profile_path: '/scott.jpg', order: 0 }],
    reviews: [],
    similar: []
  },
  {
    id: 848538,
    title: 'Past Lives',
    overview: 'Nora and Hae Sung, two deeply connected childhood friends, are wrest apart after Nora’s family emigrates from South Korea. Two decades later, they are reunited in New York for one fateful week as they confront notions of destiny, love, and the choices that make a life.',
    poster_path: '/pastlives.jpg',
    backdrop_path: '/bPastLives.jpg',
    release_date: '2023-06-02',
    vote_average: 7.9,
    vote_count: 1400,
    popularity: 48.3,
    genre_ids: [18, 10749],
    genres: [
      { id: 18, name: 'Drama' },
      { id: 10749, name: 'Romance' }
    ],
    runtime: 105,
    director: 'Celine Song',
    cast: [{ id: 124012, name: 'Greta Lee', character: 'Nora', profile_path: '/greta.jpg', order: 0 }],
    reviews: [],
    similar: []
  },
  {
    id: 467244,
    title: 'The Zone of Interest',
    overview: 'The commandant of Auschwitz, Rudolf Höss, and his wife Hedwig, strive to build a dream life for their family in a house and garden next to the camp.',
    poster_path: '/zoneofinterest.jpg',
    backdrop_path: '/bZone.jpg',
    release_date: '2023-12-15',
    vote_average: 7.8,
    vote_count: 1200,
    popularity: 54.2,
    genre_ids: [18, 36, 10752],
    genres: [
      { id: 18, name: 'Drama' },
      { id: 36, name: 'History' },
      { id: 10752, name: 'War' }
    ],
    runtime: 105,
    director: 'Jonathan Glazer',
    cast: [{ id: 8233, name: 'Christian Friedel', character: 'Rudolf Höss', profile_path: '/christian.jpg', order: 0 }],
    reviews: [],
    similar: []
  },
  {
    id: 638974,
    title: 'Ferrari',
    overview: 'Set during the summer of 1957, ex-racecar driver Enzo Ferrari is in crisis. Bankruptcy stalks the company he and his wife, Laura, built from nothing ten years earlier. Their tempestuous marriage struggles with the mourning for one son and the acknowledgement of another.',
    poster_path: '/ferrari.jpg',
    backdrop_path: '/bFerrari.jpg',
    release_date: '2023-12-14',
    vote_average: 6.8,
    vote_count: 950,
    popularity: 38.6,
    genre_ids: [18, 36],
    genres: [
      { id: 18, name: 'Drama' },
      { id: 36, name: 'History' }
    ],
    runtime: 130,
    director: 'Michael Mann',
    cast: [{ id: 18231, name: 'Adam Driver', character: 'Enzo Ferrari', profile_path: '/driver.jpg', order: 0 }],
    reviews: [],
    similar: []
  },
  {
    id: 937287,
    title: 'Challengers',
    overview: 'Tashi, a former tennis prodigy turned coach, has taken her husband, Art, and transformed him from a mediocre player into a world-famous Grand Slam champion. To jolt him out of his recent losing streak, she makes him play a "Challenger" event — close to the lowest level of tournament on the pro tour — where he finds himself standing across the net from the once-promising, now burnt-out Patrick: his former best friend and Tashi\'s former boyfriend.',
    poster_path: '/challengers.jpg',
    backdrop_path: '/bChallengers.jpg',
    release_date: '2024-04-18',
    vote_average: 7.2,
    vote_count: 1100,
    popularity: 145.2,
    genre_ids: [18, 10749, 35],
    genres: [
      { id: 18, name: 'Drama' },
      { id: 10749, name: 'Romance' },
      { id: 35, name: 'Comedy' }
    ],
    runtime: 131,
    director: 'Luca Guadagnino',
    cast: [{ id: 505710, name: 'Zendaya', character: 'Tashi Donaldson', profile_path: '/zen.jpg', order: 0 }],
    reviews: [],
    similar: []
  }
]

// Seed similar relationships — using ID-only references to prevent circular serialization issues
MOCK_MOVIES.forEach(movie => {
  movie.similar = MOCK_MOVIES
    .filter(m => m.id !== movie.id)
    .slice(0, 3)
    .map(m => ({
      id: m.id,
      title: m.title,
      overview: m.overview,
      poster_path: m.poster_path,
      backdrop_path: m.backdrop_path,
      release_date: m.release_date,
      vote_average: m.vote_average,
      vote_count: m.vote_count,
      popularity: m.popularity,
    }))
})

export const MOCK_RECOMMENDATIONS: RecommendationResult[] = [
  {
    movie: MOCK_MOVIES[1], // Oppenheimer
    score: 95.0,
    rank: 1,
    algorithm: 'hybrid',
    confidence: 0.95,
    reason: 'Matches your preferences for biographical dramas, historical crises, and director Christopher Nolan.'
  },
  {
    movie: MOCK_MOVIES[2], // Poor Things
    score: 93.0,
    rank: 2,
    algorithm: 'content',
    confidence: 0.93,
    reason: 'Aligns with your taste for dark comedy, fantasy sci-fi, and quirky liberation themes.'
  },
  {
    movie: MOCK_MOVIES[3], // Killers of the Flower Moon
    score: 89.0,
    rank: 3,
    algorithm: 'collaborative',
    confidence: 0.89,
    reason: 'Users with similar profiles highly rated Scorsese’s dramas and Leonardo DiCaprio’s characters.'
  },
  {
    movie: MOCK_MOVIES[4], // The Creator
    score: 87.0,
    rank: 4,
    algorithm: 'hybrid',
    confidence: 0.87,
    reason: 'Perfect fit for your action sci-fi preference. Explores human-AI relations.'
  },
  {
    movie: MOCK_MOVIES[5], // All of Us Strangers
    score: 85.0,
    rank: 5,
    algorithm: 'content',
    confidence: 0.85,
    reason: 'Drama and fantasy elements. Highly rated matching performance by Andrew Scott.'
  },
  {
    movie: MOCK_MOVIES[6], // Past Lives
    score: 82.0,
    rank: 6,
    algorithm: 'hybrid',
    confidence: 0.82,
    reason: 'Deeply emotional romantic drama. Explores destiny and choices over two decades.'
  },
  {
    movie: MOCK_MOVIES[7], // Zone of Interest
    score: 78.0,
    rank: 7,
    algorithm: 'trending',
    confidence: 0.78,
    reason: 'Auschwitz commandant family drama. Critically acclaimed trending film.'
  },
  {
    movie: MOCK_MOVIES[8], // Ferrari
    score: 75.0,
    rank: 8,
    algorithm: 'collaborative',
    confidence: 0.75,
    reason: 'Enzo Ferrari biographical drama. Matches your crime and history taste profile.'
  }
]

export const MOCK_USER_PROFILE: UserProfile = {
  id: 'user_101',
  username: 'Alex Rivera',
  avatar: '',
  watchedCount: 247,
  avgRating: 3.8,
  watchTime: 24720, // 412h * 60m
  modelAccuracy: 91, // percentage
  favoriteGenres: [
    { name: 'Sci-Fi', count: 82, color: '#7F77DD', percentage: 82 },
    { name: 'Thriller', count: 74, color: '#D85A30', percentage: 74 },
    { name: 'Drama', count: 68, color: '#3A86C8', percentage: 68 },
    { name: 'Action', count: 55, color: '#1D9E75', percentage: 55 },
    { name: 'Comedy', count: 31, color: '#BA7517', percentage: 31 }
  ],
  watchlist: [
    MOCK_MOVIES[9] // Challengers
  ]
}

export const MOODS: Mood[] = [
  { key: 'epic', label: 'Epic', icon: '🌌', genres: ['Science Fiction', 'Adventure', 'Action'] },
  { key: 'funny', label: 'Funny', icon: '🍿', genres: ['Comedy', 'Romance'] },
  { key: 'tense', label: 'Tense', icon: '⏳', genres: ['Thriller', 'Crime', 'Mystery'] },
  { key: 'emotional', label: 'Emotional', icon: '🎭', genres: ['Drama', 'Romance', 'History'] },
  { key: 'mystery', label: 'Mystery', icon: '🧩', genres: ['Mystery', 'Science Fiction', 'Thriller'] },
  { key: 'horror', label: 'Horror', icon: '👻', genres: ['Horror', 'Thriller'] }
]
export type MoodType = 'epic' | 'funny' | 'tense' | 'emotional' | 'mystery' | 'horror'
