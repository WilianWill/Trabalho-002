const API_URL = "https://api.themoviedb.org/3/";
const API_KEY = "1ae63c2718003602354d661a9b2d8b81";
import { showLoading, hideLoading } from "../utils/loading.js";

export async function fetchMovies() {
  try {
    showLoading();
    const randomPage = Math.floor(Math.random() * 20) + 1;
    const res = await fetch(
      `${API_URL}movie/popular?api_key=${API_KEY}&language=pt-BR&page=${randomPage}`
    );
    const data = await res.json();
    hideLoading();
    return data.results;
  } catch (error) {
    hideLoading();
    console.log(error);
  }
}
