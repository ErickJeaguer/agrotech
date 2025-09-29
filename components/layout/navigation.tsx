"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, ShoppingBag, MessageCircle, User, Settings, ShoppingCart, Search, Bell, Menu, X } from "lucide-react"

export default function Navigation() {
  const pathname = usePathname()
  const [cartCount] = useState(3)
  const [notificationCount] = useState(2)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Inicio", icon: Home },
    { href: "/marketplace", label: "Marketplace", icon: ShoppingBag },
    { href: "/chat", label: "Chat", icon: MessageCircle },
    { href: "/profile", label: "Perfil", icon: User },
    { href: "/settings", label: "Configuración", icon: Settings },
  ]

  return (
    <nav className="bg-white shadow-agrotech border-b border-border-light sticky top-0 z-50">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="logo-responsive flex items-center justify-center">
              <img src="/images/agrotech-logo.png" alt="AGROTECH Logo" className="w-10 h-10 object-contain" />
            </div>
            <span className="title-responsive text-primary hidden sm:block">AGROTECH</span>
          </Link>

          <div className="flex-1 max-w-lg mx-4 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-medium w-4 h-4" />
              <input type="text" placeholder="Buscar productos agrícolas..." className="form-input pl-10 pr-4" />
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-touch-target space-x-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                    isActive
                      ? "text-primary bg-light-green shadow-agrotech"
                      : "text-text-medium hover:text-primary hover:bg-light-green"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium hidden xl:inline">{item.label}</span>
                </Link>
              )
            })}
          </div>

          <div className="flex items-center space-x-1">
            {/* Cart with 44x44px touch target */}
            <Link
              href="/cart"
              className="nav-touch-target relative text-text-medium hover:text-primary transition-colors duration-300 rounded-xl hover:bg-light-green"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Notifications with 44x44px touch target */}
            <button className="nav-touch-target relative text-text-medium hover:text-primary transition-colors duration-300 rounded-xl hover:bg-light-green">
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {notificationCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden nav-touch-target text-text-medium hover:text-primary transition-colors duration-300 rounded-xl hover:bg-light-green"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-medium w-4 h-4" />
            <input type="text" placeholder="Buscar productos..." className="form-input pl-10 pr-4" />
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-border-light shadow-agrotech-strong">
          <div className="container-padding py-4">
            <div className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 min-h-[44px] ${
                      isActive
                        ? "text-primary bg-light-green shadow-agrotech font-semibold"
                        : "text-text-medium hover:text-primary hover:bg-light-green"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="body-responsive">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
