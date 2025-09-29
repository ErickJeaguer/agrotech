import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query) {
    return NextResponse.json({ error: "Query parameter required" }, { status: 400 })
  }

  // Simulate location search results
  const locations = [
    {
      id: "1",
      name: "Medellín, Antioquia",
      country: "Colombia",
      coordinates: { lat: 6.2442, lng: -75.5812 },
      type: "city",
    },
    {
      id: "2",
      name: "Bogotá, Cundinamarca",
      country: "Colombia",
      coordinates: { lat: 4.711, lng: -74.0721 },
      type: "city",
    },
    {
      id: "3",
      name: "Cali, Valle del Cauca",
      country: "Colombia",
      coordinates: { lat: 3.4516, lng: -76.532 },
      type: "city",
    },
    {
      id: "4",
      name: "Barranquilla, Atlántico",
      country: "Colombia",
      coordinates: { lat: 10.9685, lng: -74.7813 },
      type: "city",
    },
  ].filter((location) => location.name.toLowerCase().includes(query.toLowerCase()))

  return NextResponse.json({ locations })
}
