"use client"

import Link from "next/link"

interface CartItemData {
  id: number
  productId: number
  name: string
  price: number
  unit: string
  quantity: number
  image: string
  seller: string
  location: string
  stock: number
  minOrder: number
}

interface CartItemProps {
  item: CartItemData
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemove: (id: number) => void
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= item.minOrder && newQuantity <= item.stock) {
      onUpdateQuantity(item.id, newQuantity)
    }
  }

  return (
    <div className="flex items-center gap-6 p-4 border border-border rounded-xl hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <Link href={`/marketplace/product/${item.productId}`}>
        <img
          src={item.image || "/placeholder.svg"}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-xl hover:scale-105 transition-transform cursor-pointer"
        />
      </Link>

      {/* Product Info */}
      <div className="flex-1">
        <Link
          href={`/marketplace/product/${item.productId}`}
          className="text-lg font-semibold text-text-dark hover:text-primary transition-colors"
        >
          {item.name}
        </Link>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm text-text-medium">por</span>
          <span className="text-sm font-medium text-primary">{item.seller}</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm">📍</span>
          <span className="text-sm text-text-medium">{item.location}</span>
        </div>
        <p className="text-sm text-text-medium mt-1">
          Mínimo: {item.minOrder} {item.unit} | Stock: {item.stock} {item.unit}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          disabled={item.quantity <= item.minOrder}
          className="w-8 h-8 border-2 border-border rounded-lg flex items-center justify-center hover:border-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          -
        </button>
        <input
          type="number"
          min={item.minOrder}
          max={item.stock}
          value={item.quantity}
          onChange={(e) => handleQuantityChange(Number(e.target.value))}
          className="w-16 p-2 border-2 border-border rounded-lg text-center focus:border-accent focus:outline-none"
        />
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          disabled={item.quantity >= item.stock}
          className="w-8 h-8 border-2 border-border rounded-lg flex items-center justify-center hover:border-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          +
        </button>
      </div>

      {/* Price */}
      <div className="text-right">
        <div className="text-lg font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</div>
        <div className="text-sm text-text-medium">
          ${item.price} / {item.unit}
        </div>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        className="p-2 text-text-light hover:text-red-500 transition-colors"
        title="Eliminar producto"
      >
        <span className="text-xl">🗑️</span>
      </button>
    </div>
  )
}
