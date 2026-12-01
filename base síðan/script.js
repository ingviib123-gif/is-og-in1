const movies = allMovies.filter(m => m.title);
const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString("is-IS");
const year = m => (m.release_date || "").slice(0, 4);
const label = m => m.title + (year(m) && ` (${year(m)})`);
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const IMG = "https://image.tmdb.org/t/p/";

// Sidebar on every page
const here = location.pathname.split("/").pop() || "index";
document.body.insertAdjacentHTML("afterbegin", `<nav><div class="brand">Movie Roulette</div>${
  [["index", "Home"], ["roulette", "Roulette"]].map(([p, n]) =>
    `<a href="${p}.html"${here.startsWith(p) ? ' class="active"' : ""}>${n}</a>`).join("")}</nav>`);

// Home: count + poster grid that loads more on scroll
if ($("count")) $("count").textContent = fmt(movies.length);

if ($("grid")) {
  let shown = 0;
  const card = m => `<div class="movie">${m.poster_path
    ? `<img loading="lazy" src="${IMG}w185${m.poster_path}" alt="">`
    : `<div class="no-poster">${esc(m.title)}</div>`}
    <div class="info"><div class="name">${esc(m.title)}</div>
    <div class="meta">${year(m)}${+m.vote_average ? ` · <span class="rating">★ ${(+m.vote_average).toFixed(1)}</span>` : ""}</div></div></div>`;
  const fill = () => {
    while (shown < movies.length && document.documentElement.scrollHeight - scrollY - innerHeight < 800)
      $("grid").insertAdjacentHTML("beforeend", movies.slice(shown, shown += 60).map(card).join(""));
  };
  addEventListener("scroll", fill);
  fill();
}

// Roulette page
if ($("surprise")) {
  const pick = () => {
    const m = movies[Math.floor(Math.random() * movies.length)];
    $("title").textContent = label(m);
    const p = $("poster");
    if (p) { p.src = m.poster_path ? IMG + "w342" + m.poster_path : ""; p.hidden = !m.poster_path; }
    $("result").hidden = false;
  };
  $("surprise").onclick = $("respin").onclick = pick;
  $("showlist").onclick = function () {
    const l = $("list");
    l.innerHTML ||= movies.slice(0, 200).map(m => `<li>${esc(label(m))}</li>`).join("");
    l.hidden = !l.hidden;
    this.textContent = l.hidden ? "Show list" : "Hide list";
  };
}
