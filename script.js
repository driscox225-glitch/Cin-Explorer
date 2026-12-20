// ---- Données mockées ----
const movies = [
  { id: 1,  title: "Inception",               year: 2010, rating: 8.8, genre: "Sci-Fi",     poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
  { id: 2,  title: "The Dark Knight",         year: 2008, rating: 9.0, genre: "Action",     poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: 3,  title: "Interstellar",            year: 2014, rating: 8.7, genre: "Sci-Fi",     poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
  { id: 4,  title: "The Matrix",              year: 1999, rating: 8.7, genre: "Sci-Fi",     poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { id: 5,  title: "Pulp Fiction",            year: 1994, rating: 8.9, genre: "Crime",      poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" },
  { id: 6,  title: "Fight Club",              year: 1999, rating: 8.8, genre: "Drame",      poster: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg" },
  { id: 7,  title: "Forrest Gump",            year: 1994, rating: 8.8, genre: "Drame",      poster: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg" },
  { id: 8,  title: "The Godfather",           year: 1972, rating: 9.2, genre: "Crime",      poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg" },
  { id: 9,  title: "Avengers: Endgame",       year: 2019, rating: 8.4, genre: "Action",     poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
  { id: 10, title: "Parasite",                year: 2019, rating: 8.5, genre: "Thriller",   poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
  { id: 11, title: "Joker",                   year: 2019, rating: 8.4, genre: "Drame",      poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
  { id: 12, title: "Gladiator",               year: 2000, rating: 8.5, genre: "Action",     poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" },
  { id: 13, title: "The Shawshank Redemption",year: 1994, rating: 9.3, genre: "Drame",      poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" },
  { id: 14, title: "Whiplash",                year: 2014, rating: 8.5, genre: "Drame",      poster: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg" },
  { id: 15, title: "Django Unchained",        year: 2012, rating: 8.5, genre: "Western",    poster: "https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg" },
  { id: 16, title: "Spirited Away",           year: 2001, rating: 8.6, genre: "Animation",  poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg" },
];

// ---- État ----
const state = { search: "", genre: "all" };

// ---- Éléments DOM ----
const grid         = document.getElementById("movie-grid");
const searchInput  = document.getElementById("search");
const genreFilters = document.getElementById("genre-filters");
const resultCount  = document.getElementById("result-count");
const emptyState   = document.getElementById("empty-state");

// ---- Helpers ----
const getGenres = () => ["all", ...new Set(movies.map((m) => m.genre))];

function renderGenreFilters() {
  genreFilters.innerHTML = getGenres()
    .map(
      (g) =>
        `<button class="chip ${g === state.genre ? "active" : ""}" data-genre="${g}">${
          g === "all" ? "Tous" : g
        }</button>`
    )
    .join("");
}

function getFilteredMovies() {
  const q = state.search.trim().toLowerCase();
  return movies.filter((m) => {
    const matchesSearch = m.title.toLowerCase().includes(q);
    const matchesGenre  = state.genre === "all" || m.genre === state.genre;
    return matchesSearch && matchesGenre;
  });
}

function renderMovies() {
  const filtered = getFilteredMovies();

  resultCount.textContent = `${filtered.length} film${
    filtered.length > 1 ? "s" : ""
  } trouvé${filtered.length > 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  grid.innerHTML = filtered
    .map(
      (m) => `
      <article class="movie-card">
        <div class="poster-wrap">
          <img
            src="${m.poster}"
            alt="Affiche de ${m.title}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://picsum.photos/seed/${m.id}/400/600';"
          />
          <span class="rating">⭐ ${m.rating}</span>
        </div>
        <div class="movie-info">
          <h3 class="movie-title">${m.title}</h3>
          <p class="movie-meta">${m.year} · ${m.genre}</p>
        </div>
      </article>`
    )
    .join("");
}

// ---- Événements ----
searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderMovies();
});

genreFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  state.genre = btn.dataset.genre;
  renderGenreFilters();
  renderMovies();
});

// ---- Init ----
renderGenreFilters();
renderMovies();