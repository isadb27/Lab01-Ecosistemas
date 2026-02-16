const state = document.getElementById("state");
const detailContainer = document.getElementById("animeDetail");

// Obtener ID desde la URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function fetchAnimeDetail() {
  if (!id) {
    state.textContent = "No anime selected.";
    return;
  }

  state.textContent = "Loading...";

  try {
    const response = await fetch(
      `https://api.jikan.moe/v4/anime/${id}/full`
    );

    if (!response.ok) {
      throw new Error("Error fetching detail");
    }

    const result = await response.json();
    const anime = result.data;

    if (!anime) {
      state.textContent = "Anime not found.";
      return;
    }

    state.textContent = "";

    detailContainer.innerHTML = `
      <h1>${anime.title}</h1>

      <img src="${anime.images.jpg.large_image_url}" />

      <h3>All Titles:</h3>
      <ul>
        ${anime.titles.map(t => `<li>${t.title}</li>`).join("")}
      </ul>

      <p><strong>Synopsis:</strong> ${anime.synopsis || "No synopsis available"}</p>

      <p><strong>Started:</strong> ${
        anime.aired.from ? anime.aired.from.split("T")[0] : "Unknown"
      }</p>

      <p><strong>Ended:</strong> ${
        anime.aired.to ? anime.aired.to.split("T")[0] : "Ongoing"
      }</p>
    `;

  } catch (error) {
    state.textContent = "Error loading anime detail.";
  }
}

fetchAnimeDetail();
