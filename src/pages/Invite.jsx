import { Link } from 'react-router-dom'
import { book, event } from '../config.js'
import Fleuron from '../components/Fleuron.jsx'
import Countdown from '../components/Countdown.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Gallery from '../components/Gallery.jsx'
import Sponsorship from '../components/Sponsorship.jsx'

export default function Invite() {
  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="container">
          <article className="card-invite reveal">
            <p className="kicker kicker--gold">{event.venue} · {event.city}</p>
            <p className="invite-lead">
              With a grateful heart, we hereby request<br />
              the honor of your presence<br />
              at the launch of
            </p>
            <h1 className="invite-title">LIGHT</h1>
            <p className="invite-subtitle">{book.subtitle}</p>
            <p className="invite-by"><em>by</em></p>
            <p className="invite-author">{book.author}</p>
            <p className="invite-alias">({book.alias})</p>
            <Fleuron className="my-3" />
            <p className="invite-date">{event.dateLong}</p>
            <p className="kicker kicker--gold mb-1">{event.yearWords}</p>
            <p className="invite-times">Red Carpet <strong>1:00 pm</strong> &nbsp;|&nbsp; Main Event <strong>2:00 pm</strong></p>
            <p className="kicker mt-4">Worship, conversation & book signing to follow</p>
          </article>
        </div>
      </section>

      <section className="section section--green">
        <div className="container text-center">
          <SectionHead kicker="Counting down" title="Until we let the light shine" light />
          <div className="reveal"><Countdown target={event.start} /></div>
          <p className="slogan reveal">{book.slogan}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5 text-center reveal">
              <img className="book-3d" src="img/cover.jpg" alt="LIGHT book cover" />
            </div>
            <div className="col-lg-7 reveal">
              <p className="kicker">About the book</p>
              <h2 className="section-title text-start">You were not created to blend in.<br /><em>You were created to shine.</em></h2>
              <p className="lede">
                In a world constantly defining who young people should be, <strong>LIGHT</strong> offers a refreshing invitation
                to discover who God says you are. Through honest personal stories, biblical insight and practical reflection,
                Deborah Oladeji walks readers from confusion to identity, from conformity to conviction.
              </p>
              <p className="lede">This is more than a book launch. It is an invitation to a generation to rediscover its identity and embrace its responsibility to shine.</p>
              <div className="d-flex flex-wrap gap-2 mt-4">
                <Link to="/book" className="btn btn-green">Explore the book</Link>
                <Link to="/details" className="btn btn-outline-green">RSVP & details</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--blush">
        <div className="container">
          <SectionHead kicker="Watch" title="Something new is coming" />
          <div className="teaser reveal">
            <video src="media/teaser.mp4" poster="media/teaser-poster.jpg" controls playsInline preload="none" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead kicker="The countdown" title="Ten days to LIGHT" />
          <div className="reveal"><Gallery /></div>
        </div>
      </section>

      <Sponsorship />

      <section className="section section--green thanks">
        <div className="container text-center">
          <SectionHead title="Thanking God" light />
          <p className="thanks__text reveal">
            For every teenager who has ever felt different, unseen or unsure of who they are — this is for you.
            Come celebrate with us as we send this message out to a generation.
          </p>
          <p className="thanks__verse reveal">
            “You are the light of the world. A town built on a hill cannot be hidden.”
            <span>Matthew 5:14</span>
          </p>
          <p className="kicker kicker--gold mt-4">{book.hashtag} · #DiscoverEmbraceShine · #CoachDee</p>
        </div>
      </section>
    </>
  )
}
