import { useState } from 'react'
import { book } from '../config.js'

export default function Envelope({ onOpen }) {
  const [opening, setOpening] = useState(false)
  const handle = () => {
    if (opening) return
    setOpening(true)
    setTimeout(onOpen, 1300)
  }
  return (
    <div className={`envelope-screen ${opening ? 'is-opening' : ''}`}>
      <div className="rays" aria-hidden="true" />
      <button className="envelope" onClick={handle} aria-label="Open the invitation">
        <span className="envelope__back" />
        <span className="envelope__letter">
          <span className="envelope__letter-title">LIGHT</span>
          <span className="envelope__letter-sub">You are invited</span>
        </span>
        <span className="envelope__pocket" />
        <span className="envelope__flap" />
        <span className="envelope__seal">L</span>
      </button>
      <p className="envelope__cta">Tap to open</p>
      <p className="envelope__tag">{book.hashtag}</p>
      <p className="envelope__hint">Best with the sound on</p>
    </div>
  )
}
