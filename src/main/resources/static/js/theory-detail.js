// @ts-check

import { getTheoryDetail } from "./api.js";
import { formatDateTime } from "./utility.js";

/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./types.js").CommentResponseList} CommentResponseList */

// コメントリスト取得のための状態？
const state = {
  theoryId: "",
};

document.addEventListener("DOMContentLoaded", () => {
  init();
})

async function init() {
  try {
    const params = new URLSearchParams(window.location.search);
    const theoryId = params.get("theoryId");
    if (theoryId == null) {
      throw new Error("パラメータが無効です");
    }
    state.theoryId = theoryId;

    const detail = await getTheoryDetail(state.theoryId);
    renderDetail(detail);
  } catch (error) {
    console.log("initエラー", error);
  }
}

/**
 * @param {TheoryResponse} detail
 */
function renderDetail(detail) {
  const movieTitleElm = /** @type {HTMLAnchorElement} */ (document.getElementById("detail-movie-title"));
  movieTitleElm.textContent = detail.movieTitle;
  movieTitleElm.href = `/theory-list.html?movieId=${detail.movieId}`;

  const spoilerBadgeElm = /** @type {HTMLSpanElement} */ (document.getElementById("detail-spoiler-badge"));
  spoilerBadgeElm.textContent = detail.isSpoiler ? "ネタバレあり" : "ネタバレなし";
  spoilerBadgeElm.classList.add(detail.isSpoiler ? "is-spoiler" : "no-spoiler");

  const createdAtElm = /** @type {HTMLTimeElement} */  (document.getElementById("detail-created-at"));
  createdAtElm.dateTime = detail.createdAt;
  createdAtElm.textContent = formatDateTime(detail.createdAt);

  const theoryTitleElm = /** @type {HTMLHeadingElement} */ (document.getElementById("detail-theory-title"));
  theoryTitleElm.textContent = detail.title;

  const usernameElm = /** @type {HTMLSpanElement} */ (document.getElementById("detail-username"));
  usernameElm.textContent = detail.username;

  const contentElm = /** @type {HTMLParagraphElement} */ (document.getElementById("detail-content"));
  contentElm.textContent = detail.content;

  const favoriteCountElm = /** @type {HTMLSpanElement} */ (document.getElementById("detail-favorite-count"));
  favoriteCountElm.textContent = String(detail.favoriteCount);

  const commentCountElm = /** @type {HTMLSpanElement} */  (document.getElementById("detail-comment-count"));
  commentCountElm.textContent = String(detail.commentCount);

}
