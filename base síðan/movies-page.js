var movies = [];
for (var i = 0; i < allMovies.length; i++) {
  if (allMovies[i].title) {
    movies.push(allMovies[i]);
  }
}

var grid = document.getElementById("grid");
var count = document.getElementById("count");
var searchBox = document.getElementById("search");

var results = movies;
var shown = 0;

var ratings = {};
var saved = localStorage.getItem("ratings");
if (saved) {
  ratings = JSON.parse(saved);
}

function updateCount() {
  count.textContent = results.length.toLocaleString("is-IS") + " kvikmyndir";
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function makeStars(id) {
  var mine = ratings[id] || 0;

  var html = '<div class="stars" id="stars-' + id + '">';
  for (var n = 1; n <= 5; n++) {
    var cls = "";
    if (n <= mine) {
      cls = ' class="on"';
    }
    html += "<button" + cls + ' onclick="rate(' + id + ", " + n + ')">★</button>';
  }
  html += "</div>";

  return html;
}

function rate(id, stars) {
  if (ratings[id] == stars) {
    delete ratings[id];
  } else {
    ratings[id] = stars;
  }

  localStorage.setItem("ratings", JSON.stringify(ratings));

  var mine = ratings[id] || 0;
  var buttons = document.getElementById("stars-" + id).children;
  for (var i = 0; i < buttons.length; i++) {
    if (i < mine) {
      buttons[i].className = "on";
    } else {
      buttons[i].className = "";
    }
  }
}

function card(movie) {
  var year = "";
  if (movie.release_date) {
    year = String(movie.release_date).slice(0, 4);
  }

  var poster = "";
  if (movie.poster_path) {
    poster = '<img loading="lazy" src="https://image.tmdb.org/t/p/w185' + movie.poster_path + '" alt="">';
  } else {
    poster = '<div class="no-poster">' + esc(movie.title) + "</div>";
  }

  var rating = Number(movie.vote_average);
  var ratingHtml = "";
  if (rating) {
    ratingHtml = ' · <span class="rating">★ ' + rating.toFixed(1) + "</span>";
  }

  return (
    '<div class="movie">' + poster +
    '<div class="info">' +
    '<div class="name">' + esc(movie.title) + "</div>" +
    '<div class="meta">' + year + ratingHtml + "</div>" +
    makeStars(movie.id) +
    "</div></div>"
  );
}

function loadMore() {
  var end = shown + 60;
  if (end > results.length) {
    end = results.length;
  }

  var html = "";
  for (var i = shown; i < end; i++) {
    html += card(results[i]);
  }

  grid.insertAdjacentHTML("beforeend", html);
  shown = end;
}

function fill() {
  var distance = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
  while (shown < results.length && distance < 800) {
    loadMore();
    distance = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
  }
}

function search() {
  var words = searchBox.value.trim().toLowerCase();

  results = [];
  for (var i = 0; i < movies.length; i++) {
    if (movies[i].title.toLowerCase().indexOf(words) != -1) {
      results.push(movies[i]);
    }
  }

  grid.innerHTML = "";
  shown = 0;
  updateCount();
  fill();
}

searchBox.addEventListener("input", search);
window.addEventListener("scroll", fill);

updateCount();
fill();