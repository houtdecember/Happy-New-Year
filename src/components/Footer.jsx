import { Sparkles } from 'lucide-react'

export default function Footer({ sender, year }) {
  return (
    <footer className="site-footer">
      <span><Sparkles size={12} /> Made with care by <strong>{sender.name}</strong></span>
      <span>Wishing you a lovely {year} and beyond.</span>
    </footer>
  )
}