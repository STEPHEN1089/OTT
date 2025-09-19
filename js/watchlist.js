// ===================== WATCHLIST STORAGE HANDLER =====================
let listStorage;

try {
  localStorage.setItem("__test", "1");
  localStorage.removeItem("__test");
  listStorage = {
    get: () => JSON.parse(localStorage.getItem("watchlist") || "[]"),
    set: (data) => localStorage.setItem("watchlist", JSON.stringify(data))
  };
} catch (e) {
  console.warn("localStorage blocked, using memory fallback!");
  let memoryList = [];
  listStorage = {
    get: () => memoryList,
    set: (data) => { memoryList = data; }
  };
}

function getWatchlist() {
  return listStorage.get();
}

function saveWatchlist(list) {
  listStorage.set(list);
  updateWatchlistCount();
}

function toggleList(itemId) {
  let list = getWatchlist();

  if (list.includes(itemId)) {
    list = list.filter(id => id !== itemId);
    alert("❌ Removed from My List");
  } else {
    list.push(itemId);
    alert("✅ Added to My List");
  }

  saveWatchlist(list);
}

function updateWatchlistCount() {
  const count = getWatchlist().length;
  document.querySelectorAll(".watchlist-count").forEach(el => el.textContent = count);
}

// ===================== CART STORAGE HANDLER =====================
let cartStorage;

try {
  localStorage.setItem("__test_cart", "1");
  localStorage.removeItem("__test_cart");
  cartStorage = {
    get: () => JSON.parse(localStorage.getItem("cart") || "[]"),
    set: (data) => localStorage.setItem("cart", JSON.stringify(data))
  };
} catch (e) {
  console.warn("localStorage blocked, using memory fallback for cart!");
  let memoryCart = [];
  cartStorage = {
    get: () => memoryCart,
    set: (data) => { memoryCart = data; }
  };
}

function getCart() {
  return cartStorage.get();
}

function saveCart(cart) {
  cartStorage.set(cart);
  updateCartCount();
}

// ===================== ADD TO CART =====================
function addToCart(id) {
  let cart = getCart();
  let item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    const allItems = [...movies, ...shows];
    let product = allItems.find(i => i.id === id);
    if (!product) {
      console.warn("Item not found for ID:", id);
      return;
    }
    cart.push({ ...product, qty: 1 });
  }

  saveCart(cart);
  alert("🛒 Added to Cart");
}

// ===================== CART COUNT =====================
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}

document.addEventListener("DOMContentLoaded", () => {
  updateWatchlistCount();
  updateCartCount();
});