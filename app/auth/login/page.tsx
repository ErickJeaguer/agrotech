"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})

    // Basic validation
    const newErrors: { [key: string]: string } = {}
    if (!formData.username.trim()) {
      newErrors.username = "El usuario es requerido"
    }
    if (!formData.password) {
      newErrors.password = "La contraseña es requerida"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setIsLoading(false)
      return
    }

    // Simulate login
    setTimeout(() => {
      console.log("Login attempt:", formData)
      // For demo purposes, redirect to marketplace
      router.push("/marketplace")
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-6 bg-white rounded-2xl flex items-center justify-center shadow-agrotech">
            <img src="/images/agrotech-logo.png" alt="AGROTECH Logo" className="w-16 h-16 object-contain" />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-agrotech border border-border">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-primary mb-2">Iniciar Sesión</h2>
            <p className="text-text-medium">Accede a tu cuenta AGROTECH</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-semibold text-text-dark mb-2">
                Usuario
              </label>
              <input
                type="text"
                id="username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="Ingresa tu usuario"
                className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                  errors.username
                    ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                    : "border-border focus:border-accent focus:ring-4 focus:ring-accent/10"
                } focus:outline-none focus:-translate-y-1`}
              />
              {errors.username && (
                <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                  {errors.username}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-text-dark mb-2">
                Contraseña
              </label>
              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Ingresa tu contraseña"
                className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                  errors.password
                    ? "border-destructive focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                    : "border-border focus:border-accent focus:ring-4 focus:ring-accent/10"
                } focus:outline-none focus:-translate-y-1`}
              />
              {errors.password && (
                <p className="mt-2 text-sm text-destructive bg-red-50 p-2 rounded-lg border-l-4 border-destructive">
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full gradient-primary text-white py-4 px-6 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 btn-shimmer hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed mt-8"
            >
              {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              {!isLoading && <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>}
            </button>
          </form>

          <Link
            href="/"
            className="block w-full text-center mt-6 py-3 px-4 bg-transparent text-text-medium border-2 border-border rounded-xl font-medium hover:bg-text-medium hover:text-white transition-all duration-300 hover:-translate-y-1"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
