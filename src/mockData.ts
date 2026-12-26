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
  { id: 37, name: 'Western' },
]

export const MOCK_MOVIES: MovieDetail[] = [
  {
    "id": 693134,
    "tmdb_id": 693134,
    "title": "Dune: Part Two",
    "original_title": "Dune: Part Two",
    "overview": "Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, Paul endeavors to prevent a terrible future only he can foresee.",
    "poster_path": "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    "backdrop_path": "/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    "release_date": "2024-02-27",
    "vote_average": 8.1,
    "vote_count": 8028,
    "popularity": 20.6,
    "genre_ids": [
      878,
      12
    ],
    "genre_names": [
      "Science Fiction",
      "Adventure"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 167,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Long live the fighters.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 69313400,
        "name": "Legendary Pictures",
        "logo_path": null
      }
    ],
    "director": "Denis Villeneuve",
    "trailer_key": "Way9Dexny3o",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 6931340,
        "name": "Austin Butler",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 6931341,
        "name": "Will Irvine",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 6931342,
        "name": "Jordan Long",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 6931343,
        "name": "Anton Valensi",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 6931344,
        "name": "Rachid Abbad",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 872585,
    "tmdb_id": 872585,
    "title": "Oppenheimer",
    "original_title": "Oppenheimer",
    "overview": "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    "poster_path": "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    "backdrop_path": "/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    "release_date": "2023-07-19",
    "vote_average": 8.0,
    "vote_count": 11843,
    "popularity": 24.0,
    "genre_ids": [
      18,
      36
    ],
    "genre_names": [
      "Drama",
      "History"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 36,
        "name": "History"
      }
    ],
    "runtime": 181,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "The world forever changes.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 87258500,
        "name": "Syncopy",
        "logo_path": null
      },
      {
        "id": 87258501,
        "name": "Universal Pictures",
        "logo_path": null
      },
      {
        "id": 87258502,
        "name": "Atlas Entertainment",
        "logo_path": null
      }
    ],
    "director": "Christopher Nolan",
    "trailer_key": "uYPbbksJxIg",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 8725850,
        "name": "Jack Quaid",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 8725851,
        "name": "Meg Schimelpfenig",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 8725852,
        "name": "Jessica Erin Martin",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 8725853,
        "name": "Ronald Auguste",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 8725854,
        "name": "Pat Skipper",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 27205,
    "tmdb_id": 27205,
    "title": "Inception",
    "original_title": "Inception",
    "overview": "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
    "poster_path": "/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg",
    "backdrop_path": "/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    "release_date": "2010-07-15",
    "vote_average": 8.4,
    "vote_count": 39364,
    "popularity": 32.1,
    "genre_ids": [
      28,
      878,
      12
    ],
    "genre_names": [
      "Action",
      "Science Fiction",
      "Adventure"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 148,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Your mind is the scene of the crime.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 2720500,
        "name": "Legendary Pictures",
        "logo_path": null
      },
      {
        "id": 2720501,
        "name": "Syncopy",
        "logo_path": null
      },
      {
        "id": 2720502,
        "name": "Warner Bros. Pictures",
        "logo_path": null
      }
    ],
    "director": "Christopher Nolan",
    "trailer_key": "Jvurpf91omw",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 272050,
        "name": "Dileep Rao",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 272051,
        "name": "Tom Berenger",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 272052,
        "name": "Tai-Li Lee",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 272053,
        "name": "Carl Gilliard",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 272054,
        "name": "Peter Basham",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 157336,
    "tmdb_id": 157336,
    "title": "Interstellar",
    "original_title": "Interstellar",
    "overview": "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    "poster_path": "/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
    "backdrop_path": "/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    "release_date": "2014-11-05",
    "vote_average": 8.5,
    "vote_count": 40007,
    "popularity": 70.5,
    "genre_ids": [
      12,
      18,
      878
    ],
    "genre_names": [
      "Adventure",
      "Drama",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 169,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Mankind was born on Earth. It was never meant to die here.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 15733600,
        "name": "Legendary Pictures",
        "logo_path": null
      },
      {
        "id": 15733601,
        "name": "Syncopy",
        "logo_path": null
      },
      {
        "id": 15733602,
        "name": "Lynda Obst Productions",
        "logo_path": null
      }
    ],
    "director": "Christopher Nolan",
    "trailer_key": "zSWdZVtXT7E",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1573360,
        "name": "Benjamin Hardy",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 1573361,
        "name": "Collette Wolfe",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 1573362,
        "name": "David Oyelowo",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 1573363,
        "name": "Francis X. McCarthy",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 1573364,
        "name": "William Devane",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 155,
    "tmdb_id": 155,
    "title": "The Dark Knight",
    "original_title": "The Dark Knight",
    "overview": "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
    "poster_path": "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "backdrop_path": "/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
    "release_date": "2008-07-16",
    "vote_average": 8.5,
    "vote_count": 35898,
    "popularity": 45.6,
    "genre_ids": [
      28,
      80,
      53
    ],
    "genre_names": [
      "Action",
      "Crime",
      "Thriller"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 80,
        "name": "Crime"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 152,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Welcome to a world without rules.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 15500,
        "name": "Warner Bros. Pictures",
        "logo_path": null
      },
      {
        "id": 15501,
        "name": "Legendary Pictures",
        "logo_path": null
      },
      {
        "id": 15502,
        "name": "Syncopy",
        "logo_path": null
      }
    ],
    "director": "Christopher Nolan",
    "trailer_key": "EXeTwQWrcwY",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1550,
        "name": "Joshua Harto",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 1551,
        "name": "Vincent Riotta",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 1552,
        "name": "Nydia Rodriguez Terracina",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 1553,
        "name": "Matthew Leitch",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 1554,
        "name": "Michael Andrew Gorman",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 579974,
    "tmdb_id": 579974,
    "title": "RRR",
    "original_title": "RRR",
    "overview": "A fictional history of two legendary revolutionaries' journey away from home before they began fighting for their country in the 1920s.",
    "poster_path": "/u0XUBNQWlOvrh0Gd97ARGpIkL0.jpg",
    "backdrop_path": "/u0XUBNQWlOvrh0Gd97ARGpIkL0.jpg",
    "release_date": "2022-03-24",
    "vote_average": 7.7,
    "vote_count": 1603,
    "popularity": 13.7,
    "genre_ids": [
      28,
      36,
      18
    ],
    "genre_names": [
      "Action",
      "History",
      "Drama"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 36,
        "name": "History"
      },
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 187,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Rise, Roar, Revolt",
    "imdb_id": "",
    "original_language": "te",
    "production_companies": [
      {
        "id": 57997400,
        "name": "DVV Entertainment",
        "logo_path": null
      }
    ],
    "director": "S. S. Rajamouli",
    "trailer_key": "NgBoMJy386M",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 5799740,
        "name": "Mark Bennington",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 5799741,
        "name": "Rajiv Kanakala",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 5799742,
        "name": "Eduard Buhac",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 5799743,
        "name": "Chakri",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 5799744,
        "name": "Akash Boro",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 569094,
    "tmdb_id": 569094,
    "title": "Spider-Man: Across the Spider-Verse",
    "original_title": "Spider-Man: Across the Spider-Verse",
    "overview": "After reuniting with Gwen Stacy, Brooklyn’s full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse, where he encounters the Spider Society, a team of Spider-People charged with protecting the Multiverse's very existence. But when the heroes clash on how to handle a new threat, Miles finds himself pitted against the other Spiders and must set out on his own to save those he loves most.",
    "poster_path": "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    "backdrop_path": "/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    "release_date": "2023-05-31",
    "vote_average": 8.3,
    "vote_count": 8662,
    "popularity": 26.9,
    "genre_ids": [
      16,
      28,
      12,
      878
    ],
    "genre_names": [
      "Animation",
      "Action",
      "Adventure",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 140,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "It's how you wear the mask that matters.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 56909400,
        "name": "Columbia Pictures",
        "logo_path": null
      },
      {
        "id": 56909401,
        "name": "Sony Pictures Animation",
        "logo_path": null
      },
      {
        "id": 56909402,
        "name": "Lord Miller",
        "logo_path": null
      }
    ],
    "director": "Justin K. Thompson",
    "trailer_key": "cqGjhVJWtEg",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 5690940,
        "name": "Taran Killam",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 5690941,
        "name": "Kerry Gutierrez",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 5690942,
        "name": "Lorraine Velez",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 5690943,
        "name": "Amanda Troop",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 5690944,
        "name": "Jack Quaid",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 533535,
    "tmdb_id": 533535,
    "title": "Deadpool & Wolverine",
    "original_title": "Deadpool & Wolverine",
    "overview": "A listless Wade Wilson toils away in civilian life with his days as the morally flexible mercenary, Deadpool, behind him. But when his homeworld faces an existential threat, Wade must reluctantly suit-up again with an even more reluctant Wolverine.",
    "poster_path": "/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    "backdrop_path": "/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
    "release_date": "2024-07-24",
    "vote_average": 7.6,
    "vote_count": 8760,
    "popularity": 36.2,
    "genre_ids": [
      28,
      35,
      878
    ],
    "genre_names": [
      "Action",
      "Comedy",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 128,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Come together.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 53353500,
        "name": "Marvel Studios",
        "logo_path": null
      },
      {
        "id": 53353501,
        "name": "Maximum Effort",
        "logo_path": null
      },
      {
        "id": 53353502,
        "name": "21 Laps Entertainment",
        "logo_path": null
      }
    ],
    "director": "Shawn Levy",
    "trailer_key": "73_1biulkYk",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 5335350,
        "name": "Tyler Mane",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 5335351,
        "name": "Hugh Jackman",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 5335352,
        "name": "Emma Corrin",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 5335353,
        "name": "Ollie Palmer",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 5335354,
        "name": "Leslie Uggams",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 1022789,
    "tmdb_id": 1022789,
    "title": "Inside Out 2",
    "original_title": "Inside Out 2",
    "overview": "Teenager Riley's mind headquarters is undergoing a sudden demolition to make room for something entirely unexpected: new Emotions! Joy, Sadness, Anger, Fear and Disgust, who’ve long been running a successful operation by all accounts, aren’t sure how to feel when Anxiety shows up. And it looks like she’s not alone.",
    "poster_path": "/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    "backdrop_path": "/stKGOm8UyhuLPR9sZLjs5AkmncA.jpg",
    "release_date": "2024-06-11",
    "vote_average": 7.5,
    "vote_count": 6706,
    "popularity": 29.1,
    "genre_ids": [
      16,
      12,
      35,
      10751
    ],
    "genre_names": [
      "Animation",
      "Adventure",
      "Comedy",
      "Family"
    ],
    "genres": [
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 10751,
        "name": "Family"
      }
    ],
    "runtime": 97,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Make room for new emotions.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 102278900,
        "name": "Pixar",
        "logo_path": null
      }
    ],
    "director": "Kelsey Mann",
    "trailer_key": "LEjhY15eCx0",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 10227890,
        "name": "Kyle MacLachlan",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 10227891,
        "name": "Dave Goelz",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 10227892,
        "name": "John Ratzenberger",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 10227893,
        "name": "Paula Poundstone",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 10227894,
        "name": "Paula Pell",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 945961,
    "tmdb_id": 945961,
    "title": "Alien: Romulus",
    "original_title": "Alien: Romulus",
    "overview": "While scavenging the deep ends of a derelict space station, a group of young space colonizers come face to face with the most terrifying life form in the universe.",
    "poster_path": "/2uSWRTtCG336nuBiG8jOTEUKSy8.jpg",
    "backdrop_path": "/9SSEUrSqhljBMzRe4aBTh17rUaC.jpg",
    "release_date": "2024-08-13",
    "vote_average": 7.2,
    "vote_count": 4578,
    "popularity": 11.0,
    "genre_ids": [
      27,
      878
    ],
    "genre_names": [
      "Horror",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 27,
        "name": "Horror"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 119,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "In space, no one can hear you.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 94596100,
        "name": "20th Century Studios",
        "logo_path": null
      },
      {
        "id": 94596101,
        "name": "Scott Free Productions",
        "logo_path": null
      },
      {
        "id": 94596102,
        "name": "Brandywine Productions",
        "logo_path": null
      }
    ],
    "director": "Fede Álvarez",
    "trailer_key": "OzY2r2JXsDM",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 9459610,
        "name": "Viktor Orizu",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 9459611,
        "name": "Cailee Spaeny",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 9459612,
        "name": "David Jonsson",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 9459613,
        "name": "Aileen Wu",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 9459614,
        "name": "Soma Simon",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 496243,
    "tmdb_id": 496243,
    "title": "Parasite",
    "original_title": "Parasite",
    "overview": "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    "poster_path": "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    "backdrop_path": "/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    "release_date": "2019-05-30",
    "vote_average": 8.5,
    "vote_count": 20732,
    "popularity": 33.3,
    "genre_ids": [
      35,
      53,
      18
    ],
    "genre_names": [
      "Comedy",
      "Thriller",
      "Drama"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 53,
        "name": "Thriller"
      },
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 133,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Act like you own the place.",
    "imdb_id": "",
    "original_language": "ko",
    "production_companies": [
      {
        "id": 49624300,
        "name": "Barunson E&A",
        "logo_path": null
      }
    ],
    "director": "Bong Joon Ho",
    "trailer_key": "5xH0HfJHsaY",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 4962430,
        "name": "Choi Jeong-hyun",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 4962431,
        "name": "Park Myung-hoon",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 4962432,
        "name": "Park Seo-jun",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 4962433,
        "name": "Yoon Hye-ree",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 4962434,
        "name": "Jeong Il-Hwa",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 129,
    "tmdb_id": 129,
    "title": "Spirited Away",
    "original_title": "Spirited Away",
    "overview": "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
    "poster_path": "/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    "backdrop_path": "/mSDsSDwaP3E7dEfUPWy4J0djt4O.jpg",
    "release_date": "2001-07-20",
    "vote_average": 8.5,
    "vote_count": 18360,
    "popularity": 35.1,
    "genre_ids": [
      16,
      10751,
      14
    ],
    "genre_names": [
      "Animation",
      "Family",
      "Fantasy"
    ],
    "genres": [
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 10751,
        "name": "Family"
      },
      {
        "id": 14,
        "name": "Fantasy"
      }
    ],
    "runtime": 125,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Beyond the tunnel was a mysterious town.",
    "imdb_id": "",
    "original_language": "ja",
    "production_companies": [
      {
        "id": 12900,
        "name": "Studio Ghibli",
        "logo_path": null
      },
      {
        "id": 12901,
        "name": "Tokuma Shoten",
        "logo_path": null
      },
      {
        "id": 12902,
        "name": "Nippon Television Network Corporation",
        "logo_path": null
      }
    ],
    "director": "Hayao Miyazaki",
    "trailer_key": "ByXuk9QqQkk",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1290,
        "name": "Kaori Yamagata",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 1291,
        "name": "Noriko Yamaya",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 1292,
        "name": "Ken Yasuda",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 1293,
        "name": "Akiko Tomihira",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 1294,
        "name": "Bunta Sugawara",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 419430,
    "tmdb_id": 419430,
    "title": "Get Out",
    "original_title": "Get Out",
    "overview": "Chris and his girlfriend Rose go upstate to visit her parents for the weekend. At first, Chris reads the family's overly accommodating behavior as nervous attempts to deal with their daughter's interracial relationship, but as the weekend progresses, a series of increasingly disturbing discoveries lead him to a truth that he never could have imagined.",
    "poster_path": "/mE24wUCfjK8AoBBjaMjho7Rczr7.jpg",
    "backdrop_path": "/tcheoA2nPATCm2vvXw2hVQoaEFD.jpg",
    "release_date": "2017-02-24",
    "vote_average": 7.6,
    "vote_count": 18929,
    "popularity": 13.8,
    "genre_ids": [
      9648,
      53,
      27
    ],
    "genre_names": [
      "Mystery",
      "Thriller",
      "Horror"
    ],
    "genres": [
      {
        "id": 9648,
        "name": "Mystery"
      },
      {
        "id": 53,
        "name": "Thriller"
      },
      {
        "id": 27,
        "name": "Horror"
      }
    ],
    "runtime": 104,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Just because you're invited, doesn't mean you're welcome.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 41943000,
        "name": "Monkeypaw Productions",
        "logo_path": null
      },
      {
        "id": 41943001,
        "name": "Blumhouse Productions",
        "logo_path": null
      },
      {
        "id": 41943002,
        "name": "QC Entertainment",
        "logo_path": null
      }
    ],
    "director": "Jordan Peele",
    "trailer_key": "DzfpyUB60YY",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 4194300,
        "name": "Jordan Peele",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 4194301,
        "name": "Rutherford Cravens",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 4194302,
        "name": "Yasuhiko Oyama",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 4194303,
        "name": "Bradley Whitford",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 4194304,
        "name": "Ian Casselberry",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 603,
    "tmdb_id": 603,
    "title": "The Matrix",
    "original_title": "The Matrix",
    "overview": "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
    "poster_path": "/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg",
    "backdrop_path": "/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg",
    "release_date": "1999-03-31",
    "vote_average": 8.2,
    "vote_count": 28009,
    "popularity": 50.7,
    "genre_ids": [
      28,
      878
    ],
    "genre_names": [
      "Action",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 136,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Believe the unbelievable.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 60300,
        "name": "Village Roadshow Pictures",
        "logo_path": null
      },
      {
        "id": 60301,
        "name": "Groucho II Film Partnership",
        "logo_path": null
      },
      {
        "id": 60302,
        "name": "Silver Pictures",
        "logo_path": null
      }
    ],
    "director": "Lilly Wachowski",
    "trailer_key": "nUEQNVV3Gfs",
    "trailer_name": "Official 4K Trailer",
    "cast": [
      {
        "id": 6030,
        "name": "Julian Arahanga",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 6031,
        "name": "Belinda McClory",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 6032,
        "name": "David O'Connor",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 6033,
        "name": "Adryn White",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 6034,
        "name": "Natalie Tjen",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 603692,
    "tmdb_id": 603692,
    "title": "John Wick: Chapter 4",
    "original_title": "John Wick: Chapter 4",
    "overview": "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
    "poster_path": "/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    "backdrop_path": "/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
    "release_date": "2023-03-21",
    "vote_average": 7.7,
    "vote_count": 7951,
    "popularity": 23.8,
    "genre_ids": [
      28,
      53,
      80
    ],
    "genre_names": [
      "Action",
      "Thriller",
      "Crime"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 53,
        "name": "Thriller"
      },
      {
        "id": 80,
        "name": "Crime"
      }
    ],
    "runtime": 170,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "No way back, one way out.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 60369200,
        "name": "Thunder Road",
        "logo_path": null
      },
      {
        "id": 60369201,
        "name": "87Eleven",
        "logo_path": null
      },
      {
        "id": 60369202,
        "name": "Studio Babelsberg",
        "logo_path": null
      }
    ],
    "director": "Chad Stahelski",
    "trailer_key": "qEVUtrk8_B4",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 6036920,
        "name": "George Georgiou",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 6036921,
        "name": "Keanu Reeves",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 6036922,
        "name": "Milena Rendón",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 6036923,
        "name": "Lance Reddick",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 6036924,
        "name": "Andrej Kaminsky",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 545611,
    "tmdb_id": 545611,
    "title": "Everything Everywhere All at Once",
    "original_title": "Everything Everywhere All at Once",
    "overview": "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save what's important to her by connecting with the lives she could have led in other universes.",
    "poster_path": "/u68AjlvlutfEIcpmbYpKcdi09ut.jpg",
    "backdrop_path": "/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg",
    "release_date": "2022-03-24",
    "vote_average": 7.7,
    "vote_count": 7983,
    "popularity": 17.4,
    "genre_ids": [
      28,
      12,
      878
    ],
    "genre_names": [
      "Action",
      "Adventure",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 140,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "The universe is so much bigger than you realize.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 54561100,
        "name": "IAC Films",
        "logo_path": null
      },
      {
        "id": 54561101,
        "name": "AGBO",
        "logo_path": null
      },
      {
        "id": 54561102,
        "name": "Ley Line Entertainment",
        "logo_path": null
      }
    ],
    "director": "Daniel Kwan",
    "trailer_key": "wxN1T1uxQ2g",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 5456110,
        "name": "Efka Kvaraciejus",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 5456111,
        "name": "Sunita Mani",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 5456112,
        "name": "Cara Marie Chooljian",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 5456113,
        "name": "Hiroshi Yada",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 5456114,
        "name": "Biff Wiff",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 313369,
    "tmdb_id": 313369,
    "title": "La La Land",
    "original_title": "La La Land",
    "overview": "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs in dingy bars, but as success mounts they are faced with decisions that begin to fray the fragile fabric of their love affair, and the dreams they worked so hard to maintain in each other threaten to rip them apart.",
    "poster_path": "/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    "backdrop_path": "/qJeU7KM4nT2C1WpOrwPcSDGFUWE.jpg",
    "release_date": "2016-12-01",
    "vote_average": 7.9,
    "vote_count": 18141,
    "popularity": 11.8,
    "genre_ids": [
      35,
      18,
      10749
    ],
    "genre_names": [
      "Comedy",
      "Drama",
      "Romance"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 10749,
        "name": "Romance"
      }
    ],
    "runtime": 129,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Here's to the fools who dream.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 31336900,
        "name": "Summit Entertainment",
        "logo_path": null
      },
      {
        "id": 31336901,
        "name": "Gilbert Films",
        "logo_path": null
      },
      {
        "id": 31336902,
        "name": "Impostor Pictures",
        "logo_path": null
      }
    ],
    "director": "Damien Chazelle",
    "trailer_key": "0pdqf4P9MB8",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3133690,
        "name": "Thom Shelton",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 3133691,
        "name": "Tony Bellissimo",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 3133692,
        "name": "Matthew Aylward",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 3133693,
        "name": "Krystal Ellsworth",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 3133694,
        "name": "Eartha Robinson",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 546554,
    "tmdb_id": 546554,
    "title": "Knives Out",
    "original_title": "Knives Out",
    "overview": "When renowned crime novelist Harlan Thrombey is found dead at his estate just after his 85th birthday, the inquisitive and debonair Detective Benoit Blanc is mysteriously enlisted to investigate. From Harlan's dysfunctional family to his devoted staff, Blanc sifts through a web of red herrings and self-serving lies to uncover the truth behind Harlan's untimely death.",
    "poster_path": "/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
    "backdrop_path": "/4HWAQu28e2yaWrtupFPGFkdNU7V.jpg",
    "release_date": "2019-11-27",
    "vote_average": 7.8,
    "vote_count": 14040,
    "popularity": 12.6,
    "genre_ids": [
      35,
      80,
      9648
    ],
    "genre_names": [
      "Comedy",
      "Crime",
      "Mystery"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 80,
        "name": "Crime"
      },
      {
        "id": 9648,
        "name": "Mystery"
      }
    ],
    "runtime": 131,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Hell, any of them could have done it.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 54655400,
        "name": "MRC",
        "logo_path": null
      },
      {
        "id": 54655401,
        "name": "T-Street",
        "logo_path": null
      }
    ],
    "director": "Rian Johnson",
    "trailer_key": "qGqiHJTsRkQ",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 5465540,
        "name": "Ben Bunnag",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 5465541,
        "name": "Shyrley Rodriguez",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 5465542,
        "name": "Marlene Forte",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 5465543,
        "name": "Daniel Craig",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 5465544,
        "name": "Jaeden Martell",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 138843,
    "tmdb_id": 138843,
    "title": "The Conjuring",
    "original_title": "The Conjuring",
    "overview": "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse. Forced to confront a powerful entity, the Warrens find themselves caught in the most terrifying case of their lives.",
    "poster_path": "/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    "backdrop_path": "/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    "release_date": "2013-07-18",
    "vote_average": 7.5,
    "vote_count": 12728,
    "popularity": 23.1,
    "genre_ids": [
      27,
      53
    ],
    "genre_names": [
      "Horror",
      "Thriller"
    ],
    "genres": [
      {
        "id": 27,
        "name": "Horror"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 112,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Based on the true case files of the Warrens.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 13884300,
        "name": "Evergreen Media Group",
        "logo_path": null
      },
      {
        "id": 13884301,
        "name": "The Safran Company",
        "logo_path": null
      },
      {
        "id": 13884302,
        "name": "New Line Cinema",
        "logo_path": null
      }
    ],
    "director": "James Wan",
    "trailer_key": "k10ETZ41q5o",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1388430,
        "name": "Ron Livingston",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 1388431,
        "name": "Joseph Bishara",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 1388432,
        "name": "Amy Tipton",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 1388433,
        "name": "Arnell Powell",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 1388434,
        "name": "Rose Bachtel",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 493922,
    "tmdb_id": 493922,
    "title": "Hereditary",
    "original_title": "Hereditary",
    "overview": "Following the death of the Leigh family matriarch, Annie and her children uncover disturbing secrets about their heritage. Their daily lives are not only impacted, but they also become entangled in a chilling fate from which they cannot escape, driving them to the brink of madness.",
    "poster_path": "/4GFPuL14eXi66V96xBWY73Y9PfR.jpg",
    "backdrop_path": "/p9fmuz2Oj3HtEJEqbIwkFGUhVXD.jpg",
    "release_date": "2018-06-07",
    "vote_average": 7.3,
    "vote_count": 8620,
    "popularity": 10.9,
    "genre_ids": [
      27,
      9648,
      53
    ],
    "genre_names": [
      "Horror",
      "Mystery",
      "Thriller"
    ],
    "genres": [
      {
        "id": 27,
        "name": "Horror"
      },
      {
        "id": 9648,
        "name": "Mystery"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 128,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Every family tree hides a secret.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 49392200,
        "name": "PalmStar Media",
        "logo_path": null
      },
      {
        "id": 49392201,
        "name": "Pulse Films",
        "logo_path": null
      },
      {
        "id": 49392202,
        "name": "Finch Entertainment",
        "logo_path": null
      }
    ],
    "director": "Ari Aster",
    "trailer_key": "V6wWKNij_1M",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 4939220,
        "name": "Christy Summerhays",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 4939221,
        "name": "Marilyn Miller",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 4939222,
        "name": "Pat Barnett Carr",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 4939223,
        "name": "Gabriel Monroe Eckert",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 4939224,
        "name": "Toni Collette",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 8363,
    "tmdb_id": 8363,
    "title": "Superbad",
    "original_title": "Superbad",
    "overview": "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.",
    "poster_path": "/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
    "backdrop_path": "/giYuvpmpZbwkT3NtX4WdNYqGhxw.jpg",
    "release_date": "2007-08-17",
    "vote_average": 7.3,
    "vote_count": 8113,
    "popularity": 10.8,
    "genre_ids": [
      35
    ],
    "genre_names": [
      "Comedy"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      }
    ],
    "runtime": 113,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Come and get some!",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 836300,
        "name": "Columbia Pictures",
        "logo_path": null
      },
      {
        "id": 836301,
        "name": "Apatow Productions",
        "logo_path": null
      }
    ],
    "director": "Greg Mottola",
    "trailer_key": "4eaZ_48ZYog",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 83630,
        "name": "Joe Lo Truglio",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 83631,
        "name": "Lauren Miller Rogen",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 83632,
        "name": "Jonah Hill",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 83633,
        "name": "Rakefet Abergel",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 83634,
        "name": "Michael Cera",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 862,
    "tmdb_id": 862,
    "title": "Toy Story",
    "original_title": "Toy Story",
    "overview": "Led by Woody, Andy's toys live happily in his room until Andy's birthday brings Buzz Lightyear onto the scene. Afraid of losing his place in Andy's heart, Woody plots against Buzz. But when circumstances separate Buzz and Woody from their owner, the duo eventually learns to put aside their differences.",
    "poster_path": "/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    "backdrop_path": "/lxD5ak7BOoinRNehOCA85CQ8ubr.jpg",
    "release_date": "1995-11-22",
    "vote_average": 8.0,
    "vote_count": 19941,
    "popularity": 55.8,
    "genre_ids": [
      10751,
      35,
      16,
      12
    ],
    "genre_names": [
      "Family",
      "Comedy",
      "Animation",
      "Adventure"
    ],
    "genres": [
      {
        "id": 10751,
        "name": "Family"
      },
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 81,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "The adventure takes off when toys come to life!",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 86200,
        "name": "Pixar",
        "logo_path": null
      }
    ],
    "director": "John Lasseter",
    "trailer_key": "v-PjgYDrg70",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 8620,
        "name": "Tim Allen",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 8621,
        "name": "Jeff Pidgeon",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 8622,
        "name": "Sherry Lynn",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 8623,
        "name": "Sarah Freeman",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 8624,
        "name": "Debi Derryberry",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 354912,
    "tmdb_id": 354912,
    "title": "Coco",
    "original_title": "Coco",
    "overview": "Despite his family’s baffling generations-old ban on music, Miguel dreams of becoming an accomplished musician like his idol, Ernesto de la Cruz. Desperate to prove his talent, Miguel finds himself in the stunning and colorful Land of the Dead following a mysterious chain of events. Along the way, he meets charming trickster Hector, and together, they set off on an extraordinary journey to unlock the real story behind Miguel's family history.",
    "poster_path": "/6Ryitt95xrO8KXuqRGm1fUuNwqF.jpg",
    "backdrop_path": "/askg3SMvhqEl4OL52YuvdtY40Yb.jpg",
    "release_date": "2017-10-27",
    "vote_average": 8.2,
    "vote_count": 21016,
    "popularity": 22.0,
    "genre_ids": [
      10751,
      16,
      10402,
      12
    ],
    "genre_names": [
      "Family",
      "Animation",
      "Music",
      "Adventure"
    ],
    "genres": [
      {
        "id": 10751,
        "name": "Family"
      },
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 10402,
        "name": "Music"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 105,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "The celebration of a lifetime.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 35491200,
        "name": "Pixar",
        "logo_path": null
      }
    ],
    "director": "Lee Unkrich",
    "trailer_key": "Rvr68u6k5sI",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3549120,
        "name": "Alanna Ubach",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 3549121,
        "name": "Polo Rojas",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 3549122,
        "name": "Ana Ofelia Murguía",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 3549123,
        "name": "Dyana Ortelli",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 3549124,
        "name": "Jossara Jinaro",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 20453,
    "tmdb_id": 20453,
    "title": "3 Idiots",
    "original_title": "3 Idiots",
    "overview": "Rascal. Joker. Dreamer. Genius... You've never met a college student quite like \"Rancho.\" From the moment he arrives at India's most prestigious university, Rancho's outlandish schemes turn the campus upside down—along with the lives of his two newfound best friends. Together, they make life miserable for \"Virus,\" the school’s uptight and heartless dean. But when Rancho catches the eye of the dean's daughter, Virus sets his sights on flunking out the \"3 idiots\" once and for all.",
    "poster_path": "/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    "backdrop_path": "/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    "release_date": "2009-12-23",
    "vote_average": 8.0,
    "vote_count": 2712,
    "popularity": 18.8,
    "genre_ids": [
      18,
      35
    ],
    "genre_names": [
      "Drama",
      "Comedy"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 35,
        "name": "Comedy"
      }
    ],
    "runtime": 171,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Aal Izz Well!",
    "imdb_id": "",
    "original_language": "hi",
    "production_companies": [
      {
        "id": 2045300,
        "name": "Vidhu Vinod Chopra Productions",
        "logo_path": null
      },
      {
        "id": 2045301,
        "name": "Vinod Chopra Films",
        "logo_path": null
      }
    ],
    "director": "Rajkumar Hirani",
    "trailer_key": "K0eDlFX9GMc",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 204530,
        "name": "Arun Bali",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 204531,
        "name": "Ali Fazal",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 204532,
        "name": "Javed Jaffrey",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 204533,
        "name": "Supriya Shukla",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 204534,
        "name": "Akhil Mishra",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 372058,
    "tmdb_id": 372058,
    "title": "Your Name.",
    "original_title": "Your Name.",
    "overview": "High schoolers Mitsuha and Taki are complete strangers living separate lives. But one night, they suddenly switch places. Mitsuha wakes up in Taki’s body, and he in hers. This bizarre occurrence continues to happen randomly, and the two must adjust their lives around each other.",
    "poster_path": "/q719jXXEzOoYaps6babgKnONONX.jpg",
    "backdrop_path": "/dIWwZW7dJJtqC6CgWzYkNVKIUm8.jpg",
    "release_date": "2016-08-26",
    "vote_average": 8.5,
    "vote_count": 12613,
    "popularity": 27.2,
    "genre_ids": [
      16,
      10749,
      18
    ],
    "genre_names": [
      "Animation",
      "Romance",
      "Drama"
    ],
    "genres": [
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 10749,
        "name": "Romance"
      },
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 106,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Separated by distance, connected by fate.",
    "imdb_id": "",
    "original_language": "ja",
    "production_companies": [
      {
        "id": 37205800,
        "name": "CoMix Wave Films",
        "logo_path": null
      },
      {
        "id": 37205801,
        "name": "TOHO",
        "logo_path": null
      },
      {
        "id": 37205802,
        "name": "KADOKAWA",
        "logo_path": null
      }
    ],
    "director": "Makoto Shinkai",
    "trailer_key": "xU47nhruN-Q",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3720580,
        "name": "Eiji Yamamoto",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 3720581,
        "name": "Shinya Hamazoe",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 3720582,
        "name": "Kanami Satou",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 3720583,
        "name": "Dan Kanemitsu",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 3720584,
        "name": "Takayuki Nakatsukasa",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 414906,
    "tmdb_id": 414906,
    "title": "The Batman",
    "original_title": "The Batman",
    "overview": "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
    "poster_path": "/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    "backdrop_path": "/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    "release_date": "2022-03-01",
    "vote_average": 7.7,
    "vote_count": 11982,
    "popularity": 21.5,
    "genre_ids": [
      80,
      9648,
      53
    ],
    "genre_names": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "genres": [
      {
        "id": 80,
        "name": "Crime"
      },
      {
        "id": 9648,
        "name": "Mystery"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 177,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Unmask the truth.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 41490600,
        "name": "6th & Idaho Motion Picture Company",
        "logo_path": null
      },
      {
        "id": 41490601,
        "name": "Dylan Clark Productions",
        "logo_path": null
      },
      {
        "id": 41490602,
        "name": "DC Films",
        "logo_path": null
      }
    ],
    "director": "Matt Reeves",
    "trailer_key": "mqqft2x_Aa4",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 4149060,
        "name": "Richard James-Neale",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 4149061,
        "name": "Luke Roberts",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 4149062,
        "name": "Pat Battle",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 4149063,
        "name": "Ezra Elliott",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 4149064,
        "name": "Jordan Coulson",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 76341,
    "tmdb_id": 76341,
    "title": "Mad Max: Fury Road",
    "original_title": "Mad Max: Fury Road",
    "overview": "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life. Within this world exist two rebels on the run who just might be able to restore order.",
    "poster_path": "/hA2ple9q4qnwxp3hKVNhroipsir.jpg",
    "backdrop_path": "/nlCHUWjY9XWbuEUQauCBgnY8ymF.jpg",
    "release_date": "2015-05-13",
    "vote_average": 7.6,
    "vote_count": 24123,
    "popularity": 17.7,
    "genre_ids": [
      28,
      12,
      878
    ],
    "genre_names": [
      "Action",
      "Adventure",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 121,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "The future belongs to the mad.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 7634100,
        "name": "Warner Bros. Pictures",
        "logo_path": null
      },
      {
        "id": 7634101,
        "name": "Village Roadshow Pictures",
        "logo_path": null
      },
      {
        "id": 7634102,
        "name": "Kennedy Miller Mitchell",
        "logo_path": null
      }
    ],
    "director": "George Miller",
    "trailer_key": "hEJnMQG9ev8",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 763410,
        "name": "Ripley Voeten",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 763411,
        "name": "Robert Jones",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 763412,
        "name": "Stephen Dunlevy",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 763413,
        "name": "Jeremy Costello",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 763414,
        "name": "Greg Van Borssum",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 335984,
    "tmdb_id": 335984,
    "title": "Blade Runner 2049",
    "original_title": "Blade Runner 2049",
    "overview": "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
    "poster_path": "/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    "backdrop_path": "/ilRyazdMJwN05exqhwK4tMKBYZs.jpg",
    "release_date": "2017-10-04",
    "vote_average": 7.6,
    "vote_count": 15187,
    "popularity": 20.5,
    "genre_ids": [
      878,
      18
    ],
    "genre_names": [
      "Science Fiction",
      "Drama"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 164,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "The key to the future is finally unearthed.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 33598400,
        "name": "Alcon Entertainment",
        "logo_path": null
      },
      {
        "id": 33598401,
        "name": "Columbia Pictures",
        "logo_path": null
      },
      {
        "id": 33598402,
        "name": "Scott Free Productions",
        "logo_path": null
      }
    ],
    "director": "Denis Villeneuve",
    "trailer_key": "gCcx85zbxz4",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3359840,
        "name": "Barkhad Abdi",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 3359841,
        "name": "Krista Kosonen",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 3359842,
        "name": "Lennie James",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 3359843,
        "name": "Ferenc Györgyi",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 3359844,
        "name": "Robin Wright",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 278,
    "tmdb_id": 278,
    "title": "The Shawshank Redemption",
    "original_title": "The Shawshank Redemption",
    "overview": "Imprisoned in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden. During his long stretch in prison, Dufresne comes to be admired by the other inmates -- including an older prisoner named Red -- for his integrity and unquenchable sense of hope.",
    "poster_path": "/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    "backdrop_path": "/zfbjgQE1uSd9wiPTX4VzsLi0rGG.jpg",
    "release_date": "1994-09-23",
    "vote_average": 8.7,
    "vote_count": 30562,
    "popularity": 85.0,
    "genre_ids": [
      18,
      80
    ],
    "genre_names": [
      "Drama",
      "Crime"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 80,
        "name": "Crime"
      }
    ],
    "runtime": 142,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Fear can hold you prisoner. Hope can set you free.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 27800,
        "name": "Castle Rock Entertainment",
        "logo_path": null
      }
    ],
    "director": "Frank Darabont",
    "trailer_key": "PLl99DlL6b4",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 2780,
        "name": "James Whitmore",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 2781,
        "name": "Jude Ciccolella",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 2782,
        "name": "Alonzo F. Jones",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 2783,
        "name": "Dorothy Silver",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 2784,
        "name": "Paul McCrane",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 238,
    "tmdb_id": 238,
    "title": "The Godfather",
    "original_title": "The Godfather",
    "overview": "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.",
    "poster_path": "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    "backdrop_path": "/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
    "release_date": "1972-03-14",
    "vote_average": 8.7,
    "vote_count": 23036,
    "popularity": 41.2,
    "genre_ids": [
      18,
      80
    ],
    "genre_names": [
      "Drama",
      "Crime"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 80,
        "name": "Crime"
      }
    ],
    "runtime": 175,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "An offer you can't refuse.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 23800,
        "name": "Paramount Pictures",
        "logo_path": null
      },
      {
        "id": 23801,
        "name": "Alfran Productions",
        "logo_path": null
      },
      {
        "id": 23802,
        "name": "ASR Productions",
        "logo_path": null
      }
    ],
    "director": "Francis Ford Coppola",
    "trailer_key": "UaVTIH8mujA",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 2380,
        "name": "Nino Ruggeri",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 2381,
        "name": "Sterling Hayden",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 2382,
        "name": "John Martino",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 2383,
        "name": "Morgana King",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 2384,
        "name": "Richard Fass",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 807,
    "tmdb_id": 807,
    "title": "Se7en",
    "original_title": "Se7en",
    "overview": "Two homicide detectives are on a desperate hunt for a serial killer whose crimes are based on the \"seven deadly sins\" in this dark and haunting film that takes viewers from the tortured remains of one victim to the next. The seasoned Det. Somerset researches each sin in an effort to get inside the killer's mind, while his novice partner, Mills, scoffs at his efforts to unravel the case.",
    "poster_path": "/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg",
    "backdrop_path": "/i5H7zusQGsysGQ8i6P361Vnr0n2.jpg",
    "release_date": "1995-09-22",
    "vote_average": 8.4,
    "vote_count": 23161,
    "popularity": 24.0,
    "genre_ids": [
      80,
      9648,
      53
    ],
    "genre_names": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "genres": [
      {
        "id": 80,
        "name": "Crime"
      },
      {
        "id": 9648,
        "name": "Mystery"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 127,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Gluttony. Greed. Sloth. Envy. Wrath. Pride. Lust.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 80700,
        "name": "New Line Cinema",
        "logo_path": null
      },
      {
        "id": 80701,
        "name": "Juno Pix",
        "logo_path": null
      },
      {
        "id": 80702,
        "name": "Arnold Kopelson Productions",
        "logo_path": null
      }
    ],
    "director": "David Fincher",
    "trailer_key": "znmZoVkCjpI",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 8070,
        "name": "John Cassini",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 8071,
        "name": "George Christy",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 8072,
        "name": "John Santin",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 8073,
        "name": "Beverly Burke",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 8074,
        "name": "Alfonso Freeman",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 550,
    "tmdb_id": 550,
    "title": "Fight Club",
    "original_title": "Fight Club",
    "overview": "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground \"fight clubs\" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.",
    "poster_path": "/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg",
    "backdrop_path": "/hZkgoQYus5vegHoetLkCJzb17zJ.jpg",
    "release_date": "1999-10-15",
    "vote_average": 8.4,
    "vote_count": 32149,
    "popularity": 27.7,
    "genre_ids": [
      18,
      53
    ],
    "genre_names": [
      "Drama",
      "Thriller"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 139,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Mischief. Mayhem. Soap.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 55000,
        "name": "Fox 2000 Pictures",
        "logo_path": null
      },
      {
        "id": 55001,
        "name": "Regency Enterprises",
        "logo_path": null
      },
      {
        "id": 55002,
        "name": "Linson Entertainment",
        "logo_path": null
      }
    ],
    "director": "David Fincher",
    "trailer_key": "qtRKdVHc-cE",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 5500,
        "name": "Jim Jenkins",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 5501,
        "name": "Ed Kowalczyk",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 5502,
        "name": "Eion Bailey",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 5503,
        "name": "Kevin Scott Mack",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 5504,
        "name": "J.T. Pontino",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 244786,
    "tmdb_id": 244786,
    "title": "Whiplash",
    "original_title": "Whiplash",
    "overview": "Under the direction of a ruthless instructor, a talented young drummer begins to pursue perfection at any cost, even his humanity.",
    "poster_path": "/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    "backdrop_path": "/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    "release_date": "2014-10-10",
    "vote_average": 8.4,
    "vote_count": 16662,
    "popularity": 22.2,
    "genre_ids": [
      18,
      10402,
      53
    ],
    "genre_names": [
      "Drama",
      "Music",
      "Thriller"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 10402,
        "name": "Music"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 107,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "The road to greatness can take you to the edge.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 24478600,
        "name": "Bold Films",
        "logo_path": null
      },
      {
        "id": 24478601,
        "name": "Blumhouse Productions",
        "logo_path": null
      },
      {
        "id": 24478602,
        "name": "Right of Way Films",
        "logo_path": null
      }
    ],
    "director": "Damien Chazelle",
    "trailer_key": "7d_jQycdQGo",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 2447860,
        "name": "Tarik Lowe",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 2447861,
        "name": "Austin Stowell",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 2447862,
        "name": "Yancey Wells",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 2447863,
        "name": "Sam Campisi",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 2447864,
        "name": "Calvin C. Winbush",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 329865,
    "tmdb_id": 329865,
    "title": "Arrival",
    "original_title": "Arrival",
    "overview": "Taking place after alien crafts land around the world, an expert linguist is recruited by the military to determine whether they come in peace or are a threat.",
    "poster_path": "/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
    "backdrop_path": "/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
    "release_date": "2016-11-10",
    "vote_average": 7.6,
    "vote_count": 19393,
    "popularity": 13.5,
    "genre_ids": [
      18,
      878,
      9648
    ],
    "genre_names": [
      "Drama",
      "Science Fiction",
      "Mystery"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 9648,
        "name": "Mystery"
      }
    ],
    "runtime": 116,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Why are they here?",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 32986500,
        "name": "FilmNation Entertainment",
        "logo_path": null
      },
      {
        "id": 32986501,
        "name": "Lava Bear Films",
        "logo_path": null
      },
      {
        "id": 32986502,
        "name": "21 Laps Entertainment",
        "logo_path": null
      }
    ],
    "director": "Denis Villeneuve",
    "trailer_key": "tFMo3UJ4B4g",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3298650,
        "name": "Lucy Van Oldenbarneveld",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 3298651,
        "name": "Camille Ross",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 3298652,
        "name": "Abigail Pniowsky",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 3298653,
        "name": "Tony Robinow",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 3298654,
        "name": "Laurean Adrian Parau",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 447332,
    "tmdb_id": 447332,
    "title": "A Quiet Place",
    "original_title": "A Quiet Place",
    "overview": "A family is forced to live in silence while hiding from creatures that hunt by sound.",
    "poster_path": "/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    "backdrop_path": "/roYyPiQDQKmIKUEhO912693tSja.jpg",
    "release_date": "2018-04-03",
    "vote_average": 7.4,
    "vote_count": 15375,
    "popularity": 11.2,
    "genre_ids": [
      27,
      18,
      878
    ],
    "genre_names": [
      "Horror",
      "Drama",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 27,
        "name": "Horror"
      },
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 91,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "If they hear you, they hunt you.",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 44733200,
        "name": "Paramount Pictures",
        "logo_path": null
      },
      {
        "id": 44733201,
        "name": "Platinum Dunes",
        "logo_path": null
      },
      {
        "id": 44733202,
        "name": "Sunday Night Productions",
        "logo_path": null
      }
    ],
    "director": "John Krasinski",
    "trailer_key": "WR7cc5t7tv8",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 4473320,
        "name": "Cade Woodward",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 4473321,
        "name": "Millicent Simmonds",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 4473322,
        "name": "Emily Blunt",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 4473323,
        "name": "Rhoda Pell",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 4473324,
        "name": "Leon Russom",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 120467,
    "tmdb_id": 120467,
    "title": "The Grand Budapest Hotel",
    "original_title": "The Grand Budapest Hotel",
    "overview": "The Grand Budapest Hotel tells of a legendary concierge at a famous European hotel between the wars and his friendship with a young employee who becomes his trusted protégé. The story involves the theft and recovery of a priceless Renaissance painting, the battle for an enormous family fortune and the slow and then sudden upheavals that transformed Europe during the first half of the 20th century.",
    "poster_path": "/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    "backdrop_path": "/xHDynIimfsgj0ZOs0j5ma8v1vmM.jpg",
    "release_date": "2014-02-26",
    "vote_average": 8.0,
    "vote_count": 16119,
    "popularity": 10.3,
    "genre_ids": [
      35,
      18
    ],
    "genre_names": [
      "Comedy",
      "Drama"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 100,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "A murder case of Madam D. with enormous wealth and the most outrageous events surrounding her sudden death!",
    "imdb_id": "",
    "original_language": "en",
    "production_companies": [
      {
        "id": 12046700,
        "name": "Fox Searchlight Pictures",
        "logo_path": null
      },
      {
        "id": 12046701,
        "name": "Studio Babelsberg",
        "logo_path": null
      },
      {
        "id": 12046702,
        "name": "Indian Paintbrush",
        "logo_path": null
      }
    ],
    "director": "Wes Anderson",
    "trailer_key": "1Fg5iWmQjwk",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1204670,
        "name": "Georg Tryphon",
        "character": "",
        "profile_path": null,
        "order": 0
      },
      {
        "id": 1204671,
        "name": "Wolfram Nielacny",
        "character": "",
        "profile_path": null,
        "order": 1
      },
      {
        "id": 1204672,
        "name": "Tom Wilkinson",
        "character": "",
        "profile_path": null,
        "order": 2
      },
      {
        "id": 1204673,
        "name": "Carl Sprague",
        "character": "",
        "profile_path": null,
        "order": 3
      },
      {
        "id": 1204674,
        "name": "Bill Murray",
        "character": "",
        "profile_path": null,
        "order": 4
      }
    ],
    "reviews": [],
    "similar": []
  }
]

// Seed genre-matched similar relationships without circular object references
MOCK_MOVIES.forEach((movie) => {
  const sourceGenres = new Set(movie.genre_ids ?? [])
  const ranked = MOCK_MOVIES
    .filter((m) => m.id !== movie.id)
    .map((m) => ({
      movie: m,
      overlap: (m.genre_ids ?? []).filter((g) => sourceGenres.has(g)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap || b.movie.vote_average - a.movie.vote_average)
    .slice(0, 8)

  movie.similar = ranked.map(({ movie: m }) => ({
    id: m.id,
    tmdb_id: m.tmdb_id,
    title: m.title,
    overview: m.overview,
    poster_path: m.poster_path,
    backdrop_path: m.backdrop_path,
    release_date: m.release_date,
    vote_average: m.vote_average,
    vote_count: m.vote_count,
    popularity: m.popularity,
    genre_ids: m.genre_ids,
    genre_names: m.genre_names,
    original_language: m.original_language,
  }))
})

const REC_REASONS = [
  'Strong match for epic sci-fi world-building, high audience acclaim, and visionary direction.',
  'Matches your preference for intense biographical drama and Christopher Nolan storytelling.',
  'Shared genres: Action, Science Fiction · High thematic and directorial alignment.',
  'Critically acclaimed space adventure with strong emotional resonance and high Bayesian score.',
  'Iconic crime thriller with top-percentile audience rating and stylistic match.',
  'High-octane action epic · Strong international audience momentum.',
  'Groundbreaking visual storytelling · Shared franchise & genre affinity.',
  'Crowd-pleasing action comedy with high repeat-watch score.',
  'Beloved animated feature with universal acclaim and family adventure themes.',
  'Atmospheric sci-fi thriller matching your suspense and discovery profile.',
  'Academy Award winner · Sharp social thriller with dark comedy undertones.',
  'Masterpiece fantasy animation · High hidden-gem & critic score.',
]

export const MOCK_RECOMMENDATIONS: RecommendationResult[] = MOCK_MOVIES.slice(0, 12).map((movie, idx) => ({
  movie,
  score: Number((96 - idx * 1.8).toFixed(1)),
  rank: idx + 1,
  algorithm: idx % 3 === 0 ? 'hybrid' : idx % 3 === 1 ? 'content' : 'trending',
  confidence: Number((0.96 - idx * 0.02).toFixed(2)),
  reason: REC_REASONS[idx % REC_REASONS.length],
}))

export const MOCK_USER_PROFILE: UserProfile = {
  id: 'user_101',
  username: 'CineAI Explorer',
  avatar: '',
  watchedCount: 247,
  avgRating: 4.2,
  watchTime: 24720,
  modelAccuracy: 94,
  favoriteGenres: [
    { name: 'Sci-Fi', count: 82, color: '#7F77DD', percentage: 82 },
    { name: 'Thriller', count: 74, color: '#D85A30', percentage: 74 },
    { name: 'Drama', count: 68, color: '#3A86C8', percentage: 68 },
    { name: 'Action', count: 55, color: '#1D9E75', percentage: 55 },
    { name: 'Comedy', count: 31, color: '#BA7517', percentage: 31 },
  ],
  watchlist: [MOCK_MOVIES[0], MOCK_MOVIES[2], MOCK_MOVIES[5]],
}

export const MOODS: Mood[] = [
  { key: 'epic', label: 'Epic', icon: '🌌', genres: ['Science Fiction', 'Adventure', 'Action'] },
  { key: 'funny', label: 'Funny', icon: '🍿', genres: ['Comedy', 'Romance'] },
  { key: 'tense', label: 'Tense', icon: '⏳', genres: ['Thriller', 'Crime', 'Mystery'] },
  { key: 'emotional', label: 'Emotional', icon: '🎭', genres: ['Drama', 'Romance', 'History'] },
  { key: 'mystery', label: 'Mystery', icon: '🧩', genres: ['Mystery', 'Science Fiction', 'Thriller'] },
  { key: 'horror', label: 'Horror', icon: '👻', genres: ['Horror', 'Thriller'] },
]
export type MoodType = 'epic' | 'funny' | 'tense' | 'emotional' | 'mystery' | 'horror'
