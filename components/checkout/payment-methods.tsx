"use client"

import type React from "react"

import { useState } from "react"

interface PaymentMethodsProps {
  formData: any
  setFormData: (data: any) => void
  onNext: () => void
  onBack: () => void
}

export function PaymentMethods({ formData, setFormData, onNext, onBack }: PaymentMethodsProps) {
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  const paymentOptions = [
    {
      id: "card",
      name: "Tarjeta de crédito/débito",
      icon: "💳",
      description: "Visa, Mastercard, American Express",
    },
    {
      id: "paypal",
      name: "PayPal",
      icon: "🅿️",
      description: "Paga con tu cuenta PayPal",
    },
    {
      id: "mercadopago",
      name: "MercadoPago",
      icon: "💰",
      description: "Pago seguro con MercadoPago",
    },
    {
      id: "transfer",
      name: "Transferencia bancaria",
      icon: "🏦",
      description: "Transferencia directa a cuenta bancaria",
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: { [key: string]: string } = {}

    if (!formData.paymentMethod) {
      newErrors.paymentMethod = "Selecciona un método de pago"
    }

    if (formData.paymentMethod === "card") {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = "Número de tarjeta requerido"
      if (!formData.expiryDate.trim()) newErrors.expiryDate = "Fecha de vencimiento requerida"
      if (!formData.cvv.trim()) newErrors.cvv = "CVV requerido"
      if (!formData.cardName.trim()) newErrors.cardName = "Nombre en la tarjeta requerido"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onNext()
  }

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" })
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-primary mb-6">Método de pago</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Payment Method Selection */}
        <div className="space-y-4">
          <h3 className="font-semibold text-text-dark">Selecciona tu método de pago</h3>
          {paymentOptions.map((option) => (
            <label
              key={option.id}
              className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all hover:-translate-y-1 ${
                formData.paymentMethod === option.id
                  ? "border-primary bg-light-green"
                  : "border-border hover:border-accent"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={option.id}
                checked={formData.paymentMethod === option.id}
                onChange={(e) => handleChange("paymentMethod", e.target.value)}
                className="sr-only"
              />
              <span className="text-2xl">{option.icon}</span>
              <div className="flex-1">
                <div className="font-semibold text-text-dark">{option.name}</div>
                <div className="text-sm text-text-medium">{option.description}</div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 transition-colors ${
                  formData.paymentMethod === option.id ? "border-primary bg-primary" : "border-border"
                }`}
              >
                {formData.paymentMethod === option.id && (
                  <div className="w-full h-full rounded-full bg-white scale-50"></div>
                )}
              </div>
            </label>
          ))}
          {errors.paymentMethod && <p className="text-sm text-destructive">{errors.paymentMethod}</p>}
        </div>

        {/* Card Details Form */}
        {formData.paymentMethod === "card" && (
          <div className="bg-gray-50 rounded-xl p-6 space-y-4">
            <h4 className="font-semibold text-text-dark">Detalles de la tarjeta</h4>

            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">Número de tarjeta *</label>
              <input
                type="text"
                value={formData.cardNumber}
                onChange={(e) => handleChange("cardNumber", e.target.value)}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                  errors.cardNumber
                    ? "border-destructive focus:border-destructive"
                    : "border-border focus:border-accent"
                } focus:outline-none focus:-translate-y-1`}
              />
              {errors.cardNumber && <p className="mt-2 text-sm text-destructive">{errors.cardNumber}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">Fecha de vencimiento *</label>
                <input
                  type="text"
                  value={formData.expiryDate}
                  onChange={(e) => handleChange("expiryDate", e.target.value)}
                  placeholder="MM/AA"
                  maxLength={5}
                  className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                    errors.expiryDate
                      ? "border-destructive focus:border-destructive"
                      : "border-border focus:border-accent"
                  } focus:outline-none focus:-translate-y-1`}
                />
                {errors.expiryDate && <p className="mt-2 text-sm text-destructive">{errors.expiryDate}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-dark mb-2">CVV *</label>
                <input
                  type="text"
                  value={formData.cvv}
                  onChange={(e) => handleChange("cvv", e.target.value)}
                  placeholder="123"
                  maxLength={4}
                  className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                    errors.cvv ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
                  } focus:outline-none focus:-translate-y-1`}
                />
                {errors.cvv && <p className="mt-2 text-sm text-destructive">{errors.cvv}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-text-dark mb-2">Nombre en la tarjeta *</label>
              <input
                type="text"
                value={formData.cardName}
                onChange={(e) => handleChange("cardName", e.target.value)}
                placeholder="Como aparece en la tarjeta"
                className={`w-full p-4 border-2 rounded-xl text-base transition-all duration-300 ${
                  errors.cardName ? "border-destructive focus:border-destructive" : "border-border focus:border-accent"
                } focus:outline-none focus:-translate-y-1`}
              />
              {errors.cardName && <p className="mt-2 text-sm text-destructive">{errors.cardName}</p>}
            </div>
          </div>
        )}

        {/* Other Payment Method Info */}
        {formData.paymentMethod === "transfer" && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h4 className="font-semibold text-blue-800 mb-3">Información para transferencia</h4>
            <div className="space-y-2 text-sm text-blue-700">
              <p>
                <strong>Banco:</strong> Banco Pichincha
              </p>
              <p>
                <strong>Cuenta:</strong> 2100123456
              </p>
              <p>
                <strong>Beneficiario:</strong> AGROTECH S.A.
              </p>
              <p>
                <strong>RUC:</strong> 1792345678001
              </p>
            </div>
            <p className="text-sm text-blue-600 mt-4">
              💡 Después de realizar la transferencia, envía el comprobante por WhatsApp al +593 99 123 4567
            </p>
          </div>
        )}

        {(formData.paymentMethod === "paypal" || formData.paymentMethod === "mercadopago") && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <p className="text-green-800">
              Serás redirigido a {formData.paymentMethod === "paypal" ? "PayPal" : "MercadoPago"} para completar el pago
              de forma segura.
            </p>
          </div>
        )}

        <div className="flex gap-4 pt-6">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-3 border-2 border-border text-text-medium rounded-xl font-semibold hover:bg-text-medium hover:text-white transition-all duration-300"
          >
            ← Atrás
          </button>
          <button
            type="submit"
            className="flex-1 gradient-primary text-white py-3 px-6 rounded-xl font-semibold text-lg hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
          >
            Revisar pedido →
          </button>
        </div>
      </form>
    </div>
  )
}
