import type { Project } from '../types/project'
import { imageRef } from '../utils/asset'

export const PROJECTS: Project[] = [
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
