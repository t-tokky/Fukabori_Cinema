// @ts-check

import { getMovieList } from "./common/api.js";
import { showErrorMessage } from "./common/error.js";
import { renderMovieList } from "./common/render-movie.js";

const template = /** @type {HTMLTemplateElement} */ (document.getElementById("movie-item-template"));
const movieListElm = /** @type {HTMLUListElement} */ (document.getElementById("movie-list"));
const errorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("movie-list-error"));

async function init() {
  try {
    const response = await getMovieList();
    renderMovieList(response.movieList, movieListElm, template);
  } catch (error) {
    console.error(error);
    showErrorMessage(errorElm, "映画一覧取得に失敗しました。再度ページを読み込んでください。");
  }
}

document.addEventListener("DOMContentLoaded", init);
