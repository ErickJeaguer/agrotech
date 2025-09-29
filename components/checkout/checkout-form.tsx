"use client"

import type React from "react"
import { useState } from "react"
import LocationPicker from "@/components/location/location-picker"

interface CheckoutFormProps {
  formData: any
  setFormData: (data: any) => void
  onNext: () => void
}

export function CheckoutForm({ formData, setFormData, onNext }: CheckoutFormProps) {
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Basic validation
    const newErrors: { [key: string]: string } = {}

    if (!formData.fullName.trim()) newErrors.fullName = "El nombre completo es requerido"
    if (!formData.email.trim()) newErrors.email = "El email es requerido"
    if (!formData.phone.trim()) newErrors.phone = "El teléfono es requerido"
    if (!formData.address.trim()) newErrors.address = "La dirección es requerida"
    if (!formData.city.trim()) newErrors.city = "La ciudad es requerida"
    if (!formData.province.trim()) newErrors.province = "La provincia es requerida"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onNext()
  }

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" })
    }
  }

  const handleLocationSelect = (location: any) => {
    setFormData({
      ...formData,
      selectedLocation: location,
      city: location.name.split(",")[0],
      province: location.name.split(",")[1]?.trim() || "",
    })
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-primary mb-6">Información de envío</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-text-dark mb-2">Nombre completo *</label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder="Tu nombre completo"
              className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                errors.fullName ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
              } focus:outline-none focus:-translate-y-1`}
            />
            {errors.fullName && <p className="mt-2 text-sm text-destructive">{errors.fullName}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-dark mb-2">Correo electrónico *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="tu@email.com"
              className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                errors.email ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
              } focus:outline-none focus:-translate-y-1`}
            />
            {errors.email && <p className="mt-2 text-sm text-destructive">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-dark mb-2">Teléfono *</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+593 300 123 4567"
            className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
              errors.phone ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
            } focus:outline-none focus:-translate-y-1`}
          />
          {errors.phone && <p className="mt-2 text-sm text-destructive">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-dark mb-2">Ubicación *</label>
          <LocationPicker
            onLocationSelect={handleLocationSelect}
            selectedLocation={formData.selectedLocation}
            placeholder="Buscar tu ciudad..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-dark mb-2">Dirección completa *</label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => handleChange("address", e.target.value)}
            placeholder="Calle, número, sector"
            className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
              errors.address ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
            } focus:outline-none focus:-translate-y-1`}
          />
          {errors.address && <p className="mt-2 text-sm text-destructive">{errors.address}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-text-dark mb-2">Ciudad *</label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="Tu ciudad"
              className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                errors.city ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
              } focus:outline-none focus:-translate-y-1`}
            />
            {errors.city && <p className="mt-2 text-sm text-destructive">{errors.city}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-dark mb-2">Provincia *</label>
            <select
              value={formData.province}
              onChange={(e) => handleChange("province", e.target.value)}
              className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                errors.province ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
              } focus:outline-none focus:-translate-y-1`}
            >
              <option value="">Seleccionar</option>
              <option value="Azuay">Azuay</option>
              <option value="Bolívar">Bolívar</option>
              <option value="Cañar">Cañar</option>
              <option value="Carchi">Carchi</option>
              <option value="Chimborazo">Chimborazo</option>
              <option value="Cotopaxi">Cotopaxi</option>
              <option value="El Oro">El Oro</option>
              <option value="Esmeraldas">Esmeraldas</option>
              <option value="Guayas">Guayas</option>
              <option value="Imbabura">Imbabura</option>
              <option value="Loja">Loja</option>
              <option value="Los Ríos">Los Ríos</option>
              <option value="Manabí">Manabí</option>
              <option value="Morona Santiago">Morona Santiago</option>
              <option value="Napo">Napo</option>
              <option value="Orellana">Orellana</option>
              <option value="Pastaza">Pastaza</option>
              <option value="Pichincha">Pichincha</option>
              <option value="Santa Elena">Santa Elena</option>
              <option value="Santo Domingo">Santo Domingo</option>
              <option value="Sucumbíos">Sucumbíos</option>
              <option value="Tungurahua">Tungurahua</option>
              <option value="Zamora Chinchipe">Zamora Chinchipe</option>
            </select>
            {errors.province && <p className="mt-2 text-sm text-destructive">{errors.province}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-dark mb-2">Código postal</label>
            <input
              type="text"
              value={formData.postalCode}
              onChange={(e) => handleChange("postalCode", e.target.value)}
              placeholder="170101"
              className="w-full p-4 border-2 border-border rounded-xl text-base transition-all duration-300 focus:border-accent focus:outline-none focus:-translate-y-1"
            />
          </div>
        </div>

        <div className="flex justify-end pt-6">
          <button
            type="submit"
            className="gradient-primary text-white py-4 px-8 rounded-xl font-semibold text-lg hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
          >
            Continuar al pago →
          </button>
        </div>
      </form>
    </div>
  )
}
