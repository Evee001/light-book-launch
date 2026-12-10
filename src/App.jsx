import { useEffect, useState } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import Envelope from './components/Envelope.jsx'
import Masthead from './components/Masthead.jsx'
import BottomNav from './components/BottomNav.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import Invite from './pages/Invite.jsx'
import Programme from './pages/Programme.jsx'
import Book from './pages/Book.jsx'
import Author from './pages/Author.jsx'
import Details from './pages/Details.jsx'
import useReveal from './hooks/useReveal.js'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

function Shell() {
  const { pathname } = useLocation()
  useReveal(pathname)
  return (
    <>
      <ScrollToTop />
      <Masthead />
      <main className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Invite />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/book" element={<Book />} />
          <Route path="/author" element={<Author />} />
          <Route path="/details" element={<Details />} />
          <Route path="*" element={<Invite />} />
        </Routes>
      </main>
      <BottomNav />
    </>
  )
}

export default function App() {
  const [opened, setOpened] = useState(() => { try { return sessionStorage.getItem('light-opened') === '1' } catch { return false } })
  const [playRequest, setPlayRequest] = useState(0)

  const open = () => {
    try { sessionStorage.setItem('light-opened', '1') } catch { /* storage unavailable */ }
    setOpened(true)
    setPlayRequest((n) => n + 1) // user gesture → allowed to start music
  }

  return (
    <HashRouter>
      {!opened && <Envelope onOpen={open} />}
      <div className={`app ${opened ? 'is-open' : 'is-sealed'}`} aria-hidden={!opened}>
        <Shell />
      </div>
      <MusicToggle playRequest={playRequest} />
    </HashRouter>
  )
}
