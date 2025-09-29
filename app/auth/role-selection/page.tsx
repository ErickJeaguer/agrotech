"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"

export default function RoleSelectionPage() {
  const router = useRouter()

  const selectRole = (role: "comprador" | "vendedor") => {
    console.log("Selected role:", role)

    const message =
      role === "comprador"
        ? "¡Perfecto! Te has registrado como comprador. Ahora puedes explorar productos y servicios agrícolas."
        : "¡Excelente! Te has registrado como vendedor. Ahora puedes ofrecer tus productos y servicios."

    // Store role in localStorage for demo
    localStorage.setItem("userRole", role)

    // Show success message and redirect
    alert(message)
    setTimeout(() => {
      router.push("/marketplace")
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg animate-fade-in">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-6 bg-primary rounded-2xl flex items-center justify-center">
            <span className="text-2xl text-white font-bold">AG</span>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-agrotech border border-border">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-primary mb-2">¡Bienvenido a AGROTECH!</h2>
            <p className="text-text-medium">Para completar tu registro, selecciona tu rol</p>
          </div>

          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-primary mb-6">¿Usted desea ser:</h3>

            <div className="space-y-4">
              <button
                onClick={() => selectRole("comprador")}
                className="w-full flex items-center gap-6 p-6 bg-white border-2 border-border rounded-2xl hover:border-blue-400 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                  🛒
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-xl font-bold text-blue-600 mb-1">Comprador</h4>
                  <p className="text-text-medium">Busco productos agrícolas y tecnología para mi negocio</p>
                </div>
                <div className="text-2xl text-text-light group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300">
                  →
                </div>
              </button>

              <button
                onClick={() => selectRole("vendedor")}
                className="w-full flex items-center gap-6 p-6 bg-white border-2 border-border rounded-2xl hover:border-accent hover:bg-gradient-to-r hover:from-light-green hover:to-green-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-light-green to-green-200 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                  🌾
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-xl font-bold text-primary mb-1">Vendedor</h4>
                  <p className="text-text-medium">Ofrezco productos agrícolas y servicios especializados</p>
                </div>
                <div className="text-2xl text-text-light group-hover:text-accent group-hover:translate-x-1 transition-all duration-300">
                  →
                </div>
              </button>
            </div>
          </div>

          <Link
            href="/"
            className="block w-full text-center py-3 px-4 bg-transparent text-text-medium border-2 border-border rounded-xl font-medium hover:bg-text-medium hover:text-white transition-all duration-300 hover:-translate-y-1"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
