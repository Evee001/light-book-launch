import { event, programme } from '../config.js'
import SectionHead from '../components/SectionHead.jsx'
import Todo from '../components/Todo.jsx'
import AddToCalendar from '../components/AddToCalendar.jsx'

export default function Programme() {
  return (
    <section className="section section--top">
      <div className="container narrow">
        <SectionHead kicker={event.dateShort} title="Order of the Day" />
        <ol className="timeline">
          {programme.map((p, i) => (
            <li className="timeline__item reveal" key={i} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="timeline__time"><Todo>{p.time}</Todo></span>
              <div>
                <h3 className="timeline__title">{p.title}</h3>
                <p className="timeline__note">{p.note}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="panel reveal text-center">
          <p className="kicker">Venue</p>
          <h3 className="panel__title">{event.venue}</h3>
          <p>{event.venueAddress}</p>
          <p className="small-caps mb-3">Dress code: <Todo>{event.dressCode}</Todo></p>
          <AddToCalendar />
        </div>
      </div>
    </section>
  )
}
