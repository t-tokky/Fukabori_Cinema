// @ts-check

import { getTheoryList } from "./api.js";
import { formatDateTime } from "./utility.js";

/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./types.js").TheoryResponseList} TheoryResponseList */

const movieTitleElm = document.getElementById("page-title");
const theoryListElm = /** @type {HTMLElement} */ (document.getElementById("theory-list"));
const template = /** @type {HTMLTemplateElement} */ (document.getElementById("theory-item-template"));

/**
 * 考察一つのアイテムを作成
 * @param {TheoryResponse} theory
 * @returns {DocumentFragment}
 */
function createTheoryItem(theory) {
  const clone = /** @type {DocumentFragment} */ (template.content.cloneNode(true));

  const movieLinkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".movie-link"));
  movieLinkElm.textContent = theory.movieTitle;
  movieLinkElm.href = `/theory-list.html?movieId=${theory.movieId}`;

  const createdAtElm = /** @type {HTMLTimeElement} */ (clone.querySelector(".created-at"));
  createdAtElm.dateTime = theory.createdAt; // ユーザーには表示されない
  createdAtElm.textContent = formatDateTime(theory.createdAt);

  const theoryLinkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".theory-link"));
  theoryLinkElm.textContent = theory.title;
  theoryLinkElm.href = `/theory.html?theoryId=${theory.id}`;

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
 * @returns {void}
 */
function renderTheoryList(theoryList) {
  const fragment = document.createDocumentFragment();

  theoryList.forEach((theory) => {
    const item = createTheoryItem(theory);
    fragment.appendChild(item);
  });

  theoryListElm.replaceChildren(fragment);
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get("movieId");

  try {
    const response = await getTheoryList(movieId);
    renderTheoryList(response.theoryList);
  } catch (error) {
    console.error("考察一覧取得に失敗", error);
  }
}

document.addEventListener("DOMContentLoaded", init);