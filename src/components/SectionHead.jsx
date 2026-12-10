import Fleuron from './Fleuron.jsx'

export default function SectionHead({ kicker, title, light = false }) {
  return (
    <div className={`section-head reveal ${light ? 'section-head--light' : ''}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className="section-title">{title}</h2>
      <Fleuron />
    </div>
  )
}
