'use client'

import { useState, useRef, useEffect } from 'react'
import ChatHeader from './ChatHeader'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import ChatInput from './ChatInput'
import { getBotResponse, type ConversationState } from '../lib/botResponses'

export interface Message {
  id: string
  content: string
  sender: 'bot' | 'user'
  timestamp: Date
}

const GREETING =
  'Olá! 👋 Bem-vindo à *Clínica Saúde+*.\n\nSou seu assistente virtual e estou aqui para ajudar com o agendamento de consultas.\n\nComo posso te chamar?'

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [convState, setConvState] = useState<ConversationState>({ step: 'get_name' })
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsTyping(true)
    const timer = setTimeout(() => {
      setIsTyping(false)
      setMessages([
        {
          id: crypto.randomUUID(),
          content: GREETING,
          sender: 'bot',
          timestamp: new Date(),
        },
      ])
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  async function handleSend(text: string) {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      content: text,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setIsTyping(true)

    const { response, nextState } = getBotResponse(text, convState)
    setConvState(nextState)

    await new Promise<void>((resolve) =>
      setTimeout(resolve, 1000 + Math.random() * 700)
    )

    setIsTyping(false)
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        content: response,
        sender: 'bot',
        timestamp: new Date(),
      },
    ])
  }

  return (
    <div className="flex flex-col h-screen bg-[#ECE5DD]">
      <ChatHeader />

      <div
        className="flex-1 overflow-y-auto px-3 py-4"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9b99a' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        <div className="flex justify-center mb-4">
          <span className="bg-[#E1F3FB]/80 text-[#54656F] text-xs px-3 py-1 rounded-full shadow-sm">
            Hoje
          </span>
        </div>

        <div className="flex flex-col">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isTyping && <TypingIndicator />}
        </div>

        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={handleSend} disabled={isTyping} />
    </div>
  )
}
