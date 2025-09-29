"use client"

import Link from "next/link"

interface OrderItem {
  name: string
  quantity: number
  unit: string
  price: number
  seller: string
  image: string
}

interface Order {
  id: string
  date: string
  status: string
  total: number
  items: OrderItem[]
  shippingAddress: string
  trackingNumber: string
}

interface OrderCardProps {
  order: Order
}

export function OrderCard({ order }: OrderCardProps) {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "procesando":
        return { label: "Procesando", color: "bg-yellow-100 text-yellow-800", icon: "⏳" }
      case "en-transito":
        return { label: "En tránsito", color: "bg-blue-100 text-blue-800", icon: "🚚" }
      case "entregado":
        return { label: "Entregado", color: "bg-green-100 text-green-800", icon: "✅" }
      case "cancelado":
        return { label: "Cancelado", color: "bg-red-100 text-red-800", icon: "❌" }
      default:
        return { label: status, color: "bg-gray-100 text-gray-800", icon: "📋" }
    }
  }

  const statusInfo = getStatusInfo(order.status)

  return (
    <div className="border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
      {/* Order Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-bold text-text-dark">Pedido #{order.id}</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusInfo.color}`}>
            <span className="mr-1">{statusInfo.icon}</span>
            {statusInfo.label}
          </span>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-primary">${order.total.toFixed(2)}</div>
          <div className="text-sm text-text-medium">{order.date}</div>
        </div>
      </div>

      {/* Order Items */}
      <div className="space-y-3 mb-4">
        {order.items.map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
            <div className="flex-1">
              <h4 className="font-semibold text-text-dark">{item.name}</h4>
              <p className="text-sm text-text-medium">por {item.seller}</p>
              <p className="text-sm text-text-medium">
                {item.quantity} {item.unit} × ${item.price}
              </p>
            </div>
            <div className="text-right">
              <span className="font-semibold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Shipping Info */}
      <div className="bg-light-green rounded-xl p-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">📍</span>
          <span className="font-semibold text-text-dark">Dirección de envío:</span>
        </div>
        <p className="text-sm text-text-medium">{order.shippingAddress}</p>
        {order.trackingNumber && (
          <div className="flex items-center gap-2 mt-2">
            <span className="text-sm">📦</span>
            <span className="text-sm text-text-medium">Seguimiento: {order.trackingNumber}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Link
          href={`/profile/orders/${order.id}`}
          className="flex-1 text-center py-3 px-4 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300"
        >
          Ver detalles
        </Link>
        {order.status === "entregado" && (
          <button className="px-6 py-3 gradient-primary text-white rounded-xl font-semibold hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1">
            Calificar
          </button>
        )}
        {order.status === "en-transito" && (
          <button className="px-6 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors">
            Rastrear
          </button>
        )}
      </div>
    </div>
  )
}
