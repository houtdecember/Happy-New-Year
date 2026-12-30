import { motion, useReducedMotion } from 'framer-motion'
import { Gift, Sparkles, Star } from 'lucide-react'
import { websiteData } from '../data/data.js'

const stars = [
  { left: '12%', top: '18%', size: 15, delay: '0s' },
  { left: '82%', top: '14%', size: 12, delay: '.8s' },
  { left: '9%', top: '72%', size: 10, delay: '1.2s' },
  { left: '88%', top: '76%', size: 16, delay: '.4s' },
  { left: '20%', top: '88%', size: 9, delay: '1.6s' },
  { left: '77%', top: '91%', size: 10, delay: '.7s' },
]

export default function WelcomePopup({ onEnter }) {
  const reduceMotion = useReducedMotion()
  const { recipient, hero } = websiteData

  return (
    <motion.div
      className="welcome-screen"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.45 } }}
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
    >
      <div className="welcome-stars" aria-hidden="true">
        {stars.map((star) => (
          <Star key={star.left} className="welcome-star" fill="currentColor" style={{ left: star.left, top: star.top, width: star.size, height: star.size, animationDelay: star.delay }} />
        ))}
      </div>
      <motion.section
        className="welcome-card"
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.12 }}
      >
        <div className="welcome-orbit"><Gift size={33} strokeWidth={1.4} /></div>
        <span className="eyebrow"><Sparkles size={14} /> A little surprise for you <Sparkles size={14} /></span>
        <h1 id="welcome-title">Happy New Year</h1>
        <h2>{recipient.greeting.replace('{name}', recipient.name)}</h2>
        <p>{websiteData.welcomeMessage}</p>
        <button className="button-primary" type="button" autoFocus onClick={onEnter}>
          {hero.buttonText} <Gift size={17} />
        </button>
      </motion.section>
    </motion.div>
  )
}