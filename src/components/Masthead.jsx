import { Link } from 'react-router-dom'
import { event } from '../config.js'

export default function Masthead() {
  return (
    <header className="masthead">
      <Link to="/" className="masthead__mark">LIGHT</Link>
      <span className="masthead__date">{event.dateShort}</span>
    </header>
  )
}
