import { book } from '../config.js'
import SectionHead from '../components/SectionHead.jsx'

export default function Author() {
  return (
    <section className="section section--top">
      <div className="container narrow">
        <SectionHead kicker="Meet the author" title={book.authorFull} />
        <div className="author reveal">
          <div className="author__photo">
            <img src="img/author.jpg" alt={`${book.author}, author of LIGHT`} />
          </div>
          <p className="kicker kicker--gold text-center mt-3">Popularly known as {book.alias}</p>
        </div>
        <div className="prose reveal">
          <p>
            <strong>Deborah Oluwatosin Oladeji</strong>, popularly known as Coach Dee, is a faith-driven mentor, teacher and
            youth advocate passionate about helping teenagers discover their identity in Christ, understand their purpose and
            grow into everything God has designed them to be.
          </p>
          <p>
            Her passion for young people shows in her commitment to teaching, mentoring and creating meaningful
            conversations around faith, identity, personal growth and purposeful living. Drawing from her own experiences,
            spiritual journey and encounters with God, she writes with honesty and intentionality.
          </p>
          <p>
            In <em>LIGHT</em>, she invites a generation of young people to look beyond societal labels, embrace their
            God-given identity and become intentional about the lives they are called to live.
          </p>
          <blockquote className="pull">
            Her desire is simple: to see young people become conscious of their identity, confident in their purpose and
            courageous enough to let their light shine.
          </blockquote>
        </div>
      </div>
    </section>
  )
}
