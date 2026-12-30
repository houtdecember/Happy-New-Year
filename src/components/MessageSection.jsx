import { useEffect, useState } from 'react'
import { ImageOff, Mail } from 'lucide-react'
import Reveal from './Reveal.jsx'

function MemoryFrame({ memory, index, isTop, onBringForward }) {
  return (
    <figure className={`memory-frame ${isTop ? 'is-top' : 'is-back'}`}>
      <button className="memory-frame-button" type="button" aria-label={`Bring memory ${index + 1} to the front`} onClick={onBringForward}>
        <div className="memory-fallback"><ImageOff size={28} strokeWidth={1.3} /></div>
        <img src={memory.image} alt={memory.caption} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none' }} />
      </button>
      <figcaption>{memory.caption}</figcaption>
      <span className="sr-only">Memory {index + 1}</span>
    </figure>
  )
}

export default function MessageSection({ data, sender, memories }) {
  const [topIndex, setTopIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || memories.length < 2) return undefined

    const intervalId = window.setInterval(() => {
      setTopIndex((currentIndex) => (currentIndex + 1) % memories.length)
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [isPaused, memories.length])

  return (
    <section className="message-section" id="message">
      <div className="container message-layout">
        <Reveal>
          <article className="letter-card">
            <span className="eyebrow"><Mail size={14} /> A note from Lyker</span>
            <h2>{data.title}</h2>
            <div className="letter-copy">{data.paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph}</p>)}</div>
            <p className="letter-signature">{data.signature}<br /><strong>{sender.name}</strong></p>
          </article>
        </Reveal>
        <Reveal delay={0.12}>
          <div
            className="memory-stack"
            role="group"
            aria-label="A couple of memories. Hover to pause, or select a photo to bring it forward."
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {memories.map((memory, index) => (
              <MemoryFrame
                key={memory.id}
                memory={memory}
                index={index}
                isTop={index === topIndex}
                onBringForward={() => setTopIndex(index)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}