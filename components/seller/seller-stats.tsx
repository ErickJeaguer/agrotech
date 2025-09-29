"use client"

interface SellerData {
  name: string
  totalProducts: number
  totalSales: number
  monthlyOrders: number
  averageRating: number
  totalReviews: number
  activeProducts: number
  lowStockProducts: number
}

interface SellerStatsProps {
  data: SellerData
}

export function SellerStats({ data }: SellerStatsProps) {
  const stats = [
    {
      label: "Ventas Totales",
      value: `$${data.totalSales.toFixed(2)}`,
      icon: "💰",
      color: "bg-green-100 text-green-800",
      change: "+12.5%",
      changeType: "positive",
    },
    {
      label: "Pedidos del Mes",
      value: data.monthlyOrders,
      icon: "📦",
      color: "bg-blue-100 text-blue-800",
      change: "+8.2%",
      changeType: "positive",
    },
    {
      label: "Productos Activos",
      value: data.activeProducts,
      icon: "🌾",
      color: "bg-yellow-100 text-yellow-800",
      change: "+2",
      changeType: "positive",
    },
    {
      label: "Calificación Promedio",
      value: data.averageRating,
      icon: "⭐",
      color: "bg-purple-100 text-purple-800",
      change: "+0.1",
      changeType: "positive",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-2xl shadow-agrotech p-6 hover:-translate-y-1 transition-transform">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
              <span className="text-xl">{stat.icon}</span>
            </div>
            <div
              className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.changeType === "positive" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {stat.change}
            </div>
          </div>
          <div className="text-2xl font-bold text-text-dark mb-1">{stat.value}</div>
          <div className="text-sm text-text-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
