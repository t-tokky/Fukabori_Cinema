// @ts-check

import { getMovieList } from "./api.js";
import { renderMovieList } from "./render-movie.js";

/** @typedef {import("./types.js").MovieResponse} MovieResponse */
/** @typedef {import("./types.js").MovieResponseList} MovieResponseList */

const template = /** @type {HTMLTemplateElement} */ (document.getElementById("movie-item-template"));
const movieListElm = /** @type {HTMLUListElement} */ (document.getElementById("movie-list"));

async function init() {
  try {
    const response = await getMovieList();
    renderMovieList(response.movieList, movieListElm, template);
  } catch (error) {
    console.error("映画一覧取得に失敗", error)
  }
}

document.addEventListener("DOMContentLoaded", init);
