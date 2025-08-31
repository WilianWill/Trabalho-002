import { displayMovies } from "./utils/displayMovies";

const app = document.getElementById("app");

app.innerHTML = `<div id="movies-container"></div>`;

document.addEventListener("DOMContentLoaded", async () => {
  await displayMovies();
});
