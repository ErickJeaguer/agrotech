"use client"

import { useState } from "react"

// Mock sales data
const mockSalesData = {
  daily: [
    { date: "Lun", sales: 120 },
    { date: "Mar", sales: 180 },
    { date: "Mié", sales: 150 },
    { date: "Jue", sales: 220 },
    { date: "Vie", sales: 190 },
    { date: "Sáb", sales: 280 },
    { date: "Dom", sales: 160 },
  ],
  weekly: [
    { date: "Sem 1", sales: 1200 },
    { date: "Sem 2", sales: 1800 },
    { date: "Sem 3", sales: 1500 },
    { date: "Sem 4", sales: 2200 },
  ],
  monthly: [
    { date: "Ene", sales: 5200 },
    { date: "Feb", sales: 6800 },
    { date: "Mar", sales: 7500 },
    { date: "Abr", sales: 8200 },
    { date: "May", sales: 9100 },
    { date: "Jun", sales: 8800 },
  ],
}

export function SalesChart() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">("daily")
  const data = mockSalesData[timeframe]
  const maxSales = Math.max(...data.map((item) => item.sales))

  return (
    <div className="bg-white rounded-2xl shadow-agrotech p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-primary">Ventas</h3>
        <div className="flex gap-2">
          {["daily", "weekly", "monthly"].map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period as any)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                timeframe === period
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-text-medium hover:bg-light-green hover:text-primary"
              }`}
            >
              {period === "daily" ? "Diario" : period === "weekly" ? "Semanal" : "Mensual"}
            </button>
          ))}
        </div>
      </div>

      {/* Simple Bar Chart */}
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="w-12 text-sm text-text-medium font-medium">{item.date}</div>
            <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
              <div
                className="gradient-primary h-full rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                style={{ width: `${(item.sales / maxSales) * 100}%` }}
              >
                <span className="text-white text-sm font-semibold">${item.sales}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">
              ${data.reduce((sum, item) => sum + item.sales, 0).toLocaleString()}
            </div>
            <div className="text-sm text-text-medium">Total</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">${Math.round(maxSales).toLocaleString()}</div>
            <div className="text-sm text-text-medium">Máximo</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">
              ${Math.round(data.reduce((sum, item) => sum + item.sales, 0) / data.length).toLocaleString()}
            </div>
            <div className="text-sm text-text-medium">Promedio</div>
          </div>
        </div>
      </div>
    </div>
  )
}
