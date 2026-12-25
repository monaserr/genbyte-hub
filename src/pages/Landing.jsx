import { motion } from 'framer-motion'
import Logo from '../components/Logo.jsx'
import Footer from '../components/Footer.jsx'

// Mohamed's original Landing.jsx — fixed top nav, centred hero, green-dot
// badge, gradient "GenByte", Get Started Free / View Dashboard.
// Dynamic polish: staggered entrance + hover/tap motion, design unchanged.
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 },
  transition: { delay, duration: .5, ease: [0.22, 1, 0.36, 1] },
})

export default function Landing({ onSignIn, onSignUp }) {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100dvh', color: 'var(--text)', fontFamily: 'Inter, system-ui, sans-serif', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
      <nav style={{
        position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 300,
        padding: '.7rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'var(--nav-bg)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--nav-border)', boxSizing: 'border-box',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem' }}>
          <Logo />
          <div>
            <div style={{ fontWeight: 700, fontSize: '.95rem', color: 'var(--text)' }}>GenByte</div>
            <div style={{ fontSize: '.58rem', color: 'var(--muted)' }}>
              <b style={{ color: 'var(--accent)' }}>Naaserr</b> &amp; <b style={{ color: 'var(--accent)' }}>3laaa</b>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '.6rem' }}>
          <motion.button {...{ whileHover: { y: -1 }, whileTap: { scale: .97 } }} onClick={onSignIn} style={{
            background: 'var(--accent-light)', color: 'var(--text)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '.45rem 1rem', fontSize: '.82rem', cursor: 'pointer', fontFamily: 'inherit',
          }}>Sign In</motion.button>
          <motion.button {...{ whileHover: { y: -1 }, whileTap: { scale: .97 } }} onClick={onSignUp} style={{
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: '#fff', border: 'none',
            borderRadius: 10, padding: '.45rem 1rem', fontSize: '.82rem', cursor: 'pointer', fontFamily: 'inherit',
          }}>Sign Up</motion.button>
        </div>
      </nav>

      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '6rem 1.5rem 3rem',
      }}>
        <motion.div {...rise(0)} style={{
          display: 'inline-flex', alignItems: 'center', gap: '.5rem', background: 'var(--accent-light)',
          border: '1px solid var(--border)', borderRadius: 99, padding: '.35rem 1rem',
          fontSize: '.75rem', color: 'var(--accent)', marginBottom: '1.5rem',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          Built for Computing &amp; Bioinformatics Engineers
        </motion.div>
        <motion.h1 {...rise(.08)} style={{
          fontSize: 'clamp(2.2rem,6vw,4rem)', fontWeight: 800, letterSpacing: '-.04em',
          lineHeight: 1.05, margin: '0 0 1.2rem', color: 'var(--text)',
        }}>
          Your academic hub<br />
          for <span style={{ background: 'linear-gradient(135deg, var(--accent), #8B8FD9)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' }}>GenByte</span>
        </motion.h1>
        <motion.p {...rise(.16)} style={{ fontSize: '1rem', color: 'var(--text-50)', maxWidth: 460, lineHeight: 1.75, margin: '0 0 2.5rem' }}>
          Summaries, exams, videos, GPA calculator, and university links — all in one place, built by students for students.
        </motion.p>
        <motion.div {...rise(.24)} style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <motion.button whileHover={{ y: -2, boxShadow: '0 0 32px rgba(243,159,90,.45)' }} whileTap={{ scale: .97 }} onClick={onSignUp} style={{
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: '#fff', border: 'none',
            borderRadius: 10, padding: '.72rem 1.6rem', fontSize: '.9rem', fontWeight: 600,
            cursor: 'pointer', boxShadow: '0 0 24px rgba(243,159,90,.35)', fontFamily: 'inherit',
          }}>Get Started Free</motion.button>
          <motion.button whileHover={{ y: -2 }} whileTap={{ scale: .97 }} onClick={onSignIn} style={{
            background: 'var(--accent-light)', color: 'var(--text)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '.72rem 1.6rem', fontSize: '.9rem', cursor: 'pointer', fontFamily: 'inherit',
          }}>View Dashboard →</motion.button>
        </motion.div>
      </div>
      <Footer links={[
        { label: 'Sign In', onClick: onSignIn },
        { label: 'Sign Up', onClick: onSignUp },
        { label: 'Get Started Free', onClick: onSignUp },
        { label: 'View Dashboard →', onClick: onSignIn },
      ]} />
    </div>
  )
}
