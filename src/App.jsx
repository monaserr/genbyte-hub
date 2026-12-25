import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import StudentDashboard from './pages/StudentDashboard.jsx'

// Mohamed's original route flow (frontend/src/App.jsx in monaserr/genbyte):
// Landing (/) -> Login (/login) -> StudentDashboard (/student), sign out -> /.
// Kept as view state so it works as a static GitHub Pages build; the admin
// dashboard needed his Express/Mongo backend, so it is not wired here.
export default function App() {
  const [view, setView] = useState('landing')
  const [loginTab, setLoginTab] = useState('signin')
  const [user, setUser] = useState(null)
  const goLogin = (tab) => { setLoginTab(tab); setView('login') }
  return (
    <AnimatePresence mode="wait">
      <motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: .25, ease: 'easeOut' }}>
        {view === 'landing' && <Landing onSignIn={() => goLogin('signin')} onSignUp={() => goLogin('signup')} />}
        {view === 'login' && (
          <Login initialTab={loginTab} onBack={() => setView('landing')}
            onLogin={(u) => { setUser(u); setView('student') }} />
        )}
        {view === 'student' && (
          <StudentDashboard user={user} onSignOut={() => { setUser(null); setView('landing') }} />
        )}
      </motion.div>
    </AnimatePresence>
  )
}
