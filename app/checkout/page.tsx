"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckoutForm } from "@/components/checkout/checkout-form"
import { OrderSummary } from "@/components/checkout/order-summary"
import { PaymentMethods } from "@/components/checkout/payment-methods"
import ShippingCalculator from "@/components/shipping/shipping-calculator"

// Mock order data
const mockOrder = {
  items: [
    {
      id: 1,
      name: "Banano Premium Orgánico",
      price: 2.5,
      quantity: 25,
      unit: "kg",
      seller: "Finca Los Andes",
    },
    {
      id: 2,
      name: "Cacao Nacional Fino",
      price: 8.75,
      quantity: 15,
      unit: "kg",
      seller: "Cooperativa Cacaotera",
    },
    {
      id: 3,
      name: "Café Arábica Especial",
      price: 12.5,
      quantity: 8,
      unit: "kg",
      seller: "Café de Altura",
    },
  ],
  subtotal: 293.75,
  shippingCost: 0,
  total: 293.75,
}

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Shipping info
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    selectedLocation: null,
    // Payment info
    paymentMethod: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedShipping, setSelectedShipping] = useState(null)
  const [orderTotal, setOrderTotal] = useState(mockOrder.total)

  const steps = [
    { id: 1, name: "Información de envío", icon: "📦" },
    { id: 2, name: "Método de pago", icon: "💳" },
    { id: 3, name: "Confirmación", icon: "✅" },
  ]

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsProcessing(true)

    try {
      const paymentData = {
        paymentMethod: formData.paymentMethod,
        amount: orderTotal,
        currency: "COP",
        orderDetails: {
          items: mockOrder.items,
          shipping: selectedShipping,
          customer: {
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            province: formData.province,
          },
        },
      }

      const response = await fetch("/api/payments/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentData),
      })

      const result = await response.json()

      if (result.success) {
        // Store transaction details for success page
        localStorage.setItem("transactionResult", JSON.stringify(result))
        window.location.href = "/checkout/success"
      } else {
        throw new Error("Payment failed")
      }
    } catch (error) {
      console.error("Payment error:", error)
      alert("Error procesando el pago. Por favor intenta nuevamente.")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleShippingSelect = (shippingOption) => {
    setSelectedShipping(shippingOption)
    setOrderTotal(mockOrder.subtotal + shippingOption.price)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      {/* Header */}
      <header className="bg-white shadow-agrotech border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/cart" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium">Finalizar Compra</p>
              </div>
            </Link>

            <div className="flex items-center gap-2 text-sm text-text-medium">
              <span>🔒</span>
              <span>Checkout seguro</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all ${
                    currentStep >= step.id
                      ? "bg-primary text-white"
                      : currentStep === step.id - 1
                        ? "bg-light-green text-primary"
                        : "bg-gray-100 text-text-medium"
                  }`}
                >
                  <span className="text-xl">{step.icon}</span>
                  <span className="font-semibold">{step.name}</span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 h-1 mx-4 transition-colors ${
                      currentStep > step.id ? "bg-primary" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-agrotech p-8">
              {currentStep === 1 && (
                <div className="space-y-8">
                  <CheckoutForm formData={formData} setFormData={setFormData} onNext={handleNext} />

                  {formData.selectedLocation && (
                    <div className="border-t pt-8">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Calcular Envío</h3>
                      <ShippingCalculator
                        origin="Quito, Ecuador"
                        destination={formData.selectedLocation.name}
                        weight={mockOrder.items.reduce((total, item) => total + item.quantity, 0)}
                        onShippingSelect={handleShippingSelect}
                      />
                    </div>
                  )}
                </div>
              )}

              {currentStep === 2 && (
                <PaymentMethods formData={formData} setFormData={setFormData} onNext={handleNext} onBack={handleBack} />
              )}

              {currentStep === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-6">Confirmar pedido</h2>

                  {/* Shipping Info Summary */}
                  <div className="bg-light-green rounded-xl p-6 mb-6">
                    <h3 className="font-bold text-text-dark mb-4">Información de envío</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-semibold">{formData.fullName}</p>
                        <p>{formData.email}</p>
                        <p>{formData.phone}</p>
                      </div>
                      <div>
                        <p>{formData.address}</p>
                        <p>
                          {formData.city}, {formData.province}
                        </p>
                        <p>{formData.postalCode}</p>
                      </div>
                    </div>
                    {selectedShipping && (
                      <div className="mt-4 pt-4 border-t border-green-200">
                        <p className="font-semibold text-gray-900">Método de envío:</p>
                        <p className="text-sm text-gray-600">
                          {selectedShipping.name} - ${selectedShipping.price.toLocaleString()} COP
                        </p>
                        <p className="text-sm text-gray-500">{selectedShipping.estimatedDays}</p>
                      </div>
                    )}
                  </div>

                  {/* Payment Method Summary */}
                  <div className="bg-blue-50 rounded-xl p-6 mb-6">
                    <h3 className="font-bold text-text-dark mb-4">Método de pago</h3>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">
                        {formData.paymentMethod === "card"
                          ? "💳"
                          : formData.paymentMethod === "paypal"
                            ? "🅿️"
                            : formData.paymentMethod === "transfer"
                              ? "🏦"
                              : "💰"}
                      </span>
                      <span className="font-semibold">
                        {formData.paymentMethod === "card"
                          ? `Tarjeta terminada en ${formData.cardNumber.slice(-4)}`
                          : formData.paymentMethod === "paypal"
                            ? "PayPal"
                            : formData.paymentMethod === "transfer"
                              ? "Transferencia bancaria"
                              : "MercadoPago"}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleBack}
                      className="px-6 py-3 border-2 border-border text-text-medium rounded-xl font-semibold hover:bg-text-medium hover:text-white transition-all duration-300"
                    >
                      ← Atrás
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={isProcessing}
                      className="flex-1 gradient-primary text-white py-3 px-6 rounded-xl font-semibold text-lg hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1 disabled:opacity-50"
                    >
                      {isProcessing ? "Procesando pago..." : `Confirmar y pagar $${orderTotal.toLocaleString()} COP`}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary order={{ ...mockOrder, shippingCost: selectedShipping?.price || 0, total: orderTotal }} />
          </div>
        </div>
      </div>
    </div>
  )
}
