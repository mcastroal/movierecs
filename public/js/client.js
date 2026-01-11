console.log('Frontend JS loaded')
const form = document.getElementById('movie-form')
const input = document.getElementById('movie-input')
const message = document.getElementById('message-1')
const resultsList = document.getElementById('movie-results')

form.addEventListener('submit', async (event) => {
  event.preventDefault() // stop page reload
  console.log('form submitted')

  const movieTitle = input.value

  message.textContent = 'Searching...'
  resultsList.innerHTML = ''

  try {
    const response = await fetch(`/api/recommendations?title=${encodeURIComponent(movieTitle)}`)
    const data = await response.json()


    if (!data || data.length === 0) {
      message.textContent = 'No recommendations found'
      return
    }

    message.textContent = 'Recommendations:'

    data.forEach(movie => {
      const li = document.createElement('li')
      li.classList.add ('movie-item')
      const img = document.createElement('img')
      img.src = `https://image.tmdb.org/t/p/w200${movie.poster_path}`

      const title = document.createElement('p')
      title.textContent = movie.title

      li.appendChild(img)
      li.appendChild(title)
      resultsList.appendChild(li)
    })

  } catch (err) {
    console.error(err)
    message.textContent = 'Something went wrong'
  }
})

