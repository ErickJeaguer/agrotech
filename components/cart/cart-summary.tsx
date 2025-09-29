"use client"

interface CartSummaryProps {
  subtotal: number
  shippingCost: number
  total: number
  onCheckout: () => void
  isLoading: boolean
}

export function CartSummary({ subtotal, shippingCost, total, onCheckout, isLoading }: CartSummaryProps) {
  return (
    <div className="bg-white rounded-2xl shadow-agrotech p-6 sticky top-8">
      <h3 className="text-xl font-bold text-primary mb-6">Resumen del pedido</h3>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between">
          <span className="text-text-medium">Subtotal:</span>
          <span className="font-semibold text-text-dark">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-text-medium">Envío:</span>
          <span className="font-semibold text-text-dark">
            {shippingCost === 0 ? <span className="text-green-600">Gratis</span> : `$${shippingCost.toFixed(2)}`}
          </span>
        </div>

        {subtotal < 100 && shippingCost > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              💡 Agrega ${(100 - subtotal).toFixed(2)} más para obtener envío gratuito
            </p>
          </div>
        )}

        <div className="border-t border-border pt-4">
          <div className="flex justify-between text-lg">
            <span className="font-bold text-text-dark">Total:</span>
            <span className="font-bold text-primary text-xl">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <button
        onClick={onCheckout}
        disabled={isLoading}
        className="w-full gradient-primary text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Procesando..." : "Proceder al pago"}
      </button>

      {/* Security Badge */}
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-text-medium">
          <span>🔒</span>
          <span>Pago seguro y protegido</span>
        </div>
      </div>
    </div>
  )
}
