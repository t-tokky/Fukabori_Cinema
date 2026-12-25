// @ts-check

function createLink() {
  const params = new URLSearchParams(window.location.search);
  const theoryId = params.get("theoryId");
  const movieId = params.get("movieId");

  const detailLinkElm = /** @type {HTMLAnchorElement} */ (document.getElementById("completion-detail-link"));
  const movieListLinkElm = /** @type {HTMLAnchorElement} */ (document.getElementById("completion-list-link"));

  if (theoryId) {
    detailLinkElm.href = `/theory-detail.html?theoryId=${encodeURIComponent(theoryId)}`;
    detailLinkElm.hidden = false;
  }
  
  if (movieId) {
    movieListLinkElm.href = `/movie-list.html?movieId=${encodeURIComponent(movieId)}`;
    movieListLinkElm.hidden = false;
  }
}

createLink();