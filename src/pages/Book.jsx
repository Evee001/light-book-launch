import { book, purchase } from '../config.js'
import SectionHead from '../components/SectionHead.jsx'
import Todo from '../components/Todo.jsx'

const parts = [
  { n: 'I', name: 'The Awakening', text: 'Recognising your uniqueness, becoming aware of your identity and understanding the pressures that can dim your light.' },
  { n: 'II', name: 'The Discovery', text: 'Understanding identity according to God, seeing Scripture as a mirror and exploring your gifts, interests and purpose.' },
  { n: 'III', name: 'The Manifestation', text: 'Growing through God’s Word, prayer, wise friendships, accountability and habits — then letting faith show in everyday choices.' },
]

const chapters = [
  'The Girl Who Knew She Was Different',
  'When My Light Dimmed',
  'The Turning Point',
  'Who Am I? — Identity According to God',
  'Mirror, Mirror: Seeing God in Me',
  'Distractions, Pressures, and the Battle for Your Light',
  'Steps to Growing as God’s Light',
  'Accountability, Friendship, and Habits',
  'Let Your Light Shine: Becoming a Lighter',
]

const pillars = [
  ['Identity', 'Your identity is rooted in who God says you are, not in what people call you.'],
  ['Purpose', 'You were created intentionally; your life carries meaning and responsibility.'],
  ['Uniqueness', 'Being different can be an invitation to understand your purpose.'],
  ['Peer pressure', 'You do not have to compromise your convictions to belong.'],
  ['Relationships', 'You cannot sustain light in isolation.'],
  ['Restoration', 'Your mistakes do not erase your purpose. You can return, grow and shine again.'],
]

export default function Book() {
  return (
    <>
      <section className="section section--top">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-md-5 text-center reveal">
              <img className="book-3d" src="img/cover.jpg" alt="LIGHT front cover" />
            </div>
            <div className="col-md-7 reveal">
              <p className="kicker">The book</p>
              <h1 className="section-title text-start mb-2">{book.title}</h1>
              <p className="invite-subtitle text-start">{book.subtitle}</p>
              <p className="lede mt-3">
                What does it mean to be LIGHT in a world full of noise, pressure and confusion? This faith-based, teen-friendly
                guide helps young people discover their identity, grow intentionally and shine boldly as God’s light.
              </p>
              <p className="lede fst-italic">You are not lost. You are not behind. You are LIGHT, and it’s time to shine.</p>
              <dl className="facts">
                <div><dt>Author</dt><dd>{book.authorFull}</dd></div>
                <div><dt>ISBN</dt><dd>{book.isbn}</dd></div>
                <div><dt>Formats</dt><dd><Todo>{purchase.formats}</Todo></dd></div>
                <div><dt>Price</dt><dd><Todo>{purchase.price}</Todo></dd></div>
              </dl>
              {purchase.link
                ? <a className="btn btn-gold btn-lg mt-2" href={purchase.link} target="_blank" rel="noopener">Get your copy</a>
                : <p className="small-caps mt-2"><span className="todo">Purchase link coming soon</span> · {purchase.note}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--blush">
        <div className="container">
          <SectionHead kicker="Three movements" title="The Journey" />
          <div className="row g-4">
            {parts.map((p, i) => (
              <div className="col-md-4 reveal" key={p.n} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="part-card">
                  <span className="part-card__n">{p.n}</span>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <SectionHead kicker="Inside" title="Contents" />
          <ol className="chapters reveal">
            <li><span>Introduction</span></li>
            {chapters.map((c, i) => <li key={c}><b>{String(i + 1).padStart(2, '0')}</b><span>{c}</span></li>)}
            <li><span>Conclusion — The Journey Continues</span></li>
          </ol>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <SectionHead kicker="Key messages" title="Truths to carry" light />
          <div className="row g-3">
            {pillars.map(([h, t]) => (
              <div className="col-sm-6 col-lg-4 reveal" key={h}>
                <div className="pillar"><h4>{h}</h4><p>{t}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
