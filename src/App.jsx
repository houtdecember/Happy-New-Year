import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import AppreciationSection from './components/AppreciationSection.jsx'
import CelebrationSection from './components/CelebrationSection.jsx'
import DreamsSection from './components/DreamsSection.jsx'
import FinalSection from './components/FinalSection.jsx'
import Fireworks from './components/Fireworks.jsx'
import FloatingParticles from './components/FloatingParticles.jsx'
import Footer from './components/Footer.jsx'
import HeroSection from './components/HeroSection.jsx'
import MessageSection from './components/MessageSection.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import Navbar from './components/Navbar.jsx'
import WelcomePopup from './components/WelcomePopup.jsx'
import WishesSection from './components/WishesSection.jsx'
import { websiteData } from './data/data.js'
import './App.css'

function App() {
  const [hasEntered, setHasEntered] = useState(!websiteData.settings.showWelcomePopup)
  const [showFinalFireworks, setShowFinalFireworks] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.title = websiteData.recipient.pageTitle
  }, [])

  const celebrate = () => {
    confetti({
      particleCount: reduceMotion ? 45 : 110,
      spread: 78,
      origin: { y: 0.68 },
      colors: ['#f4d58d', '#e9a9c7', '#a98bd4', '#f8f5ff'],
      disableForReducedMotion: true,
    })
  }

  const enterGift = () => {
    setHasEntered(true)
    celebrate()
  }

  const finishGift = () => {
    celebrate()
    setShowFinalFireworks(true)
    window.setTimeout(() => setShowFinalFireworks(false), 3500)
  }

  return (
    <>
      <AnimatePresence>
        {!hasEntered && <WelcomePopup onEnter={enterGift} />}
      </AnimatePresence>
      {hasEntered && (
        <motion.div
          className="site-shell"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65 }}
        >
          {websiteData.settings.enableParticles && <FloatingParticles />}
          {websiteData.settings.enableFireworks && <Fireworks active={showFinalFireworks} />}
          {/* <Navbar recipient={websiteData.recipient} /> */}
          <main>
            <HeroSection data={websiteData.hero} recipient={websiteData.recipient} year={websiteData.settings.year} />
            <CelebrationSection year={websiteData.settings.year} enabled={websiteData.settings.enableCountdown} />
            <AppreciationSection data={websiteData.appreciation} />
            <MessageSection data={websiteData.letter} sender={websiteData.sender} memories={websiteData.memories} />
            <WishesSection wishes={websiteData.wishes} />
            {/* <DreamsSection data={websiteData.dreams} onCelebrate={celebrate} /> */}
            <FinalSection data={websiteData.final} year={websiteData.settings.year} onCelebrate={finishGift} />
          </main>
          {/* {websiteData.settings.enableMusic && <MusicPlayer />} */}
          <Footer sender={websiteData.sender} year={websiteData.settings.year} />
        </motion.div>
      )}
    </>
  )
}

export default App
