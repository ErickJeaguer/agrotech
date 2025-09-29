"use client"

import { useState } from "react"
import Link from "next/link"
import { SellerStats } from "@/components/seller/seller-stats"
import { RecentOrders } from "@/components/seller/recent-orders"
import { InventoryAlerts } from "@/components/seller/inventory-alerts"
import { SalesChart } from "@/components/seller/sales-chart"

// Mock seller data
const mockSellerData = {
  name: "Finca Los Andes",
  totalProducts: 12,
  totalSales: 3245.5,
  monthlyOrders: 89,
  averageRating: 4.8,
  totalReviews: 124,
  activeProducts: 10,
  lowStockProducts: 3,
}

const mockRecentOrders = [
  {
    id: "ORD-001",
    customerName: "María González",
    product: "Banano Premium Orgánico",
    quantity: 25,
    unit: "kg",
    total: 62.5,
    status: "pendiente",
    date: "2024-01-15",
  },
  {
    id: "ORD-002",
    customerName: "Carlos Mendoza",
    product: "Banano Premium Orgánico",
    quantity: 15,
    unit: "kg",
    total: 37.5,
    status: "procesando",
    date: "2024-01-14",
  },
  {
    id: "ORD-003",
    customerName: "Ana Rodríguez",
    product: "Banano Premium Orgánico",
    quantity: 30,
    unit: "kg",
    total: 75.0,
    status: "enviado",
    date: "2024-01-13",
  },
]

const mockInventoryAlerts = [
  {
    id: 1,
    productName: "Banano Premium Orgánico",
    currentStock: 45,
    minStock: 50,
    status: "low",
  },
  {
    id: 2,
    productName: "Plátano Verde",
    currentStock: 12,
    minStock: 25,
    status: "critical",
  },
  {
    id: 3,
    productName: "Banano de Exportación",
    currentStock: 0,
    minStock: 20,
    status: "out",
  },
]

export default function SellerDashboardPage() {
  const [sellerData] = useState(mockSellerData)

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      {/* Header */}
      <header className="bg-white shadow-agrotech border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/marketplace" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium">Panel de Vendedor</p>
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
                  className="flex items-center gap-3 p-3 rounded-xl bg-primary text-white font-semibold"
                >
                  <span className="text-lg">📊</span>
                  <span>Dashboard</span>
                </Link>
                <Link
                  href="/seller/products"
                  className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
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
          <div className="lg:col-span-3 space-y-8">
            {/* Welcome Section */}
            <div className="bg-white rounded-2xl shadow-agrotech p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-primary mb-2">¡Bienvenido, {sellerData.name}!</h1>
                  <p className="text-text-medium">Aquí tienes un resumen de tu actividad reciente</p>
                </div>
                <Link
                  href="/seller/products/new"
                  className="gradient-primary text-white py-3 px-6 rounded-xl font-semibold hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
                >
                  + Agregar Producto
                </Link>
              </div>
            </div>

            {/* Stats Overview */}
            <SellerStats data={sellerData} />

            {/* Charts and Analytics */}
            <SalesChart />

            {/* Recent Orders and Inventory Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RecentOrders orders={mockRecentOrders} />
              <InventoryAlerts alerts={mockInventoryAlerts} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
