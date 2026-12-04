// @ts-check

/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./types.js").TheoryResponseList} TheoryResponseList */

const movieTitleElm = document.getElementById("movieTitle-theory");
const theoryListElm = /** @type {HTMLElement} */ (document.getElementById("theory-list"));
const template = /** @type {HTMLTemplateElement} */ (document.getElementById("theory-item-template"));

/**
 * 映画一つのアイテムを作成
 * @param {TheoryResponse} theory
 * @returns {DocumentFragment}
 */
function createTheoryItem(theory) {
  const clone = /** @type {DocumentFragment} */ (template.content.cloneNode(true));
  const linkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".movie-link"));

  return clone;
}
