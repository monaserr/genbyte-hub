import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../components/Logo.jsx'
import Footer from '../components/Footer.jsx'

// Mohamed's original Login.jsx — centred glass card, Sign In / Sign Up tabs,
// same fields, placeholders and validation messages. Demo auth (no backend):
// a valid submit opens the student dashboard.
export default function Login({ initialTab = 'signin', onLogin, onBack }) {
  const [tab, setTab] = useState(initialTab)
  const [form, setForm] = useState({ name: '', email: '', password: '', year: 'Year 1' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleTabChange = (newTab) => {
    setTab(newTab); setForm({ name: '', email: '', password: '', year: 'Year 1' }); setError('')
  }
  const handleSubmit = (e) => {
    e.preventDefault(); setError('')
    if (!form.email?.trim()) { setError('Email is required'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError('Please enter a valid email address'); return }
    if (!form.password?.trim()) { setError('Password is required'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    if (tab === 'signup' && !form.name?.trim()) { setError('Full name is required'); return }
    setLoading(true)
    setTimeout(() => {
      const name = tab === 'signup' ? form.name.trim()
        : form.email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
      onLogin({ name, email: form.email, year: form.year, role: 'student' })
    }, 450)
  }
  const inp = {
    width: '100%', background: 'var(--bg2)', border: '1px solid var(--border)',
    borderRadius: 12, padding: '.7rem .9rem', color: 'var(--text)', fontSize: '.88rem',
    outline: 'none', fontFamily: 'inherit', marginBottom: '.9rem', transition: 'all .2s ease', boxSizing: 'border-box',
  }
  return (
    <div style={{
      background: 'var(--bg)', minHeight: '100dvh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, system-ui, sans-serif',
      position: 'relative', overflow: 'hidden', zIndex: 1, padding: '1rem 0',
    }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, var(--accent), transparent 70%)', filter: 'blur(80px)', opacity: .15, top: -100, left: -100 }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, var(--muted), transparent 70%)', filter: 'blur(80px)', opacity: .15, bottom: -80, right: -60 }} />
      </div>
      <motion.form onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: .45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'var(--surface)', backdropFilter: 'blur(30px)', WebkitBackdropFilter: 'blur(30px)',
          border: '1.5px solid var(--border)', borderRadius: 24, padding: '2.5rem',
          width: 'calc(100% - 2rem)', maxWidth: 400, margin: '1rem', zIndex: 1, boxShadow: 'var(--shadow-lg)', boxSizing: 'border-box',
        }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <button type="button" onClick={onBack} aria-label="Back to home" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginBottom: '.75rem' }}>
            <Logo size={44} />
          </button>
          <div style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--text)', letterSpacing: '-.02em' }}>GenByte</div>
          <div style={{ fontSize: '.7rem', color: 'var(--muted)', marginTop: '.3rem' }}>
            <b style={{ color: 'var(--accent)' }}>Nasser</b> &amp; <b style={{ color: 'var(--accent)' }}>3laa</b>
          </div>
        </div>
        <div role="tablist" aria-label="Sign in or sign up" style={{ display: 'flex', background: 'var(--bg2)', borderRadius: 12, padding: 4, marginBottom: '1.8rem', gap: 4, border: '1px solid var(--border)' }}>
          {['signin', 'signup'].map(t => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => handleTabChange(t)} style={{
              flex: 1, padding: '.5rem', borderRadius: 9, fontSize: '.82rem', fontWeight: 500,
              cursor: 'pointer', border: 'none', fontFamily: 'inherit', transition: 'all .2s ease',
              background: tab === t ? 'var(--accent-light)' : 'transparent',
              color: tab === t ? 'var(--accent)' : 'var(--muted)',
              boxShadow: tab === t ? '0 4px 12px rgba(243,159,90,.15)' : 'none',
            }}>{t === 'signin' ? 'Sign In' : 'Sign Up'}</button>
          ))}
        </div>
        <AnimatePresence mode="popLayout" initial={false}>
          {tab === 'signup' && (
            <motion.input key="name" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              style={inp} name="name" placeholder="Full Name" autoComplete="name" value={form.name} onChange={handleChange} />
          )}
        </AnimatePresence>
        <input style={inp} name="email" type="email" placeholder="you@benha.edu.eg" autoComplete="email" value={form.email} onChange={handleChange} />
        <AnimatePresence mode="popLayout" initial={false}>
          {tab === 'signup' && (
            <motion.select key="year" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              style={inp} name="year" aria-label="Year" value={form.year} onChange={handleChange}>
              <option>Year 1</option><option>Year 2</option><option>Year 3</option><option>Year 4</option>
            </motion.select>
          )}
        </AnimatePresence>
        <input style={inp} name="password" type="password" placeholder="••••••••"
          autoComplete={tab === 'signin' ? 'current-password' : 'new-password'} value={form.password} onChange={handleChange} />
        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" style={{
              color: '#e05555', fontSize: '.8rem', marginBottom: '.9rem', textAlign: 'center',
              background: 'rgba(248,113,113,.12)', padding: '.6rem', borderRadius: 10, border: '1px solid rgba(248,113,113,.2)',
            }}>{error}</motion.div>
          )}
        </AnimatePresence>
        <motion.button type="submit" disabled={loading} whileHover={loading ? {} : { y: -2 }} whileTap={loading ? {} : { scale: .98 }} style={{
          width: '100%', background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          color: '#fff', border: 'none', borderRadius: 12, padding: '.75rem', fontWeight: 600,
          fontSize: '.9rem', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit',
          opacity: loading ? .7 : 1, boxShadow: '0 8px 24px rgba(243,159,90,.25)',
        }}>{loading ? 'Loading...' : tab === 'signin' ? 'Sign In' : 'Create Account'}</motion.button>
      </motion.form>
      <Footer links={[
        { label: 'Home', onClick: onBack },
        { label: 'Sign In', onClick: () => handleTabChange('signin') },
        { label: 'Sign Up', onClick: () => handleTabChange('signup') },
      ]} />
    </div>
  )
}
