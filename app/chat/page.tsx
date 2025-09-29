"use client"

import { useState } from "react"
import Link from "next/link"
import { ChatList } from "@/components/chat/chat-list"
import { ChatWindow } from "@/components/chat/chat-window"

// Mock chat conversations
const mockConversations = [
  {
    id: 1,
    participantName: "Finca Los Andes",
    participantAvatar: "/farm-logo.png",
    lastMessage: "¡Perfecto! Te confirmo que tenemos stock disponible.",
    lastMessageTime: "10:30 AM",
    unreadCount: 2,
    isOnline: true,
    productContext: {
      name: "Banano Premium Orgánico",
      image: "/organic-bananas.png",
    },
  },
  {
    id: 2,
    participantName: "Cooperativa Cacaotera",
    participantAvatar: "/cacao-coop-logo.png",
    lastMessage: "El envío se realizará mañana por la mañana",
    lastMessageTime: "9:15 AM",
    unreadCount: 0,
    isOnline: false,
    productContext: {
      name: "Cacao Nacional Fino",
      image: "/premium-cacao-beans.jpg",
    },
  },
  {
    id: 3,
    participantName: "Café de Altura",
    participantAvatar: "/coffee-farm-logo.png",
    lastMessage: "¿Te interesa conocer más sobre nuestro proceso de tostado?",
    lastMessageTime: "Ayer",
    unreadCount: 1,
    isOnline: true,
    productContext: {
      name: "Café Arábica Especial",
      image: "/arabica-coffee-beans.png",
    },
  },
]

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1)
  const [conversations, setConversations] = useState(mockConversations)

  const selectedChat = conversations.find((conv) => conv.id === selectedConversation)

  const markAsRead = (conversationId: number) => {
    setConversations((convs) => convs.map((conv) => (conv.id === conversationId ? { ...conv, unreadCount: 0 } : conv)))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-green-50">
      {/* Header */}
      <header className="bg-white shadow-agrotech border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/marketplace" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">AG</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AGROTECH</h1>
                <p className="text-sm text-text-medium">Mensajes</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/cart" className="relative p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">🛒</span>
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </Link>
              <Link href="/profile" className="p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">👤</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-agrotech overflow-hidden" style={{ height: "calc(100vh - 200px)" }}>
          <div className="flex h-full">
            {/* Chat List Sidebar */}
            <div className="w-1/3 border-r border-border">
              <ChatList
                conversations={conversations}
                selectedConversation={selectedConversation}
                onSelectConversation={(id) => {
                  setSelectedConversation(id)
                  markAsRead(id)
                }}
              />
            </div>

            {/* Chat Window */}
            <div className="flex-1">
              {selectedChat ? (
                <ChatWindow conversation={selectedChat} />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">💬</div>
                    <h3 className="text-xl font-semibold text-text-dark mb-2">Selecciona una conversación</h3>
                    <p className="text-text-medium">Elige un chat para comenzar a conversar</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
