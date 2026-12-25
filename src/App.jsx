import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from './components/Footer.jsx'
import { subjects } from './data.js'

const glass = 'rounded-3xl border border-white/15 bg-white/10 shadow-xl backdrop-blur-xl'
function GpaCalculator() {
  const [rows, setRows] = useState([{ name: 'Algorithms', credits: 3, grade: 3.7 }, { name: 'Database', credits: 3, grade: 4.0 }, { name: 'Graphics', credits: 2, grade: 3.3 }])
  const gpa = useMemo(() => {
    const c = rows.reduce((a, r) => a + (+r.credits || 0), 0)
    return c ? (rows.reduce((a, r) => a + (+r.credits || 0) * (+r.grade || 0), 0) / c).toFixed(2) : '0.00'
  }, [rows])
  const set = (i, k, v) => setRows(r => r.map((row, j) => j === i ? { ...row, [k]: v } : row))
  return (
    <div className={`${glass} p-6 sm:p-8`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-2xl font-black">GPA Calculator</h3>
        <p className="rounded-2xl bg-violet-500 px-5 py-2 text-2xl font-black">{gpa}</p>
      </div>
      <div className="mt-5 space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="flex gap-2">
            <input value={r.name} onChange={e => set(i, 'name', e.target.value)} className="min-w-0 flex-1 rounded-xl bg-white/10 px-3 py-2 outline-none" aria-label="Course" />
            <input type="number" min="1" max="6" value={r.credits} onChange={e => set(i, 'credits', e.target.value)} className="w-16 rounded-xl bg-white/10 px-3 py-2 text-center outline-none" aria-label="Credits" />
            <select value={r.grade} onChange={e => set(i, 'grade', e.target.value)} className="rounded-xl bg-indigo-950 px-2 py-2 outline-none" aria-label="Grade">
              {[['4.0', 'A'], ['3.7', 'A-'], ['3.3', 'B+'], ['3.0', 'B'], ['2.7', 'B-'], ['2.3', 'C+'], ['2.0', 'C'], ['1.0', 'D'], ['0', 'F']].map(([v, l]) => <option key={l} value={v}>{l}</option>)}
            </select>
            <button onClick={() => setRows(rows.filter((_, j) => j !== i))} className="rounded-xl bg-white/10 px-3" aria-label="Remove">✕</button>
          </div>))}
      </div>
      <button onClick={() => setRows([...rows, { name: 'New course', credits: 3, grade: 3.0 }])} className="mt-4 rounded-full bg-white px-5 py-2.5 font-black text-indigo-950">+ Add course</button>
      <p className="mt-3 text-sm text-indigo-200">Credit-weighted semester GPA, calculated live as you type.</p>
    </div>
  )
}
function Tasks() {
  const [tasks, setTasks] = useState([
    { t: 'Revise Sorting traces — every pass on its own line', done: true },
    { t: 'Database: views, procedures, triggers templates', done: true },
    { t: 'Networks: Caesar, Vigenère, RSA practice', done: false },
    { t: 'Graphics project rehearsal with the team', done: false },
    { t: 'Bioinformatics assignment review', done: false }])
  const pct = Math.round(tasks.filter(t => t.done).length / tasks.length * 100)
  return (
    <div className={`${glass} p-6 sm:p-8`}>
      <div className="flex items-center justify-between"><h3 className="text-2xl font-black">Study Tasks</h3><p className="font-black text-cyan-300">{pct}%</p></div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/15"><motion.div animate={{ width: pct + '%' }} className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" /></div>
      <ul className="mt-5 space-y-2.5">{tasks.map((t, i) => (
        <li key={i}><button onClick={() => setTasks(tasks.map((x, j) => j === i ? { ...x, done: !x.done } : x))} className="flex w-full items-start gap-3 rounded-2xl bg-white/5 px-4 py-3 text-start hover:bg-white/10">
          <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md text-xs ${t.done ? 'bg-emerald-400 text-emerald-950' : 'border border-white/40'}`}>{t.done ? '✓' : ''}</span>
          <span className={t.done ? 'line-through opacity-50' : ''}>{t.t}</span></button></li>))}</ul>
    </div>
  )
}
export default function App() {
  const [year, setYear] = useState(0); const [q, setQ] = useState(''); const [open, setOpen] = useState(false)
  const shown = subjects.filter(s => (year === 0 || s.year === year) && s.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <div id="top" className="min-h-screen bg-gradient-to-br from-indigo-950 via-[#141033] to-slate-950 font-sans text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-indigo-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">
          <a href="#top" className="text-2xl font-black">Gen<span className="text-cyan-300">Byte</span> Hub</a>
          <nav className="hidden gap-7 text-sm font-semibold md:flex">{['Subjects', 'Tools', 'Features'].map(l => <a key={l} href={'#' + l.toLowerCase()} className="hover:text-cyan-300">{l}</a>)}</nav>
          <div className="flex items-center gap-2">
            <a href="#subjects" className="rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-2.5 text-sm font-black">Start learning</a>
            <button onClick={() => setOpen(!open)} className="rounded-full bg-white/10 px-3 py-2 md:hidden" aria-label="Menu">☰</button>
          </div>
        </div>
        {open && <nav className="flex flex-col px-5 pb-4 font-semibold md:hidden">{['Subjects', 'Tools', 'Features'].map(l => <a key={l} href={'#' + l.toLowerCase()} onClick={() => setOpen(false)} className="py-2">{l}</a>)}</nav>}
      </header>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 start-1/4 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 end-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-[.25em] text-cyan-300">Learning Management System</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }} className="mt-5 text-5xl font-black leading-[1.05] sm:text-6xl">Every subject. Every summary. <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">One hub.</span></motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }} className="mt-5 max-w-lg text-lg leading-8 text-indigo-200">Browse subjects by year, open summaries, past exams and video lectures, track your study tasks, and keep your GPA in sight — all in one glassy dashboard.</motion.p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#subjects" className="rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-7 py-3.5 font-black">Browse subjects</a>
              <a href="#tools" className="rounded-full border border-white/25 px-7 py-3.5 font-black">Try the GPA calculator</a>
            </div>
            <div className="mt-12 flex flex-wrap gap-8">{[['4', 'years covered'], ['120+', 'summaries & exams'], ['3.74', 'GPA tracked live']].map(([n, l]) => (
              <div key={l}><p className="text-3xl font-black">{n}</p><p className="text-sm text-indigo-300">{l}</p></div>))}</div>
          </div>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className={`${glass} p-4`}>
            <img src="images/1.jpg" alt="Students learning together" className="h-64 w-full rounded-2xl object-cover sm:h-80" />
            <div className="grid grid-cols-3 gap-3 p-2 pt-4 text-center">
              {[['📚', 'Subjects'], ['📝', 'Exams'], ['🎥', 'Lectures']].map(([i, l]) => (
                <div key={l} className="rounded-2xl bg-white/5 py-4"><p className="text-2xl">{i}</p><p className="mt-1 text-sm font-bold">{l}</p></div>))}
            </div>
          </motion.div>
        </div>
      </section>
      <section id="subjects" className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-xs font-black uppercase tracking-[.25em] text-cyan-300">Course Materials</p>
        <h2 className="mt-2 text-3xl font-black sm:text-4xl">Subjects by year</h2>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {[0, 1, 2, 3, 4].map(y => <button key={y} onClick={() => setYear(y)} className={`rounded-full px-4 py-2 text-sm font-bold ${year === y ? 'bg-gradient-to-r from-violet-500 to-cyan-400' : 'bg-white/10 hover:bg-white/20'}`}>{y === 0 ? 'All years' : `Year ${y}`}</button>)}
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search subjects…" className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2 text-sm outline-none placeholder:text-indigo-300 sm:max-w-56" />
        </div>
        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence>{shown.map(s => (
            <motion.article layout key={s.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} viewport={{ once: true }} className={`${glass} group overflow-hidden`}>
              <div className="relative overflow-hidden"><img src={s.img} alt={s.name} className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                <span className={`absolute start-3 top-3 rounded-full bg-gradient-to-r ${s.color} px-3 py-1 text-xs font-black`}>{s.code}</span></div>
              <div className="p-5"><p className="text-xs font-bold uppercase tracking-wider text-indigo-300">Year {s.year}</p>
                <h3 className="mt-1 text-lg font-black leading-snug">{s.name}</h3>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  {[[s.lessons, 'lessons'], [s.summaries, 'summaries'], [s.exams, 'exams']].map(([n, l]) => (
                    <div key={l} className="rounded-xl bg-white/5 py-2"><p className="text-base font-black">{n}</p><p className="text-indigo-300">{l}</p></div>))}
                </div>
                <a href="#tools" className="mt-4 block rounded-full bg-white/10 py-2.5 text-center text-sm font-black hover:bg-white/20">Open materials →</a>
              </div></motion.article>))}</AnimatePresence>
        </motion.div>
        {shown.length === 0 && <p className="py-16 text-center text-indigo-300">No subjects match your search.</p>}
      </section>
      <section id="tools" className="mx-auto max-w-7xl px-5 py-8">
        <p className="text-xs font-black uppercase tracking-[.25em] text-cyan-300">Student Tools</p>
        <h2 className="mt-2 text-3xl font-black sm:text-4xl">Plan the semester</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2 [&>*]:min-w-0"><GpaCalculator /><Tasks /></div>
      </section>
      <section id="features" className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[['🎓', 'Student dashboard', 'GPA, tasks, subjects and pending items at a glance.'], ['📄', 'Summaries & exams', 'PDF summaries and past exams for every subject, by year.'], ['🎥', 'Video lectures', 'Lecture recordings linked right inside each subject.'], ['🔐', 'Secure accounts', 'JWT authentication with student and admin roles.']].map(([icon, t, d]) => (
            <motion.div key={t} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`${glass} p-6`}>
              <p className="text-3xl">{icon}</p><h3 className="mt-3 font-black">{t}</h3><p className="mt-2 text-sm leading-6 text-indigo-200">{d}</p></motion.div>))}
        </div>
        <div className="relative mt-10 overflow-hidden rounded-[2rem]">
          <img src="images/8.jpg" alt="University lecture hall" className="h-72 w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-indigo-950/60 px-6 text-center">
            <h2 className="max-w-2xl text-3xl font-black sm:text-4xl">Your whole degree, organised.</h2>
            <a href="#subjects" className="mt-6 rounded-full bg-white px-7 py-3.5 font-black text-indigo-950">Explore GenByte Hub</a>
          </div>
        </div>
      </section>
      <Footer brand="GenByte Hub" tag="A learning management system for university students — subjects, summaries, exams, tasks and GPA in one hub." links={[
        { h: 'Learn', items: ['Subjects', 'Summaries', 'Past exams', 'Lectures'] }, { h: 'Tools', items: ['GPA calculator', 'Study tasks', 'University links'] }, { h: 'Account', items: ['Sign in', 'Register', 'Admin'] }]} />
    </div>
  )
}
