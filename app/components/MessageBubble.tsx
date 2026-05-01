import type { Message } from './Chat'

function formatTime(date: Date) {
  return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

function renderText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*[^*]+\*)/)
    return (
      <span key={lineIdx}>
        {parts.map((part, i) =>
          part.startsWith('*') && part.endsWith('*') ? (
            <strong key={i}>{part.slice(1, -1)}</strong>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
        {lineIdx < text.split('\n').length - 1 && <br />}
      </span>
    )
  })
}

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.sender === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-1`}>
      <div
        className={`
          relative max-w-[78%] px-3 pt-2 pb-1 shadow-sm
          ${isUser
            ? 'bg-[#D9FDD3] rounded-t-2xl rounded-bl-2xl rounded-br-sm'
            : 'bg-white rounded-t-2xl rounded-br-2xl rounded-bl-sm'
          }
        `}
      >
        <p className="text-[0.9rem] leading-relaxed text-gray-800 break-words">
          {renderText(message.content)}
        </p>

        <div className={`flex items-center gap-1 mt-0.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
          <span className="text-[0.65rem] text-gray-400 leading-none">
            {formatTime(message.timestamp)}
          </span>
          {isUser && (
            <svg className="w-3.5 h-3.5 text-[#53BDEB]" viewBox="0 0 16 11" fill="currentColor">
              <path d="M11.071.653a.75.75 0 0 1 .025 1.06L4.902 8.34l-2.92-2.73a.75.75 0 0 0-1.025 1.096l3.454 3.23a.75.75 0 0 0 1.05-.024l6.693-7.134a.75.75 0 0 1 1.06-.025z" />
              <path d="M15.071.653a.75.75 0 0 1 .025 1.06l-6.19 6.627a.75.75 0 0 1-1.025-1.096l6.13-6.566a.75.75 0 0 1 1.06-.025z" />
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}
