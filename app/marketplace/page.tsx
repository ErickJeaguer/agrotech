"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ProductCard } from "@/components/marketplace/product-card"
import { CategoryFilter } from "@/components/marketplace/category-filter"
import { SearchBar } from "@/components/marketplace/search-bar"
import { PriceFilter } from "@/components/marketplace/price-filter"

// Mock data for agricultural products
const mockProducts = [
  {
    id: 1,
    name: "Banano Premium Orgánico",
    category: "bananos",
    price: 2.5,
    unit: "kg",
    image: "/organic-bananas.png",
    seller: "Finca Los Andes",
    location: "Machala, El Oro",
    rating: 4.8,
    reviews: 124,
    stock: 500,
    certifications: ["orgánico", "comercio-justo"],
    description: "Bananos orgánicos de primera calidad, cultivados sin pesticidas.",
  },
  {
    id: 2,
    name: "Cacao Nacional Fino",
    category: "cacao",
    price: 8.75,
    unit: "kg",
    image: "/premium-cacao-beans.jpg",
    seller: "Cooperativa Cacaotera",
    location: "Guayaquil, Guayas",
    rating: 4.9,
    reviews: 89,
    stock: 200,
    certifications: ["orgánico", "exportación"],
    description: "Cacao nacional fino de aroma, ideal para chocolate premium.",
  },
  {
    id: 3,
    name: "Arroz Integral Premium",
    category: "arroz",
    price: 1.85,
    unit: "kg",
    image: "/brown-rice-grains.jpg",
    seller: "Arrocera del Litoral",
    location: "Daule, Guayas",
    rating: 4.6,
    reviews: 156,
    stock: 1000,
    certifications: ["exportación"],
    description: "Arroz integral de grano largo, rico en nutrientes.",
  },
  {
    id: 4,
    name: "Maíz Amarillo Duro",
    category: "maiz",
    price: 0.95,
    unit: "kg",
    image: "/yellow-corn-kernels.jpg",
    seller: "Granos del Norte",
    location: "Loja, Loja",
    rating: 4.4,
    reviews: 78,
    stock: 2000,
    certifications: [],
    description: "Maíz amarillo duro para alimentación animal y procesamiento.",
  },
  {
    id: 5,
    name: "Café Arábica Especial",
    category: "cafe",
    price: 12.5,
    unit: "kg",
    image: "/arabica-coffee-beans.png",
    seller: "Café de Altura",
    location: "Loja, Loja",
    rating: 4.9,
    reviews: 203,
    stock: 150,
    certifications: ["orgánico", "comercio-justo"],
    description: "Café arábica de altura, tostado artesanal con notas frutales.",
  },
  {
    id: 6,
    name: "Quinoa Real Boliviana",
    category: "quinoa",
    price: 6.25,
    unit: "kg",
    image: "/quinoa-grains.png",
    seller: "Granos Andinos",
    location: "Quito, Pichincha",
    rating: 4.7,
    reviews: 92,
    stock: 300,
    certifications: ["orgánico"],
    description: "Quinoa real boliviana, súper alimento rico en proteínas.",
  },
]

const categories = [
  { id: "todos", name: "Todos los productos", icon: "🌾" },
  { id: "bananos", name: "Bananos", icon: "🍌" },
  { id: "cacao", name: "Cacao", icon: "🍫" },
  { id: "arroz", name: "Arroz", icon: "🍚" },
  { id: "maiz", name: "Maíz", icon: "🌽" },
  { id: "cafe", name: "Café", icon: "☕" },
  { id: "quinoa", name: "Quinoa", icon: "🌾" },
]

export default function MarketplacePage() {
  const [products, setProducts] = useState(mockProducts)
  const [filteredProducts, setFilteredProducts] = useState(mockProducts)
  const [selectedCategory, setSelectedCategory] = useState("todos")
  const [searchQuery, setSearchQuery] = useState("")
  const [priceRange, setPriceRange] = useState({ min: 0, max: 20 })
  const [sortBy, setSortBy] = useState("relevancia")

  // Filter products based on category, search, and price
  useEffect(() => {
    let filtered = products

    // Category filter
    if (selectedCategory !== "todos") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Price filter
    filtered = filtered.filter((product) => product.price >= priceRange.min && product.price <= priceRange.max)

    // Sort products
    switch (sortBy) {
      case "precio-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "precio-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "nombre":
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        // Keep original order for relevancia
        break
    }

    setFilteredProducts(filtered)
  }, [products, selectedCategory, searchQuery, priceRange, sortBy])

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      {/* Header */}
      <header className="bg-white shadow-agrotech border-b border-border-light">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-agrotech">
                <img src="/images/agrotech-logo.png" alt="AGROTECH Logo" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium hidden sm:block">Marketplace Agrícola</p>
              </div>
            </Link>

            <div className="flex items-center gap-2 sm:gap-4">
              <Link
                href="/cart"
                className="relative min-h-[44px] min-w-[44px] flex items-center justify-center text-text-medium hover:text-primary transition-colors rounded-xl hover:bg-light-green"
              >
                <span className="text-xl sm:text-2xl">🛒</span>
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  0
                </span>
              </Link>
              <Link
                href="/profile"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-text-medium hover:text-primary transition-colors rounded-xl hover:bg-light-green"
              >
                <span className="text-xl sm:text-2xl">👤</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto container-padding py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-agrotech card-spacing lg:sticky lg:top-8">
              <h2 className="text-lg font-bold text-primary mb-6">Filtros</h2>

              {/* Category Filter */}
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              {/* Price Filter */}
              <PriceFilter priceRange={priceRange} onPriceChange={setPriceRange} />

              {/* Sort Options */}
              <div className="mb-6">
                <h3 className="font-semibold text-text-dark mb-3">Ordenar por</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full form-input border-2 border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none transition-all duration-300"
                >
                  <option value="relevancia">Relevancia</option>
                  <option value="precio-asc">Precio: Menor a Mayor</option>
                  <option value="precio-desc">Precio: Mayor a Menor</option>
                  <option value="rating">Mejor Calificación</option>
                  <option value="nombre">Nombre A-Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            {/* Search Bar */}
            <div className="mb-4 sm:mb-6">
              <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
            </div>

            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-2">
              <h2 className="header-responsive text-primary">
                {selectedCategory === "todos"
                  ? "Todos los productos"
                  : categories.find((cat) => cat.id === selectedCategory)?.name}
              </h2>
              <p className="text-text-medium text-sm sm:text-base">{filteredProducts.length} productos encontrados</p>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 sm:py-12">
                <div className="text-4xl sm:text-6xl mb-4">🔍</div>
                <h3 className="text-lg sm:text-xl font-semibold text-text-dark mb-2">No se encontraron productos</h3>
                <p className="text-text-medium text-sm sm:text-base">
                  Intenta ajustar tus filtros o términos de búsqueda
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
