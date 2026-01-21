const searchInput = document.querySelector(".search-input");
const searchButton = document.querySelector(".search-btn");
const resultsSection = document.querySelector(".results-section");

searchButton.addEventListener("click",()=>{
    const searchTerm = searchInput.value;
    displayMovies(searchTerm);
});

function displayMovies(searchTerm) {
  resultsSection.innerHTML = "";

  if (searchTerm === "") {
    return;
  }

  for (let i = 1; i <= 6; i++) {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
      <h3>${searchTerm} ${i}</h3>
      <p>Sample movie description</p>
    `;

    resultsSection.appendChild(movieCard);
  }
}
