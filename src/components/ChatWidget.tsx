import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, Send, Sparkles, X } from 'lucide-react'
import { answerFor, quickReplies, type ChatLink } from '../chat'

type Message = {
  id: number
  role: 'bot' | 'user'
  text: string
  links?: ChatLink[]
}

const STORAGE_KEY = 'hookline-chat-v1'

const intro: Message = {
  id: 0,
  role: 'bot',
  text:
    "Hey — I'm the Hookline assistant. Ask me anything about pricing, timelines, the process or what you get. I'm online 24/7.",
}

function loadMessages(): Message[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return [intro]
    const parsed = JSON.parse(raw) as Message[]
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [intro]
  } catch {
    return [intro]
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(loadMessages)
  const [value, setValue] = useState('')
  const [typing, setTyping] = useState(false)

  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const idRef = useRef(messages.reduce((max, message) => Math.max(max, message.id), 0) + 1)
  const timers = useRef<number[]>([])
  const reduce = useReducedMotion()

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {
      /* storage can be unavailable in private mode — the chat still works */
    }
  }, [messages])

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(min-width: 900px)').matches) inputRef.current?.focus()
    }, 320)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    list.scrollTo({ top: list.scrollHeight, behavior: reduce ? 'auto' : 'smooth' })
  }, [messages, typing, open, reduce])

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text || typing) return

    const userMessage: Message = { id: idRef.current++, role: 'user', text }
    setMessages((prev) => [...prev, userMessage])
    setValue('')
    setTyping(true)

    const reply = answerFor(text)
    const delay = reduce ? 300 : Math.min(1500, 600 + reply.text.length * 6)

    const timer = window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: idRef.current++, role: 'bot', ...reply }])
      setTyping(false)
    }, delay)

    timers.current.push(timer)
  }

  const closeAndGo = () => setOpen(false)

  return (
    <div className={`chat${open ? ' is-open' : ''}`}>
      <AnimatePresence initial={false}>
        {open && (
          <motion.section
            id="hookline-chat"
            className="chat-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="chat-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 340, damping: 30 }}
          >
            <header className="chat-head">
              <span className="chat-avatar" aria-hidden="true">
                <Sparkles size={16} strokeWidth={2} />
              </span>
              <div className="chat-head-text">
                <strong id="chat-title">Hookline assistant</strong>
                <span className="chat-status">
                  <i aria-hidden="true" /> Online 24/7 · replies instantly
                </span>
              </div>
              <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
                <X size={16} />
              </button>
            </header>

            <div className="chat-log" role="log" aria-live="polite" aria-label="Conversation" ref={listRef}>
              {messages.map((message) => (
                <div key={message.id} className={`chat-msg chat-msg--${message.role}`}>
                  <p>{message.text}</p>
                  {message.links && message.links.length > 0 && (
                    <div className="chat-links">
                      {message.links.map((link) => (
                        <a key={link.href} href={link.href} className="chat-link" onClick={closeAndGo}>
                          {link.label}
                          <ArrowUpRight size={12} strokeWidth={2.2} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="chat-msg chat-msg--bot chat-typing" aria-label="Assistant is typing">
                  <i />
                  <i />
                  <i />
                </div>
              )}
            </div>

            <div className="chat-chips" aria-label="Suggested questions">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  className="chat-chip"
                  onClick={() => send(reply)}
                  disabled={typing}
                >
                  {reply}
                </button>
              ))}
            </div>

            <form
              className="chat-form"
              onSubmit={(event) => {
                event.preventDefault()
                send(value)
              }}
            >
              <label className="sr-only" htmlFor="chat-input">
                Ask a question
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                className="chat-input"
                type="text"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Ask about pricing, timelines…"
                maxLength={500}
                autoComplete="off"
              />
              <button
                type="submit"
                className="chat-send"
                aria-label="Send message"
                disabled={typing || !value.trim()}
              >
                <Send size={16} />
              </button>
            </form>

            <p className="chat-fine">Automated assistant · human replies by email</p>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {!open && (
          <motion.button
            type="button"
            className="chat-launch"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="hookline-chat"
            aria-label="Open the Hookline assistant"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 26 }}
          >
            <span className="chat-launch-copy">
              <span className="chat-launch-dot" aria-hidden="true" />
              <span>
                Questions? <span className="chat-launch-hide">Ask anytime</span>
              </span>
            </span>
            <span className="chat-launch-icon" aria-hidden="true">
              <MessageCircle size={17} strokeWidth={2.1} />
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
