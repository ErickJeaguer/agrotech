"use client"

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

interface ChatListProps {
  conversations: Conversation[]
  selectedConversation: number | null
  onSelectConversation: (id: number) => void
}

export function ChatList({ conversations, selectedConversation, onSelectConversation }: ChatListProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-bold text-primary">Conversaciones</h2>
        <p className="text-sm text-text-medium mt-1">
          {conversations.filter((conv) => conv.unreadCount > 0).length} mensajes sin leer
        </p>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            onClick={() => onSelectConversation(conversation.id)}
            className={`w-full p-4 border-b border-border text-left hover:bg-light-green transition-colors ${
              selectedConversation === conversation.id ? "bg-light-green border-l-4 border-l-primary" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              {/* Avatar with online status */}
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

              <div className="flex-1 min-w-0">
                {/* Participant name and time */}
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-text-dark truncate">{conversation.participantName}</h3>
                  <span className="text-xs text-text-light">{conversation.lastMessageTime}</span>
                </div>

                {/* Product context */}
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={conversation.productContext.image || "/placeholder.svg"}
                    alt={conversation.productContext.name}
                    className="w-6 h-6 rounded object-cover"
                  />
                  <span className="text-xs text-text-medium truncate">{conversation.productContext.name}</span>
                </div>

                {/* Last message */}
                <div className="flex items-center justify-between">
                  <p className="text-sm text-text-medium truncate flex-1">{conversation.lastMessage}</p>
                  {conversation.unreadCount > 0 && (
                    <span className="ml-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {conversation.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
