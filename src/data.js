// Demo data in the same shape as Mohamed's backend Subject model
// (name, code, credits, year, icon, color, summaries, exams, videos,
// assignments, links) so the dashboard works without the API.
const items = (prefix, n) => Array.from({ length: n }, (_, i) => ({ title: `${prefix} ${i + 1}`, url: '#' }))

export const subjects = [
  { _id: 's1', name: 'Algorithms', code: 'Com 301', credits: 3, year: 'Year 3', icon: '🧩', color: 'linear-gradient(135deg,#6366f1,#818cf8)', summaries: items('Chapter Summary', 6), exams: items('Past Exam', 4), videos: items('Lecture', 8),
    assignments: [{ id: 'a1', title: 'Sorting traces worksheet', description: 'Trace Bubble, Selection and Insertion sort pass by pass.', dueDate: '2026-12-28' }],
    links: [{ id: 'l1', name: 'Benha E-Learning', url: 'https://elearning.bu.edu.eg', icon: '🎓' }] },
  { _id: 's2', name: 'Database Systems', code: 'Com 307', credits: 3, year: 'Year 3', icon: '🗄️', color: 'linear-gradient(135deg,#06b6d4,#22d3ee)', summaries: items('Section Summary', 5), exams: items('Past Exam', 3), videos: items('Lecture', 6),
    assignments: [{ id: 'a2', title: 'Views & Triggers lab', description: 'Create a view, a stored procedure and a trigger.', dueDate: '2027-01-05' }],
    links: [{ id: 'l2', name: 'Student Portal', url: 'https://www.bu.edu.eg', icon: '🏛️' }] },
  { _id: 's3', name: 'Computer Graphics', code: 'Com 305', credits: 2, year: 'Year 3', icon: '🎨', color: 'linear-gradient(135deg,#f59e0b,#fbbf24)', summaries: items('Chapter Summary', 4), exams: items('Past Exam', 2), videos: items('Lecture', 5), assignments: [], links: [] },
  { _id: 's4', name: 'Networks & Security', code: 'Com 303', credits: 3, year: 'Year 3', icon: '🔐', color: 'linear-gradient(135deg,#34d399,#10b981)', summaries: items('Chapter Summary', 5), exams: items('Past Exam', 3), videos: items('Lecture', 7),
    assignments: [{ id: 'a3', title: 'Cipher practice', description: 'Caesar, Vigenère, Hill and Rail Fence exercises.', dueDate: '2026-12-30' }], links: [] },
  { _id: 's5', name: 'Calculus I', code: 'Math 101', credits: 3, year: 'Year 1', icon: '∫', color: 'linear-gradient(135deg,#f87171,#fb7185)', summaries: items('Chapter Summary', 6), exams: items('Past Exam', 5), videos: items('Lecture', 9), assignments: [], links: [] },
  { _id: 's6', name: 'Intro to Programming', code: 'Com 101', credits: 3, year: 'Year 1', icon: '💻', color: 'linear-gradient(135deg,#818cf8,#6366f1)', summaries: items('Chapter Summary', 5), exams: items('Past Exam', 4), videos: items('Lecture', 10), assignments: [], links: [] },
  { _id: 's7', name: 'Linear Algebra', code: 'Math 201', credits: 3, year: 'Year 2', icon: '🧮', color: 'linear-gradient(135deg,#a3e635,#84cc16)', summaries: items('Chapter Summary', 5), exams: items('Past Exam', 4), videos: items('Lecture', 7), assignments: [], links: [] },
  { _id: 's8', name: 'Bioinformatics', code: 'Zoo 335', credits: 2, year: 'Year 4', icon: '🧬', color: 'linear-gradient(135deg,#a855f7,#c084fc)', summaries: items('Chapter Summary', 4), exams: items('Past Exam', 2), videos: items('Lecture', 6), assignments: [],
    links: [{ id: 'l3', name: 'Faculty of Science', url: 'https://fsci.bu.edu.eg', icon: '🔬' }] },
]
