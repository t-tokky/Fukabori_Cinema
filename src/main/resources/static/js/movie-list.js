// @ts-check

import { getMovieList } from "./api.js";

/** @typedef {import("./types.js").MovieResponse} MovieResponse */
/** @typedef {import("./types.js").MovieResponseList} MovieResponseList */

/**
 * 映画一つのアイテムを作成
 * @param {MovieResponse} movie
 * @returns {DocumentFragment}
 */
function createMovieItem(movie) {
  const template = /** @type {HTMLTemplateElement} */ (document.getElementById("movie-item-template"));
  // 型を明示的に指定しないとcontentプロパティなどにアクセスできない(何が使いたいのか把握しておく必要)
  const clone = /** @type {DocumentFragment} */ (template.content.cloneNode(true));
  const linkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".theory-list-link")); 

  linkElm.textContent = movie.title;
  linkElm.href = `/theory-list.html?movieId=${movie.id}`;

  return clone;
}

/**
 * 映画アイテムを並べていく
 * @param {MovieResponseList} movieList
 * @returns {void}
 */
function renderMovieList(movieList) { 
  const movieListElm = /** @type {HTMLElement} */ (document.getElementById("movie-list"));
  // movieListElmに直接appendしていくと何度も表示側で更新が入るので、fragmentというjs側のみで使うオブジェクトにhtmlを追加していく
  const fragment = document.createDocumentFragment();

  movieList.movieList.forEach((movie) => {
    const item = createMovieItem(movie);
    fragment.appendChild(item);
  });

  // Elmの中のhtml構造を全てfraqmentに書き換える(初期化 + 更新)
  movieListElm.replaceChildren(fragment);
}

async function init() {
  try {
    const response = await getMovieList();
    renderMovieList(response);
  } catch (error) {
    console.error("映画一覧取得に失敗", error)
  }
}

document.addEventListener("DOMContentLoaded", init);