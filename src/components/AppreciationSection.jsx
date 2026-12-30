import { Heart, Sparkles } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function AppreciationSection({ data }) {
  return (
    <section className="section appreciation-section" id="appreciation">
      <div className="container">
        <Reveal className="section-heading">
          <span className="eyebrow"><Sparkles size={14} /> A special reminder</span>
          <h2>{data.title}</h2>
          <p>{data.subtitle}</p>
        </Reveal>
        <div className="appreciation-grid">
          {data.messages.map((message, index) => (
            <Reveal key={message} delay={index * 0.07}>
              <article className="appreciation-card">
                {index % 2 === 0 ? <Sparkles size={18} /> : <Heart size={18} />}
                <p>{message}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}