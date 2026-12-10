import { useEffect, useRef, useState } from 'react'
import { musicSrc } from '../config.js'

// Shows only when public/audio/theme.mp3 exists.
export default function MusicToggle({ playRequest }) {
  const audio = useRef(null)
  const [available, setAvailable] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    fetch(musicSrc, { method: 'HEAD' })
      .then((r) => setAvailable(r.ok && (r.headers.get('content-type') || '').includes('audio')))
      .catch(() => setAvailable(false))
  }, [])

  useEffect(() => {
    if (!available || !playRequest || !audio.current) return
    audio.current.volume = 0.5
    audio.current.play().then(() => setPlaying(true)).catch(() => {})
  }, [available, playRequest])

  if (!available) return null

  const toggle = () => {
    const a = audio.current
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {})
    else {
      a.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audio} src={musicSrc} loop preload="auto" />
      <button className={`music-toggle ${playing ? 'is-playing' : ''}`} onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>
        <span /><span /><span />
      </button>
    </>
  )
}
