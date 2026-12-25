import { motion } from 'framer-motion'
import Logo from './Logo.jsx'

// Designed GenByte footer in his own identity: glass card, theme variables,
// hexagon logo, "Naaserr & 3laaa", working nav links (passed per view),
// GitHub / LinkedIn, copyright and Powered by MNX.
const socials = [
  {
    label: 'GitHub', href: 'https://github.com/monaserr',
    icon: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
  },
  {
    label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohamed-nasser-9588a533b',
    icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  },
]

export default function Footer({ links = [] }) {
  return (
    <footer style={{
      position: 'relative', zIndex: 1, width: 'min(960px, calc(100% - 2rem))',
      margin: '0 auto 1.25rem', boxSizing: 'border-box',
      background: 'var(--glass-bg)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid var(--glass-border)', borderRadius: 20, boxShadow: 'var(--shadow)',
      fontFamily: 'Inter, system-ui, sans-serif', color: 'var(--text)', overflow: 'hidden',
    }}>
      <div style={{
        display: 'grid', gap: '1.5rem', padding: '1.6rem 1.6rem 1.2rem',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem' }}>
            <Logo size={34} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '-.02em' }}>GenByte</div>
              <div style={{ fontSize: '.6rem', color: 'var(--muted)' }}>
                <b style={{ color: 'var(--accent)' }}>Naaserr</b> &amp; <b style={{ color: 'var(--accent)' }}>3laaa</b>
              </div>
            </div>
          </div>
          <p style={{ fontSize: '.8rem', lineHeight: 1.7, color: 'var(--text-50)', margin: '.85rem 0 0', maxWidth: 300 }}>
            Summaries, exams, videos, GPA calculator, and university links — all in one place, built by students for students.
          </p>
        </div>
        {links.length > 0 && (
          <nav aria-label="Footer">
            <div style={{ fontSize: '.68rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.7rem' }}>Explore</div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '.45rem' }}>
              {links.map(l => (
                <li key={l.label}>
                  <motion.button whileHover={{ x: 3, color: 'var(--accent)' }} whileTap={{ scale: .97 }} onClick={l.onClick}
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'inherit', fontSize: '.84rem', fontWeight: 500, color: 'var(--text-70)' }}>
                    {l.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div>
          <div style={{ fontSize: '.68rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.7rem' }}>Connect</div>
          <div style={{ display: 'flex', gap: '.55rem' }}>
            {socials.map(s => (
              <motion.a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}
                whileHover={{ y: -3, scale: 1.06 }} whileTap={{ scale: .94 }}
                style={{
                  width: 38, height: 38, borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'var(--accent-light)', border: '1px solid var(--border)', color: 'var(--accent)',
                }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.icon}</svg>
              </motion.a>
            ))}
          </div>
          <p style={{ fontSize: '.78rem', color: 'var(--text-50)', margin: '.8rem 0 0', lineHeight: 1.6 }}>
            Built for Computing &amp; Bioinformatics Engineers.
          </p>
        </div>
      </div>
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: '.4rem 1rem', alignItems: 'center', justifyContent: 'space-between',
        padding: '.85rem 1.6rem', borderTop: '1px solid var(--border)', fontSize: '.78rem', color: 'var(--text-50)',
      }}>
        <span>© {new Date().getFullYear()} GenByte · Nasser &amp; 3laa</span>
        <span>Powered by{' '}
          <a href="https://www.linkedin.com/in/mohamed-nasser-9588a533b" target="_blank" rel="noreferrer"
            style={{ fontWeight: 700, color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: 3 }}>MNX</a>
        </span>
      </div>
    </footer>
  )
}
