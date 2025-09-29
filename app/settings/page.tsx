"use client"

import { useState } from "react"
import { User, MapPin, CreditCard, Bell, Shield, Globe } from "lucide-react"
import LocationPicker from "@/components/location/location-picker"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [selectedLocation, setSelectedLocation] = useState(null)

  const tabs = [
    { id: "profile", name: "Perfil", icon: User },
    { id: "location", name: "Ubicación", icon: MapPin },
    { id: "payment", name: "Pagos", icon: CreditCard },
    { id: "notifications", name: "Notificaciones", icon: Bell },
    { id: "security", name: "Seguridad", icon: Shield },
    { id: "preferences", name: "Preferencias", icon: Globe },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="flex">
            {/* Sidebar */}
            <div className="w-64 bg-gray-50 border-r border-gray-200">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Configuración</h2>
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                          activeTab === tab.id ? "bg-green-100 text-green-700" : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{tab.name}</span>
                      </button>
                    )
                  })}
                </nav>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-8">
              {activeTab === "profile" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Información del Perfil</h3>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                        <input
                          type="text"
                          defaultValue="Juan Pérez"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          defaultValue="juan@example.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                      <input
                        type="tel"
                        defaultValue="+57 300 123 4567"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "location" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Configuración de Ubicación</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Ubicación Principal</label>
                      <LocationPicker
                        onLocationSelect={setSelectedLocation}
                        selectedLocation={selectedLocation}
                        placeholder="Selecciona tu ubicación principal..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Dirección Completa</label>
                      <textarea
                        rows={3}
                        placeholder="Ingresa tu dirección completa..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "payment" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Métodos de Pago</h3>
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-3">Tarjetas Guardadas</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-white rounded border">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                              VISA
                            </div>
                            <span>**** **** **** 1234</span>
                          </div>
                          <button className="text-red-600 hover:text-red-700">Eliminar</button>
                        </div>
                      </div>
                      <button className="mt-3 text-green-600 hover:text-green-700 font-medium">
                        + Agregar Nueva Tarjeta
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
