import { ArrowRight, Rocket } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function DreamsSection({ data, onCelebrate }) {
  return (
    <section className="dreams-section" id="dreams">
      <Reveal className="container">
        <div className="dreams-panel">
          <Rocket size={31} strokeWidth={1.4} />
          <h2>{data.title}</h2>
          <blockquote>“{data.quote}”</blockquote>
          <button className="button-primary" type="button" onClick={onCelebrate}>{data.buttonText} <ArrowRight size={16} /></button>
        </div>
      </Reveal>
    </section>
  )
}