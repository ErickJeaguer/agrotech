"use client"

import { useState } from "react"
import Link from "next/link"
import { ProductManagementCard } from "@/components/seller/product-management-card"

// Mock seller products
const mockProducts = [
  {
    id: 1,
    name: "Banano Premium Orgánico",
    category: "bananos",
    price: 2.5,
    unit: "kg",
    stock: 450,
    minStock: 50,
    status: "active",
    image: "/organic-bananas.png",
    sales: 156,
    revenue: 390.0,
    rating: 4.8,
    reviews: 24,
  },
  {
    id: 2,
    name: "Plátano Verde",
    category: "platanos",
    price: 1.8,
    unit: "kg",
    stock: 12,
    minStock: 25,
    status: "low_stock",
    image: "/green-plantains.jpg",
    sales: 89,
    revenue: 160.2,
    rating: 4.6,
    reviews: 18,
  },
  {
    id: 3,
    name: "Banano de Exportación",
    category: "bananos",
    price: 3.2,
    unit: "kg",
    stock: 0,
    minStock: 20,
    status: "out_of_stock",
    image: "/export-bananas.jpg",
    sales: 234,
    revenue: 748.8,
    rating: 4.9,
    reviews: 42,
  },
]

export default function SellerProductsPage() {
  const [products, setProducts] = useState(mockProducts)
  const [statusFilter, setStatusFilter] = useState("all")

  const statusOptions = [
    { value: "all", label: "Todos los productos" },
    { value: "active", label: "Activos" },
    { value: "low_stock", label: "Stock bajo" },
    { value: "out_of_stock", label: "Sin stock" },
    { value: "inactive", label: "Inactivos" },
  ]

  const filteredProducts =
    statusFilter === "all" ? products : products.filter((product) => product.status === statusFilter)

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      {/* Header */}
      <header className="bg-white shadow-agrotech border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/seller/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium">Mis Productos</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <Link
                href="/seller/messages"
                className="relative p-2 text-text-medium hover:text-primary transition-colors"
              >
                <span className="text-2xl">💬</span>
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </Link>
              <Link href="/profile" className="p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">👤</span>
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
                  href="/seller/dashboard"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">📊</span>
                  <span>Dashboard</span>
                </Link>
                <Link
                  href="/seller/products"
                  className="flex items-center gap-3 p-3 rounded-xl bg-primary text-white font-semibold"
                >
                  <span className="text-lg">🌾</span>
                  <span>Mis Productos</span>
                </Link>
                <Link
                  href="/seller/orders"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">📦</span>
                  <span>Pedidos</span>
                </Link>
                <Link
                  href="/seller/inventory"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">📋</span>
                  <span>Inventario</span>
                </Link>
                <Link
                  href="/seller/analytics"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">📈</span>
                  <span>Analíticas</span>
                </Link>
                <Link
                  href="/seller/messages"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                >
                  <span className="text-lg">💬</span>
                  <span>Mensajes</span>
                </Link>
                <Link
                  href="/seller/settings"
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
                <h1 className="text-2xl font-bold text-primary">Mis Productos</h1>
                <div className="flex items-center gap-4">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="p-3 border-2 border-border rounded-xl focus:border-accent focus:outline-none"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <Link
                    href="/seller/products/new"
                    className="gradient-primary text-white py-3 px-6 rounded-xl font-semibold hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
                  >
                    + Agregar Producto
                  </Link>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductManagementCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🌾</div>
                  <h3 className="text-xl font-semibold text-text-dark mb-2">No hay productos</h3>
                  <p className="text-text-medium mb-6">
                    {statusFilter === "all"
                      ? "Aún no has agregado ningún producto"
                      : `No tienes productos con estado "${statusOptions.find((opt) => opt.value === statusFilter)?.label}"`}
                  </p>
                  <Link
                    href="/seller/products/new"
                    className="inline-block gradient-primary text-white py-3 px-6 rounded-xl font-semibold hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
                  >
                    Agregar primer producto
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
