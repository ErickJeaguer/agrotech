"use client"

import Link from "next/link"

interface InventoryAlert {
  id: number
  productName: string
  currentStock: number
  minStock: number
  status: "low" | "critical" | "out"
}

interface InventoryAlertsProps {
  alerts: InventoryAlert[]
}

export function InventoryAlerts({ alerts }: InventoryAlertsProps) {
  const getAlertInfo = (status: string) => {
    switch (status) {
      case "low":
        return { label: "Stock Bajo", color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: "⚠️" }
      case "critical":
        return { label: "Stock Crítico", color: "bg-orange-100 text-orange-800 border-orange-200", icon: "🚨" }
      case "out":
        return { label: "Sin Stock", color: "bg-red-100 text-red-800 border-red-200", icon: "❌" }
      default:
        return { label: "Normal", color: "bg-green-100 text-green-800 border-green-200", icon: "✅" }
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-agrotech p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-primary">Alertas de Inventario</h3>
        <Link href="/seller/inventory" className="text-primary hover:text-secondary-green transition-colors">
          Ver inventario
        </Link>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => {
          const alertInfo = getAlertInfo(alert.status)
          return (
            <div key={alert.id} className={`border-2 rounded-xl p-4 ${alertInfo.color}`}>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-lg">{alertInfo.icon}</span>
                <span className="font-semibold">{alertInfo.label}</span>
              </div>

              <h4 className="font-semibold mb-2">{alert.productName}</h4>

              <div className="flex items-center justify-between text-sm">
                <span>Stock actual: {alert.currentStock}</span>
                <span>Mínimo: {alert.minStock}</span>
              </div>

              <div className="mt-3">
                <Link href={`/seller/inventory?product=${alert.id}`} className="text-sm font-medium hover:underline">
                  Actualizar stock →
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
