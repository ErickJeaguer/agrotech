"use client"

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  unit: string
  seller: string
}

interface Order {
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  total: number
}

interface OrderSummaryProps {
  order: Order
}

export function OrderSummary({ order }: OrderSummaryProps) {
  return (
    <div className="bg-white rounded-2xl shadow-agrotech p-6 sticky top-8">
      <h3 className="text-xl font-bold text-primary mb-6">Resumen del pedido</h3>

      {/* Order Items */}
      <div className="space-y-4 mb-6">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 pb-4 border-b border-border">
            <div className="flex-1">
              <h4 className="font-semibold text-text-dark text-sm">{item.name}</h4>
              <p className="text-xs text-text-medium">por {item.seller}</p>
              <p className="text-xs text-text-medium">
                {item.quantity} {item.unit} × ${item.price}
              </p>
            </div>
            <div className="text-right">
              <span className="font-semibold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-text-medium">Subtotal:</span>
          <span className="font-semibold text-text-dark">${order.subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-text-medium">Envío:</span>
          <span className="font-semibold text-text-dark">
            {order.shippingCost === 0 ? (
              <span className="text-green-600">Gratis</span>
            ) : (
              `$${order.shippingCost.toFixed(2)}`
            )}
          </span>
        </div>

        <div className="border-t border-border pt-3">
          <div className="flex justify-between text-lg">
            <span className="font-bold text-text-dark">Total:</span>
            <span className="font-bold text-primary text-xl">${order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Security Info */}
      <div className="bg-light-green rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-green-600">🔒</span>
          <span className="font-semibold text-green-800">Pago seguro</span>
        </div>
        <p className="text-sm text-green-700">Tu información está protegida con encriptación SSL de 256 bits</p>
      </div>
    </div>
  )
}
