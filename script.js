// Products data
const products = [
  {
    id: 1,
    name: "Bananos Orgánicos Premium",
    seller: "Finca El Paraíso",
    price: 45.0,
    unit: "caja",
    image: "/bananos-organicos-amarillos.jpg",
    rating: 4.8,
    reviews: 124,
    badge: "Orgánico",
    description: "Bananos orgánicos de alta calidad, cultivados sin pesticidas.",
    location: "Guayas, Ecuador",
  },
  {
    id: 2,
    name: "Cacao Premium en Grano",
    seller: "Cacaoteros del Sur",
    price: 180.0,
    unit: "quintal",
    image: "/granos-cacao-organico.jpg",
    rating: 5.0,
    reviews: 89,
    badge: "Premium",
    description: "Cacao fino de aroma, certificado orgánico y de comercio justo.",
    location: "Manabí, Ecuador",
  },
  {
    id: 3,
    name: "Café Arábica Especial",
    seller: "Montañas Verdes",
    price: 95.0,
    unit: "quintal",
    image: "/granos-cafe-arabica.jpg",
    rating: 4.9,
    reviews: 203,
    badge: "Destacado",
    description: "Café de altura con notas florales y cítricas.",
    location: "Loja, Ecuador",
  },
  {
    id: 4,
    name: "Aguacates Hass",
    seller: "AguacateCorp",
    price: 65.0,
    unit: "caja",
    image: "/aguacates-hass-maduros.jpg",
    rating: 4.7,
    reviews: 156,
    badge: "Fresco",
    description: "Aguacates Hass de primera calidad, perfectos para exportación.",
    location: "Carchi, Ecuador",
  },
  {
    id: 5,
    name: "Arroz Integral",
    seller: "Arrocera San Miguel",
    price: 38.0,
    unit: "quintal",
    image: "/arroz-integral-granos.jpg",
    rating: 4.6,
    reviews: 92,
    badge: null,
    description: "Arroz integral de grano largo, rico en fibra y nutrientes.",
    location: "Guayas, Ecuador",
  },
  {
    id: 6,
    name: "Tomates Cherry Orgánicos",
    seller: "Invernaderos del Sol",
    price: 55.0,
    unit: "caja",
    image: "/tomates-cherry-rojos-frescos.jpg",
    rating: 4.9,
    reviews: 178,
    badge: "Orgánico",
    description: "Tomates cherry cultivados en invernadero, dulces y jugosos.",
    location: "Imbabura, Ecuador",
  },
  {
    id: 7,
    name: "Papas Nativas",
    seller: "Cosecha Andina",
    price: 42.0,
    unit: "quintal",
    image: "/papas-nativas-colores-andinas.jpg",
    rating: 4.8,
    reviews: 134,
    badge: "Nativo",
    description: "Variedades nativas de papa andina con sabores únicos.",
    location: "Chimborazo, Ecuador",
  },
  {
    id: 8,
    name: "Piña Golden",
    seller: "Frutas Tropicales SA",
    price: 28.0,
    unit: "caja",
    image: "/pi-as-golden-maduras-tropicales.jpg",
    rating: 4.7,
    reviews: 201,
    badge: null,
    description: "Piñas golden dulces y aromáticas, listas para consumo.",
    location: "Santo Domingo, Ecuador",
  },
  {
    id: 9,
    name: "Brócoli Fresco",
    seller: "Vegetales de Altura",
    price: 52.0,
    unit: "caja",
    image: "/brocoli-fresco-verde.jpg",
    rating: 4.6,
    reviews: 87,
    badge: "Fresco",
    description: "Brócoli recién cosechado, rico en vitaminas y minerales.",
    location: "Cotopaxi, Ecuador",
  },
]

// Render products in marketplace
function renderProducts() {
  const productsGrid = document.getElementById("productsGrid")
  if (!productsGrid) return

  productsGrid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
                <button class="product-favorite">❤️</button>
            </div>
            <div class="product-content">
                <div class="product-header">
                    <div>
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-seller">${product.seller}</p>
                    </div>
                    <div class="product-rating">
                        <span>⭐</span>
                        <span>${product.rating}</span>
                    </div>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-actions">
                        <button class="btn btn-outline">💬</button>
                        <button class="btn btn-primary">🛒</button>
                    </div>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Mobile menu toggle
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileMenuToggle")
  const navMenu = document.getElementById("navMenu")

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open")
    })
  }
}

// Filters toggle (mobile)
function initFiltersToggle() {
  const toggleBtn = document.getElementById("toggleFilters")
  const sidebar = document.getElementById("filtersSidebar")

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open")
    })
  }
}

// Clear filters
function initClearFilters() {
  const clearBtn = document.getElementById("clearFilters")

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      document.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
        checkbox.checked = false
      })
      document.querySelectorAll(".price-input").forEach((input) => {
        input.value = ""
      })
    })
  }
}

// Login form
function initLoginForm() {
  const loginForm = document.getElementById("loginForm")

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault()
      alert("Demo: Inicio de sesión exitoso! Redirigiendo al admin panel...")
      window.location.href = "admin.html"
    })
  }
}

// Admin navigation
function initAdminNav() {
  const navItems = document.querySelectorAll(".admin-nav-item")

  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault()
      navItems.forEach((nav) => nav.classList.remove("active"))
      item.classList.add("active")
    })
  })
}

// Initialize all functions when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  renderProducts()
  initMobileMenu()
  initFiltersToggle()
  initClearFilters()
  initLoginForm()
  initAdminNav()
})
