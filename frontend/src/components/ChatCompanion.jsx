import { useState, useRef, useEffect } from 'react'

const CANNED_REPLIES = [
  "That sounds like a lot to carry. What part of it feels heaviest right now?",
  "Thank you for sharing that. Have you noticed this feeling coming up before?",
  "It's okay to feel that way. What usually helps you feel a bit better?",
  "I'm here to listen. Do you want to write more about it, or just sit with it for now?",
]

export default function ChatCompanion() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'ai',
      text: "Hi, I'm your MoodMirror companion. How are you feeling today?",
    },
  ])
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    const userMsg = { id: Date.now(), from: 'user', text: input.trim() }
    setInput('')
    setMessages((prev) => [...prev, userMsg])

    // Placeholder response. Real replies will come from the AI
    // reflection service integrated in the backend phase.
    setTimeout(() => {
      const reply =
        CANNED_REPLIES[Math.floor(Math.random() * CANNED_REPLIES.length)]
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: 'ai', text: reply },
      ])
    }, 500)
  }

  return (
    <div>
      <h1 className="page-title">Chat Companion</h1>
      <p className="page-subtitle">
        A supportive space to talk things through.
      </p>

      <div className="card chat-wrap">
        <div className="chat-messages">
          {messages.map((m) => (
            <div className={`bubble ${m.from}`} key={m.id}>
              {m.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form className="chat-input-row" onSubmit={send}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type how you're feeling..."
          />
          <button className="send-btn" type="submit">
            Send
          </button>
        </form>
      </div>
      <p className="auth-note" style={{ marginTop: 12 }}>
        Replies are placeholder text for this phase. The real AI reflection
        service will be integrated in the backend milestone.
      </p>
    </div>
  )
}
