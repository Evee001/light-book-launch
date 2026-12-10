import { NavLink } from 'react-router-dom'

const Icon = ({ d }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
)

const items = [
  { to: '/', label: 'Invite', icon: <Icon d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>} /> },
  { to: '/programme', label: 'Programme', icon: <Icon d={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>} /> },
  { to: '/book', label: 'The Book', icon: <Icon d={<><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /></>} /> },
  { to: '/author', label: 'Author', icon: <Icon d={<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>} /> },
  { to: '/details', label: 'Details', icon: <Icon d={<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>} /> },
]

export default function BottomNav() {
  return (
    <nav className="pillnav" aria-label="Sections">
      {items.map((it) => (
        <NavLink key={it.to} to={it.to} end className={({ isActive }) => `pillnav__item ${isActive ? 'is-active' : ''}`}>
          {it.icon}
          <span>{it.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
