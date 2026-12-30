import { motion } from 'framer-motion'
import {
  Clover, Flower2, HeartPulse, Laugh, MoonStar, Plane, Smile, Sparkles, Sprout, Star, Trophy, Users,
} from 'lucide-react'
import Reveal from './Reveal.jsx'

const icons = { smile: Smile, 'heart-pulse': HeartPulse, trophy: Trophy, sparkles: Sparkles, 'flower-2': Flower2, plane: Plane, users: Users, sprout: Sprout, laugh: Laugh, star: Star, 'moon-star': MoonStar, clover: Clover }

export default function WishesSection({ wishes }) {
  return (
    <section className="section" id="wishes">
      <div className="container">
        <Reveal className="section-heading">
          <span className="eyebrow"><Sparkles size={14} /> Eight wishes for you jd</span>
          <h2>Good things, coming your way</h2>
          <p>A little wish list for all the different kinds of wonderful this year can hold.</p>
        </Reveal>
        <div className="wishes-grid">
          {wishes.map((wish, index) => {
            const Icon = icons[wish.icon] || Sparkles
            return (
              <Reveal key={wish.id} delay={(index % 4) * 0.055}>
                <motion.article className="wish-card" whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }}>
                  <span className="wish-icon"><Icon size={18} strokeWidth={1.7} /></span>
                  <h3>{wish.title}</h3>
                  <p>{wish.message}</p>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}