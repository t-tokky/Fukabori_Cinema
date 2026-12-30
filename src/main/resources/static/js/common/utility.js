// @ts-check

/**
 * ISO形式の時刻文字列を任意のフォーマットに整形する
 * padStartで0埋めして2文字表示
 * returnの値を書き換えるだけで出力フォーマットを変えられる
 * @param {string} isoString
 * @returns {string}  
 */
export function formatDateTime(isoString) {
  const date = new Date(isoString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");  // monthは1月が0スタートなので+1
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}.${month}.${day} ${hours}:${minutes}`;
}