const searchInput = document.querySelector(".search-input");
const searchButton = document.querySelector(".search-btn");
const resultsSection = document.querySelector(".results-section");

const API_KEY = "522464ff";

searchButton.addEventListener("click", () => {
  const movieName = searchInput.value.trim();

  if (movieName === "") {
    alert("Please enter a movie name");
    return;
  }

  fetchMovies(movieName);
});

async function fetchMovies(movieName) {
  resultsSection.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`
    );

    const data = await response.json();

    if (data.Response === "False") {
      resultsSection.innerHTML = "<p>No movies found</p>";
      return;
    }

    displayMovies(data.Search);
  } catch (error) {
    resultsSection.innerHTML = "<p>Something went wrong</p>";
    console.error(error);
  }
}

function displayMovies(movies) {
  resultsSection.innerHTML = "";

  movies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
      <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    `;

    resultsSection.appendChild(movieCard);
  });
}
