import type { Project } from '../types'
import { imageRef } from '../utils/asset'

export const PROJECTS: Project[] = [
  {
    id: 'autogradequiz',
    title: 'AutoGradeQuiz',
    summary:
      'A grading app that reads photos or scans of bubble sheets in the browser, so student papers never go to a server. Models trained in PyTorch find the marks, name, and student ID. Unclear results go to a review queue, and teachers get item analysis and gradebook CSV files.',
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
      'A browser tool where you add states and transitions, then test strings against a DFA or NFA.',
    stack: ['JavaScript', 'Vis.js'],
    demoUrl: 'https://ofen-lovers.github.io/DFA-and-NFA-Simulator/',
    sourceUrl: 'https://github.com/Ofen-Lovers/DFA-and-NFA-Simulator',
    image: imageRef(
      'dfa-nfa-simulator.webp',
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
      'edelweiss-e-commerce.webp',
      'Edelweiss storefront catalog and product view built with React, TypeScript, and Supabase.',
    ),
  },
]
