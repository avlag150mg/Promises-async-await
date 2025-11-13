const movieList = document.getElementById('movieList');
const genreFilter = document.getElementById('genreFilter');
const sortOrder = document.getElementById('sortOrder');
const clearFilter = document.getElementById('clearFilter');
const movieForm = document.getElementById('movieForm');

let movies = [];

fetch('movies.json')
  .then(res => res.json())
  .then(data => {
    movies = data;
    renderMovies(movies);
    populateGenres(movies);
  })
  .catch(err => console.error('Помилка завантаження:', err));

function renderMovies(list) {
  movieList.innerHTML = '';
  list.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <h3>${movie.title}</h3>
      <p><strong>Режисер:</strong> ${movie.director}</p>
      <p><strong>Жанр:</strong> ${movie.genre}</p>
      <p><strong>Рік:</strong> ${movie.year}</p>
    `;
    movieList.appendChild(card);
  });
}

function populateGenres(list) {
  const genres = [...new Set(list.map(m => m.genre))];
  genres.forEach(g => {
    const option = document.createElement('option');
    option.value = g;
    option.textContent = g;
    genreFilter.appendChild(option);
  });
}

genreFilter.addEventListener('change', () => {
  let filtered = movies;
  const genre = genreFilter.value;
  if (genre !== 'all') {
    filtered = movies.filter(m => m.genre === genre);
  }
  applySort(filtered);
});

sortOrder.addEventListener('change', () => applySort(movies));

function applySort(list) {
  const genre = genreFilter.value;
  let filtered = genre === 'all' ? [...movies] : movies.filter(m => m.genre === genre);

  if (sortOrder.value === 'asc') filtered.sort((a,b) => a.year - b.year);
  if (sortOrder.value === 'desc') filtered.sort((a,b) => b.year - a.year);

  renderMovies(filtered);
}

clearFilter.addEventListener('click', () => {
  genreFilter.value = 'all';
  sortOrder.value = 'none';
  renderMovies(movies);
});

movieForm.addEventListener('submit', e => {
  e.preventDefault();
  const newMovie = {
    title: document.getElementById('title').value.trim(),
    director: document.getElementById('director').value.trim(),
    genre: document.getElementById('genre').value.trim(),
    year: parseInt(document.getElementById('year').value)
  };

  if (!newMovie.title || !newMovie.director || !newMovie.genre || !newMovie.year) {
    alert('Будь ласка, заповніть усі поля!');
    return;
  }

  movies.push(newMovie);
  renderMovies(movies);
  populateGenres(movies);
  movieForm.reset();
});
