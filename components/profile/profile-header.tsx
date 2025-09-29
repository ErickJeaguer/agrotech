"use client"

interface User {
  id: number
  name: string
  email: string
  phone: string
  role: string
  avatar: string
  memberSince: string
  location: string
  verified: boolean
}

interface ProfileHeaderProps {
  user: User
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <div className="bg-white rounded-2xl shadow-agrotech card-spacing">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
        <div className="relative flex-shrink-0">
          <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="profile-picture" />
          {user.verified && (
            <div className="absolute -bottom-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs sm:text-sm">✓</span>
            </div>
          )}
        </div>

        <div className="flex-1 w-full sm:w-auto">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
            <h1 className="subtitle-responsive text-text-dark">{user.name}</h1>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium self-start ${
                user.role === "vendedor"
                  ? "bg-green-100 text-green-800"
                  : user.role === "comprador"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-gray-100 text-gray-800"
              }`}
            >
              {user.role === "vendedor" ? "Vendedor" : user.role === "comprador" ? "Comprador" : "Usuario"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-text-medium">
            <div className="flex items-center gap-2">
              <span className="text-sm">📧</span>
              <span className="body-responsive truncate">{user.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">📱</span>
              <span className="body-responsive">{user.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">📍</span>
              <span className="body-responsive truncate">{user.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">📅</span>
              <span className="body-responsive">Miembro desde {user.memberSince}</span>
            </div>
          </div>
        </div>

        <div className="w-full sm:w-auto sm:text-right">
          <button className="btn-primary gradient-primary text-white btn-shimmer hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto">
            Editar perfil
          </button>
        </div>
      </div>
    </div>
  )
}
