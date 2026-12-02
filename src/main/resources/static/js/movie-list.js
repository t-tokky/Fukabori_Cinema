// @ts-check

/** @typedef {import("./types.js").MovieResponse} MovieResponse */
/** @typedef {import("./types.js").MovieResponseList} MovieResponseList */

const movieListElm = document.getElementById("movie-list");
// ここで型指定 + nullチェックを入れないとtemplate.contentがはじかれる(ts-checkの影響)
const template = /** @type {HTMLTemplateElement | null} */ (document.getElementById("movie-item-template"));

// 引数と戻り値の型を指定する
/**
 * 映画一つのカードを作成
 * @param {MovieResponse} movie
 * @returns {DocumentFragment}
 */
function createMovieItem(movie) {
  // nullチェックを入れておかないと後ろでプロパティにアクセスするときにはじかれる(ts-check)
  if (!template) {
    throw new Error();
  }

  // 型を明示的に指定しないとcontentプロパティなどにアクセスできない(何が使いたいのか把握しておく必要)
  const clone = /** @type {DocumentFragment} */ (template.content.cloneNode(true));
  const linkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".movie-link")); // CSSセレクタ(CSS指定子？)

  if (linkElm) {
    linkElm.textContent = movie.title;
    linkElm.href = `/theory-list.html?movieId=${movie.id}`;
  }

  return clone;
}
