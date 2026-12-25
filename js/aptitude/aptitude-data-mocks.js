/**
 * MLForge Aptitude — Mock Test Blueprints
 * Covers Quant, Logical Reasoning, Verbal, DI, Complete Aptitude, and Illustrative Company Placement mocks.
 * Questions are drawn dynamically from the verified question bank (zero duplicated answers!).
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

MLForge.aptitude.data.mocks = [
  {
    id: 'mock-quant',
    title: 'Quantitative Aptitude Mock Test',
    category: 'Sectional',
    description: 'Covers Number System, Percentage, Ratio, Average, Profit & Loss, SI/CI, Time & Work, TSD, Algebra, Geometry, P&C, and Probability.',
    defaultDurationMin: 25,
    defaultNegativeMark: 0.25,
    questionCount: 20,
    modules: [1],
    badge: 'Module 1',
    originNote: 'Original & illustrative placement-style questions'
  },
  {
    id: 'mock-lr',
    title: 'Logical Reasoning Mock Test',
    category: 'Sectional',
    description: 'Tests Coding-Decoding, Blood Relations, Directions, Seating, Puzzles, Syllogism, Series, Ranking, Clock, Calendar & Non-Verbal.',
    defaultDurationMin: 22,
    defaultNegativeMark: 0.25,
    questionCount: 20,
    modules: [2, 5],
    badge: 'Modules 2 & 5',
    originNote: 'Original & illustrative placement-style questions'
  },
  {
    id: 'mock-verbal',
    title: 'Verbal Ability Mock Test',
    category: 'Sectional',
    description: 'Grammar, Vocabulary, Reading Comprehension, Error Detection, Fill in the Blanks, and Para Jumbles.',
    defaultDurationMin: 18,
    defaultNegativeMark: 0,
    questionCount: 20,
    modules: [3],
    badge: 'Module 3',
    originNote: 'Original & illustrative placement-style questions'
  },
  {
    id: 'mock-di',
    title: 'Data Interpretation Mock Test',
    category: 'Sectional',
    description: 'Interactive Tables, Bar Graphs, Line Graphs, Pie Charts, Histograms, Mixed Graphs, Caselets, and Comparisons.',
    defaultDurationMin: 20,
    defaultNegativeMark: 0.25,
    questionCount: 15,
    modules: [4],
    badge: 'Module 4',
    originNote: 'Original SVG chart-based DI questions'
  },
  {
    id: 'mock-complete',
    title: 'Complete Aptitude Mock Test',
    category: 'Full Length',
    description: 'Balanced placement simulation combining Quant, Logical Reasoning, Verbal Ability, Data Interpretation, Analytical, and Mental Math.',
    defaultDurationMin: 45,
    defaultNegativeMark: 0.25,
    questionCount: 35,
    modules: [1, 2, 3, 4, 5, 7],
    badge: 'All Modules',
    originNote: 'Illustrative full-length practice test'
  },
  {
    id: 'mock-company-tcs',
    title: 'TCS-Style Placement Mock (Illustrative)',
    category: 'Company Placement',
    description: 'Illustrative practice mix emphasizing Numerical Ability, Verbal Clarity, Reasoning, and Data Interpretation.',
    defaultDurationMin: 35,
    defaultNegativeMark: 0,
    questionCount: 25,
    modules: [1, 2, 3, 4],
    badge: 'Illustrative',
    originNote: 'Illustrative template — verify official TCS exam pattern before test day'
  },
  {
    id: 'mock-company-infosys',
    title: 'Infosys-Style Placement Mock (Illustrative)',
    category: 'Company Placement',
    description: 'Illustrative mix highlighting Puzzles, Syllogism, Data Sufficiency, Probability, P&C, and Critical Reasoning.',
    defaultDurationMin: 35,
    defaultNegativeMark: 0,
    questionCount: 25,
    modules: [1, 2, 3, 5],
    badge: 'Illustrative',
    originNote: 'Illustrative template — verify official Infosys exam pattern before test day'
  },
  {
    id: 'mock-company-service',
    title: 'General IT Recruitment Mock (Wipro / Accenture / Cognizant / Capgemini)',
    category: 'Company Placement',
    description: 'Balanced illustrative campus placement test covering core Quant, Reasoning, Verbal, and exam strategy.',
    defaultDurationMin: 35,
    defaultNegativeMark: 0.25,
    questionCount: 25,
    modules: [1, 2, 3, 4, 5, 6],
    badge: 'Illustrative',
    originNote: 'Illustrative template — company patterns vary; verify official notice'
  }
];
