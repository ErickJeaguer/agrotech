"use client"

import { useState, useRef, useEffect } from "react"
import { MessageBubble } from "./message-bubble"
import { MessageInput } from "./message-input"

interface ProductContext {
  name: string
  image: string
}

interface Conversation {
  id: number
  participantName: string
  participantAvatar: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  isOnline: boolean
  productContext: ProductContext
}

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

interface ChatWindowProps {
  conversation: Conversation
}

// Mock messages for the selected conversation
const mockMessages: Message[] = [
  {
    id: 1,
    text: "¡Hola! Me interesa tu producto de banano orgánico. ¿Tienes stock disponible?",
    timestamp: "10:00 AM",
    isOwn: true,
    type: "text",
  },
  {
    id: 2,
    text: "¡Hola! Sí, tenemos stock disponible. ¿Qué cantidad necesitas?",
    timestamp: "10:05 AM",
    isOwn: false,
    type: "text",
  },
  {
    id: 3,
    text: "Necesito aproximadamente 50 kg. ¿Cuál sería el precio por esa cantidad?",
    timestamp: "10:10 AM",
    isOwn: true,
    type: "text",
  },
  {
    id: 4,
    text: "Para 50 kg el precio sería $2.30 por kg, ya que es una cantidad considerable. ¿Te parece bien?",
    timestamp: "10:15 AM",
    isOwn: false,
    type: "text",
  },
  {
    id: 5,
    text: "¡Perfecto! ¿Cuándo podrías hacer el envío?",
    timestamp: "10:20 AM",
    isOwn: true,
    type: "text",
  },
  {
    id: 6,
    text: "¡Perfecto! Te confirmo que tenemos stock disponible.",
    timestamp: "10:30 AM",
    isOwn: false,
    type: "text",
  },
]

export function ChatWindow({ conversation }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: messages.length + 1,
      text,
      timestamp: new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isOwn: true,
      type: "text",
    }

    setMessages([...messages, newMessage])

    // Simulate typing indicator and response
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      const responseMessage: Message = {
        id: messages.length + 2,
        text: "Gracias por tu mensaje. Te responderé pronto.",
        timestamp: new Date().toLocaleTimeString("es-ES", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isOwn: false,
        type: "text",
      }
      setMessages((prev) => [...prev, responseMessage])
    }, 2000)
  }

  return (
    <div className="h-full flex flex-col">
      {/* Chat Header */}
      <div className="p-6 border-b border-border bg-light-green">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={conversation.participantAvatar || "/placeholder.svg"}
              alt={conversation.participantName}
              className="w-12 h-12 rounded-xl object-cover"
            />
            {conversation.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            )}
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-text-dark">{conversation.participantName}</h3>
            <div className="flex items-center gap-2">
              <img
                src={conversation.productContext.image || "/placeholder.svg"}
                alt={conversation.productContext.name}
                className="w-5 h-5 rounded object-cover"
              />
              <span className="text-sm text-text-medium">{conversation.productContext.name}</span>
            </div>
            <p className="text-sm text-green-600">{conversation.isOnline ? "En línea" : "Desconectado"}</p>
          </div>

          <div className="flex gap-2">
            <button className="p-2 text-text-medium hover:text-primary transition-colors" title="Llamar">
              <span className="text-xl">📞</span>
            </button>
            <button className="p-2 text-text-medium hover:text-primary transition-colors" title="Más opciones">
              <span className="text-xl">⋮</span>
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-3">
            <img
              src={conversation.participantAvatar || "/placeholder.svg"}
              alt={conversation.participantName}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="bg-gray-200 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  )
}
