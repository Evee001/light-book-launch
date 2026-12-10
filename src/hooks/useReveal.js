import { useEffect } from 'react'

// Fades in any element with the .reveal class as it scrolls into view.
export default function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-revealed)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-revealed')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    // wait a tick so the new page's DOM is in place
    const t = setTimeout(() => document.querySelectorAll('.reveal:not(.is-revealed)').forEach((el) => io.observe(el)), 30)
    return () => {
      clearTimeout(t)
      io.disconnect()
    }
  }, [dep])
}
