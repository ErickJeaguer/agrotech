"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function NewProductPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    unit: "kg",
    stock: "",
    minStock: "",
    images: [] as string[],
    certifications: [] as string[],
    specifications: {
      variety: "",
      origin: "",
      harvestTime: "",
      shelfLife: "",
      packaging: "",
    },
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isLoading, setIsLoading] = useState(false)

  const categories = [
    { value: "bananos", label: "Bananos" },
    { value: "cacao", label: "Cacao" },
    { value: "cafe", label: "Café" },
    { value: "arroz", label: "Arroz" },
    { value: "maiz", label: "Maíz" },
    { value: "quinoa", label: "Quinoa" },
    { value: "platanos", label: "Plátanos" },
    { value: "otros", label: "Otros" },
  ]

  const units = [
    { value: "kg", label: "Kilogramos (kg)" },
    { value: "quintal", label: "Quintales" },
    { value: "ton", label: "Toneladas" },
    { value: "libra", label: "Libras" },
    { value: "saco", label: "Sacos" },
  ]

  const certificationOptions = [
    { value: "organico", label: "Orgánico" },
    { value: "comercio-justo", label: "Comercio Justo" },
    { value: "exportacion", label: "Listo para Exportación" },
    { value: "rainforest", label: "Rainforest Alliance" },
    { value: "global-gap", label: "GlobalGAP" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})

    // Basic validation
    const newErrors: { [key: string]: string } = {}

    if (!formData.name.trim()) newErrors.name = "El nombre del producto es requerido"
    if (!formData.category) newErrors.category = "Selecciona una categoría"
    if (!formData.description.trim()) newErrors.description = "La descripción es requerida"
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = "Ingresa un precio válido"
    if (!formData.stock || Number(formData.stock) < 0) newErrors.stock = "Ingresa un stock válido"
    if (!formData.minStock || Number(formData.minStock) < 0) newErrors.minStock = "Ingresa un stock mínimo válido"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setIsLoading(false)
      return
    }

    // Simulate product creation
    setTimeout(() => {
      console.log("Product created:", formData)
      router.push("/seller/products")
    }, 2000)
  }

  const handleChange = (field: string, value: string | string[]) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" })
    }
  }

  const handleSpecificationChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      specifications: { ...formData.specifications, [field]: value },
    })
  }

  const toggleCertification = (cert: string) => {
    const newCertifications = formData.certifications.includes(cert)
      ? formData.certifications.filter((c) => c !== cert)
      : [...formData.certifications, cert]
    handleChange("certifications", newCertifications)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      {/* Header */}
      <header className="bg-white shadow-agrotech border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/seller/products" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium">Agregar Producto</p>
              </div>
            </Link>

            <Link href="/seller/products" className="p-2 text-text-medium hover:text-primary transition-colors">
              <span className="text-2xl">✕</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-agrotech p-8">
          <h1 className="text-2xl font-bold text-primary mb-8">Agregar Nuevo Producto</h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-4">Información Básica</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Nombre del producto *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Ej: Banano Premium Orgánico"
                    className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                      errors.name ? "border-destructive" : "border-border focus:border-accent"
                    } focus:outline-none focus:-translate-y-1`}
                  />
                  {errors.name && <p className="mt-2 text-sm text-destructive">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Categoría *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleChange("category", e.target.value)}
                    className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                      errors.category ? "border-destructive" : "border-border focus:border-accent"
                    } focus:outline-none focus:-translate-y-1`}
                  >
                    <option value="">Seleccionar categoría</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  {errors.category && <p className="mt-2 text-sm text-destructive">{errors.category}</p>}
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-semibold text-text-dark mb-2">Descripción *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Describe tu producto, sus características y beneficios..."
                  rows={4}
                  className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                    errors.description ? "border-destructive" : "border-border focus:border-accent"
                  } focus:outline-none focus:-translate-y-1`}
                />
                {errors.description && <p className="mt-2 text-sm text-destructive">{errors.description}</p>}
              </div>
            </div>

            {/* Pricing and Inventory */}
            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-4">Precio e Inventario</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Precio *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={(e) => handleChange("price", e.target.value)}
                    placeholder="0.00"
                    className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                      errors.price ? "border-destructive" : "border-border focus:border-accent"
                    } focus:outline-none focus:-translate-y-1`}
                  />
                  {errors.price && <p className="mt-2 text-sm text-destructive">{errors.price}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Unidad *</label>
                  <select
                    value={formData.unit}
                    onChange={(e) => handleChange("unit", e.target.value)}
                    className="w-full p-4 border-2 border-border rounded-xl text-base transition-all duration-300 focus:border-accent focus:outline-none focus:-translate-y-1"
                  >
                    {units.map((unit) => (
                      <option key={unit.value} value={unit.value}>
                        {unit.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Stock actual *</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.stock}
                    onChange={(e) => handleChange("stock", e.target.value)}
                    placeholder="0"
                    className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                      errors.stock ? "border-destructive" : "border-border focus:border-accent"
                    } focus:outline-none focus:-translate-y-1`}
                  />
                  {errors.stock && <p className="mt-2 text-sm text-destructive">{errors.stock}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Stock mínimo *</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.minStock}
                    onChange={(e) => handleChange("minStock", e.target.value)}
                    placeholder="0"
                    className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                      errors.minStock ? "border-destructive" : "border-border focus:border-accent"
                    } focus:outline-none focus:-translate-y-1`}
                  />
                  {errors.minStock && <p className="mt-2 text-sm text-destructive">{errors.minStock}</p>}
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-4">Certificaciones</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {certificationOptions.map((cert) => (
                  <label key={cert.value} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.certifications.includes(cert.value)}
                      onChange={() => toggleCertification(cert.value)}
                      className="w-5 h-5 text-primary border-2 border-border rounded focus:ring-accent"
                    />
                    <span className="text-text-dark">{cert.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-4">Especificaciones</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Variedad</label>
                  <input
                    type="text"
                    value={formData.specifications.variety}
                    onChange={(e) => handleSpecificationChange("variety", e.target.value)}
                    placeholder="Ej: Cavendish"
                    className="w-full p-4 border-2 border-border rounded-xl text-base transition-all duration-300 focus:border-accent focus:outline-none focus:-translate-y-1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Origen</label>
                  <input
                    type="text"
                    value={formData.specifications.origin}
                    onChange={(e) => handleSpecificationChange("origin", e.target.value)}
                    placeholder="Ej: Ecuador"
                    className="w-full p-4 border-2 border-border rounded-xl text-base transition-all duration-300 focus:border-accent focus:outline-none focus:-translate-y-1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Tiempo de cosecha</label>
                  <input
                    type="text"
                    value={formData.specifications.harvestTime}
                    onChange={(e) => handleSpecificationChange("harvestTime", e.target.value)}
                    placeholder="Ej: Todo el año"
                    className="w-full p-4 border-2 border-border rounded-xl text-base transition-all duration-300 focus:border-accent focus:outline-none focus:-translate-y-1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">Vida útil</label>
                  <input
                    type="text"
                    value={formData.specifications.shelfLife}
                    onChange={(e) => handleSpecificationChange("shelfLife", e.target.value)}
                    placeholder="Ej: 7-10 días"
                    className="w-full p-4 border-2 border-border rounded-xl text-base transition-all duration-300 focus:border-accent focus:outline-none focus:-translate-y-1"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-text-dark mb-2">Empaque</label>
                  <input
                    type="text"
                    value={formData.specifications.packaging}
                    onChange={(e) => handleSpecificationChange("packaging", e.target.value)}
                    placeholder="Ej: Cajas de 18 kg"
                    className="w-full p-4 border-2 border-border rounded-xl text-base transition-all duration-300 focus:border-accent focus:outline-none focus:-translate-y-1"
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6">
              <Link
                href="/seller/products"
                className="px-6 py-3 border-2 border-border text-text-medium rounded-xl font-semibold hover:bg-text-medium hover:text-white transition-all duration-300"
              >
                Cancelar
              </Link>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 gradient-primary text-white py-3 px-6 rounded-xl font-semibold text-lg hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Creando producto..." : "Crear producto"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
