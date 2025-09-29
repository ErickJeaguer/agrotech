"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"

interface Product {
  id: number
  name: string
  category: string
  price: number
  unit: string
  image: string
  seller: string
  location: string
  rating: number
  reviews: number
  stock: number
  certifications: string[]
  description: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false)

  const getCertificationBadge = (cert: string) => {
    const badges = {
      orgánico: { label: "Orgánico", color: "bg-green-100 text-green-800" },
      "comercio-justo": { label: "Comercio Justo", color: "bg-blue-100 text-blue-800" },
      exportación: { label: "Exportación", color: "bg-purple-100 text-purple-800" },
    }
    return badges[cert as keyof typeof badges] || { label: cert, color: "bg-gray-100 text-gray-800" }
  }

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    // Add to cart logic here
    console.log("Added to cart:", product.name)
  }

  return (
    <div className="bg-white rounded-2xl shadow-agrotech hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1 overflow-hidden group w-full">
      <Link href={`/marketplace/product/${product.id}`}>
        <div className="relative">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <button
            onClick={(e) => {
              e.preventDefault()
              setIsLiked(!isLiked)
            }}
            className={`absolute top-2 sm:top-3 right-2 sm:right-3 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              isLiked ? "bg-red-500 text-white" : "bg-white/90 text-text-medium hover:bg-white hover:text-red-500"
            }`}
          >
            <span className="text-sm sm:text-lg">{isLiked ? "❤️" : "🤍"}</span>
          </button>

          {product.stock < 100 && (
            <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-orange-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
              Pocas unidades
            </div>
          )}
        </div>

        <div className="p-4 sm:p-6">
          {product.certifications.length > 0 && (
            <div className="flex flex-wrap gap-1 sm:gap-2 mb-3">
              {product.certifications.map((cert) => {
                const badge = getCertificationBadge(cert)
                return (
                  <span key={cert} className={`px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}>
                    {badge.label}
                  </span>
                )
              })}
            </div>
          )}

          <h3 className="text-base sm:text-lg font-bold text-text-dark mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className="text-xs sm:text-sm text-text-medium">por</span>
            <span className="text-xs sm:text-sm font-semibold text-primary truncate">{product.seller}</span>
          </div>

          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className="text-sm">📍</span>
            <span className="text-xs sm:text-sm text-text-medium truncate">{product.location}</span>
          </div>

          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-xs sm:text-sm ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
                >
                  ⭐
                </span>
              ))}
            </div>
            <span className="text-xs sm:text-sm font-semibold text-text-dark">{product.rating}</span>
            <span className="text-xs text-text-medium hidden sm:inline">({product.reviews} reseñas)</span>
          </div>

          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div>
              <span className="text-lg sm:text-2xl font-bold text-primary">${product.price}</span>
              <span className="text-xs sm:text-sm text-text-medium ml-1">/ {product.unit}</span>
            </div>
            <div className="text-xs sm:text-sm text-text-medium">
              <span className="hidden sm:inline">Stock: </span>
              {product.stock} {product.unit}
            </div>
          </div>

          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={addToCart}
              className="flex-1 gradient-primary text-white py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-semibold text-sm sm:text-base hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
            >
              <span className="hidden sm:inline">Agregar al carrito</span>
              <span className="sm:hidden">Agregar</span>
            </button>
            <Link
              href={`/chat/${product.seller.toLowerCase().replace(/\s+/g, "-")}`}
              className="px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1 flex items-center justify-center"
            >
              💬
            </Link>
          </div>
        </div>
      </Link>
    </div>
  )
}
