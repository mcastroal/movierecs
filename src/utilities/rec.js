import { application } from "express";

const API_KEY = process.env.API_KEY
const TMDB_URL = 'https://api.themoviedb.org/3/movie/movie_id/recommendations?language=en-US&page=1';

export async function getRecommendedMovies() {
    const response = await fetch(TMDB_URL, {
        headers: {
            Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
            accept: 'application/json'
        }
    })

    const data = await response.json()
    return data.results
}
