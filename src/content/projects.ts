import type { Project } from '../types'
import { imageRef } from '../utils/asset'

export const PROJECTS: Project[] = [
  {
    id: 'autogradequiz',
    title: 'AutoGradeQuiz',
    summary:
      'Built a browser-based app that grades bubble sheets from photos or scans using PyTorch models and ONNX Runtime Web, keeping student papers off servers, with a review queue, item analysis, and CSV export. Packaged with Docker for simple setup.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'ONNX Runtime Web', 'PyTorch', 'OpenCV'],
    sourceUrl: 'https://github.com/AstirisAQW/autogradequiz',
    image: imageRef(
      'autogradequiz.webp',
      'AutoGradeQuiz web interface showing a scanned multiple-choice answer sheet and automated score breakdown.',
    ),
  },
  {
    id: 'code-canvas',
    title: 'Code Canvas',
    summary:
      'A codebase visualizer that shows a local folder or public GitHub repository as a zoomable map, with each import linked to the file it comes from. It has code search, a focus view, auto-arrange, and PNG export, and runs entirely in the browser.',
    stack: ['React', 'TypeScript', 'React Flow', 'Tailwind CSS', 'Vercel'],
    demoUrl: 'https://code-canvas-cyan.vercel.app/',
    sourceUrl: 'https://github.com/AstirisAQW/code-canvas',
    image: imageRef(
      'codecanvas.webp',
      'Code Canvas workspace showing a file tree sidebar and interactive source code nodes connected by import edges on a React Flow canvas.',
    ),
  },
  {
    id: 'dymon',
    title: 'DyMoN',
    summary:
      'A post-hoc module that flags anomalous nodes in temporal graphs by tracking how their embeddings move over time.',
    stack: ['Python', 'PyTorch', 'NetworkX', 'scikit-learn'],
    sourceUrl: 'https://github.com/Ofen-Lovers/DyMoN',
    image: imageRef(
      'dymon.webp',
      'Dashboard of DyMoN results. It shows anomalous node counts per timestep, ROC-AUC and PR-AUC curves, and the top anomalous nodes.',
    ),
  },
  {
    id: 'dfa-nfa-simulator',
    title: 'DFA-NFA Simulator',
    summary:
      'A browser tool for drawing a DFA or NFA and running a string through it one symbol at a time, showing why it is accepted or rejected. It supports ε-transitions, has a live transition table and sample machines, and exports to PNG, LaTeX, and JSON.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    demoUrl: 'https://dfa-and-nfa-simulator.vercel.app/',
    sourceUrl: 'https://github.com/AstirisAQW/DFA-and-NFA-Simulator',
    image: imageRef(
      'dfa-nfa-simulator.webp',
      'DFA-NFA Simulator running an NFA with two states active at once, next to playback controls and a transition table.',
    ),
  },
  {
    id: 'edelweiss-e-commerce',
    title: 'Edelweiss',
    summary:
      'An e-commerce site with a React and TypeScript front end. Supabase handles sign-in and the database.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
    sourceUrl: 'https://github.com/Ofen-Lovers/Edelweiss',
    image: imageRef(
      'edelweiss-e-commerce.webp',
      'Edelweiss storefront catalog and product view built with React, TypeScript, and Supabase.',
    ),
  },
]
