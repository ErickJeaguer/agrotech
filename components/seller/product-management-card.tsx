"use client"

import Link from "next/link"

interface Product {
  id: number
  name: string
  category: string
  price: number
  unit: string
  stock: number
  minStock: number
  status: string
  image: string
  sales: number
  revenue: number
  rating: number
  reviews: number
}

interface ProductManagementCardProps {
  product: Product
}

export function ProductManagementCard({ product }: ProductManagementCardProps) {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "active":
        return { label: "Activo", color: "bg-green-100 text-green-800", icon: "✅" }
      case "low_stock":
        return { label: "Stock Bajo", color: "bg-yellow-100 text-yellow-800", icon: "⚠️" }
      case "out_of_stock":
        return { label: "Sin Stock", color: "bg-red-100 text-red-800", icon: "❌" }
      case "inactive":
        return { label: "Inactivo", color: "bg-gray-100 text-gray-800", icon: "⏸️" }
      default:
        return { label: status, color: "bg-gray-100 text-gray-800", icon: "📋" }
    }
  }

  const statusInfo = getStatusInfo(product.status)

  return (
    <div className="border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <div className="relative">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-48 object-cover" />
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
            <span className="mr-1">{statusInfo.icon}</span>
            {statusInfo.label}
          </span>
        </div>
      </div>

      <div className="p-6">
        {/* Product Info */}
        <h3 className="text-lg font-bold text-text-dark mb-2">{product.name}</h3>

        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div>
            <span className="text-text-medium">Precio:</span>
            <div className="font-semibold text-primary">
              ${product.price} / {product.unit}
            </div>
          </div>
          <div>
            <span className="text-text-medium">Stock:</span>
            <div className={`font-semibold ${product.stock <= product.minStock ? "text-red-600" : "text-text-dark"}`}>
              {product.stock} {product.unit}
            </div>
          </div>
          <div>
            <span className="text-text-medium">Ventas:</span>
            <div className="font-semibold text-text-dark">{product.sales}</div>
          </div>
          <div>
            <span className="text-text-medium">Ingresos:</span>
            <div className="font-semibold text-green-600">${product.revenue.toFixed(2)}</div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`text-sm ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
              >
                ⭐
              </span>
            ))}
          </div>
          <span className="text-sm font-semibold text-text-dark">{product.rating}</span>
          <span className="text-sm text-text-medium">({product.reviews})</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            href={`/seller/products/${product.id}/edit`}
            className="flex-1 text-center py-2 px-3 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300 text-sm"
          >
            Editar
          </Link>
          <Link
            href={`/marketplace/product/${product.id}`}
            className="flex-1 text-center py-2 px-3 gradient-primary text-white rounded-xl font-semibold hover:shadow-agrotech-strong transition-all duration-300 text-sm"
          >
            Ver
          </Link>
        </div>
      </div>
    </div>
  )
}
