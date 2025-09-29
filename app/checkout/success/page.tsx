"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function CheckoutSuccessPage() {
  const [orderNumber] = useState(() =>
    Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, "0"),
  )
  const [transactionResult, setTransactionResult] = useState(null)

  useEffect(() => {
    const storedResult = localStorage.getItem("transactionResult")
    if (storedResult) {
      setTransactionResult(JSON.parse(storedResult))
      // Clear the stored result
      localStorage.removeItem("transactionResult")
    }

    // Clear cart after successful purchase
    // In a real app, this would be handled by the backend
    console.log("Order completed successfully")
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-agrotech p-12 text-center animate-fade-in">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <span className="text-4xl text-green-600">✅</span>
          </div>

          {/* Success Message */}
          <h1 className="text-3xl font-bold text-primary mb-4">¡Pedido confirmado!</h1>
          <p className="text-lg text-text-medium mb-8">
            Tu pedido ha sido procesado exitosamente y pronto recibirás un email de confirmación.
          </p>

          {/* Order Details */}
          <div className="bg-light-green rounded-xl p-6 mb-8">
            <h2 className="font-bold text-text-dark mb-4">Detalles del pedido</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-text-medium">Número de pedido:</p>
                <p className="font-bold text-primary text-lg">#{orderNumber}</p>
              </div>
              <div>
                <p className="text-text-medium">Fecha:</p>
                <p className="font-semibold">{new Date().toLocaleDateString("es-ES")}</p>
              </div>
              <div>
                <p className="text-text-medium">Total pagado:</p>
                <p className="font-bold text-primary text-lg">
                  ${transactionResult ? transactionResult.amount.toLocaleString() : "293.75"} COP
                </p>
              </div>
              <div>
                <p className="text-text-medium">Entrega estimada:</p>
                <p className="font-semibold">2-3 días hábiles</p>
              </div>
              {transactionResult && (
                <div className="md:col-span-2">
                  <p className="text-text-medium">ID de transacción:</p>
                  <p className="font-mono text-sm text-gray-600">{transactionResult.transactionId}</p>
                </div>
              )}
            </div>
          </div>

          {/* Payment Method Info */}
          {transactionResult && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-blue-800 mb-3">Información de pago</h3>
              <div className="text-sm text-blue-700">
                <p>Método: {transactionResult.paymentMethod}</p>
                <p>Estado: {transactionResult.status === "completed" ? "Completado" : "Pendiente"}</p>
                <p>Fecha: {new Date(transactionResult.timestamp).toLocaleString("es-ES")}</p>
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-blue-800 mb-3">¿Qué sigue?</h3>
            <div className="space-y-2 text-sm text-blue-700 text-left">
              <div className="flex items-center gap-3">
                <span className="text-blue-500">📧</span>
                <span>Recibirás un email de confirmación en los próximos minutos</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-500">📦</span>
                <span>Los vendedores prepararán tu pedido</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-500">🚚</span>
                <span>Te notificaremos cuando tu pedido esté en camino</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-500">⭐</span>
                <span>Podrás calificar tu experiencia después de recibir el pedido</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/profile/orders"
              className="flex-1 gradient-primary text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
            >
              Ver mis pedidos
            </Link>
            <Link
              href="/marketplace"
              className="flex-1 bg-white text-primary border-2 border-primary py-4 px-6 rounded-xl font-semibold text-lg hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
            >
              Seguir comprando
            </Link>
          </div>

          {/* Support Info */}
          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-sm text-text-medium">
              ¿Necesitas ayuda? Contáctanos por WhatsApp al{" "}
              <a href="https://wa.me/593991234567" className="text-primary font-semibold hover:underline">
                +593 99 123 4567
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
