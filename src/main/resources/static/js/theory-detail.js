// @ts-check

import { getTheoryDetail } from "./api.js";

/** @typedef {import("./types.js").TheoryResponse} TheoryResponse */
/** @typedef {import("./types.js").CommentResponseList} CommentResponseList */

// コメントリスト取得のための状態？
const state = {
  theoryId: "",
};

async function init() {
  try {
    const params = new URLSearchParams(window.location.search);
    const theoryId = params.get("theoryId");
    if (theoryId == null) {
      throw new Error("パラメータが無効です");
    }
    state.theoryId = theoryId;

    const detail = await getTheoryDetail(state.theoryId);
  } catch (error) {
    console.log("initエラー", error);
  }
}

/**
 * @param {TheoryResponse} detail
 */
function renderDetail(detail) {
  const movieTitleElm = document.getElementById("detail-movie-title");
}
