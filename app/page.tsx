import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center animate-fade-in">
        <div className="mb-12">
          
          <h1 className="text-4xl font-bold text-primary mb-2 tracking-tight">AGROTECH</h1>
          <p className="text-lg text-text-medium">Innovación para el campo del futuro</p>
        </div>

        <div className="space-y-4">
          <Link
            href="/auth/login"
            className="w-full gradient-primary text-white py-4 px-6 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 btn-shimmer hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
          >
            <span className="text-xl">🔑</span>
            Iniciar sesión
          </Link>

          <Link
            href="/auth/register"
            className="w-full bg-white text-primary py-4 px-6 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 border-2 border-primary hover:bg-secondary hover:-translate-y-1 transition-all duration-300 shadow-agrotech"
          >
            <span className="text-xl">📝</span>
            Registrarse
          </Link>

          <Link
            href="/marketplace"
            className="w-full bg-white text-text-medium py-4 px-6 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 border-2 border-border hover:bg-text-medium hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-agrotech"
          >
            <span className="text-xl">👤</span>
            Acceso de invitado
          </Link>
        </div>
      </div>
    </div>
  )
}
