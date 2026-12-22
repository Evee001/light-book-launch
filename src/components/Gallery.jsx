import { Carousel } from 'react-bootstrap'

const slides = [
  { src: 'img/flyer-8.jpg', alt: 'LIGHT book launch flyer — 30 December 2026, Kapital Klub' },
  { src: 'img/flyer-1.jpg', alt: '10 days to go' },
  { src: 'img/flyer-2.jpg', alt: '8 days to go' },
  { src: 'img/flyer-3.jpg', alt: '6 days to go' },
  { src: 'img/flyer-4.jpg', alt: '4 days to go' },
  { src: 'img/flyer-5.jpg', alt: '2 days to go' },
  { src: 'img/flyer-6.jpg', alt: '1 day to go' },
  { src: 'img/flyer-7.jpg', alt: 'D-day' },
  { src: 'img/cover.jpg', alt: 'Front cover of LIGHT' },
  { src: 'img/back-cover.jpg', alt: 'Back cover of LIGHT' },
]

export default function Gallery() {
  return (
    <Carousel className="gallery" interval={4500} indicators fade={false}>
      {slides.map((s) => (
        <Carousel.Item key={s.src}>
          <img src={s.src} alt={s.alt} loading="lazy" />
        </Carousel.Item>
      ))}
    </Carousel>
  )
}
