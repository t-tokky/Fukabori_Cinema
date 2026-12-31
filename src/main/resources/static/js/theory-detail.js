// @ts-check

import { decrementFavorite, getCommentList, getTheoryDetail, incrementFavorite, postComment } from "./common/api.js";
import { clearErrorMessage, showErrorMessage, updateErrorMessage } from "./common/error.js";
import { formatDateTime } from "./common/utility.js";

/** @typedef {import("./common/types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./common/types.js").CommentResponse} CommentResponse */
/** @typedef {import("./common/types.js").CommentPostResponse} CommentPostResponse */
/** @typedef {import("./common/types.js").CommentResponseList} CommentResponseList */
/** @typedef {import("./common/types.js").CommentRequest} CommentRequest */

// #region 1. 状態・定数
const FAVORITED_PREFIX = "favorited_theoryId_";

const state = {
  theoryId: "",
  isFavorited: false,
  favoriteKey: "",
};

const usernameElm = /** @type {HTMLInputElement} */ (document.getElementById("comment-username-input"));
const contentElm = /** @type {HTMLTextAreaElement} */ (document.getElementById("comment-content-input"));
const favoriteBtnElm = /** @type {HTMLButtonElement} */ (document.getElementById("detail-favorite-button"));
const commentFormBtnElm = /** @type {HTMLButtonElement} */ (document.getElementById("comment-form-button"));

const usernameErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("comment-username-error"));
const contentErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("comment-content-error"));
const detailContainerElm = /** @type {HTMLDivElement} */ (document.getElementById("detail-container"));
const theoryErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("theory-detail-error"));
const favoriteErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("favorite-error"));
const commentListErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("comment-list-error"));
const commentFormErrorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("comment-form-error"));
// #endregion

// #region 2. init
async function init() {
  const params = new URLSearchParams(window.location.search);
  const theoryId = params.get("theoryId");

  if (!theoryId) {
    showErrorMessage(theoryErrorElm, "考察が指定されていません。");
    return;
  }

  state.theoryId = theoryId;
  state.favoriteKey = FAVORITED_PREFIX + state.theoryId;
  state.isFavorited = localStorage.getItem(state.favoriteKey) !== null;

  const isDetailLoaded = await loadTheoryDetail();
  if (!isDetailLoaded) return;

  setupCommentForm();
  setupFavoButton();

  await loadCommentList();
}
// #endregion

// #region 3. 考察詳細枠 (theory-detail)
/**
 * @returns {Promise<boolean>}
 */
async function loadTheoryDetail() {
  try {
    const detail = await getTheoryDetail(state.theoryId);
    renderDetail(detail);
    updatePageTitle(detail);
    detailContainerElm.hidden = false;
    return true;
  } catch (error) {
    console.error(error);
    showErrorMessage(theoryErrorElm, "考察の読み込みに失敗しました。時間をおいて再度お試しください。");
    return false;
  }
}

/**
 * 考察詳細の表示
 * @param {TheoryResponse} detail
 */
function renderDetail(detail) {
  const movieTitleElm = /** @type {HTMLAnchorElement} */ (document.getElementById("detail-movie-title"));
  movieTitleElm.textContent = detail.movieTitle;
  movieTitleElm.href = `/theory-list.html?movieId=${detail.movieId}`;

  const spoilerBadgeElm = /** @type {HTMLSpanElement} */ (document.getElementById("detail-spoiler-badge"));
  spoilerBadgeElm.textContent = detail.isSpoiler ? "ネタバレあり" : "ネタバレなし";
  spoilerBadgeElm.classList.add(detail.isSpoiler ? "is-spoiler" : "no-spoiler");

  const createdAtElm = /** @type {HTMLTimeElement} */ (document.getElementById("detail-created-at"));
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

  const commentCountElm = /** @type {HTMLSpanElement} */ (document.getElementById("detail-comment-count"));
  commentCountElm.textContent = String(detail.commentCount);
}
// #endregion

// #region 4. コメント一覧枠 (comment-section)
async function loadCommentList() {
  clearErrorMessage(commentListErrorElm);
  try {
    const commentListResponse = await getCommentList(state.theoryId);
    renderCommentList(commentListResponse.commentList);
  } catch (error) {
    console.error(error);
    showErrorMessage(commentListErrorElm, "コメントの読み込みに失敗しました。時間をおいて再度お試しください。");
  }
}

/**
 * コメント一件分のitemを作成
 * @param {CommentResponse} comment
 * @returns {DocumentFragment}
 */
function createCommentItem(comment) {
  const template = /** @type {HTMLTemplateElement} */ (document.getElementById("comment-item-template"));
  const clone = /** @type {DocumentFragment} */ (template.content.cloneNode(true));

  const usernameElm = /** @type {HTMLSpanElement} */ (clone.querySelector(".comment-username"));
  usernameElm.textContent = comment.username;

  const createdAtElm = /** @type {HTMLTimeElement} */ (clone.querySelector(".comment-created-at"));
  createdAtElm.dateTime = comment.createdAt;
  createdAtElm.textContent = formatDateTime(comment.createdAt);

  const contentElm = /** @type {HTMLParagraphElement} */ (clone.querySelector(".comment-content"));
  contentElm.textContent = comment.content;

  return clone;
}

/**
 * itemを組み合わせたリストを作成
 * @param {CommentResponse[]} commentList
 */
function renderCommentList(commentList) {
  const commentListElm = /** @type {HTMLElement} */ (document.getElementById("comment-list"));
  const fragment = document.createDocumentFragment();

  commentList.forEach((comment) => {
    const item = createCommentItem(comment);
    fragment.appendChild(item);
  });

  commentListElm.replaceChildren(fragment);
}
// #endregion

// #region 5. コメント投稿機能枠 (comment-post)
function setupCommentForm() {
  const formElm = /** @type {HTMLFormElement} */ (document.getElementById("comment-form"));
  formElm.addEventListener("submit", handleCommentSubmit);
}

/**
 * @param {SubmitEvent} event
 */
async function handleCommentSubmit(event) {
  event.preventDefault();
  clearErrorMessage(commentFormErrorElm);
  // フォームリセットのためにオブジェクトを保持しておく(awaitの前に取得しておかないとエラーになる)
  const formElm = /** @type {HTMLFormElement} */ (event.currentTarget);

  const inputComment = /** @type {CommentRequest} */ ({
    theoryId: Number(state.theoryId),
    username: usernameElm.value.trim() || "",
    content: contentElm.value.trim(),
  });

  const validatedResult = validateComment(inputComment);
  updateErrorMessage(usernameErrorElm, validatedResult.usernameMessage);
  updateErrorMessage(contentErrorElm, validatedResult.contentMessage);

  if (validatedResult.hasError) return;

  commentFormBtnElm.disabled = true;

  try {
    const postedComment = await postComment(inputComment.theoryId, inputComment);
    appendComment(postedComment);

    formElm.reset();
  } catch (error) {
    console.error(error);
    showErrorMessage(commentFormErrorElm, "コメントの投稿に失敗しました。時間をおいて再度お試しください。");
  } finally {
    commentFormBtnElm.disabled = false;
  }
}

/**
 * @param {CommentRequest} input
 */
function validateComment(input) {
  const result = {
    usernameMessage: "",
    contentMessage: "",
    hasError: false,
  };

  if (input.username.length > 20) {
    // TODO: 通知内容は後で編集
    result.usernameMessage = "投稿者名が長すぎます。20文字以下にしてください。";
    result.hasError = true;
  }

  if (input.content.length === 0) {
    result.contentMessage = "コメントが入力されていません。";
    result.hasError = true;
  } else if (input.content.length > 140) {
    result.contentMessage = "コメントが長すぎます。140文字以下にしてください。";
    result.hasError = true;
  }

  return result;
}

/**
 * @param {CommentPostResponse} postedComment
 */
function appendComment(postedComment) {
  const newComment = createCommentItem(postedComment.commentResponse);
  const commentListElm = /** @type {HTMLElement} */ (document.getElementById("comment-list"));
  commentListElm.appendChild(newComment);

  const commentCountElm = /** @type {HTMLSpanElement} */ (document.getElementById("detail-comment-count"));
  commentCountElm.textContent = String(postedComment.commentCount);
}
// #endregion

// #region 6. いいねぇ機能
function setupFavoButton() {
  favoriteBtnElm.addEventListener("click", handleFavoClick);
}

async function handleFavoClick() {
  let favoriteCount;
  clearErrorMessage(favoriteErrorElm);
  favoriteBtnElm.disabled = true;

  try {
    if (state.isFavorited) {
      favoriteCount = await decrementFavorite(Number(state.theoryId));
      localStorage.removeItem(state.favoriteKey);
    } else {
      favoriteCount = await incrementFavorite(Number(state.theoryId));
      localStorage.setItem(state.favoriteKey, "true");
    }
    state.isFavorited = !state.isFavorited;

    renderFavorite(favoriteCount);
  } catch (error) {
    console.error(error);
    showErrorMessage(favoriteErrorElm, "いいねぇに失敗しました。時間をおいて再度お試しください。");
  } finally {
    favoriteBtnElm.disabled = false;
  }
}

/**
 * @param {number} favoriteCount
 */
function renderFavorite(favoriteCount) {
  const favoriteCountElm = /** @type {HTMLSpanElement} */ (document.getElementById("detail-favorite-count"));
  favoriteCountElm.textContent = String(favoriteCount);
  favoriteCountElm.classList.toggle("is-favorited", state.isFavorited);
}

// #endregion

// #region 7. ページタイトル
/**
 * @param {TheoryResponse} theory
 */
function updatePageTitle(theory) {
  const pageTitle = theory.title;
  document.title = `${pageTitle} - Fukabori Cinema`;
}

document.addEventListener("DOMContentLoaded", init);
