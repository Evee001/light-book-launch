import { useState } from 'react'
import { Form, Button, Row, Col, Alert } from 'react-bootstrap'
import { contact, book } from '../config.js'

export default function RsvpForm() {
  const [data, setData] = useState({ name: '', phone: '', guests: '1', attending: 'yes', message: '' })
  const [status, setStatus] = useState(null)
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value })

  if (contact.rsvpUrl) {
    return (
      <div className="text-center">
        <a className="btn btn-gold btn-lg" href={contact.rsvpUrl} target="_blank" rel="noopener">RSVP now</a>
      </div>
    )
  }

  const submit = (e) => {
    e.preventDefault()
    const text =
      `RSVP — ${book.title} Book Launch\n` +
      `Name: ${data.name}\nPhone: ${data.phone}\n` +
      `Attending: ${data.attending === 'yes' ? 'Yes, I will be there' : 'Sorry, I can’t make it'}\n` +
      `Number of guests: ${data.guests}\n` +
      (data.message ? `Message: ${data.message}` : '')
    if (!contact.whatsapp) {
      setStatus('missing')
      return
    }
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setStatus('sent')
  }

  return (
    <Form onSubmit={submit} className="rsvp">
      <Row className="g-3">
        <Col md={6}>
          <Form.Group controlId="rsvp-name">
            <Form.Label>Full name</Form.Label>
            <Form.Control required value={data.name} onChange={set('name')} placeholder="Your name" />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="rsvp-phone">
            <Form.Label>Phone / WhatsApp</Form.Label>
            <Form.Control required type="tel" value={data.phone} onChange={set('phone')} placeholder="080…" />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="rsvp-attending">
            <Form.Label>Will you attend?</Form.Label>
            <Form.Select value={data.attending} onChange={set('attending')}>
              <option value="yes">Yes, I’ll be there</option>
              <option value="no">Sorry, I can’t make it</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="rsvp-guests">
            <Form.Label>Number of guests (including you)</Form.Label>
            <Form.Select value={data.guests} onChange={set('guests')}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="rsvp-msg">
            <Form.Label>A note for Coach Dee (optional)</Form.Label>
            <Form.Control as="textarea" rows={2} value={data.message} onChange={set('message')} />
          </Form.Group>
        </Col>
        <Col xs={12} className="text-center">
          <Button type="submit" className="btn-gold btn-lg">Send my RSVP</Button>
        </Col>
      </Row>
      {status === 'missing' && (
        <Alert variant="warning" className="mt-3 mb-0">RSVP number not set yet — add it in <code>src/config.js</code> (contact.whatsapp).</Alert>
      )}
      {status === 'sent' && <Alert variant="success" className="mt-3 mb-0">Thank you! WhatsApp has opened with your RSVP — just press send.</Alert>}
    </Form>
  )
}
