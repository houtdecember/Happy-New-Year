import { useState } from 'react'
import { PartyPopper, Send, Sparkles } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function FinalSection({ data, year, onCelebrate }) {
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = message.trim()
    if (!trimmed || status === 'sending') return

    setStatus('sending')
    onCelebrate?.()

    try {
      const res = await fetch('/api/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, year }),
      })
      if (!res.ok) throw new Error('Request failed')

      setMessage('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="final-section" id="final">
      <Reveal className="final-content">
        <Sparkles size={25} />
        <span className="eyebrow">A whole new year of possibility</span>
        <h2>{data.title}</h2>
        <p>{data.subtitle.replace('{year}', String(year))}</p>

        <form className="telegram-form" onSubmit={handleSubmit}>
          <div className="telegram-field">
            <label className="sr-only" htmlFor="telegram-message">Your New Year message</label>
            <textarea
              id="telegram-message"
              className="telegram-textarea"
              rows={3}
              maxLength={1000}
              placeholder="you can write some message to Lyker..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
              aria-describedby="telegram-counter"
              required
            />
            <span className="telegram-counter" id="telegram-counter">{message.length} / 1000</span>
          </div>
          <button className="button-primary telegram-submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : data.buttonText}{' '}
            {status === 'sending' ? <Send size={17} /> : <PartyPopper size={17} />}
          </button>
        </form>

        <div className="telegram-feedback" aria-live="polite" aria-atomic="true">
          {status === 'sent' && <span className="telegram-status is-success" role="status">Sent to Telegram!</span>}
          {status === 'error' && <span className="telegram-status is-error" role="alert">Couldn&apos;t send. Try again.</span>}
          {status === 'idle' && data.finalMessage && (
            <span className="telegram-status">{data.finalMessage}</span>
          )}
        </div>
      </Reveal>
    </section>
  )
}