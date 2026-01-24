const searchInput = document.querySelector(".search-input");
const searchButton = document.querySelector(".search-btn");
const resultsSection = document.querySelector(".results-section");

const API_KEY = "522464ff";

// Click on button
searchButton.addEventListener("click", () => {
  const movieName = searchInput.value.trim();

  if (movieName === "") {
    alert("Please enter a movie name");
    return;
  }

  fetchMovies(movieName);
});

// Press Enter key
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchButton.click();
  }
});

async function fetchMovies(movieName) {
  // UI loading state
  searchButton.disabled = true;
  searchButton.innerText = "Searching...";
  resultsSection.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`
    );

    const data = await response.json();

    if (data.Response === "False") {
      resultsSection.innerHTML = "<p>No movies found</p>";
      searchButton.disabled = false;
      searchButton.innerText = "Search";
      return;
    }

    displayMovies(data.Search);
  } catch (error) {
    resultsSection.innerHTML = "<p>Something went wrong</p>";
    console.error(error);
    searchButton.disabled = false;
    searchButton.innerText = "Search";
  }
}

function displayMovies(movies) {
  resultsSection.innerHTML = "";

  movies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
      <img src="${
        movie.Poster !== "N/A"
          ? movie.Poster
          : "https://via.placeholder.com/300x450?text=No+Image"
      }" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    `;

    resultsSection.appendChild(movieCard);
  });

  // Reset button after rendering
  searchButton.disabled = false;
  searchButton.innerText = "Search";
}
