// @ts-check

import { getTheoryList } from "./common/api.js";
import { showErrorMessage } from "./common/error.js";
import { renderTheoryList } from "./common/render-theory.js";

/** @typedef {import("./common/types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./common/types.js").TheoryResponseList} TheoryResponseList */

// #region 1. 状態・定数・DOM
// 開発時の確認のため2とした(本番では10を想定)
const ITEMS_PER_PAGE = 2;
const state = {
  /** @type {TheoryResponse[]} */
  allTheorylist: [],
  spoilerFilter: "none",
  sortBy: "newest",
  currentPage: 1,
};
const theoryListElm = /** @type {HTMLUListElement} */ (document.getElementById("theory-list"));
const template = /** @type {HTMLTemplateElement} */ (document.getElementById("theory-item-template"));
const emptyListElm = /** @type {HTMLParagraphElement} */ (document.getElementById("theory-list-error"));
const errorElm = /** @type {HTMLParagraphElement} */ (document.getElementById("theory-list-error"));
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
    showErrorMessage(errorElm, "考察一覧取得に失敗しました。再度ページを読み込んでください。");
  }
}

function updateView() {
  const filtered = filterTheoryList(state.allTheorylist, state.spoilerFilter);
  if (filtered.length === 0) {
    theoryListElm.innerHTML = "";
    emptyListElm.textContent = (state.allTheorylist.length === 0)
        ? "まだ考察が投稿されていません。"
        : "条件に一致する考察がありません。";

    emptyListElm.hidden = false;
    return;
  }

  const sorted = sortTheoryList(filtered, state.sortBy);
  const pageItems = sliceTheoryListByPage(sorted, state.currentPage);

  renderTheoryList(pageItems, theoryListElm, template);
  renderPagination(sorted.length, state.currentPage);

  emptyListElm.hidden = true;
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
