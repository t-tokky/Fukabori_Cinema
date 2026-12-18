// @ts-check

/**
 * header, footerを入れ込む処理
 * @param {string} targetId
 * @param {string} filePath
 * @returns
 */
async function loadPart(targetId, filePath) {
  const target = document.getElementById(targetId);
  if (!target) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error();
    }

    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

loadPart("site-header", "/components/header.html");
loadPart("site-footer", "/components/footer.html");
