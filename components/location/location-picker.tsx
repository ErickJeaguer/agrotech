"use client"

import { useState, useEffect } from "react"
import { MapPin, Search } from "lucide-react"

interface Location {
  id: string
  name: string
  country: string
  coordinates: { lat: number; lng: number }
  type: string
}

interface LocationPickerProps {
  onLocationSelect: (location: Location) => void
  placeholder?: string
  selectedLocation?: Location | null
}

export default function LocationPicker({
  onLocationSelect,
  placeholder = "Buscar ubicación...",
  selectedLocation,
}: LocationPickerProps) {
  const [query, setQuery] = useState("")
  const [locations, setLocations] = useState<Location[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    if (query.length > 2) {
      searchLocations(query)
    } else {
      setLocations([])
      setShowDropdown(false)
    }
  }, [query])

  const searchLocations = async (searchQuery: string) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/location/search?q=${encodeURIComponent(searchQuery)}`)
      const data = await response.json()
      setLocations(data.locations || [])
      setShowDropdown(true)
    } catch (error) {
      console.error("Error searching locations:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLocationSelect = (location: Location) => {
    onLocationSelect(location)
    setQuery(location.name)
    setShowDropdown(false)
  }

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          value={selectedLocation ? selectedLocation.name : query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 2 && setShowDropdown(true)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
        />
        {selectedLocation && (
          <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-4 h-4" />
        )}
      </div>

      {showDropdown && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-gray-500">Buscando ubicaciones...</div>
          ) : locations.length > 0 ? (
            locations.map((location) => (
              <button
                key={location.id}
                onClick={() => handleLocationSelect(location)}
                className="w-full text-left p-3 hover:bg-gray-50 transition-colors duration-150 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">{location.name}</div>
                    <div className="text-sm text-gray-500">{location.country}</div>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="p-4 text-center text-gray-500">No se encontraron ubicaciones</div>
          )}
        </div>
      )}
    </div>
  )
}
