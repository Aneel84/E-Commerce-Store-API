const allSections = document.getElementById("all-sections");

const sections = [
  { id: "featured", title: "Featured Products", desc: "Top picks for you" },
  { id: "new", title: "New Arrivals", desc: "Latest trends" },
  { id: "best", title: "Best Sellers", desc: "Most loved items" },
  { id: "sale", title: "On Sale", desc: "Limited time offers" },
  { id: "recommended", title: "Recommended", desc: "You may like these" },
];

async function fetchProducts() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  allSections.innerHTML = "";

  sections.forEach((section, i) => {
    const data = products.slice(i * 4, i * 4 + 4);
    allSections.innerHTML += renderSection(section, data);
  });

  cartEvents();
}

function renderSection(section, products) {
  return `
    <div class="mb-5" id="${section.id}">
      <div class="section-header mb-3">
        <h2>${section.title}</h2>
        <p class="text-muted">${section.desc}</p>
      </div>

      <div class="row g-3">
        ${products.map(p => renderProduct(p)).join("")}
      </div>
    </div>
  `;
}

function renderProduct(p) {
  return `
    <div class="col-lg-6">
      <div class="alt-card">
        
        <div class="alt-img">
          <img src="${p.image}" alt="${p.title}">
        </div>

        <div class="alt-content">
          <span class="alt-category">${p.category}</span>
          <h5>${p.title.slice(0, 45)}...</h5>
          <p>${p.description.slice(0, 80)}...</p>

          <div class="alt-footer">
            <strong>$${p.price}</strong>
            <button class="alt-cart-btn" data-id="${p.id}">
              <i class="fa-solid fa-cart-plus"></i>
            </button>
          </div>
        </div>

      </div>
    </div>
  `;
}

// Cart Logic (same idea)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function cartEvents() {
  document.querySelectorAll(".alt-cart-btn").forEach(btn => {
    btn.onclick = () => {
      cart.push(btn.dataset.id);
      localStorage.setItem("cart", JSON.stringify(cart));
      btn.innerHTML = "✓";
    };
  });
}

fetchProducts();
