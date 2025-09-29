"use client"

interface Message {
  id: number
  text: string
  timestamp: string
  isOwn: boolean
  type: "text" | "image" | "product"
  productData?: {
    name: string
    price: number
    image: string
  }
}

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <div className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-xs lg:max-w-md ${message.isOwn ? "order-2" : "order-1"}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            message.isOwn ? "gradient-primary text-white" : "bg-gray-100 text-text-dark"
          }`}
        >
          {message.type === "text" && <p className="text-sm">{message.text}</p>}

          {message.type === "product" && message.productData && (
            <div className="bg-white rounded-xl p-3 text-text-dark">
              <div className="flex items-center gap-3">
                <img
                  src={message.productData.image || "/placeholder.svg"}
                  alt={message.productData.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <h4 className="font-semibold text-sm">{message.productData.name}</h4>
                  <p className="text-primary font-bold">${message.productData.price}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={`text-xs text-text-light mt-1 ${message.isOwn ? "text-right" : "text-left"}`}>
          {message.timestamp}
        </div>
      </div>
    </div>
  )
}
