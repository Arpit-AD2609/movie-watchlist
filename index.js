const movieTitle = document.getElementById('movie-title').ariaValueMax
const apiKey = '567f76fd'


document.getElementById('search-form').addEventListener('submit', function(event) {

    event.preventDefault()

    const movieTitle = document.getElementById('movie-title').value

    fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(movieTitle)}`)
        .then(res => res.json())
        .then(async data => {

            let html = ``

            if (data.Response === 'False') {
                document.getElementById('movie-container').textContent = data.Error
                return
            }

            for (let i = 0; i < data.Search.length; i++) {

                const movieId = data.Search[i].imdbID

                const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${movieId}`)
                const movie = await res.json()

                html += `
                    <div class="movie-card">

                        <img class="movie-poster" 
                             src="${movie.Poster}" 
                             alt="${movie.Title}">

                        <div class="movie-details">

                            <div class="movie-heading">
                                <h3>${movie.Title}</h3>
                                <span class="movie-rating">⭐ ${movie.imdbRating}</span>
                            </div>

                            <div class="movie-info">
                                <span>${movie.Runtime}</span>
                                <span>${movie.Genre}</span>

                                <button class="watchlist-btn" 
                                        data-id="${movie.imdbID}">
                                    ⊕ Watchlist
                                </button>
                            </div>

                            <p class="movie-plot">${movie.Plot}</p>

                        </div>
                    </div>
                `
            }

            document.getElementById('movie-container').innerHTML = html

        })
        .catch(error => console.log(error))
})