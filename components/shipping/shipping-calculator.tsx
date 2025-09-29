"use client"

import { useState } from "react"
import { Truck, Clock, Shield } from "lucide-react"

interface ShippingOption {
  id: string
  name: string
  price: number
  estimatedDays: string
  description: string
}

interface ShippingCalculatorProps {
  origin: string
  destination: string
  weight: number
  onShippingSelect: (option: ShippingOption) => void
}

export default function ShippingCalculator({ origin, destination, weight, onShippingSelect }: ShippingCalculatorProps) {
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([])
  const [selectedOption, setSelectedOption] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [isCalculated, setIsCalculated] = useState(false)

  const calculateShipping = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/shipping/calculate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          origin,
          destination,
          weight,
          dimensions: { length: 30, width: 20, height: 15 },
        }),
      })

      const data = await response.json()
      setShippingOptions(data.shippingOptions || [])
      setIsCalculated(true)
    } catch (error) {
      console.error("Error calculating shipping:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleOptionSelect = (option: ShippingOption) => {
    setSelectedOption(option.id)
    onShippingSelect(option)
  }

  const getShippingIcon = (optionId: string) => {
    switch (optionId) {
      case "standard":
        return <Truck className="w-5 h-5 text-blue-500" />
      case "express":
        return <Clock className="w-5 h-5 text-orange-500" />
      case "overnight":
        return <Shield className="w-5 h-5 text-red-500" />
      default:
        return <Truck className="w-5 h-5 text-gray-500" />
    }
  }

  if (!isCalculated) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Calcular Envío</h3>
        <div className="space-y-3 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Origen:</span>
            <span className="font-medium">{origin}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Destino:</span>
            <span className="font-medium">{destination}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Peso:</span>
            <span className="font-medium">{weight} kg</span>
          </div>
        </div>
        <button
          onClick={calculateShipping}
          disabled={isLoading}
          className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Calculando..." : "Calcular Opciones de Envío"}
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Opciones de Envío</h3>
      <div className="space-y-3">
        {shippingOptions.map((option) => (
          <div
            key={option.id}
            className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
              selectedOption === option.id ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => handleOptionSelect(option)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {getShippingIcon(option.id)}
                <div>
                  <div className="font-medium text-gray-900">{option.name}</div>
                  <div className="text-sm text-gray-600">{option.description}</div>
                  <div className="text-sm text-gray-500">{option.estimatedDays}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-gray-900">${option.price.toLocaleString()} COP</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
