import { fetchMovies } from "../DB/FecthMovies";

export async function displayMovies() {
  const movies = await fetchMovies();
  const moviesContainer = document.getElementById("movies-container");

  let modal = document.getElementById("movie-modal");
  if (!modal) {
    modal = document.createElement("dialog");
    modal.id = "movie-modal";
    document.body.appendChild(modal);
  }

  movies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");
    movieCard.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
      <h2>${movie.title}</h2>
      <div class="movie-info">
        <p>${movie.overview}</p>
      </div>
    `;
    movieCard.addEventListener("click", () => {
      modal.innerHTML = `
        <div class="modal-content">
          <button id="close-modal" class="modal-close-btn">&times;</button>
          <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${
        movie.title
      }" class="modal-img">
          <div class="modal-title">${movie.title}</div>
          <div class="modal-info">
            <p><span class="modal-label">Data de lançamento:</span> ${
              movie.release_date
            }</p>
            <p><span class="modal-label">ID:</span> ${movie.id}</p>
            <p><span class="modal-label">Nota:</span> ${movie.vote_average.toFixed(
              2
            )}</p>
          </div>
          <div class="modal-overview"><span class="modal-label">Sinopse:</span> ${
            movie.overview
          }</div>
        </div>
      `;
      modal.showModal();
      document.getElementById("close-modal").onclick = () => modal.close();
    });
    moviesContainer.appendChild(movieCard);
  });
}
