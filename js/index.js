// ===================== MOVIES RENDERER =====================
function renderMovies(filterGenre = "all", searchTerm = "") {
  const grid = document.getElementById("moviesGrid");
  if (!grid) return;

  let filtered = movies;
  if (filterGenre !== "all") filtered = filtered.filter(m => m.genre.includes(filterGenre));
  if (searchTerm.trim() !== "") filtered = filtered.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase()));

  grid.innerHTML = filtered.length === 0
    ? `<p class="text-gray-400 text-center w-full">No movies found.</p>`
    : filtered.map(renderCard).join("");
}

// ===================== SHOWS RENDERER =====================
function renderShows(filterGenre = "all", searchTerm = "") {
  const grid = document.getElementById("showsGrid");
  if (!grid) return;

  let filtered = shows;
  if (filterGenre !== "all") filtered = filtered.filter(s => s.genre.includes(filterGenre));
  if (searchTerm.trim() !== "") filtered = filtered.filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase()));

  grid.innerHTML = filtered.length === 0
    ? `<p class="text-gray-400 text-center w-full">No shows found.</p>`
    : filtered.map(renderCard).join("");
}

// ===================== CARD TEMPLATE =====================
function renderCard(item) {
  return `
    <div class="bg-[#1f1f1f] rounded-lg overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition"
         onclick="openModal(${item.id})">
      <img src="${item.image}" alt="${item.title}" class="w-full h-64 object-cover"/>
      <div class="p-4">
        <h5 class="text-lg font-bold">${item.title}</h5>
        <p class="text-sm text-gray-400">${item.genre.join(", ")} | ${item.year}</p>
      </div>
    </div>
  `;
}

// ===================== MODAL HANDLER =====================
let currentItem = null;

function openModal(itemId) {
  const allItems = [...movies, ...shows];
  currentItem = allItems.find(m => m.id === itemId);
  if (!currentItem) return;

  document.getElementById("modalTitle").textContent = currentItem.title;
  document.getElementById("modalGenre").textContent = `Genre: ${currentItem.genre.join(", ")}`;
  document.getElementById("modalYear").textContent = `Year: ${currentItem.year}`;
  document.getElementById("modalDuration").textContent = `Duration: ${currentItem.duration}`;
  document.getElementById("modalRating").textContent = `⭐ ${currentItem.rating}`;
  document.getElementById("modalPlot").textContent = currentItem.plot;
  document.getElementById("modalImage").innerHTML = `<img src="${currentItem.image}" class="w-full rounded-lg"/>`;

  const btn = document.getElementById("watchlistBtn");
  btn.textContent = getWatchlist().includes(currentItem.id)
    ? "Remove from My List"
    : "Add to My List";
  btn.onclick = () => {
    toggleList(currentItem.id);
    btn.textContent = getWatchlist().includes(currentItem.id)
      ? "Remove from My List"
      : "Add to My List";
  };

  document.getElementById("movieModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("movieModal").classList.add("hidden");
}

// ===================== FILTER + SEARCH =====================
let activeGenre = "all";
function filterMovies(genre, event) {
  activeGenre = genre;
  document.querySelectorAll(".filter-btn").forEach(btn =>
    btn.classList.remove("bg-red-600", "text-white")
  );
  event.target.classList.add("bg-red-600", "text-white");
  renderMovies(activeGenre, document.getElementById("searchInput").value);
  renderShows(activeGenre, document.getElementById("searchInput").value);
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderMovies(activeGenre, searchInput.value);
      renderShows(activeGenre, searchInput.value);
    });
  }
  renderMovies();
  renderShows();
});
