const particles = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  delay: `${-((index * 1.7) % 24)}s`,
  duration: `${18 + ((index * 7) % 17)}s`,
  drift: `${((index * 19) % 90) - 45}px`,
  size: `${2 + (index % 3)}px`,
}))

export default function FloatingParticles() {
  return (
    <div className="floating-particles" aria-hidden="true">
      {particles.map((particle, index) => <span className="floating-particle" key={index} style={{ left: particle.left, '--delay': particle.delay, '--duration': particle.duration, '--drift': particle.drift, width: particle.size, height: particle.size }} />)}
    </div>
  )
}