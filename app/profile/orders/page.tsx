"use client"

import { useState } from "react"
import Link from "next/link"
import { OrderCard } from "@/components/profile/order-card"

// Mock orders data
const mockOrders = [
  {
    id: "000123",
    date: "2024-01-15",
    status: "entregado",
    total: 62.5,
    items: [
      {
        name: "Banano Premium Orgánico",
        quantity: 25,
        unit: "kg",
        price: 2.5,
        seller: "Finca Los Andes",
        image: "/organic-bananas.png",
      },
    ],
    shippingAddress: "Av. 6 de Diciembre N24-253, Quito",
    trackingNumber: "AG123456789",
  },
  {
    id: "000122",
    date: "2024-01-10",
    status: "en-transito",
    total: 131.25,
    items: [
      {
        name: "Cacao Nacional Fino",
        quantity: 15,
        unit: "kg",
        price: 8.75,
        seller: "Cooperativa Cacaotera",
        image: "/premium-cacao-beans.jpg",
      },
    ],
    shippingAddress: "Av. 6 de Diciembre N24-253, Quito",
    trackingNumber: "AG123456790",
  },
  {
    id: "000121",
    date: "2024-01-05",
    status: "procesando",
    total: 100.0,
    items: [
      {
        name: "Café Arábica Especial",
        quantity: 8,
        unit: "kg",
        price: 12.5,
        seller: "Café de Altura",
        image: "/arabica-coffee-beans.png",
      },
    ],
    shippingAddress: "Av. 6 de Diciembre N24-253, Quito",
    trackingNumber: "AG123456791",
  },
]

export default function OrdersPage() {
  const [orders] = useState(mockOrders)
  const [statusFilter, setStatusFilter] = useState("todos")

  const statusOptions = [
    { value: "todos", label: "Todos los pedidos" },
    { value: "procesando", label: "Procesando" },
    { value: "en-transito", label: "En tránsito" },
    { value: "entregado", label: "Entregado" },
    { value: "cancelado", label: "Cancelado" },
  ]

  const filteredOrders = statusFilter === "todos" ? orders : orders.filter((order) => order.status === statusFilter)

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
                <p className="text-sm text-text-medium">Mis Pedidos</p>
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
                  className="flex items-center gap-3 p-3 rounded-xl bg-primary text-white font-semibold"
                >
                  <span className="text-lg">📦</span>
                  <span>Mis Pedidos</span>
                </Link>
                <Link
                  href="/profile/favorites"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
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
                <h1 className="text-2xl font-bold text-primary">Mis Pedidos</h1>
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
                </div>
              </div>

              {filteredOrders.length > 0 ? (
                <div className="space-y-6">
                  {filteredOrders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📦</div>
                  <h3 className="text-xl font-semibold text-text-dark mb-2">No hay pedidos</h3>
                  <p className="text-text-medium mb-6">
                    {statusFilter === "todos"
                      ? "Aún no has realizado ningún pedido"
                      : `No tienes pedidos con estado "${statusOptions.find((opt) => opt.value === statusFilter)?.label}"`}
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
