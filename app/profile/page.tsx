"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ProfileHeader } from "@/components/profile/profile-header"
import { DashboardStats } from "@/components/profile/dashboard-stats"
import { RecentActivity } from "@/components/profile/recent-activity"
import { QuickActions } from "@/components/profile/quick-actions"

const mockUser = {
  id: 1,
  name: "María González",
  email: "maria.gonzalez@email.com",
  phone: "+593 99 123 4567",
  docType: "cedula",
  docNumber: "1234567890",
  role: "comprador", // or "vendedor"
  avatar: "/user-avatar.png",
  memberSince: "2023",
  location: "Quito, Pichincha",
  verified: true,
  stats: {
    totalOrders: 24,
    totalSpent: 1250.75,
    favoriteProducts: 12,
    savedSellers: 8,
    totalProducts: 15,
    totalSales: 2850.5,
    averageRating: 4.8,
    totalReviews: 127,
  },
}

const mockRecentActivity = [
  {
    id: 1,
    type: "order",
    title: "Pedido #000123 entregado",
    description: "Banano Premium Orgánico - Finca Los Andes",
    date: "2024-01-15",
    status: "completed",
  },
  {
    id: 2,
    type: "review",
    title: "Reseña publicada",
    description: "Calificaste con 5 estrellas a Café de Altura",
    date: "2024-01-14",
    status: "completed",
  },
  {
    id: 3,
    type: "favorite",
    title: "Producto agregado a favoritos",
    description: "Cacao Nacional Fino - Cooperativa Cacaotera",
    date: "2024-01-12",
    status: "info",
  },
]

export default function ProfilePage() {
  const [user, setUser] = useState(mockUser)
  const [isEditing, setIsEditing] = useState(false)
  const [editFormData, setEditFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    location: user.location,
  })

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole")
    const storedUserData = localStorage.getItem("userData")

    if (storedUserData) {
      try {
        const userData = JSON.parse(storedUserData)
        setUser({ ...user, ...userData })
        setEditFormData({
          name: userData.name || user.name,
          email: userData.email || user.email,
          phone: userData.phone || user.phone,
          location: userData.location || user.location,
        })
      } catch (error) {
        console.log("Error parsing stored user data:", error)
      }
    }

    if (storedRole) {
      setUser((prev) => ({ ...prev, role: storedRole }))
    }
  }, [])

  const handleSaveProfile = () => {
    const updatedUser = { ...user, ...editFormData }
    setUser(updatedUser)
    localStorage.setItem("userData", JSON.stringify(updatedUser))
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      <header className="bg-white shadow-agrotech border-b border-border-light">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="flex items-center justify-between py-4">
            <Link href="/marketplace" className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium hidden sm:block">Mi Perfil</p>
              </div>
            </Link>

            <div className="flex items-center gap-2 sm:gap-4">
              <Link
                href="/cart"
                className="relative p-2 text-text-medium hover:text-primary transition-colors rounded-xl hover:bg-light-green"
              >
                <span className="text-xl sm:text-2xl">🛒</span>
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  0
                </span>
              </Link>
              <Link
                href="/marketplace"
                className="p-2 text-text-medium hover:text-primary transition-colors rounded-xl hover:bg-light-green"
              >
                <span className="text-xl sm:text-2xl">🏪</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto container-padding py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-agrotech card-spacing sticky top-8">
              <nav className="space-y-2">
                <Link
                  href="/profile"
                  className="flex items-center gap-3 p-3 rounded-xl gradient-primary text-white font-semibold"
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
                {user.role === "vendedor" && (
                  <>
                    <div className="border-t border-border-light my-4"></div>
                    <Link
                      href="/seller/dashboard"
                      className="flex items-center gap-3 p-3 rounded-xl text-text-dark hover:bg-light-green hover:text-primary transition-all"
                    >
                      <span className="text-lg">📊</span>
                      <span>Panel Vendedor</span>
                    </Link>
                  </>
                )}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4 sm:space-y-8">
            {/* Profile Header with Edit Functionality */}
            <div className="bg-white rounded-2xl shadow-agrotech card-spacing">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-primary mb-2 sm:mb-0">Información Personal</h2>
                <button
                  onClick={() => (isEditing ? handleSaveProfile() : setIsEditing(true))}
                  className="btn-primary gradient-primary text-white rounded-xl hover:shadow-agrotech-strong transition-all duration-300"
                >
                  {isEditing ? "Guardar Cambios" : "Editar Perfil"}
                </button>
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-text-dark mb-2">Nombre completo</label>
                      <input
                        type="text"
                        value={editFormData.name}
                        onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                        className="form-input w-full border-2 border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-text-dark mb-2">Correo electrónico</label>
                      <input
                        type="email"
                        value={editFormData.email}
                        onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                        className="form-input w-full border-2 border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-text-dark mb-2">Teléfono</label>
                      <input
                        type="tel"
                        value={editFormData.phone}
                        onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                        className="form-input w-full border-2 border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-text-dark mb-2">Ubicación</label>
                      <input
                        type="text"
                        value={editFormData.location}
                        onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                        className="form-input w-full border-2 border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <ProfileHeader user={user} />
              )}
            </div>

            <DashboardStats stats={user.stats} userRole={user.role} />

            {/* Quick Actions */}
            <QuickActions userRole={user.role} />

            {/* Recent Activity */}
            <RecentActivity activities={mockRecentActivity} />
          </div>
        </div>
      </div>
    </div>
  )
}
