import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, animate } from 'framer-motion'
import Navbar from '../components/Navbar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Footer from '../components/Footer.jsx'
import { subjects as allSubjects } from '../data.js'

// Mohamed's original StudentDashboard.jsx — same sections, labels, icons,
// colours and layout (Overview / Subjects / My Tasks / Assignments /
// GPA Calculator / Uni Links). Dynamic: animated section transitions,
// staggered cards, animated GPA number, layout-animated tasks, modal motion.
// Demo data instead of his Express API; light-mode text uses his CSS
// variables instead of hard-coded white (which was invisible on light).
const grades = { 'A+': 4, 'A': 4, 'A-': 3.7, 'B+': 3.3, 'B': 3, 'B-': 2.7, 'C+': 2.3, 'C': 2, 'C-': 1.7, 'D': 1, 'F': 0 }
const head = (title, sub) => (
  <div style={{ marginBottom: '1.5rem' }}>
    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{title}</h2>
    <p style={{ fontSize: '.82rem', color: 'var(--text-50)', marginTop: '.25rem' }}>{sub}</p>
  </div>
)
const emptyBox = (icon, title, sub) => (
  <div className="glass" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 2rem', textAlign: 'center', gap: '.75rem' }}>
    <div style={{ fontSize: '2.5rem', opacity: .3 }}>{icon}</div>
    <div style={{ fontSize: '.95rem', fontWeight: 600, color: 'var(--text-50)' }}>{title}</div>
    {sub && <div style={{ fontSize: '.8rem', color: 'var(--text-30)', maxWidth: 280, lineHeight: 1.6 }}>{sub}</div>}
  </div>
)
function AnimatedNumber({ value }) {
  const ref = useRef(null); const prev = useRef(0)
  useEffect(() => {
    const controls = animate(prev.current, parseFloat(value) || 0, {
      duration: .6, ease: [0.22, 1, 0.36, 1],
      onUpdate: v => { if (ref.current) ref.current.textContent = v.toFixed(2) },
    })
    prev.current = parseFloat(value) || 0
    return () => controls.stop()
  }, [value])
  return <span ref={ref}>{value}</span>
}

export default function StudentDashboard({ user, onSignOut }) {
  const [section, setSection] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedYear, setSelectedYear] = useState(user?.year || 'Year 1')
  const [todos, setTodos] = useState([
    { id: 1, text: 'Revise Sorting traces — every pass on its own line', done: true },
    { id: 2, text: 'Database: views, procedures, triggers templates', done: true },
    { id: 3, text: 'Networks: Caesar, Vigenère, RSA practice', done: false },
  ])
  const [todoInput, setTodoInput] = useState('')
  const [todoFilter, setTodoFilter] = useState('all')
  const [contentModal, setContentModal] = useState(null)
  const [gpaRows, setGpaRows] = useState([
    { id: 1, name: '', credits: 3, grade: 'B' },
    { id: 2, name: '', credits: 3, grade: 'A' },
  ])
  const subjects = allSubjects.filter(s => s.year === selectedYear)
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setContentModal(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleSelect = (id) => {
    if (id === 'signout') { onSignOut(); return }
    setSection(id); setSidebarOpen(false)
  }
  const addTodo = () => {
    if (!todoInput.trim()) return
    setTodos([{ id: Date.now(), text: todoInput.trim(), done: false }, ...todos]); setTodoInput('')
  }
  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id))
  const filteredTodos = todoFilter === 'all' ? todos : todoFilter === 'done' ? todos.filter(t => t.done) : todos.filter(t => !t.done)
  const calcGPA = () => {
    let pts = 0, cr = 0
    gpaRows.forEach(r => { pts += (+r.credits || 0) * (grades[r.grade] || 0); cr += (+r.credits || 0) })
    return cr > 0 ? (pts / cr).toFixed(2) : '0.00'
  }
  const gpa = calcGPA()
  const gpaLetter = gpa >= 4 ? 'A+' : gpa >= 3.7 ? 'A-' : gpa >= 3.3 ? 'B+' : gpa >= 3 ? 'B' : gpa >= 2.7 ? 'B-' : gpa >= 2.3 ? 'C+' : gpa >= 2 ? 'C' : gpa >= 1 ? 'D' : 'F'
  const pendingTodos = todos.filter(t => !t.done).length
  const todoRow = (t, withDelete) => (
    <motion.div key={t.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: t.done ? .55 : 1, y: 0 }} exit={{ opacity: 0, x: -24 }}
      style={{ display: 'flex', alignItems: 'center', gap: '.7rem', padding: '.72rem .9rem', background: 'var(--row-bg)', border: '1px solid var(--row-border)', borderRadius: 10, marginBottom: '.45rem' }}>
      <button onClick={() => toggleTodo(t.id)} aria-label={t.done ? 'Mark as pending' : 'Mark as done'} aria-pressed={t.done}
        style={{ width: 18, height: 18, borderRadius: 5, border: t.done ? 'none' : '1.5px solid var(--text-40)', background: t.done ? '#34d399' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.7rem', color: '#fff', flexShrink: 0, padding: 0 }}>
        {t.done ? '✓' : ''}
      </button>
      <span style={{ flex: 1, fontSize: '.83rem', textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
      {withDelete && <button onClick={() => deleteTodo(t.id)} aria-label="Delete task" style={{ background: 'none', border: 'none', color: 'var(--text-30)', cursor: 'pointer', fontSize: '.85rem' }}>✕</button>}
    </motion.div>
  )

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100dvh', color: 'var(--text)', fontFamily: 'Inter, system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }} aria-hidden="true">
        <motion.div animate={{ x: [0, 40, 0], y: [0, 24, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,#6366f1,transparent 70%)', filter: 'blur(80px)', opacity: .35, top: -100, left: -100 }} />
        <motion.div animate={{ x: [0, -36, 0], y: [0, 30, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,#a855f7,transparent 70%)', filter: 'blur(80px)', opacity: .3, top: '40%', right: -80 }} />
        <motion.div animate={{ x: [0, 28, 0] }} transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle,#06b6d4,transparent 70%)', filter: 'blur(80px)', opacity: .25, bottom: -60, left: '30%' }} />
      </div>

      <Navbar user={user} onMenuClick={() => setSidebarOpen(!sidebarOpen)} onSignOut={onSignOut} />
      <Sidebar items={[
        { type: 'section', label: 'Student' },
        { id: 'overview', icon: '🏠', label: 'Overview' },
        { id: 'subjects', icon: '📚', label: 'Subjects' },
        { id: 'todo', icon: '✅', label: 'My Tasks', badge: pendingTodos > 0 ? pendingTodos : null, badgeColor: '#f87171' },
        { id: 'assignments', icon: '📋', label: 'Assignments' },
        { id: 'gpa', icon: '🧮', label: 'GPA Calculator' },
        { id: 'links', icon: '🔗', label: 'Uni Links' },
        { type: 'spacer' },
        { id: 'signout', icon: '🚪', label: 'Sign Out' },
      ]} active={section} onSelect={handleSelect} isOpen={sidebarOpen} />

      <main className="main-content" style={{ flex: 1, width: '100%', boxSizing: 'border-box' }}>
        <AnimatePresence mode="wait">
          <motion.div key={section} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: .3, ease: [0.22, 1, 0.36, 1] }}>

            {section === 'overview' && (
              <div>
                {head(`👋 Welcome back, ${user?.name || 'Student'}!`, 'Computing & Bioinformatics Engineering')}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '.75rem', marginBottom: '1.25rem' }}>
                  {[
                    { label: 'GPA', val: <AnimatedNumber value={gpa} />, color: '#34d399' },
                    { label: 'Tasks Done', val: `${todos.filter(t => t.done).length}/${todos.length}`, color: '#818cf8' },
                    { label: 'Subjects', val: subjects.length, color: '#60a5fa' },
                    { label: 'Pending Tasks', val: pendingTodos, color: '#fbbf24' },
                  ].map((s, i) => (
                    <motion.div key={s.label} className="glass-sm" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .07, duration: .35 }} whileHover={{ y: -3 }}>
                      <div style={{ fontSize: '.68rem', color: 'var(--text-50)', marginBottom: '.5rem' }}>{s.label}</div>
                      <div style={{ fontSize: '1.75rem', fontWeight: 800, color: s.color }}>{s.val}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="glass">
                  <div style={{ fontWeight: 600, marginBottom: '.85rem' }}>✅ Recent Tasks</div>
                  {todos.length === 0 && <div style={{ textAlign: 'center', color: 'var(--text-30)', fontSize: '.82rem', padding: '1rem' }}>No tasks yet — add some!</div>}
                  <AnimatePresence>{todos.slice(0, 3).map(t => todoRow(t, false))}</AnimatePresence>
                </div>
              </div>
            )}

            {section === 'subjects' && (
              <div>
                {head('📚 Subjects', 'Your course materials')}
                <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
                  {['Year 1', 'Year 2', 'Year 3', 'Year 4'].map(y => (
                    <motion.button key={y} whileTap={{ scale: .95 }} onClick={() => setSelectedYear(y)} aria-pressed={selectedYear === y}
                      style={{ padding: '.35rem .85rem', borderRadius: 8, fontSize: '.76rem', fontWeight: 500, cursor: 'pointer', border: '1px solid', borderColor: selectedYear === y ? 'transparent' : 'var(--border)', background: selectedYear === y ? 'linear-gradient(135deg,#6366f1,#818cf8)' : 'var(--row-bg)', color: selectedYear === y ? '#fff' : 'var(--text-50)', fontFamily: 'inherit' }}>
                      {y}
                    </motion.button>
                  ))}
                </div>
                {subjects.length === 0 ? emptyBox('📭', 'No subjects yet', 'Subjects will appear here once your admin adds them') : (
                  <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '1rem' }}>
                    <AnimatePresence mode="popLayout">
                      {subjects.map((s, i) => (
                        <motion.div key={s._id} layout className="glass subject-card"
                          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }}
                          transition={{ delay: i * .06, duration: .35 }} style={{ position: 'relative', overflow: 'hidden' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '.7rem', marginBottom: '.9rem' }}>
                            <div style={{ width: 36, height: 36, borderRadius: 10, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0, color: '#fff' }}>{s.icon}</div>
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: '.85rem', fontWeight: 700, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</div>
                              <div style={{ fontSize: '.65rem', color: 'var(--text-50)' }}>{s.code} · {s.credits} Cr</div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
                            {[['summary', '📄 Summaries', s.summaries], ['exam', '📝 Exams', s.exams], ['video', '🎥 Videos', s.videos]].map(([type, label, list]) => (
                              <motion.button key={type} whileHover={{ x: 3 }} whileTap={{ scale: .98 }}
                                onClick={() => setContentModal({ type, subject: s })}
                                style={{ padding: '.45rem .5rem', borderRadius: 8, fontSize: '.68rem', fontWeight: 600, cursor: 'pointer', border: '1px solid var(--border)', background: 'var(--row-bg)', color: 'var(--text-70)', fontFamily: 'inherit', textAlign: 'left' }}>
                                {label} <span style={{ float: 'right', fontWeight: 700 }}>({list?.length || 0})</span>
                              </motion.button>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </div>
            )}

            {section === 'todo' && (
              <div>
                {head('✅ My Tasks', 'Stay on top of your study plan')}
                <div className="glass">
                  <div style={{ display: 'flex', gap: '.6rem', marginBottom: '1.2rem', flexWrap: 'wrap' }}>
                    <input value={todoInput} onChange={e => setTodoInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTodo()}
                      placeholder="Add a new task..." aria-label="Add a new task"
                      style={{ flex: 1, minWidth: 180, borderRadius: 11, padding: '.65rem .9rem', fontSize: '.85rem' }} />
                    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: .96 }} onClick={addTodo}
                      style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)', color: '#fff', border: 'none', borderRadius: 11, padding: '.65rem 1.2rem', fontSize: '.84rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 8px 24px rgba(99,102,241,.25)' }}>+ Add</motion.button>
                  </div>
                  <div style={{ height: 5, background: 'var(--bg2)', borderRadius: 99, overflow: 'hidden', marginBottom: '.85rem' }} role="progressbar"
                    aria-valuenow={todos.length ? Math.round(todos.filter(t => t.done).length / todos.length * 100) : 0} aria-valuemin="0" aria-valuemax="100" aria-label="Tasks progress">
                    <motion.div animate={{ width: `${todos.length ? todos.filter(t => t.done).length / todos.length * 100 : 0}%` }}
                      transition={{ duration: .6, ease: [0.22, 1, 0.36, 1] }}
                      style={{ height: '100%', borderRadius: 99, background: 'linear-gradient(90deg,#6366f1,#34d399)' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '.4rem', marginBottom: '.85rem', flexWrap: 'wrap' }}>
                    {['all', 'pending', 'done'].map(f => (
                      <button key={f} onClick={() => setTodoFilter(f)} aria-pressed={todoFilter === f}
                        style={{ padding: '.3rem .8rem', borderRadius: 8, fontSize: '.74rem', fontWeight: 500, cursor: 'pointer', border: '1px solid', borderColor: todoFilter === f ? 'rgba(129,140,248,.3)' : 'var(--border)', background: todoFilter === f ? 'rgba(129,140,248,.2)' : 'var(--row-bg)', color: todoFilter === f ? '#818cf8' : 'var(--text-50)', fontFamily: 'inherit' }}>
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                      </button>
                    ))}
                  </div>
                  {filteredTodos.length === 0 && <div style={{ textAlign: 'center', color: 'var(--text-30)', fontSize: '.82rem', padding: '1.5rem' }}>No tasks here!</div>}
                  <AnimatePresence>{filteredTodos.map(t => todoRow(t, true))}</AnimatePresence>
                </div>
              </div>
            )}

            {section === 'assignments' && (
              <div>
                {head('📋 Assignments', 'Tasks assigned by your instructors')}
                {allSubjects.filter(s => s.assignments?.length > 0).length === 0
                  ? emptyBox('📋', 'No assignments yet', 'Your instructor will post assignments here')
                  : allSubjects.map(subject => subject.assignments?.length > 0 && (
                    <div key={subject._id} style={{ marginBottom: '1.5rem' }}>
                      <div style={{ fontSize: '.9rem', fontWeight: 700, marginBottom: '.5rem', color: 'var(--text-70)' }}>{subject.name}</div>
                      <div className="glass">
                        {subject.assignments.map(a => (
                          <motion.div key={a.id} whileHover={{ x: 3 }} style={{ display: 'flex', alignItems: 'flex-start', gap: '.75rem', padding: '.8rem 1rem', background: 'var(--row-bg)', border: '1px solid var(--row-border)', borderRadius: 10, marginBottom: '.5rem' }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#a855f7', flexShrink: 0, marginTop: 5 }} />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: '.82rem', fontWeight: 600, marginBottom: '.18rem' }}>{a.title}</div>
                              <div style={{ fontSize: '.71rem', color: 'var(--text-40)' }}>{a.description}</div>
                              <div style={{ fontSize: '.67rem', fontWeight: 600, marginTop: '.25rem', color: '#a855f7' }}>⏰ Due: {a.dueDate}</div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {section === 'gpa' && (
              <div>
                {head('🧮 GPA Calculator', 'Calculate your semester GPA')}
                <div className="glass">
                  <div style={{ overflowX: 'auto' }}>
                    <AnimatePresence initial={false}>
                      {gpaRows.map((row) => (
                        <motion.div key={row.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
                          style={{ display: 'grid', gridTemplateColumns: '2fr 70px 100px 36px', gap: '.5rem', marginBottom: '.6rem', alignItems: 'end', minWidth: 320 }}>
                          <input value={row.name} aria-label="Course name" placeholder="Course name"
                            onChange={e => setGpaRows(gpaRows.map(r => r.id === row.id ? { ...r, name: e.target.value } : r))}
                            style={{ borderRadius: 10, padding: '.55rem .7rem', fontSize: '.81rem', minWidth: 0 }} />
                          <input type="number" value={row.credits} min="1" max="6" aria-label="Credits"
                            onChange={e => setGpaRows(gpaRows.map(r => r.id === row.id ? { ...r, credits: e.target.value } : r))}
                            style={{ borderRadius: 10, padding: '.55rem .7rem', fontSize: '.81rem' }} />
                          <select value={row.grade} aria-label="Grade"
                            onChange={e => setGpaRows(gpaRows.map(r => r.id === row.id ? { ...r, grade: e.target.value } : r))}
                            style={{ borderRadius: 10, padding: '.55rem .7rem', fontSize: '.81rem' }}>
                            {Object.keys(grades).map(g => <option key={g}>{g}</option>)}
                          </select>
                          <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: .94 }} aria-label="Remove course"
                            onClick={() => setGpaRows(gpaRows.filter(r => r.id !== row.id))}
                            style={{ background: 'rgba(248,113,113,.12)', border: '1px solid rgba(248,113,113,.2)', borderRadius: 10, width: 36, height: 36, cursor: 'pointer', color: '#f87171', fontSize: '.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</motion.button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                  <motion.button whileHover={{ y: -1 }} whileTap={{ scale: .97 }}
                    onClick={() => setGpaRows([...gpaRows, { id: Date.now(), name: '', credits: 3, grade: 'B' }])}
                    style={{ padding: '.4rem 1rem', borderRadius: 10, fontSize: '.78rem', fontWeight: 600, cursor: 'pointer', border: '1.5px dashed rgba(129,140,248,.25)', background: 'rgba(129,140,248,.08)', color: '#818cf8', fontFamily: 'inherit', marginTop: '.7rem' }}>+ Add Course</motion.button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.3rem', padding: '1.3rem 1.5rem', background: 'rgba(99,102,241,.15)', border: '1.5px solid rgba(129,140,248,.3)', borderRadius: 13, marginTop: '1.2rem', backdropFilter: 'blur(10px)', flexWrap: 'wrap' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#818cf8', letterSpacing: '-.05em' }}><AnimatedNumber value={gpa} /></div>
                    <div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)' }}>{gpaLetter}</div>
                      <div style={{ fontSize: '.75rem', color: 'var(--text-50)' }}>Semester GPA</div>
                    </div>
                    <div style={{ flex: 1, minWidth: 120, height: 6, background: 'var(--bg2)', borderRadius: 99, overflow: 'hidden' }}>
                      <motion.div animate={{ width: `${Math.min(100, parseFloat(gpa) / 4 * 100)}%` }} transition={{ duration: .6, ease: [0.22, 1, 0.36, 1] }}
                        style={{ height: '100%', borderRadius: 99, background: 'linear-gradient(90deg,#6366f1,#34d399)' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {section === 'links' && (
              <div>
                {head('🔗 University Links', 'Official resources')}
                {allSubjects.filter(s => s.links?.length > 0).length === 0
                  ? emptyBox('🔗', 'No links yet', 'Your instructor will add links here')
                  : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '1rem' }}>
                      {allSubjects.flatMap(subject => (subject.links || []).map((l, i) => (
                        <motion.a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer"
                          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06 }}
                          whileHover={{ y: -3 }} style={{ textDecoration: 'none', color: 'var(--text)' }}>
                          <div className="glass-sm" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', width: '100%' }}>
                              <span style={{ fontSize: '1.4rem' }}>{l.icon}</span>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: '.82rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.name}</div>
                                <div style={{ fontSize: '.68rem', color: 'var(--text-50)' }}>{subject.name}</div>
                              </div>
                            </div>
                            <div style={{ fontSize: '.7rem', color: 'var(--text-30)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>{l.url}</div>
                          </div>
                        </motion.a>
                      )))}
                    </div>
                  )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer links={[
        { label: '🏠 Overview', onClick: () => handleSelect('overview') },
        { label: '📚 Subjects', onClick: () => handleSelect('subjects') },
        { label: '✅ My Tasks', onClick: () => handleSelect('todo') },
        { label: '🧮 GPA Calculator', onClick: () => handleSelect('gpa') },
        { label: '🔗 Uni Links', onClick: () => handleSelect('links') },
      ]} />

      <AnimatePresence>
        {contentModal && (() => {
          const list = contentModal.type === 'summary' ? contentModal.subject.summaries
            : contentModal.type === 'exam' ? contentModal.subject.exams : contentModal.subject.videos
          const title = contentModal.type === 'summary' ? '📄 Summaries' : contentModal.type === 'exam' ? '📝 Exams' : '🎥 Videos'
          const empty = contentModal.type === 'summary' ? 'No summaries uploaded yet'
            : contentModal.type === 'exam' ? 'No exams uploaded yet' : 'No video lectures uploaded yet'
          const icon = contentModal.type === 'video' ? '▶️' : contentModal.type === 'summary' ? '📖' : '📄'
          return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setContentModal(null)} role="dialog" aria-modal="true" aria-label={title}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
              <motion.div initial={{ opacity: 0, scale: .95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .96, y: 8 }}
                transition={{ duration: .25, ease: [0.22, 1, 0.36, 1] }} onClick={e => e.stopPropagation()}
                style={{ background: 'var(--modal-bg)', backdropFilter: 'blur(20px)', border: '1.5px solid var(--border)', borderRadius: 18, padding: 'clamp(1rem,5vw,2rem)', width: '100%', maxWidth: 'min(600px,90vw)', maxHeight: '85dvh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,.3)', color: 'var(--text)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem', gap: '.5rem' }}>
                  <h3 style={{ fontSize: 'clamp(.95rem,4vw,1.2rem)', fontWeight: 700, margin: 0, flex: 1 }}>{title}</h3>
                  <button onClick={() => setContentModal(null)} aria-label="Close" style={{ background: 'none', border: 'none', color: 'var(--text-50)', cursor: 'pointer', fontSize: '1.5rem', fontWeight: 700, padding: 0, width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
                </div>
                <div style={{ color: 'var(--text-70)', fontSize: 'clamp(.8rem,2vw,.9rem)', marginBottom: '1.2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontWeight: 600 }}>{contentModal.subject.name}</span> · <span>{contentModal.subject.code}</span>
                </div>
                {!list?.length ? (
                  <div style={{ textAlign: 'center', color: 'var(--text-50)', padding: '2rem 1rem' }}>
                    <div style={{ fontSize: 'clamp(1.5rem,5vw,2rem)', marginBottom: '1rem' }}>{title.split(' ')[0]}</div>
                    <div style={{ fontSize: '.9rem' }}>{empty}</div>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '.6rem' }}>
                    {list.map((item, i) => (
                      <motion.a key={i} href={item.url} onClick={e => item.url === '#' && e.preventDefault()}
                        initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .05 }} whileHover={{ x: 4 }}
                        style={{ display: 'block', padding: 'clamp(.7rem,3vw,1rem)', background: 'var(--row-bg)', border: '1px solid var(--row-border)', borderRadius: 10, color: 'var(--text)', textDecoration: 'none' }}>
                        <div style={{ fontWeight: 600, fontSize: 'clamp(.8rem,2vw,.95rem)' }}>{icon} {item.title}</div>
                      </motion.a>
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )
        })()}
      </AnimatePresence>
    </div>
  )
}
