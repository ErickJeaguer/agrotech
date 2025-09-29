"use client"

import Link from "next/link"

interface Order {
  id: string
  customerName: string
  product: string
  quantity: number
  unit: string
  total: number
  status: string
  date: string
}

interface RecentOrdersProps {
  orders: Order[]
}

export function RecentOrders({ orders }: RecentOrdersProps) {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pendiente":
        return { label: "Pendiente", color: "bg-yellow-100 text-yellow-800", icon: "⏳" }
      case "procesando":
        return { label: "Procesando", color: "bg-blue-100 text-blue-800", icon: "⚙️" }
      case "enviado":
        return { label: "Enviado", color: "bg-green-100 text-green-800", icon: "🚚" }
      case "entregado":
        return { label: "Entregado", color: "bg-green-100 text-green-800", icon: "✅" }
      default:
        return { label: status, color: "bg-gray-100 text-gray-800", icon: "📋" }
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-agrotech p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-primary">Pedidos Recientes</h3>
        <Link href="/seller/orders" className="text-primary hover:text-secondary-green transition-colors">
          Ver todos
        </Link>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const statusInfo = getStatusInfo(order.status)
          return (
            <div key={order.id} className="border border-border rounded-xl p-4 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <h4 className="font-semibold text-text-dark">{order.id}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                    <span className="mr-1">{statusInfo.icon}</span>
                    {statusInfo.label}
                  </span>
                </div>
                <span className="text-sm text-text-medium">{order.date}</span>
              </div>

              <div className="mb-3">
                <p className="text-sm text-text-medium">Cliente: {order.customerName}</p>
                <p className="font-medium text-text-dark">{order.product}</p>
                <p className="text-sm text-text-medium">
                  {order.quantity} {order.unit}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-bold text-primary">${order.total.toFixed(2)}</span>
                <Link
                  href={`/seller/orders/${order.id}`}
                  className="text-sm text-primary hover:text-secondary-green transition-colors"
                >
                  Ver detalles →
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
