import { useState } from 'react'
import Logo from './Logo.jsx'

// Mohamed's original Navbar.jsx — floating rounded bar, hamburger, theme
// toggle, username + gradient initials avatar (click = sign out).
export default function Navbar({ user, onMenuClick, onSignOut, isAdmin = false }) {
  const [dark, setDark] = useState(false)
  const toggleTheme = () => {
    setDark(!dark)
    document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark')
  }
  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'GB'
  const btnStyle = {
    background: 'var(--accent-light)', border: '1px solid var(--border)', borderRadius: 10,
    width: 36, height: 36, minWidth: 36, cursor: 'pointer', flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'all .2s ease', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
    color: 'var(--text)', fontFamily: 'inherit',
  }
  return (
    <nav style={{
      position: 'fixed', top: 12, left: '50%', transform: 'translateX(-50%)',
      width: 'calc(100% - 24px)', maxWidth: 1200, zIndex: 300, padding: '.65rem 1rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '.5rem',
      background: 'var(--nav-bg)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
      borderRadius: 16, border: '1px solid var(--nav-border)',
      fontFamily: 'Inter, system-ui, sans-serif', boxShadow: 'var(--shadow-lg)', boxSizing: 'border-box',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', minWidth: 0, flex: 1, overflow: 'hidden' }}>
        <button onClick={onMenuClick} aria-label="Open menu" style={{ ...btnStyle, flexDirection: 'column', gap: 4 }}>
          {[0, 1, 2].map(i => <span key={i} style={{ display: 'block', width: 16, height: 2, background: 'var(--accent)', borderRadius: 1 }} />)}
        </button>
        <Logo size={30} />
        <div style={{ minWidth: 0, flexShrink: 1 }}>
          <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', letterSpacing: '-.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>GenByte</div>
          <div style={{ fontSize: '.6rem', color: 'var(--muted)', whiteSpace: 'nowrap' }}>
            <b style={{ color: 'var(--accent)' }}>Nasser</b> &amp; <b style={{ color: 'var(--accent)' }}>3laa</b>
          </div>
        </div>
        {isAdmin && (
          <span style={{ background: 'linear-gradient(135deg, var(--accent2), var(--accent))', color: '#fff', fontSize: '.65rem', fontWeight: 700, padding: '.25rem .65rem', borderRadius: 99, letterSpacing: '.05em', whiteSpace: 'nowrap', flexShrink: 0 }}>ADMIN</span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', flexShrink: 0 }}>
        <button onClick={toggleTheme} aria-label={dark ? 'Switch to Light' : 'Switch to Dark'} title={dark ? 'Switch to Light' : 'Switch to Dark'} style={{ ...btnStyle, fontSize: '1rem' }}>
          {dark ? '☀️' : '🌙'}
        </button>
        <span className="hidden sm:inline" style={{ fontSize: '.85rem', fontWeight: 500, color: 'var(--text)', opacity: 0.8, maxWidth: 90, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {user?.name || 'Guest'}
        </span>
        <button onClick={onSignOut} title="Sign Out" aria-label="Sign Out" style={{
          width: 36, height: 36, minWidth: 36, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent2), var(--accent))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '.75rem', fontWeight: 700, color: '#fff', cursor: 'pointer',
          border: '2px solid var(--border)', transition: 'transform .2s ease', flexShrink: 0, fontFamily: 'inherit',
        }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
          {initials}
        </button>
      </div>
    </nav>
  )
}
