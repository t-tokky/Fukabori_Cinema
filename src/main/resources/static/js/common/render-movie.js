// @ts-check

/** @typedef {import("./types.js").MovieResponse} MovieResponse */
/** @typedef {import("./types.js").MovieResponseList} MovieResponseList */

/**
 * 映画一つのアイテムを作成
 * @param {MovieResponse} movie
 * @param {HTMLTemplateElement} templateElm
 * @returns {DocumentFragment}
 */
function createMovieItem(movie, templateElm) {
  // 型を明示的に指定しないとcontentプロパティなどにアクセスできない(何が使いたいのか把握しておく必要)
  const clone = /** @type {DocumentFragment} */ (templateElm.content.cloneNode(true));
  const linkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".theory-list-link"));

  linkElm.textContent = movie.title;
  linkElm.href = `/theory-list.html?movieId=${movie.id}`;

  return clone;
}

/**
 * 映画アイテムを並べていく
 * @param {MovieResponse[]} movieList
 * @param {HTMLUListElement} movieListElm
 * @param {HTMLTemplateElement} templateElm
 * @returns {void}
 */
export function renderMovieList(movieList, movieListElm, templateElm) {
  // movieListElmに直接appendしていくと何度も表示側で更新が入るので、fragmentというjs側のみで使うオブジェクトにhtmlを追加していく
  const fragment = document.createDocumentFragment();

  movieList.forEach((movie) => {
    const item = createMovieItem(movie, templateElm);
    fragment.appendChild(item);
  });

  // Elmの中のhtml構造を全てfraqmentに書き換える(初期化 + 更新)
  movieListElm.replaceChildren(fragment);
}
