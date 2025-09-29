"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ChatWindow } from "@/components/chat/chat-window"

// Mock seller data based on URL parameter
const getSellerData = (sellerSlug: string) => {
  const sellers = {
    "finca-los-andes": {
      id: 1,
      participantName: "Finca Los Andes",
      participantAvatar: "/farm-logo.png",
      lastMessage: "",
      lastMessageTime: "",
      unreadCount: 0,
      isOnline: true,
      productContext: {
        name: "Banano Premium Orgánico",
        image: "/organic-bananas.png",
      },
    },
    "cooperativa-cacaotera": {
      id: 2,
      participantName: "Cooperativa Cacaotera",
      participantAvatar: "/cacao-coop-logo.png",
      lastMessage: "",
      lastMessageTime: "",
      unreadCount: 0,
      isOnline: false,
      productContext: {
        name: "Cacao Nacional Fino",
        image: "/premium-cacao-beans.jpg",
      },
    },
    "cafe-de-altura": {
      id: 3,
      participantName: "Café de Altura",
      participantAvatar: "/coffee-farm-logo.png",
      lastMessage: "",
      lastMessageTime: "",
      unreadCount: 0,
      isOnline: true,
      productContext: {
        name: "Café Arábica Especial",
        image: "/arabica-coffee-beans.png",
      },
    },
  }

  return sellers[sellerSlug as keyof typeof sellers] || null
}

export default function DirectChatPage() {
  const params = useParams()
  const sellerSlug = params.seller as string
  const [conversation, setConversation] = useState<any>(null)

  useEffect(() => {
    const sellerData = getSellerData(sellerSlug)
    if (sellerData) {
      setConversation(sellerData)
    }
  }, [sellerSlug])

  if (!conversation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cream to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-text-dark mb-4">Vendedor no encontrado</h2>
          <Link
            href="/marketplace"
            className="inline-block gradient-primary text-white py-3 px-6 rounded-xl font-semibold hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1"
          >
            Volver al marketplace
          </Link>
        </div>
      </div>
    )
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
                <p className="text-sm text-text-medium">Chat con {conversation.participantName}</p>
              </div>
            </Link>

            <div className="flex items-center gap-4">
              <Link href="/chat" className="p-2 text-text-medium hover:text-primary transition-colors">
                <span className="text-2xl">💬</span>
              </Link>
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

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-agrotech overflow-hidden" style={{ height: "calc(100vh - 200px)" }}>
          <ChatWindow conversation={conversation} />
        </div>
      </div>
    </div>
  )
}
