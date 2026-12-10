import { Dropdown } from 'react-bootstrap'
import { book, event } from '../config.js'

const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export default function AddToCalendar() {
  const title = `${book.title} Book Launch — ${book.author}`
  const details = `Launch of "${book.title}: ${book.subtitle}" by ${book.author} (${book.alias}). Red carpet 1pm, main event 2pm. ${book.slogan}`
  const location = event.venueAddress

  const google =
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${stamp(event.redCarpet)}/${stamp(event.end)}` +
    `&details=${encodeURIComponent(details)}` +
    `&location=${encodeURIComponent(location)}`

  const downloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LIGHT Book Launch//EN', 'BEGIN:VEVENT',
      `UID:light-launch-20261230@light`, `DTSTAMP:${stamp(new Date().toISOString())}`,
      `DTSTART:${stamp(event.redCarpet)}`, `DTEND:${stamp(event.end)}`,
      `SUMMARY:${title}`, `DESCRIPTION:${details}`, `LOCATION:${location}`,
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'light-book-launch.ics' })
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Dropdown className="d-inline-block">
      <Dropdown.Toggle className="btn-gold" id="add-cal">Add to my calendar</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item href={google} target="_blank" rel="noopener">Google Calendar</Dropdown.Item>
        <Dropdown.Item onClick={downloadIcs}>Apple / Outlook (.ics)</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  )
}
