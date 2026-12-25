# GenByte

React + Vite + Tailwind build of Mohamed Nasser's own GenByte project
(github.com/monaserr/genbyte), restoring his original design and code:
light lavender/purple theme by default (deep-green dark theme on toggle),
the hexagon "G" logo, Landing → Login → Student Dashboard flow, and the
dashboard sections Overview, Subjects, My Tasks, Assignments,
GPA Calculator and Uni Links.

This static build uses demo data in the same shape as his backend Subject
model and demo sign-in (no backend wired up), so every interaction works:
year filtering, summaries/exams/videos modals, tasks with progress,
assignments, university links, and a live animated GPA calculator.

## Stack
React 19 · Vite 6 · Tailwind CSS 3 · Framer Motion

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Author
Mohamed Nasser — https://github.com/monaserr
