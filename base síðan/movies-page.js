/þurfti smá hjálp gerfigreindar hér/
const movies = allMovies.filter(m => m.title);
const grid = document.getElementById("grid");
const count = document.getElementById("count");
const searchBox = document.getElementById("search");
const BATCH = 60;
let results = movies;
let shown = 0;

function updateCount() {
    count.textContent = results.length.toLocaleString("is-IS") + " kvikmyndir";
}

function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function card(m) {
    const year = m.release_date ? String(m.release_date).slice(0, 4) : "";
    const rating = Number(m.vote_average);
    const poster = m.poster_path
        ? '<img loading="lazy" src="https://image.tmdb.org/t/p/w185' + esc(m.poster_path) + '" alt="">'
        : '<div class="no-poster">' + esc(m.title) + '</div>';
    return '<div class="movie">' + poster +
        '<div class="info">' +
        '<div class="name">' + esc(m.title) + '</div>' +
        '<div class="meta">' + year +
        (rating ? ' · <span class="rating">★ ' + rating.toFixed(1) + '</span>' : '') +
        '</div></div></div>';
}

function loadMore() {
    const end = Math.min(shown + BATCH, results.length);
    let html = "";
    for (let i = shown; i < end; i++) html += card(results[i]);
    grid.insertAdjacentHTML("beforeend", html);
    shown = end;
}

function fill() {
    while (shown < results.length &&
           document.documentElement.scrollHeight - window.scrollY - window.innerHeight < 800) {
        loadMore();
    }
}

function search() {
    const query = searchBox.value.trim().toLowerCase();
    results = movies.filter(m => m.title.toLowerCase().includes(query));
    grid.innerHTML = "";
    shown = 0;
    updateCount();
    fill();
}

searchBox.addEventListener("input", search);
window.addEventListener("scroll", fill);
updateCount();
fill();