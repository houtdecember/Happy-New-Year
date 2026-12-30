import { Sparkles } from 'lucide-react'
import { useCountdown } from '../hooks/useCountdown.js'
import Reveal from './Reveal.jsx'

const units = [['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Minutes'], ['seconds', 'Seconds']]

export default function CelebrationSection({ year, enabled }) {
  const timeLeft = useCountdown(year)
  if (!enabled) return null

  return (
    <section className="celebration-section" id="celebration">
      <Reveal className="container">
        <div className="celebration-panel">
          <span className="eyebrow"><Sparkles size={14} /> The countdown is on <Sparkles size={14} /></span>
          <h2>Here comes {year}!</h2>
          <div className="countdown" aria-label={`Time until ${year}`}>
            {units.map(([key, label]) => (
              <div className="countdown-unit" key={key}>
                <span className="countdown-number">{String(timeLeft[key]).padStart(2, '0')}</span>
                <span className="countdown-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}