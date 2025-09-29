"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock product data (in real app, this would come from API)
const mockProduct = {
  id: 1,
  name: "Banano Premium Orgánico",
  category: "bananos",
  price: 2.5,
  unit: "kg",
  images: ["/organic-bananas-bunch.jpg", "/banana-plantation.jpg", "/organic-certification-seal.png"],
  seller: {
    name: "Finca Los Andes",
    logo: "/farm-logo.png",
    location: "Machala, El Oro",
    rating: 4.8,
    reviews: 124,
    verified: true,
    memberSince: "2020",
  },
  rating: 4.8,
  reviews: 124,
  stock: 500,
  minOrder: 10,
  certifications: ["orgánico", "comercio-justo"],
  description:
    "Bananos orgánicos de primera calidad, cultivados sin pesticidas en las fértiles tierras de El Oro. Nuestros bananos son cosechados en el punto perfecto de maduración para garantizar el mejor sabor y calidad nutricional.",
  specifications: {
    Variedad: "Cavendish",
    Origen: "Ecuador",
    Certificación: "Orgánico USDA",
    "Tiempo de cosecha": "Todo el año",
    "Vida útil": "7-10 días",
    Empaque: "Cajas de 18 kg",
  },
  shippingInfo: {
    freeShipping: true,
    estimatedDays: "2-3 días",
    shippingCost: 0,
  },
}

const mockReviews = [
  {
    id: 1,
    user: "María González",
    rating: 5,
    date: "2024-01-15",
    comment: "Excelente calidad, bananos muy frescos y dulces. Llegaron en perfecto estado.",
    verified: true,
  },
  {
    id: 2,
    user: "Carlos Mendoza",
    rating: 4,
    date: "2024-01-10",
    comment: "Muy buenos bananos, aunque el empaque podría mejorar. El sabor es excepcional.",
    verified: true,
  },
  {
    id: 3,
    user: "Ana Rodríguez",
    rating: 5,
    date: "2024-01-08",
    comment: "Primera vez comprando aquí y quedé muy satisfecha. Definitivamente volveré a comprar.",
    verified: true,
  },
]

export default function ProductDetailPage() {
  const params = useParams()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(10)
  const [activeTab, setActiveTab] = useState("descripcion")

  const getCertificationBadge = (cert: string) => {
    const badges = {
      orgánico: { label: "Orgánico", color: "bg-green-100 text-green-800" },
      "comercio-justo": { label: "Comercio Justo", color: "bg-blue-100 text-blue-800" },
      exportación: { label: "Exportación", color: "bg-purple-100 text-purple-800" },
    }
    return badges[cert as keyof typeof badges] || { label: cert, color: "bg-gray-100 text-gray-800" }
  }

  const addToCart = () => {
    console.log("Added to cart:", { product: mockProduct.name, quantity })
  }

  const contactSeller = () => {
    console.log("Contact seller:", mockProduct.seller.name)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      {/* Header */}
      <header className="bg-white shadow-agrotech border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/marketplace" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium">Marketplace Agrícola</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/cart" className="relative p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">🛒</span>
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </Link>
              <Link href="/profile" className="p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">👤</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center gap-2 text-sm text-text-medium">
            <Link href="/marketplace" className="hover:text-primary">
              Marketplace
            </Link>
            <span>›</span>
            <Link href={`/marketplace?category=${mockProduct.category}`} className="hover:text-primary">
              {mockProduct.category.charAt(0).toUpperCase() + mockProduct.category.slice(1)}
            </Link>
            <span>›</span>
            <span className="text-text-dark">{mockProduct.name}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div>
            <div className="bg-white rounded-2xl shadow-agrotech p-6 mb-4">
              <img
                src={mockProduct.images[selectedImage] || "/placeholder.svg"}
                alt={mockProduct.name}
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            <div className="flex gap-3">
              {mockProduct.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === index ? "border-primary" : "border-border hover:border-accent"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${mockProduct.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-white rounded-2xl shadow-agrotech p-8">
              {/* Certifications */}
              {mockProduct.certifications.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {mockProduct.certifications.map((cert) => {
                    const badge = getCertificationBadge(cert)
                    return (
                      <span key={cert} className={`px-3 py-1 rounded-full text-sm font-medium ${badge.color}`}>
                        {badge.label}
                      </span>
                    )
                  })}
                </div>
              )}

              <h1 className="text-3xl font-bold text-text-dark mb-4">{mockProduct.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${i < Math.floor(mockProduct.rating) ? "text-yellow-400" : "text-gray-300"}`}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
                <span className="font-semibold text-text-dark">{mockProduct.rating}</span>
                <span className="text-text-medium">({mockProduct.reviews} reseñas)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">${mockProduct.price}</span>
                  <span className="text-lg text-text-medium">/ {mockProduct.unit}</span>
                </div>
                <p className="text-sm text-text-medium mt-1">
                  Pedido mínimo: {mockProduct.minOrder} {mockProduct.unit}
                </p>
              </div>

              {/* Seller Info */}
              <div className="bg-light-green rounded-xl p-4 mb-6">
                <div className="flex items-center gap-4">
                  <img
                    src={mockProduct.seller.logo || "/placeholder.svg"}
                    alt={mockProduct.seller.name}
                    className="w-12 h-12 rounded-xl"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-text-dark">{mockProduct.seller.name}</h3>
                      {mockProduct.seller.verified && <span className="text-green-500 text-sm">✓ Verificado</span>}
                    </div>
                    <p className="text-sm text-text-medium">📍 {mockProduct.seller.location}</p>
                    <p className="text-sm text-text-medium">Miembro desde {mockProduct.seller.memberSince}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="font-semibold">{mockProduct.seller.rating}</span>
                    </div>
                    <p className="text-sm text-text-medium">{mockProduct.seller.reviews} reseñas</p>
                  </div>
                </div>
              </div>

              {/* Quantity and Actions */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">
                    Cantidad ({mockProduct.unit})
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(mockProduct.minOrder, quantity - 1))}
                      className="w-10 h-10 border-2 border-border rounded-lg flex items-center justify-center hover:border-accent transition-colors"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min={mockProduct.minOrder}
                      max={mockProduct.stock}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(mockProduct.minOrder, Number(e.target.value)))}
                      className="w-20 p-2 border-2 border-border rounded-lg text-center focus:border-accent focus:outline-none"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(mockProduct.stock, quantity + 1))}
                      className="w-10 h-10 border-2 border-border rounded-lg flex items-center justify-center hover:border-accent transition-colors"
                    >
                      +
                    </button>
                    <span className="text-sm text-text-medium">
                      Stock disponible: {mockProduct.stock} {mockProduct.unit}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={addToCart}
                    className="flex-1 gradient-primary text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
                  >
                    Agregar al carrito - ${(mockProduct.price * quantity).toFixed(2)}
                  </button>
                  <button
                    onClick={contactSeller}
                    className="px-6 py-4 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
                  >
                    💬 Contactar
                  </button>
                </div>

                {/* Shipping Info */}
                {mockProduct.shippingInfo.freeShipping && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <span className="text-green-600">🚚</span>
                      <span className="text-green-800 font-medium">Envío gratuito</span>
                    </div>
                    <p className="text-sm text-green-700 mt-1">
                      Entrega estimada: {mockProduct.shippingInfo.estimatedDays}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-2xl shadow-agrotech">
          <div className="border-b border-border">
            <div className="flex">
              {["descripcion", "especificaciones", "reseñas"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 font-semibold capitalize transition-colors ${
                    activeTab === tab ? "text-primary border-b-2 border-primary" : "text-text-medium hover:text-primary"
                  }`}
                >
                  {tab === "reseñas" ? `Reseñas (${mockProduct.reviews})` : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8">
            {activeTab === "descripcion" && (
              <div>
                <h3 className="text-xl font-bold text-text-dark mb-4">Descripción del producto</h3>
                <p className="text-text-medium leading-relaxed">{mockProduct.description}</p>
              </div>
            )}

            {activeTab === "especificaciones" && (
              <div>
                <h3 className="text-xl font-bold text-text-dark mb-4">Especificaciones</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(mockProduct.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-border">
                      <span className="font-medium text-text-dark">{key}:</span>
                      <span className="text-text-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "reseñas" && (
              <div>
                <h3 className="text-xl font-bold text-text-dark mb-6">Reseñas de compradores</h3>
                <div className="space-y-6">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="border-b border-border pb-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-text-dark">{review.user}</span>
                          {review.verified && (
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                              Compra verificada
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-text-medium">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-sm ${i < review.rating ? "text-yellow-400" : "text-gray-300"}`}
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                      <p className="text-text-medium">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
