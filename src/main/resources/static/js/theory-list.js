// @ts-check

import { getTheoryList } from "./api.js";
import { formatDateTime } from "./utility.js";

/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./types.js").TheoryResponseList} TheoryResponseList */

// #region 1. 状態・定数
// 開発時の確認のため2とした(本番では10を想定)
const ITEMS_PER_PAGE = 2;
const state = {
  /** @type {TheoryResponse[]} */
  allTheorylist: [],
  spoilerFilter: "none",
  sortBy: "newest",
  currentPage: 1,
};
// #endregion

// #region 2. init / updateView
async function init() {
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get("movieId");

  try {
    const response = await getTheoryList(movieId);
    updatePageTitle(response.movieTitle);

    state.allTheorylist = response.theoryList;
    updateView();
  } catch (error) {
    console.error("考察一覧取得に失敗", error);
  }
}

function updateView() {
  const filtered = filterTheoryList(state.allTheorylist, state.spoilerFilter);
  const sorted = sortTheoryList(filtered, state.sortBy);
  const pageItems = sliceTheoryListByPage(sorted, state.currentPage);

  renderTheoryList(pageItems);
  renderPagination(sorted.length, state.currentPage);
}
// #endregion

// #region 3. データ加工
/**
 * ネタバレの有無で表示する要素を絞る
 * @param {TheoryResponse[]} theoryList
 * @param {string} showSpoiler
 * @returns {TheoryResponse[]}
 */
function filterTheoryList(theoryList, showSpoiler) {
  switch (showSpoiler) {
    case "none":
      return theoryList.filter((theory) => !theory.isSpoiler);

    case "only":
      return theoryList.filter((theory) => theory.isSpoiler);

    default:
      return theoryList;
  }
}

/**
 * 考察一覧のソート方法を指定する
 * @param {TheoryResponse[]} theoryList
 * @param {string} sortBy
 * @returns {TheoryResponse[]}
 */
function sortTheoryList(theoryList, sortBy) {
  // 元のallTheoryListは変更しない
  const copied = [...theoryList];

  switch (sortBy) {
    case "newest":
      return copied.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    case "oldest":
      return copied.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

    case "favorite":
      return copied.sort((a, b) => b.favoriteCount - a.favoriteCount);

    case "comment":
      return copied.sort((a, b) => b.commentCount - a.commentCount);

    default:
      return copied;
  }
}

/**
 * 配列から表示件数の文だけ切り出す
 * @param {TheoryResponse[]} theoryList
 * @param {number} currentPage
 * @returns {TheoryResponse[]}
 */
function sliceTheoryListByPage(theoryList, currentPage) {
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  return theoryList.slice(startIndex, endIndex);
}
// #endregion

// #region 4. 画面描画
/**
 * 考察一つのアイテムを作成
 * @param {TheoryResponse} theory
 * @returns {DocumentFragment}
 */
function createTheoryItem(theory) {
  const template = /** @type {HTMLTemplateElement} */ (document.getElementById("theory-item-template"));
  const clone = /** @type {DocumentFragment} */ (template.content.cloneNode(true));

  const movieLinkElm = /** @type {HTMLAnchorElement} */ (clone.querySelector(".movie-link"));
  movieLinkElm.textContent = theory.movieTitle;
  movieLinkElm.href = `/theory-list.html?movieId=${theory.movieId}`;

  const spoilerBadgeElm = /** @type {HTMLSpanElement} */ (clone.querySelector(".spoiler-badge"));
  spoilerBadgeElm.textContent = theory.isSpoiler ? "ネタバレあり" : "ネタバレ無し";
  spoilerBadgeElm.classList.add(`${theory.isSpoiler ? "is-spoiler" : "no-spoiler"}`);

  const createdAtElm = /** @type {HTMLTimeElement} */ (clone.querySelector(".created-at"));
  createdAtElm.dateTime = theory.createdAt; // ユーザーには表示されない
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
 * @returns {void}
 */
function renderTheoryList(theoryList) {
  const theoryListElm = /** @type {HTMLElement} */ (document.getElementById("theory-list"));
  const fragment = document.createDocumentFragment();

  theoryList.forEach((theory) => {
    const item = createTheoryItem(theory);
    fragment.appendChild(item);
  });

  theoryListElm.replaceChildren(fragment);
}

/**
 * タブとページ内のタイトルを更新する
 * @param {string | null} movieTitle
 * @returns {void}
 */
function updatePageTitle(movieTitle) {
  const title = movieTitle != null ? movieTitle : "最新";
  const pageTitle = `${title}の考察一覧`;

  document.title = `${pageTitle} - Fukabori Cinema`;

  const movieTitleElm = /** @type {HTMLHeadingElement} */ (document.getElementById("page-title"));
  movieTitleElm.textContent = pageTitle;
}

/**
 * .paginationにページボタンを描画する
 * @param {number} totalCount
 * @param {number} currentPage
 * @returns {void}
 */
function renderPagination(totalCount, currentPage) {
  const paginationContainers = document.querySelectorAll(".pagination");
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

  paginationContainers.forEach((container) => {
    container.textContent = "";

    if (totalPages <= 1) {
      return;
    }

    const prevButton = createPageButton("前へ", currentPage - 1, currentPage === 1);
    container.appendChild(prevButton);

    for (let page = 1; page <= totalPages; page++) {
      const isCurrent = page === currentPage;
      const pageButton = createPageButton(String(page), page, isCurrent, isCurrent);
      container.appendChild(pageButton);
    }

    const nextButton = createPageButton("次へ", currentPage + 1, currentPage === totalPages);
    container.appendChild(nextButton);
  });
}
// #endregion

/**
 * ページネーション用のボタン要素を作るための関数
 * @param {string} label ボタンに表示される文字列
 * @param {number} targetPage クリックされたページ
 * @param {boolean} isDisabled ボタンを触れないように切り替える
 * @param {boolean} isActive 現在選ばれていれば描画内容を変える(色を変える)
 * @returns {HTMLButtonElement}
 */
function createPageButton(label, targetPage, isDisabled = false, isActive = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.disabled = isDisabled;

  if (isActive) {
    button.classList.add("is-active");
  }

  button.addEventListener("click", () => {
    state.currentPage = targetPage;
    updateView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  return button;
}

// #region 5. イベント登録
// プルダウンの変更をキャッチするためにイベントリスナーを登録する
function setupEventListners() {
  const spoilerSelect = /** @type {HTMLSelectElement} */ (document.getElementById("spoiler-select"));
  const sortSelect = /** @type {HTMLSelectElement} */ (document.getElementById("sort-select"));

  state.spoilerFilter = spoilerSelect.value;
  state.sortBy = sortSelect.value;

  spoilerSelect.addEventListener("change", () => {
    state.spoilerFilter = spoilerSelect.value;
    state.currentPage = 1;
    updateView();
  });

  sortSelect.addEventListener("change", () => {
    state.sortBy = sortSelect.value;
    state.currentPage = 1;
    updateView();
  });
}
// #endregion

document.addEventListener("DOMContentLoaded", () => {
  setupEventListners();
  init();
});
