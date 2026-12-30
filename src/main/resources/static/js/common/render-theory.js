// js/common/render-theory.js
import { formatDateTime } from "./utility.js";

/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */

/**
 * 考察一つのアイテムを作成
 * @param {TheoryResponse} theory
 * @param {HTMLTemplateElement} templateElm
 * @returns {DocumentFragment}
 */
function createTheoryItem(theory, templateElm) {
  const clone = /** @type {DocumentFragment} */ (templateElm.content.cloneNode(true));

  const movieLinkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".movie-link"));
  movieLinkElm.textContent = theory.movieTitle;
  movieLinkElm.href = `/theory-list.html?movieId=${theory.movieId}`;

  const spoilerBadgeElm = /** @type {HTMLSpanElement} */ (clone.querySelector(".spoiler-badge"));
  spoilerBadgeElm.textContent = theory.isSpoiler ? "ネタバレあり" : "ネタバレなし";
  spoilerBadgeElm.classList.add(theory.isSpoiler ? "is-spoiler" : "no-spoiler");

  const createdAtElm = /** @type {HTMLTimeElement} */ (clone.querySelector(".created-at"));
  createdAtElm.dateTime = theory.createdAt;
  createdAtElm.textContent = formatDateTime(theory.createdAt);

  const theoryLinkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".theory-link"));
  theoryLinkElm.textContent = theory.title;
  theoryLinkElm.href = `/theory-detail.html?theoryId=${theory.id}`;

  const theoryExcerptElm = /** @type {HTMLParagraphElement} */ (clone.querySelector(".theory-excerpt"));
  theoryExcerptElm.textContent = theory.content;

  const usernameElm = /** @type {HTMLSpanElement} */ (clone.querySelector(".username"));
  usernameElm.textContent = theory.username;

  const favoriteCountElm = /** @type {HTMLSpanElement} */ (clone.querySelector(".favorite-count"));
  favoriteCountElm.textContent = `${theory.favoriteCount}`;

  const commentCountElm = /** @type {HTMLSpanElement} */ (clone.querySelector(".comment-count"));
  commentCountElm.textContent = `${theory.commentCount}`;

  return clone;
}

/**
 * 考察アイテムを並べていく
 * @param {TheoryResponse[]} theoryList
 * @param {HTMLElement} listElm
 * @param {HTMLTemplateElement} templateElm
 * @returns {void}
 */
export function renderTheoryList(theoryList, listElm, templateElm) {
  const fragment = document.createDocumentFragment();

  theoryList.forEach((theory) => {
    const item = createTheoryItem(theory, templateElm);
    fragment.appendChild(item);
  });

  listElm.replaceChildren(fragment);
}
