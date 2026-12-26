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

export const MOCK_HERO_IDS: number[] = [1003596, 1170608, 1457866, 1579433, 1562642, 1145110, 1368337, 969681]
export const MOCK_TRENDING_IDS: number[] = [1003596, 1170608, 1457866, 1579433, 1562642, 1145110, 1368337, 969681, 940009, 1421903, 1313587, 1585239, 1260649, 791523, 1400940, 1339713, 1423191, 1623160, 1437696, 1117898, 1286656, 656908]
export const MOCK_NOW_PLAYING_IDS: number[] = [1003596, 1170608, 969681, 940009, 1457866, 1623160, 1145110, 1620334, 693134, 1584720, 438631, 1300968, 1260649, 656908, 1117898, 687163, 1400940, 1286656, 1480276, 1567605, 791523, 1765072, 1515392, 1585239]
export const MOCK_POPULAR_IDS: number[] = [1003596, 1170608, 969681, 940009, 1457866, 771, 1623160, 1368337, 1145110, 1620334, 693134, 1584720, 438631, 1300968, 1003598, 755898, 1260649, 299536, 656908, 1117898]
export const MOCK_UPCOMING_IDS: number[] = [1003596, 969681, 1145110, 1260649, 656908, 1117898, 1286656, 1480276, 791523, 1765072, 1585239, 1300926, 1421903, 1381273, 1422041, 1204680, 1458099, 1377237, 1400336, 1408207, 1401459, 1124, 1391239, 1195803]
export const MOCK_TOP_RATED_IDS: number[] = [1560520, 980431, 1007757, 1632181, 1311031, 278, 1621552, 238, 687163, 389, 240, 424, 1218925, 155, 129, 1232449, 936075, 122]

export const MOCK_MOVIES: MovieDetail[] = [
  {
    "id": 1003596,
    "tmdb_id": 1003596,
    "title": "Avengers: Doomsday",
    "original_title": "Avengers: Doomsday",
    "overview": "Beloved heroes from three distinct universes are set on a deadly collision course and face an existential threat unlike anything they've ever encountered.",
    "poster_path": "/3DSrNTHvf7Kiaz6yCqx1665pm9T.jpg",
    "backdrop_path": "/tXNt66khUBZcusc22INKCeGRr4l.jpg",
    "release_date": "2026-12-16",
    "vote_average": 6.6,
    "vote_count": 1367,
    "popularity": 1120.1,
    "genre_ids": [
      878,
      28,
      12
    ],
    "genre_names": [
      "Science Fiction",
      "Action",
      "Adventure"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 152,
    "budget": 400000000,
    "revenue": 1253039013,
    "status": "Released",
    "tagline": "Meet your doom.",
    "imdb_id": "tt21357150",
    "original_language": "en",
    "production_companies": [
      {
        "id": 420,
        "name": "Marvel Studios",
        "logo_path": "/mIkZDuulwMPzESbzF9lg3rD8CcO.png"
      },
      {
        "id": 176762,
        "name": "Kevin Feige Productions",
        "logo_path": null
      },
      {
        "id": 106544,
        "name": "AGBO",
        "logo_path": "/psd84iF7PTGrKf4yFOStKj8JbAh.png"
      }
    ],
    "director": "Joe Russo",
    "trailer_key": "irVNGjRFZGk",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3223,
        "name": "Robert Downey Jr.",
        "character": "Victor von Doom",
        "profile_path": "/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg",
        "order": 0
      },
      {
        "id": 16828,
        "name": "Chris Evans",
        "character": "Steve Rogers",
        "profile_path": "/3bOGNsHlrswhyW79uvIHH1V43JI.jpg",
        "order": 1
      },
      {
        "id": 74568,
        "name": "Chris Hemsworth",
        "character": "Thor",
        "profile_path": "/piQGdoIQOF3C1EI5cbYZLAW1gfj.jpg",
        "order": 2
      },
      {
        "id": 1253360,
        "name": "Pedro Pascal",
        "character": "Reed Richards / Mr. Fantastic",
        "profile_path": "/oKcMbVn0NJTNzQt0ClKKvVXkm60.jpg",
        "order": 3
      },
      {
        "id": 22226,
        "name": "Paul Rudd",
        "character": "Scott Lang / Ant-Man",
        "profile_path": "/6jtwNOLKy0LdsRAKwZqgYMAfd5n.jpg",
        "order": 4
      },
      {
        "id": 53650,
        "name": "Anthony Mackie",
        "character": "Sam Wilson / Captain America",
        "profile_path": "/vecvTm7SimizluJkyIwBxeLbvRm.jpg",
        "order": 5
      },
      {
        "id": 1373737,
        "name": "Florence Pugh",
        "character": "Yelena Belova",
        "profile_path": "/qqDsryavx9rwSMhDAxW6OC7oNQg.jpg",
        "order": 6
      },
      {
        "id": 556356,
        "name": "Vanessa Kirby",
        "character": "Sue Storm / Invisible Woman",
        "profile_path": "/a8a9U00KL2JJkkekzhNnueIGKKF.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b231998f7bc68c82740aa58",
        "author": "Chris Sawin",
        "content": "If *Avengers: Infinity War* and *Avengers: Endgame* are viewed as Dr. Frankenstein, then *Avengers: Doomsday* is Frankenstein’s Monster. *Doomsday* is killing off beloved characters and destroying universes with Dr. Doom at the helm deciding who and what survives. What he is building feels like a blatant metaphor for where the MCU is headed: steamrolling the majority of the pas…",
        "rating": 7.0,
        "created_at": "2026-12-16"
      },
      {
        "id": "6b23b1ff25b374678030de65",
        "author": "ianrathbone",
        "content": "#filmreviewhaiku\r\n\r\nToo big to get right / With Infinity War's tools / Less heart than it should\r\n\r\nThe film got going straight away with no messing around. Cameos from the past, and this is certainly the start of a truly cinematic culmination of the last 26 years of Marvel movies. It's a hard task with unmerciful expectations at stake. How do you give everyone their screen tim…",
        "rating": 5.0,
        "created_at": "2026-12-17"
      }
    ],
    "similar": []
  },
  {
    "id": 1170608,
    "tmdb_id": 1170608,
    "title": "Dune: Part Three",
    "original_title": "Dune: Part Three",
    "overview": "Nearly two decades after he seized control of the Imperium, Paul Atreides is now a ruthless Emperor, and must face the consequences of his reign as old allies return, terrifying new threats emerge, and betrayal lurks in every shadow. Haunted by visions of Imperial collapse and the reappearance of his long-lost love, Paul is drawn into a sweeping conspiracy, with Chani at the heart of its unfolding mystery. As enemies close in, Paul must confront the true cost of power and the fate of those he loves the most.",
    "poster_path": "/d43fvHQsIMa4kpyhKXw0haEJIvI.jpg",
    "backdrop_path": "/Ab0xvjvnZIbqKUItfX08jf1qH17.jpg",
    "release_date": "2026-12-15",
    "vote_average": 7.4,
    "vote_count": 760,
    "popularity": 329.9,
    "genre_ids": [
      878,
      18,
      28
    ],
    "genre_names": [
      "Science Fiction",
      "Drama",
      "Action"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 28,
        "name": "Action"
      }
    ],
    "runtime": 151,
    "budget": 250000000,
    "revenue": 251672876,
    "status": "Released",
    "tagline": "The epic conclusion.",
    "imdb_id": "tt31378509",
    "original_language": "en",
    "production_companies": [
      {
        "id": 923,
        "name": "Legendary Pictures",
        "logo_path": "/5UQsZrfbfG2dYJbx8DxfoTr2Bvu.png"
      },
      {
        "id": 6736,
        "name": "Image Nation Studios",
        "logo_path": "/cD0sxmCrppVSInHrOJn7B1dSFlm.png"
      }
    ],
    "director": "Denis Villeneuve",
    "trailer_key": "NdvqHc56lE0",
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
        "id": 117642,
        "name": "Jason Momoa",
        "character": "Hayt / Duncan Idaho",
        "profile_path": "/rsdpJXHtKDq4oAlWQyF01N4neBV.jpg",
        "order": 2
      },
      {
        "id": 1373737,
        "name": "Florence Pugh",
        "character": "Empress Irulan",
        "profile_path": "/qqDsryavx9rwSMhDAxW6OC7oNQg.jpg",
        "order": 3
      },
      {
        "id": 1397778,
        "name": "Anya Taylor-Joy",
        "character": "Alia Atreides",
        "profile_path": "/qYNofOjlRke2MlJVihmJmEdQI4v.jpg",
        "order": 4
      },
      {
        "id": 11288,
        "name": "Robert Pattinson",
        "character": "Scytale",
        "profile_path": "/aQr7LOIBe15krp0SMbtKAEVUGrT.jpg",
        "order": 5
      },
      {
        "id": 1406066,
        "name": "Dave Whitehead",
        "character": "Guild Navigator (voice)",
        "profile_path": "/gz9c12TKVvIyAxnDZXic6JGxoVg.jpg",
        "order": 6
      },
      {
        "id": 4070075,
        "name": "Ida Brooke",
        "character": "Ghanima",
        "profile_path": "/e9kGzuYnYRMvRcPo0tBmIV2Phhy.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b1b04d31cea7e06cf74875f",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://movieswetextedabout.com/dune-part-three-movie-review-denis-villeneuve-closes-his-trilogy-with-its-boldest-chapter/\r\n\r\nRating: A-\r\n\r\nDUNE: PART THREE might be the weakest installment of Denis Villeneuve’s sci-fi epic saga, but it’s still a remarkable blockbuster from a filmmaker who refuses to play it safe. Watching the trilogy’s hero become th…",
        "rating": 8.0,
        "created_at": "2026-12-10"
      },
      {
        "id": "6b220177286557222c8e1547",
        "author": "Harish Napa Janakiraman",
        "content": "The science fiction epic brings Denis Villeneuve's trilogy to a grand, visually staggering close, jumping eighteen years forward as Paul Atreides rules a war torn cosmos haunted by the consequences of his rise. Denis Villeneuve's signature filmmaking style remains undeniable, delivering towering visual scale, meticulous world building, and awe inspiring set pieces that demand t…",
        "rating": 8.0,
        "created_at": "2026-12-16"
      }
    ],
    "similar": []
  },
  {
    "id": 1457866,
    "tmdb_id": 1457866,
    "title": "THE FURTHER MIS-ADVENTURES OF CLIFF BOOTH",
    "original_title": "THE FURTHER MIS-ADVENTURES OF CLIFF BOOTH",
    "overview": "Eight years after the events of Once Upon a Time in... Hollywood, Cliff Booth returns to a changing Los Angeles. Now working as a fixer in the shadows of the Hollywood studio system, Cliff finds himself entangled in a dangerous web of secrets, crimes and betrayals that will test everything he knows about loyalty and survival.",
    "poster_path": "/thX8Rs7nfgmPHfCgjoFuRovy49l.jpg",
    "backdrop_path": "/mvq0BxiAkkoYo1lLJ5rS6rssqll.jpg",
    "release_date": "2026-11-24",
    "vote_average": 7.4,
    "vote_count": 258,
    "popularity": 196.9,
    "genre_ids": [
      35,
      18,
      80
    ],
    "genre_names": [
      "Comedy",
      "Drama",
      "Crime"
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
        "id": 80,
        "name": "Crime"
      }
    ],
    "runtime": 143,
    "budget": 200000000,
    "revenue": 0,
    "status": "Released",
    "tagline": "Penniless, pitiless... principled.",
    "imdb_id": "tt36408401",
    "original_language": "en",
    "production_companies": [
      {
        "id": 178464,
        "name": "Netflix",
        "logo_path": "/tyHnxjQJLH6h4iDQKhN5iqebWmX.png"
      },
      {
        "id": 81,
        "name": "Plan B Entertainment",
        "logo_path": "/8wOfUhA7vwU2gbPjQy7Vv3EiF0o.png"
      },
      {
        "id": 5,
        "name": "Columbia Pictures",
        "logo_path": "/71BqEFAF4V3qjjMPCpLuyJFB9A.png"
      }
    ],
    "director": "David Fincher",
    "trailer_key": "RjEZaUBbUvU",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 287,
        "name": "Brad Pitt",
        "character": "Cliff Booth",
        "profile_path": "/8xILyan6Oq4ExyG3doASX7EcGbS.jpg",
        "order": 0
      },
      {
        "id": 1133349,
        "name": "Elizabeth Debicki",
        "character": "Karen Crosby",
        "profile_path": "/rQfaJSFkOWDrANc1G6liK9O4wy3.jpg",
        "order": 1
      },
      {
        "id": 1894,
        "name": "Scott Caan",
        "character": "Charlie Peters",
        "profile_path": "/67V8YrMglGzvuTOZGpqygDhNK1z.jpg",
        "order": 2
      },
      {
        "id": 1639847,
        "name": "Yahya Abdul-Mateen II",
        "character": "Hot Rod Harrison",
        "profile_path": "/aBDebGZs2pAucyaK4EhHVJGm0Xu.jpg",
        "order": 3
      },
      {
        "id": 17832,
        "name": "Carla Gugino",
        "character": "Toni Becka",
        "profile_path": "/xKPwDM7wIxi9RghhTJRDWgbkz25.jpg",
        "order": 4
      },
      {
        "id": 27811,
        "name": "Peter Weller",
        "character": "Gus Booth",
        "profile_path": "/ok3XJSPL1VFS2bYY2Y34V3qPbP6.jpg",
        "order": 5
      },
      {
        "id": 4946987,
        "name": "Matt Groove",
        "character": "Eddie Verdusco",
        "profile_path": "/hXRrRlaGVJoTZJhc91EgqaejO7X.jpg",
        "order": 6
      },
      {
        "id": 1437828,
        "name": "JB Tadena",
        "character": "Fernando Verdusco",
        "profile_path": "/s8lHuO8F75rWxI0RCS9wfb56mON.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b0ad2ef8b988bde25615c78",
        "author": "CinemaSerf",
        "content": "\"Cliff\" (Brad Pitt) has seen his best days as an Hollywood stuntman ebb away and so now he makes a living as a small-time enforcer, cinema projectionist and barman whilst living with his elderly dad (Peter Weller). Unexpectedly, he gets a call from his agent sending him to see \"Crosby\" (Elizabeth Debicki) who wants him to do some work with action star \"Charlie Peters\" (Scott Ca…",
        "rating": 6.0,
        "created_at": "2026-11-28"
      },
      {
        "id": "6b2ebb7d3fefd89bd0c889d6",
        "author": "rokusan",
        "content": "Funny and entertaining. Is the script any good? As fara as I can say it is. It contains action, surprises and the laid back vibe that goes with the age of the story.\r\n\r\nSad to say that the poster is the spitting image of Sam Rockwell.",
        "rating": 8.0,
        "created_at": "2026-12-25"
      }
    ],
    "similar": []
  },
  {
    "id": 1579433,
    "tmdb_id": 1579433,
    "title": "Mission: Cross 2",
    "original_title": "크로스 2",
    "overview": "Just as life returns to normal, a secret mission hits a former agent-turned-househusband and his detective wife: recover a lost Joseon royal treasure.",
    "poster_path": "/hENLQClvW3STH0OFD4ZnnDnHaiy.jpg",
    "backdrop_path": "/hzEDpvrYkhSzNhT6Y51JoHMUUjV.jpg",
    "release_date": "2026-12-25",
    "vote_average": 7.5,
    "vote_count": 6,
    "popularity": 40,
    "genre_ids": [
      28,
      35
    ],
    "genre_names": [
      "Action",
      "Comedy"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 35,
        "name": "Comedy"
      }
    ],
    "runtime": 113,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Teamwork, leveled up. The action couple returns.",
    "imdb_id": "tt38958590",
    "original_language": "ko",
    "production_companies": [
      {
        "id": 27133,
        "name": "Sanai Pictures",
        "logo_path": "/2hAfEWVO5JGBzHFjPHWFwPU9r55.png"
      },
      {
        "id": 91505,
        "name": "Plus M Entertainment",
        "logo_path": "/c6ggS6OO4tyEcgBQ7sHs67LDfES.png"
      },
      {
        "id": 223280,
        "name": "Obra Creative Inc.",
        "logo_path": "/1imop5u46tgF1oEuoEg6sutS99C.png"
      }
    ],
    "director": "Lee Myung-hoon",
    "trailer_key": "aDrr_NnPoAY",
    "trailer_name": "Mission: Cross 2 | Official Trailer | Netflix [ENG SUB]",
    "cast": [
      {
        "id": 68903,
        "name": "Hwang Jung-min",
        "character": "Kang-mu",
        "profile_path": "/hKF1uh0iEfuZlBE79CXPw415qyn.jpg",
        "order": 0
      },
      {
        "id": 37939,
        "name": "Yum Jung-ah",
        "character": "Mi-seon",
        "profile_path": "/5qIkgP0VcfF0YhO3bixzBtA1jH2.jpg",
        "order": 1
      },
      {
        "id": 1044800,
        "name": "Jeong Man-sik",
        "character": "Sang-ung",
        "profile_path": "/uW7hAs6t6ucVNpTBE5skFVHCoqx.jpg",
        "order": 2
      },
      {
        "id": 560081,
        "name": "Yoon Kyung-ho",
        "character": "In-hak",
        "profile_path": "/217cVZqyvJypi4OR1uvxoaJxvLm.jpg",
        "order": 3
      },
      {
        "id": 2240033,
        "name": "Im Sung-jae",
        "character": "Du-chil",
        "profile_path": "/ncRZs8msrPP3oS8KbZsvsXeq4VJ.jpg",
        "order": 4
      },
      {
        "id": 142425,
        "name": "Cha In-pyo",
        "character": "President",
        "profile_path": "/6jEKHfZLxB0KWur27iDZ7O1TQVK.jpg",
        "order": 5
      },
      {
        "id": 2003804,
        "name": "Kim Guk-hee",
        "character": "",
        "profile_path": "/vbcRnt6e81ZG2Hrqb10my8jK5jq.jpg",
        "order": 6
      },
      {
        "id": 2313835,
        "name": "Cha Rae-hyung",
        "character": "Hun-ki",
        "profile_path": "/bqChXxA6gkjhkxoZ5qxU8fbwas9.jpg",
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 1562642,
    "tmdb_id": 1562642,
    "title": "Ghost Soldier",
    "original_title": "Ghost Soldier",
    "overview": "Henry “Fitz” Fitzgerald has spent years living quietly off the grid, hiding from a past few people know anything about. But when a powerful foreign corporation moves into his hometown to seize his neighbors’ land for a massive payday, Fitz is forced to reveal who he really is: a former Special Forces soldier and advanced weapons developer. Armed with experimental technology, lethal combat skills, and an unwavering code of justice, Fitz wages a one-man war against an enemy that never saw him coming.",
    "poster_path": "/8Y4oJ5iUs3hgPcDB3SIEmsNYjZk.jpg",
    "backdrop_path": "/3yBbNsYEvhpC5IFTOie4muljvsI.jpg",
    "release_date": "2026-11-04",
    "vote_average": 8.2,
    "vote_count": 71,
    "popularity": 55.5,
    "genre_ids": [
      28,
      53
    ],
    "genre_names": [
      "Action",
      "Thriller"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 90,
    "budget": 18000000,
    "revenue": 17218429,
    "status": "Released",
    "tagline": "Heaven sent. Hell to pay.",
    "imdb_id": "tt38686316",
    "original_language": "en",
    "production_companies": [
      {
        "id": 5,
        "name": "Columbia Pictures",
        "logo_path": "/71BqEFAF4V3qjjMPCpLuyJFB9A.png"
      },
      {
        "id": 551,
        "name": "Mandalay Pictures",
        "logo_path": "/jSlzEZZ4Z1g7B2UExjZEIKsUvD9.png"
      },
      {
        "id": 130448,
        "name": "Project X Entertainment",
        "logo_path": "/yHWTTGKbOGZKUd1cp6l3uLyDeiv.png"
      }
    ],
    "director": "William Eubank",
    "trailer_key": "l0pTZqZWs-c",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 8767,
        "name": "Jim Caviezel",
        "character": "Fitz",
        "profile_path": "/3dwavYsGYA6zzzipfdLIHbudIZW.jpg",
        "order": 0
      },
      {
        "id": 2786277,
        "name": "Cameron Gayden",
        "character": "Jack Hernandez",
        "profile_path": "/isDyNqUb8e2EflIxvQ1z7ebwfev.jpg",
        "order": 1
      },
      {
        "id": 52442,
        "name": "Olivia Thirlby",
        "character": "Heidi",
        "profile_path": "/x9ZlUX617wi9li2TJ5UuYpHzPfN.jpg",
        "order": 2
      },
      {
        "id": 74242,
        "name": "Shea Whigham",
        "character": "Scott Peary",
        "profile_path": "/d3caK3l4UfbnzOxv95wLoFLZzMO.jpg",
        "order": 3
      },
      {
        "id": 1078613,
        "name": "Beau Knapp",
        "character": "Mirko",
        "profile_path": "/6OWe75RIFETlY3iqvTjswcXRc33.jpg",
        "order": 4
      },
      {
        "id": 11086,
        "name": "Michael Ironside",
        "character": "Garry",
        "profile_path": "/mzHmxtKcMJjDqWxKd67mKQJFW1B.jpg",
        "order": 5
      },
      {
        "id": 39520,
        "name": "Garret Dillahunt",
        "character": "Graves",
        "profile_path": "/7wHWTkIhre0j9L9CY2t5VVwg630.jpg",
        "order": 6
      },
      {
        "id": 5930965,
        "name": "Carlos Gómez",
        "character": "Javier Hernandez",
        "profile_path": null,
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b10c6271af9276a10296aaf",
        "author": "CinemaSerf",
        "content": "OK, so this won't be my most original of observations, but was Jason Statham just too busy? This is exactly the type of vehicle that you'd expect him to prop up - the one-man-army with a conscience and a military background type of thing, only this time we have the adequate but unremarkable Jim Caviezel instead. This one is all about the growing value of water rights that unlik…",
        "rating": 6.0,
        "created_at": "2026-12-03"
      }
    ],
    "similar": []
  },
  {
    "id": 1145110,
    "tmdb_id": 1145110,
    "title": "King",
    "original_title": "किंग",
    "overview": "Mentor and disciple embark on a perilous journey, pushing their survival skills to the limit against overwhelming odds and unforgiving environments.",
    "poster_path": "/mCeqj456ZX9ylpdgOfUAdffF8xM.jpg",
    "backdrop_path": "/tInyP783MTHruydmJMSo7mfag1U.jpg",
    "release_date": "2026-12-23",
    "vote_average": 7,
    "vote_count": 13,
    "popularity": 169.4,
    "genre_ids": [
      28,
      53
    ],
    "genre_names": [
      "Action",
      "Thriller"
    ],
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 197,
    "budget": 47000000,
    "revenue": 6962652,
    "status": "Released",
    "tagline": "In the world of KING, everyone has a game to play!",
    "imdb_id": "tt28228084",
    "original_language": "hi",
    "production_companies": [
      {
        "id": 2343,
        "name": "Red Chillies Entertainment",
        "logo_path": "/fkrlAFxgAtIHgYJGIQcDggeucKV.png"
      },
      {
        "id": 147147,
        "name": "Marflix Pictures",
        "logo_path": null
      }
    ],
    "director": "Siddharth Anand",
    "trailer_key": "ICA0FzFn1eE",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 35742,
        "name": "Shah Rukh Khan",
        "character": "King / Vijay",
        "profile_path": "/tKeQhSyXyzlzxNtxFq24iIvzXrC.jpg",
        "order": 0
      },
      {
        "id": 2543453,
        "name": "Suhana Khan",
        "character": "Mahek",
        "profile_path": "/iOwA7DenXjNqF9CpUnPoKeAZrRm.jpg",
        "order": 1
      },
      {
        "id": 53975,
        "name": "Deepika Padukone",
        "character": "Ginny",
        "profile_path": "/rzvvBQ0r6oiqDdzcsdTRB7jN4Rx.jpg",
        "order": 2
      },
      {
        "id": 72118,
        "name": "Anil Kapoor",
        "character": "Vikram Raizada",
        "profile_path": "/dwvnpiwg9m2zj0VHzlgzEotFl0G.jpg",
        "order": 3
      },
      {
        "id": 86014,
        "name": "Jackie Shroff",
        "character": "Papa Don",
        "profile_path": "/1UNJypgEyuihUW2avLLVYj76jie.jpg",
        "order": 4
      },
      {
        "id": 37233,
        "name": "Kareena Kapoor Khan",
        "character": "",
        "profile_path": "/kp9xnwDALUt6nuPBGuJHlvnxGnM.jpg",
        "order": 5
      },
      {
        "id": 35793,
        "name": "Abhishek Bachchan",
        "character": "Samar",
        "profile_path": "/cALtfAvfUtS0Luf8MZaSiLfFRwd.jpg",
        "order": 6
      },
      {
        "id": 35776,
        "name": "Rani Mukerji",
        "character": "Pooja",
        "profile_path": "/t82PAPb2ZGicWvHco72V2XEh0Lo.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b2cbbb4a848dced382ae2cc",
        "author": "Harish Napa Janakiraman",
        "content": "This sprawling action thriller arrives with massive anticipation, reuniting Shah Rukh Khan and director Siddharth Anand in a revenge drama about a jailed assassin and his young protégé. Unfortunately, the end result feels like a complete disappointment. The screenplay by Sujoy Ghosh, Siddharth Anand, and Suresh Nair is severely flawed, turning a straightforward story of betraya…",
        "rating": 5.0,
        "created_at": "2026-12-24"
      },
      {
        "id": "6b2e4bed9b9404a9de11dcef",
        "author": "muzamilbaloch",
        "content": "All time blockbuster. Very nice and family movie,must watch again again you'll enjoy a lot. King and her daughter played outstanding roles to blockbuster this movie and full of action and emotions movie. Love to watch ❤️",
        "rating": 10.0,
        "created_at": "2026-12-25"
      }
    ],
    "similar": []
  },
  {
    "id": 1368337,
    "tmdb_id": 1368337,
    "title": "The Odyssey",
    "original_title": "The Odyssey",
    "overview": "Odysseus, the legendary King of Ithaca, embarks on a long and perilous journey home following the Trojan War. Throughout his voyage, he is forced to confront the whims of gods, mythological monsters, and trials that stretch both his cunning and his humanity to the breaking point.",
    "poster_path": "/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg",
    "backdrop_path": "/iDiTY1wA35YWzTmXLTtqaxtN6tc.jpg",
    "release_date": "2026-07-15",
    "vote_average": 8,
    "vote_count": 6330,
    "popularity": 148.7,
    "genre_ids": [
      12,
      28,
      14
    ],
    "genre_names": [
      "Adventure",
      "Action",
      "Fantasy"
    ],
    "genres": [
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 14,
        "name": "Fantasy"
      }
    ],
    "runtime": 173,
    "budget": 250000000,
    "revenue": 1812328310,
    "status": "Released",
    "tagline": "Defy the gods.",
    "imdb_id": "tt33764258",
    "original_language": "en",
    "production_companies": [
      {
        "id": 33,
        "name": "Universal Pictures",
        "logo_path": "/8lvHyhjr8oUKOOy2dKXoALWKdp0.png"
      },
      {
        "id": 9996,
        "name": "Syncopy",
        "logo_path": "/3tvBqYsBhxWeHlu62SIJ1el93O7.png"
      }
    ],
    "director": "Christopher Nolan",
    "trailer_key": "Mzw2ttJD2qQ",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1892,
        "name": "Matt Damon",
        "character": "Odysseus",
        "profile_path": "/aCvBXTAR9B1qRjIRzMBYhhbm1fR.jpg",
        "order": 0
      },
      {
        "id": 1136406,
        "name": "Tom Holland",
        "character": "Telemachus",
        "profile_path": "/5OK84Wn1bIEIThFKcVoaN087mLj.jpg",
        "order": 1
      },
      {
        "id": 1813,
        "name": "Anne Hathaway",
        "character": "Penelope",
        "profile_path": "/s6tflSD20MGz04ZR2R1lZvhmC4Y.jpg",
        "order": 2
      },
      {
        "id": 11288,
        "name": "Robert Pattinson",
        "character": "Antinous",
        "profile_path": "/aQr7LOIBe15krp0SMbtKAEVUGrT.jpg",
        "order": 3
      },
      {
        "id": 1227717,
        "name": "Himesh Patel",
        "character": "Eurylochus",
        "profile_path": "/icqsXLmU0FxBGTv63kkA0GcrecO.jpg",
        "order": 4
      },
      {
        "id": 6885,
        "name": "Charlize Theron",
        "character": "Calypso",
        "profile_path": "/gd7ShD0yt4bsR2STeQ19KQ6hvXL.jpg",
        "order": 5
      },
      {
        "id": 5723,
        "name": "John Leguizamo",
        "character": "Eumaeus",
        "profile_path": "/kwYCdxTlDh9zauUCg4mp2XTCQTw.jpg",
        "order": 6
      },
      {
        "id": 1978406,
        "name": "Travis Scott",
        "character": "Bard",
        "profile_path": "/eBdm7HQS6lLGg4BocgfoJ5qB9yp.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6a55abb707cf27ca7fcf26ba",
        "author": "MovieGuys",
        "content": "Monty Python couldn't improve on this. Suffice to say, someone doesn't know their classical Greek history/mythology too well. They have excavated remains from the site of Troy and undertaken facial recreations. Would it surprise anyone to know they look Greek? Would it surprise anyone, too, to know the main figures of Homer's work, are described clearly, as Greek?\r\n\r\nUpsides in…",
        "rating": 4.0,
        "created_at": "2026-07-14"
      },
      {
        "id": "6a57bb188acab94fa30511d1",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://www.manuelsbento.com/the-odyssey-2026-christopher-nolans-most-faithful-epic-is-also-his-most-ambitious-one/\r\n\r\nRating: A+ (updated after second viewing)\r\n\r\nTHE ODYSSEY is a maximalist, deeply faithful adaptation of Homer's poem that somehow ends on a quiet, contemplative note despite everything it throws at you along the way. Completely unafra…",
        "rating": 10.0,
        "created_at": "2026-07-15"
      }
    ],
    "similar": []
  },
  {
    "id": 969681,
    "tmdb_id": 969681,
    "title": "Spider-Man: Brand New Day",
    "original_title": "Spider-Man: Brand New Day",
    "overview": "Fighting crime full-time as Spider-Man in a world that doesn't remember him—and the pressure of seeing his old friends move on without him—sparks a change in Peter Parker he may not have the power to control. But that transformation might also be the only thing that can stop a shocking new threat to the city and those he loves - a powerful villain no one can even see.",
    "poster_path": "/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg",
    "backdrop_path": "/subj7knTn4DeS6KS7qI66EQKe9i.jpg",
    "release_date": "2026-07-29",
    "vote_average": 8.4,
    "vote_count": 7889,
    "popularity": 245.2,
    "genre_ids": [
      878,
      28,
      12
    ],
    "genre_names": [
      "Science Fiction",
      "Action",
      "Adventure"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 145,
    "budget": 225000000,
    "revenue": 2541099782,
    "status": "Released",
    "tagline": "A brand new day starts now.",
    "imdb_id": "tt22084616",
    "original_language": "en",
    "production_companies": [
      {
        "id": 420,
        "name": "Marvel Studios",
        "logo_path": "/mIkZDuulwMPzESbzF9lg3rD8CcO.png"
      },
      {
        "id": 5,
        "name": "Columbia Pictures",
        "logo_path": "/71BqEFAF4V3qjjMPCpLuyJFB9A.png"
      },
      {
        "id": 84041,
        "name": "Pascal Pictures",
        "logo_path": "/nw4kyc29QRpNtFbdsBHkRSFavvt.png"
      }
    ],
    "director": "Destin Daniel Cretton",
    "trailer_key": "8TZMtslA3UY",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1136406,
        "name": "Tom Holland",
        "character": "Peter Parker / Spider-Man",
        "profile_path": "/5OK84Wn1bIEIThFKcVoaN087mLj.jpg",
        "order": 0
      },
      {
        "id": 1590797,
        "name": "Sadie Sink",
        "character": "Jean Grey",
        "profile_path": "/k7rP0YqnZfOy2UUDHfAsretHBnk.jpg",
        "order": 1
      },
      {
        "id": 2028037,
        "name": "Tramell Tillman",
        "character": "William 'Bill' Metzger",
        "profile_path": "/bEA15zMnkcXlRroYjKrFUWiiK7y.jpg",
        "order": 2
      },
      {
        "id": 505710,
        "name": "Zendaya",
        "character": "MJ",
        "profile_path": "/3WdOloHpjtjL96uVOhFRRCcYSwq.jpg",
        "order": 3
      },
      {
        "id": 1649152,
        "name": "Jacob Batalon",
        "character": "Ned Leeds",
        "profile_path": "/53YhaL4xw4Sb1ssoHkeSSBaO29c.jpg",
        "order": 4
      },
      {
        "id": 19498,
        "name": "Jon Bernthal",
        "character": "Frank Castle / Punisher",
        "profile_path": "/aSH27tGD4PJoCO54RQnARSSSIQy.jpg",
        "order": 5
      },
      {
        "id": 103,
        "name": "Mark Ruffalo",
        "character": "Bruce Banner / Hulk",
        "profile_path": "/iYzEb3Aaz294F9QwXjqwNfXjLiG.jpg",
        "order": 6
      },
      {
        "id": 1373737,
        "name": "Florence Pugh",
        "character": "Yelena Belova / Black Widow",
        "profile_path": "/qqDsryavx9rwSMhDAxW6OC7oNQg.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6a68a88e728b93dbab812337",
        "author": "Manuel São Bento",
        "content": "Rewatched for the Once Upon a Franchise podcast. Listen to the full episode here: https://open.spotify.com/episode/6s9YWME7LGyWLDIb9KeHM1?si=3KMIrZe9Tj-2A3k1EfIXVA\r\n\r\nRating: A\r\n\r\nSPIDER-MAN: BRAND NEW DAY had every excuse to become a bloated victory lap for the MCU’s biggest names, and instead it’s the most emotionally mature, personal Peter Parker story we’ve gotten yet. It u…",
        "rating": 9.0,
        "created_at": "2026-07-28"
      },
      {
        "id": "6a6bb36be055bb37bb4796ee",
        "author": "nkuk",
        "content": "The name \"Brand New Day\" is very much a misnomer, there is nothing new in this film, you've seen it all before.\r\n\r\nThe film REALLY drags, is boring and I zoned out multiple times, the film didn't hold my attention at all. It feels like its twice the length of its runtime it goes on, and on, and on, and on.\r\n\r\nI think that Spiderman worked better when it was separate from the MC…",
        "rating": 5.0,
        "created_at": "2026-07-30"
      }
    ],
    "similar": []
  },
  {
    "id": 940009,
    "tmdb_id": 940009,
    "title": "Ray Gunn",
    "original_title": "Ray Gunn",
    "overview": "In Metropia, a gigantic city in an alternate future as seen from 1939, private eye Raymond Gunn is drawn into a case involving aliens, murder and a multimedia star named Venus Nova.",
    "poster_path": "/rpP29aOKpHy1FhX8OZQdUICEs2j.jpg",
    "backdrop_path": "/un5fEbM3dDqe4V5i0z7VjKX6kmA.jpg",
    "release_date": "2026-12-02",
    "vote_average": 7.9,
    "vote_count": 378,
    "popularity": 179.6,
    "genre_ids": [
      16,
      878,
      80,
      9648
    ],
    "genre_names": [
      "Animation",
      "Science Fiction",
      "Crime",
      "Mystery"
    ],
    "genres": [
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 878,
        "name": "Science Fiction"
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
    "runtime": 120,
    "budget": 150000000,
    "revenue": 0,
    "status": "Released",
    "tagline": "Everyone's a suspect.",
    "imdb_id": "tt18270542",
    "original_language": "en",
    "production_companies": [
      {
        "id": 115416,
        "name": "Skydance Animation",
        "logo_path": "/xXacUDRuwn3UmlAQSDOORxoDqll.png"
      },
      {
        "id": 179998,
        "name": "Skydance Animation East",
        "logo_path": "/xXacUDRuwn3UmlAQSDOORxoDqll.png"
      },
      {
        "id": 179999,
        "name": "Skydance Animation",
        "logo_path": "/xXacUDRuwn3UmlAQSDOORxoDqll.png"
      }
    ],
    "director": "Brad Bird",
    "trailer_key": "VL-xjzQFWsY",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 6807,
        "name": "Sam Rockwell",
        "character": "Ray Gunn (voice)",
        "profile_path": "/afYhNpLwpa65Yy0Q0g00FNFhzx5.jpg",
        "order": 0
      },
      {
        "id": 1245,
        "name": "Scarlett Johansson",
        "character": "Venus Nova (voice)",
        "profile_path": "/mjReG6rR7NPMEIWb1T4YWtV11ty.jpg",
        "order": 1
      },
      {
        "id": 2887,
        "name": "Tom Waits",
        "character": "Eye-Ra Kadok (voice)",
        "profile_path": "/uxDkURjzHnaglIH2YRWUMJjoDx.jpg",
        "order": 2
      },
      {
        "id": 21127,
        "name": "Bobby Cannavale",
        "character": "Arnold Dom (voice)",
        "profile_path": "/wlp20ggyNI7x0xGUtTjC2Xl2XmD.jpg",
        "order": 3
      },
      {
        "id": 21088,
        "name": "Alan Tudyk",
        "character": "Barry Vogel (voice)",
        "profile_path": "/jUuUbPuMGonFT5E2pcs4alfqaCN.jpg",
        "order": 4
      },
      {
        "id": 1488236,
        "name": "Matt Berry",
        "character": "Francis Xavier (voice)",
        "profile_path": "/1UCAuXgzQfeANlLnZFVSuq0OFhR.jpg",
        "order": 5
      },
      {
        "id": 17647,
        "name": "Michelle Rodriguez",
        "character": "Roz Dexler (voice)",
        "profile_path": "/wVcbrae4eRqGMFZz8Eh52Dl1biP.jpg",
        "order": 6
      },
      {
        "id": 87070,
        "name": "Michael Chernus",
        "character": "Sam Stelfreeze (voice)",
        "profile_path": "/tqtVxv36oQf4LlHpR3nlfUCm6M4.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b1c1457dabba9977af8d527",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://www.manuelsbento.com/ray-gunn-2026-brad-bird-builds-a-dazzling-retro-futuristic-world-for-kids-and-adults-alike/\r\n\r\nRating: B+\r\n\r\nRAY GUNN shows that Brad Bird's long-held dream was worth waiting for. Metropia is a dazzling retro-futuristic playground, and the filmmaker fills it with the kind of inventive, joyful action few filmmakers can stil…",
        "rating": 8.0,
        "created_at": "2026-12-11"
      },
      {
        "id": "6b26d652cce197f4364b316e",
        "author": "agent42",
        "content": "Loved it - a breath of fresh air, from that future past.  \r\nWorth waiting for,   \r\nThe director's dream was absolutely a treat to watch",
        "rating": null,
        "created_at": "2026-12-19"
      }
    ],
    "similar": []
  },
  {
    "id": 1421903,
    "tmdb_id": 1421903,
    "title": "Werwulf",
    "original_title": "Werwulf",
    "overview": "In medieval England, a mute peasant leads a quiet life raising a family on their farm, but he's cursed to transform into a murderous werewolf with each full moon. When a hunting party, charged by the king to cull the land of wolves, arrives and forces the man to join them, he struggles to conceal his transformations, all the while fighting to save his soul and his family's fate from the evil that lurks within.",
    "poster_path": "/imnkSt4PSQpxIuyiRpJCiLk3SZz.jpg",
    "backdrop_path": "/jmW9NkzbpI9vhyxJU2x644Nj7VU.jpg",
    "release_date": "2026-12-24",
    "vote_average": 7.9,
    "vote_count": 15,
    "popularity": 60.6,
    "genre_ids": [
      27
    ],
    "genre_names": [
      "Horror"
    ],
    "genres": [
      {
        "id": 27,
        "name": "Horror"
      }
    ],
    "runtime": 121,
    "budget": 50000000,
    "revenue": 2350000,
    "status": "Released",
    "tagline": "Every nightmare has a beginning.",
    "imdb_id": "tt35514120",
    "original_language": "en",
    "production_companies": [
      {
        "id": 10163,
        "name": "Working Title",
        "logo_path": "/16KWBMmfPX0aJzDExDrPxSLj0Pg.png"
      },
      {
        "id": 41641,
        "name": "Maiden Voyage Pictures",
        "logo_path": "/rBlfMlCcxulmS25zTQwmXDHZmnB.png"
      },
      {
        "id": 10146,
        "name": "Focus Features",
        "logo_path": "/xnFIOeq5cKw09kCWqV7foWDe4AA.png"
      }
    ],
    "director": "Robert Eggers",
    "trailer_key": "cmjpadVj-Vk",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 27428,
        "name": "Aaron Taylor-Johnson",
        "character": "Man",
        "profile_path": "/pFtHhih2XEaFaD3qOFyQW6q83br.jpg",
        "order": 0
      },
      {
        "id": 5293,
        "name": "Willem Dafoe",
        "character": "Old Hunter",
        "profile_path": "/ui8e4sgZAwMPi3hzEO53jyBJF9B.jpg",
        "order": 1
      },
      {
        "id": 1459885,
        "name": "Lily-Rose Depp",
        "character": "Woman",
        "profile_path": "/9aMdogNDAHEbbB8suqRTdTN5loF.jpg",
        "order": 2
      },
      {
        "id": 202032,
        "name": "Ralph Ineson",
        "character": "Tall Hunter",
        "profile_path": "/sn3ONJw2pJxMHiCqPwvkaiWr5mc.jpg",
        "order": 3
      },
      {
        "id": 63362,
        "name": "Ned Dennehy",
        "character": "Cave-Dwelling Friar",
        "profile_path": "/gSEtkD9YwYnIPbnagDc797kMVJ2.jpg",
        "order": 4
      },
      {
        "id": 2189085,
        "name": "Jack Morris",
        "character": "Young Hunter",
        "profile_path": "/dQbK7ZBX1ERN2zxMnyWAkBmYAfX.jpg",
        "order": 5
      },
      {
        "id": 4088089,
        "name": "Bodhi Rae Breathnach",
        "character": "Girl",
        "profile_path": "/v4PXpYOKUQtcUCp85KAW2bIiS51.jpg",
        "order": 6
      },
      {
        "id": 6458108,
        "name": "Hector Byker",
        "character": "Boy",
        "profile_path": null,
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b2bf6ce21fd765fbf0281f3",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://www.manuelsbento.com/werwulf-2026-aaron-taylor-johnsons-ferocious-physical-performance-powers-eggers-medieval-horror/\r\n\r\nRating: B-\r\n\r\nWERWULF is Robert Eggers at his most extreme, a pitch-black medieval descent into inherited trauma that's far easier to admire than to enjoy. Aaron Taylor-Johnson is the reason it works, delivering a nearly wor…",
        "rating": 6.0,
        "created_at": "2026-12-23"
      },
      {
        "id": "6b2d9ead9d01fa5249e7ad6a",
        "author": "Harish Napa Janakiraman",
        "content": "Set in grim 14th century England, *Werwulf* strips away every familiar movie monster trope to deliver an uncompromising, terrifying folk horror experience about devotion, damnation, and the beast within. Following a farmer simply known as Man who carries a devastating curse while a ravenous creature terrorizes his small community, the film unfolds with relentless dread and raw …",
        "rating": null,
        "created_at": "2026-12-24"
      }
    ],
    "similar": []
  },
  {
    "id": 1313587,
    "tmdb_id": 1313587,
    "title": "GROTESQQQUE",
    "original_title": "GROTESQQQUE -グロテスク-",
    "overview": "An alien and a civil servant search for friends, girls clash in a wild battle royal and a vampire roams a dead world in this three-part anime anthology.",
    "poster_path": "/tLiCExCaevA5t2mXwsW6qUfimVE.jpg",
    "backdrop_path": "/mKUCCoBntwXt0WpSxoAhgFpV71b.jpg",
    "release_date": "2026-11-06",
    "vote_average": 8,
    "vote_count": 4,
    "popularity": 18,
    "genre_ids": [
      16,
      878,
      28,
      18
    ],
    "genre_names": [
      "Animation",
      "Science Fiction",
      "Action",
      "Drama"
    ],
    "genres": [
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 104,
    "budget": 0,
    "revenue": 296000,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt35233952",
    "original_language": "ja",
    "production_companies": [
      {
        "id": 2883,
        "name": "Aniplex",
        "logo_path": "/rDYExnBV61jGQnkhVVrPN4Yl7O1.png"
      },
      {
        "id": 121589,
        "name": "CloverWorks",
        "logo_path": "/kZvTniBgpTzAThHCa0OZ1FJtRjy.png"
      },
      {
        "id": 164668,
        "name": "JOEN",
        "logo_path": "/yFNZMgHwIk7sq8g2loo2EtEk8ku.png"
      }
    ],
    "director": "Atsushi Nishigori",
    "trailer_key": "NlnSu8OTkEk",
    "trailer_name": "A(E)LIENS Official Trailer [Subtitled]",
    "cast": [
      {
        "id": 1972402,
        "name": "Kana Ichinose",
        "character": "Elie (voice) (segment \"Æliens\")",
        "profile_path": "/hBJx5tpLA2vkXqfkPZosGjW4e8C.jpg",
        "order": 0
      },
      {
        "id": 1098601,
        "name": "Gen Hoshino",
        "character": "Kento Kurikura (voice) (segment \"Æliens\")",
        "profile_path": "/3DBWEx7MXbtesEvBcfpzyZF42OL.jpg",
        "order": 1
      },
      {
        "id": 1960999,
        "name": "Sara Minami",
        "character": "STELLA (voice) (segment \"4649Girl\")",
        "profile_path": "/4Ixs64qw8oE7BBy9TMA6dhUkzjc.jpg",
        "order": 2
      },
      {
        "id": 2103077,
        "name": "Ikumi Hasegawa",
        "character": "UNKNOWN (voice) (segment \"4649Girl\")",
        "profile_path": "/aHLid4WeTafrtfqDRAZSw5K7dTj.jpg",
        "order": 3
      },
      {
        "id": 221773,
        "name": "Saori Hayami",
        "character": "HIKARIN (voice) (segment \"4649Girl\")",
        "profile_path": "/gLv9lO7dlUbIsmyJUvgegqAAXki.jpg",
        "order": 4
      },
      {
        "id": 1296667,
        "name": "Maaya Uchida",
        "character": "GORGEOUS☆MIKA (voice) (segment \"4649Girl\")",
        "profile_path": "/lrcxZXkIgHU55dMs8C4DKkUohqJ.jpg",
        "order": 5
      },
      {
        "id": 1324927,
        "name": "Chika Anzai",
        "character": "SWORD (voice) (segment \"4649Girl\")",
        "profile_path": "/lk3Az9O67qrXR69rctwDDHWqi9d.jpg",
        "order": 6
      },
      {
        "id": 1647636,
        "name": "Miyu Tomita",
        "character": "CHIFFON (voice) (segment \"4649Girl\")",
        "profile_path": "/rSR17l4HdchLkhpRuAZbGbXNmUS.jpg",
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 1585239,
    "tmdb_id": 1585239,
    "title": "Club Kid",
    "original_title": "Club Kid",
    "overview": "A hard-partying New York City club promoter sees his whirlwind lifestyle upended by the arrival of the 10-year-old son he never knew he had.",
    "poster_path": "/o1qMU0ZB5XDX8IXJFFu3AkhOqjh.jpg",
    "backdrop_path": "/4gOsPyhL50VaSpmHXffquJsbYQB.jpg",
    "release_date": "2026-11-04",
    "vote_average": 7.9,
    "vote_count": 141,
    "popularity": 54.6,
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
    "runtime": 122,
    "budget": 5000000,
    "revenue": 14657857,
    "status": "Released",
    "tagline": "Welcome to the family.",
    "imdb_id": "tt38058097",
    "original_language": "en",
    "production_companies": [
      {
        "id": 99366,
        "name": "Topic Studios",
        "logo_path": "/r5UIazzNzEOUSEbxOfwWzEOBe5F.png"
      },
      {
        "id": 89141,
        "name": "Stay Gold Features",
        "logo_path": "/cCd2HpANQZqGvAjKV92SHd5hOnN.png"
      },
      {
        "id": 279725,
        "name": "Rapt Films",
        "logo_path": null
      }
    ],
    "director": "Jordan Firstman",
    "trailer_key": "guKEdb_iRXw",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1760947,
        "name": "Jordan Firstman",
        "character": "Peter Green",
        "profile_path": "/9uC8hzZ5MmaJb0sSsOXsMWLmvrM.jpg",
        "order": 0
      },
      {
        "id": 5171095,
        "name": "Reggie Absolom",
        "character": "Arlo Baker",
        "profile_path": "/yoNpZ3DsIpZmUooqcJmw7pCnspY.jpg",
        "order": 1
      },
      {
        "id": 1289968,
        "name": "Cara Delevingne",
        "character": "Sophie",
        "profile_path": "/c4tJZGeygZf0tX2VCyOqzxICijb.jpg",
        "order": 2
      },
      {
        "id": 1413390,
        "name": "Diego Calva",
        "character": "Oscar",
        "profile_path": "/6JrirYMMyt7xuWICSvROipsMjOm.jpg",
        "order": 3
      },
      {
        "id": 1532312,
        "name": "Kirby Howell-Baptiste",
        "character": "Edison",
        "profile_path": "/hXJmhnsi6JwtlTLASj8mUMFzYdW.jpg",
        "order": 4
      },
      {
        "id": 13023,
        "name": "Colleen Camp",
        "character": "Evelyn",
        "profile_path": "/dGFq8Svh1oBRW9oRLbWfq6x9WAW.jpg",
        "order": 5
      },
      {
        "id": 1248292,
        "name": "Vicki Pepperdine",
        "character": "Lydia Chestworth",
        "profile_path": "/yjB62bE4jH1KtAKDMjlicd27Em2.jpg",
        "order": 6
      },
      {
        "id": 2061080,
        "name": "Nigil Whyte",
        "character": "Devon",
        "profile_path": "/hzoKJzP3gIEhuFIbtDqRYKze0jW.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6aefa8e7f63ed316490d350d",
        "author": "Brent Marchant",
        "content": "Telling a conventional story in an unconventional manner is quite a feat from a filmmaker, especially in his or her initial directing effort. But so it is in the debut feature for actor-writer-director Jordan Firstman. Stories of unsuspecting parents being thrown together with children  who they never knew they had are nothing new in moviemaking circles, but this material has n…",
        "rating": 8.0,
        "created_at": "2026-11-07"
      }
    ],
    "similar": []
  },
  {
    "id": 1260649,
    "tmdb_id": 1260649,
    "title": "Jumanji: Open World",
    "original_title": "Jumanji: Open World",
    "overview": "Our heroes have escaped the ever-changing jungles of Jumanji before, but this time, the game comes home—as Jumanji breaks free of its console, unleashing its chaos into our world.",
    "poster_path": "/qGFuvcXqQdXS5ZNblDlVTOmK6mq.jpg",
    "backdrop_path": "/a8xudyesPoFALJ7l56MY27MJivu.jpg",
    "release_date": "2026-12-23",
    "vote_average": 7.5,
    "vote_count": 41,
    "popularity": 131.7,
    "genre_ids": [
      12,
      35,
      14,
      28
    ],
    "genre_names": [
      "Adventure",
      "Comedy",
      "Fantasy",
      "Action"
    ],
    "genres": [
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 14,
        "name": "Fantasy"
      },
      {
        "id": 28,
        "name": "Action"
      }
    ],
    "runtime": 121,
    "budget": 150000000,
    "revenue": 0,
    "status": "Released",
    "tagline": "Two worlds collide. One final game.",
    "imdb_id": "tt26735127",
    "original_language": "en",
    "production_companies": [
      {
        "id": 53462,
        "name": "Matt Tolmach Productions",
        "logo_path": "/nx8B3Phlcse02w86RW4CJqzCnfL.png"
      },
      {
        "id": 73669,
        "name": "Seven Bucks Productions",
        "logo_path": "/pZ1sOLrUxvCvW1jODdCFgU6RxUA.png"
      },
      {
        "id": 5,
        "name": "Columbia Pictures",
        "logo_path": "/71BqEFAF4V3qjjMPCpLuyJFB9A.png"
      }
    ],
    "director": "Jake Kasdan",
    "trailer_key": "zhApeaHMvfs",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 18918,
        "name": "Dwayne Johnson",
        "character": "Dr. Smolder Bravestone",
        "profile_path": "/5QApZVV8FUFlVxQpIK3Ew6cqotq.jpg",
        "order": 0
      },
      {
        "id": 55638,
        "name": "Kevin Hart",
        "character": "Franklin 'Mouse' Finbar",
        "profile_path": "/byiNydUlM6oP8diA7WMvYbNM7a1.jpg",
        "order": 1
      },
      {
        "id": 70851,
        "name": "Jack Black",
        "character": "Professor Sheldon 'Shelly' Oberon",
        "profile_path": "/rtCx0fiYxJVhzXXdwZE2XRTfIKE.jpg",
        "order": 2
      },
      {
        "id": 543261,
        "name": "Karen Gillan",
        "character": "Ruby Roundhouse",
        "profile_path": "/qYx8CflXVq48nGKX1IJsDrAj0sT.jpg",
        "order": 3
      },
      {
        "id": 934281,
        "name": "Alex Wolff",
        "character": "Spencer Gilpin",
        "profile_path": "/7PMu5zFOEH7PqFDzrKThgKD4Ndf.jpg",
        "order": 4
      },
      {
        "id": 1188567,
        "name": "Morgan Turner",
        "character": "Martha Kaply",
        "profile_path": "/oIpJr6lOOwixCGfpcTT42n7VKsO.jpg",
        "order": 5
      },
      {
        "id": 1597855,
        "name": "Madison Iseman",
        "character": "Bethany",
        "profile_path": "/AfFSYlXXbcXnRj6k8Mheffw7HiF.jpg",
        "order": 6
      },
      {
        "id": 1160181,
        "name": "Ser'Darius Blain",
        "character": "Anthony 'Fridge' Johnson",
        "profile_path": "/4INvD4RYdjGCznboNgdyfWA6dpG.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b2c00e0567fcd0d86b46359",
        "author": "ReviewedbyMe",
        "content": "This Review Contains Spoilers:\r\n\r\nI was leaning towards 5/10 until they teased a returning character near the end at was just Nick Jonas' avatar playing a character from earlier in the film and Jonas' acting and accent were horrific. The jokes landed and were really funny, the plot was fine but by the numbers and it really was rushed, in the first 3 minutes the open world thing…",
        "rating": 4.0,
        "created_at": "2026-12-23"
      }
    ],
    "similar": []
  },
  {
    "id": 791523,
    "tmdb_id": 791523,
    "title": "Wildwood",
    "original_title": "Wildwood",
    "overview": "Prue and her classmate Curtis are drawn into a magical forest filled with enchanted creatures, loyal allies, and formidable adversaries as they embark on a desperate quest to rescue Prue's abducted baby brother from a murder of crows led by a mysterious woman named Alexandra.",
    "poster_path": "/snFM00mpNAfUzUtkdEW0uDEvXA0.jpg",
    "backdrop_path": "/cf7cL3raEGYTGa3qT8LOas7QWgN.jpg",
    "release_date": "2026-10-22",
    "vote_average": 8.3,
    "vote_count": 591,
    "popularity": 66.4,
    "genre_ids": [
      16,
      14,
      12
    ],
    "genre_names": [
      "Animation",
      "Fantasy",
      "Adventure"
    ],
    "genres": [
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 14,
        "name": "Fantasy"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 132,
    "budget": 100000000,
    "revenue": 85626034,
    "status": "Released",
    "tagline": "How far would you go for those you love?",
    "imdb_id": "tt2056785",
    "original_language": "en",
    "production_companies": [
      {
        "id": 11537,
        "name": "LAIKA",
        "logo_path": "/AgCkAk8EpUG9fTmK6mWcaJA2Zwh.png"
      }
    ],
    "director": "Travis Knight",
    "trailer_key": "dtr5JL1zkiM",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1768964,
        "name": "Peyton Elizabeth Lee",
        "character": "Prue McKeel (voice)",
        "profile_path": "/ligDkFcgi5dE5SQpiaPX67FU1wy.jpg",
        "order": 0
      },
      {
        "id": 1277188,
        "name": "Jacob Tremblay",
        "character": "Curtis Mehlberg (voice)",
        "profile_path": "/h8CXDp86Y36CUENF4SXJq5ZRTsf.jpg",
        "order": 1
      },
      {
        "id": 36662,
        "name": "Carey Mulligan",
        "character": "Alexandra (voice)",
        "profile_path": "/iwVHhqoz5b62FR0SDpZ7wfsuTBI.jpg",
        "order": 2
      },
      {
        "id": 932967,
        "name": "Mahershala Ali",
        "character": "Brenden (voice)",
        "profile_path": "/j0c8X3ieYolm9UgOMDV4Ty5kf5M.jpg",
        "order": 3
      },
      {
        "id": 20766,
        "name": "Richard E. Grant",
        "character": "Owl Rex (voice)",
        "profile_path": "/92oaBntIXhndCxUXaGywUyILIIE.jpg",
        "order": 4
      },
      {
        "id": 9780,
        "name": "Angela Bassett",
        "character": "The General (voice)",
        "profile_path": "/tKnuviliyeKNGlo26IU5gIrJAtd.jpg",
        "order": 5
      },
      {
        "id": 1625558,
        "name": "Awkwafina",
        "character": "Septima (voice)",
        "profile_path": "/l5AKkg3H1QhMuXmTTmq1EyjyiRb.jpg",
        "order": 6
      },
      {
        "id": 561869,
        "name": "Amandla Stenberg",
        "character": "Niamh (voice)",
        "profile_path": "/r6aPdJnGV2ZZkg6G55WOCicR39f.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6adb78ce5c0b39dee051a6c9",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://www.manuelsbento.com/wildwood-2026-laika-delivers-a-stop-motion-generational-masterpiece/\r\n\r\nRating: A+\r\n\r\nWILDWOOD is a true masterpiece, and I don't use that word lightly. Travis Knight and everyone at Laika spent years building, by hand, the most impressive stop-motion movie I've ever seen, one that deserves the \"generational classic\" stamp…",
        "rating": 10.0,
        "created_at": "2026-10-23"
      },
      {
        "id": "6adbc174fdec4c9f8ea3e92c",
        "author": "nkuk",
        "content": "Technically its a marvel, but storywise it really falls flat. \r\n\r\nThe stop-motion animation is so well done and fluid it looks like it could be computer generated. It must have taken an absolutely mammoth effort to create the film. The film has a painterly palette which looks gorgeous. Which is all the more shame as the characters and story let it down.\r\n\r\nThe characters are le…",
        "rating": 5.0,
        "created_at": "2026-10-23"
      }
    ],
    "similar": []
  },
  {
    "id": 1400940,
    "tmdb_id": 1400940,
    "title": "Clayface",
    "original_title": "Clayface",
    "overview": "Matt Hagen's meteoric rise from Gotham street kid to Hollywood leading man is tragically cut short when a local crime boss's actions leave him horribly disfigured. Abandoned by his team and with nothing left, Matt seeks out a cutting edge treatment that miraculously returns him to his former self… but also unexpectedly affects his grip on reality, spiraling him down a destructive path of all-consuming revenge.",
    "poster_path": "/9l1NuFjel2j89hiuiJbsxfblqjy.jpg",
    "backdrop_path": "/egKlexikp6Gty2xgd7TacPnS3oF.jpg",
    "release_date": "2026-10-19",
    "vote_average": 7.7,
    "vote_count": 1301,
    "popularity": 77.8,
    "genre_ids": [
      27,
      53,
      878
    ],
    "genre_names": [
      "Horror",
      "Thriller",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 27,
        "name": "Horror"
      },
      {
        "id": 53,
        "name": "Thriller"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 109,
    "budget": 44000000,
    "revenue": 138055308,
    "status": "Released",
    "tagline": "Look fear in the face.",
    "imdb_id": "tt34890576",
    "original_language": "en",
    "production_companies": [
      {
        "id": 184898,
        "name": "DC Studios",
        "logo_path": "/uVpjHYq5AbiG2qj82ZRBM4VFL3o.png"
      },
      {
        "id": 216687,
        "name": "Domain Entertainment",
        "logo_path": "/kKVYqekveOvLK1IgqdJojLjQvtu.png"
      },
      {
        "id": 101405,
        "name": "6th & Idaho Motion Picture Company",
        "logo_path": "/iusVPF9AJD1DiHEWbZEXgn1hpOf.png"
      }
    ],
    "director": "James Watkins",
    "trailer_key": "OGO4Mqvo3jI",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1327945,
        "name": "Tom Rhys Harries",
        "character": "Matt Hagen",
        "profile_path": "/rSmdo0YnGHUL5sua6jg3YlWWGL4.jpg",
        "order": 0
      },
      {
        "id": 1537686,
        "name": "Naomi Ackie",
        "character": "Caitlyn Corr",
        "profile_path": "/1MhRVn6xlShHhftRdK24HuO3TNR.jpg",
        "order": 1
      },
      {
        "id": 1665,
        "name": "Eddie Marsan",
        "character": "Frank Fitzpatrick",
        "profile_path": "/9atfOgIxhfOKvv2be8HEp6SzOct.jpg",
        "order": 2
      },
      {
        "id": 2978,
        "name": "Max Minghella",
        "character": "John Borrelli",
        "profile_path": "/AhVDxsOOoAnwwVBL7ZY8W0mGsYJ.jpg",
        "order": 3
      },
      {
        "id": 93236,
        "name": "David Dencik",
        "character": "Markos Szabo",
        "profile_path": "/q5wLADc6yYd3owxSEG8VKbf7YWV.jpg",
        "order": 4
      },
      {
        "id": 30323,
        "name": "Tim Faraday",
        "character": "Limo Driver",
        "profile_path": "/rsvGQ50FcCJg2yfcZV3mTbgXoYL.jpg",
        "order": 5
      },
      {
        "id": 1967592,
        "name": "Naomi Joy Todd",
        "character": "Dialogue Coach",
        "profile_path": "/A2u5l32wi29OHh4htJL7tbDN8C3.jpg",
        "order": 6
      },
      {
        "id": 5580500,
        "name": "Melanie-Joyce Bermudez",
        "character": "Makeup Artist",
        "profile_path": "/1oqOgAxWmrCVKi72fyBOQFsSoWg.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6adac740762c9c36c8b0d9fa",
        "author": "Abliss_",
        "content": "I originally thought this was a straight horror film, so I was surprised to find out it was more of a drama, but I LOVED the visual effects!",
        "rating": 7.0,
        "created_at": "2026-10-23"
      },
      {
        "id": "6adbcc0f30905141b350fdab",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://movieswetextedabout.com/clayface-movie-review-tom-rhys-harries-leads-a-gruesome-satisfying-dcu-villain-story/\r\n\r\nRating: B\r\n\r\nCLAYFACE is a grotesque, committed body horror villain origin story that’s refreshingly standalone. Tom Rhys Harries gives a pretty great lead performance, subtle for most of it and menacing when it counts. Naomi Ackie …",
        "rating": 7.0,
        "created_at": "2026-10-23"
      }
    ],
    "similar": []
  },
  {
    "id": 1339713,
    "tmdb_id": 1339713,
    "title": "Obsession",
    "original_title": "Obsession",
    "overview": "After breaking the mysterious \"One Wish Willow\" to win his crush's heart, a hopeless romantic finds himself getting exactly what he asked for but soon discovers that some desires come at a dark, sinister price.",
    "poster_path": "/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg",
    "backdrop_path": "/5lTZyuBTNOfawsfPT8Q0cIg6qAF.jpg",
    "release_date": "2026-05-13",
    "vote_average": 8.1,
    "vote_count": 7130,
    "popularity": 64.4,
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
    "runtime": 109,
    "budget": 750000,
    "revenue": 523240293,
    "status": "Released",
    "tagline": "Be careful who you wish for…",
    "imdb_id": "tt37287335",
    "original_language": "en",
    "production_companies": [
      {
        "id": 155758,
        "name": "Tea Shop Productions",
        "logo_path": "/iZi0zd9ijrcWR9zlEUUthG8d600.png"
      },
      {
        "id": 273145,
        "name": "Under the Shell",
        "logo_path": null
      },
      {
        "id": 154063,
        "name": "Capstone Pictures",
        "logo_path": "/r4anaxYa8OL5KaUbU35VkrIe88L.png"
      }
    ],
    "director": "Curry Barker",
    "trailer_key": "gMC8kkwbIQQ",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1561370,
        "name": "Michael Johnston",
        "character": "Bear",
        "profile_path": "/fbpcCkBzu43kMdlXxEAMuLhseL8.jpg",
        "order": 0
      },
      {
        "id": 2638587,
        "name": "Inde Navarrette",
        "character": "Nikki",
        "profile_path": "/8mYBaOximzwBgXOYRzbS6eUnoMX.jpg",
        "order": 1
      },
      {
        "id": 2823609,
        "name": "Cooper Tomlinson",
        "character": "Ian",
        "profile_path": "/vBMQbYT1DyWPCUp11dIiqZR9zhd.jpg",
        "order": 2
      },
      {
        "id": 1519711,
        "name": "Megan Lawless",
        "character": "Sarah",
        "profile_path": "/6qW63YEgB1qro01sM7T2HvhtFkh.jpg",
        "order": 3
      },
      {
        "id": 28637,
        "name": "Andy Richter",
        "character": "Carter",
        "profile_path": "/5Qr7N6TzC8cI0ULxDm6EC5GpZ4C.jpg",
        "order": 4
      },
      {
        "id": 3095494,
        "name": "Haley Fitzgerald",
        "character": "Viola",
        "profile_path": "/xbKqZ5Epz0IaSCPLXDnByDACw2X.jpg",
        "order": 5
      },
      {
        "id": 1352948,
        "name": "Darin Toonder",
        "character": "Harry",
        "profile_path": "/bD7Y9T7Y6XwDXjGJ8Suabyt1ZGo.jpg",
        "order": 6
      },
      {
        "id": 4030428,
        "name": "Anthony Pavone",
        "character": "Reggie",
        "profile_path": "/hxiqY9gHgwXGYnXSD11Wacm5Nmi.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6a008c6baae80088802221a4",
        "author": "Chris Sawin",
        "content": "Curry Barker has crafted something mostly special for an almost non-existent budget. The story is compelling, the acting is solid, and Obsession feels like a breath of fresh air in comparison to similar horror films. However, it’s disappointing that one shrill character trait nearly ruins the entire film. It’s because of this that Obsession will have to settle for being a well-…",
        "rating": 6.0,
        "created_at": "2026-05-10"
      },
      {
        "id": "6a09e401f5304544b4ee4566",
        "author": "CinemaSerf",
        "content": "\"Bear\" (Michael Johnston) has a crush on his pal \"Nikki\" (Inde Navarrette) but it's a love that dare not speak it's name. He hasn't the courage to even ask her out! When she decides that she has had enough of their two-horse town and wants to move away, he decides to buy her a gift and alights on a \"make a wish\" toy. Make your wish and it will come true as surely as if it were …",
        "rating": 7.0,
        "created_at": "2026-05-17"
      }
    ],
    "similar": []
  },
  {
    "id": 1423191,
    "tmdb_id": 1423191,
    "title": "Resident Evil",
    "original_title": "Resident Evil",
    "overview": "Medical courier Bryan unwittingly finds himself fighting for survival as one fateful, horrifying night collapses around him in chaos.",
    "poster_path": "/gAgWJhUSQWCgtKR8170nMkYlBda.jpg",
    "backdrop_path": "/3icyRAqgakNcQn6aDVz9libFmBA.jpg",
    "release_date": "2026-09-16",
    "vote_average": 7.5,
    "vote_count": 3121,
    "popularity": 71.5,
    "genre_ids": [
      27,
      878,
      12
    ],
    "genre_names": [
      "Horror",
      "Science Fiction",
      "Adventure"
    ],
    "genres": [
      {
        "id": 27,
        "name": "Horror"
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
    "runtime": 94,
    "budget": 75000000,
    "revenue": 422730681,
    "status": "Released",
    "tagline": "A new era of evil.",
    "imdb_id": "tt35538033",
    "original_language": "en",
    "production_companies": [
      {
        "id": 47,
        "name": "Constantin Film",
        "logo_path": "/i7Z9ot2o3N5Sa3HrF09kniFs2y8.png"
      },
      {
        "id": 240675,
        "name": "Subconscious",
        "logo_path": "/qBN0r3EbLfDwANllIHmQtSRTBaP.png"
      },
      {
        "id": 829,
        "name": "Vertigo Entertainment",
        "logo_path": "/iJo9zP5QCKyBsmKSOcvXd6UDNih.png"
      }
    ],
    "director": "Zach Cregger",
    "trailer_key": "mNd1gb19A-c",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 148992,
        "name": "Austin Abrams",
        "character": "Bryan",
        "profile_path": "/nvbJNwyhIICUFcS4lhxj9mGvL5z.jpg",
        "order": 0
      },
      {
        "id": 1838225,
        "name": "Zach Cherry",
        "character": "Carl",
        "profile_path": "/fT3Wv8ef0Vn0daHWAObCp2Bd4Y.jpg",
        "order": 1
      },
      {
        "id": 3119545,
        "name": "Kali Reis",
        "character": "Maxine",
        "profile_path": "/ruLDXHnKA4aHEQCcFGDAJ7bLTdt.jpg",
        "order": 2
      },
      {
        "id": 1294982,
        "name": "Paul Walter Hauser",
        "character": "Paul",
        "profile_path": "/hXjjbYg1Ah8mFf5ZcaakyXzDKMx.jpg",
        "order": 3
      },
      {
        "id": 1221073,
        "name": "Will Merrick",
        "character": "Dave",
        "profile_path": "/zqyH01TJ9WW6TaAULCG2ChSbNwI.jpg",
        "order": 4
      },
      {
        "id": 183729,
        "name": "Andrea Miltner",
        "character": "Pedestrian",
        "profile_path": "/oBdyio9RROvtUgauXJH6kE2dWEY.jpg",
        "order": 5
      },
      {
        "id": 231246,
        "name": "Karel Dobrý",
        "character": "Farmer",
        "profile_path": "/mcvTqsqIPTVZiT4saALPljNUQ5B.jpg",
        "order": 6
      },
      {
        "id": 5848547,
        "name": "Zoé Bellas",
        "character": "Birdie",
        "profile_path": "/3nw4EhStA4IcJQxz4Yevm25u5ov.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6aaea8027d78cf7d7666f72e",
        "author": "magik_7o",
        "content": "This film is good, i really like the cast and the trame. This film have some problem in the second part of the film. The finale scene is bad. I can accepted that if you tell me there is going to be  another movie. But this film is still good.",
        "rating": null,
        "created_at": "2026-09-19"
      },
      {
        "id": "6aaf837733ff6bc5d9064ac1",
        "author": "Nick",
        "content": "Zach Cregger takes Capcom's zombie-outbreak survival horror and does exactly what a video game adaptation should do: capture the *feeling* of the games instead of slavishly recreating cutscenes. Rather than shoehorning in Leon or Claire, he builds an original story around Bryan (Austin Abrams), a hapless medical courier who stumbles into an outbreak near Raccoon City — and it w…",
        "rating": 9.0,
        "created_at": "2026-09-20"
      }
    ],
    "similar": []
  },
  {
    "id": 1623160,
    "tmdb_id": 1623160,
    "title": "Proxies",
    "original_title": "En nombre de otro",
    "overview": "A man walks into a police station with a confession, but soon reveals a larger scheme that sets off a twisted game connected to an impossible murder.",
    "poster_path": "/3WZXLIvgxsz2S9DcGEgsg4mYa5l.jpg",
    "backdrop_path": "/o8lwVSOsDpSrnxPi3C10lx1bPj3.jpg",
    "release_date": "2026-12-11",
    "vote_average": 7.8,
    "vote_count": 380,
    "popularity": 152.3,
    "genre_ids": [
      9648,
      53,
      80
    ],
    "genre_names": [
      "Mystery",
      "Thriller",
      "Crime"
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
        "id": 80,
        "name": "Crime"
      }
    ],
    "runtime": 126,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt38973703",
    "original_language": "es",
    "production_companies": [
      {
        "id": 238677,
        "name": "Juanita Films",
        "logo_path": null
      }
    ],
    "director": "Oriol Paulo",
    "trailer_key": "drVqSxPSa6w",
    "trailer_name": "Official Trailer [Subtitled]",
    "cast": [
      {
        "id": 87015,
        "name": "Eduard Fernández",
        "character": "Ezequiel Quiroga Garcia",
        "profile_path": "/1oBOegVHnzjNAU3PFsulfYApEb8.jpg",
        "order": 0
      },
      {
        "id": 82700,
        "name": "Mario Casas",
        "character": "Víctor Varela",
        "profile_path": "/y0H8jDiOZqYKZkamv2z4cV9FLsl.jpg",
        "order": 1
      },
      {
        "id": 106817,
        "name": "Blanca Suárez",
        "character": "Mirna Koleff",
        "profile_path": "/otfekDB4sJbZeXavqyC0CKadSkQ.jpg",
        "order": 2
      },
      {
        "id": 1208258,
        "name": "Nicolás Francella",
        "character": "Sergio Luján",
        "profile_path": "/tlWkiXvp97e7g23L2OQi79QyVMB.jpg",
        "order": 3
      },
      {
        "id": 114460,
        "name": "Alexandra Jiménez",
        "character": "Paula Griñán",
        "profile_path": "/wkVjpWajYRV1Bj7OyJmmFcb5ixF.jpg",
        "order": 4
      },
      {
        "id": 1651928,
        "name": "Blanca Parés",
        "character": "Peque",
        "profile_path": "/rYxbnL5YuT4hA1gCdWvy9ON1w1R.jpg",
        "order": 5
      },
      {
        "id": 31805,
        "name": "Javier Beltrán",
        "character": "Oficial Sanz",
        "profile_path": "/9vR2zuPUu4qUmM5pAJ4T8BjS6G8.jpg",
        "order": 6
      },
      {
        "id": 34053,
        "name": "Ana Wagener",
        "character": "Samantha Goodrich",
        "profile_path": "/bDXE4wrVChAw0Sb6n1UPl2M6vat.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b27fdb347c0c7f14f8a9932",
        "author": "Dean",
        "content": "**An Absolute Masterpiece**\r\n\r\nEvery once in a while, a thriller comes along that doesn't just keep you guessing—it completely hijacks your brain and refuses to let go long after the credits roll. *Proxies* (2026) is that rare, mind-blowing film.\r\n\r\nIf you're a fan of Harlan Coben's signature brand of tightly wound mystery, hidden secrets, and jaw-dropping plot reversals, this …",
        "rating": 10.0,
        "created_at": "2026-12-20"
      }
    ],
    "similar": []
  },
  {
    "id": 1437696,
    "tmdb_id": 1437696,
    "title": "Fatherland",
    "original_title": "Fatherland",
    "overview": "In 1949, German writer Thomas Mann and his daughter Erika embark on a road trip across a Germany in ruins, from US-dominated Frankfurt to Soviet-controlled Weimar.",
    "poster_path": "/oNejN1l69nBF8LdQwy5FkAQZT44.jpg",
    "backdrop_path": "/zKoBjLggS4v22a9ZiCvmLaZrht7.jpg",
    "release_date": "2026-06-19",
    "vote_average": 7,
    "vote_count": 133,
    "popularity": 21.8,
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
    "runtime": 82,
    "budget": 11700000,
    "revenue": 10447302,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt37304295",
    "original_language": "en",
    "production_companies": [
      {
        "id": 236895,
        "name": "Our Films",
        "logo_path": "/wkmGNKVjJawiqVSjKTC0VQB3Qd5.png"
      },
      {
        "id": 113962,
        "name": "Extreme Emotions",
        "logo_path": "/6AgubRvSBoz7hXbDc27okPhNbO0.png"
      },
      {
        "id": 227641,
        "name": "Nine Hours",
        "logo_path": "/oX3s6MJ8yJU9QUNYQhyXtjmGlZA.png"
      }
    ],
    "director": "Paweł Pawlikowski",
    "trailer_key": "4pGI64qP0Bw",
    "trailer_name": "Official Trailer [Subtitled]",
    "cast": [
      {
        "id": 7152,
        "name": "Sandra Hüller",
        "character": "Erika Mann",
        "profile_path": "/eytKTAVD9fP8kklbW4dMilbceig.jpg",
        "order": 0
      },
      {
        "id": 169,
        "name": "Hanns Zischler",
        "character": "Thomas Mann",
        "profile_path": "/br4buCAWFqDShJaojf974vLCOye.jpg",
        "order": 1
      },
      {
        "id": 6091,
        "name": "August Diehl",
        "character": "Klaus Mann",
        "profile_path": "/tZfdH3EXLr5OmXBtxV1zT8eYbpT.jpg",
        "order": 2
      },
      {
        "id": 72857,
        "name": "Anna Madeley",
        "character": "Betty Knox",
        "profile_path": "/3Km2BAQ3FCiuSZ4f5vqt5YIUdIG.jpg",
        "order": 3
      },
      {
        "id": 6086,
        "name": "Devid Striesow",
        "character": "Johannes R. Becher",
        "profile_path": "/dV5Sdfa7ED8gkbof8pWuBfPR7lo.jpg",
        "order": 4
      },
      {
        "id": 1242987,
        "name": "David Menkin",
        "character": "Arthur Quint",
        "profile_path": "/wRMjAjsSwFk1HDOFNvH2r2nL9mO.jpg",
        "order": 5
      },
      {
        "id": 1335455,
        "name": "Joachim Meyerhoff",
        "character": "Gustaf Gründgens",
        "profile_path": "/dEch8zapzKjBk5xH5mXacgY3DXZ.jpg",
        "order": 6
      },
      {
        "id": 1597840,
        "name": "Enno Trebs",
        "character": "Wieland Wagner",
        "profile_path": "/yGsAxAagGSEXe0wPM6lUTQvf6Uw.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6ada43c1da4b368e168a7d4b",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://www.manuelsbento.com/fatherland-2026-gorgeous-black-and-white-cant-bring-a-cold-story-to-life/\r\n\r\nRating: C\r\n\r\nFATHERLAND was my first Paweł Pawlikowski film, and it left me with mixed feelings. It’s one of the most beautifully shot movies of the year, with sculpture-like black-and-white images, and a sharp contrast between the two halves of a…",
        "rating": 5.0,
        "created_at": "2026-10-22"
      },
      {
        "id": "6ae33c2dd2e0bf8d1c03777f",
        "author": "Brent Marchant",
        "content": "Imagine the disillusionment of being honored for your accomplishments only to find out that those accolades are intrinsically insincere, an attempt to tap into your recognition as a means to win over your tacit support in a battle of wills between two powerful forces. Are your achievements being praised for their merits, or are they being exploited simply to help fulfill anothe…",
        "rating": 8.0,
        "created_at": "2026-10-29"
      }
    ],
    "similar": []
  },
  {
    "id": 1117898,
    "tmdb_id": 1117898,
    "title": "The Cat in the Hat",
    "original_title": "The Cat in the Hat",
    "overview": "Assigned his toughest mission yet, the Cat must cheer up siblings Gabby and Sebastian as they adjust to life in a new town. Known for pushing boundaries, this agent of chaos must prove himself or risk losing his magical hat forever.",
    "poster_path": "/mWN6knIVJ2o7eGwSm7mOgSCwNUc.jpg",
    "backdrop_path": "/9QkFzfMS35nj21MMzqmLkfQq55a.jpg",
    "release_date": "2026-10-31",
    "vote_average": 7,
    "vote_count": 85,
    "popularity": 83.5,
    "genre_ids": [
      16,
      14,
      12,
      10751,
      35
    ],
    "genre_names": [
      "Animation",
      "Fantasy",
      "Adventure",
      "Family",
      "Comedy"
    ],
    "genres": [
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 14,
        "name": "Fantasy"
      },
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 10751,
        "name": "Family"
      },
      {
        "id": 35,
        "name": "Comedy"
      }
    ],
    "runtime": 108,
    "budget": 86000000,
    "revenue": 93350114,
    "status": "Released",
    "tagline": "The cat's out of the bag.",
    "imdb_id": "tt2321555",
    "original_language": "en",
    "production_companies": [
      {
        "id": 31922,
        "name": "DNEG",
        "logo_path": "/omWPoru2LNayUOBqjMBLP9KrFrP.png"
      },
      {
        "id": 180651,
        "name": "Dr. Seuss Enterprises",
        "logo_path": "/qYmXnLachOZkLaVn6UTaMDUpHey.png"
      },
      {
        "id": 257419,
        "name": "Warner Bros. Pictures Animation",
        "logo_path": "/1zFocMJY511uHdoHgIIkdA0l5JN.png"
      }
    ],
    "director": "Erica Rivinoja",
    "trailer_key": "jz8pLlPhSeY",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 19278,
        "name": "Bill Hader",
        "character": "Cat in the Hat (voice)",
        "profile_path": "/qyT50vQ9PQIEctE1IxDTEsBKstU.jpg",
        "order": 0
      },
      {
        "id": 1912381,
        "name": "Xochitl Gomez",
        "character": "Gabby (voice)",
        "profile_path": "/zCkrJ1bOPyO0Az3M5rp428lTrgN.jpg",
        "order": 1
      },
      {
        "id": 3516191,
        "name": "Tiago Martinez",
        "character": "Sebastian (voice)",
        "profile_path": "/hqbi17NIqvNmBhI2KiazHtdpS8j.jpg",
        "order": 2
      },
      {
        "id": 1488236,
        "name": "Matt Berry",
        "character": "Waffles (voice)",
        "profile_path": "/1UCAuXgzQfeANlLnZFVSuq0OFhR.jpg",
        "order": 3
      },
      {
        "id": 1745988,
        "name": "Quinta Brunson",
        "character": "Sherrie from HR (voice)",
        "profile_path": "/1oEdBc88XAN3Z9n2pdNvH1XIT71.jpg",
        "order": 4
      },
      {
        "id": 1564920,
        "name": "Bowen Yang",
        "character": "Gary (voice)",
        "profile_path": "/qzjyaEe7jjLaKSmzQ2dmtcjyCpe.jpg",
        "order": 5
      },
      {
        "id": 4808,
        "name": "Giancarlo Esposito",
        "character": "Mr. Hoogeboom (voice)",
        "profile_path": "/MJOo4QZgMAb3y8QzOUDVFQusQZ.jpg",
        "order": 6
      },
      {
        "id": 59174,
        "name": "America Ferrera",
        "character": "Mom (Carmen) (voice)",
        "profile_path": "/wbh7DIXy2ZOPcufeK2HUlYXP3YT.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6af52871d297aceddfd6759b",
        "author": "tmdb91679611",
        "content": "Dr. Seuss movies are often hard to make, largely due to how overly simplistic the stories themselves are. But Warner Bros.' *The Cat in the Hat* adaptation surprisingly did a phenomenal job adapting the book into a 1 hour and 47 minute feature film that took the message-which is to find joy even in the bleakest of moments-and made a funny, action-packed, and visually stunning p…",
        "rating": 10.0,
        "created_at": "2026-11-12"
      }
    ],
    "similar": []
  },
  {
    "id": 1286656,
    "tmdb_id": 1286656,
    "title": "I Play Rocky",
    "original_title": "I Play Rocky",
    "overview": "A struggling actor with a partially paralyzed face and a speech impediment writes a script that a big movie studio wants to buy, but he refuses to sell it unless he gets to play the lead. Turning down an offer of life-changing money, he instead works for pennies to get the movie made with himself in the starring role.",
    "poster_path": "/dvIH9e3WyiyRwFaZF6D8k3FBJgp.jpg",
    "backdrop_path": "/1lnnjBCRLZzKRhQipK5zm61YkPe.jpg",
    "release_date": "2026-11-06",
    "vote_average": 8.1,
    "vote_count": 304,
    "popularity": 70.6,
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
    "runtime": 128,
    "budget": 27000000,
    "revenue": 53129903,
    "status": "Released",
    "tagline": "The true underdog story.",
    "imdb_id": "tt11995650",
    "original_language": "en",
    "production_companies": [
      {
        "id": 2273,
        "name": "Eden Rock Media",
        "logo_path": null
      },
      {
        "id": 228329,
        "name": "Baha Productions",
        "logo_path": null
      },
      {
        "id": 252367,
        "name": "Fireside Films",
        "logo_path": null
      }
    ],
    "director": "Peter Farrelly",
    "trailer_key": "V_g_Ut0jO-0",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1496755,
        "name": "Anthony Ippolito",
        "character": "Sylvester Stallone",
        "profile_path": "/a5wHhLA0HwOHnoajmFGpMRtY6OT.jpg",
        "order": 0
      },
      {
        "id": 1285,
        "name": "AnnaSophia Robb",
        "character": "Sasha Czack",
        "profile_path": "/okjWYbypCkPWvTxdKrv0Kyh3atX.jpg",
        "order": 1
      },
      {
        "id": 1211946,
        "name": "P.J. Byrne",
        "character": "Irwin Winkler",
        "profile_path": "/1JVBaxRy3OxkHymD3nwBd5kVWWL.jpg",
        "order": 2
      },
      {
        "id": 20286,
        "name": "Toby Kebbell",
        "character": "Robert Chartoff",
        "profile_path": "/mlYytYJvoEHmhDH2enLtES1098Q.jpg",
        "order": 3
      },
      {
        "id": 45405,
        "name": "Jay Duplass",
        "character": "John Avildsen",
        "profile_path": "/eUY0JDlqzf5pE9pmdvv4IPU3NYn.jpg",
        "order": 4
      },
      {
        "id": 72638,
        "name": "Tracy Letts",
        "character": "Sandy Maddox",
        "profile_path": "/x318yEddF10ASORC5U958C2kowf.jpg",
        "order": 5
      },
      {
        "id": 2876,
        "name": "Matt Dillon",
        "character": "Frank Stallone Sr.",
        "profile_path": "/wVoSUexYH79igPgxIXKWRlV2uBk.jpg",
        "order": 6
      },
      {
        "id": 1388314,
        "name": "Stephan James",
        "character": "Carl Weathers",
        "profile_path": "/itWiVFI7uE8s4QQjcQBbVO0hY7K.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6ae9725a8f2d14f73eff9065",
        "author": "Leno",
        "content": "The way the lead imitates the way Stallone speaks sounds fake and corny but otherwise this is an absolutely great movie. As in most things that have unexpectedly great outcomes l, Rocky came from a combination of many licky circumstances and people pouring absolutely everything they have got into doing a great work. I loke Rocky even more now.",
        "rating": 8.0,
        "created_at": "2026-11-03"
      },
      {
        "id": "6af74204afcb88cef0b2d419",
        "author": "Brent Marchant",
        "content": "Whoever thought that a “making of” movie would turn out better than the picture whose production it was chronicling? Well, maybe this isn’t a bona fide “making of” film in the strictest sense of the term, but the intent is essentially the same. Director Peter Farrelly’s latest outing offers a fact-based interpretation of the behind-the-scenes story of the filming of “Rocky” (19…",
        "rating": 7.0,
        "created_at": "2026-11-13"
      }
    ],
    "similar": []
  },
  {
    "id": 656908,
    "tmdb_id": 656908,
    "title": "Ramayana: Rise of a Legend",
    "original_title": "रामायणम्",
    "overview": "An ancient epic follows a young prince and princess whose marriage and subsequent exile mark the beginning of a legendary journey. Their story of love, duty and destiny sets the stage for greater challenges ahead.",
    "poster_path": "/vBQ7wks68OhJKlb3RnXSl2yXBXK.jpg",
    "backdrop_path": "/prbMZ3DPf8taS6JYQd6igPnm2mA.jpg",
    "release_date": "2026-11-05",
    "vote_average": 7.4,
    "vote_count": 123,
    "popularity": 87,
    "genre_ids": [
      28,
      12,
      14
    ],
    "genre_names": [
      "Action",
      "Adventure",
      "Fantasy"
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
        "id": 14,
        "name": "Fantasy"
      }
    ],
    "runtime": 195,
    "budget": 260000000,
    "revenue": 209334515,
    "status": "Released",
    "tagline": "Our truth. Our history",
    "imdb_id": "tt27988879",
    "original_language": "hi",
    "production_companies": [
      {
        "id": 215476,
        "name": "Monster Mind Creations",
        "logo_path": "/3f4Z38Ub0SDhQixgdoEn8KZHQ58.png"
      },
      {
        "id": 264230,
        "name": "Prime Focus Studios",
        "logo_path": "/vbQOAZuhR8dpjT9BwZ89J3YfUf0.png"
      },
      {
        "id": 31922,
        "name": "DNEG",
        "logo_path": "/omWPoru2LNayUOBqjMBLP9KrFrP.png"
      }
    ],
    "director": "Nitesh Tiwari",
    "trailer_key": "1zip1rNaNYs",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 85034,
        "name": "Ranbir Kapoor",
        "character": "Rama / Parashurama",
        "profile_path": "/ymYNHV9luwgyrw17NXHqbOWTQkg.jpg",
        "order": 0
      },
      {
        "id": 1293681,
        "name": "Yash",
        "character": "Dashanan Ravana",
        "profile_path": "/es8St0vl9otL1XAAZJKYmNpL3Wy.jpg",
        "order": 1
      },
      {
        "id": 1473119,
        "name": "Sai Pallavi",
        "character": "Sita",
        "profile_path": "/qAPdGKUIUEzLibdgVCey7oKvvME.jpg",
        "order": 2
      },
      {
        "id": 1252841,
        "name": "Ravi Dubey",
        "character": "Lakshmana",
        "profile_path": "/dUhZ0E8nchBkjYV0okWfj4BLxy2.jpg",
        "order": 3
      },
      {
        "id": 1228593,
        "name": "Arun Govil",
        "character": "King Dashrath",
        "profile_path": "/xgefRNWurCiwyLSlpnDGgfMIF7H.jpg",
        "order": 4
      },
      {
        "id": 110298,
        "name": "Shobana",
        "character": "Kaikesi",
        "profile_path": "/t6niRFC3xCV6hJSuyC9ACWLSVXu.jpg",
        "order": 5
      },
      {
        "id": 55063,
        "name": "Lara Dutta",
        "character": "Kaikeyi",
        "profile_path": "/tt0qUlMx7tlDa8XyhBm6OQPurG0.jpg",
        "order": 6
      },
      {
        "id": 1143308,
        "name": "Rakul Preet Singh",
        "character": "Surpanakha",
        "profile_path": "/4n4MmOFNyxKc4qMfzyapglvDDlF.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6aef5ca2ea22c6a9f21a2846",
        "author": "krppp@09",
        "content": "An ambitious and visually breathtaking retelling of one of the greatest epics ever told. What makes Ramayana truly special is not just its scale, grand visuals, or technical brilliance, but the timeless story, profound emotions, and cultural significance behind it.\r\n\r\nThe film carries the weight of an epic while reminding us of values that transcend generations righteousness, s…",
        "rating": 10.0,
        "created_at": "2026-11-07"
      },
      {
        "id": "6af69589b4c78683259de505",
        "author": "CinemaSerf",
        "content": "After the Asuras are reduced to living in squalor in underground caves by the Devas, \"Ravan\" (the slightly over-the-top Yash), a son of their Princess, determines to seek the help of the divine Brahma in restoring his people to their rightful homes and driving out their enemies. After a lengthy quest that puts even that for the Holy Grail to shame, that sagely being allows \"Rav…",
        "rating": 7.0,
        "created_at": "2026-11-13"
      }
    ],
    "similar": []
  },
  {
    "id": 1620334,
    "tmdb_id": 1620334,
    "title": "Revenge",
    "original_title": "Zemsta",
    "overview": "When a wife joins forces with her husband's ex-lover, their revenge turns into a messy but moving journey toward friendship and self-acceptance.",
    "poster_path": "/gZr9x7N980CwcOrTYyY90Y8vokf.jpg",
    "backdrop_path": "/9yYJleNiTZYsdFkHh9pV1EK3DhO.jpg",
    "release_date": "2026-12-23",
    "vote_average": 4.7,
    "vote_count": 6,
    "popularity": 248.7,
    "genre_ids": [
      35,
      53,
      80
    ],
    "genre_names": [
      "Comedy",
      "Thriller",
      "Crime"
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
        "id": 80,
        "name": "Crime"
      }
    ],
    "runtime": 96,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt39384188",
    "original_language": "pl",
    "production_companies": [
      {
        "id": 201766,
        "name": "ZPR Media Film & TV",
        "logo_path": "/xSKhGZAUh0sL6kD52iIw4ZhElpO.png"
      }
    ],
    "director": "Kalina Alabrudzińska",
    "trailer_key": null,
    "trailer_name": null,
    "cast": [
      {
        "id": 1724129,
        "name": "Vanessa Aleksander",
        "character": "Agata",
        "profile_path": "/c7QZ7T7Tnxt9m7dS25wsOOvg0Iu.jpg",
        "order": 0
      },
      {
        "id": 140651,
        "name": "Izabela Kuna",
        "character": "Helena",
        "profile_path": "/9HlH5BCTSOwcQ5H7c1M9iPtbddn.jpg",
        "order": 1
      },
      {
        "id": 6643,
        "name": "Michał Żebrowski",
        "character": "Jerzy Herman",
        "profile_path": "/4qzNrGn4V17nDPF3HmJcpk0rLb2.jpg",
        "order": 2
      },
      {
        "id": 2773490,
        "name": "Stanisław Linowski",
        "character": "Kacper",
        "profile_path": "/wf3P8fMUIwKMkq6yTrs89lbOCYe.jpg",
        "order": 3
      },
      {
        "id": 2223968,
        "name": "Zuzanna Lit",
        "character": "Baśka",
        "profile_path": "/stUMrKBIo3r5nCeCsV0rnN4IatR.jpg",
        "order": 4
      },
      {
        "id": 3253726,
        "name": "Dawid Ptak",
        "character": "Seba",
        "profile_path": "/6TKHcsr6lkJpymAKoz0myHBrRYQ.jpg",
        "order": 5
      },
      {
        "id": 1145,
        "name": "Zbigniew Zamachowski",
        "character": "Janusz",
        "profile_path": "/qUi05ZXhKoOMOgBkonKOLuIMf0n.jpg",
        "order": 6
      },
      {
        "id": 2200925,
        "name": "Filip Gurłacz",
        "character": "Michał, the computer guy",
        "profile_path": "/jVoSuORh1CcIlAvXAQife0tTGwX.jpg",
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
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
    "id": 1584720,
    "tmdb_id": 1584720,
    "title": "Recep Ivedik 8 - Part 1: On Tab",
    "original_title": "Recep İvedik 8 - Bölüm 1: Veresiye",
    "overview": "Nurullah’s coffeehouse is on the verge of closing under mounting unpaid tabs. When Recep learns that one of its biggest debtors, Hulusi, was fired and denied his retirement payment, he decides to step in. Taking Hulusi’s place, Recep becomes a security guard for the first time. His new job soon leads him into a string of funny, unexpected, and increasingly complicated adventures in every new role.",
    "poster_path": "/ceBi43r8lBssQ59hFqWxzN1tJ0s.jpg",
    "backdrop_path": "/6IY6Ok90VrBR4Xnr9DIeCeeCYP2.jpg",
    "release_date": "2026-12-11",
    "vote_average": 5.2,
    "vote_count": 23,
    "popularity": 107.9,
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
    "runtime": 88,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt49892305",
    "original_language": "tr",
    "production_companies": [],
    "director": "Togan Gökbakar",
    "trailer_key": null,
    "trailer_name": null,
    "cast": [
      {
        "id": 144191,
        "name": "Şahan Gökbakar",
        "character": "Recep İvedik",
        "profile_path": "/gCNAAe0irKuZpbI1yfEbbWMJteE.jpg",
        "order": 0
      },
      {
        "id": 2452161,
        "name": "Nurullah Çelebi",
        "character": "Nurullah",
        "profile_path": "/9q9wQnAuGfjTqOm80Sb68bE6c06.jpg",
        "order": 1
      },
      {
        "id": 1322623,
        "name": "İrfan Kangı",
        "character": "Vedat Amir",
        "profile_path": "/18IJOT6KaWgUbJWxJfWL2Vg3SMT.jpg",
        "order": 2
      },
      {
        "id": 3510186,
        "name": "Kerem Poyraz Kayaalp",
        "character": "Serkan",
        "profile_path": "/owYGOsaZpYRhtal9hSvDY5G2TVU.jpg",
        "order": 3
      },
      {
        "id": 1159712,
        "name": "Eray Türk",
        "character": "Sinan",
        "profile_path": "/cJzZjIDBKbiGXg91tFFsiPw2h6t.jpg",
        "order": 4
      },
      {
        "id": 6141782,
        "name": "Bülent Özgen",
        "character": "İbrahim",
        "profile_path": null,
        "order": 5
      },
      {
        "id": 3146680,
        "name": "Fatma Tezcan",
        "character": "Zeynep",
        "profile_path": "/2BWO7tJkAFWf9qKMpFPsiGxc4fZ.jpg",
        "order": 6
      },
      {
        "id": 4554737,
        "name": "Sonat Tokuç",
        "character": "",
        "profile_path": "/8hP94JhhEmSXcnA94YqK1qVGGT0.jpg",
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 438631,
    "tmdb_id": 438631,
    "title": "Dune",
    "original_title": "Dune",
    "overview": "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people. As malevolent forces explode into conflict over the planet's exclusive supply of the most precious resource in existence - a commodity capable of unlocking humanity's greatest potential - only those who can conquer their fear will survive.",
    "poster_path": "/v1tRXZ4JtD2Iv6fjkPvT4GiwslV.jpg",
    "backdrop_path": "/fAccm71iLrz8MTZ5ite2hgWV7I4.jpg",
    "release_date": "2021-09-15",
    "vote_average": 7.8,
    "vote_count": 16460,
    "popularity": 118,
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
    "runtime": 155,
    "budget": 165000000,
    "revenue": 410668500,
    "status": "Released",
    "tagline": "It begins.",
    "imdb_id": "tt1160419",
    "original_language": "en",
    "production_companies": [
      {
        "id": 923,
        "name": "Legendary Pictures",
        "logo_path": "/5UQsZrfbfG2dYJbx8DxfoTr2Bvu.png"
      }
    ],
    "director": "Denis Villeneuve",
    "trailer_key": "n9xhJrPXop4",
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
        "id": 933238,
        "name": "Rebecca Ferguson",
        "character": "Lady Jessica Atreides",
        "profile_path": "/lJloTOheuQSirSLXNA3JHsrMNfH.jpg",
        "order": 1
      },
      {
        "id": 25072,
        "name": "Oscar Isaac",
        "character": "Duke Leto Atreides",
        "profile_path": "/dW5U5yrIIPmMjRThR9KT2xH6nTz.jpg",
        "order": 2
      },
      {
        "id": 117642,
        "name": "Jason Momoa",
        "character": "Duncan Idaho",
        "profile_path": "/rsdpJXHtKDq4oAlWQyF01N4neBV.jpg",
        "order": 3
      },
      {
        "id": 1640,
        "name": "Stellan Skarsgård",
        "character": "Baron Vladimir Harkonnen",
        "profile_path": "/mW7xmtGV4y79kQGn0zkKVGDMAmw.jpg",
        "order": 4
      },
      {
        "id": 196179,
        "name": "Stephen McKinley Henderson",
        "character": "Thufir Hawat",
        "profile_path": "/z2weSPo4sdMNj47tP5o0me41r2z.jpg",
        "order": 5
      },
      {
        "id": 16851,
        "name": "Josh Brolin",
        "character": "Gurney Halleck",
        "profile_path": "/7QpneI3HoZCCDVPyWx3p3t7yeo7.jpg",
        "order": 6
      },
      {
        "id": 3810,
        "name": "Javier Bardem",
        "character": "Stilgar",
        "profile_path": "/zfRID0jx8DKBluPGU9xtk9sZWUt.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "616262f133ec2600456a6d65",
        "author": "RADIO1'S MR. MOVIE!-MAD AMI 🌠",
        "content": "\r\n**FABULOUS 🥇🥇🥇🥇 . . . . And , Oh , Yes . . . . Hans Zimmer's Score's Already Got \"OSCAR\" Written On It 😉 ; & EXPECT A WHOLE \" HOST OF OTHER _MAJOR_ NOMINATIONS - AS WELL \"**\r\n\r\nThis Is A **- _B I G_ -** Screen - MINI - Review. Picture Viewed Oct. 07, 2021 ; At Vox Cinemas , U . A . E\r\n\r\n______________________________________________________\r\n\r\nPaul Atreides : \" Fear is t…",
        "rating": 10.0,
        "created_at": "2021-10-10"
      },
      {
        "id": "616d9b3abf31f20043e2cbb1",
        "author": "Habenula",
        "content": "The worst movie I've ever seen. Don't waste your time.",
        "rating": 1.0,
        "created_at": "2021-10-18"
      }
    ],
    "similar": []
  },
  {
    "id": 1300968,
    "tmdb_id": 1300968,
    "title": "The Hunger Games: Sunrise on the Reaping",
    "original_title": "The Hunger Games: Sunrise on the Reaping",
    "overview": "Return to the world of Panem 24 years before Katniss Everdeen volunteers in her sister's place, commencing on the morning of the reaping of the 50th Hunger Games, also known as the Second Quarter Quell.",
    "poster_path": "/5ffVOGY3x3Sn3jovzvycJeizpks.jpg",
    "backdrop_path": "/aqFZcr2dxSZ2UwWSo1WC6C0rwDf.jpg",
    "release_date": "2026-11-18",
    "vote_average": 7.6,
    "vote_count": 813,
    "popularity": 117.1,
    "genre_ids": [
      878,
      28,
      12
    ],
    "genre_names": [
      "Science Fiction",
      "Action",
      "Adventure"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 159,
    "budget": 150000000,
    "revenue": 585462492,
    "status": "Released",
    "tagline": "Welcome to the Second Quarter Quell.",
    "imdb_id": "tt32558705",
    "original_language": "en",
    "production_companies": [
      {
        "id": 1632,
        "name": "Lionsgate",
        "logo_path": "/cisLn1YAUuptXVBa0xjq7ST9cH0.png"
      },
      {
        "id": 5420,
        "name": "Color Force",
        "logo_path": "/dlW4Kh5dNieKNURnymsu57y6fMf.png"
      },
      {
        "id": 161357,
        "name": "about:blank",
        "logo_path": "/kQlxsHQKQsDOXmKPZVqEyL827NJ.png"
      }
    ],
    "director": "Francis Lawrence",
    "trailer_key": "fS35YSjopjE",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 4744857,
        "name": "Joseph Zada",
        "character": "Haymitch Abernathy",
        "profile_path": "/9im3Kn4J41tK2j90E3YhKbjd8qg.jpg",
        "order": 0
      },
      {
        "id": 88124,
        "name": "Jesse Plemons",
        "character": "Plutarch Heavensbee",
        "profile_path": "/v6WBJbm02mfzLhs8zeUzFRDtoly.jpg",
        "order": 1
      },
      {
        "id": 1172108,
        "name": "Mckenna Grace",
        "character": "Maysilee Donner / Merrilee Donner",
        "profile_path": "/liUIubLxm7uaClq1ASwDOx0mwnq.jpg",
        "order": 2
      },
      {
        "id": 5469,
        "name": "Ralph Fiennes",
        "character": "President Snow",
        "profile_path": "/tJr9GcmGNHhLVVEH3i7QYbj6hBi.jpg",
        "order": 3
      },
      {
        "id": 515,
        "name": "Glenn Close",
        "character": "Drusilla Sickle",
        "profile_path": "/4VHZ1GfLwN7MUgApy0LCBzdDF9L.jpg",
        "order": 4
      },
      {
        "id": 1842860,
        "name": "Whitney Peak",
        "character": "Lenore Dove",
        "profile_path": "/AmfuOBQkvTmSvYNdtWDjfflkgmj.jpg",
        "order": 5
      },
      {
        "id": 18050,
        "name": "Elle Fanning",
        "character": "Effie Trinket",
        "profile_path": "/e8CUyxQSE99y5IOfzSLtHC0B0Ch.jpg",
        "order": 6
      },
      {
        "id": 18793,
        "name": "Kieran Culkin",
        "character": "Caesar Flickerman",
        "profile_path": "/4TiNEWVb5R0E62H9ljkY9RU4PoK.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6afc5e34b26d578ceab68f4c",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://movieswetextedabout.com/the-hunger-games-sunrise-on-the-reaping-movie-review-joseph-zada-gives-haymitch-the-story-he-deserved/\r\n\r\nRating: B+\r\n\r\nTHE HUNGER GAMES: SUNRISE ON THE REAPING is my second favorite film in the franchise. Joseph Zada is extremely compelling in his first big lead, and the story finally turns Haymitch from a familiar arc…",
        "rating": 7.0,
        "created_at": "2026-11-17"
      },
      {
        "id": "6afea561c3e648bd1ec568b3",
        "author": "phuccuongnguyen",
        "content": "Good movie! Good movie! Good movie! Good movie! Good movie! Good movie!Good movie!Good movie!Good movie!",
        "rating": 10.0,
        "created_at": "2026-11-19"
      }
    ],
    "similar": []
  },
  {
    "id": 687163,
    "tmdb_id": 687163,
    "title": "Project Hail Mary",
    "original_title": "Project Hail Mary",
    "overview": "Science teacher Ryland Grace wakes up on a spaceship light years from home with no recollection of who he is or how he got there. As his memory returns, he begins to uncover his mission: solve the riddle of the mysterious substance causing the sun to die out. He must call on his scientific knowledge and unorthodox ideas to save everything on Earth from extinction.",
    "poster_path": "/kWZ7RkvFqxjgmSzveIF4NwOG9qW.jpg",
    "backdrop_path": "/x8b8YeTtLk7uLgUQmxJzpwEU2Ux.jpg",
    "release_date": "2026-03-15",
    "vote_average": 8.6,
    "vote_count": 9444,
    "popularity": 81.9,
    "genre_ids": [
      878,
      12,
      35
    ],
    "genre_names": [
      "Science Fiction",
      "Adventure",
      "Comedy"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 35,
        "name": "Comedy"
      }
    ],
    "runtime": 157,
    "budget": 200000000,
    "revenue": 684639091,
    "status": "Released",
    "tagline": "Believe in the Hail Mary.",
    "imdb_id": "tt12042730",
    "original_language": "en",
    "production_companies": [
      {
        "id": 77973,
        "name": "Lord Miller",
        "logo_path": "/fAajboa3w8LNvweN0hNZ4K0z03L.png"
      },
      {
        "id": 210099,
        "name": "Amazon MGM Studios",
        "logo_path": "/g5oRCNCi8kNVb8gEoSoIcqkhjmR.png"
      },
      {
        "id": 84041,
        "name": "Pascal Pictures",
        "logo_path": "/nw4kyc29QRpNtFbdsBHkRSFavvt.png"
      }
    ],
    "director": "Phil Lord",
    "trailer_key": "m08TxIsFTRI",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 30614,
        "name": "Ryan Gosling",
        "character": "Ryland Grace",
        "profile_path": "/9VNFtyuhEe1yx2uG5ZIjF4EFbLS.jpg",
        "order": 0
      },
      {
        "id": 7152,
        "name": "Sandra Hüller",
        "character": "Eva Stratt",
        "profile_path": "/eytKTAVD9fP8kklbW4dMilbceig.jpg",
        "order": 1
      },
      {
        "id": 2096164,
        "name": "James Ortiz",
        "character": "Rocky (voice)",
        "profile_path": "/unzBwVsoq8rAH8BAYlPR1zsWQ4E.jpg",
        "order": 2
      },
      {
        "id": 2320708,
        "name": "Lionel Boyce",
        "character": "Carl",
        "profile_path": "/hpIxX5nkfA3pWCW8rYkEUCSBVyS.jpg",
        "order": 3
      },
      {
        "id": 1454946,
        "name": "Milana Vayntrub",
        "character": "Olesya Ilyukhina",
        "profile_path": "/i5Cou9ExwTZvRRtl79V75CsI7oC.jpg",
        "order": 4
      },
      {
        "id": 2131,
        "name": "Ken Leung",
        "character": "Yao",
        "profile_path": "/hpatUP6u74gkpDRmn9voNY9V43O.jpg",
        "order": 5
      },
      {
        "id": 3554544,
        "name": "Priya Kansara",
        "character": "Mary (voice)",
        "profile_path": "/uW3HD0tbOSZD0UtudHGKeQilWy5.jpg",
        "order": 6
      },
      {
        "id": 1749206,
        "name": "Mia Soteriou",
        "character": "Dr. Browne",
        "profile_path": "/bU4Twfk4as290gPFouByj7Wjd2.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "69b5d453821bed9db695f04d",
        "author": "Brent Marchant",
        "content": "When times are tough and world-weary souls have looked for an avenue of escapism to retreat from their woes, worries and weltschmerz, they’ve often flocked to the movies to relieve that pent-up pressure. And, at a time when it feels like the world is going to you-know-where in a you-know-what (like now), that’s true more than ever. So it’s with that in mind that this much-antic…",
        "rating": 6.0,
        "created_at": "2026-03-14"
      },
      {
        "id": "69b70a9fc381c96b905ca155",
        "author": "CinemaSerf",
        "content": "I think this might be my favourite sci-fi film since “Galaxy Quest” (1999) and like that, this is a solid and entertaining story led by an actor who is quite possibly getting better looking and more charismatic as he gets older. “Grace” (Ryan Gosling) is the kind of interactive science teacher that I’d have loved. Few text books, just gadgets, gizmos and beanbag factoids that a…",
        "rating": 8.0,
        "created_at": "2026-03-15"
      }
    ],
    "similar": []
  },
  {
    "id": 1480276,
    "tmdb_id": 1480276,
    "title": "Inherit",
    "original_title": "คุณยายวรนาฏ",
    "overview": "Follows a wealthy family whose polished exterior begins to crack when an ancient centipede spirit infiltrates their bloodline.",
    "poster_path": "/mcHtO8g68IESEsoAwg4kJzztMlV.jpg",
    "backdrop_path": "/hLVFiEzMDsYk6CW5kpPE1T7f4WL.jpg",
    "release_date": "2026-11-19",
    "vote_average": 7.3,
    "vote_count": 3,
    "popularity": 65.9,
    "genre_ids": [
      27,
      53,
      9648
    ],
    "genre_names": [
      "Horror",
      "Thriller",
      "Mystery"
    ],
    "genres": [
      {
        "id": 27,
        "name": "Horror"
      },
      {
        "id": 53,
        "name": "Thriller"
      },
      {
        "id": 9648,
        "name": "Mystery"
      }
    ],
    "runtime": 128,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "I've chosen you.",
    "imdb_id": "tt36948856",
    "original_language": "th",
    "production_companies": [
      {
        "id": 93758,
        "name": "GDH 559",
        "logo_path": "/g5TvAwkWnZyoZtVTpGo9eQT2EQ1.png"
      },
      {
        "id": 283140,
        "name": "TOFU Films",
        "logo_path": null
      }
    ],
    "director": "Banjong Pisanthanakun",
    "trailer_key": "Iho_Pe9VqkM",
    "trailer_name": "คุณยายวรนาฏ | ตัวอย่างอย่างเป็นทางการ | 19 พ.ย. ในโรงภาพยนตร์",
    "cast": [
      {
        "id": 1167603,
        "name": "Davika Hoorne",
        "character": "Woranart",
        "profile_path": "/dAPMDffwxEgGT2DQnVH493JaB8T.jpg",
        "order": 0
      },
      {
        "id": 3831524,
        "name": "Thitiya Jirapornsilp",
        "character": "Oui",
        "profile_path": "/oyfkz9HkhnrEN1kUqHCK8Wf5YZQ.jpg",
        "order": 1
      },
      {
        "id": 565528,
        "name": "Sinjai Plengpanich",
        "character": "Sudaduang",
        "profile_path": "/aKhbILxNLfWjSUa2WPMU5Jjd7yA.jpg",
        "order": 2
      },
      {
        "id": 1345508,
        "name": "Warattaya Nilkuha",
        "character": "Saengboon",
        "profile_path": "/jku3SbQJ5vGN3vVi16EYgvZV8tI.jpg",
        "order": 3
      },
      {
        "id": 3294125,
        "name": "Trin Settachoke",
        "character": "Olarn",
        "profile_path": "/x1uwpXmISKVbaEEpy0WFe3IFJg2.jpg",
        "order": 4
      },
      {
        "id": 555778,
        "name": "Pongsatorn Jongwilas",
        "character": "Roj",
        "profile_path": "/yNatemxogO9JJ8pFXLLMMbBZxGE.jpg",
        "order": 5
      },
      {
        "id": 3391683,
        "name": "Pakin Kuna-anuwit",
        "character": "Rangsan",
        "profile_path": "/r4kRZrX9E6Dwu574iewgCys3jwW.jpg",
        "order": 6
      },
      {
        "id": 3176051,
        "name": "Chayanon Phakthin",
        "character": "Tat",
        "profile_path": "/v80iWio1Gr8ApjLv9itZnIyqiX0.jpg",
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 1567605,
    "tmdb_id": 1567605,
    "title": "Ebenezer",
    "original_title": "Ebenezer",
    "overview": "An elderly miser embarks on a supernatural journey after visits from the ghost of his former business partner and the Spirits of Christmas Past, Present, and Yet to Come force him to confront his past and fight for a second chance at happiness.",
    "poster_path": "/dW6CyAIlQTsvdJ3bLrCxY2SSchn.jpg",
    "backdrop_path": "/274ahmbkJSzdmcWrWSTu9DFv5rp.jpg",
    "release_date": "2026-11-11",
    "vote_average": 7.5,
    "vote_count": 404,
    "popularity": 78.2,
    "genre_ids": [
      14,
      35
    ],
    "genre_names": [
      "Fantasy",
      "Comedy"
    ],
    "genres": [
      {
        "id": 14,
        "name": "Fantasy"
      },
      {
        "id": 35,
        "name": "Comedy"
      }
    ],
    "runtime": 115,
    "budget": 38000000,
    "revenue": 150516887,
    "status": "Released",
    "tagline": "Before he was Scrooge, he was…",
    "imdb_id": "tt38773219",
    "original_language": "en",
    "production_companies": [
      {
        "id": 4,
        "name": "Paramount Pictures",
        "logo_path": "/mMr8s78RBL5nzBzkvak9YtwjWQO.png"
      },
      {
        "id": 216687,
        "name": "Domain Entertainment",
        "logo_path": "/kKVYqekveOvLK1IgqdJojLjQvtu.png"
      },
      {
        "id": 305807,
        "name": "Wattsco",
        "logo_path": null
      }
    ],
    "director": "Ti West",
    "trailer_key": "A7lyvgnDuDE",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 85,
        "name": "Johnny Depp",
        "character": "Ebenezer Scrooge",
        "profile_path": "/k2xt6EUxQDwYRKIyI4IBdZxfs8n.jpg",
        "order": 0
      },
      {
        "id": 10989,
        "name": "Rupert Grint",
        "character": "Bob Cratchit",
        "profile_path": "/hYSX3RIxe2nA6A9EBfEDYZ36mYF.jpg",
        "order": 1
      },
      {
        "id": 1315036,
        "name": "Daisy Ridley",
        "character": "Clara",
        "profile_path": "/9XO1HIKhefHCn7t1D568XcAlHyS.jpg",
        "order": 2
      },
      {
        "id": 1327,
        "name": "Ian McKellen",
        "character": "Jacob Marley",
        "profile_path": "/5cnnnpnJG6TiYUSS7qgJheUZgnv.jpg",
        "order": 3
      },
      {
        "id": 127558,
        "name": "Andrea Riseborough",
        "character": "Ghost of Christmas Past",
        "profile_path": "/9f975GWIWksWQrSgKaaBQlxBKoh.jpg",
        "order": 4
      },
      {
        "id": 237455,
        "name": "Sam Claflin",
        "character": "Fred",
        "profile_path": "/e5CU4tjCNZFfm7ITmZfzjZse2Bb.jpg",
        "order": 5
      },
      {
        "id": 2028037,
        "name": "Tramell Tillman",
        "character": "Ghost of Christmas Present",
        "profile_path": "/bEA15zMnkcXlRroYjKrFUWiiK7y.jpg",
        "order": 6
      },
      {
        "id": 3706720,
        "name": "Arthur Conti",
        "character": "Young Ebenezer",
        "profile_path": "/pnO8qBwvLJfN54UaKsy0QQlAc8u.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6a63579d812e2d96cb40e39b",
        "author": "druscilla_of_old",
        "content": "Incredible how low and fast Ti West has sunk. He's gone from directing some of the best horror movies to acting as a rehabilitator for rapists and wifebeaters who can't act for shit. (Playing drunk is not acting.) The Hollywood boy's club has been trying so hard to bring back Johnny Depp as if the whole world does not know he's a 3-judge, 12-count, adjudged wifebeater and ra\\*\\…",
        "rating": 1.0,
        "created_at": "2026-07-24"
      },
      {
        "id": "6afcfa0392d707f751827a26",
        "author": "GenerationofSwine",
        "content": "Well the last review wasn't a review on the movie, it was a political rant from someone about Johnny Depp despite the court ruling.  And I haven't seen the movie yet because it was only released a few days ago, but just telling people to go see it and ignore the ultra woke rant, and if you enjoy it you enjoy it and if you don't you don't, but either way there's no need for the …",
        "rating": null,
        "created_at": "2026-11-18"
      }
    ],
    "similar": []
  },
  {
    "id": 1765072,
    "tmdb_id": 1765072,
    "title": "You Can See Everything",
    "original_title": "You Can See Everything",
    "overview": "Thirty-four days before she's sent to prison, notorious Silicon Valley founder Elizabeth Holmes invites a skeptical film crew to document her every move. What begins as an intimate portrait of an enigmatic felon becomes a mind-bending three-year journey into the abyss.",
    "poster_path": "/mVh3qkw2NUFxWWyF0G1hg2Wh0K5.jpg",
    "backdrop_path": "/fnIcdPVaO4JAzfLhv8OVEqFK6a7.jpg",
    "release_date": "2026-10-16",
    "vote_average": 8.3,
    "vote_count": 647,
    "popularity": 60.5,
    "genre_ids": [
      99
    ],
    "genre_names": [
      "Documentary"
    ],
    "genres": [
      {
        "id": 99,
        "name": "Documentary"
      }
    ],
    "runtime": 175,
    "budget": 7000000,
    "revenue": 134607014,
    "status": "Released",
    "tagline": "See it to believe it.",
    "imdb_id": "tt45368240",
    "original_language": "en",
    "production_companies": [
      {
        "id": 64265,
        "name": "Blow Out Productions",
        "logo_path": "/vB1WQzZTnaxG4zHb1svrkfumOma.png"
      },
      {
        "id": 215699,
        "name": "To Be Formed",
        "logo_path": "/7Qqs6Jw4Z9e3uwtOh9QF9ydpVy9.png"
      },
      {
        "id": 41077,
        "name": "A24",
        "logo_path": "/1ZXsGaFPgrgS6ZZGS37AqD5uU12.png"
      }
    ],
    "director": "Nathan Fielder",
    "trailer_key": "HvW_N5p1q44",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 2269143,
        "name": "Elizabeth Holmes",
        "character": "Self",
        "profile_path": "/s7ej8dZ7zncd4nPBrkBUbArnTJl.jpg",
        "order": 0
      },
      {
        "id": 1212667,
        "name": "Nathan Fielder",
        "character": "Self",
        "profile_path": "/x0UOcjml8WnBfnb89QOh0iXM0w0.jpg",
        "order": 1
      },
      {
        "id": 6462200,
        "name": "Billy Evans",
        "character": "Self",
        "profile_path": "/tLOCcMkylvIES7ZKFv6Dks6XmD.jpg",
        "order": 2
      },
      {
        "id": 71070,
        "name": "Amanda Seyfried",
        "character": "Self / Elizabeth Holmes",
        "profile_path": "/gPNOoCM0Wk2qzUMAonnFY6hI80a.jpg",
        "order": 3
      },
      {
        "id": 984629,
        "name": "Christopher Abbott",
        "character": "Billy Evans",
        "profile_path": "/bE7zzh60RXydH3p632ZZSmsTlcn.jpg",
        "order": 4
      },
      {
        "id": 1405665,
        "name": "Lance Oppenheim",
        "character": "Self",
        "profile_path": "/h12zgCaZ24imkZlw0nry9T9mjGD.jpg",
        "order": 5
      },
      {
        "id": 6552342,
        "name": "Christian Rasmus Holmes IV",
        "character": "Self",
        "profile_path": "/m27JLpdojcJXaRM9gGUaomSUz0a.jpg",
        "order": 6
      },
      {
        "id": 6552346,
        "name": "Noel Anne Holmes",
        "character": "Self",
        "profile_path": "/ja5uFBObNtfDTCq8ETefkoxoV47.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6ad7d0aa7c52512e7a7ce38d",
        "author": "Chris Sawin",
        "content": "*You Can See Everything* is genuinely tense and deceptively riveting. It takes the audience on a remarkable journey full of outrageous revelations, and yet the biggest secrets are never revealed.\r\n\r\nhttps://bit.ly/YCSE",
        "rating": 9.0,
        "created_at": "2026-10-20"
      },
      {
        "id": "6ada7448f95725cfd5404280",
        "author": "TheFilmCritics.org",
        "content": "If you enjoy tidy documentaries that answer all questions and provide a definitive resolution—this isn’t the movie for you. *You Can See Everything* is an absorbing film that invites endless interpretation while remaining elusive about what, exactly, it wants to say. There is plenty to chew on here, and the film's greatest strength may also be its most significant weakness: it …",
        "rating": 7.0,
        "created_at": "2026-10-22"
      }
    ],
    "similar": []
  },
  {
    "id": 1515392,
    "tmdb_id": 1515392,
    "title": "Bad Day",
    "original_title": "Bad Day",
    "overview": "On one of the worst and wildest days of her life, single mom Joy fights to keep one little promise to her daughter.",
    "poster_path": "/73tLeWhmuXxpLvAIkhvy94h5HQ.jpg",
    "backdrop_path": "/rjZyftXMGmrMMxvbULQpacqhkSi.jpg",
    "release_date": "2026-12-11",
    "vote_average": 6.2,
    "vote_count": 258,
    "popularity": 58.7,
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
    "runtime": 103,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Cameron Diaz is having a very Bad Day.",
    "imdb_id": "tt37593192",
    "original_language": "en",
    "production_companies": [
      {
        "id": 228007,
        "name": "Good One",
        "logo_path": null
      },
      {
        "id": 178464,
        "name": "Netflix",
        "logo_path": "/tyHnxjQJLH6h4iDQKhN5iqebWmX.png"
      }
    ],
    "director": "Jake Szymanski",
    "trailer_key": "zHSYXDLH4io",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 6941,
        "name": "Cameron Diaz",
        "character": "Joy",
        "profile_path": "/tIWUyvmJayu8gtbrzCWC0L3H8kH.jpg",
        "order": 0
      },
      {
        "id": 1761634,
        "name": "Rhenzy Feliz",
        "character": "Casey",
        "profile_path": "/b2Ba7MLybozIRdvZquimRGOHE0V.jpg",
        "order": 1
      },
      {
        "id": 1075037,
        "name": "Danielle Brooks",
        "character": "Detective Jackson",
        "profile_path": "/hwrMFbcALcqrV7S2pRP9C5BXrU0.jpg",
        "order": 2
      },
      {
        "id": 1496341,
        "name": "Jessica Belkin",
        "character": "Bella",
        "profile_path": "/9pc0dsKKRJ8CzHB6aA5WVAP8cwT.jpg",
        "order": 3
      },
      {
        "id": 18977,
        "name": "Ed O'Neill",
        "character": "Henry",
        "profile_path": "/4RrxSno3UEtGWuMm4yJoaFzckpL.jpg",
        "order": 4
      },
      {
        "id": 3631835,
        "name": "John Higgins",
        "character": "Detective Madewell",
        "profile_path": "/nr8XrAlXP9yaQyFJaZ7E8VdnFE5.jpg",
        "order": 5
      },
      {
        "id": 3264949,
        "name": "Emma Pearson",
        "character": "Katie",
        "profile_path": "/rBo4zxPzSHlyv9Yu92soZWFpOxb.jpg",
        "order": 6
      },
      {
        "id": 222121,
        "name": "Ben Schwartz",
        "character": "Ed Crombie",
        "profile_path": "/hWEQe66jXUAGVhbU5dy8s0IrrAQ.jpg",
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 1300926,
    "tmdb_id": 1300926,
    "title": "The Angry Birds Movie 3",
    "original_title": "The Angry Birds Movie 3",
    "overview": "Red faces his greatest challenge yet—surviving fatherhood… while saving the world.",
    "poster_path": "/xyml31x5gu23tOMIFJ43XO4aTD6.jpg",
    "backdrop_path": "/ieAytQ8YcWEZGQpbBy7vHVddwd.jpg",
    "release_date": "2026-12-23",
    "vote_average": 7.5,
    "vote_count": 8,
    "popularity": 47.9,
    "genre_ids": [
      12,
      16,
      35,
      10751,
      878
    ],
    "genre_names": [
      "Adventure",
      "Animation",
      "Comedy",
      "Family",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 16,
        "name": "Animation"
      },
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 10751,
        "name": "Family"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 98,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "One big angry family.",
    "imdb_id": "tt32557122",
    "original_language": "en",
    "production_companies": [
      {
        "id": 91920,
        "name": "Rovio Animation",
        "logo_path": "/e4RmN11AuFTkhDjQFeNng3Fyqzx.png"
      },
      {
        "id": 168701,
        "name": "Sega of America",
        "logo_path": "/vWdZFT4V64CCv12D10m44duQjyg.png"
      },
      {
        "id": 230793,
        "name": "Flywheel Media",
        "logo_path": null
      }
    ],
    "director": "John Rice",
    "trailer_key": "a9DB_aUMzME",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 58224,
        "name": "Jason Sudeikis",
        "character": "Red (voice)",
        "profile_path": "/uuacnP9DOHMsmj8FhBi0cWWDgrn.jpg",
        "order": 0
      },
      {
        "id": 54415,
        "name": "Josh Gad",
        "character": "Chuck (voice)",
        "profile_path": "/17iKlfWZBDTAucqjkhRKHr9xjIz.jpg",
        "order": 1
      },
      {
        "id": 1453801,
        "name": "Rachel Bloom",
        "character": "Silver (voice)",
        "profile_path": "/hfnU70X7QOdiURFEd1hM7gQIe6J.jpg",
        "order": 2
      },
      {
        "id": 2604515,
        "name": "Emma Myers",
        "character": "June (voice)",
        "profile_path": "/v1Y8RP39135ZOary9M4MbkrCAdn.jpg",
        "order": 3
      },
      {
        "id": 2867506,
        "name": "Walker Scobell",
        "character": "Glider (voice)",
        "profile_path": "/gfIZFH6SpwpOU8zc04e5MkeJcj2.jpg",
        "order": 4
      },
      {
        "id": 62862,
        "name": "Danny McBride",
        "character": "Bomb (voice)",
        "profile_path": "/sVFPzl2t5QlGudQKWAszIWZCXZv.jpg",
        "order": 5
      },
      {
        "id": 3725495,
        "name": "Marcello Hernández",
        "character": "Kurt (voice)",
        "profile_path": "/1HwInMPGpJ9Ne2eHe1Zirk6IDSN.jpg",
        "order": 6
      },
      {
        "id": 1500059,
        "name": "Tim Robinson",
        "character": "Porkchop (voice)",
        "profile_path": "/tS0CF1hO6sUd6GGdBnz5lkHpeaG.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b27db179a43941c976bbbd9",
        "author": "extremecreator20",
        "content": "It was the funniest and most entertaining movie I've seen in a long time. The catastrophe didn't hit hard enough in my opinion, although it did what it was supposed to do.",
        "rating": 10.0,
        "created_at": "2026-12-20"
      },
      {
        "id": "6b2989da0024333d1974aab8",
        "author": "ReviewedbyMe",
        "content": "Spoiler review  \r\n\r\n\r\nIf a film starts with an over-the-top obnoxious Mr. Beast voice over, you know you're in for a terrible watch. I am going to be positive before going into the neverending negatives -- it has some good jokes which actually land, but sadly they are drawn out by a painfully generic \"father's kids don't like him and he's struggling as a father\" trope for an en…",
        "rating": 2.0,
        "created_at": "2026-12-21"
      }
    ],
    "similar": []
  },
  {
    "id": 1381273,
    "tmdb_id": 1381273,
    "title": "Paper Tiger",
    "original_title": "Paper Tiger",
    "overview": "Two brothers become entangled in a scheme that turns out to be too good to be true. As they try to navigate their way through the dangerous world of the Russian mafia, family bonds begin to fray with life-altering consequences.",
    "poster_path": "/p6oLmq5KmuWY6uRXBQBL2q30jia.jpg",
    "backdrop_path": "/7QshsnWS3NIZp60qMgcYm1C6dxm.jpg",
    "release_date": "2026-11-13",
    "vote_average": 7.1,
    "vote_count": 202,
    "popularity": 40.8,
    "genre_ids": [
      80,
      18,
      53
    ],
    "genre_names": [
      "Crime",
      "Drama",
      "Thriller"
    ],
    "genres": [
      {
        "id": 80,
        "name": "Crime"
      },
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 115,
    "budget": 15000000,
    "revenue": 6194824,
    "status": "Released",
    "tagline": "All debts are paid in blood.",
    "imdb_id": "tt34385689",
    "original_language": "en",
    "production_companies": [
      {
        "id": 30666,
        "name": "RT Features",
        "logo_path": "/g8LmDZVFWDRJW72sj0nAj1gh8ac.png"
      },
      {
        "id": 176106,
        "name": "Leone Film Group",
        "logo_path": "/pvIH3cW987c4UKcKWnmq8V3nK0v.png"
      },
      {
        "id": 19671,
        "name": "Keep Your Head Productions",
        "logo_path": "/8g2hBphdYM8Fc5r4o0hfGXBnquv.png"
      }
    ],
    "director": "James Gray",
    "trailer_key": "MLwTyQOhBkw",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1023139,
        "name": "Adam Driver",
        "character": "Gary Pearl",
        "profile_path": "/b5w381C8Z33D1iF30KT4k8tJNsk.jpg",
        "order": 0
      },
      {
        "id": 996701,
        "name": "Miles Teller",
        "character": "Irwin Pearl",
        "profile_path": "/aNXCuzvek1uLhI7TzCFNQ4E1MYJ.jpg",
        "order": 1
      },
      {
        "id": 1245,
        "name": "Scarlett Johansson",
        "character": "Hester Pearl",
        "profile_path": "/mjReG6rR7NPMEIWb1T4YWtV11ty.jpg",
        "order": 2
      },
      {
        "id": 5267696,
        "name": "Gavin Goudey",
        "character": "Scott Pearl",
        "profile_path": "/bMLs3rapyMb6QRfSQmONbxOBBoQ.jpg",
        "order": 3
      },
      {
        "id": 3248827,
        "name": "Roman Engel",
        "character": "Benjamin Pearl",
        "profile_path": "/1aeMaHeWCABGCmCo4xQjOZkGMK7.jpg",
        "order": 4
      },
      {
        "id": 161939,
        "name": "Cindy Katz",
        "character": "Iris Belfer",
        "profile_path": "/eJL5cVTyvGd62CN1rtVml1uSxA1.jpg",
        "order": 5
      },
      {
        "id": 2115279,
        "name": "Yavor Vesselinov",
        "character": "Alexei Yunov",
        "profile_path": "/4OerAYwRyXDeWD4UiPQvU8J1v4d.jpg",
        "order": 6
      },
      {
        "id": 1267043,
        "name": "Victor Ptak",
        "character": "Semion Bogoyavich",
        "profile_path": "/89laHqO4cHbbUe8pRAMdzy1mMAz.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b168bbc64624dece0eff9de",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://www.manuelsbento.com/paper-tiger-2026-james-grays-direction-is-undone-by-his-own-screenplay/\r\n\r\nRating: C-\r\n\r\nPAPER TIGER is another case of a great director unable to elevate a poor script. Adam Driver gives one of his best performances in years, as a charming character who refuses to become the shady-relative cliché, and James Gray's craft s…",
        "rating": 4.0,
        "created_at": "2026-12-07"
      }
    ],
    "similar": []
  },
  {
    "id": 1422041,
    "tmdb_id": 1422041,
    "title": "LA BOLA NEGRA",
    "original_title": "La bola negra",
    "overview": "The intertwined lives of three men in three different eras, three lives intimately linked by sexuality and desire, pain, and legacy.",
    "poster_path": "/jT5SR5qc9KvVg7HUEmjMWEUYMce.jpg",
    "backdrop_path": "/wM4LLukeBIfhjn7LcVP6VIced4p.jpg",
    "release_date": "2026-09-25",
    "vote_average": 7.8,
    "vote_count": 429,
    "popularity": 40.4,
    "genre_ids": [
      18,
      10752
    ],
    "genre_names": [
      "Drama",
      "War"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 10752,
        "name": "War"
      }
    ],
    "runtime": 159,
    "budget": 17000000,
    "revenue": 53950116,
    "status": "Released",
    "tagline": "Love leaves a legacy.",
    "imdb_id": "tt35511966",
    "original_language": "es",
    "production_companies": [
      {
        "id": 67412,
        "name": "Movistar Plus",
        "logo_path": "/vgVqq5hunVs8GN5Je9d9rG7Q2NU.png"
      },
      {
        "id": 5125,
        "name": "Le Pacte",
        "logo_path": "/t3oWTsVukmEzrZzvfr37XRBibo5.png"
      },
      {
        "id": 49,
        "name": "El Deseo",
        "logo_path": "/tlzPjqJjba2WjBaNGN1SZuJmbYj.png"
      }
    ],
    "director": "Javier Ambrossi",
    "trailer_key": "lBVxKt0gKDY",
    "trailer_name": "Official Trailer [Subtitled]",
    "cast": [
      {
        "id": 3153596,
        "name": "Guitarricadelafuente",
        "character": "Sebastián",
        "profile_path": "/hr2eLAfe9RsuBc0zZC7JPtJ2IR3.jpg",
        "order": 0
      },
      {
        "id": 1846370,
        "name": "Miguel Bernardeau",
        "character": "Rafael",
        "profile_path": "/7Hs5wRB9RnDniCRY8EXiH491FlC.jpg",
        "order": 1
      },
      {
        "id": 3070857,
        "name": "Carlos González",
        "character": "Alberto",
        "profile_path": "/78Ufexf1EsfFrrexfFkEN5aPkYb.jpg",
        "order": 2
      },
      {
        "id": 5883927,
        "name": "Milo Quifes",
        "character": "Carlos",
        "profile_path": "/vniYP6wozDkntBQImES2kJrBSOW.jpg",
        "order": 3
      },
      {
        "id": 2759,
        "name": "Lola Dueñas",
        "character": "Teresa",
        "profile_path": "/i0jGxljHTZ9PzWGhwsrBtvkcJ7f.jpg",
        "order": 4
      },
      {
        "id": 955,
        "name": "Penélope Cruz",
        "character": "Nené Romero",
        "profile_path": "/n5SFgmvJSENQt8poE4qYacUnKOi.jpg",
        "order": 5
      },
      {
        "id": 515,
        "name": "Glenn Close",
        "character": "Isabelle Durand",
        "profile_path": "/4VHZ1GfLwN7MUgApy0LCBzdDF9L.jpg",
        "order": 6
      },
      {
        "id": 1659144,
        "name": "Julio Torres",
        "character": "Juan Pablo",
        "profile_path": "/oveoXN7fZFIeL5G1fJ7Dk5SJeNc.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6adcc8d89c5d7518e83ed86e",
        "author": "Hansouloh",
        "content": "This film totally blew me away, the two directors are my spirit animals! Everything in this is perfect, the music just take me away!",
        "rating": null,
        "created_at": "2026-10-24"
      },
      {
        "id": "6addbb1c8ebe769833576d31",
        "author": "agentsofshield",
        "content": "I’m still trying to find the words to fully encapsulate everything this film made me feel. I can’t recall the last time a movie left me so moved and devastated that it continued to linger in the back of my mind days after watching it. \r\n\r\nLa Bola Negra is objectively one of the most important and deeply necessary films ever made—one that will hopefully inspire future generation…",
        "rating": 10.0,
        "created_at": "2026-10-25"
      }
    ],
    "similar": []
  },
  {
    "id": 1204680,
    "tmdb_id": 1204680,
    "title": "Coyote vs. Acme",
    "original_title": "Coyote vs. Acme",
    "overview": "After Acme products fail him one too many times in his dogged pursuit of the Roadrunner, Wile E. Coyote decides to hire a billboard lawyer to sue the Acme Corporation.",
    "poster_path": "/kYDCl2y0VPvhT5eYWbMRInPoB03.jpg",
    "backdrop_path": "/rueyXwlewVPAP5NkqCUJx4RjhqB.jpg",
    "release_date": "2026-08-20",
    "vote_average": 8.1,
    "vote_count": 1777,
    "popularity": 40.1,
    "genre_ids": [
      35,
      12,
      10751,
      16
    ],
    "genre_names": [
      "Comedy",
      "Adventure",
      "Family",
      "Animation"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 10751,
        "name": "Family"
      },
      {
        "id": 16,
        "name": "Animation"
      }
    ],
    "runtime": 103,
    "budget": 72000000,
    "revenue": 120101763,
    "status": "Released",
    "tagline": "The movie ACME doesn't want you to see.",
    "imdb_id": "tt1756855",
    "original_language": "en",
    "production_companies": [
      {
        "id": 94218,
        "name": "Troll Court Entertainment",
        "logo_path": "/kxuhS8wyKtVprOn5nckdHyNuSg1.png"
      },
      {
        "id": 296158,
        "name": "Keylight Pictures",
        "logo_path": null
      },
      {
        "id": 25120,
        "name": "Warner Animation Group",
        "logo_path": "/lqUpBvDLQYG3QaKNpe2lxfpgh36.png"
      }
    ],
    "director": "Dave Green",
    "trailer_key": "H-43VeYGiPM",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 62831,
        "name": "Will Forte",
        "character": "Kevin Avery",
        "profile_path": "/4VEzbkL3HwHTUZAPA5PyypFG2U.jpg",
        "order": 0
      },
      {
        "id": 1452046,
        "name": "Lana Condor",
        "character": "Paige Avery",
        "profile_path": "/vWn27Fk2GLwH7o9fBG9hBWZI6OR.jpg",
        "order": 1
      },
      {
        "id": 56446,
        "name": "John Cena",
        "character": "Buddy Crane",
        "profile_path": "/rgB2eIOt7WyQjdgJCOuESdDlrjg.jpg",
        "order": 2
      },
      {
        "id": 1120700,
        "name": "Tone Bell",
        "character": "Sal Maltese",
        "profile_path": "/fB06Xj5FgwvHcZESsNGMupGBTyY.jpg",
        "order": 3
      },
      {
        "id": 1572541,
        "name": "Martha Kelly",
        "character": "Dottie Jones",
        "profile_path": "/ac7HoARDIHdYNqpzgJBzpmKHXHR.jpg",
        "order": 4
      },
      {
        "id": 40481,
        "name": "Luis Guzmán",
        "character": "Judge Troppogrosso",
        "profile_path": "/kSdxUckOJj9R5VKrLUnRy14YhNV.jpg",
        "order": 5
      },
      {
        "id": 1211946,
        "name": "P.J. Byrne",
        "character": "Bill Pelicanos",
        "profile_path": "/1JVBaxRy3OxkHymD3nwBd5kVWWL.jpg",
        "order": 6
      },
      {
        "id": 1542758,
        "name": "John Early",
        "character": "Henry Heslop",
        "profile_path": "/gQ0nZXm11wnB7kvk4Oz2zIeisLx.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6a861469c6a463f1960b91e2",
        "author": "Chris Sawin",
        "content": "It may not look the way classic animation fans want it to look. Still, *Coyote vs. ACME* is worthwhile for its ingenuity in both its homage to old cartoons and its clever storytelling, and seeing where your favorite *Looney Tunes* character fits into this wacky universe.\r\n\r\nhttps://bit.ly/WileEAcme",
        "rating": 6.0,
        "created_at": "2026-08-19"
      },
      {
        "id": "6a8c82a3774d919fe7e8f3b4",
        "author": "CinemaSerf",
        "content": "Come to think of it, I'm surprised that in the super-litigious US of A it took almost a century for anyone to cotton that \"ACME\" products were rubbish! Well now \"Wile E. Coyote\" has had his fill of things blowing up in his face and decided to employ lawyer \"Avery\" (Will Forte) to take on the mighty \"Foghorn Leghorn\" and his legal eagle \"Buddy\" (John Cena) in a courtroom battle.…",
        "rating": 6.0,
        "created_at": "2026-08-24"
      }
    ],
    "similar": []
  },
  {
    "id": 1458099,
    "tmdb_id": 1458099,
    "title": "The Only Living Pickpocket in New York",
    "original_title": "The Only Living Pickpocket in New York",
    "overview": "Harry Lehman is an aging pickpocket who plies his trade with ever-diminishing returns in a drastically changed New York. Wallets stuffed with cash have been replaced by easily cancelled credit cards, and Harry struggles to make ends meet as he cares for his disabled wife, Rosie. When he unwittingly purloins and fences a valuable USB stick, Harry finds himself in a race against time to return the loot or face the rage of a vengeful crime family.",
    "poster_path": "/zNh3rksFBTAGC426LBTwQlhehdB.jpg",
    "backdrop_path": "/oahXjJ0UxnkJthITntGMrXVXQsJ.jpg",
    "release_date": "2026-10-16",
    "vote_average": 7.1,
    "vote_count": 144,
    "popularity": 32.8,
    "genre_ids": [
      18,
      53,
      80
    ],
    "genre_names": [
      "Drama",
      "Thriller",
      "Crime"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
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
    "runtime": 89,
    "budget": 0,
    "revenue": 5991293,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt36482679",
    "original_language": "en",
    "production_companies": [
      {
        "id": 2531,
        "name": "MRC",
        "logo_path": "/9MfCJ2G6Nrf9yyRj4tAgPmMiDcn.png"
      },
      {
        "id": 37871,
        "name": "T-Street",
        "logo_path": "/aUOo1S2AabqQnRrXK6XuObWPDyK.png"
      }
    ],
    "director": "Noah Segan",
    "trailer_key": "iXA7BmrBBxs",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1241,
        "name": "John Turturro",
        "character": "Harry",
        "profile_path": "/6O9W9cJW0kCqMzYeLupV9oH0ftn.jpg",
        "order": 0
      },
      {
        "id": 2348730,
        "name": "Will Price",
        "character": "Dylan",
        "profile_path": "/2pch3OS2G4zkpCaASDmWGCXnKR1.jpg",
        "order": 1
      },
      {
        "id": 884,
        "name": "Steve Buscemi",
        "character": "Ben",
        "profile_path": "/n0pZumkrcZrAPMoPq684RhYnjPV.jpg",
        "order": 2
      },
      {
        "id": 4808,
        "name": "Giancarlo Esposito",
        "character": "Detective Warren",
        "profile_path": "/MJOo4QZgMAb3y8QzOUDVFQusQZ.jpg",
        "order": 3
      },
      {
        "id": 8944,
        "name": "Jamie Lee Curtis",
        "character": "Moira, The Boss",
        "profile_path": "/eb0lIt32WwrjtCULe5z6l9eBf06.jpg",
        "order": 4
      },
      {
        "id": 61134,
        "name": "Tatiana Maslany",
        "character": "Kelly",
        "profile_path": "/mVdss3kBhKiWYWFFcrdOSAAfwC0.jpg",
        "order": 5
      },
      {
        "id": 18282,
        "name": "Karina Arroyave",
        "character": "Rosie",
        "profile_path": "/dsMtfSCLeL6xAQF1XHNH3QF0E97.jpg",
        "order": 6
      },
      {
        "id": 1491255,
        "name": "Victoria Moroles",
        "character": "Eve",
        "profile_path": "/ihnzexDHpbzBToHbT3U5LHckTcK.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6ad8edd574a45286d6698604",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://movieswetextedabout.com/the-only-living-pickpocket-in-new-york-movie-review-john-turturro-carries-a-warm-old-school-crime-drama/\r\n\r\nRating: B\r\n\r\nTHE ONLY LIVING PICKPOCKET IN NEW YORK is a small, warm, old-fashioned crime drama, and John Turturro carries it with a performance that says a lot without saying much. His one scene with Tatiana Masl…",
        "rating": 7.0,
        "created_at": "2026-10-21"
      },
      {
        "id": "6b027b230249cbd6943e0ec2",
        "author": "Brent Marchant",
        "content": "Changing times can be difficult to cope with, particularly as one grows older and set in one’s ways. It can be doubly challenging when this frustration is compounded with regrets about the past, especially when the few joys of that time begin slipping away with no replacement in sight. Such is the everyday existence of Harry Lehman (John Turturro), a skilled professional pickpo…",
        "rating": 9.0,
        "created_at": "2026-11-22"
      }
    ],
    "similar": []
  },
  {
    "id": 1377237,
    "tmdb_id": 1377237,
    "title": "Runner",
    "original_title": "Runner",
    "overview": "A former soldier is thrown into a brutal race against time when a critical medical delivery makes him and his unlikely partner the targets of a ruthless cartel. As the mission spirals into a deadly manhunt, every detour, delay, and bullet pushes them closer to failure. With betrayal closing in from every side, they must survive the chase and deliver their cargo to save the life of a little girl.",
    "poster_path": "/vJk2TW1QZAmBiD7oj9ZF9EPTYY1.jpg",
    "backdrop_path": "/npXZNWjOEYrqdMDPQ11SGBrXqAG.jpg",
    "release_date": "2026-09-07",
    "vote_average": 8,
    "vote_count": 1003,
    "popularity": 33.4,
    "genre_ids": [
      28,
      35,
      53
    ],
    "genre_names": [
      "Action",
      "Comedy",
      "Thriller"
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
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 98,
    "budget": 45000000,
    "revenue": 18869463,
    "status": "Released",
    "tagline": "Next-day delivery isn't an option.",
    "imdb_id": "tt31349844",
    "original_language": "en",
    "production_companies": [
      {
        "id": 8000,
        "name": "Broken Road Productions",
        "logo_path": "/f8NwLg72BByt3eav7lX1lcJfe60.png"
      },
      {
        "id": 72954,
        "name": "AllyCat Entertainment",
        "logo_path": null
      },
      {
        "id": 110723,
        "name": "Nickel City Pictures",
        "logo_path": "/27Od860h9Xc7gDS3Pph6yRlUyBI.png"
      }
    ],
    "director": "Scott Waugh",
    "trailer_key": "m8JUmBgHejI",
    "trailer_name": "Final Trailer",
    "cast": [
      {
        "id": 64295,
        "name": "Alan Ritchson",
        "character": "Hank Malone",
        "profile_path": "/92YNEEpCyugkTzPprJwZpvVtvuK.jpg",
        "order": 0
      },
      {
        "id": 887,
        "name": "Owen Wilson",
        "character": "Ben Bishop",
        "profile_path": "/lFxHIlcywMlYpe6wkW39sfBrqag.jpg",
        "order": 1
      },
      {
        "id": 17289,
        "name": "Rodrigo Santoro",
        "character": "Damian Zaldivar",
        "profile_path": "/d3MaF9SPHDn2PMYHuqdnO0Csik6.jpg",
        "order": 2
      },
      {
        "id": 1681867,
        "name": "Leila George",
        "character": "Kate Baker",
        "profile_path": "/s46DMiPDGSMq6qad5TL8mG5qfdy.jpg",
        "order": 3
      },
      {
        "id": 1331024,
        "name": "Kate Box",
        "character": "Dr. Ainsley",
        "profile_path": "/zv4NckgNBn6Tc2xhCdNFFx9o9EZ.jpg",
        "order": 4
      },
      {
        "id": 220914,
        "name": "Peta Sergeant",
        "character": "Nurse Julie",
        "profile_path": "/owkSN29t7P6hpazZKsUMt7FybrP.jpg",
        "order": 5
      },
      {
        "id": 1352343,
        "name": "Cecilia Toussaint",
        "character": "Donna Zaldivar",
        "profile_path": "/2dZRblt3alR4ihcBNasYDI1gwc0.jpg",
        "order": 6
      },
      {
        "id": 131928,
        "name": "Geraldine Hakewill",
        "character": "Monica",
        "profile_path": "/cMzkT78ZH4qluKg2VumKkF3eTia.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6aa7ad6c77ac7180e5ecc8b5",
        "author": "CinemaSerf",
        "content": "The annoyingly verbose \"Ben\" (Owen Wilson) arrives in Brisbane aboard a private jet tasked with delivering a liver that could save the life of the young \"Ellie\" (Scarlett Crabtree) whose mother \"Kate\" (Leila George) is gradually climbing the walls. His ride to the hospital is to be provided by \"Hank\" (Alan Ritchson) who isn't best impressed that his passenger suffers from an ex…",
        "rating": 6.0,
        "created_at": "2026-09-14"
      },
      {
        "id": "6ac748320d690ffe9ef5f167",
        "author": "Sejian",
        "content": "After the disappointment that was Onslaught (2026), I was kinda hesitant, but I enjoyed the last movie I watched Alan in, Motor City (2026), so why not?\r\n\r\nThere are stupid moments that should end this movie, but the third act makes up for it.\r\n\r\nIn fact, I was fully engrossed!\r\n\r\nI view this movie as \"What If... Reacher in Australia, with Owen Wilson\".\r\n\r\nP.S. I disliked Reach…",
        "rating": 7.0,
        "created_at": "2026-10-08"
      }
    ],
    "similar": []
  },
  {
    "id": 1400336,
    "tmdb_id": 1400336,
    "title": "Focker In-Law",
    "original_title": "Focker In-Law",
    "overview": "Henry, son of Greg and Pam Focker, aims to marry Olivia, a strong-willed former hostage negotiator who appears to be his complete mismatch. To Greg's shock, father-in-law Jack Byrnes takes a liking to Olivia, and her unprecedented rise into his Circle of Trust sparks chaos in the family before Jack's 80th birthday party.",
    "poster_path": "/bZhYdECsSuCrmbfYhKAc2bgsNz.jpg",
    "backdrop_path": "/6IfsmHoVWwgJwzxA9DLim2XZbSn.jpg",
    "release_date": "2026-11-21",
    "vote_average": 7,
    "vote_count": 182,
    "popularity": 34.1,
    "genre_ids": [
      35,
      10749
    ],
    "genre_names": [
      "Comedy",
      "Romance"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 10749,
        "name": "Romance"
      }
    ],
    "runtime": 105,
    "budget": 90000000,
    "revenue": 121639720,
    "status": "Released",
    "tagline": "Every family has its traditions.",
    "imdb_id": "tt34966140",
    "original_language": "en",
    "production_companies": [
      {
        "id": 33,
        "name": "Universal Pictures",
        "logo_path": "/8lvHyhjr8oUKOOy2dKXoALWKdp0.png"
      },
      {
        "id": 11391,
        "name": "Tribeca Productions",
        "logo_path": "/t6m0uRTzaFHCsvEpikENE0PWJGb.png"
      },
      {
        "id": 2932,
        "name": "Red Hour",
        "logo_path": "/4uLKLjGivVg2YnAIhAn8k7ZuVFj.png"
      }
    ],
    "director": "John Hamburg",
    "trailer_key": "vyISuWUWcFs",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 7399,
        "name": "Ben Stiller",
        "character": "Greg Focker",
        "profile_path": "/scgpxhI05JpdNXXfmpK6z0rPOWN.jpg",
        "order": 0
      },
      {
        "id": 226001,
        "name": "Ariana Grande",
        "character": "Olivia Jones",
        "profile_path": "/d4HtCXm58GuqVJVGgDKFn0dEj8M.jpg",
        "order": 1
      },
      {
        "id": 380,
        "name": "Robert De Niro",
        "character": "Jack Byrnes",
        "profile_path": "/cT8htcckIuyI1Lqwt1CvD02ynTh.jpg",
        "order": 2
      },
      {
        "id": 61263,
        "name": "Skyler Gisondo",
        "character": "Henry Focker",
        "profile_path": "/vyalCuJUUP7Ht1vMWZQzhOrscXV.jpg",
        "order": 3
      },
      {
        "id": 10399,
        "name": "Teri Polo",
        "character": "Pam Byrnes-Focker",
        "profile_path": "/5Po9bp4DqDHRAPKMaZg1ycidjy3.jpg",
        "order": 4
      },
      {
        "id": 1496393,
        "name": "Beanie Feldstein",
        "character": "Samantha Focker",
        "profile_path": "/lyK1s3TcUKQidfVDnNPt3TAc6mI.jpg",
        "order": 5
      },
      {
        "id": 1653235,
        "name": "Eduardo Franco",
        "character": "Eduardo Villalobos",
        "profile_path": "/FOnx5Rg8L7xvEWkBhNoXwhELd6.jpg",
        "order": 6
      },
      {
        "id": 887,
        "name": "Owen Wilson",
        "character": "Kevin Rawley",
        "profile_path": "/lFxHIlcywMlYpe6wkW39sfBrqag.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b0adf238bcdb55de7d11f4d",
        "author": "CinemaSerf",
        "content": "I wasn't really expecting to take much from this latest fun-filled frolicking family instalment and on that front I wasn't disappointed. I'm afraid that naughty play on the family name has long since lost any humorous value it ever had and so now we are just in the business of regurgitating tired old ideas and then, inexplicably, picking the best clips to include in a month's w…",
        "rating": 6.0,
        "created_at": "2026-11-28"
      }
    ],
    "similar": []
  },
  {
    "id": 1408207,
    "tmdb_id": 1408207,
    "title": "Zero A.D.: The Birth of Christ",
    "original_title": "Zero A.D.: The Birth of Christ",
    "overview": "A star rises over Bethlehem as Christ is born. But when Herod orders the slaughter of the innocents, Mary and Joseph must protect the child promised to save the world.",
    "poster_path": "/dUeEofJFpp04OjRr2hatZGCFrlR.jpg",
    "backdrop_path": "/mH4RXqdkpOzdV3730HDfssPUQvb.jpg",
    "release_date": "2026-12-03",
    "vote_average": 7.8,
    "vote_count": 16,
    "popularity": 27,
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
    "runtime": 115,
    "budget": 17500000,
    "revenue": 23108453,
    "status": "Released",
    "tagline": "The beginning was nearly the end.",
    "imdb_id": "tt34491649",
    "original_language": "en",
    "production_companies": [
      {
        "id": 165435,
        "name": "Angel Studios",
        "logo_path": "/pDh2WDdOajWST9jlkFo6TOvETnB.png"
      },
      {
        "id": 122446,
        "name": "Kasbah Films",
        "logo_path": "/l7L9HPjyUPHFK6cxLLO2LovXorh.png"
      },
      {
        "id": 223271,
        "name": "2521 Entertainment",
        "logo_path": "/2Rc6Dvg3tpIfDzgQE6ycWxNj0kT.png"
      }
    ],
    "director": "Alejandro Monteverde",
    "trailer_key": "JpZ7y72u-c8",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3769534,
        "name": "Deva Cassel",
        "character": "Mary",
        "profile_path": "/h7ZrTLkgZKbo4bHqtTWEE0vvFmR.jpg",
        "order": 0
      },
      {
        "id": 1647127,
        "name": "Jamie Ward",
        "character": "Joseph",
        "profile_path": "/pQU2FMStrAkV7Eh3NxwgUs2ApQ9.jpg",
        "order": 1
      },
      {
        "id": 8767,
        "name": "Jim Caviezel",
        "character": "King Herod",
        "profile_path": "/3dwavYsGYA6zzzipfdLIHbudIZW.jpg",
        "order": 2
      },
      {
        "id": 65731,
        "name": "Sam Worthington",
        "character": "Antipater",
        "profile_path": "/vM1WIfYQ1HUBtlVPwB9Hp9fLcn8.jpg",
        "order": 3
      },
      {
        "id": 77335,
        "name": "Ben Mendelsohn",
        "character": "Nahash",
        "profile_path": "/uRB2ufOpCNun8G1LPsZJPnfhavb.jpg",
        "order": 4
      },
      {
        "id": 258,
        "name": "Gael García Bernal",
        "character": "Joachim",
        "profile_path": "/7uEO29wtdyY9bjt2JN43gVpE6vt.jpg",
        "order": 5
      },
      {
        "id": 1420278,
        "name": "James Oliver Wheatley",
        "character": "Dismas",
        "profile_path": "/9h2uhnNzfQZEPKkFR0vDNGZnurU.jpg",
        "order": 6
      },
      {
        "id": 2528280,
        "name": "Yahya Mahayni",
        "character": "Mordecai",
        "profile_path": "/kC4BC6BI3eR1Cn73tatConv28l.jpg",
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 1401459,
    "tmdb_id": 1401459,
    "title": "Fjord",
    "original_title": "Fjord",
    "overview": "Following the deaths of Mihai's parents, Mihai and Lisbet Gheorghiu leave their life behind in Romania and move with their children to a remote village in Norway, hoping to rebuild their lives near Lisbet's family. There, they grow close to their neighbors, the Halbergs, whose warmth gives them hope for a fresh start. But the fragile peace begins to unravel when the Gheorghiu family’s young daughter, Elia, arrives at school covered in bruises.",
    "poster_path": "/3PPPIeSdeivjUn3O9RahGiaJ9b8.jpg",
    "backdrop_path": "/rCYzSP07jCA1HuFvrwgaEAPHitT.jpg",
    "release_date": "2026-06-13",
    "vote_average": 7.3,
    "vote_count": 268,
    "popularity": 25.4,
    "genre_ids": [
      18
    ],
    "genre_names": [
      "Drama"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 147,
    "budget": 4750000,
    "revenue": 3817381,
    "status": "Released",
    "tagline": "When does protection become control?",
    "imdb_id": "tt35410859",
    "original_language": "ro",
    "production_companies": [
      {
        "id": 5545,
        "name": "Mobra Films",
        "logo_path": "/A9JHyYxaCXaxqsVQCw9kRsrwqNm.png"
      },
      {
        "id": 729,
        "name": "Why Not Productions",
        "logo_path": "/hNxGdbddbsDDnEWJ7RNLcGCRSLQ.png"
      },
      {
        "id": 199028,
        "name": "Eye Eye Pictures",
        "logo_path": "/eIdSKNL7OLCxIEtZRqebD1uLKDL.png"
      }
    ],
    "director": "Cristian Mungiu",
    "trailer_key": "frg59VOungA",
    "trailer_name": "Official Trailer [Subtitled]",
    "cast": [
      {
        "id": 60898,
        "name": "Sebastian Stan",
        "character": "Mihai",
        "profile_path": "/v20RLWst39klatsqUgSrwHxhwee.jpg",
        "order": 0
      },
      {
        "id": 1576786,
        "name": "Renate Reinsve",
        "character": "Lisbet",
        "profile_path": "/q0ljTd4fyFSJKxPgmcrKtdg3HKo.jpg",
        "order": 1
      },
      {
        "id": 1111176,
        "name": "Lisa Carlehed",
        "character": "Mia",
        "profile_path": "/r6vxXVZfiTgOHumGRtPTQpXQtKz.jpg",
        "order": 2
      },
      {
        "id": 79331,
        "name": "Ellen Dorrit Petersen",
        "character": "Gunda",
        "profile_path": "/ynXvnMlMCCn0Uk6AOwRHLQRF9nZ.jpg",
        "order": 3
      },
      {
        "id": 1310711,
        "name": "Lisa Loven Kongsli",
        "character": "Frida",
        "profile_path": "/pm5y6qrZqinsYZW0Rud1DjYU4mP.jpg",
        "order": 4
      },
      {
        "id": 3580174,
        "name": "Henrikke Lund Olsen",
        "character": "Noora",
        "profile_path": "/1uGyDvAwm9uyhLtnXtPahhnUYHY.jpg",
        "order": 5
      },
      {
        "id": 6194923,
        "name": "Vanessa Ceban",
        "character": "Elia",
        "profile_path": "/fUS5Vpl1dj4Fd06quvd0FruAHtF.jpg",
        "order": 6
      },
      {
        "id": 47647,
        "name": "Christian Rubeck",
        "character": "Attorney Jacobsen",
        "profile_path": "/gZ7f4zkmX8hluHkP6OCLpiofQNC.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6ad2088e51f6e42ce5a7566a",
        "author": "Brent Marchant",
        "content": "At what point does genuine concern and compassion for the welfare of children cross the line into an overstated politically correct witch hunt built on, at best, circumstantial evidence? Should government agencies be given carte blanche powers to tell parents how to raise their children (particularly when cultural, religious and philosophical considerations are involved), and w…",
        "rating": 7.0,
        "created_at": "2026-10-16"
      },
      {
        "id": "6b006488d73ed7ab0d9bcb21",
        "author": "CinemaSerf",
        "content": "Yikes but this was an exasperatingly incomplete character study. Fairly devout Romanian Christian \"Mihai\" (Sebastian Stan) and his Norwegian wife \"Lisbet\" (Renate Reinsve) have recently arrived in a small Norwegian town where they and their five children are fairly generously welcomed. Not long after, one of the teachers notices some bruising on the shoulder of one of the kids,…",
        "rating": 6.0,
        "created_at": "2026-11-20"
      }
    ],
    "similar": []
  },
  {
    "id": 1124,
    "tmdb_id": 1124,
    "title": "The Prestige",
    "original_title": "The Prestige",
    "overview": "A mysterious story of two magicians whose intense rivalry leads them on a life-long battle for supremacy -- full of obsession, deceit and jealousy with dangerous and deadly consequences.",
    "poster_path": "/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg",
    "backdrop_path": "/qc9zR02j2apoEwMdptMYBoAFYUC.jpg",
    "release_date": "2006-10-19",
    "vote_average": 8.2,
    "vote_count": 18731,
    "popularity": 24.8,
    "genre_ids": [
      18,
      9648,
      878
    ],
    "genre_names": [
      "Drama",
      "Mystery",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 9648,
        "name": "Mystery"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 131,
    "budget": 40000000,
    "revenue": 109676311,
    "status": "Released",
    "tagline": "Are you watching closely?",
    "imdb_id": "tt0482571",
    "original_language": "en",
    "production_companies": [
      {
        "id": 174,
        "name": "Warner Bros. Pictures",
        "logo_path": "/zhD3hhtKB5qyv7ZeL4uLpNxgMVU.png"
      },
      {
        "id": 9195,
        "name": "Touchstone Pictures",
        "logo_path": "/geK5QOBsXIPGHutKwXtYjMUyYSG.png"
      },
      {
        "id": 28,
        "name": "Newmarket Films",
        "logo_path": "/7tRG0ZsmtptmzPMKupd1FZkjtnn.png"
      }
    ],
    "director": "Christopher Nolan",
    "trailer_key": "ijXruSzfGEc",
    "trailer_name": "Trailer",
    "cast": [
      {
        "id": 6968,
        "name": "Hugh Jackman",
        "character": "Robert Angier",
        "profile_path": "/4Xujtewxqt6aU0Y81tsS9gkjizk.jpg",
        "order": 0
      },
      {
        "id": 3894,
        "name": "Christian Bale",
        "character": "Alfred Borden",
        "profile_path": "/7Pxez9J8fuPd2Mn9kex13YALrCQ.jpg",
        "order": 1
      },
      {
        "id": 3895,
        "name": "Michael Caine",
        "character": "Cutter",
        "profile_path": "/bVZRMlpjTAO2pJK6v90buFgVbSW.jpg",
        "order": 2
      },
      {
        "id": 15555,
        "name": "Piper Perabo",
        "character": "Julia McCullough",
        "profile_path": "/5XrzISDEox0KubRDzJU668Oxmxy.jpg",
        "order": 3
      },
      {
        "id": 15556,
        "name": "Rebecca Hall",
        "character": "Sarah",
        "profile_path": "/coC58ANiDbqRIyle5zEl9QDektf.jpg",
        "order": 4
      },
      {
        "id": 1245,
        "name": "Scarlett Johansson",
        "character": "Olivia Wenscombe",
        "profile_path": "/mjReG6rR7NPMEIWb1T4YWtV11ty.jpg",
        "order": 5
      },
      {
        "id": 1580598,
        "name": "Samantha Mahurin",
        "character": "Jess",
        "profile_path": "/sjC2WFVNnDlh5n4O1UCxKALYK42.jpg",
        "order": 6
      },
      {
        "id": 7487,
        "name": "David Bowie",
        "character": "Tesla",
        "profile_path": "/8NHhlyuj9CJq7Q5gSCo9rQ6pbf3.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5a5b08c5c3a36867e401affe",
        "author": "izgzhen",
        "content": "Perplexed by the storyline at the beginning, deeply attracted to the narratives of the intense rivalry between two actors in the main body of the show, and finally shocked by the revealed truth, or *The Prestige* in the end. This is one of the most mind-blowing mysteries that I've watched in recent years.\r\n\r\nOne of the best part, I think, is how the characters of two young magi…",
        "rating": 9.0,
        "created_at": "2018-01-14"
      },
      {
        "id": "621a8f4cd14443001bf88003",
        "author": "AstroNoud",
        "content": "There is great entertainment in seeing the two fellow-rivals battling each other, but it is only after the final twist that the viewer realises the entire film is a magic trick, a prestige, itself.\r\n\r\n10/10",
        "rating": 10.0,
        "created_at": "2022-02-26"
      }
    ],
    "similar": []
  },
  {
    "id": 1391239,
    "tmdb_id": 1391239,
    "title": "The Debut",
    "original_title": "The Debut",
    "overview": "When Mona Friedman is cast in a bit part at a small community theater, she transforms from a shy, unassuming housewife into a zealous method actor willing to do anything to protect the artistic integrity of her marginal role—even if it means waging war against the show’s domineering director.",
    "poster_path": "/qk8qWJxM9hZSbSjSoEz0LAzcoPb.jpg",
    "backdrop_path": "/aHLsPqNXjWCj0gpva8PeBiojcN3.jpg",
    "release_date": "2026-12-10",
    "vote_average": 6.7,
    "vote_count": 18,
    "popularity": 26.7,
    "genre_ids": [
      10402,
      35,
      18
    ],
    "genre_names": [
      "Music",
      "Comedy",
      "Drama"
    ],
    "genres": [
      {
        "id": 10402,
        "name": "Music"
      },
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 105,
    "budget": 12000000,
    "revenue": 1211624,
    "status": "Released",
    "tagline": "There's a method to the madness.",
    "imdb_id": "tt34718200",
    "original_language": "en",
    "production_companies": [
      {
        "id": 99366,
        "name": "Topic Studios",
        "logo_path": "/r5UIazzNzEOUSEbxOfwWzEOBe5F.png"
      },
      {
        "id": 138287,
        "name": "Fruit Tree",
        "logo_path": "/3I1k679J7ZLQtVFM23dJhFZQQCH.png"
      }
    ],
    "director": "Jesse Eisenberg",
    "trailer_key": "clyzHmBx43E",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1231,
        "name": "Julianne Moore",
        "character": "Mona Friedman",
        "profile_path": "/3YF19rWusxWfEI59ZM33dFhasRq.jpg",
        "order": 0
      },
      {
        "id": 13242,
        "name": "Paul Giamatti",
        "character": "Jerry Blankenbuehler",
        "profile_path": "/wbrVVJRr5TwhDZuvijBgOorzcAb.jpg",
        "order": 1
      },
      {
        "id": 1735828,
        "name": "Halle Bailey",
        "character": "Stef Mercer",
        "profile_path": "/1Gjdlx81P7xTeVwHNIDgjgmzZq5.jpg",
        "order": 2
      },
      {
        "id": 1948602,
        "name": "Colton Ryan",
        "character": "Zachary Feldman",
        "profile_path": "/vy2NSD9O8n7K1HFK5Kct1SHPk5U.jpg",
        "order": 3
      },
      {
        "id": 5857295,
        "name": "Eldar Isgandarov",
        "character": "Piotr",
        "profile_path": "/qQAM7wKrppcjbfWpjS3ETX3yDJA.jpg",
        "order": 4
      },
      {
        "id": 143328,
        "name": "K. Todd Freeman",
        "character": "Martin Reed",
        "profile_path": "/oH93DHGXt2NTzW1sqrqEYKGBrt2.jpg",
        "order": 5
      },
      {
        "id": 1913,
        "name": "Susan Blommaert",
        "character": "Sybil Hart",
        "profile_path": "/pAzu79y0zHGaPfZNsT6t2ywTfzs.jpg",
        "order": 6
      },
      {
        "id": 44735,
        "name": "Jesse Eisenberg",
        "character": "Todd Brennan",
        "profile_path": "/2ojZrkt5rdkUi857WSeCatxXdGS.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6b1090cc7a3cc1d3e166d6b4",
        "author": "Manuel São Bento",
        "content": "Check out my full review @ https://www.manuelsbento.com/the-debut-2026-two-award-worthy-performances-carry-jesse-eisenbergs-theater-comedy/\r\n\r\nRating: A-\r\n\r\nTHE DEBUT is a funny, warm, surprisingly moving look at invisibility, method acting, and the masks we wear, anchored by two award-worthy performances. Julianne Moore is hypnotizing as a woman who finally finds her own voice…",
        "rating": 8.0,
        "created_at": "2026-12-02"
      }
    ],
    "similar": []
  },
  {
    "id": 1195803,
    "tmdb_id": 1195803,
    "title": "Wicker",
    "original_title": "Wicker",
    "overview": "On the outskirts of a village by the sea, lives a Fisherwoman; smelly, single and perpetually ridiculed. One day, fed up with her stuffy, small-minded neighbours, she commissions herself a husband to be made from wicker. In an otherwise conservative town, this unconventional romance sparks outrage, jealousy and chaos.",
    "poster_path": "/6FcBZOKvyrLCKGCyBG0ySCR4okt.jpg",
    "backdrop_path": "/9vVJCgiUJXbUSFOz1P4QOxHYnUU.jpg",
    "release_date": "2026-10-21",
    "vote_average": 7.4,
    "vote_count": 195,
    "popularity": 22,
    "genre_ids": [
      10749,
      14,
      35
    ],
    "genre_names": [
      "Romance",
      "Fantasy",
      "Comedy"
    ],
    "genres": [
      {
        "id": 10749,
        "name": "Romance"
      },
      {
        "id": 14,
        "name": "Fantasy"
      },
      {
        "id": 35,
        "name": "Comedy"
      }
    ],
    "runtime": 105,
    "budget": 10000000,
    "revenue": 40570361,
    "status": "Released",
    "tagline": "Marriage material.",
    "imdb_id": "tt29611136",
    "original_language": "en",
    "production_companies": [
      {
        "id": 99366,
        "name": "Topic Studios",
        "logo_path": "/r5UIazzNzEOUSEbxOfwWzEOBe5F.png"
      },
      {
        "id": 168181,
        "name": "Tango Entertainment",
        "logo_path": "/adHpT0fRW86W80jPtJRo96pqJE4.png"
      },
      {
        "id": 167259,
        "name": "South of the River Pictures",
        "logo_path": "/bSwCootf79JLvjEKH9BC4pTOSUW.png"
      }
    ],
    "director": "Alex Huston Fischer",
    "trailer_key": "HP0BWBWn14I",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 39187,
        "name": "Olivia Colman",
        "character": "The Fisherwoman / Voice of the Wicker Woman (voice)",
        "profile_path": "/lawJUdbLb1YW0niaYjiVGR9IBG8.jpg",
        "order": 0
      },
      {
        "id": 28846,
        "name": "Alexander Skarsgård",
        "character": "The Wicker Husband",
        "profile_path": "/yOzQcgu2y1ABr7azSCRqFxBMFdq.jpg",
        "order": 1
      },
      {
        "id": 22970,
        "name": "Peter Dinklage",
        "character": "The Basketmaker",
        "profile_path": "/9CAd7wr8QZyIN0E7nm8v1B6WkGn.jpg",
        "order": 2
      },
      {
        "id": 1133349,
        "name": "Elizabeth Debicki",
        "character": "The Tailor's Wife",
        "profile_path": "/rQfaJSFkOWDrANc1G6liK9O4wy3.jpg",
        "order": 3
      },
      {
        "id": 2057222,
        "name": "Marli Siu",
        "character": "The Bottlewasher's Wife",
        "profile_path": "/pNi3TfnnJuDz25m93Nr2AKIYV4R.jpg",
        "order": 4
      },
      {
        "id": 2152343,
        "name": "Nabhaan Rizwan",
        "character": "The Tailor",
        "profile_path": "/ljDpNmRnx9Mxe6DZbOMVZlGVXAN.jpg",
        "order": 5
      },
      {
        "id": 20766,
        "name": "Richard E. Grant",
        "character": "The Doctor",
        "profile_path": "/92oaBntIXhndCxUXaGywUyILIIE.jpg",
        "order": 6
      },
      {
        "id": 65301,
        "name": "Phil Daniels",
        "character": "The Butcher",
        "profile_path": "/6yNFNjo3cWEcuAUrl0CNQnAnQ5M.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6aec8ae1dd43ebe8471567e9",
        "author": "CinemaSerf",
        "content": "Perhaps because of her rather smelly occupation or perhaps because of her finely honed personal defence mechanisms, but the fisher woman (Olivia Colman) remains steadfastly unattached. Occasionally that earns her the derision of her fellow villagers, and after one wedding ceremony sees her chosen by the eggie equivalent of a ouija board to be the next bride, she decides it's ti…",
        "rating": 7.0,
        "created_at": "2026-11-05"
      },
      {
        "id": "6af30186f6ad71163c6fbbbc",
        "author": "ianrathbone",
        "content": "#filmreviewhaiku\r\n\r\nWētā's effects, wow / Meredith's score sits right in / Grimm-like fairy tale\r\n\r\n\r\n\r\nFantastic film and we both enjoyed it. I thought it was a labour of love on many levels, the effects from Weta were astonishing. The music from Anna Meredith was spot on. It felt like a Grimm Fairy Tale, fantastic cast and wonderful humour.",
        "rating": null,
        "created_at": "2026-11-10"
      }
    ],
    "similar": []
  },
  {
    "id": 771,
    "tmdb_id": 771,
    "title": "Home Alone",
    "original_title": "Home Alone",
    "overview": "Eight-year-old Kevin McCallister makes the most of the situation after his family unwittingly leaves him behind when they go on Christmas vacation. When thieves try to break into his home, he puts up a fight like no other.",
    "poster_path": "/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg",
    "backdrop_path": "/ih2xVgeMS8R5WUetYE8Mr9hVTlB.jpg",
    "release_date": "1990-11-16",
    "vote_average": 7.5,
    "vote_count": 13481,
    "popularity": 195.1,
    "genre_ids": [
      35,
      10751
    ],
    "genre_names": [
      "Comedy",
      "Family"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 10751,
        "name": "Family"
      }
    ],
    "runtime": 103,
    "budget": 18000000,
    "revenue": 476684675,
    "status": "Released",
    "tagline": "A family comedy without the family.",
    "imdb_id": "tt0099785",
    "original_language": "en",
    "production_companies": [
      {
        "id": 477,
        "name": "Hughes Entertainment",
        "logo_path": "/4wfCdggcE3ZG26uJpnAvyI0vEeL.png"
      },
      {
        "id": 25,
        "name": "20th Century Fox",
        "logo_path": "/nM2MfoMqzJQRiSynsDabOtFKetD.png"
      }
    ],
    "director": "Chris Columbus",
    "trailer_key": "1iZBw5Qybuo",
    "trailer_name": "Theatrical Trailer",
    "cast": [
      {
        "id": 11510,
        "name": "Macaulay Culkin",
        "character": "Kevin",
        "profile_path": "/5We9Y4zUJ5TUnRgfmkzWQx0mLIF.jpg",
        "order": 0
      },
      {
        "id": 4517,
        "name": "Joe Pesci",
        "character": "Harry",
        "profile_path": "/1WHLXwT0TDZDWFVRcFve1B0EjNK.jpg",
        "order": 1
      },
      {
        "id": 11511,
        "name": "Daniel Stern",
        "character": "Marv",
        "profile_path": "/939oerf8bJPrqT2a0N0oGuM1bjn.jpg",
        "order": 2
      },
      {
        "id": 11512,
        "name": "John Heard",
        "character": "Peter",
        "profile_path": "/zjhcxrCFK4q0C1gtVmeN8FeqCw0.jpg",
        "order": 3
      },
      {
        "id": 66288,
        "name": "Roberts Blossom",
        "character": "Marley",
        "profile_path": "/CP19Dvjvx2xSrkyJQEdmAC4wug.jpg",
        "order": 4
      },
      {
        "id": 11514,
        "name": "Catherine O'Hara",
        "character": "Kate",
        "profile_path": "/gI2RyymLJ9ZrhEyJSD5EqSvFpCX.jpg",
        "order": 5
      },
      {
        "id": 11515,
        "name": "Angela Goethals",
        "character": "Linnie",
        "profile_path": "/uX0ZLfklHtIk4IHZqduEvlOiNBL.jpg",
        "order": 6
      },
      {
        "id": 11516,
        "name": "Devin Ratray",
        "character": "Buzz",
        "profile_path": "/uQAINK3xU0SdJXupMtdxzwGc4CS.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5e096b6a4c1d9a0019e740db",
        "author": "Gimly",
        "content": "Doesn't really work if you actually spend the time to bother thinking about it, but so long as you don't _Home Alone_ is a pretty good time. There's really no likeable character, and it's honestly pretty mean spirited, but sometimes that's what you might need to defrag over Christmas. \r\n\r\n_Final rating:★★★ - I liked it. Would personally recommend you give it a go._",
        "rating": 6.0,
        "created_at": "2019-12-30"
      },
      {
        "id": "64714ddc9408ec013e7fdf70",
        "author": "Andre Gonzales",
        "content": "Love this movie. I was 8 when this came out. I remember being so jealous of Kevin, because I wished I could be home alone like that to do whatever I wanted.",
        "rating": 10.0,
        "created_at": "2023-05-27"
      }
    ],
    "similar": []
  },
  {
    "id": 1003598,
    "tmdb_id": 1003598,
    "title": "Avengers: Secret Wars",
    "original_title": "Avengers: Secret Wars",
    "overview": "An upcoming film in Phase Six of the Marvel Cinematic Universe (MCU), the finale of The Multiverse Saga, and the sequel to Avengers: Doomsday. TBA.",
    "poster_path": "/f0YBuh4hyiAheXhh4JnJWoKi9g5.jpg",
    "backdrop_path": "/rytc6Lf4447C0CDncwFa4gxe0vY.jpg",
    "release_date": "2027-12-15",
    "vote_average": 0,
    "vote_count": 0,
    "popularity": 102.6,
    "genre_ids": [
      878,
      28,
      12
    ],
    "genre_names": [
      "Science Fiction",
      "Action",
      "Adventure"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 12,
        "name": "Adventure"
      }
    ],
    "runtime": 120,
    "budget": 0,
    "revenue": 0,
    "status": "In Production",
    "tagline": "",
    "imdb_id": "tt21361444",
    "original_language": "en",
    "production_companies": [
      {
        "id": 420,
        "name": "Marvel Studios",
        "logo_path": "/mIkZDuulwMPzESbzF9lg3rD8CcO.png"
      },
      {
        "id": 176762,
        "name": "Kevin Feige Productions",
        "logo_path": null
      },
      {
        "id": 106544,
        "name": "AGBO",
        "logo_path": "/psd84iF7PTGrKf4yFOStKj8JbAh.png"
      }
    ],
    "director": "Anthony Russo",
    "trailer_key": null,
    "trailer_name": null,
    "cast": [
      {
        "id": 3223,
        "name": "Robert Downey Jr.",
        "character": "Victor von Doom",
        "profile_path": "/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg",
        "order": 0
      },
      {
        "id": 1253360,
        "name": "Pedro Pascal",
        "character": "Reed Richards / Mr. Fantastic",
        "profile_path": "/oKcMbVn0NJTNzQt0ClKKvVXkm60.jpg",
        "order": 1
      },
      {
        "id": 556356,
        "name": "Vanessa Kirby",
        "character": "Sue Storm / Invisible Woman",
        "profile_path": "/a8a9U00KL2JJkkekzhNnueIGKKF.jpg",
        "order": 2
      },
      {
        "id": 21042,
        "name": "Ebon Moss-Bachrach",
        "character": "Ben Grimm / The Thing",
        "profile_path": "/bpynXAyo75U5c3nkPHAEGv37OXK.jpg",
        "order": 3
      },
      {
        "id": 1597365,
        "name": "Joseph Quinn",
        "character": "Johnny Storm / Human Torch",
        "profile_path": "/zshhuioZaH8S5ZKdMcojzWi1ntl.jpg",
        "order": 4
      },
      {
        "id": 60898,
        "name": "Sebastian Stan",
        "character": "Bucky Barnes / Winter Soldier",
        "profile_path": "/v20RLWst39klatsqUgSrwHxhwee.jpg",
        "order": 5
      },
      {
        "id": 1373737,
        "name": "Florence Pugh",
        "character": "Yelena Belova",
        "profile_path": "/qqDsryavx9rwSMhDAxW6OC7oNQg.jpg",
        "order": 6
      },
      {
        "id": 35029,
        "name": "David Harbour",
        "character": "Alexei Shostakov / Red Guardian",
        "profile_path": "/qMFtMWlYVtFVyBoBhX5IoA5sN5a.jpg",
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 755898,
    "tmdb_id": 755898,
    "title": "War of the Worlds",
    "original_title": "War of the Worlds",
    "overview": "Will Radford is a top analyst for Homeland Security who tracks potential threats through a mass surveillance program, until one day an attack by an unknown entity leads him to question whether the government is hiding something from him... and from the rest of the world.",
    "poster_path": "/yvirUYrva23IudARHn3mMGVxWqM.jpg",
    "backdrop_path": "/iZLqwEwUViJdSkGVjePGhxYzbDb.jpg",
    "release_date": "2025-07-29",
    "vote_average": 4,
    "vote_count": 1258,
    "popularity": 103.5,
    "genre_ids": [
      878,
      53
    ],
    "genre_names": [
      "Science Fiction",
      "Thriller"
    ],
    "genres": [
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 91,
    "budget": 10000000,
    "revenue": 0,
    "status": "Released",
    "tagline": "Your data is deadly.",
    "imdb_id": "tt13186306",
    "original_language": "en",
    "production_companies": [
      {
        "id": 33,
        "name": "Universal Pictures",
        "logo_path": "/8lvHyhjr8oUKOOy2dKXoALWKdp0.png"
      },
      {
        "id": 109501,
        "name": "Bazelevs",
        "logo_path": "/4dtmZKPLHzIALpGbdeSNX6Rw1p3.png"
      },
      {
        "id": 59827,
        "name": "Patrick Aiello Productions",
        "logo_path": null
      }
    ],
    "director": "Rich Lee",
    "trailer_key": "d9erkpdh5o0",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 9778,
        "name": "Ice Cube",
        "character": "William Radford",
        "profile_path": "/9EghwabQ1wIQT4oN69qtPlzqGn4.jpg",
        "order": 0
      },
      {
        "id": 52605,
        "name": "Eva Longoria",
        "character": "NASA Scientist Sandra Salas",
        "profile_path": "/1u26GLWK1DE7gBugyI9P3OMFq4A.jpg",
        "order": 1
      },
      {
        "id": 9048,
        "name": "Clark Gregg",
        "character": "NSA Director Donald Briggs",
        "profile_path": "/7t2uHG5m4CN2lyYnGfZO54Hn3O0.jpg",
        "order": 2
      },
      {
        "id": 1632530,
        "name": "Iman Benson",
        "character": "Faith Radford",
        "profile_path": "/6s8Cyc4rxDRpX1vYnczU52RM4IM.jpg",
        "order": 3
      },
      {
        "id": 60482,
        "name": "Henry Hunter Hall",
        "character": "David Radford",
        "profile_path": "/qZEv8RIGC9yLwY29Vo4KQzpO9Dt.jpg",
        "order": 4
      },
      {
        "id": 90498,
        "name": "Devon Bostick",
        "character": "Mark Goodman",
        "profile_path": "/fO1LaBwXX0AIy5JOCdvA1DAJfnK.jpg",
        "order": 5
      },
      {
        "id": 71402,
        "name": "Andrea Savage",
        "character": "FBI Field Agent Sheila Jeffries",
        "profile_path": "/dh2prcwPU9U1PBdCNu5SSd4Of9j.jpg",
        "order": 6
      },
      {
        "id": 98811,
        "name": "Nicole Pulliam",
        "character": "News Reporter",
        "profile_path": "/XcJAw0P7bPE9ET52P4fZ2hdokk.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "688b04a2e6ed8e883ab5b289",
        "author": "MovieGuys",
        "content": "Its amazing what you accomplish with a creative script, even on a limited budget. \r\n\r\n\"War of the Worlds\" isn't going to win any awards but  its nonetheless still quite entertaining. \r\n\r\nThe notion of the whole alien invasion playing out from the control room of a US NSA surveillance agent, is novel, as is the manner in which everything is nicely brought together. The acting  i…",
        "rating": 6.0,
        "created_at": "2025-07-31"
      },
      {
        "id": "6896e7c097e8b74ed492e923",
        "author": "Microcosmic",
        "content": "Trash. Uber trash. Worst use of an IP to date.",
        "rating": 2.0,
        "created_at": "2025-08-09"
      }
    ],
    "similar": []
  },
  {
    "id": 299536,
    "tmdb_id": 299536,
    "title": "Avengers: Infinity War",
    "original_title": "Avengers: Infinity War",
    "overview": "As the Avengers and their allies have continued to protect the world from threats too large for any one hero to handle, a new danger has emerged from the cosmic shadows: Thanos. A despot of intergalactic infamy, his goal is to collect all six Infinity Stones, artifacts of unimaginable power, and use them to inflict his twisted will on all of reality. Everything the Avengers have fought for has led up to this moment - the fate of Earth and existence itself has never been more uncertain.",
    "poster_path": "/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    "backdrop_path": "/mDfJG3LC3Dqb67AZ52x3Z0jU0uB.jpg",
    "release_date": "2018-04-25",
    "vote_average": 8.2,
    "vote_count": 33775,
    "popularity": 89.3,
    "genre_ids": [
      12,
      28,
      878
    ],
    "genre_names": [
      "Adventure",
      "Action",
      "Science Fiction"
    ],
    "genres": [
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      }
    ],
    "runtime": 149,
    "budget": 300000000,
    "revenue": 2052415039,
    "status": "Released",
    "tagline": "An entire universe. Once and for all.",
    "imdb_id": "tt4154756",
    "original_language": "en",
    "production_companies": [
      {
        "id": 420,
        "name": "Marvel Studios",
        "logo_path": "/mIkZDuulwMPzESbzF9lg3rD8CcO.png"
      }
    ],
    "director": "Joe Russo",
    "trailer_key": "6ZfuNTqbHE8",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3223,
        "name": "Robert Downey Jr.",
        "character": "Tony Stark / Iron Man",
        "profile_path": "/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg",
        "order": 0
      },
      {
        "id": 16828,
        "name": "Chris Evans",
        "character": "Steve Rogers / Captain America",
        "profile_path": "/3bOGNsHlrswhyW79uvIHH1V43JI.jpg",
        "order": 1
      },
      {
        "id": 74568,
        "name": "Chris Hemsworth",
        "character": "Thor",
        "profile_path": "/piQGdoIQOF3C1EI5cbYZLAW1gfj.jpg",
        "order": 2
      },
      {
        "id": 16851,
        "name": "Josh Brolin",
        "character": "Thanos",
        "profile_path": "/7QpneI3HoZCCDVPyWx3p3t7yeo7.jpg",
        "order": 3
      },
      {
        "id": 103,
        "name": "Mark Ruffalo",
        "character": "Bruce Banner / Hulk",
        "profile_path": "/iYzEb3Aaz294F9QwXjqwNfXjLiG.jpg",
        "order": 4
      },
      {
        "id": 1245,
        "name": "Scarlett Johansson",
        "character": "Natasha Romanoff / Black Widow",
        "profile_path": "/mjReG6rR7NPMEIWb1T4YWtV11ty.jpg",
        "order": 5
      },
      {
        "id": 1896,
        "name": "Don Cheadle",
        "character": "James Rhodes / War Machine",
        "profile_path": "/umhTmcVF26qZKEpSfG1ZNpcbs9D.jpg",
        "order": 6
      },
      {
        "id": 71580,
        "name": "Benedict Cumberbatch",
        "character": "Doctor Strange",
        "profile_path": "/wz3MRiMmoz6b5X3oSzMRC9nLxY1.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "5adff809c3a3683daa00ad3d",
        "author": "Simon Foster",
        "content": "\"It is a bold undertaking, to readjust what is expected of the MCU/Avengers formula, and there are moments when the sheer scale and momentum match the narrative ambition...\"\r\n\r\nRead the full review here: http://screen-space.squarespace.com/reviews/2018/4/25/avengers-infinity-war.html",
        "rating": null,
        "created_at": "2018-04-25"
      },
      {
        "id": "5ae02e1e0e0a26156900f6da",
        "author": "furious_iz",
        "content": "Amazing.  Visually stunning.  So much going on, but somehow also clear and easy to understand.  A little flabby in the middle third, but given the huge cast and story to cover it is very understandable.  The highlight was the parings of characters from different stories and their interactions.\r\n\r\nIf you aren't a Marvel fan this film won't convert you, but if you have liked any …",
        "rating": 10.0,
        "created_at": "2018-04-25"
      }
    ],
    "similar": []
  },
  {
    "id": 1560520,
    "tmdb_id": 1560520,
    "title": "Batman: Knightfall Part 1: Knightfall",
    "original_title": "Batman: Knightfall Part 1: Knightfall",
    "overview": "Arkham Asylum has been destroyed, and all its inmates have been unleashed upon Gotham City. As Batman races to round up some of his greatest enemies, he is pushed to his physical and mental limits and into a final confrontation with a new threat: the man called Bane!",
    "poster_path": "/360qdtu2hLnqMu8SVHMywn420w1.jpg",
    "backdrop_path": "/caBIySpwuFi2i7ynvHIlnxJLOdN.jpg",
    "release_date": "2026-06-23",
    "vote_average": 8.9,
    "vote_count": 566,
    "popularity": 36.2,
    "genre_ids": [
      16,
      28,
      12,
      18
    ],
    "genre_names": [
      "Animation",
      "Action",
      "Adventure",
      "Drama"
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
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 79,
    "budget": 0,
    "revenue": 20000000,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt32333324",
    "original_language": "en",
    "production_companies": [
      {
        "id": 2785,
        "name": "Warner Bros. Animation",
        "logo_path": "/l5zW8jjmQOCx2dFmvnmbYmqoBmL.png"
      },
      {
        "id": 429,
        "name": "DC",
        "logo_path": "/4Y00XuSMuP1gimd0jP6JT57QbCI.png"
      }
    ],
    "director": "Jeff Wamester",
    "trailer_key": "9NApbwwm4aU",
    "trailer_name": "Batman: Knightfall Trilogy - Bane vs Batman - Official Trailer",
    "cast": [
      {
        "id": 56675,
        "name": "Anson Mount",
        "character": "Batman / Bruce Wayne (voice)",
        "profile_path": "/A4YBdwnzJKRcZXfodjT4UalHOK9.jpg",
        "order": 0
      },
      {
        "id": 829372,
        "name": "Michael Mando",
        "character": "Bane (voice)",
        "profile_path": "/gvM2wG66bjEpiirdeQdyG9EzUfv.jpg",
        "order": 1
      },
      {
        "id": 59254,
        "name": "Pablo Schreiber",
        "character": "Jean-Paul Valley / Azrael (voice)",
        "profile_path": "/trKW3kwhwx4UeCNZg43A1x1h4Uv.jpg",
        "order": 2
      },
      {
        "id": 34982,
        "name": "Jeff Bennett",
        "character": "Ventriloquist / Scarface / Vincent (voice)",
        "profile_path": "/6Fq3Q1e0Oz0j2J2fnFSl7fKCHd9.jpg",
        "order": 3
      },
      {
        "id": 4270359,
        "name": "Luis Bermudez",
        "character": "Catman / Doctor / Guard (voice)",
        "profile_path": "/cn1yzMsCrUatAqjDEIxTb8h38X9.jpg",
        "order": 4
      },
      {
        "id": 2547,
        "name": "Bruce Boxleitner",
        "character": "Commissioner Jim Gordon (voice)",
        "profile_path": "/fff4NtuRhJbKUrIHCo96X9XAh4z.jpg",
        "order": 5
      },
      {
        "id": 1030995,
        "name": "Jessica Camacho",
        "character": "Renee Montoya (voice)",
        "profile_path": "/rmms55MpLdBWRDX8LLDTctgXUuA.jpg",
        "order": 6
      },
      {
        "id": 31367,
        "name": "Anthony Crivello",
        "character": "Franco Bertinelli / Priest / Prisoner (voice)",
        "profile_path": "/AmeKWIanHlHYEDXpDfySEk95Myo.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6aba09223669e849eb6657aa",
        "author": "JPV852",
        "content": "The last few of DC's animated releases had been less than stellar in my view. However, I was looking forward to this trilogy release of the Knightfall storyline and this is a great first entry from the character designs and voice talents with both Anson Mount (Batman) and Michael Mando (Bane) doing excellent work.\r\n\r\nIf I had one complaint, and they did do a fine job adapting t…",
        "rating": 8.0,
        "created_at": "2026-09-28"
      }
    ],
    "similar": []
  },
  {
    "id": 980431,
    "tmdb_id": 980431,
    "title": "Avatar Aang: The Last Airbender",
    "original_title": "Avatar Aang: The Last Airbender",
    "overview": "Avatar Aang, the world's last Airbender, learns of an ancient power that could save his culture from extinction. With the help of his friends, he embarks on a global quest to find it before it falls into the wrong hands and threatens to upend the peace they sacrificed everything to achieve.",
    "poster_path": "/3sgnSfNT27Bx5O5ukr7B26mhEQq.jpg",
    "backdrop_path": "/ezbrL1dMymKQZw7mDEWa2ZTzN7d.jpg",
    "release_date": "2026-07-24",
    "vote_average": 8.9,
    "vote_count": 1545,
    "popularity": 35.9,
    "genre_ids": [
      16,
      12,
      14,
      28
    ],
    "genre_names": [
      "Animation",
      "Adventure",
      "Fantasy",
      "Action"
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
        "id": 14,
        "name": "Fantasy"
      },
      {
        "id": 28,
        "name": "Action"
      }
    ],
    "runtime": 99,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "The legacy reawakens.",
    "imdb_id": "tt18259538",
    "original_language": "en",
    "production_companies": [
      {
        "id": 2348,
        "name": "Nickelodeon Movies",
        "logo_path": "/m31fQvZJuUvAgxoqTiCGYFBfZYe.png"
      },
      {
        "id": 4,
        "name": "Paramount Pictures",
        "logo_path": "/mMr8s78RBL5nzBzkvak9YtwjWQO.png"
      },
      {
        "id": 20187,
        "name": "Flying Bark Productions",
        "logo_path": "/bYdzRm9r74bIWlSRKIWZeZyDBFD.png"
      }
    ],
    "director": "Lauren Montgomery",
    "trailer_key": "7b20GRFZBFE",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1610783,
        "name": "Eric Nam",
        "character": "Aang (voice)",
        "profile_path": "/gEH0b5q9tupL49dmUFkjm9dnxP2.jpg",
        "order": 0
      },
      {
        "id": 543530,
        "name": "Dave Bautista",
        "character": "Tagah (voice)",
        "profile_path": "/snk6JiXOOoRjPtHU5VMoy6qbd32.jpg",
        "order": 1
      },
      {
        "id": 1703912,
        "name": "Jessica Matten",
        "character": "Katara (voice)",
        "profile_path": "/EQsPxsav8AZmaeT3mpU3Evilee.jpg",
        "order": 2
      },
      {
        "id": 2775164,
        "name": "Román Zaragoza",
        "character": "Sokka (voice)",
        "profile_path": "/uWkOkSLqj2POMqkeLk5E5UJzebv.jpg",
        "order": 3
      },
      {
        "id": 215055,
        "name": "Steven Yeun",
        "character": "Zuko (voice)",
        "profile_path": "/fOMFO2Xx4duzpNgS9Q5ytO44yGb.jpg",
        "order": 4
      },
      {
        "id": 86432,
        "name": "Dionne Quan",
        "character": "Toph (voice)",
        "profile_path": "/vGe0bMTfYDX1Wcw9ZCfY3YCSgai.jpg",
        "order": 5
      },
      {
        "id": 23680,
        "name": "Dee Bradley Baker",
        "character": "Appa / Momo (voice)",
        "profile_path": "/9oFnToDZWp0I484s7Ua1EzNQQ2m.jpg",
        "order": 6
      },
      {
        "id": 76792,
        "name": "Freida Pinto",
        "character": "Avatar Sonam (voice)",
        "profile_path": "/tub18dfDNMxlempVIuPXh8fmZVs.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6aaa21493f8a35b412e951d1",
        "author": "HungryMonsters",
        "content": "I love that they gave them anime eyes... and made them hot. There was also a great plot :3 I love that they kept with the lore of the shows and built off of the comics!",
        "rating": null,
        "created_at": "2026-09-16"
      },
      {
        "id": "6ac3723ed3d0453a2dcd9876",
        "author": "LM1010",
        "content": "Avatar Aang: The Last Airbender (2026) is a solid, enjoyable return to the franchise, even if it feels a bit different from the classic series we’re all used to.\r\n\r\nAt a tight 1 hour and 39 minutes, the movie moves fast. The plot centers on a global quest to locate an ancient power capable of restoring Airbender culture before a new threat, gets to it first. Because of the shor…",
        "rating": 8.0,
        "created_at": "2026-10-05"
      }
    ],
    "similar": []
  },
  {
    "id": 1007757,
    "tmdb_id": 1007757,
    "title": "Swapped",
    "original_title": "Swapped",
    "overview": "A small woodland creature and a majestic bird, two natural sworn enemies of the Valley, magically trade places and set off on an adventure of a lifetime to switch back. Their journey soon uncovers a greater threat—one that could endanger not only their species, but the entire valley they call home.",
    "poster_path": "/tHhxWxge06goXU6ZQH1hj7vK8Hd.jpg",
    "backdrop_path": "/zMwhWailP1WY7sb6AoE6b8ugoy.jpg",
    "release_date": "2026-05-01",
    "vote_average": 8.8,
    "vote_count": 2363,
    "popularity": 20.1,
    "genre_ids": [
      12,
      16,
      10751,
      14
    ],
    "genre_names": [
      "Adventure",
      "Animation",
      "Family",
      "Fantasy"
    ],
    "genres": [
      {
        "id": 12,
        "name": "Adventure"
      },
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
    "runtime": 102,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "Transform your destiny.",
    "imdb_id": "tt29552248",
    "original_language": "en",
    "production_companies": [
      {
        "id": 115416,
        "name": "Skydance Animation",
        "logo_path": "/xXacUDRuwn3UmlAQSDOORxoDqll.png"
      },
      {
        "id": 179999,
        "name": "Skydance Animation",
        "logo_path": "/xXacUDRuwn3UmlAQSDOORxoDqll.png"
      }
    ],
    "director": "Nathan Greno",
    "trailer_key": "glgmAwRDP8s",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 135651,
        "name": "Michael B. Jordan",
        "character": "Ollie (voice)",
        "profile_path": "/515xNvaMC6xOEOlo0sFqW69ZqUH.jpg",
        "order": 0
      },
      {
        "id": 36594,
        "name": "Juno Temple",
        "character": "Ivy (voice)",
        "profile_path": "/n20TNExAma6q9iVcWtPRxLl7pEc.jpg",
        "order": 1
      },
      {
        "id": 56903,
        "name": "Tracy Morgan",
        "character": "Boogle / Firewolf (voice)",
        "profile_path": "/ec0OJVbs6NZKMbS1yiCAJKjeoJf.jpg",
        "order": 2
      },
      {
        "id": 5726,
        "name": "Cedric the Entertainer",
        "character": "Caloo (voice)",
        "profile_path": "/s6UrY5uofyxXsU5PydWBoLFReK0.jpg",
        "order": 3
      },
      {
        "id": 95517,
        "name": "Justina Machado",
        "character": "Calli (voice)",
        "profile_path": "/j5FaJXoyhMHlqv1l6TBdt1CH1oO.jpg",
        "order": 4
      },
      {
        "id": 41565,
        "name": "Nate Torrence",
        "character": "Lodd (voice)",
        "profile_path": "/yT9o149xPygdY0NsF9sNgiQwuru.jpg",
        "order": 5
      },
      {
        "id": 4663666,
        "name": "Camden Brooks",
        "character": "Young Ollie (voice)",
        "profile_path": "/ge9FgIjRERhyylebW2Np9YwkqqR.jpg",
        "order": 6
      },
      {
        "id": 1934645,
        "name": "Táta Vega",
        "character": "Grandma / Mrs. Dung Beetle (voice)",
        "profile_path": "/9SdaK2vly0Gx5yvI5rrTszh31vt.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6a039e6883ec4e522fb3be62",
        "author": "juliosnchz26",
        "content": "I recently watched this movie and found it to be an enjoyable experience overall. The performances were solid, the visuals were impressive, and the story kept me interested from beginning to end. While some parts felt predictable, the emotional moments and pacing made it worth watching.",
        "rating": 9.0,
        "created_at": "2026-05-12"
      },
      {
        "id": "6a528b7eecaf201f1f4e2cdd",
        "author": "Claire8921",
        "content": "love thissssssssssssssssssssssssss love love loveeee3eeeeeeeeei watched this and it went great i must say thank you",
        "rating": null,
        "created_at": "2026-07-11"
      }
    ],
    "similar": []
  },
  {
    "id": 1632181,
    "tmdb_id": 1632181,
    "title": "Accidental Partners",
    "original_title": "Socias por accidente",
    "overview": "Two women discover they were both scammed by the same man (who also got them pregnant). They form an alliance to take revenge.",
    "poster_path": "/j0CIVzeR7hRAPBPGR54qDZoOQpp.jpg",
    "backdrop_path": "/iCML6fBe3X0y06P33bM7dyYXPKZ.jpg",
    "release_date": "2026-03-12",
    "vote_average": 8.8,
    "vote_count": 412,
    "popularity": 8.9,
    "genre_ids": [
      35,
      10749
    ],
    "genre_names": [
      "Comedy",
      "Romance"
    ],
    "genres": [
      {
        "id": 35,
        "name": "Comedy"
      },
      {
        "id": 10749,
        "name": "Romance"
      }
    ],
    "runtime": 110,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt40187050",
    "original_language": "es",
    "production_companies": [
      {
        "id": 7570,
        "name": "Videocine",
        "logo_path": "/gW8dfVtl1JsGIiLnvglea1OHHVr.png"
      },
      {
        "id": 210842,
        "name": "ViX",
        "logo_path": "/osAelnShU5bBUCd2Od0L6ExSuv4.png"
      },
      {
        "id": 192443,
        "name": "TelevisaUnivision Mexico",
        "logo_path": "/l5JPZK6eFLsrDi41I4Jg5jnnAc4.png"
      }
    ],
    "director": "Ihtzi Hurtado",
    "trailer_key": "tsjsPgnCM2U",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1244197,
        "name": "Angelique Boyer",
        "character": "Alexa Hernández",
        "profile_path": "/c73CU85L1sHganTpVUHnjw3gbba.jpg",
        "order": 0
      },
      {
        "id": 1310902,
        "name": "Bárbara de Regil",
        "character": "Regina",
        "profile_path": "/2Oy7SFBIUtj4Qe2O6Ys9Bf8LJ86.jpg",
        "order": 1
      },
      {
        "id": 2990871,
        "name": "Diego Klein",
        "character": "Roy / Sebastián Benavides / Erick López",
        "profile_path": "/zUSgyUwiQVMqX5iuVrqXCtbdC7F.jpg",
        "order": 2
      },
      {
        "id": 1301500,
        "name": "Lucía Uribe",
        "character": "Claudia",
        "profile_path": "/zyuMAnbyG2a48B4602eoFI094pT.jpg",
        "order": 3
      },
      {
        "id": 1415550,
        "name": "Isabella Camil",
        "character": "Leticia Letram",
        "profile_path": "/jpRcrulEFlsy1ZMb1U9SY5ZPv0w.jpg",
        "order": 4
      },
      {
        "id": 942853,
        "name": "Gabriela Platas",
        "character": "Majo",
        "profile_path": "/kU9Qpq7uLHsEQR4ECZsl3D0KsXD.jpg",
        "order": 5
      },
      {
        "id": 941028,
        "name": "Laura Flores",
        "character": "Paty",
        "profile_path": "/rJqyCEBqB4ua2SjQ7PlDvzjlsby.jpg",
        "order": 6
      },
      {
        "id": 6220742,
        "name": "Elena Pérez",
        "character": "Nadia Letram",
        "profile_path": null,
        "order": 7
      }
    ],
    "reviews": [],
    "similar": []
  },
  {
    "id": 1311031,
    "tmdb_id": 1311031,
    "title": "Demon Slayer: Kimetsu no Yaiba Infinity Castle",
    "original_title": "劇場版「鬼滅の刃」無限城編 第一章 猗窩座再来",
    "overview": "The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro, Nezuko, and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.",
    "poster_path": "/fWVSwgjpT2D78VUh6X8UBd2rorW.jpg",
    "backdrop_path": "/1RgPyOhN4DRs225BGTlHJqCudII.jpg",
    "release_date": "2025-07-18",
    "vote_average": 8.8,
    "vote_count": 2450,
    "popularity": 26.1,
    "genre_ids": [
      16,
      28,
      14,
      18,
      27
    ],
    "genre_names": [
      "Animation",
      "Action",
      "Fantasy",
      "Drama",
      "Horror"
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
        "id": 14,
        "name": "Fantasy"
      },
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 27,
        "name": "Horror"
      }
    ],
    "runtime": 156,
    "budget": 20000000,
    "revenue": 793594078,
    "status": "Released",
    "tagline": "It's time to have some fun.",
    "imdb_id": "tt32820897",
    "original_language": "ja",
    "production_companies": [
      {
        "id": 5887,
        "name": "ufotable",
        "logo_path": "/m6FEqz8rQECnmfjEwjNhNAlmhCJ.png"
      },
      {
        "id": 2883,
        "name": "Aniplex",
        "logo_path": "/rDYExnBV61jGQnkhVVrPN4Yl7O1.png"
      },
      {
        "id": 2918,
        "name": "Shueisha",
        "logo_path": "/gyEWUBWwqrm3H5T2hkERD9LxpOq.png"
      }
    ],
    "director": "Haruo Sotozaki",
    "trailer_key": "seX6WMONCkU",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1256603,
        "name": "Natsuki Hanae",
        "character": "Tanjiro Kamado (voice)",
        "profile_path": "/alTb0DlcPIbcwM08WSmxFai58sd.jpg",
        "order": 0
      },
      {
        "id": 9705,
        "name": "Takahiro Sakurai",
        "character": "Giyu Tomioka (voice)",
        "profile_path": "/8s8owcKmpRAuhzEGjSdRpztthUg.jpg",
        "order": 1
      },
      {
        "id": 81244,
        "name": "Akira Ishida",
        "character": "Akaza (voice)",
        "profile_path": "/jnW2Gn2NlR2uwOCeyOuzypnTmkH.jpg",
        "order": 2
      },
      {
        "id": 119145,
        "name": "Hiro Shimono",
        "character": "Zenitsu Agatsuma (voice)",
        "profile_path": "/yrSDcgFefHtWkFmLnTrcw2t0MV.jpg",
        "order": 3
      },
      {
        "id": 1253008,
        "name": "Yoshimasa Hosoya",
        "character": "Kaigaku (voice)",
        "profile_path": "/lUR5oN1LrqGgp25IOcI1qOH1Ud5.jpg",
        "order": 4
      },
      {
        "id": 221773,
        "name": "Saori Hayami",
        "character": "Shinobu Kocho (voice)",
        "profile_path": "/gLv9lO7dlUbIsmyJUvgegqAAXki.jpg",
        "order": 5
      },
      {
        "id": 93803,
        "name": "Mamoru Miyano",
        "character": "Doma (voice)",
        "profile_path": "/nuok8ueG7k9hPZ09Tpr8e7Qn0ah.jpg",
        "order": 6
      },
      {
        "id": 1452028,
        "name": "Reina Ueda",
        "character": "Kanao Tsuyuri (voice)",
        "profile_path": "/2WV61uVU7y6XGYqNHLMpP0sApdu.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "688fb43e7bebb3a325f3e6c6",
        "author": "Jenny",
        "content": "🌟 10/10 – A Visual Masterpiece That Redefines Anime Cinema 🌟\r\n\r\nDemon Slayer: Kimetsu no Yaiba – Infinity Castle is not just anime—it's an art form in motion. Ufotable has once again shattered expectations, delivering what is arguably the greatest animation ever seen in anime history. Every frame of Infinity Castle is a painting. Every battle is a symphony of light, color, mo…",
        "rating": 10.0,
        "created_at": "2025-08-03"
      },
      {
        "id": "68c393a2cb51e54e59cdc7a2",
        "author": "dumasori",
        "content": "Good but not extraordinary \r\n\r\nI watched it yesterday, and movies like this deserve no less than an IMAX experience.\r\n\r\nHaving said that, I walked out with a mixed experience. I felt that they tried to squeeze too many side stories in one movie. In the first 2/3 of the movie, you keep going back and forth from fight scenes to side stories, which breaks the tempo. It was not wel…",
        "rating": 7.0,
        "created_at": "2025-09-12"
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
    "id": 1621552,
    "tmdb_id": 1621552,
    "title": "Facing El Chapo",
    "original_title": "La captura",
    "overview": "Two Mexican officers must survive the final hours of their shift after crossing a ruthless cartel boss.",
    "poster_path": "/alpf5v4UqSFawPmG9RX03Or4BDk.jpg",
    "backdrop_path": "/c4U96GrPRfnNrS01mBtqnocvlLJ.jpg",
    "release_date": "2026-08-21",
    "vote_average": 8.7,
    "vote_count": 1027,
    "popularity": 20.6,
    "genre_ids": [
      80,
      28,
      53
    ],
    "genre_names": [
      "Crime",
      "Action",
      "Thriller"
    ],
    "genres": [
      {
        "id": 80,
        "name": "Crime"
      },
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 53,
        "name": "Thriller"
      }
    ],
    "runtime": 91,
    "budget": 0,
    "revenue": 0,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt39390497",
    "original_language": "es",
    "production_companies": [
      {
        "id": 84651,
        "name": "Draco Films",
        "logo_path": "/o7gUREdtNzQ3Alrck13tlvcNKvv.png"
      }
    ],
    "director": "Chava Cartas",
    "trailer_key": "Rk0efhpa-5Y",
    "trailer_name": "FACING EL CHAPO Official Trailer (2026) Netflix | Alfonso Herrera, Noé Hernández 🚨",
    "cast": [
      {
        "id": 220496,
        "name": "Alfonso Herrera",
        "character": "Carmona",
        "profile_path": "/28kfERRhnHg9l0bjXNSOv1PIJgp.jpg",
        "order": 0
      },
      {
        "id": 89445,
        "name": "Noé Hernández",
        "character": "Rosales",
        "profile_path": "/l3NXUy1x5buKHawSw4xye5JW8pl.jpg",
        "order": 1
      },
      {
        "id": 133766,
        "name": "Hector Kotsifakis",
        "character": "El Chapo Guzmán",
        "profile_path": "/IE5KgMI1bE0LcloTHNVsk3kldk.jpg",
        "order": 2
      },
      {
        "id": 1327350,
        "name": "Paola Fernández",
        "character": "Isaura",
        "profile_path": "/kRfjEVZULgJNf8XC5PJETkoc7bx.jpg",
        "order": 3
      },
      {
        "id": 1301522,
        "name": "Gerardo Trejoluna",
        "character": "Valladares",
        "profile_path": "/fJzcjj3JrARh3iQEx5lMbCEfRKq.jpg",
        "order": 4
      },
      {
        "id": 2732919,
        "name": "Fernando Cuautle",
        "character": "Lagarto",
        "profile_path": "/yxGoMBPVvieHrSkA2A0LACWcr68.jpg",
        "order": 5
      },
      {
        "id": 6353774,
        "name": "Alejandra Vazquez De Leon",
        "character": "Joana",
        "profile_path": "/9nKUBLk0rkJ6U1xQqgdP72PMGfn.jpg",
        "order": 6
      },
      {
        "id": 4746012,
        "name": "Santiago Colores",
        "character": "Sapo",
        "profile_path": "/ohFw8S6Ff7lY8x26DMktBoZdifL.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6aeec60677734a73d9320516",
        "author": "Zeus",
        "content": "9/10 stars review ratings from me.\r\n\r\nNot really a fast pace movie but the build up right from the start is indeed solid and thrilling. it is indeed deep chill thrilling action movie. You can sense the tensions right up till the end of the movie. One of the movies that dont have any prevailing twist. But then again you cant predict the ending I mean if you dont follow any stori…",
        "rating": null,
        "created_at": "2026-11-07"
      },
      {
        "id": "6b052e30b0703f97c69ba606",
        "author": "LM1010",
        "content": "**Rating: 70/100**\r\n\r\n**A Good, Engaging Story with Average Acting**\r\n\r\n*Facing El Chapo* delivers a pretty good and engaging story that keeps you interested throughout. The plot is its strongest point, with enough tension and suspense to make you want to see what happens next. However, the acting is just okay. The performances are decent, but they don't really stand out or add…",
        "rating": 7.0,
        "created_at": "2026-11-24"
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
    "id": 389,
    "tmdb_id": 389,
    "title": "12 Angry Men",
    "original_title": "12 Angry Men",
    "overview": "The defense and the prosecution have rested and the jury is filing into the jury room to decide if a young Spanish-American is guilty or innocent of murdering his father. What begins as an open and shut case soon becomes a mini-drama of each of the jurors' prejudices and preconceptions about the trial, the accused, and each other.",
    "poster_path": "/ppd84D2i9W8jXmsyInGyihiSyqz.jpg",
    "backdrop_path": "/qqHQsStV6exghCM7zbObuYBiYxw.jpg",
    "release_date": "1957-04-10",
    "vote_average": 8.6,
    "vote_count": 10791,
    "popularity": 26.9,
    "genre_ids": [
      18
    ],
    "genre_names": [
      "Drama"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 97,
    "budget": 397751,
    "revenue": 4360000,
    "status": "Released",
    "tagline": "It explodes like 12 sticks of dynamite!",
    "imdb_id": "tt0050083",
    "original_language": "en",
    "production_companies": [
      {
        "id": 10212,
        "name": "Orion-Nova Productions",
        "logo_path": null
      }
    ],
    "director": "Sidney Lumet",
    "trailer_key": "TEN-2uTi2c0",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 1936,
        "name": "Martin Balsam",
        "character": "Juror 1",
        "profile_path": "/2q7xs6j6vGll3pc9Mm6TUEvvwBf.jpg",
        "order": 0
      },
      {
        "id": 5247,
        "name": "John Fiedler",
        "character": "Juror 2",
        "profile_path": "/27sXisLWQJQ49PD40j89miNhL73.jpg",
        "order": 1
      },
      {
        "id": 5248,
        "name": "Lee J. Cobb",
        "character": "Juror 3",
        "profile_path": "/yxMxBvM0PZwu7YXQamG0kFwt9DZ.jpg",
        "order": 2
      },
      {
        "id": 5249,
        "name": "E.G. Marshall",
        "character": "Juror 4",
        "profile_path": "/psimeVoRk64DV7UNm4cLQylRFy2.jpg",
        "order": 3
      },
      {
        "id": 5250,
        "name": "Jack Klugman",
        "character": "Juror 5",
        "profile_path": "/oJxveOxlunD8C9OczqKeryU0k6D.jpg",
        "order": 4
      },
      {
        "id": 2651,
        "name": "Edward Binns",
        "character": "Juror 6",
        "profile_path": "/s3fk0d0fwuj6bDVP9AcPUXFsGmK.jpg",
        "order": 5
      },
      {
        "id": 5251,
        "name": "Jack Warden",
        "character": "Juror 7",
        "profile_path": "/hSShXiYMfRpMByaB5euZ59qCKN.jpg",
        "order": 6
      },
      {
        "id": 4958,
        "name": "Henry Fonda",
        "character": "Juror 8",
        "profile_path": "/6wXWsqSXF3wCsGcwVqiszy6RX9X.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "519109bf19c29548540227d6",
        "author": "Andres Gomez",
        "content": "Master piece. Fantastic script and evolution of the characters.",
        "rating": 10.0,
        "created_at": "2013-05-13"
      },
      {
        "id": "5e80b7301d6c5f00141d8798",
        "author": "John Chard",
        "content": "Unlikely, but it is possible.\r\n\r\n12 Angry Men is directed by Sidney Lumet and adapted from a teleplay of the same name by Reginald Rose. The cast is headed by Henry Fonda and Lee J. Cobb. The film tells the story of a jury made up of 12 men as they deliberate the guilt or innocence of a defendant on the basis of reasonable doubt. Except for two short scenes at the beginning and…",
        "rating": 9.0,
        "created_at": "2020-03-29"
      }
    ],
    "similar": []
  },
  {
    "id": 240,
    "tmdb_id": 240,
    "title": "The Godfather Part II",
    "original_title": "The Godfather Part II",
    "overview": "In the continuing saga of the Corleone crime family, a young Vito Corleone grows up in Sicily and in 1910s New York. In the 1950s, Michael Corleone attempts to expand the family business into Las Vegas, Hollywood and Cuba.",
    "poster_path": "/8a1lJs7mFyGhGhZZDT1azJUoQiZ.jpg",
    "backdrop_path": "/pGzqRKrYeK4LogoysNro0vG8d8N.jpg",
    "release_date": "1974-12-20",
    "vote_average": 8.6,
    "vote_count": 14813,
    "popularity": 26.8,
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
    "runtime": 202,
    "budget": 13000000,
    "revenue": 102600000,
    "status": "Released",
    "tagline": "The rise and fall of the Corleone empire.",
    "imdb_id": "tt0071562",
    "original_language": "en",
    "production_companies": [
      {
        "id": 4,
        "name": "Paramount Pictures",
        "logo_path": "/mMr8s78RBL5nzBzkvak9YtwjWQO.png"
      },
      {
        "id": 536,
        "name": "The Coppola Company",
        "logo_path": null
      },
      {
        "id": 70,
        "name": "American Zoetrope",
        "logo_path": "/ueaENQkPcy8rlr5fGZVBXKOhlBh.png"
      }
    ],
    "director": "Francis Ford Coppola",
    "trailer_key": "9O1Iy9od7-A",
    "trailer_name": "Trailer",
    "cast": [
      {
        "id": 1158,
        "name": "Al Pacino",
        "character": "Don Michael Corleone",
        "profile_path": "/m8HAAjq1T75JypKk0v1FFQn4ysZ.jpg",
        "order": 0
      },
      {
        "id": 3087,
        "name": "Robert Duvall",
        "character": "Tom Hagen",
        "profile_path": "/xLDmYmyh3eZEarmJcpin7NlY8zu.jpg",
        "order": 1
      },
      {
        "id": 3092,
        "name": "Diane Keaton",
        "character": "Kay Corleone",
        "profile_path": "/A8B3BsFgbmw2WEmJuQX38qeU9eR.jpg",
        "order": 2
      },
      {
        "id": 380,
        "name": "Robert De Niro",
        "character": "Vito Corleone",
        "profile_path": "/cT8htcckIuyI1Lqwt1CvD02ynTh.jpg",
        "order": 3
      },
      {
        "id": 3096,
        "name": "John Cazale",
        "character": "Frederico 'Fredo' Corleone",
        "profile_path": "/41wXX1FBalyIuf5eaA4S43Y8IfZ.jpg",
        "order": 4
      },
      {
        "id": 3094,
        "name": "Talia Shire",
        "character": "Constanzia 'Connie' Corleone",
        "profile_path": "/oktJmlLeyYKBCWPNjHskDwAfjct.jpg",
        "order": 5
      },
      {
        "id": 3171,
        "name": "Lee Strasberg",
        "character": "Hyman Roth",
        "profile_path": "/niSM7ejzddgaTcxjgJMYEFCr9Y2.jpg",
        "order": 6
      },
      {
        "id": 3172,
        "name": "Michael V. Gazzo",
        "character": "Frank Pentangeli",
        "profile_path": "/kvkpvwrNFerqFrTZsT3H2fo67nN.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "553637669251416518002602",
        "author": "jkbbr549",
        "content": "This is by far the greatest movie of all time!  Even better than the first Godfather!",
        "rating": null,
        "created_at": "2015-04-21"
      },
      {
        "id": "5d3fff9ab87aec6aa339e228",
        "author": "Matthew Dixon",
        "content": "Worthy sequel to the first movie. In something more meditative and unhurried, in something more philosophically meaningful than its legendary predecessor. Backstage games and backstage talks replaced the dramatic mood swings of the main characters and the exchange of fire.\r\n\r\nThe second film continues the story of Michael Carleone in the role of the Godfather, and also compleme…",
        "rating": 10.0,
        "created_at": "2019-07-30"
      }
    ],
    "similar": []
  },
  {
    "id": 424,
    "tmdb_id": 424,
    "title": "Schindler's List",
    "original_title": "Schindler's List",
    "overview": "The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Nazis while they worked as slaves in his factory during World War II.",
    "poster_path": "/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
    "backdrop_path": "/zb6fM1CX41D9rF9hdgclu0peUmy.jpg",
    "release_date": "1993-12-15",
    "vote_average": 8.6,
    "vote_count": 18388,
    "popularity": 24.5,
    "genre_ids": [
      18,
      36,
      10752
    ],
    "genre_names": [
      "Drama",
      "History",
      "War"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 36,
        "name": "History"
      },
      {
        "id": 10752,
        "name": "War"
      }
    ],
    "runtime": 195,
    "budget": 22000000,
    "revenue": 321365567,
    "status": "Released",
    "tagline": "Whoever saves one life, saves the world entire.",
    "imdb_id": "tt0108052",
    "original_language": "en",
    "production_companies": [
      {
        "id": 56,
        "name": "Amblin Entertainment",
        "logo_path": "/cEaxANEisCqeEoRvODv2dO1I0iI.png"
      }
    ],
    "director": "Steven Spielberg",
    "trailer_key": "v0RB-3sWbBA",
    "trailer_name": "Official Theatrical Trailer",
    "cast": [
      {
        "id": 3896,
        "name": "Liam Neeson",
        "character": "Oskar Schindler",
        "profile_path": "/sRLev3wJioBgun3ZoeAUFpkLy0D.jpg",
        "order": 0
      },
      {
        "id": 2282,
        "name": "Ben Kingsley",
        "character": "Itzhak Stern",
        "profile_path": "/vQtBqpF2HDdzbfXHDzR4u37i1Ac.jpg",
        "order": 1
      },
      {
        "id": 5469,
        "name": "Ralph Fiennes",
        "character": "Amon Goeth",
        "profile_path": "/tJr9GcmGNHhLVVEH3i7QYbj6hBi.jpg",
        "order": 2
      },
      {
        "id": 6692,
        "name": "Caroline Goodall",
        "character": "Emilie Schindler",
        "profile_path": "/4cagGtMqACvkuw6Llq8Li8UJ1AR.jpg",
        "order": 3
      },
      {
        "id": 6693,
        "name": "Jonathan Sagall",
        "character": "Poldek Pfefferberg",
        "profile_path": "/waxNDsgfw7CXXO3LH8EdKi8z7VV.jpg",
        "order": 4
      },
      {
        "id": 6368,
        "name": "Embeth Davidtz",
        "character": "Helen Hirsch",
        "profile_path": "/nwsdu9lOsKJ5v9RwOCc7kAiuxSO.jpg",
        "order": 5
      },
      {
        "id": 6694,
        "name": "Małgorzata Gebel",
        "character": "Viktoria Klonowska",
        "profile_path": "/7MYoXZKIuCAfMzTs1HBkaLB03z8.jpg",
        "order": 6
      },
      {
        "id": 6695,
        "name": "Shmuel Levy",
        "character": "Wilek Chilowicz",
        "profile_path": "/eZDmJaS0Z0Fj2377wBul9xmm27S.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "62405ad8519bbb0089f4148b",
        "author": "Mayurpanchamia",
        "content": "Directed by Steven Spielberg, the name is enough. He enjoys immense love and justified appreciation. It’s not just a rumour, but his name transcends to million footfalls to theatres and multiple OTT replays. But this movie is special because as a Jew Spielberg felt the pain of Holocaust and thus this was personal. Spielberg’s paternal grandparents were Jews from Ukraine. I real…",
        "rating": 8.0,
        "created_at": "2022-03-27"
      },
      {
        "id": "65b669282faf4d00c9dc1689",
        "author": "CinemaSerf",
        "content": "There's a powerful little low-budget effort with Ralph Richardson called \"The Silver Fleet\" (1943) that illustrates just how difficult it was for those in the occupied territories to continue to do what was right without looking like a collaborator and/or ending up against a wall of Nazi bullets. Well here, Steven Spielberg takes that dangerous occupation and scales it up somew…",
        "rating": 7.0,
        "created_at": "2024-01-28"
      }
    ],
    "similar": []
  },
  {
    "id": 1218925,
    "tmdb_id": 1218925,
    "title": "Chainsaw Man - The Movie: Reze Arc",
    "original_title": "劇場版 チェンソーマン レゼ篇",
    "overview": "In a world where devils are born from humanity’s fears, Denji has only ever dreamed of living a simple life, eating good food, finding happiness, and experiencing the warmth of being loved. Then, one rainy afternoon, fate leads him to Reze, a mysterious girl working at a small café. With her disarming smile, playful charm, and unexpected kindness, she offers Denji something he has rarely known—a glimpse of an ordinary life beyond bloodshed and chaos.",
    "poster_path": "/crBfxNvvsQV3rATX12EuX4W9ECo.jpg",
    "backdrop_path": "/gqTz24ZRsCP6AKjARmEivY7m0cK.jpg",
    "release_date": "2025-09-19",
    "vote_average": 8.6,
    "vote_count": 1390,
    "popularity": 23.4,
    "genre_ids": [
      16,
      28,
      10749,
      14
    ],
    "genre_names": [
      "Animation",
      "Action",
      "Romance",
      "Fantasy"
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
        "id": 10749,
        "name": "Romance"
      },
      {
        "id": 14,
        "name": "Fantasy"
      }
    ],
    "runtime": 100,
    "budget": 4100000,
    "revenue": 191400000,
    "status": "Released",
    "tagline": "A heart caught between the warmth of love and the blast of destruction.",
    "imdb_id": "tt30472557",
    "original_language": "ja",
    "production_companies": [
      {
        "id": 21444,
        "name": "MAPPA",
        "logo_path": "/wSejGn3lAZdQ5muByxvzigwyDY6.png"
      }
    ],
    "director": "Tatsuya Yoshihara",
    "trailer_key": "tAzAhDNdehs",
    "trailer_name": "Official Trailer [Subtitled]",
    "cast": [
      {
        "id": 3651176,
        "name": "Kikunosuke Toya",
        "character": "Denji (voice)",
        "profile_path": "/tSAHe7tjN7luUD1Tx5yPSCuCnuD.jpg",
        "order": 0
      },
      {
        "id": 1647448,
        "name": "Shiori Izawa",
        "character": "Pochita (voice)",
        "profile_path": "/f9V38OeDvRGevWuKc4dN6LB62TH.jpg",
        "order": 1
      },
      {
        "id": 2004086,
        "name": "Tomori Kusunoki",
        "character": "Makima (voice)",
        "profile_path": "/iiGJPsLAnOoqmkNjLWCvbbDJw50.jpg",
        "order": 2
      },
      {
        "id": 1452028,
        "name": "Reina Ueda",
        "character": "Reze (voice)",
        "profile_path": "/2WV61uVU7y6XGYqNHLMpP0sApdu.jpg",
        "order": 3
      },
      {
        "id": 2812912,
        "name": "Shogo Sakata",
        "character": "Aki (voice)",
        "profile_path": "/fRRPNBz3OCNRdmLdUTdpq7dGqxM.jpg",
        "order": 4
      },
      {
        "id": 2359492,
        "name": "Fairouz Ai",
        "character": "Power (voice)",
        "profile_path": "/coFu6WOVBZvqd1fw89vbHkiC0zB.jpg",
        "order": 5
      },
      {
        "id": 1783522,
        "name": "Karin Takahashi",
        "character": "Kobeni (voice)",
        "profile_path": "/40eynav2SoYcfd0McfiF46Hu16o.jpg",
        "order": 6
      },
      {
        "id": 1256603,
        "name": "Natsuki Hanae",
        "character": "Beam (voice)",
        "profile_path": "/alTb0DlcPIbcwM08WSmxFai58sd.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6903a46821cb310d389a7d75",
        "author": "Muhammad Salman",
        "content": "Need me a Makima 🙏.\r\n\r\nI'm convinced MAPPA got some blackmail stuff on their employees because HOW THE FUCK did they animate these scenes cuh.\r\n\r\nAnd I speak for **EVERYONE** when I say that **WE** will let Reze manipulate us and take advantage of us.\r\nImagine you clapping them crazy cheeks and right wen u boutta buss she whispers in yo ear, **_“BOOM!\"_**. I would die the fuck…",
        "rating": 10.0,
        "created_at": "2025-10-30"
      },
      {
        "id": "690dd11f5a6e68d567ce7b59",
        "author": "CinemaSerf",
        "content": "Student “Denji” is already an accomplished demon hunter for the Japanese mob when they betray him and think him dead. Fortunately for him, his quick thinking and chainsaw wielding dog manages to morph together with his master thereby creating a critter with even more formidable devil slaying skills - and that is just as well because they are coming for him. Not, however, in the…",
        "rating": 7.0,
        "created_at": "2025-11-07"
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
    "id": 1232449,
    "tmdb_id": 1232449,
    "title": "Young Hearts",
    "original_title": "Young Hearts",
    "overview": "14-year-old Elias increasingly feels like an outsider in his village. When he meets his new neighbour of the same age, Alexander, Elias is confronted with his burgeoning sexuality.",
    "poster_path": "/iGCtYxfuvXfy0BD5m6p7vKuPOxS.jpg",
    "backdrop_path": "/3HaqAPZ0C8n6Hd5T86U53yJlBAN.jpg",
    "release_date": "2024-10-26",
    "vote_average": 8.5,
    "vote_count": 354,
    "popularity": 16.6,
    "genre_ids": [
      18,
      10749
    ],
    "genre_names": [
      "Drama",
      "Romance"
    ],
    "genres": [
      {
        "id": 18,
        "name": "Drama"
      },
      {
        "id": 10749,
        "name": "Romance"
      }
    ],
    "runtime": 99,
    "budget": 0,
    "revenue": 136344,
    "status": "Released",
    "tagline": "",
    "imdb_id": "tt15245268",
    "original_language": "nl",
    "production_companies": [
      {
        "id": 87096,
        "name": "Polar Bear Films",
        "logo_path": "/sqt7ajp5cVUueF0UveIKvDjOiUd.png"
      },
      {
        "id": 26389,
        "name": "Family Affair Films",
        "logo_path": "/eZG7nmYHpVpp6jsOytILEmITHNf.png"
      },
      {
        "id": 104097,
        "name": "Kwassa Films",
        "logo_path": "/tzhYtZqLNn0TFEQ27dmT8qFTEA1.png"
      }
    ],
    "director": "Anthony Schatteman",
    "trailer_key": "1aCTG9HplF8",
    "trailer_name": "Official US Trailer [Subtitled]",
    "cast": [
      {
        "id": 3724154,
        "name": "Lou Goossens",
        "character": "Elias",
        "profile_path": "/kY8eifhCPvjTE6JJclrrWO7Zr9L.jpg",
        "order": 0
      },
      {
        "id": 4504024,
        "name": "Marius De Saeger",
        "character": "Alexander",
        "profile_path": "/kSAjzHdvHSY2ZAh3OBt65P7UfTB.jpg",
        "order": 1
      },
      {
        "id": 220295,
        "name": "Geert Van Rampelberg",
        "character": "Luk",
        "profile_path": "/jECzjJvrJdBrh6xf3aRpTOu3Qxi.jpg",
        "order": 2
      },
      {
        "id": 2900070,
        "name": "Emilie De Roo",
        "character": "Nathalie",
        "profile_path": "/jXiZjMF86JKoVlfdub8GR4NGgiV.jpg",
        "order": 3
      },
      {
        "id": 1127485,
        "name": "Dirk van Dijck",
        "character": "Fred",
        "profile_path": "/AhvtRHc6faulpEznoK8PsF8Kap6.jpg",
        "order": 4
      },
      {
        "id": 4103230,
        "name": "Jul Goossens",
        "character": "Maxime",
        "profile_path": "/ouM6MdO3gc9vTgnI5Hrwf3uE5En.jpg",
        "order": 5
      },
      {
        "id": 5097348,
        "name": "Ezra van Dongen",
        "character": "Line",
        "profile_path": null,
        "order": 6
      },
      {
        "id": 4969839,
        "name": "Olivier Englebert",
        "character": "Marc",
        "profile_path": "/ejkFPLL2MGwTENQm4SxORh6swwV.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "6a92688beccbd765a142467a",
        "author": "kinrich30",
        "content": "This is about a young teenager who was leading a perfectly happy straight life with his family; has a good friend group and a girlfriend that everyone likes.  Then one day a new family moves into the house across the street with a gay son the same age.  It is not long before the two boys meet and the one begins to realize some stuff about himself and that he might not be so str…",
        "rating": 6.0,
        "created_at": "2026-08-29"
      }
    ],
    "similar": []
  },
  {
    "id": 936075,
    "tmdb_id": 936075,
    "title": "Michael",
    "original_title": "Michael",
    "overview": "The story of Michael Jackson, one of the most influential artists the world has ever known, and his life beyond the music. His journey from the discovery of his extraordinary talent as the lead of the Jackson Five, to the visionary artist whose creative ambition fueled a relentless pursuit to become the biggest entertainer in the world, highlighting both his life off-stage and some of the most iconic performances from his early solo career.",
    "poster_path": "/dueFqKLvjftnELZaGYwY7xinfaI.jpg",
    "backdrop_path": "/ufSwlnECLoUbBjPrFqEQcWBzHwc.jpg",
    "release_date": "2026-04-22",
    "vote_average": 8.5,
    "vote_count": 4957,
    "popularity": 38.1,
    "genre_ids": [
      10402,
      18
    ],
    "genre_names": [
      "Music",
      "Drama"
    ],
    "genres": [
      {
        "id": 10402,
        "name": "Music"
      },
      {
        "id": 18,
        "name": "Drama"
      }
    ],
    "runtime": 128,
    "budget": 250000000,
    "revenue": 1028703388,
    "status": "Released",
    "tagline": "Discover the making of a king.",
    "imdb_id": "tt11378946",
    "original_language": "en",
    "production_companies": [
      {
        "id": 1632,
        "name": "Lionsgate",
        "logo_path": "/cisLn1YAUuptXVBa0xjq7ST9cH0.png"
      },
      {
        "id": 3281,
        "name": "GK Films",
        "logo_path": "/8tMybAieh64uzvm8knSjXOFX8Qc.png"
      },
      {
        "id": 19222,
        "name": "Optimum Productions",
        "logo_path": "/aQrYO4ziZbm24huYBahFKG4TfrJ.png"
      }
    ],
    "director": "Antoine Fuqua",
    "trailer_key": "mbtgEE6rkxw",
    "trailer_name": "Official Trailer",
    "cast": [
      {
        "id": 3898497,
        "name": "Jaafar Jackson",
        "character": "Michael",
        "profile_path": "/tVSzFjQxOrLOcvnzFto0772Q9Bw.jpg",
        "order": 0
      },
      {
        "id": 91671,
        "name": "Colman Domingo",
        "character": "Joseph Jackson",
        "profile_path": "/t0cgfvtA7Thxnrtj5baRi656zlc.jpg",
        "order": 1
      },
      {
        "id": 9781,
        "name": "Nia Long",
        "character": "Katherine Jackson",
        "profile_path": "/heVQkCGKUuKKRjRJaZIBrEKGhYA.jpg",
        "order": 2
      },
      {
        "id": 4487890,
        "name": "Juliano Valdi",
        "character": "Young Michael",
        "profile_path": "/1rQYmcxdPD1IwHpa78DcfVEu1EN.jpg",
        "order": 3
      },
      {
        "id": 1990676,
        "name": "KeiLyn Durrel Jones",
        "character": "Bill Bray",
        "profile_path": "/4wDO3Zt9KJg9CARCEgjuVdhWa8x.jpg",
        "order": 4
      },
      {
        "id": 996701,
        "name": "Miles Teller",
        "character": "John Branca",
        "profile_path": "/aNXCuzvek1uLhI7TzCFNQ4E1MYJ.jpg",
        "order": 5
      },
      {
        "id": 18291,
        "name": "Larenz Tate",
        "character": "Berry Gordy",
        "profile_path": "/6BWajF1sbuwsvXHmdQDxP5MfZ5R.jpg",
        "order": 6
      },
      {
        "id": 1606394,
        "name": "Laura Harrier",
        "character": "Suzanne de Passe",
        "profile_path": "/hYS8z1DxP6jvsBNXMRALiSI3nhw.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "69ea3a4fe1976314520abdd0",
        "author": "CinemaSerf",
        "content": "Given the whole slew of Jackson's involved in this stylish production, I couldn't help but feel a bit disappointed by the hollowness of the whole thing. Certainly Jaafar Jackson has something of his uncle's charm and childlike vulnerability, but were we not to have known he was a member of the actual family then I'm not sure I'd have been that convinced by his acting characteri…",
        "rating": 7.0,
        "created_at": "2026-04-23"
      },
      {
        "id": "69efdd5ba9cf2600a98b0c72",
        "author": "Fernsjjf90",
        "content": "I super duper enjoyed the movie. It really brought back the Michael Jackson back from the grave. The fans of the whole wide world loved it. Antoine Fuqua did an excellent job not bringing the controversial of Michael Jackson. Just focusing uprising to the fame. I don't care what the critics say. Go and watch the movie yourself. Jaafar Jackson & Colman Domingo did excellent in t…",
        "rating": 10.0,
        "created_at": "2026-04-27"
      }
    ],
    "similar": []
  },
  {
    "id": 122,
    "tmdb_id": 122,
    "title": "The Lord of the Rings: The Return of the King",
    "original_title": "The Lord of the Rings: The Return of the King",
    "overview": "As armies mass for a final battle that will decide the fate of the world--and powerful, ancient forces of Light and Dark compete to determine the outcome--one member of the Fellowship of the Ring is revealed as the noble heir to the throne of the Kings of Men. Yet, the sole hope for triumph over evil lies with a brave hobbit, Frodo, who, accompanied by his loyal friend Sam and the hideous, wretched Gollum, ventures deep into the very dark heart of Mordor on his seemingly impossible quest to destroy the Ring of Power.​",
    "poster_path": "/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg",
    "backdrop_path": "/ctiw6FZK4N36LmkjSklWEbuvlq9.jpg",
    "release_date": "2003-12-17",
    "vote_average": 8.5,
    "vote_count": 28163,
    "popularity": 39,
    "genre_ids": [
      12,
      14,
      28
    ],
    "genre_names": [
      "Adventure",
      "Fantasy",
      "Action"
    ],
    "genres": [
      {
        "id": 12,
        "name": "Adventure"
      },
      {
        "id": 14,
        "name": "Fantasy"
      },
      {
        "id": 28,
        "name": "Action"
      }
    ],
    "runtime": 201,
    "budget": 94000000,
    "revenue": 1118888979,
    "status": "Released",
    "tagline": "There can be no triumph without loss. No victory without suffering. No freedom without sacrifice.",
    "imdb_id": "tt0167260",
    "original_language": "en",
    "production_companies": [
      {
        "id": 12,
        "name": "New Line Cinema",
        "logo_path": "/2ycs64eqV5rqKYHyQK0GVoKGvfX.png"
      },
      {
        "id": 11,
        "name": "WingNut Films",
        "logo_path": "/n42uXHNMci0DCVhsBmdOoIx7gEh.png"
      },
      {
        "id": 5237,
        "name": "The Saul Zaentz Company",
        "logo_path": "/mlnr7vsBHvLye8oEb5A76C0t8x9.png"
      }
    ],
    "director": "Peter Jackson",
    "trailer_key": "KOQSQaGgJxs",
    "trailer_name": "Original Theatrical Trailer",
    "cast": [
      {
        "id": 109,
        "name": "Elijah Wood",
        "character": "Frodo",
        "profile_path": "/7UKRbJBNG7mxBl2QQc5XsAh6F8B.jpg",
        "order": 0
      },
      {
        "id": 1327,
        "name": "Ian McKellen",
        "character": "Gandalf",
        "profile_path": "/5cnnnpnJG6TiYUSS7qgJheUZgnv.jpg",
        "order": 1
      },
      {
        "id": 110,
        "name": "Viggo Mortensen",
        "character": "Aragorn",
        "profile_path": "/vH5gVSpHAMhDaFWfh0Q7BG61O1y.jpg",
        "order": 2
      },
      {
        "id": 1328,
        "name": "Sean Astin",
        "character": "Sam",
        "profile_path": "/As3ctGUtBYmG4zj4Ifyrcqd71HP.jpg",
        "order": 3
      },
      {
        "id": 1333,
        "name": "Andy Serkis",
        "character": "Gollum / Smeagol",
        "profile_path": "/eNGqhebQ4cDssjVeNFrKtUvweV5.jpg",
        "order": 4
      },
      {
        "id": 1330,
        "name": "Dominic Monaghan",
        "character": "Merry",
        "profile_path": "/h3VEhi6cMaEdmmvoH3keWTv4vEb.jpg",
        "order": 5
      },
      {
        "id": 1329,
        "name": "Billy Boyd",
        "character": "Pippin",
        "profile_path": "/jluumxuDr7rm2f97NFf9LydBdaZ.jpg",
        "order": 6
      },
      {
        "id": 1381,
        "name": "John Noble",
        "character": "Denethor",
        "profile_path": "/t9dB8uU27sQDaEEFMiQvp5sbrXU.jpg",
        "order": 7
      }
    ],
    "reviews": [
      {
        "id": "51ea5256760ee3601d252c51",
        "author": "NeoBrowser",
        "content": "And so all good things come to an end. For three years in a row, Peter Jackson has banished our winter blues with the individual instalments of his Tolkien trilogy, effectively shifting the focus of our cinematic excitement from the summer months to the end of the year. But now that his epic has been unveiled in its entirety, what will be the lasting effects of his achievement?…",
        "rating": 10.0,
        "created_at": "2013-07-20"
      },
      {
        "id": "5aa586ae0e0a26074b02abf1",
        "author": "Wuchak",
        "content": "Too much CGI, redundancy, clichés and drawn out “looks of love” for my tastes.\r\n\r\nRELEASED 2003 and directed by Peter Jackson, “The Lord of the Rings: The Return of the King” adapts the third part of JRR Tolkien’s popular fantasy trilogy about adventures on Middle-Earth: Frodo (Elijah Wood), Sam (Sean Astin) and Gollum (Andy Serkis) continue to try to make their way to Mount Do…",
        "rating": 5.0,
        "created_at": "2018-03-11"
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

const MOVIE_BY_ID = new Map<number, MovieDetail>(MOCK_MOVIES.map((m) => [m.id, m]))
const pickByIds = (ids: number[]): MovieDetail[] =>
  ids.map((id) => MOVIE_BY_ID.get(id)).filter((m): m is MovieDetail => Boolean(m))

export const MOCK_HERO_MOVIES: MovieDetail[] = pickByIds(MOCK_HERO_IDS)
export const MOCK_TRENDING_MOVIES: MovieDetail[] = pickByIds(MOCK_TRENDING_IDS)
export const MOCK_NOW_PLAYING_MOVIES: MovieDetail[] = pickByIds(MOCK_NOW_PLAYING_IDS)
export const MOCK_POPULAR_MOVIES: MovieDetail[] = pickByIds(MOCK_POPULAR_IDS)
export const MOCK_UPCOMING_MOVIES: MovieDetail[] = pickByIds(MOCK_UPCOMING_IDS)
export const MOCK_TOP_RATED_MOVIES: MovieDetail[] = pickByIds(MOCK_TOP_RATED_IDS)

// Seed genre-matched similar relationships without circular object references
MOCK_MOVIES.forEach((movie) => {
  const sourceGenres = new Set(movie.genre_ids ?? [])
  const ranked = MOCK_MOVIES
    .filter((m) => m.id !== movie.id)
    .map((m) => ({
      movie: m,
      overlap: (m.genre_ids ?? []).filter((g) => sourceGenres.has(g)).length,
      isRecent: (m.release_date || '') >= '2026' ? 1 : 0,
    }))
    .sort((a, b) => b.overlap - a.overlap || b.isRecent - a.isRecent || b.movie.vote_average - a.movie.vote_average)
    .slice(0, 12)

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
  'Trending #1 new theatrical release · Matches your blockbuster action & sci-fi profile.',
  'New 2026 release · Strong franchise & directorial continuity with high audience momentum.',
  'Recently released theatrical hit · High semantic & genre overlap with your favourites.',
  'Fresh 2026 premiere · Top-decile popularity velocity and strong audience rating.',
  'New release spotlight · Matches your preference for high-stakes storytelling.',
  'Latest theatrical standout · High Bayesian weighted score and genre alignment.',
]

export const MOCK_RECOMMENDATIONS: RecommendationResult[] = MOCK_TRENDING_MOVIES.slice(0, 14).map((movie, idx) => ({
  movie,
  score: Number((97 - idx * 1.4).toFixed(1)),
  rank: idx + 1,
  algorithm: idx % 3 === 0 ? 'hybrid' : idx % 3 === 1 ? 'trending' : 'content',
  confidence: Number((0.97 - idx * 0.015).toFixed(2)),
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
  watchlist: MOCK_HERO_MOVIES.slice(0, 3),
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
