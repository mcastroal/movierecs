import express from 'express'
import 'dotenv/config'
import { getRecommendedMovies } from './utilities/rec.js'

const router = express.Router()
const TMDB_TOKEN = process.env.TMDB_TOKEN
const BASE_URL = 'https://api.themoviedb.org/3'

// Get the movie ID by title
async function getMovieId(title) {
    const res = await fetch(`${BASE_URL}/search/movie?query=${encodeURIComponent(title)}`, {
        headers: { Authorization: `Bearer ${TMDB_TOKEN}`, accept: 'application/json' }
    })
    const data = await res.json()
    if (data.results.length === 0) return null
    return data.results[0].id
}

// Get recommendations by movie id 
async function getRecommendationsById(movieId) {
    const res = await fetch(`${BASE_URL}/movie/${movieId}/recommendations`, {
        headers: { Authorization: `Bearer ${TMDB_TOKEN}`, accept: 'application/json' }
    })
    const data = await res.json()
    return data.results
}

// Home Route
router.get('/', (req, res) => {
    res.render('index', {
        title: 'MovieRecs',
        name: 'Marilyn Castro'
    })
})

// Help Route
router.get('/help', (req, res) => {
    res.render('help', {
        title: 'MovieRecs',
        name: 'Marilyn Castro'
    })
})

// Route for client.js
router.get('/api/recommendations', async (req, res) => {
    const title = req.query.title
    if (!title) return res.json([])

    try {
        const movieId = await getMovieId(title)
        if (!movieId) return res.json([])

        const recommendations = await getRecommendationsById(movieId)
        res.json(recommendations)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to fetch movies' })
    }
})

export default router