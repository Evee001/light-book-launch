import { Carousel } from 'react-bootstrap'

const slides = [
  { src: 'img/countdown-1.jpg', alt: '10 days to go — LIGHT book launch flyer' },
  { src: 'img/countdown-4.jpg', alt: '8 days to go — reader with LIGHT' },
  { src: 'img/countdown-2.jpg', alt: '6 days to go — LIGHT book launch flyer' },
  { src: 'img/countdown-3.jpg', alt: '4 days to go — LIGHT on a bookshelf' },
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
