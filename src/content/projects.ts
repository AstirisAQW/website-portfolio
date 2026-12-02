import type { Project } from '../types'
import { imageRef } from '../utils/asset'

export const PROJECTS: Project[] = [
  {
    id: 'code-canvas',
    title: 'Code Canvas',
    summary:
      'An interactive codebase visualizer that maps project files and import dependencies onto a zoomable React Flow canvas, with a file explorer, symbol search, and auto-arrange layout.',
    stack: ['React', 'TypeScript', 'React Flow', 'Tailwind CSS', 'Vercel'],
    demoUrl: 'https://code-canvas-cyan.vercel.app/',
    sourceUrl: 'https://github.com/AstirisAQW/code-canvas',
    image: imageRef(
      'codecanvas.png',
      'Code Canvas workspace showing a file tree sidebar and interactive source code nodes connected by import edges on a React Flow canvas.',
    ),
  },
  {
    id: 'dymon',
    title: 'DyMoN',
    summary:
      'A post-hoc module that flags anomalous nodes in temporal graphs by tracking how their embeddings move over time.',
    stack: ['Python', 'PyTorch', 'NetworkX'],
    sourceUrl: 'https://github.com/Ofen-Lovers/DyMoN',
    image: imageRef(
      'dymon.png',
      'Dashboard of DyMoN results. It shows anomalous node counts per timestep, ROC-AUC and PR-AUC curves, and the top anomalous nodes.',
    ),
  },
  {
    id: 'dfa-nfa-simulator',
    title: 'DFA-NFA Simulator',
    summary:
      'A browser tool where you add states and transitions, then test strings against a DFA or NFA.',
    stack: ['JavaScript', 'Vis.js'],
    sourceUrl: 'https://github.com/Ofen-Lovers/DFA-and-NFA-Simulator',
    image: imageRef(
      'dfa-nfa-simulator.png',
      'Interactive state transition diagram in DFA-NFA Simulator with input string evaluation controls.',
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
      'edelweiss-e-commerce.png',
      'Edelweiss storefront catalog and product view built with React, TypeScript, and Supabase.',
    ),
  },
  {
    id: 'autogradequiz',
    title: 'AutoGradeQuiz',
    summary:
      'A grading app that reads scans of multiple-choice answer sheets and scores them against an answer key.',
    stack: ['Python', 'OpenCV'],
    sourceUrl: 'https://github.com/AstirisAQW/AutoGradeQuiz',
    image: imageRef(
      'autogradequiz.png',
      'AutoGradeQuiz desktop interface showing a scanned multiple-choice answer sheet and automated score breakdown.',
    ),
  },
]
