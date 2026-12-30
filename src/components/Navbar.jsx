import { useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'

const links = [
  ['#wishes', 'Wishes'],
  ['#message', 'A note for you'],
  ['#dreams', 'Your new chapter'],
]

export default function Navbar({ recipient }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <nav className="nav-inner" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark"><Sparkles size={16} /></span>
          <span>For {recipient.nickname}</span>
        </a>
        <button className="nav-menu-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          {links.map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        </div>
      </nav>
    </header>
  )
}