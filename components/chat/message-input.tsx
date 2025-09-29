"use client"

import type React from "react"

import { useState } from "react"

interface MessageInputProps {
  onSendMessage: (message: string) => void
}

export function MessageInput({ onSendMessage }: MessageInputProps) {
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim()) {
      onSendMessage(message.trim())
      setMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="p-6 border-t border-border bg-white">
      <form onSubmit={handleSubmit} className="flex items-end gap-4">
        {/* Attachment Button */}
        <button
          type="button"
          className="p-3 text-text-medium hover:text-primary transition-colors"
          title="Adjuntar archivo"
        >
          <span className="text-xl">📎</span>
        </button>

        {/* Message Input */}
        <div className="flex-1">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu mensaje..."
            rows={1}
            className="w-full p-3 border-2 border-border rounded-xl resize-none focus:border-accent focus:outline-none transition-colors"
            style={{ minHeight: "48px", maxHeight: "120px" }}
          />
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={!message.trim()}
          className="gradient-primary text-white p-3 rounded-xl hover:shadow-agrotech-strong transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          <span className="text-xl">📤</span>
        </button>
      </form>

      {/* Quick Actions */}
      <div className="flex gap-2 mt-3">
        <button className="px-3 py-1 bg-light-green text-primary rounded-full text-sm hover:bg-green-200 transition-colors">
          ¿Tienes stock?
        </button>
        <button className="px-3 py-1 bg-light-green text-primary rounded-full text-sm hover:bg-green-200 transition-colors">
          ¿Cuál es el precio?
        </button>
        <button className="px-3 py-1 bg-light-green text-primary rounded-full text-sm hover:bg-green-200 transition-colors">
          ¿Hacen envíos?
        </button>
      </div>
    </div>
  )
}
