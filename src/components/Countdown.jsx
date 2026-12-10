import { useEffect, useState } from 'react'

const diff = (target) => {
  const ms = Math.max(0, new Date(target).getTime() - Date.now())
  return {
    done: ms === 0,
    days: Math.floor(ms / 864e5),
    hours: Math.floor((ms / 36e5) % 24),
    minutes: Math.floor((ms / 6e4) % 60),
    seconds: Math.floor((ms / 1e3) % 60),
  }
}

export default function Countdown({ target }) {
  const [t, setT] = useState(() => diff(target))
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  if (t.done) return <p className="countdown__done">The light is shining — thank you for celebrating with us!</p>

  return (
    <div className="countdown" role="timer" aria-live="off">
      {['days', 'hours', 'minutes', 'seconds'].map((k) => (
        <div className="countdown__cell" key={k}>
          <span className="countdown__num">{String(t[k]).padStart(2, '0')}</span>
          <span className="countdown__label">{k}</span>
        </div>
      ))}
    </div>
  )
}
