import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const colors = ['#f4d58d', '#e9a9c7', '#a98bd4', '#fff4d8']

export default function Fireworks({ active = false }) {
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (!context) return undefined
    let frameId
    let lastBurst = 0
    let particles = []

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * ratio
      canvas.height = window.innerHeight * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const burst = (x, y, count = 42) => {
      for (let index = 0; index < count; index += 1) {
        const angle = (Math.PI * 2 * index) / count
        const speed = 1.2 + Math.random() * 2.6
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color: colors[Math.floor(Math.random() * colors.length)] })
      }
    }

    const animate = (time) => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      if (active && time - lastBurst > 500) {
        burst(window.innerWidth * (0.18 + Math.random() * 0.64), window.innerHeight * (0.16 + Math.random() * 0.34))
        lastBurst = time
      } else if (time - lastBurst > 3000 && particles.length === 0) {
        burst(window.innerWidth * (0.2 + Math.random() * 0.6), window.innerHeight * (0.12 + Math.random() * 0.34), 30)
        lastBurst = time
      }
      particles = particles.filter((particle) => particle.life > 0.02)
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy += 0.018
        particle.vx *= 0.992
        particle.life -= 0.012
        context.globalAlpha = particle.life
        context.fillStyle = particle.color
        context.beginPath()
        context.arc(particle.x, particle.y, 1.8, 0, Math.PI * 2)
        context.fill()
      })
      context.globalAlpha = 1
      frameId = window.requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    frameId = window.requestAnimationFrame(animate)
    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      context.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [active, reduceMotion])

  if (reduceMotion) return null
  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />
}