const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const animeList = document.getElementById("animeList");
const state = document.getElementById("state");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const query = input.value.trim();
  if (!query) return;

  animeList.innerHTML = "";
  state.textContent = "Loading...";

  try {
    const response = await fetch(
      `https://api.jikan.moe/v4/anime?q=${query}&limit=6`
    );

    if (!response.ok) {
      throw new Error("Error fetching data");
    }

    const result = await response.json();
    const animes = result.data;

    state.textContent = "";

    if (animes.length === 0) {
      state.textContent = "No anime found.";
      return;
    }

    animes.forEach((anime) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${anime.images.jpg.large_image_url}" />
        <h3>${anime.title}</h3>
        <p>${anime.synopsis ? anime.synopsis.substring(0, 100) : "No synopsis available"}...</p>
        <a href="detail.html?id=${anime.mal_id}">
          <button>See more</button>
        </a>
      `;

      animeList.appendChild(card);
    });

  } catch (error) {
    state.textContent = "Error loading data.";
  }
});
