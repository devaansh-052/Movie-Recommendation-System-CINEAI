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
    "poster_path": "/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg",
    "backdrop_path": "/24Ov8wnusgnzXwjV1eDm0Lzo5da.jpg",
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
    "budget": 190000000,
    "revenue": 714844358,
    "status": "Released",
    "tagline": "Long live the fighters.",
    "imdb_id": "tt15239678",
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
        "id": 1190668,
        "name": "Timothée Chalamet",
        "character": "Paul Atreides",
        "profile_path": "/dFxpwRpmzpVfP1zjluH68DeQhyj.jpg",
        "order": 0
      },
      {
        "id": 505710,
        "name": "Zendaya",
        "character": "Chani",
        "profile_path": "/3WdOloHpjtjL96uVOhFRRCcYSwq.jpg",
        "order": 1
      },
      {
        "id": 933238,
        "name": "Rebecca Ferguson",
        "character": "Jessica",
        "profile_path": "/lJloTOheuQSirSLXNA3JHsrMNfH.jpg",
        "order": 2
      },
      {
        "id": 3810,
        "name": "Javier Bardem",
        "character": "Stilgar",
        "profile_path": "/zfRID0jx8DKBluPGU9xtk9sZWUt.jpg",
        "order": 3
      },
      {
        "id": 16851,
        "name": "Josh Brolin",
        "character": "Gurney Halleck",
        "profile_path": "/7QpneI3HoZCCDVPyWx3p3t7yeo7.jpg",
        "order": 4
      },
      {
        "id": 86654,
        "name": "Austin Butler",
        "character": "Feyd-Rautha",
        "profile_path": "/atdAs4pFGjUQ4m2W8kJYly7N6cC.jpg",
        "order": 5
      },
      {
        "id": 1373737,
        "name": "Florence Pugh",
        "character": "Princess Irulan",
        "profile_path": "/qqDsryavx9rwSMhDAxW6OC7oNQg.jpg",
        "order": 6
      },
      {
        "id": 543530,
        "name": "Dave Bautista",
        "character": "Beast Rabban",
        "profile_path": "/snk6JiXOOoRjPtHU5VMoy6qbd32.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "65d7b5d191f0ea0185e69bac",
        "author": "Manuel São Bento",
        "content": "FULL SPOILER-FREE REVIEW @ https://talkingfilms.net/dune-part-two-review-the-new-generational-epitome-of-sci-fi-epics/\r\n\r\n\"Dune: Part Two surpasses even the highest expectations, establishing itself as an unquestionable technical masterpiece of blockbuster filmmaking.\r\n\r\nWith a narrative that deepens the complex web of political relationships, power, faith, love, and destiny, i…",
        "rating": 10.0,
        "created_at": "2024-02-22"
      },
      {
        "id": "65e23e2e07e281017cdf6f0b",
        "author": "r96sk",
        "content": "As anticipated, a thrilling watch!\r\n\r\nI enjoyed <em>'Dune'</em>, though remember thinking it was obviously a complete set-up to a sequel and that this would only improve upon its predecessor - and that's very much the case. <em>'Dune: Part Two'</em> is excellent! My interest did wane slightly at roughly the middle part, as was similarly the case with the first film in truth, bu…",
        "rating": 9.0,
        "created_at": "2024-03-01"
      }
    ],
    "similar": []
  },
  {
    "id": 872585,
    "tmdb_id": 872585,
    "title": "Oppenheimer",
    "original_title": "Oppenheimer",
    "overview": "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    "poster_path": "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    "backdrop_path": "/neeNHeXjMF5fXoCJRsOmkNGC7q.jpg",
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
    "budget": 100000000,
    "revenue": 952000000,
    "status": "Released",
    "tagline": "The world forever changes.",
    "imdb_id": "tt15398776",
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
        "id": 2037,
        "name": "Cillian Murphy",
        "character": "J. Robert Oppenheimer",
        "profile_path": "/llkbyWKwpfowZ6C8peBjIV9jj99.jpg",
        "order": 0
      },
      {
        "id": 5081,
        "name": "Emily Blunt",
        "character": "Kitty Oppenheimer",
        "profile_path": "/5nCSG5TL1bP1geD8aaBfaLnLLCD.jpg",
        "order": 1
      },
      {
        "id": 1892,
        "name": "Matt Damon",
        "character": "Leslie Groves",
        "profile_path": "/aCvBXTAR9B1qRjIRzMBYhhbm1fR.jpg",
        "order": 2
      },
      {
        "id": 3223,
        "name": "Robert Downey Jr.",
        "character": "Lewis Strauss",
        "profile_path": "/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg",
        "order": 3
      },
      {
        "id": 1373737,
        "name": "Florence Pugh",
        "character": "Jean Tatlock",
        "profile_path": "/qqDsryavx9rwSMhDAxW6OC7oNQg.jpg",
        "order": 4
      },
      {
        "id": 2299,
        "name": "Josh Hartnett",
        "character": "Ernest Lawrence",
        "profile_path": "/5eMo8D7h1XrSu6ZN4UXhPcS6YNG.jpg",
        "order": 5
      },
      {
        "id": 1893,
        "name": "Casey Affleck",
        "character": "Boris Pash",
        "profile_path": "/304ilSygaCRWykoBWAL67TOw8g9.jpg",
        "order": 6
      },
      {
        "id": 17838,
        "name": "Rami Malek",
        "character": "David Hill",
        "profile_path": "/8ykTeTRSYd2MKF5uLBvD93X5KMJ.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "64b9ba153009aa00ad6237a4",
        "author": "Manuel São Bento",
        "content": "FULL SPOILER-FREE REVIEW @ https://www.firstshowing.net/2023/review-nolans-oppenheimer-is-a-harrowing-tale-of-one-mans-life/\r\n\r\n\"Oppenheimer is a true masterclass in how to build extreme tension and suspense through fast, detailed dialogue, an insanely powerful sound production, and an equally explosive score from Ludwig Göransson. Words cannot fully describe Hoyte van Hoytema'…",
        "rating": 8.0,
        "created_at": "2023-07-20"
      },
      {
        "id": "64bd81b4c390c500e59c3158",
        "author": "fireheart92",
        "content": "**OPPENHEIMER IS \"NOT FOR EVERYONE\" AS STATED BY CHRISTROPHER NOLAN BEFORE THE RELEASE OF THE FILM HIMSELF. ** But those who have ample knowledge of physics and chemistry, this film is a masterpiece. The film takes the viewer into the mind of the \"Father of the atomic bomb\" how he thinks, how he feels with much accuracy. Nolan beautifully explains his life both on a private and…",
        "rating": 10.0,
        "created_at": "2023-07-23"
      }
    ],
    "similar": []
  },
  {
    "id": 27205,
    "tmdb_id": 27205,
    "title": "Inception",
    "original_title": "Inception",
    "overview": "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
    "poster_path": "/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg",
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
    "budget": 160000000,
    "revenue": 839030630,
    "status": "Released",
    "tagline": "Your mind is the scene of the crime.",
    "imdb_id": "tt1375666",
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
        "id": 6193,
        "name": "Leonardo DiCaprio",
        "character": "Dom Cobb",
        "profile_path": "/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg",
        "order": 0
      },
      {
        "id": 24045,
        "name": "Joseph Gordon-Levitt",
        "character": "Arthur",
        "profile_path": "/dhv9f3AaozOjpvjAwVzOWlmmT2V.jpg",
        "order": 1
      },
      {
        "id": 3899,
        "name": "Ken Watanabe",
        "character": "Saito",
        "profile_path": "/AqK1DSCibb8VuMO6t5qH1LVMIYG.jpg",
        "order": 2
      },
      {
        "id": 2524,
        "name": "Tom Hardy",
        "character": "Eames",
        "profile_path": "/d81K0RH8UX7tZj49tZaQhZ9ewH.jpg",
        "order": 3
      },
      {
        "id": 27578,
        "name": "Elliot Page",
        "character": "Ariadne",
        "profile_path": "/nXO8DE4biVXY4UDYP0NdIY1zvXS.jpg",
        "order": 4
      },
      {
        "id": 95697,
        "name": "Dileep Rao",
        "character": "Yusuf",
        "profile_path": "/jRNn8SZqFXuI5wOOlHwYsWh0hXs.jpg",
        "order": 5
      },
      {
        "id": 2037,
        "name": "Cillian Murphy",
        "character": "Robert Fischer, Jr.",
        "profile_path": "/llkbyWKwpfowZ6C8peBjIV9jj99.jpg",
        "order": 6
      },
      {
        "id": 13022,
        "name": "Tom Berenger",
        "character": "Peter Browning",
        "profile_path": "/8PSsSsFI1EpEvxifq8rPe3412iv.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "589c420fc3a3684cde007279",
        "author": "ohlalipop",
        "content": "When I first saw the trailer for this film, I knew that this would attract a lot of attention. Of course having Leonardo in the lead role helped a lot. \r\n\r\n\r\nFrom the trailer, I already know some things. Dreams. All about dreams. But what about dreams? Who are the other people? At first, I didn't really understand what was going on. It was all very confusing to me. But as the m…",
        "rating": null,
        "created_at": "2017-02-09"
      },
      {
        "id": "5c842825925141277a1f5db9",
        "author": "tmdb44006625",
        "content": "Whether you watch Inception as a heist movie, a redemption story, or a sci-fi action picture, Christopher Nolan's tour de force of dreams will absolutely work its magic over you. The fact that the film works on so many levels (literally) is an attest not only to the visual queues that make it easy for the audience to follow but to how much in control of all the intricacies its …",
        "rating": 8.0,
        "created_at": "2019-03-09"
      }
    ],
    "similar": []
  },
  {
    "id": 157336,
    "tmdb_id": 157336,
    "title": "Interstellar",
    "original_title": "Interstellar",
    "overview": "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    "poster_path": "/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
    "backdrop_path": "/8sNiAPPYU14PUepFNeSNGUTiHW.jpg",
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
    "budget": 165000000,
    "revenue": 746606706,
    "status": "Released",
    "tagline": "Mankind was born on Earth. It was never meant to die here.",
    "imdb_id": "tt0816692",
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
        "id": 10297,
        "name": "Matthew McConaughey",
        "character": "Cooper",
        "profile_path": "/lCySuYjhXix3FzQdS4oceDDrXKI.jpg",
        "order": 0
      },
      {
        "id": 1813,
        "name": "Anne Hathaway",
        "character": "Brand",
        "profile_path": "/s6tflSD20MGz04ZR2R1lZvhmC4Y.jpg",
        "order": 1
      },
      {
        "id": 3895,
        "name": "Michael Caine",
        "character": "Professor Brand",
        "profile_path": "/bVZRMlpjTAO2pJK6v90buFgVbSW.jpg",
        "order": 2
      },
      {
        "id": 83002,
        "name": "Jessica Chastain",
        "character": "Murph",
        "profile_path": "/lodMzLKSdrPcBry6TdoDsMN3Vge.jpg",
        "order": 3
      },
      {
        "id": 1893,
        "name": "Casey Affleck",
        "character": "Tom",
        "profile_path": "/304ilSygaCRWykoBWAL67TOw8g9.jpg",
        "order": 4
      },
      {
        "id": 8210,
        "name": "Wes Bentley",
        "character": "Doyle",
        "profile_path": "/voD93lzFZrr9xfAggwFcPRBi84i.jpg",
        "order": 5
      },
      {
        "id": 17052,
        "name": "Topher Grace",
        "character": "Getty",
        "profile_path": "/89sF57Br5lq8nrepS7HLzJ41QD1.jpg",
        "order": 6
      },
      {
        "id": 851784,
        "name": "Mackenzie Foy",
        "character": "Murph (10 Yrs.)",
        "profile_path": "/gW9BdiA9eooBWa5bzHWkV7rbTa8.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5463856c0e0a267815002598",
        "author": "Reno",
        "content": "Well, one off from two of this year's most expected movies alongside 'The Battle of Five Armies'. Like all the Chris Nolan fans, I was equally excited to see the movie on the opening day opening show. But I slightly disappointed that it was not a digital 3D film. I agree, this science-fiction was more dramatized than usual space travel stories does with an adventure-thriller. A…",
        "rating": 9.0,
        "created_at": "2014-11-12"
      },
      {
        "id": "55f43b7dc3a3686d03003292",
        "author": "decovision",
        "content": "People seem to think that if you enjoy a Christopher Nolan movie, you are a fanboy and the film couldn't really be that good. That is not true. He has never made a bad movie, Insomnia is probably his worst and it is still an excellent movie. \r\nInterstellar is up there in his top 3, with The Dark Knight being number 1 and Inception in number 2. I don't think he will ever make a …",
        "rating": 9.5,
        "created_at": "2015-09-12"
      }
    ],
    "similar": []
  },
  {
    "id": 155,
    "tmdb_id": 155,
    "title": "The Dark Knight",
    "original_title": "The Dark Knight",
    "overview": "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
    "poster_path": "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "backdrop_path": "/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg",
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
    "budget": 185000000,
    "revenue": 1008480529,
    "status": "Released",
    "tagline": "Welcome to a world without rules.",
    "imdb_id": "tt0468569",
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
        "id": 3894,
        "name": "Christian Bale",
        "character": "Bruce Wayne",
        "profile_path": "/7Pxez9J8fuPd2Mn9kex13YALrCQ.jpg",
        "order": 0
      },
      {
        "id": 1810,
        "name": "Heath Ledger",
        "character": "Joker",
        "profile_path": "/p2z2bURSg7nuMsN9P2s61e2RvNz.jpg",
        "order": 1
      },
      {
        "id": 6383,
        "name": "Aaron Eckhart",
        "character": "Harvey Dent",
        "profile_path": "/5EFQvRHlpP1Iaw2e6vjOaBny6DV.jpg",
        "order": 2
      },
      {
        "id": 3895,
        "name": "Michael Caine",
        "character": "Alfred",
        "profile_path": "/bVZRMlpjTAO2pJK6v90buFgVbSW.jpg",
        "order": 3
      },
      {
        "id": 1579,
        "name": "Maggie Gyllenhaal",
        "character": "Rachel",
        "profile_path": "/vsfkWdYWmA9CpzMHTJzrFxlDnEZ.jpg",
        "order": 4
      },
      {
        "id": 64,
        "name": "Gary Oldman",
        "character": "Gordon",
        "profile_path": "/yhaSM5habNNI1Tf4ALRwRk3VvSZ.jpg",
        "order": 5
      },
      {
        "id": 192,
        "name": "Morgan Freeman",
        "character": "Lucius Fox",
        "profile_path": "/jPsLqiYGSofU4s6BjrxnefMfabb.jpg",
        "order": 6
      },
      {
        "id": 53651,
        "name": "Monique Gabriela Curnen",
        "character": "Ramirez",
        "profile_path": "/lJgLQs7cfM49m8VzVviwxIByz76.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "557693fac3a368569a003fab",
        "author": "tricksy",
        "content": "Excellent movie. Best of the trilogy. Lovely music. Nolan is a genius. So is Heath Ledger.",
        "rating": null,
        "created_at": "2015-06-09"
      },
      {
        "id": "574639f9c3a36806b00002c1",
        "author": "talisencrw",
        "content": "This has no competition. It is the very finest comic-book character movie ever made. Knowing the Burton, Donner and Nolan filmic adaptations of Batman and Superman exist helps me to sleep at night. They are Exhibit A of 'How to Make a Comic-Book Movie'. Nothing else has ever come even remotely close. These seven films (I include 'Superman II' because it was mostly Donner's work…",
        "rating": 10.0,
        "created_at": "2016-05-25"
      }
    ],
    "similar": []
  },
  {
    "id": 579974,
    "tmdb_id": 579974,
    "title": "RRR",
    "original_title": "RRR",
    "overview": "A fictional history of two legendary revolutionaries' journey away from home before they began fighting for their country in the 1920s.",
    "poster_path": "/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg",
    "backdrop_path": "/i0Y0wP8H6SRgjr6QmuwbtQbS24D.jpg",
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
    "budget": 69000000,
    "revenue": 166602994,
    "status": "Released",
    "tagline": "Rise, Roar, Revolt",
    "imdb_id": "tt8178634",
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
        "id": 148037,
        "name": "N.T. Rama Rao Jr.",
        "character": "Komaram Bheem",
        "profile_path": "/5ycQgZ3SPUa12bq0yn1jpToBq9X.jpg",
        "order": 0
      },
      {
        "id": 147023,
        "name": "Ram Charan",
        "character": "Alluri Sitarama Raju",
        "profile_path": "/twGqYUCR0Yh33j3TcgRTZRBRhTd.jpg",
        "order": 1
      },
      {
        "id": 2462673,
        "name": "Olivia Morris",
        "character": "Jennifer 'Jenny' Buxton",
        "profile_path": "/iAzUTXzFWwEkRx6Ygudqnx4DmtW.jpg",
        "order": 2
      },
      {
        "id": 56614,
        "name": "Ray Stevenson",
        "character": "Scott Buxton",
        "profile_path": "/msafbswGI6uisRuNvQ8a1wMF5Ca.jpg",
        "order": 3
      },
      {
        "id": 739,
        "name": "Alison Doody",
        "character": "Cassandra Buxton",
        "profile_path": "/q5CpMFAjLP40JHgwS6qWku6arSC.jpg",
        "order": 4
      },
      {
        "id": 42803,
        "name": "Ajay Devgn",
        "character": "Alluri Venkatarama Raju",
        "profile_path": "/vnHQQFzTjJ0sv14DGMIoKa3qTxN.jpg",
        "order": 5
      },
      {
        "id": 1108120,
        "name": "Alia Bhatt",
        "character": "Sita",
        "profile_path": "/ifxfTcn81AD0z0Zaq0MqBG1f4QQ.jpg",
        "order": 6
      },
      {
        "id": 585397,
        "name": "Samuthirakani",
        "character": "Alluri Venkateshwarulu",
        "profile_path": "/z8mU71yAUfVLgKWHorsTIsyQwnt.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "62dec9b1955c65004c937529",
        "author": "Horseface",
        "content": "Taught me that Indian movies apparently should just be ignored, as ratings apparently tell you absolutely nothing about the quality of a film.\r\n\r\nThis is perhaps the worst acting I've ever seen - Plan 9 from Outer Space included - with post-production dubbed voices to boot! Add to that the most cringey, cartoonish pathetic storyline, and you're seriously wondering if this is al…",
        "rating": 1.0,
        "created_at": "2022-07-25"
      },
      {
        "id": "6310cd180d29440079597c01",
        "author": "kamaravichow",
        "content": "The Cinemark near me has started to show Indian movies. Not feeling like sitting home tonight, I decided to catch this one, and luck was with me.\r\n\r\nMy image of Indian movies, I confess, was that they were mostly musicals centering around a love story involving a very beautiful young woman and a very handsome young man, with lots of elaborate, high-energy dance numbers to keep …",
        "rating": 10.0,
        "created_at": "2022-09-01"
      }
    ],
    "similar": []
  },
  {
    "id": 569094,
    "tmdb_id": 569094,
    "title": "Spider-Man: Across the Spider-Verse",
    "original_title": "Spider-Man: Across the Spider-Verse",
    "overview": "After reuniting with Gwen Stacy, Brooklyn’s full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse, where he encounters the Spider Society, a team of Spider-People charged with protecting the Multiverse's very existence. But when the heroes clash on how to handle a new threat, Miles finds himself pitted against the other Spiders and must set out on his own to save those he loves most.",
    "poster_path": "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    "backdrop_path": "/kVd3a9YeLGkoeR50jGEXM6EqseS.jpg",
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
    "budget": 100000000,
    "revenue": 690897910,
    "status": "Released",
    "tagline": "It's how you wear the mask that matters.",
    "imdb_id": "tt9362722",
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
    "director": "Kemp Powers",
    "trailer_key": "cqGjhVJWtEg",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 587506,
        "name": "Shameik Moore",
        "character": "Miles Morales (voice)",
        "profile_path": "/ovUKfVOwJ7CadEHaG3NDsfA5xRq.jpg",
        "order": 0
      },
      {
        "id": 130640,
        "name": "Hailee Steinfeld",
        "character": "Gwen Stacy (voice)",
        "profile_path": "/qDInsG0cxWNxS1X4t59TBZ5S6x5.jpg",
        "order": 1
      },
      {
        "id": 25072,
        "name": "Oscar Isaac",
        "character": "Miguel O'Hara (voice)",
        "profile_path": "/dW5U5yrIIPmMjRThR9KT2xH6nTz.jpg",
        "order": 2
      },
      {
        "id": 226366,
        "name": "Brian Tyree Henry",
        "character": "Jeff Morales (voice)",
        "profile_path": "/2MsJh0bpyzwvOUnXOltHp3j85Pb.jpg",
        "order": 3
      },
      {
        "id": 141610,
        "name": "Luna Lauren Vélez",
        "character": "Rio Morales (voice)",
        "profile_path": "/sMCBQuPULvbTg7NN5qKGtbqIori.jpg",
        "order": 4
      },
      {
        "id": 543505,
        "name": "Jake Johnson",
        "character": "Peter B. Parker (voice)",
        "profile_path": "/3UNfW2qZgRkW81neNVfQvaRC92K.jpg",
        "order": 5
      },
      {
        "id": 17881,
        "name": "Jason Schwartzman",
        "character": "Spot (voice)",
        "profile_path": "/gCjMdmW1DiPAClHVl4zHEIffIsE.jpg",
        "order": 6
      },
      {
        "id": 1455336,
        "name": "Issa Rae",
        "character": "Jessica Drew (voice)",
        "profile_path": "/uFjimuDgBv8kckApr19t8DykxPH.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "647760aad3719700f9cad266",
        "author": "garethmb",
        "content": "Life as a teenager is never easy and when you are gifted with the superhuman abilities of a spider and lead a double life as a student and crime fighter; life gets even harder.\r\n\r\nMiles Morales (Shameik Moore) is finding it even harder to hide his secret from his family who has grown concerned that his erratic behavior is more than the usual teenage angst.\r\n\r\nIn another earth, …",
        "rating": null,
        "created_at": "2023-05-31"
      },
      {
        "id": "647d1518e323f300c42a9fc3",
        "author": "CinemaSerf",
        "content": "Sad night tonight. After 80-odd years, this was the last film to show in my local cinema before it closed down. Doubly sad because it’s also not actually very good. The conceptualisation behind the hybrid styles of animation is spectacular and executed in an highly polished fashion - as you’d expect. The story is all over the pace though, and the proliferation of Spidey’s seeme…",
        "rating": 6.0,
        "created_at": "2023-06-04"
      }
    ],
    "similar": []
  },
  {
    "id": 533535,
    "tmdb_id": 533535,
    "title": "Deadpool & Wolverine",
    "original_title": "Deadpool & Wolverine",
    "overview": "A listless Wade Wilson toils away in civilian life with his days as the morally flexible mercenary, Deadpool, behind him. But when his homeworld faces an existential threat, Wade must reluctantly suit-up again with an even more reluctant Wolverine.",
    "poster_path": "/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    "backdrop_path": "/by8z9Fe8y7p4jo2YlW2SZDnptyT.jpg",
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
    "budget": 556800000,
    "revenue": 1338073645,
    "status": "Released",
    "tagline": "Come together.",
    "imdb_id": "tt6263850",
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
        "id": 10859,
        "name": "Ryan Reynolds",
        "character": "Wade Wilson / Deadpool / Nicepool",
        "profile_path": "/trzgptffGvAlAT6MEu01fz47cLW.jpg",
        "order": 0
      },
      {
        "id": 6968,
        "name": "Hugh Jackman",
        "character": "Logan / Wolverine",
        "profile_path": "/4Xujtewxqt6aU0Y81tsS9gkjizk.jpg",
        "order": 1
      },
      {
        "id": 2324569,
        "name": "Emma Corrin",
        "character": "Cassandra Nova",
        "profile_path": "/koUh8fZvl8g4Q3zm7OiHSpvzq6f.jpg",
        "order": 2
      },
      {
        "id": 15576,
        "name": "Matthew Macfadyen",
        "character": "Mr. Paradox",
        "profile_path": "/sFaIfkykJdftwrc3BdEfpdg2mYW.jpg",
        "order": 3
      },
      {
        "id": 1464650,
        "name": "Dafne Keen",
        "character": "Laura / X-23",
        "profile_path": "/34BhddK5z2YHjfppOleezVrQ7Jt.jpg",
        "order": 4
      },
      {
        "id": 15277,
        "name": "Jon Favreau",
        "character": "Happy Hogan",
        "profile_path": "/8MtRRnEHaBSw8Ztdl8saXiw1egP.jpg",
        "order": 5
      },
      {
        "id": 54882,
        "name": "Morena Baccarin",
        "character": "Vanessa",
        "profile_path": "/4gyHyg6FJ1oFczOm5pmMkdEEo2J.jpg",
        "order": 6
      },
      {
        "id": 1091324,
        "name": "Rob Delaney",
        "character": "Peter",
        "profile_path": "/xirfT1znRkkughLiPemKu3NhkKQ.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "66a2c3023f13b7231f1b94eb",
        "author": "shammahrashad",
        "content": "Theres not much of a plot and the villains weren't that great. It was a good laugh though and amazing cameos and fight scenes.",
        "rating": 6.0,
        "created_at": "2024-07-25"
      },
      {
        "id": "66a2d90909905455146125df",
        "author": "r96sk",
        "content": "Its story may not be the strongest, but the comedy makes <em>'Deadpool & Wolverine'</em> an excellent watch!\r\n\r\nThere are some top notch gags in there, particularly to do with the recent offscreen changes for Wade Wilson's alter ego. As you'd expect with Ryan Reynolds in this role, the jokes are plentiful and there is barely any time to react to one before another appears. That…",
        "rating": 9.0,
        "created_at": "2024-07-25"
      }
    ],
    "similar": []
  },
  {
    "id": 1022789,
    "tmdb_id": 1022789,
    "title": "Inside Out 2",
    "original_title": "Inside Out 2",
    "overview": "Teenager Riley's mind headquarters is undergoing a sudden demolition to make room for something entirely unexpected: new Emotions! Joy, Sadness, Anger, Fear and Disgust, who’ve long been running a successful operation by all accounts, aren’t sure how to feel when Anxiety shows up. And it looks like she’s not alone.",
    "poster_path": "/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    "backdrop_path": "/xg27NrXi7VXCGUr7MG75UqLl6Vg.jpg",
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
    "budget": 200000000,
    "revenue": 1698863816,
    "status": "Released",
    "tagline": "Make room for new emotions.",
    "imdb_id": "tt22022452",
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
        "id": 56322,
        "name": "Amy Poehler",
        "character": "Joy (voice)",
        "profile_path": "/rwmvRonpluV6dCPiQissYrchvSD.jpg",
        "order": 0
      },
      {
        "id": 1903874,
        "name": "Maya Hawke",
        "character": "Anxiety (voice)",
        "profile_path": "/7oihORN6wlSC9qKULcpVq7Kqv1l.jpg",
        "order": 1
      },
      {
        "id": 3020876,
        "name": "Kensington Tallman",
        "character": "Riley (voice)",
        "profile_path": "/aS3xM79dmg6bxw9uNqTxRdoze5H.jpg",
        "order": 2
      },
      {
        "id": 51998,
        "name": "Liza Lapira",
        "character": "Disgust (voice)",
        "profile_path": "/o3jvQAGWtxi5rEycslhC6CY8BWX.jpg",
        "order": 3
      },
      {
        "id": 25147,
        "name": "Tony Hale",
        "character": "Fear (voice)",
        "profile_path": "/3dEyZgTye0Ec17VGKp0mJ3aU6ty.jpg",
        "order": 4
      },
      {
        "id": 59258,
        "name": "Lewis Black",
        "character": "Anger (voice)",
        "profile_path": "/f6660RU8eG10Rrk0Fnfih90b0ME.jpg",
        "order": 5
      },
      {
        "id": 169200,
        "name": "Phyllis Smith",
        "character": "Sadness (voice)",
        "profile_path": "/h9w9pQbiderRWAC2mi7spjzuIGz.jpg",
        "order": 6
      },
      {
        "id": 2195140,
        "name": "Ayo Edebiri",
        "character": "Envy (voice)",
        "profile_path": "/wrqYWaAmVPM2yueEEQUtMo6kCp2.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "666193da58a1f88965b77e41",
        "author": "Hotplix",
        "content": "\"Inside Out 2\" is a heartwarming and imaginative sequel that successfully builds on the emotional depth of its predecessor. Directed by Kelsey Mann, the film revisits Riley as she navigates the complexities of teenage life, with her emotions—Joy, Sadness, Anger, Fear, and Disgust—returning to guide her. The movie introduces new emotions, adding fresh dynamics and challenges. Th…",
        "rating": 8.0,
        "created_at": "2024-06-06"
      },
      {
        "id": "6669f31a282af652f2d05392",
        "author": "garethmb",
        "content": "The wizards at Pixar have crafted a new gem with “Inside Out 2” which is a rare achievement in that it is a sequel that outdoes the original film.\r\n\r\nThe movie opens with Riley (Kensington Tallman), just after her 13th Birthday as Joy (Amy Poehler) recaps her accomplishments and sets the stage for her big Hockey Game with her friends Grace (Grace Lu) and Bree (Sumayyah Nuriddin…",
        "rating": null,
        "created_at": "2024-06-12"
      }
    ],
    "similar": []
  },
  {
    "id": 945961,
    "tmdb_id": 945961,
    "title": "Alien: Romulus",
    "original_title": "Alien: Romulus",
    "overview": "While scavenging the deep ends of a derelict space station, a group of young space colonizers come face to face with the most terrifying life form in the universe.",
    "poster_path": "/2uSWRTtCG336nuBiG8jOTEUKSy8.jpg",
    "backdrop_path": "/iYqSQaWDttQIQzsxg9xHyg0bttG.jpg",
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
    "budget": 80000000,
    "revenue": 350865342,
    "status": "Released",
    "tagline": "In space, no one can hear you.",
    "imdb_id": "tt18412256",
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
        "id": 1683343,
        "name": "Cailee Spaeny",
        "character": "Rain",
        "profile_path": "/iHC2aQL4aRNVvgAbxnpbVtBPQBp.jpg",
        "order": 0
      },
      {
        "id": 2761308,
        "name": "David Jonsson",
        "character": "Andy",
        "profile_path": "/2ZZNGZw57KKMrVIr27g7W16G0jV.jpg",
        "order": 1
      },
      {
        "id": 2164506,
        "name": "Archie Renaux",
        "character": "Tyler",
        "profile_path": "/uTd18t2VJovN2jSJyhuG8Yy3PV6.jpg",
        "order": 2
      },
      {
        "id": 1428070,
        "name": "Isabela Merced",
        "character": "Kay",
        "profile_path": "/7O5GWIH8IHwU4kGZIhC3JkGDiZr.jpg",
        "order": 3
      },
      {
        "id": 2304140,
        "name": "Spike Fearn",
        "character": "Bjorn",
        "profile_path": "/o1WcXkDdlN5wdL5WIuGXNpNouZ9.jpg",
        "order": 4
      },
      {
        "id": 3948018,
        "name": "Aileen Wu",
        "character": "Navarro",
        "profile_path": "/yRMY9MWcPp0PDTDj6iOWvIqBe7f.jpg",
        "order": 5
      },
      {
        "id": 1737976,
        "name": "Rosie Ede",
        "character": "WY Officer",
        "profile_path": "/h6HTwvixLAq9HMGVyoAlWwahuA0.jpg",
        "order": 6
      },
      {
        "id": 4848544,
        "name": "Soma Simon",
        "character": "10-Year-Old Punk #1",
        "profile_path": null,
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "66bf997750532dab3d489b6e",
        "author": "r96sk",
        "content": "<em>'Alien: Romulus'</em> is actually very good.\r\n\r\nOf the more modern day releases from this franchise, this is the one I've enjoyed the most. When I was immediately coming out of the cinema I was just plainly thinking of it as being solidly good, however the more I think about it the more I had fun with this seventh installment.\r\n\r\nThe plot, or at least the set-up to it, is q…",
        "rating": 8.0,
        "created_at": "2024-08-16"
      },
      {
        "id": "66c4580a26f0991085d11a34",
        "author": "CinemaSerf",
        "content": "I gather director Fede Alvarez made a conscious - and probably expensive - decision to keep the use of CGI to a minimum here and it really does work. \"Rain\" (Cailee Spaeny) and her \"brother\" are looking to get off-planet but she can't get travel papers from the all-powerful mining company. Desperate, she and \"Andy\" (David Jonsson) are offered a chance by wide boys \"Tyler\" (Arch…",
        "rating": 7.0,
        "created_at": "2024-08-20"
      }
    ],
    "similar": []
  },
  {
    "id": 496243,
    "tmdb_id": 496243,
    "title": "Parasite",
    "original_title": "Parasite",
    "overview": "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    "poster_path": "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    "backdrop_path": "/hiKmpZMGZsrkA3cdce8a7Dpos1j.jpg",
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
    "budget": 11363000,
    "revenue": 257591776,
    "status": "Released",
    "tagline": "Act like you own the place.",
    "imdb_id": "tt6751668",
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
        "id": 20738,
        "name": "Song Kang-ho",
        "character": "Kim Ki-taek",
        "profile_path": "/kBM9UTPYXUA2RNk210DXhztLFns.jpg",
        "order": 0
      },
      {
        "id": 115290,
        "name": "Lee Sun-kyun",
        "character": "Park Dong-ik",
        "profile_path": "/nHFBbSFohzOUOvMxPVwe3Es2nJw.jpg",
        "order": 1
      },
      {
        "id": 556435,
        "name": "Cho Yeo-jeong",
        "character": "Yeon-kyo",
        "profile_path": "/5MgWM8pkUiYkj9MEaEpO0Ir1FD9.jpg",
        "order": 2
      },
      {
        "id": 1255881,
        "name": "Choi Woo-shik",
        "character": "Ki-woo",
        "profile_path": "/9mZ9DNopxpCLUjXd0rLd42TLamw.jpg",
        "order": 3
      },
      {
        "id": 1442583,
        "name": "Park So-dam",
        "character": "Ki-jung",
        "profile_path": "/fGVOikpvivopeATDy6ZzLdKYXDu.jpg",
        "order": 4
      },
      {
        "id": 1572354,
        "name": "Lee Jung-eun",
        "character": "Moon-gwang",
        "profile_path": "/4r3K47UpSmzZ5t9cyTRRqRl9rdz.jpg",
        "order": 5
      },
      {
        "id": 2158882,
        "name": "Jang Hye-jin",
        "character": "Chung-sook",
        "profile_path": "/pZiQXSWwo9F4gncHfa1yw0CQjxk.jpg",
        "order": 6
      },
      {
        "id": 1694435,
        "name": "Park Myung-hoon",
        "character": "Geun-se",
        "profile_path": "/5SucrxkigHss7UuJKrkfAZX5MXz.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5d060140c3a36832f220dedd",
        "author": "SWITCH.",
        "content": "What makes ‘Parasite’ so satisfying is that it commits neither error. It’s an engrossing, stylish and near perfect movie, and its underlying themes go beyond merely pointing out class exploitation to challenge the logic of capital. Though he is often juggling a mosaic of characters, themes and social issues, Bong never eschews his anarchic impulses and dark humour. It’s a movie…",
        "rating": 10.0,
        "created_at": "2019-06-16"
      },
      {
        "id": "5daaf2d59661fc001241a1d8",
        "author": "Sheldon Nylander",
        "content": "The working class and down on their luck Kim family struggle to make ends meet. When a friend of the son, Ki-Woo’s, who is an English tutor for the daughter in the wealthy Park family, has to leave his position, he recommends Ki-Woo for the job. Now having an \"in\" with the wealthy family, the Kims begin plotting the downfall of the current household servants and inserting thems…",
        "rating": 10.0,
        "created_at": "2019-10-19"
      }
    ],
    "similar": []
  },
  {
    "id": 129,
    "tmdb_id": 129,
    "title": "Spirited Away",
    "original_title": "Spirited Away",
    "overview": "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
    "poster_path": "/jUo8cNmU400WtZiJss45HNXlQ2e.jpg",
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
    "budget": 19000000,
    "revenue": 274925095,
    "status": "Released",
    "tagline": "Prepare to be spirited away.",
    "imdb_id": "tt0245429",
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
        "id": 19587,
        "name": "Rumi Hiiragi",
        "character": "Chihiro (voice)",
        "profile_path": "/nTKM4GgfkrZvAOFL55uhEuckt7M.jpg",
        "order": 0
      },
      {
        "id": 19588,
        "name": "Miyu Irino",
        "character": "Haku (voice)",
        "profile_path": "/8qEEhHUObNvGQr4e6eqLu5z4qTz.jpg",
        "order": 1
      },
      {
        "id": 19589,
        "name": "Mari Natsuki",
        "character": "Yubaba / Zeniba (voice)",
        "profile_path": "/MIFzUc77Sx57FQOZsoiGWEbpH2.jpg",
        "order": 2
      },
      {
        "id": 19590,
        "name": "Takashi Naito",
        "character": "Father (voice)",
        "profile_path": "/xwsm0ygjG79jLIogutwo6r64igy.jpg",
        "order": 3
      },
      {
        "id": 19591,
        "name": "Yasuko Sawaguchi",
        "character": "Mother (voice)",
        "profile_path": "/rWspusb13VeJowmctnniXYYTcqq.jpg",
        "order": 4
      },
      {
        "id": 19592,
        "name": "Tatsuya Gashuin",
        "character": "Aogaeru (voice)",
        "profile_path": "/fLqIdkShknsJmZy4EfBWuWyHN4C.jpg",
        "order": 5
      },
      {
        "id": 225730,
        "name": "Ryunosuke Kamiki",
        "character": "Boh (voice)",
        "profile_path": "/ut7ewXjdgUmgkhJ1EtbOo9tbc7s.jpg",
        "order": 6
      },
      {
        "id": 19594,
        "name": "Yumi Tamai",
        "character": "Rin (voice)",
        "profile_path": "/x9Td7e5F21cK9S1FCkobfqiJZ1c.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5d17c91385702e001eb921db",
        "author": "ZeBlah",
        "content": "One of the great \"masters\" of the anime art. Somehow, if I would personally associate \"Akira\" to \"self-destruction\", then this anime would be the opposite :)",
        "rating": 10.0,
        "created_at": "2019-06-29"
      },
      {
        "id": "67702ac55f1c4fa473612f7a",
        "author": "CinemaSerf",
        "content": "I quite liked the look of the new house that \"Chihiro\" and her parents were to move to, but she isn't so keen, and being ten had the weight of the world on her shoulders. En route to meet the removal men, her dad takes a wrong turning and soon, together with her mum, end up at the end of a tunnel. What would you do? Go in of course! Luckily it's quite a short walk before they f…",
        "rating": 7.0,
        "created_at": "2024-12-28"
      }
    ],
    "similar": []
  },
  {
    "id": 419430,
    "tmdb_id": 419430,
    "title": "Get Out",
    "original_title": "Get Out",
    "overview": "Chris and his girlfriend Rose go upstate to visit her parents for the weekend. At first, Chris reads the family's overly accommodating behavior as nervous attempts to deal with their daughter's interracial relationship, but as the weekend progresses, a series of increasingly disturbing discoveries lead him to a truth that he never could have imagined.",
    "poster_path": "/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    "backdrop_path": "/bBQHALHRAaaORlPNXv7fNcRXYdx.jpg",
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
    "budget": 4500000,
    "revenue": 255407969,
    "status": "Released",
    "tagline": "Just because you're invited, doesn't mean you're welcome.",
    "imdb_id": "tt5052448",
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
        "id": 206919,
        "name": "Daniel Kaluuya",
        "character": "Chris Washington",
        "profile_path": "/jj2kZqJobjom36wlhlYhc38nTwN.jpg",
        "order": 0
      },
      {
        "id": 1255540,
        "name": "Allison Williams",
        "character": "Rose Armitage",
        "profile_path": "/4mk6qOcb4o0lMcR336WnwIz9anx.jpg",
        "order": 1
      },
      {
        "id": 2229,
        "name": "Catherine Keener",
        "character": "Missy Armitage",
        "profile_path": "/n4CTwGszs6cwS1wJRlDQ5Mlh7Ex.jpg",
        "order": 2
      },
      {
        "id": 11367,
        "name": "Bradley Whitford",
        "character": "Dean Armitage",
        "profile_path": "/oeDv2qZWTxELLaNtOIoeG72leNY.jpg",
        "order": 3
      },
      {
        "id": 572541,
        "name": "Caleb Landry Jones",
        "character": "Jeremy Armitage",
        "profile_path": "/8M5lPHrERwAIfWK56RkH30FOjhV.jpg",
        "order": 4
      },
      {
        "id": 1291961,
        "name": "Marcus Henderson",
        "character": "Walter",
        "profile_path": "/vTevIy7GKjhmpoAhoayifnwqgn2.jpg",
        "order": 5
      },
      {
        "id": 1660452,
        "name": "Betty Gabriel",
        "character": "Georgina",
        "profile_path": "/n67i3H3VM5quDQfcS591EbotPby.jpg",
        "order": 6
      },
      {
        "id": 1200864,
        "name": "LaKeith Stanfield",
        "character": "Andre Logan King",
        "profile_path": "/x3k0HCpMNqEtVf2VKQrSCol1ia2.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "58ad891ac3a3682fa000584a",
        "author": "cevangelista413",
        "content": "Horror and comedy have blended well since around the beginning of film for one key reason: the release that both allow from the audience. The building set-up is not unlike the quiet before the jump scare. Both utilize equations of timing to provoke an unconscious reaction. Because of these similarities, the horror-comedy is a well-tapped genre, especially in the last couple dec…",
        "rating": null,
        "created_at": "2017-02-22"
      },
      {
        "id": "58b11ab99251415b290065a1",
        "author": "CuriousAstronaut",
        "content": "~ NO SPOILERS ~\r\nThis is an extremely impressive film from Peele. Its smart and knows it-- teasing you along the way of what is to unfold at the film's climax.\r\n\r\nThe main character is a photographer goes to visit his GF's house and all-white family. Things are not as they appear at first glance, and as the film progresses it becomes even more disturbingly obvious that the fami…",
        "rating": 10.0,
        "created_at": "2017-02-25"
      }
    ],
    "similar": []
  },
  {
    "id": 603,
    "tmdb_id": 603,
    "title": "The Matrix",
    "original_title": "The Matrix",
    "overview": "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
    "poster_path": "/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg",
    "backdrop_path": "/bFrAd2tAgmuS81EOSrNobqZ0eks.jpg",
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
    "budget": 63000000,
    "revenue": 463517383,
    "status": "Released",
    "tagline": "Believe the unbelievable.",
    "imdb_id": "tt0133093",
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
    "director": "Lana Wachowski",
    "trailer_key": "nUEQNVV3Gfs",
    "trailer_name": "Official 4K Trailer",
    "cast": [
      {
        "id": 6384,
        "name": "Keanu Reeves",
        "character": "Neo",
        "profile_path": "/8RZLOyYGsoRe9p44q3xin9QkMHv.jpg",
        "order": 0
      },
      {
        "id": 2975,
        "name": "Laurence Fishburne",
        "character": "Morpheus",
        "profile_path": "/2GbXERENPpl5MmlqOLlPVaVtifD.jpg",
        "order": 1
      },
      {
        "id": 530,
        "name": "Carrie-Anne Moss",
        "character": "Trinity",
        "profile_path": "/9zya72vRZYBQILfetACsnmCBgdj.jpg",
        "order": 2
      },
      {
        "id": 1331,
        "name": "Hugo Weaving",
        "character": "Agent Smith",
        "profile_path": "/lSC8Et0PYi5zeQb3IpPkFje7hgR.jpg",
        "order": 3
      },
      {
        "id": 9364,
        "name": "Gloria Foster",
        "character": "Oracle",
        "profile_path": "/AriGXtC9fjBOia9Zr8CZjn4o3rx.jpg",
        "order": 4
      },
      {
        "id": 532,
        "name": "Joe Pantoliano",
        "character": "Cypher",
        "profile_path": "/3OHUI3nX4SYGGItDk3xqeIvWtIf.jpg",
        "order": 5
      },
      {
        "id": 9372,
        "name": "Marcus Chong",
        "character": "Tank",
        "profile_path": "/q9HQttibTj2MoXVtLjq2kKqmPrE.jpg",
        "order": 6
      },
      {
        "id": 7244,
        "name": "Julian Arahanga",
        "character": "Apoc",
        "profile_path": "/g2YkF3PWSJU1vTKuURBH0DOMblm.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "51429fb419c29552f00f2f7b",
        "author": "GeekMasher",
        "content": "The Martix is a great example of a movie that will live for ever or a very log time. The story and concept are out of this world. Keanu Reeves plays his role with utter brilliance, the cast was very well put together and the graphics are still to this day amazing. All in all one of the best movies of all time.",
        "rating": 9.5,
        "created_at": "2013-03-15"
      },
      {
        "id": "51ea49fe760ee35ab1463677",
        "author": "NeoBrowser",
        "content": "Get this: what if all we know as reality was, in fact, virtual reality? Reality itself is a ravaged dystopia run by technocrat Artificial Intelligence where humankind vegetates in billions of gloop-filled tanks - mere battery packs for the machineworld - being fed this late '90s VR (known as The Matrix - you with us here?) through an ugly great cable stuck in the back of our he…",
        "rating": 10.0,
        "created_at": "2013-07-20"
      }
    ],
    "similar": []
  },
  {
    "id": 603692,
    "tmdb_id": 603692,
    "title": "John Wick: Chapter 4",
    "original_title": "John Wick: Chapter 4",
    "overview": "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
    "poster_path": "/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    "backdrop_path": "/7I6VUdPj6tQECNHdviJkUHD2u89.jpg",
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
    "budget": 100000000,
    "revenue": 447316405,
    "status": "Released",
    "tagline": "No way back, one way out.",
    "imdb_id": "tt10366206",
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
        "id": 6384,
        "name": "Keanu Reeves",
        "character": "John Wick",
        "profile_path": "/8RZLOyYGsoRe9p44q3xin9QkMHv.jpg",
        "order": 0
      },
      {
        "id": 1341,
        "name": "Donnie Yen",
        "character": "Caine",
        "profile_path": "/hTlhrrZMj8hZVvD17j4KyAFWBHc.jpg",
        "order": 1
      },
      {
        "id": 137905,
        "name": "Bill Skarsgård",
        "character": "Marquis",
        "profile_path": "/xBXLx1m0uzhXIbY3wN8lmPGeUHl.jpg",
        "order": 2
      },
      {
        "id": 6972,
        "name": "Ian McShane",
        "character": "Winston",
        "profile_path": "/rteBJYNgD1yGsHg2HGZAIrYHz1t.jpg",
        "order": 3
      },
      {
        "id": 2975,
        "name": "Laurence Fishburne",
        "character": "Bowery King",
        "profile_path": "/2GbXERENPpl5MmlqOLlPVaVtifD.jpg",
        "order": 4
      },
      {
        "id": 129101,
        "name": "Lance Reddick",
        "character": "Charon",
        "profile_path": "/22mVtEXZbpt0J7S0LhIhdkfRrZV.jpg",
        "order": 5
      },
      {
        "id": 6574,
        "name": "Clancy Brown",
        "character": "Harbinger",
        "profile_path": "/1JeBRNG7VS7r64V9lOvej9bZXW5.jpg",
        "order": 6
      },
      {
        "id": 9195,
        "name": "Hiroyuki Sanada",
        "character": "Shimazu",
        "profile_path": "/SOwDxhGnRccP2lAtssQ7TxCzOe.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6411540dfe6c1800bb659ebd",
        "author": "thealanfrench",
        "content": "Check out the full spoiler free review at Sunshine State Cineplex. \r\nhttps://sunshinestatecineplex.com/2023/03/13/sxsw-2023-john-wick-chapter-4-2023/\r\n\r\nJohn Wick: Chapter 4 might be a little long, but when it is fun, there are few films that can compete with its magnetism. Reeves shows why he’s one of the best genre actors in the world and pours his heart and soul into a soft-…",
        "rating": null,
        "created_at": "2023-03-15"
      },
      {
        "id": "641acefa95c0af0084eb0d5d",
        "author": "romang",
        "content": "Good movie!",
        "rating": null,
        "created_at": "2023-03-22"
      }
    ],
    "similar": []
  },
  {
    "id": 545611,
    "tmdb_id": 545611,
    "title": "Everything Everywhere All at Once",
    "original_title": "Everything Everywhere All at Once",
    "overview": "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save what's important to her by connecting with the lives she could have led in other universes.",
    "poster_path": "/u68AjlvlutfEIcpmbYpKcdi09ut.jpg",
    "backdrop_path": "/fIwiFha3WPu5nHkBeMQ4GzEk0Hv.jpg",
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
    "budget": 25000000,
    "revenue": 139200000,
    "status": "Released",
    "tagline": "The universe is so much bigger than you realize.",
    "imdb_id": "tt6710474",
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
    "director": "Daniel Scheinert",
    "trailer_key": "wxN1T1uxQ2g",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1620,
        "name": "Michelle Yeoh",
        "character": "Evelyn Wang",
        "profile_path": "/klATAW2KEfV2Glm5uhWAhJWt2ip.jpg",
        "order": 0
      },
      {
        "id": 1381186,
        "name": "Stephanie Hsu",
        "character": "Joy Wang / Jobu Tupaki",
        "profile_path": "/8gb3lfIHKQAGOQyeC4ynQPsCiHr.jpg",
        "order": 1
      },
      {
        "id": 690,
        "name": "Ke Huy Quan",
        "character": "Waymond Wang",
        "profile_path": "/iestHyn7PLuVowj5Jaa1SGPboQ4.jpg",
        "order": 2
      },
      {
        "id": 20904,
        "name": "James Hong",
        "character": "Gong Gong",
        "profile_path": "/v3lfw5aHOy0paOCx6WHiSnwzbH0.jpg",
        "order": 3
      },
      {
        "id": 8944,
        "name": "Jamie Lee Curtis",
        "character": "Deirdre Beaubeirdre",
        "profile_path": "/eb0lIt32WwrjtCULe5z6l9eBf06.jpg",
        "order": 4
      },
      {
        "id": 1071151,
        "name": "Tallie Medel",
        "character": "Becky Sregor",
        "profile_path": "/uPpO4A56hRcJZRZYXrUxNdBZxUc.jpg",
        "order": 5
      },
      {
        "id": 213001,
        "name": "Jenny Slate",
        "character": "Big Nose",
        "profile_path": "/mMxsNO6r966ut0sordYzj2iDOb6.jpg",
        "order": 6
      },
      {
        "id": 232499,
        "name": "Harry Shum Jr.",
        "character": "Chad",
        "profile_path": "/xFQsThmdyuOk9jt3zgZL08ixf2b.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6263dd680b5fd60f75702fec",
        "author": "Manuel São Bento",
        "content": "FULL SPOILER-FREE REVIEW @ https://www.msbreviews.com/movie-reviews/everything-everywhere-all-at-once-spoiler-free-review\r\n\r\n\"Everything Everywhere All at Once is undoubtedly one of the best movies of the year, finally putting Daniels on the mainstream radar.\r\n\r\nWith such a low budget, it's almost humiliating that so many expensive Hollywood blockbusters can't even reach the he…",
        "rating": 9.0,
        "created_at": "2022-04-23"
      },
      {
        "id": "6283cc07dcf875334dd350af",
        "author": "r96sk",
        "content": "A truly sensational film! The utter definition of a must-watch.\r\n\r\n<em>'Everything Everywhere All at Once'</em> is impressive from every single viewpoint. I had heard murmurs of it being a great film, yet it still managed to completely smash my expectations. This 2022 release features a superb cast, a fascinating story and some top notch visuals. The editing and pacing, in part…",
        "rating": 10.0,
        "created_at": "2022-05-17"
      }
    ],
    "similar": []
  },
  {
    "id": 313369,
    "tmdb_id": 313369,
    "title": "La La Land",
    "original_title": "La La Land",
    "overview": "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs in dingy bars, but as success mounts they are faced with decisions that begin to fray the fragile fabric of their love affair, and the dreams they worked so hard to maintain in each other threaten to rip them apart.",
    "poster_path": "/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    "backdrop_path": "/nlPCdZlHtRNcF6C9hzUH4ebmV1w.jpg",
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
    "budget": 30000000,
    "revenue": 509183536,
    "status": "Released",
    "tagline": "Here's to the fools who dream.",
    "imdb_id": "tt3783958",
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
        "id": 30614,
        "name": "Ryan Gosling",
        "character": "Sebastian",
        "profile_path": "/9VNFtyuhEe1yx2uG5ZIjF4EFbLS.jpg",
        "order": 0
      },
      {
        "id": 54693,
        "name": "Emma Stone",
        "character": "Mia",
        "profile_path": "/mstXxlDqhoK0s0molsNpskJ1wLH.jpg",
        "order": 1
      },
      {
        "id": 113461,
        "name": "John Legend",
        "character": "Keith",
        "profile_path": "/cCv0YBy2YFFWp9h3kvNPmwWwrCD.jpg",
        "order": 2
      },
      {
        "id": 14892,
        "name": "Rosemarie DeWitt",
        "character": "Laura",
        "profile_path": "/44sxIdGtYN24R14OmnZbCpcd8J8.jpg",
        "order": 3
      },
      {
        "id": 168877,
        "name": "Finn Wittrock",
        "character": "Greg",
        "profile_path": "/gwGMGTmli0uBF7eAhhXePWhYNFJ.jpg",
        "order": 4
      },
      {
        "id": 1486488,
        "name": "Callie Hernandez",
        "character": "Tracy",
        "profile_path": "/doMXlhTAYCy8gH43yYA6m9ymxhd.jpg",
        "order": 5
      },
      {
        "id": 1457238,
        "name": "Sonoya Mizuno",
        "character": "Caitlin",
        "profile_path": "/WVROOHuk6G6QgVe0pU8R2i1fsE.jpg",
        "order": 6
      },
      {
        "id": 1427680,
        "name": "Jessica Rothe",
        "character": "Alexis",
        "profile_path": "/oItPXy56W0Y5taqIMZilRtnPDMn.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "58e3a6a4c3a368731a0209e8",
        "author": "Gimly",
        "content": "\"To me, _La La Land_ is like religion. I see the appeal, and I would never take it away from anyone. But I would also never stand in line for it.\" \r\n- Jeff WInger, probably.\r\n\r\n_Final rating:★★½ - Not quite for me, but I definitely get the appeal._",
        "rating": 5.0,
        "created_at": "2017-04-04"
      },
      {
        "id": "58fff29bc3a3681036004140",
        "author": "🌹 Rose",
        "content": "A very special, memorable film that will be iconic in the years to come.",
        "rating": 10.0,
        "created_at": "2017-04-26"
      }
    ],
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
    "budget": 40000000,
    "revenue": 312897920,
    "status": "Released",
    "tagline": "Hell, any of them could have done it.",
    "imdb_id": "tt8946378",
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
        "id": 8784,
        "name": "Daniel Craig",
        "character": "Benoit Blanc",
        "profile_path": "/iFerDZUmC5Fu26i4qI8xnUVEHc7.jpg",
        "order": 0
      },
      {
        "id": 16828,
        "name": "Chris Evans",
        "character": "Ransom Drysdale",
        "profile_path": "/3bOGNsHlrswhyW79uvIHH1V43JI.jpg",
        "order": 1
      },
      {
        "id": 224513,
        "name": "Ana de Armas",
        "character": "Marta Cabrera",
        "profile_path": "/ngHnBOofQzCO3AvMyuW3UMRWg1B.jpg",
        "order": 2
      },
      {
        "id": 8944,
        "name": "Jamie Lee Curtis",
        "character": "Linda Drysdale",
        "profile_path": "/eb0lIt32WwrjtCULe5z6l9eBf06.jpg",
        "order": 3
      },
      {
        "id": 335,
        "name": "Michael Shannon",
        "character": "Walt Thrombey",
        "profile_path": "/6mMczfjM8CiS1WuBOgo5Xom1TcR.jpg",
        "order": 4
      },
      {
        "id": 25129,
        "name": "Don Johnson",
        "character": "Richard Drysdale",
        "profile_path": "/6s6oav541p7xspCG6PvXut7knkP.jpg",
        "order": 5
      },
      {
        "id": 3051,
        "name": "Toni Collette",
        "character": "Joni Thrombey",
        "profile_path": "/lzXRh16qe4HHeBN6tMyw0DHvaMn.jpg",
        "order": 6
      },
      {
        "id": 1200864,
        "name": "LaKeith Stanfield",
        "character": "Lieutenant Elliott",
        "profile_path": "/x3k0HCpMNqEtVf2VKQrSCol1ia2.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5ddbc870aad9c20012c232bd",
        "author": "SWITCH.",
        "content": "This is a crime thriller that’s been a long time in the making. Mystery fans rejoice: ‘Knives Out’ is an impeccable cinematic achievement, laced with sardonic wit, division and conflict, and of course a perplexing puzzle. This is easily one of the most fun films of 2019 - it’s both a brilliant piece of entertainment and beautifully crafted enigma. Sit back, relax, and try to cr…",
        "rating": 9.0,
        "created_at": "2019-11-25"
      },
      {
        "id": "5de52e200cd44600123b777e",
        "author": "Manuel São Bento",
        "content": "If you enjoy reading my Spoiler-Free reviews, please follow my blog @\r\nhttps://www.msbreviews.com\r\n\r\nKnives Out has been shown in numerous festivals, and it received massive acclaim in literally every single one of them. Therefore, its hype grew more and more until its wide release date. Before the film, I can’t deny that I was indeed affected by the whole “a whodunnit like you…",
        "rating": 9.0,
        "created_at": "2019-12-02"
      }
    ],
    "similar": []
  },
  {
    "id": 138843,
    "tmdb_id": 138843,
    "title": "The Conjuring",
    "original_title": "The Conjuring",
    "overview": "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse. Forced to confront a powerful entity, the Warrens find themselves caught in the most terrifying case of their lives.",
    "poster_path": "/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    "backdrop_path": "/ecKQlAEG95k62SMGhvX83oEqANK.jpg",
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
    "budget": 13000000,
    "revenue": 321293998,
    "status": "Released",
    "tagline": "Based on the true case files of the Warrens.",
    "imdb_id": "tt1457767",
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
        "id": 21657,
        "name": "Vera Farmiga",
        "character": "Lorraine Warren",
        "profile_path": "/5Vs7huBmTKftwlsc2BPAntyaQYj.jpg",
        "order": 0
      },
      {
        "id": 17178,
        "name": "Patrick Wilson",
        "character": "Ed Warren",
        "profile_path": "/tc1ezEfIY8BhCy85svOUDtpBFPt.jpg",
        "order": 1
      },
      {
        "id": 3127,
        "name": "Lili Taylor",
        "character": "Carolyn Perron",
        "profile_path": "/vWcMUi3QyvCr3QuFbjtwyPx7WtU.jpg",
        "order": 2
      },
      {
        "id": 17402,
        "name": "Ron Livingston",
        "character": "Roger Perron",
        "profile_path": "/pr5CjWnkaf5WKTIYh8wtNufjmyb.jpg",
        "order": 3
      },
      {
        "id": 63663,
        "name": "Hayley McFarland",
        "character": "Nancy",
        "profile_path": "/mapxc0eyuNFqj9IybLmMIofhuzF.jpg",
        "order": 4
      },
      {
        "id": 1186840,
        "name": "Sterling Jerins",
        "character": "Judy Warren",
        "profile_path": "/rVqbOn2xRwn12MisEXUnaRZiP8L.jpg",
        "order": 5
      },
      {
        "id": 553504,
        "name": "Shanley Caswell",
        "character": "Andrea",
        "profile_path": "/3tkBuHEhSyvIxdJHpG6zP8d8noO.jpg",
        "order": 6
      },
      {
        "id": 851784,
        "name": "Mackenzie Foy",
        "character": "Cindy",
        "profile_path": "/gW9BdiA9eooBWa5bzHWkV7rbTa8.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "539f8d2e0e0a2650810003e5",
        "author": "John Chard",
        "content": " It's November 1st, 1971, I'm sitting here with Carolyn Perron, who with her family, has been experiencing supernatural occurrences.\r\n\r\nThe key with The Conjuring is not that it has freshness on its side, as evidenced by the ream of horror fans arguing on internet sites about \"nothing new on the table\" , but while those fans will be going hungry for a very, very long time, The …",
        "rating": 9.0,
        "created_at": "2014-06-17"
      },
      {
        "id": "539fdb9dc3a36850d9000ef5",
        "author": "Dark Jedi",
        "content": "The Conjuring is a fairly classical horror/haunted house/exorcism movie. That was pretty much what I was hoping for. Slow and creepy build up to a final outburst and confrontation with an evil entity. This is a good movie although it is not really something new in terms of story. It is fairly impossible not to think about, and make comparisons with, The Amityville Horror when s…",
        "rating": 7.0,
        "created_at": "2014-06-17"
      }
    ],
    "similar": []
  },
  {
    "id": 493922,
    "tmdb_id": 493922,
    "title": "Hereditary",
    "original_title": "Hereditary",
    "overview": "Following the death of the Leigh family matriarch, Annie and her children uncover disturbing secrets about their heritage. Their daily lives are not only impacted, but they also become entangled in a chilling fate from which they cannot escape, driving them to the brink of madness.",
    "poster_path": "/4GFPuL14eXi66V96xBWY73Y9PfR.jpg",
    "backdrop_path": "/pS9Aub8MPyQbENblGD8mHeaqMuv.jpg",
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
    "budget": 10000000,
    "revenue": 87796204,
    "status": "Released",
    "tagline": "Every family tree hides a secret.",
    "imdb_id": "tt7784604",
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
        "id": 3051,
        "name": "Toni Collette",
        "character": "Annie Graham",
        "profile_path": "/lzXRh16qe4HHeBN6tMyw0DHvaMn.jpg",
        "order": 0
      },
      {
        "id": 934281,
        "name": "Alex Wolff",
        "character": "Peter Graham",
        "profile_path": "/7PMu5zFOEH7PqFDzrKThgKD4Ndf.jpg",
        "order": 1
      },
      {
        "id": 5168,
        "name": "Gabriel Byrne",
        "character": "Steve Graham",
        "profile_path": "/9r9oDGENg92VYYFMkV4C09IUlrb.jpg",
        "order": 2
      },
      {
        "id": 1945702,
        "name": "Milly Shapiro",
        "character": "Charlie Graham",
        "profile_path": "/xKvHxIeaqYU6svps4OhgmJQLDoT.jpg",
        "order": 3
      },
      {
        "id": 43366,
        "name": "Ann Dowd",
        "character": "Joan",
        "profile_path": "/zo44U71uiMNVW1HSiOa5F9MpqIq.jpg",
        "order": 4
      },
      {
        "id": 1969994,
        "name": "Mallory Bechtel",
        "character": "Bridget",
        "profile_path": "/knFuxxTKvZOTZaqy7M3V8ZWndY5.jpg",
        "order": 5
      },
      {
        "id": 1969995,
        "name": "Brock McKinney",
        "character": "Aaron",
        "profile_path": "/m9OQFajkGavQwhNG7wD1Wxl0aPC.jpg",
        "order": 6
      },
      {
        "id": 2064805,
        "name": "Jake Brown",
        "character": "Brendan",
        "profile_path": "/p3kIlJNenOJ0nUSQKd8vRXpSvzh.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5b25dbd8c3a36841fc00a043",
        "author": "Oldnewbie",
        "content": "It would seem the Hollywood tradition started in the 1980's of false reviews made by either non-existent people or people paid to write glowing assessments is alive and well.\r\n\r\nThat is my only way of explaining why this film is so highly regarded.  I went to the user review area of IMDB just to see if I was missing something or if others thought this good looking, atmospheric,…",
        "rating": null,
        "created_at": "2018-06-17"
      },
      {
        "id": "5b6a3b370e0a267ef810bce9",
        "author": "MaxTyrone",
        "content": "While psychological horror movies seem to be a thing of the past, with movies of this nature cropping up once every little while, _Hereditary_ creeps along with the force of looming evil. This isn't an average Halloween, popcorn-at-the-theatre moviegoing experience. Instead, what we are presented with is palpable heaviness for the better half of two hours while tensions rise in…",
        "rating": 9.0,
        "created_at": "2018-08-08"
      }
    ],
    "similar": []
  },
  {
    "id": 8363,
    "tmdb_id": 8363,
    "title": "Superbad",
    "original_title": "Superbad",
    "overview": "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.",
    "poster_path": "/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
    "backdrop_path": "/coru98UcFBzJIU7bxZguxaePgu0.jpg",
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
    "budget": 20000000,
    "revenue": 170800000,
    "status": "Released",
    "tagline": "Come and get some!",
    "imdb_id": "tt0829482",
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
        "id": 21007,
        "name": "Jonah Hill",
        "character": "Seth",
        "profile_path": "/cymlWttB83MsAGR2EkTgANtjeRH.jpg",
        "order": 0
      },
      {
        "id": 39995,
        "name": "Michael Cera",
        "character": "Evan",
        "profile_path": "/qjhNKsw0OLyZQgK4srhelBafcCf.jpg",
        "order": 1
      },
      {
        "id": 54691,
        "name": "Christopher Mintz-Plasse",
        "character": "Fogell",
        "profile_path": "/dnj2qyxmPt5JF5uurbXQLegppAx.jpg",
        "order": 2
      },
      {
        "id": 19278,
        "name": "Bill Hader",
        "character": "Officer Slater",
        "profile_path": "/qyT50vQ9PQIEctE1IxDTEsBKstU.jpg",
        "order": 3
      },
      {
        "id": 19274,
        "name": "Seth Rogen",
        "character": "Officer Michaels",
        "profile_path": "/nYl9bvQzaPQLzlf0wf75clLN6Hi.jpg",
        "order": 4
      },
      {
        "id": 54692,
        "name": "Martha MacIsaac",
        "character": "Becca",
        "profile_path": "/bRTzhnXKkHYwuPSfsDvidDJeHpu.jpg",
        "order": 5
      },
      {
        "id": 54693,
        "name": "Emma Stone",
        "character": "Jules",
        "profile_path": "/mstXxlDqhoK0s0molsNpskJ1wLH.jpg",
        "order": 6
      },
      {
        "id": 53208,
        "name": "Aviva Baumann",
        "character": "Nicola",
        "profile_path": "/uJPsrWOjk73lG59Fha8YEvKzO1Z.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5da5f7c3a242320017772034",
        "author": "Adishake",
        "content": "Superbad is one of the classic comedies which left a great effect on R-RATED COMEDY genre, Greg Mottola as a film-maker became a name on the industry with this break-through. I really recommend this movie and a very forceful recommendation if you are a teenage-introvert.",
        "rating": 8.0,
        "created_at": "2019-10-15"
      },
      {
        "id": "5f7dc524b7abb50038689cf9",
        "author": "Kamurai",
        "content": "Really good watch, would watch again, and can recommend.\r\n\r\nI've watched this movie several times, but had a couple different reactions: sometimes I agree this is overhyped, other times I'm completely in line with why it was overhyped.  You mood might be a factor in your movie watching, it's all I'm saying.\r\n\r\nOverall, this is decently funny in dialogue, delivery, and writing. …",
        "rating": 7.0,
        "created_at": "2020-10-07"
      }
    ],
    "similar": []
  },
  {
    "id": 862,
    "tmdb_id": 862,
    "title": "Toy Story",
    "original_title": "Toy Story",
    "overview": "Led by Woody, Andy's toys live happily in his room until Andy's birthday brings Buzz Lightyear onto the scene. Afraid of losing his place in Andy's heart, Woody plots against Buzz. But when circumstances separate Buzz and Woody from their owner, the duo eventually learns to put aside their differences.",
    "poster_path": "/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    "backdrop_path": "/8AqWECiUHnz1Crj69uB9vhiK9Le.jpg",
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
    "budget": 30000000,
    "revenue": 401157969,
    "status": "Released",
    "tagline": "Hang on for the comedy that goes to infinity and beyond!",
    "imdb_id": "tt0114709",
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
        "id": 31,
        "name": "Tom Hanks",
        "character": "Woody (voice)",
        "profile_path": "/oFvZoKI6lvU03n4YoNGAll9rkas.jpg",
        "order": 0
      },
      {
        "id": 12898,
        "name": "Tim Allen",
        "character": "Buzz Lightyear (voice)",
        "profile_path": "/k8XPNHBO459FaqkqqM4tfX5GMKk.jpg",
        "order": 1
      },
      {
        "id": 7167,
        "name": "Don Rickles",
        "character": "Mr. Potato Head (voice)",
        "profile_path": "/iGMOVxIQoTPepRvqSCtRulfpx7u.jpg",
        "order": 2
      },
      {
        "id": 12899,
        "name": "Jim Varney",
        "character": "Slinky Dog (voice)",
        "profile_path": "/zvBFmvKUrPvE6FW35O3RP4i1ZPp.jpg",
        "order": 3
      },
      {
        "id": 12900,
        "name": "Wallace Shawn",
        "character": "Rex (voice)",
        "profile_path": "/wVaM1WlFKDce4esThwL4XtNLhOe.jpg",
        "order": 4
      },
      {
        "id": 7907,
        "name": "John Ratzenberger",
        "character": "Hamm (voice)",
        "profile_path": "/oRtDEOuIO1yDhTz5dORBdxXuLMO.jpg",
        "order": 5
      },
      {
        "id": 8873,
        "name": "Annie Potts",
        "character": "Bo Peep (voice)",
        "profile_path": "/nugPVN28qOhOIoHawrDJ6fIfrxR.jpg",
        "order": 6
      },
      {
        "id": 1116442,
        "name": "John Morris",
        "character": "Andy (voice)",
        "profile_path": "/lSdNMhN3DoXEQJ37IeOD5mTMUQK.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5d2de3ca6a300b000fa47589",
        "author": "Gimly",
        "content": "This movie came out when I was three. Now I'm twenty seven and the goddamn thing still holds up.\r\n\r\n_Final rating:★★★★ - Very strong appeal. A personal favourite._",
        "rating": 8.0,
        "created_at": "2019-07-16"
      },
      {
        "id": "5da4cd398a88b20013c654b7",
        "author": "JPV852",
        "content": "Decided to revisit this after many years and still holds up so well. Great movie for both kids and adults with wonderful teachable moments. Just a groundbreaking animated movie all around. **4.5/5**",
        "rating": 9.0,
        "created_at": "2019-10-14"
      }
    ],
    "similar": []
  },
  {
    "id": 354912,
    "tmdb_id": 354912,
    "title": "Coco",
    "original_title": "Coco",
    "overview": "Despite his family’s baffling generations-old ban on music, Miguel dreams of becoming an accomplished musician like his idol, Ernesto de la Cruz. Desperate to prove his talent, Miguel finds himself in the stunning and colorful Land of the Dead following a mysterious chain of events. Along the way, he meets charming trickster Hector, and together, they set off on an extraordinary journey to unlock the real story behind Miguel's family history.",
    "poster_path": "/6Ryitt95xrO8KXuqRGm1fUuNwqF.jpg",
    "backdrop_path": "/g7CHF8gTLGooTbP4GznIGwaqAGL.jpg",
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
    "budget": 175000000,
    "revenue": 814641172,
    "status": "Released",
    "tagline": "The celebration of a lifetime.",
    "imdb_id": "tt2380307",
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
        "id": 1193391,
        "name": "Anthony Gonzalez",
        "character": "Miguel Rivera (voice)",
        "profile_path": "/WF7bn6t0LkxwBWyDMWvomVujn7.jpg",
        "order": 0
      },
      {
        "id": 258,
        "name": "Gael García Bernal",
        "character": "Héctor (voice)",
        "profile_path": "/7uEO29wtdyY9bjt2JN43gVpE6vt.jpg",
        "order": 1
      },
      {
        "id": 4589,
        "name": "Benjamin Bratt",
        "character": "Ernesto de la Cruz (voice)",
        "profile_path": "/hBenHPT4iJEG2kt5z2TOGnkRZwh.jpg",
        "order": 2
      },
      {
        "id": 10402,
        "name": "Alanna Ubach",
        "character": "Mamá Imelda (voice)",
        "profile_path": "/ffyBAEoW3bDgVJQV3GaHsZ9x29W.jpg",
        "order": 3
      },
      {
        "id": 154004,
        "name": "Renée Victor",
        "character": "Abuelita (voice)",
        "profile_path": "/wAVDqwFhQsRQgO6VIYq6T9Wbbx8.jpg",
        "order": 4
      },
      {
        "id": 545087,
        "name": "Jaime Camil",
        "character": "Papá (voice)",
        "profile_path": "/njvdXEGN3bSSXpsyVnyKQTXdf1V.jpg",
        "order": 5
      },
      {
        "id": 22767,
        "name": "Alfonso Arau",
        "character": "Papá Julio (voice)",
        "profile_path": "/5ishPim5akWXSnMbwOWSc3KxDx8.jpg",
        "order": 6
      },
      {
        "id": 178667,
        "name": "Herbert Siguenza",
        "character": "Tío Oscar / Tío Felipe (voice)",
        "profile_path": "/aVLX3sRMZp1qIfqCRHgjjy2NfGI.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5a5881500e0a2634f1006a6b",
        "author": "Gimly",
        "content": "Spectacularly colourful with a sweet, (albeit predictable) path. Certainly not a misfire from Pixar, but also did not appeal to me personally in the way that many of their other films have.\r\n\r\n_Final rating:★★½ - Not quite for me, but I definitely get the appeal._",
        "rating": 5.0,
        "created_at": "2018-01-12"
      },
      {
        "id": "5b0a82e99251411e6a004bc1",
        "author": "furious_iz",
        "content": "**Beautiful, colourful and sweet**\r\n\r\nThis film has real heart, with great messages about what family can and should do for each other.  Great voice acting, great songs without having the burden of exposition via song that you find in the more musical ventures by Disney.  I loved that you could see genuine guitar chords being played, so often in live action films the playing of…",
        "rating": 9.0,
        "created_at": "2018-05-27"
      }
    ],
    "similar": []
  },
  {
    "id": 20453,
    "tmdb_id": 20453,
    "title": "3 Idiots",
    "original_title": "3 Idiots",
    "overview": "Rascal. Joker. Dreamer. Genius... You've never met a college student quite like \"Rancho.\" From the moment he arrives at India's most prestigious university, Rancho's outlandish schemes turn the campus upside down—along with the lives of his two newfound best friends. Together, they make life miserable for \"Virus,\" the school’s uptight and heartless dean. But when Rancho catches the eye of the dean's daughter, Virus sets his sights on flunking out the \"3 idiots\" once and for all.",
    "poster_path": "/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    "backdrop_path": "/u7kuUaySqXBVAtqEl9vkTkAzHV9.jpg",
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
    "budget": 50000000,
    "revenue": 60262836,
    "status": "Released",
    "tagline": "Aal Izz Well!",
    "imdb_id": "tt1187043",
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
        "id": 52763,
        "name": "Aamir Khan",
        "character": "Ranchoddas \"Rancho\" Chanchad",
        "profile_path": "/6uiZSwi2kvd1jZ7X7Xz9W9VGuV4.jpg",
        "order": 0
      },
      {
        "id": 85519,
        "name": "R. Madhavan",
        "character": "Farhan Qureshi",
        "profile_path": "/gaDrAdXxIrbBRCd9cX8YvJDEuLb.jpg",
        "order": 1
      },
      {
        "id": 53674,
        "name": "Sharman Joshi",
        "character": "Raju Rastogi",
        "profile_path": "/mQr8ynFFVq08qgQ4aSNl5B0ko8v.jpg",
        "order": 2
      },
      {
        "id": 37233,
        "name": "Kareena Kapoor Khan",
        "character": "Pia Sahastrabudhhe",
        "profile_path": "/kp9xnwDALUt6nuPBGuJHlvnxGnM.jpg",
        "order": 3
      },
      {
        "id": 35779,
        "name": "Boman Irani",
        "character": "Viru \"Virus\" Sahastrabudhhe",
        "profile_path": "/5J7GiiNar9bg9rGYeA2L30JXE2W.jpg",
        "order": 4
      },
      {
        "id": 169201,
        "name": "Omi Vaidya",
        "character": "Chatur \"Silencer\" Ramalingam",
        "profile_path": "/G37HGmfBM8b6pTczZrpJmTFIGl.jpg",
        "order": 5
      },
      {
        "id": 99711,
        "name": "Mona Singh",
        "character": "Mona Sahastrabuddhe",
        "profile_path": "/fBl5KYnlKY8HDUqlTs64xbDZtU8.jpg",
        "order": 6
      },
      {
        "id": 2468203,
        "name": "Rahul Kumar",
        "character": "Millimeter",
        "profile_path": "/pYw7c1T0ifdvWMUtUJl3GMkx4aP.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6472244b8813e401452cf018",
        "author": "alirazahub",
        "content": "Best Movie",
        "rating": 10.0,
        "created_at": "2023-05-27"
      },
      {
        "id": "68024b69e506a8e3a0ad377d",
        "author": "Pratik Ghare",
        "content": "3 Idiots is a brilliant mix of humor, emotion, and inspiration. Aamir Khan shines, and the film’s message about following your passion really hits home. Funny, touching, and unforgettable—a must-watch!",
        "rating": null,
        "created_at": "2025-04-18"
      }
    ],
    "similar": []
  },
  {
    "id": 372058,
    "tmdb_id": 372058,
    "title": "Your Name.",
    "original_title": "Your Name.",
    "overview": "High schoolers Mitsuha and Taki are complete strangers living separate lives. But one night, they suddenly switch places. Mitsuha wakes up in Taki’s body, and he in hers. This bizarre occurrence continues to happen randomly, and the two must adjust their lives around each other.",
    "poster_path": "/vfJFJPepRKapMd5G2ro7klIRysq.jpg",
    "backdrop_path": "/mMtUybQ6hL24FXo0F3Z4j2KG7kZ.jpg",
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
    "budget": 7500000,
    "revenue": 407210429,
    "status": "Released",
    "tagline": "Separated by distance, connected by fate.",
    "imdb_id": "tt5311514",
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
        "id": 225730,
        "name": "Ryunosuke Kamiki",
        "character": "Taki Tachibana (voice)",
        "profile_path": "/ut7ewXjdgUmgkhJ1EtbOo9tbc7s.jpg",
        "order": 0
      },
      {
        "id": 1369100,
        "name": "Mone Kamishiraishi",
        "character": "Mitsuha Miyamizu (voice)",
        "profile_path": "/cPydoy2sSqFDsbXeBPmzQGPmq0R.jpg",
        "order": 1
      },
      {
        "id": 1668610,
        "name": "Ryo Narita",
        "character": "Katsuhiko Teshigawara (voice)",
        "profile_path": "/nuDFEGyuL4b1u5JUNee7WmJfgp3.jpg",
        "order": 2
      },
      {
        "id": 936275,
        "name": "Aoi Yuki",
        "character": "Sayaka Natori (voice)",
        "profile_path": "/a5Mkd66GV1l3c9bZZtnvjUf33T2.jpg",
        "order": 3
      },
      {
        "id": 1210634,
        "name": "Nobunaga Shimazaki",
        "character": "Tsukasa Fujii (voice)",
        "profile_path": "/qke5rZusHsjSlvB0NKlJ5dQF5D.jpg",
        "order": 4
      },
      {
        "id": 1324666,
        "name": "Kaito Ishikawa",
        "character": "Shinta Takagi (voice)",
        "profile_path": "/fzjIkotjUHHs3wgftM9tqdsG8ph.jpg",
        "order": 5
      },
      {
        "id": 1344919,
        "name": "Kanon Tani",
        "character": "Yotsuha Miyamizu (voice)",
        "profile_path": "/udR4Cax2EecH3ZkATE4h6ejiGD9.jpg",
        "order": 6
      },
      {
        "id": 219659,
        "name": "Masaki Terasoma",
        "character": "Toshiki Miyamizu (voice)",
        "profile_path": "/eol7Ul4buAam9SmJDuFIWln0Cd3.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5898288d9251417a85005c47",
        "author": "Gimly",
        "content": "I would never take it away from anyone, but I was underwhelmed.\r\n\r\n_Final rating:★★ - Definitely not for me, but I sort of get the appeal._",
        "rating": 4.0,
        "created_at": "2017-02-06"
      },
      {
        "id": "58afc9c1c3a3682cd0007c1a",
        "author": "BecauseImBatman",
        "content": "It has beautiful animation and beautiful characters. It is a funny, sweet and emotional roller coaster of a crowd-pleaser that manages to win your heart.",
        "rating": 8.0,
        "created_at": "2017-02-24"
      }
    ],
    "similar": []
  },
  {
    "id": 414906,
    "tmdb_id": 414906,
    "title": "The Batman",
    "original_title": "The Batman",
    "overview": "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
    "poster_path": "/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    "backdrop_path": "/rvtdN5XkWAfGX6xDuPL6yYS2seK.jpg",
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
    "budget": 185000000,
    "revenue": 772775278,
    "status": "Released",
    "tagline": "Unmask the truth.",
    "imdb_id": "tt1877830",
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
        "id": 11288,
        "name": "Robert Pattinson",
        "character": "Bruce Wayne / The Batman",
        "profile_path": "/aQr7LOIBe15krp0SMbtKAEVUGrT.jpg",
        "order": 0
      },
      {
        "id": 37153,
        "name": "Zoë Kravitz",
        "character": "Selina Kyle",
        "profile_path": "/n0mhAgmY6eJQmA7kaugsTZEJgHo.jpg",
        "order": 1
      },
      {
        "id": 2954,
        "name": "Jeffrey Wright",
        "character": "Lt. James Gordon",
        "profile_path": "/yGcuHGW4glqRpOPxgiCvjcren7F.jpg",
        "order": 2
      },
      {
        "id": 72466,
        "name": "Colin Farrell",
        "character": "Oz / The Penguin",
        "profile_path": "/5FdalJbrbZ5UCsED5rFrXpvbqJa.jpg",
        "order": 3
      },
      {
        "id": 17142,
        "name": "Paul Dano",
        "character": "The Riddler",
        "profile_path": "/hGWZBC5dNrQJkcJ0JuhGp07eG6n.jpg",
        "order": 4
      },
      {
        "id": 1241,
        "name": "John Turturro",
        "character": "Carmine Falcone",
        "profile_path": "/6O9W9cJW0kCqMzYeLupV9oH0ftn.jpg",
        "order": 5
      },
      {
        "id": 1333,
        "name": "Andy Serkis",
        "character": "Alfred",
        "profile_path": "/eNGqhebQ4cDssjVeNFrKtUvweV5.jpg",
        "order": 6
      },
      {
        "id": 133,
        "name": "Peter Sarsgaard",
        "character": "District Attorney Gil Colson",
        "profile_path": "/5UANyM4co2nwYPgSEmGeNlZRm7V.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "621d02856b5fc2006b954bab",
        "author": "garethmb",
        "content": "“The Batman” Is A Very Engaging And Unforgettable Tale That Is One Of The Best Adaptations Of The Character Ever\r\n\r\nIn 1989 Michael Keaton was seen as a very controversial choice to wear the Cowl of Batman but soon proved his doubters wrong by turning “Batman” and its subsequent sequel “Batman Returns” into massive Box Office success before leaving the cape behind.\r\n\r\nWhile fou…",
        "rating": null,
        "created_at": "2022-02-28"
      },
      {
        "id": "6222823ee258600046cc75b8",
        "author": "The Movie Mob",
        "content": "The reviews and hype for this movie were massive!  Comparisons to The Dark Knight got my expectations high... probably a little too high.  I was expecting to be blown away and was not but even with that being said The Batman is an exceptional film.  The cinematography and visuals are stunning.  Matt Reeves made some genius creative choices among which were the more reclusive ro…",
        "rating": 8.0,
        "created_at": "2022-03-04"
      }
    ],
    "similar": []
  },
  {
    "id": 76341,
    "tmdb_id": 76341,
    "title": "Mad Max: Fury Road",
    "original_title": "Mad Max: Fury Road",
    "overview": "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life. Within this world exist two rebels on the run who just might be able to restore order.",
    "poster_path": "/ulcAi4dKpAjHwYGS08vNyx9H6I9.jpg",
    "backdrop_path": "/uT895WNwm0aIJRtGizcQhrejWUo.jpg",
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
    "budget": 150000000,
    "revenue": 378858340,
    "status": "Released",
    "tagline": "The future belongs to the mad.",
    "imdb_id": "tt1392190",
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
        "id": 2524,
        "name": "Tom Hardy",
        "character": "Max Rockatansky",
        "profile_path": "/d81K0RH8UX7tZj49tZaQhZ9ewH.jpg",
        "order": 0
      },
      {
        "id": 6885,
        "name": "Charlize Theron",
        "character": "Imperator Furiosa",
        "profile_path": "/gd7ShD0yt4bsR2STeQ19KQ6hvXL.jpg",
        "order": 1
      },
      {
        "id": 3292,
        "name": "Nicholas Hoult",
        "character": "Nux",
        "profile_path": "/pXm8GWTm9eIA8pUGOjvmYjlxamu.jpg",
        "order": 2
      },
      {
        "id": 26060,
        "name": "Hugh Keays-Byrne",
        "character": "Immortan Joe",
        "profile_path": "/7XSPjKNwmyEPMnmoVSQ42ykMz6M.jpg",
        "order": 3
      },
      {
        "id": 1056053,
        "name": "Josh Helman",
        "character": "Slit",
        "profile_path": "/1thwLjrgvFv7ifjyVtTKQh23OCh.jpg",
        "order": 4
      },
      {
        "id": 24898,
        "name": "Nathan Jones",
        "character": "Rictus Erectus",
        "profile_path": "/hlu4qYy9JGPxGn0wT8Ea6mTWR8R.jpg",
        "order": 5
      },
      {
        "id": 37153,
        "name": "Zoë Kravitz",
        "character": "Toast the Knowing",
        "profile_path": "/n0mhAgmY6eJQmA7kaugsTZEJgHo.jpg",
        "order": 6
      },
      {
        "id": 236048,
        "name": "Rosie Huntington-Whiteley",
        "character": "The Splendid Angharad",
        "profile_path": "/8CutB9jkotpcGfTy7qpD5rQHLwt.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "55660928c3a3687ad7001db1",
        "author": "Phileas Fogg",
        "content": "Fabulous action movie. Lots of interesting characters. They don't make many movies like this. The whole movie from start to finish was entertaining I'm looking forward to seeing it again. I definitely recommend seeing it.",
        "rating": null,
        "created_at": "2015-05-27"
      },
      {
        "id": "55732a53925141456e000639",
        "author": "Andres Gomez",
        "content": "Good action movie with a decent script for the genre. The photography is really good too but, in the end, it is quite repeating itself from beginning to end and the stormy OST is exhausting.",
        "rating": 7.0,
        "created_at": "2015-06-06"
      }
    ],
    "similar": []
  },
  {
    "id": 335984,
    "tmdb_id": 335984,
    "title": "Blade Runner 2049",
    "original_title": "Blade Runner 2049",
    "overview": "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
    "poster_path": "/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    "backdrop_path": "/gNdLJU9TxrpGx4dkZidjys3fyy0.jpg",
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
    "budget": 150000000,
    "revenue": 259239658,
    "status": "Released",
    "tagline": "The key to the future is finally unearthed.",
    "imdb_id": "tt1856101",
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
        "id": 30614,
        "name": "Ryan Gosling",
        "character": "'K'",
        "profile_path": "/9VNFtyuhEe1yx2uG5ZIjF4EFbLS.jpg",
        "order": 0
      },
      {
        "id": 3,
        "name": "Harrison Ford",
        "character": "Rick Deckard",
        "profile_path": "/pjBMJVPpcZK23Vt1nzr1zEBTWrP.jpg",
        "order": 1
      },
      {
        "id": 224513,
        "name": "Ana de Armas",
        "character": "Joi",
        "profile_path": "/ngHnBOofQzCO3AvMyuW3UMRWg1B.jpg",
        "order": 2
      },
      {
        "id": 543530,
        "name": "Dave Bautista",
        "character": "Sapper Morton",
        "profile_path": "/snk6JiXOOoRjPtHU5VMoy6qbd32.jpg",
        "order": 3
      },
      {
        "id": 32,
        "name": "Robin Wright",
        "character": "Lieutenant Joshi",
        "profile_path": "/d3rIv0y2p0jMsQ7ViR7O1606NZa.jpg",
        "order": 4
      },
      {
        "id": 104632,
        "name": "Sylvia Hoeks",
        "character": "Luv",
        "profile_path": "/wKC9LgqgJRCXuzs1kUKaK7Uicv.jpg",
        "order": 5
      },
      {
        "id": 1110405,
        "name": "Mackenzie Davis",
        "character": "Mariette",
        "profile_path": "/ekQbEIKh26jbz17P0wwLbo6uNs9.jpg",
        "order": 6
      },
      {
        "id": 7499,
        "name": "Jared Leto",
        "character": "Niander Wallace",
        "profile_path": "/ca3x0OfIKbJppZh8S1Alx3GfUZO.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "59d5c60bc3a36832590089db",
        "author": "Simon Foster",
        "content": "\"Blade Runner 2049 embraces the enormous shadow cast by Blade Runner 1982 by crafting a vast immersion in scale and vision...\"\r\n\r\nRead the full review here: http://screen-space.squarespace.com/reviews/2017/10/5/blade-runner-2049.html",
        "rating": null,
        "created_at": "2017-10-05"
      },
      {
        "id": "59df3ea6c3a3686227098acb",
        "author": "tmdb15214618",
        "content": "In a wonderfully woeful world, a detective makes a sad attempt at a relationship, has the most inventive sex scene ever committed to screen, and grapples with an existential crisis as he does his work. This stuff, which could work as a standalone story, is so strong that this movie must be seen.\r\n\r\nUnfortunately, the movie doesn't realise that the protagonist's everyday life is…",
        "rating": 8.0,
        "created_at": "2017-10-12"
      }
    ],
    "similar": []
  },
  {
    "id": 278,
    "tmdb_id": 278,
    "title": "The Shawshank Redemption",
    "original_title": "The Shawshank Redemption",
    "overview": "Imprisoned in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden. During his long stretch in prison, Dufresne comes to be admired by the other inmates -- including an older prisoner named Red -- for his integrity and unquenchable sense of hope.",
    "poster_path": "/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    "backdrop_path": "/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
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
    "budget": 25000000,
    "revenue": 28341469,
    "status": "Released",
    "tagline": "Fear can hold you prisoner. Hope can set you free.",
    "imdb_id": "tt0111161",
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
        "id": 504,
        "name": "Tim Robbins",
        "character": "Andy Dufresne",
        "profile_path": "/djLVFETFTvPyVUdrd7aLVykobof.jpg",
        "order": 0
      },
      {
        "id": 192,
        "name": "Morgan Freeman",
        "character": "Ellis Boyd 'Red' Redding",
        "profile_path": "/jPsLqiYGSofU4s6BjrxnefMfabb.jpg",
        "order": 1
      },
      {
        "id": 4029,
        "name": "Bob Gunton",
        "character": "Warden Norton",
        "profile_path": "/ulbVvuBToBN3aCGcV028hwO0MOP.jpg",
        "order": 2
      },
      {
        "id": 6573,
        "name": "William Sadler",
        "character": "Heywood",
        "profile_path": "/rWeb2kjYCA7V9MC9kRwRpm57YoY.jpg",
        "order": 3
      },
      {
        "id": 6574,
        "name": "Clancy Brown",
        "character": "Captain Byron T. Hadley",
        "profile_path": "/1JeBRNG7VS7r64V9lOvej9bZXW5.jpg",
        "order": 4
      },
      {
        "id": 6575,
        "name": "Gil Bellows",
        "character": "Tommy",
        "profile_path": "/eCOIv2nSGnWTHdn88NoMyNOKWyR.jpg",
        "order": 5
      },
      {
        "id": 6577,
        "name": "James Whitmore",
        "character": "Brooks Hatlen",
        "profile_path": "/nYMAbkfwFIgKK84vnLoQctI6vHg.jpg",
        "order": 6
      },
      {
        "id": 6576,
        "name": "Mark Rolston",
        "character": "Bogs Diamond",
        "profile_path": "/hcrNRIptYMRXgkJ9k76BlQu6DQp.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5723a329c3a3682e720005db",
        "author": "elshaarawy",
        "content": "very good movie 9.5/10 محمد الشعراوى",
        "rating": 9.0,
        "created_at": "2016-04-29"
      },
      {
        "id": "578193f29251417c28001764",
        "author": "John Chard",
        "content": "Some birds aren't meant to be caged.\r\n\r\nThe Shawshank Redemption is written and directed by Frank Darabont. It is an adaptation of the Stephen King novella Rita Hayworth and Shawshank Redemption. Starring Tim Robbins and Morgan Freeman, the film portrays the story of Andy Dufresne (Robbins), a banker who is sentenced to two life sentences at Shawshank State Prison for apparentl…",
        "rating": 10.0,
        "created_at": "2016-07-10"
      }
    ],
    "similar": []
  },
  {
    "id": 238,
    "tmdb_id": 238,
    "title": "The Godfather",
    "original_title": "The Godfather",
    "overview": "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.",
    "poster_path": "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    "backdrop_path": "/tSPT36ZKlP2WVHJLM4cQPLSzv3b.jpg",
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
    "budget": 6000000,
    "revenue": 245066411,
    "status": "Released",
    "tagline": "An offer you can't refuse.",
    "imdb_id": "tt0068646",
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
        "id": 3084,
        "name": "Marlon Brando",
        "character": "Don Vito Corleone",
        "profile_path": "/yIvLpf9U9NfAvC7fuAgOQ8tu51T.jpg",
        "order": 0
      },
      {
        "id": 1158,
        "name": "Al Pacino",
        "character": "Michael Corleone",
        "profile_path": "/m8HAAjq1T75JypKk0v1FFQn4ysZ.jpg",
        "order": 1
      },
      {
        "id": 3085,
        "name": "James Caan",
        "character": "Sonny Corleone",
        "profile_path": "/z2Lz3rtxZ7aJjzBUkCnExvo8stn.jpg",
        "order": 2
      },
      {
        "id": 3087,
        "name": "Robert Duvall",
        "character": "Tom Hagen",
        "profile_path": "/xLDmYmyh3eZEarmJcpin7NlY8zu.jpg",
        "order": 3
      },
      {
        "id": 3086,
        "name": "Richard S. Castellano",
        "character": "Clemenza",
        "profile_path": "/1vr75BdHWret81vuSJ3ugiCBkxw.jpg",
        "order": 4
      },
      {
        "id": 3092,
        "name": "Diane Keaton",
        "character": "Kay Adams",
        "profile_path": "/A8B3BsFgbmw2WEmJuQX38qeU9eR.jpg",
        "order": 5
      },
      {
        "id": 3094,
        "name": "Talia Shire",
        "character": "Connie Corleone Rizzi",
        "profile_path": "/oktJmlLeyYKBCWPNjHskDwAfjct.jpg",
        "order": 6
      },
      {
        "id": 3095,
        "name": "Gianni Russo",
        "character": "Carlo Rizzi",
        "profile_path": "/jfeGnQfXMzKXsuSPm9oTxm6FOuz.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5346fa840e0a265ffa001e20",
        "author": "futuretv",
        "content": "The Godfather Review by Al Carlson\r\n\r\nThe Godfather is a film considered by most to be one of the greatest ever made. From The American Film Institute to as voted by users on the Internet Movie Database (IMDB) it is consider to be one of the best. As a film that ranks as high as other masterpieces including Citizen Kane, Pulp Fiction and 12 Angry Men, The Godfather is an except…",
        "rating": 10.0,
        "created_at": "2014-04-10"
      },
      {
        "id": "62d5ea2fe93e95095cbddefe",
        "author": "crastana",
        "content": "The best movie ever...\r\nA masterpiece by the young and talented Francis Ford Coppola, about a Mob family and their drama, the story telling is perfect, the acting good, sometimes a little over the top in the case of Thalia Shire (the sister of the director)\r\n\r\nThe 70's were the best years for Hollywood.",
        "rating": 10.0,
        "created_at": "2022-07-18"
      }
    ],
    "similar": []
  },
  {
    "id": 807,
    "tmdb_id": 807,
    "title": "Se7en",
    "original_title": "Se7en",
    "overview": "Two homicide detectives are on a desperate hunt for a serial killer whose crimes are based on the \"seven deadly sins\" in this dark and haunting film that takes viewers from the tortured remains of one victim to the next. The seasoned Det. Somerset researches each sin in an effort to get inside the killer's mind, while his novice partner, Mills, scoffs at his efforts to unravel the case.",
    "poster_path": "/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg",
    "backdrop_path": "/jwBs4djVIe9Kz3Vu9rsI9aEEKWU.jpg",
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
    "budget": 33000000,
    "revenue": 327311859,
    "status": "Released",
    "tagline": "Gluttony. Greed. Sloth. Envy. Wrath. Pride. Lust.",
    "imdb_id": "tt0114369",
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
        "id": 192,
        "name": "Morgan Freeman",
        "character": "Somerset",
        "profile_path": "/jPsLqiYGSofU4s6BjrxnefMfabb.jpg",
        "order": 0
      },
      {
        "id": 287,
        "name": "Brad Pitt",
        "character": "Mills",
        "profile_path": "/8xILyan6Oq4ExyG3doASX7EcGbS.jpg",
        "order": 1
      },
      {
        "id": 12052,
        "name": "Gwyneth Paltrow",
        "character": "Tracy",
        "profile_path": "/r4wbWWEEjmtRFZ0GU10XbLTgp47.jpg",
        "order": 2
      },
      {
        "id": 12055,
        "name": "John Cassini",
        "character": "Officer Davis",
        "profile_path": "/kn2Rtn0I8ivCR7ydZTY74XUBh1K.jpg",
        "order": 3
      },
      {
        "id": 30487,
        "name": "Peter Crombie",
        "character": "Dr. O'Neill",
        "profile_path": "/pMvhE1wwQo3eTSp4vwq8Hb22CwN.jpg",
        "order": 4
      },
      {
        "id": 38951,
        "name": "Reg E. Cathey",
        "character": "Dr. Santiago",
        "profile_path": "/cgyJJQUdbK4S7ihkL9hgIIwutk3.jpg",
        "order": 5
      },
      {
        "id": 8655,
        "name": "R. Lee Ermey",
        "character": "Police Captain",
        "profile_path": "/aXFJlEGHlQT7bwxkKwq6Sx7PeEp.jpg",
        "order": 6
      },
      {
        "id": 12054,
        "name": "Daniel Zacapa",
        "character": "Detective Taylor at First Murder",
        "profile_path": "/85Ve9cyC2RG3cY20HHv1JrtMqdC.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5e95198ddb72c00019acbfc3",
        "author": "John Chard",
        "content": "He's experienced about as much pain and suffering as anyone I've encountered, give or take, and he still has Hell to look forward to. \r\n \r\n\"Warning: Spoilers\"\r\n \r\nSeven is directed by David Fincher and written by Andrew Kevin Walker. It stars Morgan Freeman, Brad Pitt, Gwyneth Paltrow, Kevin Spacey and R. Lee Ermey. Music is scored by Howard Shore and cinematography by Darius K…",
        "rating": 10.0,
        "created_at": "2020-04-14"
      },
      {
        "id": "5f99b92323bcf400361b2e97",
        "author": "Repo Jack",
        "content": "Se7en put David Fincher on the map with this uber-creepy mystery thriller. The crime scenes are so grisly Seven is often ranked with top horror movies. And the ending -- hoo boy. One of the best twists in modern movie history.",
        "rating": 10.0,
        "created_at": "2020-10-28"
      }
    ],
    "similar": []
  },
  {
    "id": 550,
    "tmdb_id": 550,
    "title": "Fight Club",
    "original_title": "Fight Club",
    "overview": "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground \"fight clubs\" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.",
    "poster_path": "/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg",
    "backdrop_path": "/c6OLXfKAk5BKeR6broC8pYiCquX.jpg",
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
    "budget": 63000000,
    "revenue": 100853753,
    "status": "Released",
    "tagline": "Mischief. Mayhem. Soap.",
    "imdb_id": "tt0137523",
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
        "id": 819,
        "name": "Edward Norton",
        "character": "Narrator",
        "profile_path": "/8nytsqL59SFJTVYVrN72k6qkGgJ.jpg",
        "order": 0
      },
      {
        "id": 287,
        "name": "Brad Pitt",
        "character": "Tyler Durden",
        "profile_path": "/8xILyan6Oq4ExyG3doASX7EcGbS.jpg",
        "order": 1
      },
      {
        "id": 1283,
        "name": "Helena Bonham Carter",
        "character": "Marla Singer",
        "profile_path": "/hJMbNSPJ2PCahsP3rNEU39C8GWU.jpg",
        "order": 2
      },
      {
        "id": 7470,
        "name": "Meat Loaf",
        "character": "Robert Paulson",
        "profile_path": "/1zkohpaG3my4qQAZGVgzgPuXwZ6.jpg",
        "order": 3
      },
      {
        "id": 7499,
        "name": "Jared Leto",
        "character": "Angel Face",
        "profile_path": "/ca3x0OfIKbJppZh8S1Alx3GfUZO.jpg",
        "order": 4
      },
      {
        "id": 7471,
        "name": "Zach Grenier",
        "character": "Richard Chesler (Regional Manager)",
        "profile_path": "/fSyQKZO39sUsqY283GXiScOg3Hi.jpg",
        "order": 5
      },
      {
        "id": 7497,
        "name": "Holt McCallany",
        "character": "The Mechanic",
        "profile_path": "/b1FEXFQ8ZnvXhVrMqCv5mTJ8aW3.jpg",
        "order": 6
      },
      {
        "id": 7498,
        "name": "Eion Bailey",
        "character": "Ricky",
        "profile_path": "/3DW13W47cKk4LQZwS4EvRaNBoVu.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5b1c13b9c3a36848f2026384",
        "author": "Goddard",
        "content": "Pretty awesome movie.  It shows what one crazy person can convince other crazy people to do.  Everyone needs something to believe in.  I recommend Jesus Christ, but they want Tyler Durden.",
        "rating": null,
        "created_at": "2018-06-09"
      },
      {
        "id": "5b3e1ba1925141144c007f17",
        "author": "Brett Pascoe",
        "content": "In my top 5 of all time favourite movies. Great story line and a movie you can watch over and over again.",
        "rating": 9.0,
        "created_at": "2018-07-05"
      }
    ],
    "similar": []
  },
  {
    "id": 244786,
    "tmdb_id": 244786,
    "title": "Whiplash",
    "original_title": "Whiplash",
    "overview": "Under the direction of a ruthless instructor, a talented young drummer begins to pursue perfection at any cost, even his humanity.",
    "poster_path": "/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    "backdrop_path": "/fRGxZuo7jJUWQsVg9PREb98Aclp.jpg",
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
    "budget": 3300000,
    "revenue": 50307484,
    "status": "Released",
    "tagline": "Do your best, he said…",
    "imdb_id": "tt2582802",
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
        "id": 996701,
        "name": "Miles Teller",
        "character": "Andrew",
        "profile_path": "/aNXCuzvek1uLhI7TzCFNQ4E1MYJ.jpg",
        "order": 0
      },
      {
        "id": 18999,
        "name": "J.K. Simmons",
        "character": "Fletcher",
        "profile_path": "/ScmKoJ9eiSUOthAt1PDNLi8Fkw.jpg",
        "order": 1
      },
      {
        "id": 781,
        "name": "Paul Reiser",
        "character": "Jim",
        "profile_path": "/rGryzG00uSk8LsidacSBXVgo3iv.jpg",
        "order": 2
      },
      {
        "id": 129104,
        "name": "Melissa Benoist",
        "character": "Nicole",
        "profile_path": "/fUPIkDDVmyZPejPu67HyfdDar9W.jpg",
        "order": 3
      },
      {
        "id": 970216,
        "name": "Austin Stowell",
        "character": "Ryan",
        "profile_path": "/At09XQpVXnChgedNsxu4ceR5W9i.jpg",
        "order": 4
      },
      {
        "id": 1451540,
        "name": "Nate Lang",
        "character": "Carl",
        "profile_path": "/6TC0gKxJIttIhXLnCttANV9gd1G.jpg",
        "order": 5
      },
      {
        "id": 15824,
        "name": "Chris Mulkey",
        "character": "Uncle Frank",
        "profile_path": "/51SbuIbzmpbDYtv5gvcqB9Ysu91.jpg",
        "order": 6
      },
      {
        "id": 53454,
        "name": "Damon Gupton",
        "character": "Mr. Kramer",
        "profile_path": "/cGLo2i8ghhq5wVkKDlAw3o4Pa36.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "54c82e03c3a36870ba000a3d",
        "author": "MJM",
        "content": "DISGUSTING NONSENSE...\r\n\r\n*** This review may contain spoilers ***\r\n\r\nI find it very sad that so many people - including so-called professional reviewers - have rated this crap so highly. I did not walk out (although I was greatly tempted to do so) but saw it to the end. A total waste of time.\r\n\r\nHere's what might spoil it for you, should you believe the BS that's being spread …",
        "rating": null,
        "created_at": "2015-01-28"
      },
      {
        "id": "56ab260cc3a3681c54001f8a",
        "author": "Andres Gomez",
        "content": "Fantastic movie with a good cast with an impressive Miles Teller and a yet even more impressive J.K. Simmons. Decent script, great directing, selection of the repertoire and performances.\r\n\r\nJust sit down, get a good audio system and enjoy one of the best movies of the 2010s.",
        "rating": 9.0,
        "created_at": "2016-01-29"
      }
    ],
    "similar": []
  },
  {
    "id": 329865,
    "tmdb_id": 329865,
    "title": "Arrival",
    "original_title": "Arrival",
    "overview": "Taking place after alien crafts land around the world, an expert linguist is recruited by the military to determine whether they come in peace or are a threat.",
    "poster_path": "/pEzNVQfdzYDzVK0XqxERIw2x2se.jpg",
    "backdrop_path": "/8MUZz7oPXQftFTslZpRP3CVMOoq.jpg",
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
    "budget": 47000000,
    "revenue": 203388186,
    "status": "Released",
    "tagline": "Why are they here?",
    "imdb_id": "tt2543164",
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
        "id": 9273,
        "name": "Amy Adams",
        "character": "Louise Banks",
        "profile_path": "/gn0K6c6d1L6qQrRc86iL8uyIqiF.jpg",
        "order": 0
      },
      {
        "id": 17604,
        "name": "Jeremy Renner",
        "character": "Ian Donnelly",
        "profile_path": "/yB84D1neTYXfWBaV0QOE9RF2VCu.jpg",
        "order": 1
      },
      {
        "id": 2178,
        "name": "Forest Whitaker",
        "character": "Colonel Weber",
        "profile_path": "/4w7l5JUwnwFNBy7J93ZwYN1nihm.jpg",
        "order": 2
      },
      {
        "id": 72873,
        "name": "Michael Stuhlbarg",
        "character": "Agent Halpern",
        "profile_path": "/aYB3SQm3h6ZyAdlbGyiNfakjx56.jpg",
        "order": 3
      },
      {
        "id": 225411,
        "name": "Mark O'Brien",
        "character": "Captain Marks",
        "profile_path": "/8ckgltvlife4BBJcBpHEQWXfQ9p.jpg",
        "order": 4
      },
      {
        "id": 21629,
        "name": "Tzi Ma",
        "character": "General Shang",
        "profile_path": "/x4fz0LCIiBNGdil3nBYO22W7QJ0.jpg",
        "order": 5
      },
      {
        "id": 1646444,
        "name": "Abigail Pniowsky",
        "character": "8-Year-Old Hannah",
        "profile_path": "/eFjFSNghr04PT6eBHzqLCvCUiXm.jpg",
        "order": 6
      },
      {
        "id": 1522166,
        "name": "Julia Scarlett Dan",
        "character": "12-Year-Old Hannah",
        "profile_path": "/5keIOToJhdil2uaTOXq5JX4e3OR.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "584312a4925141676400049c",
        "author": "Smashing UK Productions",
        "content": "Prior to approaching this film, a word of warning that it is what many like to call a \"thinking person's sci-fi\". If you're going to watch this, I beg that you dedicate your utmost attention to it, as it is truly one rewarding experiences, one of the smartest, most well-constructed science fiction marvels of recent years. 'Arrival' is Villeneuve's magnum opus.\r\n\r\nFirstly, to pu…",
        "rating": null,
        "created_at": "2016-12-03"
      },
      {
        "id": "5844cdd89251416a7400fc24",
        "author": "Gimly",
        "content": "Denis Villenueve offers a great film, but one that is exactly what the trailer put forth, this is not a Sci-Fi War film waiting to happen, or a modern-day horror. It's a character-driven piece about politics, life, humanity and communication.\r\n\r\n_Final rating:★★★½ - I strongly recommend you make the time._",
        "rating": 7.0,
        "created_at": "2016-12-05"
      }
    ],
    "similar": []
  },
  {
    "id": 447332,
    "tmdb_id": 447332,
    "title": "A Quiet Place",
    "original_title": "A Quiet Place",
    "overview": "A family is forced to live in silence while hiding from creatures that hunt by sound.",
    "poster_path": "/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    "backdrop_path": "/nHRUtBwFNnNN70vcQ7lAsjc2T6S.jpg",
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
    "budget": 17000000,
    "revenue": 340955294,
    "status": "Released",
    "tagline": "If they hear you, they hunt you.",
    "imdb_id": "tt6644200",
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
        "id": 5081,
        "name": "Emily Blunt",
        "character": "Evelyn Abbott",
        "profile_path": "/5nCSG5TL1bP1geD8aaBfaLnLLCD.jpg",
        "order": 0
      },
      {
        "id": 17697,
        "name": "John Krasinski",
        "character": "Lee Abbott",
        "profile_path": "/pmVGDb6Yl6OyFcHVGbu1EYNfyFK.jpg",
        "order": 1
      },
      {
        "id": 1815539,
        "name": "Millicent Simmonds",
        "character": "Regan Abbott",
        "profile_path": "/clNmG7JlsI5qZTVjYoXiGZ3Pvbq.jpg",
        "order": 2
      },
      {
        "id": 1590759,
        "name": "Noah Jupe",
        "character": "Marcus Abbott",
        "profile_path": "/xbswZN0SHgeCbyo5GQ0xfZKH3vs.jpg",
        "order": 3
      },
      {
        "id": 1924769,
        "name": "Cade Woodward",
        "character": "Beau Abbott",
        "profile_path": "/6tXfrNe9ilHeAby6Eg5tNvq5MGY.jpg",
        "order": 4
      },
      {
        "id": 169920,
        "name": "Leon Russom",
        "character": "Man in the Woods",
        "profile_path": "/lLBJc5ThJEMafNUlsQyYQ7x1efg.jpg",
        "order": 5
      },
      {
        "id": 1496368,
        "name": "Rhoda Pell",
        "character": "Old Man's Dead Wife (uncredited)",
        "profile_path": "/bpZOS9oDeawi9zveJ3Gzw5P5A3j.jpg",
        "order": 6
      }
    ],
    "reviews": [
      {
        "id": "5ae1b72092514124bb00d195",
        "author": "Devin G. Squire",
        "content": "This review contains **spoilers**.\r\nSo let’s First get this out of The way I’ve never been more frustrated, by people eating popcorn, fidgeting, & Coming in late. \r\n\r\nAnyways form the very start I had so many questions, how’d they get here? Where’d the Monster come from? Etc. And by the end I have no answers and even more questions. Are they gonna survive and kill all the Monst…",
        "rating": 8.0,
        "created_at": "2018-04-26"
      },
      {
        "id": "5af2664ac3a36855ac00755a",
        "author": "Leno",
        "content": "**_No important spoilers here_**\r\n\r\nIn a **dystopic future**, the humanity has been severely smitten by strange blind creatures that feast on living flesh, both human and animal. In spite of being blind, the creatures have a super hearing and can identify sounds from far away. The creatures are nearly indestructible and very effective killers, and once they hear you, you are mo…",
        "rating": 8.0,
        "created_at": "2018-05-09"
      }
    ],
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
    "budget": 30000000,
    "revenue": 174600318,
    "status": "Released",
    "tagline": "A murder case of Madam D. with enormous wealth and the most outrageous events surrounding her sudden death!",
    "imdb_id": "tt2278388",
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
        "id": 5469,
        "name": "Ralph Fiennes",
        "character": "M. Gustave",
        "profile_path": "/tJr9GcmGNHhLVVEH3i7QYbj6hBi.jpg",
        "order": 0
      },
      {
        "id": 1164,
        "name": "F. Murray Abraham",
        "character": "Mr. Moustafa",
        "profile_path": "/p2RYVGdrcP0m70BkkiKcwyrDeim.jpg",
        "order": 1
      },
      {
        "id": 1291350,
        "name": "Tony Revolori",
        "character": "Zero",
        "profile_path": "/tSF6XmXDikrKZbFUeoDnafXxKjT.jpg",
        "order": 2
      },
      {
        "id": 3490,
        "name": "Adrien Brody",
        "character": "Dmitri",
        "profile_path": "/1dBItgLFBNGEXnI48VvnnN2vFaX.jpg",
        "order": 3
      },
      {
        "id": 5293,
        "name": "Willem Dafoe",
        "character": "Jopling",
        "profile_path": "/ui8e4sgZAwMPi3hzEO53jyBJF9B.jpg",
        "order": 4
      },
      {
        "id": 8789,
        "name": "Mathieu Amalric",
        "character": "Serge X.",
        "profile_path": "/fMhfoTbjlXQy2Iojp7oYx49hLQl.jpg",
        "order": 5
      },
      {
        "id": 4785,
        "name": "Jeff Goldblum",
        "character": "Deputy Kovacs",
        "profile_path": "/ceSmXnD0FUSTaq2WIrnZu9caL0t.jpg",
        "order": 6
      },
      {
        "id": 1037,
        "name": "Harvey Keitel",
        "character": "Ludwig",
        "profile_path": "/7P30hza1neYWW3r7rSQOC736K2Z.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "55cf28839251412e5100393f",
        "author": "Andres Gomez",
        "content": "Yet another well crafter Wes Anderson's movie. Fiennes and Revolori perform well and the amount of well known actors and actresses is incredible but we have seen similar ways and scripts in his previous movies.\r\n\r\nIt's entertaining, though.",
        "rating": 7.0,
        "created_at": "2015-08-15"
      },
      {
        "id": "5b0ae8550e0a260dad009f7d",
        "author": "CRCulver",
        "content": "Wes Anderson's THE GRAND BUDAPEST HOTEL is the director's celebration of Central Europe culture and fashion in the years between the World Wars, and an elegy for what was lost with the rise of fascism and communism. Set in 1932 in a fictional country called Zubrowka, the streets, military regalia and (ersatz) German names we are shown could have come from anywhere between Germa…",
        "rating": 6.0,
        "created_at": "2018-05-27"
      }
    ],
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
