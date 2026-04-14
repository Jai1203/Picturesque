const API_KEY = "dd85adcf16df56383c95fb7562f63f42";
const IMG_ORIGINAL = "https://image.tmdb.org/t/p/original";
const IMG_SMALL = "https://image.tmdb.org/t/p/w200";

const searchInput = document.getElementById("searchInput");
const overlay = document.getElementById("searchOverlay");
const resultsGrid = document.getElementById("searchResults");

/* RECOMMENDATION */
async function getRecommendations() {
  const watched = JSON.parse(localStorage.getItem("picturesque_events"))?.watched || [];

  const res = await fetch("http://127.0.0.1:8001/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      liked_movie_ids: watched,
      user_id: "guest_user"
    })
  });

  const data = await res.json();
  console.log("Recommended:", data);
}

/* HERO */
fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`)
  .then(r => r.json())
  .then(d => {
    const m = d.results[0];
    document.getElementById("hero-section").style.backgroundImage =
      `url('${IMG_ORIGINAL + m.backdrop_path}')`;
    document.getElementById("hero-title").textContent = m.title;
    document.getElementById("hero-subtitle").textContent =
      "Latest Release • " + m.release_date.split("-")[0];
    document.getElementById("hero-overview").textContent = m.overview;
  });

/* POPULAR */
fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
  .then(r => r.json())
  .then(d => {
    const c = document.getElementById("popular-movies");
    d.results.slice(0,10).forEach(m => {
      if (!m.poster_path) return;
      const img = document.createElement("img");
      img.src = IMG_SMALL + m.poster_path;
      img.className = "movie-card";
      c.appendChild(img);
    });
  });

/* SEARCH */
let timer;
searchInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    const q = searchInput.value.trim();
    if (!q) return overlay.style.display = "none";

    overlay.style.display = "block";
    resultsGrid.innerHTML = "";

    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${q}`
    );
    const data = await res.json();

    data.results.forEach(m => {
      if (!m.poster_path) return;
      const div = document.createElement("div");
      div.className = "search-card";
      div.innerHTML = `<img src="${IMG_SMALL + m.poster_path}">`;
      resultsGrid.appendChild(div);
    });
  }, 400);
});

/* SHORTCUTS */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") overlay.style.display = "none";
  if (e.key === "/") {
    e.preventDefault();
    searchInput.focus();
  }
});