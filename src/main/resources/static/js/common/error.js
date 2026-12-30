// @ts-check

/**
 * エラーメッセージを表示する
 * @param {HTMLElement} errorElm
 * @param {string} message
 */
export function showErrorMessage(errorElm, message) {
  errorElm.textContent = message;
  errorElm.hidden = false;
}

/**
 * エラーメッセージを非表示にする
 * @param {HTMLElement} errorElm
 */
export function clearErrorMessage(errorElm) {
  errorElm.textContent = "";
  errorElm.hidden = true;
}
