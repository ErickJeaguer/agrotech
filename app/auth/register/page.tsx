"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    docType: "",
    docNumber: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[\d\s\-+()]+$/
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})

    // Validation
    const newErrors: { [key: string]: string } = {}

    if (!formData.name.trim()) newErrors.name = "El nombre completo es requerido"
    if (!formData.email.trim()) {
      newErrors.email = "El correo electrónico es requerido"
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Ingrese un correo electrónico válido"
    }
    if (!formData.docType) newErrors.docType = "Seleccione un tipo de documento"
    if (!formData.docNumber.trim()) newErrors.docNumber = "El número de documento es requerido"
    if (!formData.phone.trim()) {
      newErrors.phone = "El teléfono es requerido"
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Ingrese un número de teléfono válido"
    }
    if (!formData.password) {
      newErrors.password = "La contraseña es requerida"
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres"
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirme su contraseña"
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setIsLoading(false)
      return
    }

    setTimeout(() => {
      console.log("Registration attempt:", formData)

      // Save user data to localStorage so it appears in profile
      const userData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        docType: formData.docType,
        docNumber: formData.docNumber,
        location: "Ecuador", // Default location
        memberSince: new Date().getFullYear().toString(),
        verified: false,
      }

      localStorage.setItem("userData", JSON.stringify(userData))

      router.push("/auth/role-selection")
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center container-padding">
      <div className="w-full max-w-lg animate-fade-in">
        <div className="text-center mb-6 sm:mb-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 gradient-primary rounded-2xl flex items-center justify-center">
            <span className="text-xl sm:text-2xl text-white font-bold">AG</span>
          </div>
        </div>

        <div className="bg-white card-spacing rounded-3xl shadow-agrotech border border-border-light">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="header-responsive text-primary mb-2">Crear Cuenta</h2>
            <p className="text-text-medium text-sm sm:text-base">Únete a la revolución agrícola</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-text-dark mb-2">
                Nombre completo
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Tu nombre completo"
                className={`form-input w-full transition-all duration-300 ${
                  errors.name
                    ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                    : "border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10"
                } focus:outline-none focus:-translate-y-1`}
              />
              {errors.name && (
                <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-text-dark mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="tu@email.com"
                className={`form-input w-full transition-all duration-300 ${
                  errors.email
                    ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                    : "border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10"
                } focus:outline-none focus:-translate-y-1`}
              />
              {errors.email && (
                <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="docType" className="block text-sm font-semibold text-text-dark mb-2">
                  Tipo de documento
                </label>
                <select
                  id="docType"
                  value={formData.docType}
                  onChange={(e) => setFormData({ ...formData, docType: e.target.value })}
                  className={`form-input w-full transition-all duration-300 ${
                    errors.docType
                      ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                      : "border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10"
                  } focus:outline-none focus:-translate-y-1`}
                >
                  <option value="">Seleccionar tipo</option>
                  <option value="cedula">Cédula de Ciudadanía</option>
                  <option value="pasaporte">Pasaporte</option>
                </select>
                {errors.docType && (
                  <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                    {errors.docType}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="docNumber" className="block text-sm font-semibold text-text-dark mb-2">
                  Número de documento
                </label>
                <input
                  type="text"
                  id="docNumber"
                  value={formData.docNumber}
                  onChange={(e) => setFormData({ ...formData, docNumber: e.target.value })}
                  placeholder="120456789"
                  className={`form-input w-full transition-all duration-300 ${
                    errors.docNumber
                      ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                      : "border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10"
                  } focus:outline-none focus:-translate-y-1`}
                />
                {errors.docNumber && (
                  <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                    {errors.docNumber}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-text-dark mb-2">
                Teléfono
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+593 300 123 4567"
                className={`form-input w-full transition-all duration-300 ${
                  errors.phone
                    ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                    : "border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10"
                } focus:outline-none focus:-translate-y-1`}
              />
              {errors.phone && (
                <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-text-dark mb-2">
                  Contraseña
                </label>
                <input
                  type="password"
                  id="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Mínimo 6 caracteres"
                  className={`form-input w-full transition-all duration-300 ${
                    errors.password
                      ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                      : "border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10"
                  } focus:outline-none focus:-translate-y-1`}
                />
                {errors.password && (
                  <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-text-dark mb-2">
                  Confirmar contraseña
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="Repite tu contraseña"
                  className={`form-input w-full transition-all duration-300 ${
                    errors.confirmPassword
                      ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                      : "border-border-light focus:border-accent focus:ring-4 focus:ring-accent/10"
                  } focus:outline-none focus:-translate-y-1`}
                />
                {errors.confirmPassword && (
                  <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary gradient-primary text-white flex items-center justify-center gap-2 btn-shimmer hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed mt-6 sm:mt-8"
            >
              {isLoading ? "Creando cuenta..." : "Crear mi cuenta"}
              {!isLoading && <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>}
            </button>
          </form>

          <Link
            href="/"
            className="block w-full text-center mt-4 sm:mt-6 btn-primary bg-transparent text-text-medium border-2 border-border-light hover:bg-text-medium hover:text-white transition-all duration-300 hover:-translate-y-1"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
