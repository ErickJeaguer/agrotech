"use client"

import Link from "next/link"

interface QuickActionsProps {
  userRole: string
}

export function QuickActions({ userRole }: QuickActionsProps) {
  const buyerActions = [
    {
      title: "Explorar productos",
      description: "Descubre nuevos productos agrícolas",
      icon: "🌾",
      href: "/marketplace",
      color: "bg-green-100 hover:bg-green-200 text-green-800",
    },
    {
      title: "Ver pedidos",
      description: "Revisa el estado de tus compras",
      icon: "📦",
      href: "/profile/orders",
      color: "bg-blue-100 hover:bg-blue-200 text-blue-800",
    },
    {
      title: "Mis favoritos",
      description: "Productos que te interesan",
      icon: "❤️",
      href: "/profile/favorites",
      color: "bg-red-100 hover:bg-red-200 text-red-800",
    },
    {
      title: "Soporte",
      description: "¿Necesitas ayuda? Contáctanos",
      icon: "💬",
      href: "/support",
      color: "bg-purple-100 hover:bg-purple-200 text-purple-800",
    },
  ]

  const sellerActions = [
    {
      title: "Agregar producto",
      description: "Publica un nuevo producto",
      icon: "➕",
      href: "/seller/products/new",
      color: "bg-green-100 hover:bg-green-200 text-green-800",
    },
    {
      title: "Gestionar inventario",
      description: "Actualiza stock y precios",
      icon: "📊",
      href: "/seller/inventory",
      color: "bg-blue-100 hover:bg-blue-200 text-blue-800",
    },
    {
      title: "Ver ventas",
      description: "Analiza tus estadísticas",
      icon: "💰",
      href: "/seller/sales",
      color: "bg-yellow-100 hover:bg-yellow-200 text-yellow-800",
    },
    {
      title: "Mensajes",
      description: "Chatea con compradores",
      icon: "💬",
      href: "/seller/messages",
      color: "bg-purple-100 hover:bg-purple-200 text-purple-800",
    },
  ]

  const actions = userRole === "vendedor" ? sellerActions : buyerActions

  return (
    <div className="bg-white rounded-2xl shadow-agrotech p-8">
      <h2 className="text-xl font-bold text-primary mb-6">Acciones rápidas</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <Link
            key={index}
            href={action.href}
            className={`p-6 rounded-xl transition-all duration-300 hover:-translate-y-1 ${action.color}`}
          >
            <div className="text-center">
              <div className="text-3xl mb-3">{action.icon}</div>
              <h3 className="font-semibold mb-2">{action.title}</h3>
              <p className="text-sm opacity-80">{action.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
