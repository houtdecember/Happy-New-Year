import { useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.play()
      setPlaying(true)
      setUnavailable(false)
    } catch {
      setPlaying(false)
      setUnavailable(true)
    }
  }

  const toggleMute = () => {
    const nextMuted = !muted
    setMuted(nextMuted)
    if (audioRef.current) audioRef.current.muted = nextMuted
  }

  return (
    <div className="music-player" aria-label="Optional background music controls">
      <audio ref={audioRef} src="/audio/background-music.mp3" loop preload="none" onError={() => { if (playing) setUnavailable(true) }} onEnded={() => setPlaying(false)} />
      <button type="button" onClick={togglePlayback} aria-label={playing ? 'Pause background music' : 'Play background music'} title={unavailable ? 'Add background-music.mp3 to public/audio' : playing ? 'Pause music' : 'Play music'}>
        {playing ? <Pause size={17} /> : <Play size={17} />}
      </button>
      <span className="music-status" aria-live="polite">{unavailable ? 'Add a music file' : playing ? 'Now playing' : 'Music off'}</span>
      <button type="button" onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'} title={muted ? 'Unmute' : 'Mute'}>
        {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
      </button>
    </div>
  )
}