import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { origin, destination, weight, dimensions } = await request.json()

    // Simulate shipping calculation based on distance and weight
    const baseRate = 5000 // Base rate in COP
    const weightRate = weight * 500 // 500 COP per kg
    const distanceMultiplier = Math.random() * 2 + 1 // Simulate distance factor

    const shippingOptions = [
      {
        id: "standard",
        name: "Envío Estándar",
        price: Math.round((baseRate + weightRate) * distanceMultiplier),
        estimatedDays: "3-5 días hábiles",
        description: "Entrega regular con seguimiento",
      },
      {
        id: "express",
        name: "Envío Express",
        price: Math.round((baseRate + weightRate) * distanceMultiplier * 1.5),
        estimatedDays: "1-2 días hábiles",
        description: "Entrega rápida con seguimiento prioritario",
      },
      {
        id: "overnight",
        name: "Envío Nocturno",
        price: Math.round((baseRate + weightRate) * distanceMultiplier * 2.5),
        estimatedDays: "24 horas",
        description: "Entrega al día siguiente",
      },
    ]

    return NextResponse.json({ shippingOptions })
  } catch (error) {
    return NextResponse.json({ error: "Shipping calculation failed" }, { status: 500 })
  }
}
