var movies = allMovies.filter(function (m) {
  return m.title;
});

var IMG_URL = "https://image.tmdb.org/t/p/";

function getYear(movie) {
  if (!movie.release_date) {
    return "";
  }
  return String(movie.release_date).slice(0, 4);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

var currentPage = location.pathname.split("/").pop() || "index";
var links = [
  { page: "index", name: "Home" },
  { page: "movies", name: "Movies" }
];

var nav = '<nav><div class="brand">Movie Roulette</div>';
for (var i = 0; i < links.length; i++) {
  var cls = "";
  if (currentPage.indexOf(links[i].page) === 0) {
    cls = ' class="active"';
  }
  nav += '<a href="' + links[i].page + '.html"' + cls + ">" + links[i].name + "</a>";
}
nav += "</nav>";
document.body.insertAdjacentHTML("afterbegin", nav);

var totalEl = document.getElementById("total");
if (totalEl) {
  totalEl.textContent = movies.length.toLocaleString("is-IS");
}

var grid = document.getElementById("grid");
if (grid) {
  var shown = 0;

  function makeCard(movie) {
    var poster;
    if (movie.poster_path) {
      poster = '<img loading="lazy" src="' + IMG_URL + "w185" + movie.poster_path + '" alt="">';
    } else {
      poster = '<div class="no-poster">' + escapeHtml(movie.title) + "</div>";
    }

    var rating = Number(movie.vote_average);
    var ratingHtml = "";
    if (rating) {
      ratingHtml = ' · <span class="rating">★ ' + rating.toFixed(1) + "</span>";
    }

    return (
      '<div class="movie">' + poster +
      '<div class="info">' +
      '<div class="name">' + escapeHtml(movie.title) + "</div>" +
      '<div class="meta">' + getYear(movie) + ratingHtml + "</div>" +
      "</div></div>"
    );
  }

  function loadMore() {
    var end = shown + 60;
    if (end > movies.length) {
      end = movies.length;
    }

    var html = "";
    for (var j = shown; j < end; j++) {
      html += makeCard(movies[j]);
    }

    grid.insertAdjacentHTML("beforeend", html);
    shown = end;
  }

  function fillPage() {
    var distance = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
    while (shown < movies.length && distance < 800) {
      loadMore();
      distance = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
    }
  }

  window.addEventListener("scroll", fillPage);
  fillPage();
}