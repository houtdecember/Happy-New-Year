import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Sparkles, Star } from 'lucide-react'

export default function HeroSection({ data, recipient, year }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero-section mt-18" id="home">
      <Star className="hero-sparkle one" size={21} fill="currentColor" aria-hidden="true" />
      <Sparkles className="hero-sparkle two" size={25} aria-hidden="true" />
      <Star className="hero-sparkle three" size={15} fill="currentColor" aria-hidden="true" />
      <motion.div className="hero-content" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.75 }}>
        <div className="hero-kicker"><Sparkles size={15} /> A little note for {recipient.name} <Sparkles size={15} /></div>
        <h1>{data.title}</h1>
        <p>{data.subtitle} Here is to a brilliant {year} and all the good things it brings.</p>
        <div className="hero-actions">
          {/* <a className="button-primary" href="#celebration">{data.buttonText} <ArrowRight size={17} /></a> */}
          <a className="button-quiet" href="#message">Read your note <ArrowDown size={15} /></a>
        </div>
      </motion.div>
      <div className="scroll-cue" aria-hidden="true">Scroll to explore<span /></div>
    </section>
  )
}