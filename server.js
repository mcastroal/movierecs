// Imports
import express from 'express'
import path from 'path'
import hbs from 'hbs'
import { fileURLToPath } from 'url'
import movieRoutes from './src/app.js'
import 'dotenv/config';

const __fileName = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__fileName)

const app = express();
const PORT = 3000;

// Paths
const publicDirectoryPath = path.join(__dirname, 'public')
const viewsPath = path.join(__dirname, 'templates/views')
const partialsPath = path.join(__dirname, 'templates/partials')

// Setup handlebars engine and view location
app.set('view engine', 'hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)

// Setup static directory to serve
app.use(express.static(publicDirectoryPath))
app.use(express.json());

app.use(movieRoutes)

// 404
app.use((req, res) => {
    res.status(404).render('404', {
        title: '404',
        name: 'Marilyn Castro',
        errorMessage: 'Page not found.'
    })
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})