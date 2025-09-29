"use client"

interface Stats {
  totalOrders: number
  totalSpent: number
  favoriteProducts: number
  savedSellers: number
}

interface DashboardStatsProps {
  stats: Stats
  userRole: string
}

export function DashboardStats({ stats, userRole }: DashboardStatsProps) {
  const buyerStats = [
    {
      label: "Pedidos realizados",
      value: stats.totalOrders,
      icon: "📦",
      color: "bg-blue-100 text-blue-800",
    },
    {
      label: "Total gastado",
      value: `$${stats.totalSpent.toFixed(2)}`,
      icon: "💰",
      color: "bg-green-100 text-green-800",
    },
    {
      label: "Productos favoritos",
      value: stats.favoriteProducts,
      icon: "❤️",
      color: "bg-red-100 text-red-800",
    },
    {
      label: "Vendedores guardados",
      value: stats.savedSellers,
      icon: "⭐",
      color: "bg-yellow-100 text-yellow-800",
    },
  ]

  const sellerStats = [
    {
      label: "Productos vendidos",
      value: 156,
      icon: "📦",
      color: "bg-blue-100 text-blue-800",
    },
    {
      label: "Ingresos totales",
      value: "$3,245.50",
      icon: "💰",
      color: "bg-green-100 text-green-800",
    },
    {
      label: "Calificación promedio",
      value: "4.8",
      icon: "⭐",
      color: "bg-yellow-100 text-yellow-800",
    },
    {
      label: "Clientes únicos",
      value: 89,
      icon: "👥",
      color: "bg-purple-100 text-purple-800",
    },
  ]

  const statsToShow = userRole === "vendedor" ? sellerStats : buyerStats

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsToShow.map((stat, index) => (
        <div key={index} className="bg-white rounded-2xl shadow-agrotech p-6 hover:-translate-y-1 transition-transform">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
              <span className="text-xl">{stat.icon}</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-text-dark">{stat.value}</div>
              <div className="text-sm text-text-medium">{stat.label}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
