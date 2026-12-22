import { Accordion } from 'react-bootstrap'
import { contact, event, purchase } from '../config.js'
import SectionHead from '../components/SectionHead.jsx'
import RsvpForm from '../components/RsvpForm.jsx'
import AddToCalendar from '../components/AddToCalendar.jsx'
import Todo from '../components/Todo.jsx'
import PaymentDetails from '../components/PaymentDetails.jsx'
import Sponsorship from '../components/Sponsorship.jsx'

export default function Details() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(event.mapQuery)}&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`
  return (
    <>
      <section className="section section--top">
        <div className="container narrow">
          <SectionHead kicker="Kindly respond" title="RSVP" />
          <div className="panel reveal"><RsvpForm /></div>
        </div>
      </section>

      <section className="section section--blush">
        <div className="container">
          <SectionHead kicker="The venue" title={event.venue} />
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-5 reveal">
              <div className="panel h-100">
                <p className="mb-1"><strong>{event.venueAddress}</strong></p>
                <p className="mb-3">{event.dateLong}, 2026</p>
                <ul className="list-unstyled schedule">
                  <li><span>Red Carpet</span><b>1:00 pm</b></li>
                  <li><span>Main Event</span><b>2:00 pm</b></li>
                </ul>
                <div className="d-flex flex-wrap gap-2 mt-3">
                  <a className="btn btn-green" href={mapLink} target="_blank" rel="noopener">Get directions</a>
                  <AddToCalendar />
                </div>
              </div>
            </div>
            <div className="col-lg-7 reveal">
              <div className="map">
                <iframe title={`Map to ${event.venue}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <SectionHead kicker="Good to know" title="Details" />
          <Accordion className="faq reveal" defaultActiveKey="0">
            <Accordion.Item eventKey="0">
              <Accordion.Header>Who is the launch for?</Accordion.Header>
              <Accordion.Body>Teenagers and young people first — and every parent, teacher, mentor, youth leader and church community who walks with them.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>Is there a dress code?</Accordion.Header>
              <Accordion.Body>{event.dressCode}.</Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
              <Accordion.Header>Can I buy the book at the event?</Accordion.Header>
              <Accordion.Body>
                Yes. {purchase.note} The book costs <strong>{purchase.price}</strong>, and you can also get your copy online now:
                <PaymentDetails compact />
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="3">
              <Accordion.Header>Who do I contact?</Accordion.Header>
              <Accordion.Body>
                Phone / WhatsApp: <a href={`tel:${contact.phone}`}>{contact.phone}</a><br />
                Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>
      </section>
      <Sponsorship />
    </>
  )
}
