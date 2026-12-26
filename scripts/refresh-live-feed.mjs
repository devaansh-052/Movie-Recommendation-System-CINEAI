/**
 * Server-side cloud catalog refresher for GitHub Actions scheduled runs.
 * Runs ONLY inside CI (never in the browser) so API tokens are never exposed in client bundles.
 * If TMDB_READ_ACCESS_TOKEN is not set in GitHub Secrets, exits 0 and preserves public/live-feed.json.
 */
import fs from 'node:fs'
import path from 'node:path'

const token = (process.env.TMDB_READ_ACCESS_TOKEN || process.env.VITE_TMDB_READ_ACCESS_TOKEN || '').trim()
if (!token) {
  console.log('[refresh-live-feed] No server-side TMDB_READ_ACCESS_TOKEN set; using committed public/live-feed.json.')
  process.exit(0)
}

const VIDEO_LANGS = 'en,null,hi,te,ta,ml,kn,bn,mr,ja,ko,zh,fr,es,de,it,pt,ru,tr,th,id'
const PENALTY_RE =
  /fan|reaction|review|re-?release|35mm|70mm|anniversary|\d+\s*years|tv spot|\bspot\b|promo|motion poster|glimpse|recap|breakdown|explained|parody|teaser poster/i

async function tmdb(endpoint) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(`https://api.themoviedb.org/3${endpoint}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      })
      if (res.ok) return await res.json()
    } catch {
      await new Promise((r) => setTimeout(r, 500 * attempt))
    }
  }
  return null
}

function pickBestTrailer(videos, origLang) {
  const cands = (videos || []).filter(
    (v) => v.site === 'YouTube' && v.key && (v.type === 'Trailer' || v.type === 'Teaser')
  )
  if (!cands.length) return null
  const score = (v) => {
    let s = v.type === 'Trailer' ? 100 : 40
    if (v.official === true) s += 30
    const nm = v.name || ''
    if (/official trailer/i.test(nm)) s += 25
    else if (/\btrailer\b/i.test(nm)) s += 5
    if (PENALTY_RE.test(nm)) s -= 60
    if (origLang && v.iso_639_1 === origLang) s += 20
    if (v.iso_639_1 === 'en') s += 15
    return s
  }
  return [...cands].sort((a, b) => {
    const d = score(b) - score(a)
    if (d !== 0) return d
    const ta = a.published_at ? Date.parse(a.published_at) : Infinity
    const tb = b.published_at ? Date.parse(b.published_at) : Infinity
    return ta - tb
  })[0]
}

function uniqueIds(...lists) {
  const seen = new Set()
  const out = []
  for (const list of lists) {
    for (const item of list || []) {
      if (item?.id && item?.poster_path && !seen.has(item.id)) {
        seen.add(item.id)
        out.push(item.id)
      }
    }
  }
  return out
}

const [tDay, tWeek, np1, np2, pop1, up1, up2, top1] = await Promise.all([
  tmdb('/trending/movie/day'),
  tmdb('/trending/movie/week'),
  tmdb('/movie/now_playing?language=en-US&page=1'),
  tmdb('/movie/now_playing?language=en-US&page=2'),
  tmdb('/movie/popular?language=en-US&page=1'),
  tmdb('/movie/upcoming?language=en-US&page=1'),
  tmdb('/movie/upcoming?language=en-US&page=2'),
  tmdb('/movie/top_rated?language=en-US&page=1'),
])

const trendingIds = uniqueIds(tDay?.results, tWeek?.results).slice(0, 24)
const nowPlayingIds = uniqueIds(np1?.results, np2?.results).slice(0, 24)
const popularIds = uniqueIds(pop1?.results).slice(0, 20)
const upcomingIds = uniqueIds(up1?.results, up2?.results).slice(0, 24)
const topRatedIds = uniqueIds(top1?.results).slice(0, 18)

if (!trendingIds.length || !nowPlayingIds.length) {
  console.log('[refresh-live-feed] TMDB response incomplete; preserving committed public/live-feed.json.')
  process.exit(0)
}

const outFile = path.resolve('public/live-feed.json')
const existing = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : { movies: [] }
const byId = new Map((existing.movies || []).map((m) => [m.id, m]))

const allIds = [...new Set([...trendingIds, ...nowPlayingIds, ...upcomingIds, ...popularIds, ...topRatedIds])]
for (const id of allIds) {
  const d = await tmdb(`/movie/${id}?append_to_response=credits,videos,reviews&language=en-US&include_video_language=${VIDEO_LANGS}`)
  if (!d?.id || !d?.poster_path) continue
  const tr = pickBestTrailer(d.videos?.results, d.original_language)
  const genres = (d.genres || []).map((g) => ({ id: g.id, name: g.name }))
  const cast = (d.credits?.cast || []).slice(0, 8).map((c, idx) => ({
    id: c.id,
    name: c.name,
    character: c.character || '',
    profile_path: c.profile_path || null,
    order: idx,
  }))
  const director = (d.credits?.crew || []).find((c) => c.job === 'Director')?.name || 'Unknown'
  const reviews = (d.reviews?.results || [])
    .filter((r) => r.content)
    .slice(0, 2)
    .map((r) => ({
      id: String(r.id),
      author: r.author || 'Reviewer',
      content: String(r.content).slice(0, 380),
      rating: r.author_details?.rating ?? null,
      created_at: String(r.created_at || '').slice(0, 10),
    }))
  byId.set(d.id, {
    id: d.id,
    tmdb_id: d.id,
    title: d.title,
    original_title: d.original_title || d.title,
    overview: d.overview || '',
    poster_path: d.poster_path,
    backdrop_path: d.backdrop_path || d.poster_path,
    release_date: d.release_date || '',
    vote_average: Number((d.vote_average || 0).toFixed(1)),
    vote_count: d.vote_count || 0,
    popularity: Number((d.popularity || 0).toFixed(1)),
    genre_ids: genres.map((g) => g.id),
    genre_names: genres.map((g) => g.name),
    genres,
    runtime: d.runtime || 120,
    budget: d.budget || 0,
    revenue: d.revenue || 0,
    status: d.status || 'Released',
    tagline: d.tagline || '',
    imdb_id: d.imdb_id || '',
    original_language: d.original_language || 'en',
    production_companies: (d.production_companies || []).slice(0, 3).map((p) => ({
      id: p.id,
      name: p.name,
      logo_path: p.logo_path || null,
    })),
    director,
    trailer_key: tr?.key || null,
    trailer_name: tr?.name || null,
    cast,
    reviews,
    similar: [],
  })
}

const ordered = []
const added = new Set()
for (const id of [...allIds, ...byId.keys()]) {
  if (byId.has(id) && !added.has(id)) {
    added.add(id)
    ordered.push(byId.get(id))
  }
}

const payload = {
  generated_at: new Date().toISOString(),
  trendingIds: trendingIds.filter((id) => byId.has(id)),
  nowPlayingIds: nowPlayingIds.filter((id) => byId.has(id)),
  popularIds: popularIds.filter((id) => byId.has(id)),
  upcomingIds: upcomingIds.filter((id) => byId.has(id)),
  topRatedIds: topRatedIds.filter((id) => byId.has(id)),
  movies: ordered,
}

fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), 'utf8')
console.log(`[refresh-live-feed] Updated public/live-feed.json with ${ordered.length} movies.`)
