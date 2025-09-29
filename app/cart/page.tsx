"use client"

import { useState } from "react"
import Link from "next/link"
import { CartItem } from "@/components/cart/cart-item"
import { CartSummary } from "@/components/cart/cart-summary"

// Mock cart data
const mockCartItems = [
  {
    id: 1,
    productId: 1,
    name: "Banano Premium Orgánico",
    price: 2.5,
    unit: "kg",
    quantity: 25,
    image: "/organic-bananas.png",
    seller: "Finca Los Andes",
    location: "Machala, El Oro",
    stock: 500,
    minOrder: 10,
  },
  {
    id: 2,
    productId: 2,
    name: "Cacao Nacional Fino",
    price: 8.75,
    unit: "kg",
    quantity: 15,
    image: "/premium-cacao-beans.jpg",
    seller: "Cooperativa Cacaotera",
    location: "Guayaquil, Guayas",
    stock: 200,
    minOrder: 5,
  },
  {
    id: 3,
    productId: 5,
    name: "Café Arábica Especial",
    price: 12.5,
    unit: "kg",
    quantity: 8,
    image: "/arabica-coffee-beans.png",
    seller: "Café de Altura",
    location: "Loja, Loja",
    stock: 150,
    minOrder: 2,
  },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(mockCartItems)
  const [isLoading, setIsLoading] = useState(false)

  const updateQuantity = (id: number, newQuantity: number) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: Math.max(item.minOrder, newQuantity) } : item)),
    )
  }

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingCost = subtotal > 100 ? 0 : 15 // Free shipping over $100
  const total = subtotal + shippingCost

  const proceedToCheckout = () => {
    setIsLoading(true)
    // Simulate processing
    setTimeout(() => {
      window.location.href = "/checkout"
    }, 1000)
  }

  if (cartItems.length === 0) {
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
                  <p className="text-sm text-text-medium">Carrito de Compras</p>
                </div>
              </Link>

              <Link href="/profile" className="p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">👤</span>
              </Link>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-2xl shadow-agrotech p-12">
            <div className="text-6xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-text-dark mb-4">Tu carrito está vacío</h2>
            <p className="text-text-medium mb-8">
              Explora nuestro marketplace y encuentra los mejores productos agrícolas
            </p>
            <Link
              href="/marketplace"
              className="inline-block gradient-primary text-white py-4 px-8 rounded-xl font-semibold text-lg hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
            >
              Explorar productos
            </Link>
          </div>
        </div>
      </div>
    )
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
                <p className="text-sm text-text-medium">Carrito de Compras</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <span className="text-text-medium">
                {cartItems.length} {cartItems.length === 1 ? "producto" : "productos"}
              </span>
              <Link href="/profile" className="p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">👤</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-agrotech p-6">
              <h2 className="text-2xl font-bold text-primary mb-6">Productos en tu carrito</h2>

              <div className="space-y-6">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} onUpdateQuantity={updateQuantity} onRemove={removeItem} />
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <Link
                  href="/marketplace"
                  className="inline-flex items-center gap-2 text-primary hover:text-secondary-green transition-colors"
                >
                  <span>←</span>
                  Continuar comprando
                </Link>
              </div>
            </div>
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <CartSummary
              subtotal={subtotal}
              shippingCost={shippingCost}
              total={total}
              onCheckout={proceedToCheckout}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
