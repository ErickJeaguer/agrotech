"use client"

import { useState } from "react"
import Link from "next/link"
import { ProductCard } from "@/components/marketplace/product-card"

// Mock favorite products
const mockFavorites = [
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
]

export default function FavoritesPage() {
  const [favorites] = useState(mockFavorites)

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      {/* Header */}
      <header className="bg-white shadow-agrotech border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/profile" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium">Mis Favoritos</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/cart" className="relative p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">🛒</span>
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </Link>
              <Link href="/marketplace" className="p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">🏪</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-agrotech p-6 sticky top-8">
              <nav className="space-y-2">
                <Link
                  href="/profile"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">👤</span>
                  <span>Mi Perfil</span>
                </Link>
                <Link
                  href="/profile/orders"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">📦</span>
                  <span>Mis Pedidos</span>
                </Link>
                <Link
                  href="/profile/favorites"
                  className="flex items-center gap-3 p-3 rounded-xl bg-primary text-white font-semibold"
                >
                  <span className="text-lg">❤️</span>
                  <span>Favoritos</span>
                </Link>
                <Link
                  href="/profile/addresses"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">📍</span>
                  <span>Direcciones</span>
                </Link>
                <Link
                  href="/profile/settings"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">⚙️</span>
                  <span>Configuración</span>
                </Link>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-agrotech p-8">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-primary">Mis Favoritos</h1>
                <p className="text-text-medium">{favorites.length} productos guardados</p>
              </div>

              {favorites.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {favorites.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">❤️</div>
                  <h3 className="text-xl font-semibold text-text-dark mb-2">No tienes favoritos aún</h3>
                  <p className="text-text-medium mb-6">
                    Explora nuestro marketplace y guarda los productos que más te interesen
                  </p>
                  <Link
                    href="/marketplace"
                    className="inline-block gradient-primary text-white py-3 px-6 rounded-xl font-semibold hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
                  >
                    Explorar productos
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
