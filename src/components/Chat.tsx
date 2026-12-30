// import { useEffect, useRef, useState } from 'react'
// import { api } from '../api'
// import { SendHorizontal } from 'lucide-react'
// import type { Message } from '../types'

// const TIME = /\[((?:\d+:)?\d{1,2}:\d{2})\]/g
// const seconds = (t: string) => t.split(':').reduce((a, n) => a * 60 + Number(n), 0)

// interface Props { videoId: string; draft: string; onDraft: (v: string) => void; onSeek: (s: number) => void }

// export default function Chat({ videoId, draft: text, onDraft: setText, onSeek }: Props) {
//   const [messages, setMessages] = useState<Message[]>([])
//   const [busy, setBusy] = useState(true)
//   const [error, setError] = useState('')
//   const end = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     api.messages(videoId).then(setMessages).catch((e: Error) => setError(e.message)).finally(() => setBusy(false))
//   }, [videoId])
//   useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [messages, busy])

//   async function send() {
//     const message = text.trim()
//     if (!message || busy) return
//     setText(''); setError(''); setBusy(true)
//     setMessages(m => [...m, { role: 'user', content: message }])
//     try {
//       const reply = await api.send(videoId, message)
//       setMessages(m => [...m, reply])
//     } catch (e) {
//       setError((e as Error).message); setText(message)
//       setMessages(m => m.slice(0, -1))
//     } finally { setBusy(false) }
//   }

//   // split() with a capture group puts timestamps at odd indexes
//   const render = (content: string) => content.split(TIME).map((part, i) =>
//     i % 2 ? <button key={i} className="time" onClick={() => onSeek(seconds(part))}>{part}</button> : part)

//   return (
//     <section className="chat">
//       <div className="log" aria-live="polite">
//         {!messages.length && !busy && <p className="muted">Ask anything about this video.</p>}
//         {messages.map((m, i) => <div key={i} className={`bubble ${m.role}`}>
//           <div className="who"></div>
//           {render(m.content)}
//         </div>)}
//         {busy && <div className="spinner" aria-label="Loading" />}
//         <div ref={end} />
//       </div>
//       {error && <p className="error">{error}</p>}
//       <div className="composer">
//         <input value={text} placeholder="Say something..." onChange={e => setText(e.target.value)}
//           onKeyDown={e => e.key === 'Enter' && !e.nativeEvent.isComposing && send()} />
//         <button className="primary send" aria-label="Send" onClick={send} disabled={busy || !text.trim()}><SendHorizontal size={18} /></button>
//       </div>
//     </section>
//   )
// }



import { useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { api } from '../api'
import { SendHorizontal } from 'lucide-react'
import type { Message } from '../types'


const seconds = (t: string) =>
  t.split(':').reduce((a, n) => a * 60 + Number(n), 0)

// Convert timestamp references into Markdown links.
// function prepareMarkdown(content: string) {
//   return content.replace(/\[([^\]]+)\]/g, (match, timestamps: string) => {
//     const converted = timestamps.replace(
//       TIME,
//       (time: string) => `[${time}](timestamp:${time})`
//     )

//     return converted === timestamps ? match : converted
//   })
// }
function prepareMarkdown(content: string) {
  return content.replace(
    /\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b/g,
    (time) => `[${time}](#yt-time-${time})`
  )
}

interface Props {
  videoId: string
  draft: string
  onDraft: (v: string) => void
  onSeek: (s: number) => void
}

export default function Chat({
  videoId,
  draft: text,
  onDraft: setText,
  onSeek
}: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [busy, setBusy] = useState(true)
  const [error, setError] = useState('')
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => {
    api.messages(videoId)
      .then(setMessages)
      .catch((e: Error) => setError(e.message))
      .finally(() => setBusy(false))
  }, [videoId])

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' })
  }, [messages, busy])

  async function send() {
    const message = text.trim()
    if (!message || busy) return

    setText('')
    setError('')
    setBusy(true)

    setMessages(m => [...m, { role: 'user', content: message }])

    try {
      const reply = await api.send(videoId, message)
      setMessages(m => [...m, reply])
    } catch (e) {
      setError((e as Error).message)
      setText(message)
      setMessages(m => m.slice(0, -1))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="chat">
      <div className="log" aria-live="polite">
        {!messages.length && !busy && (
          <p className="muted">Ask anything about this video.</p>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.role}`}>
            <div className="who"></div>

            {m.role === 'assistant' ? (
              <div className="markdown">
                <ReactMarkdown
                  components={{
                    a: ({ href, children }) => {
                      if (href?.startsWith('#yt-time-')) {
                        const time = href.replace('#yt-time-', '')

                        return (
                          <button
                            type="button"
                            className="time"
                            onClick={() => {
                              console.log('TIMESTAMP CLICKED:', time)
                              onSeek(seconds(time))
                            }}
                            title={`Jump to ${children}`}
                          >
                            {children}
                          </button>
                        )
                      }

                      return <a href={href}>{children}</a>
                    }
                  }}
                >
                  {prepareMarkdown(m.content)}
                </ReactMarkdown>
              </div>
            ) : (
              m.content
            )}
          </div>
        ))}

        {busy && <div className="spinner" aria-label="Loading" />}
        <div ref={end} />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="composer">
        <input
          value={text}
          placeholder="Say something..."
          onChange={e => setText(e.target.value)}
          onKeyDown={e =>
            e.key === 'Enter' &&
            !e.nativeEvent.isComposing &&
            send()
          }
        />

        <button
          className="primary send"
          aria-label="Send"
          onClick={send}
          disabled={busy || !text.trim()}
        >
          <SendHorizontal size={18} />
        </button>
      </div>
    </section>
  )
}
