"use client"

interface Activity {
  id: number
  type: string
  title: string
  description: string
  date: string
  status: string
}

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "order":
        return "📦"
      case "review":
        return "⭐"
      case "favorite":
        return "❤️"
      case "message":
        return "💬"
      default:
        return "📋"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "info":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-agrotech p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-primary">Actividad reciente</h2>
        <button className="text-primary hover:text-secondary-green transition-colors">Ver todo</button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-4 p-4 border border-border rounded-xl">
            <div className="w-12 h-12 bg-light-green rounded-xl flex items-center justify-center">
              <span className="text-xl">{getActivityIcon(activity.type)}</span>
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-text-dark">{activity.title}</h3>
              <p className="text-sm text-text-medium">{activity.description}</p>
              <p className="text-xs text-text-light mt-1">{activity.date}</p>
            </div>

            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
              {activity.status === "completed"
                ? "Completado"
                : activity.status === "pending"
                  ? "Pendiente"
                  : "Información"}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
