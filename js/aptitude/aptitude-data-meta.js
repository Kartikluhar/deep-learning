/**
 * MLForge Aptitude Metadata & Helper Registry
 * Defines all 7 modules, learning flow steps, origin badges, and lesson lookup helpers.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

MLForge.aptitude.meta = (function () {
  const MODULES = [
    {
      number: 1,
      id: 'quant',
      title: 'Quantitative Aptitude',
      shortTitle: 'Quant',
      color: '#f97316',
      description: 'Numbers, simplification, percentage, ratio, average, profit & loss, interest, time & work, speed & distance, ages, mixtures, algebra, geometry, P&C, probability, and series.'
    },
    {
      number: 2,
      id: 'reasoning',
      title: 'Logical Reasoning',
      shortTitle: 'Reasoning',
      color: '#0ea5e9',
      description: 'Coding-decoding, blood relations, direction & distance, seating arrangement, puzzles, syllogism, series, analogy, ranking, statement reasoning, calendar, clock, and non-verbal figures.'
    },
    {
      number: 3,
      id: 'verbal',
      title: 'Verbal Ability and English',
      shortTitle: 'Verbal',
      color: '#10b981',
      description: 'Grammar fundamentals, vocabulary building, reading comprehension strategies, error detection, sentence correction, para jumbles, and cloze tests in simple English.'
    },
    {
      number: 4,
      id: 'di',
      title: 'Data Interpretation and Data Analysis',
      shortTitle: 'DI & Analysis',
      color: '#8b5cf6',
      description: 'Read and solve tables, bar graphs, line graphs, pie charts, histograms, mixed graphs, caselets, missing data, percentage/ratio/average DI, data sufficiency, and fast shortcuts.'
    },
    {
      number: 5,
      id: 'analytical',
      title: 'Analytical and Critical Reasoning',
      shortTitle: 'Analytical',
      color: '#ec4899',
      description: 'Critical thinking, logical deductions, assumptions, conclusions, strengthening/weakening arguments, cause & effect, decision making, situational judgement, and problem solving.'
    },
    {
      number: 6,
      id: 'placement',
      title: 'Placement-Specific Aptitude',
      shortTitle: 'Placement',
      color: '#f59e0b',
      description: 'Campus placement strategy, time-bound test techniques, negative marking plans, speed & accuracy drills, and 10 editable company-specific preparation categories.'
    },
    {
      number: 7,
      id: 'tricks',
      title: 'Quantitative and Mental Calculation Tricks',
      shortTitle: 'Mental Math',
      color: '#14b8a6',
      description: 'Fast addition, subtraction, multiplication, division, square/cube tricks, percentage shortcuts, fraction tables, multiplication tables, Vedic math basics, estimation, and speed drills.'
    }
  ];

  const LEARNING_FLOW = [
    'Learn Concepts',
    'Understand Formulas',
    'Solved Examples',
    'Practice Questions',
    'Topic Tests',
    'Module Tests',
    'Mock Tests',
    'Analyze Performance',
    'Improve Weak Areas'
  ];

  const ORIGIN_LABELS = {
    'original': { label: 'Original Practice', cls: 'apt-badge-beginner' },
    'exam-style': { label: 'Illustrative Exam-Style', cls: 'apt-badge-sky' },
    'verified-pyq': { label: 'Verified PYQ', cls: 'apt-badge-violet' }
  };

  function getAllLessons() {
    const d = MLForge.aptitude.data || {};
    return [
      ...(d.quantPart1 || []),
      ...(d.quantPart2 || []),
      ...(d.reasoning || []),
      ...(d.verbal || []),
      ...(d.di || []),
      ...(d.analytical || []),
      ...(d.placement || []),
      ...(d.tricks || [])
    ].sort((a, b) => (a.moduleNumber - b.moduleNumber) || (a.lessonNumber - b.lessonNumber));
  }

  function getLessonById(id) {
    return getAllLessons().find(l => l.id === id) || null;
  }

  function getLessonsByModule(modNum) {
    return getAllLessons().filter(l => l.moduleNumber === Number(modNum));
  }

  function getAllQuestions() {
    const d = MLForge.aptitude.data || {};
    return [
      ...(d.questionsQuant || []),
      ...(d.questionsReasoning || []),
      ...(d.questionsVerbalDI || [])
    ];
  }

  function getQuestionById(id) {
    return getAllQuestions().find(q => q.id === id) || null;
  }

  function getTotalSubtopics() {
    return getAllLessons().reduce((sum, l) => sum + ((l.subtopics && l.subtopics.length) || 0), 0);
  }

  function getTotalSolvedExamples() {
    return getAllLessons().reduce((sum, l) => {
      const ex = l.solvedExamples || {};
      return sum + ((ex.beginner || []).length) + ((ex.intermediate || []).length) + ((ex.advanced || []).length);
    }, 0);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function originBadge(origin) {
    const info = ORIGIN_LABELS[origin] || ORIGIN_LABELS.original;
    return `<span class="${info.cls}">${info.label}</span>`;
  }

  function difficultyBadge(diff) {
    const d = (diff || 'Beginner').toLowerCase();
    const cls = d === 'advanced' ? 'apt-badge-advanced' : d === 'intermediate' ? 'apt-badge-intermediate' : 'apt-badge-beginner';
    return `<span class="${cls}">${escapeHtml(diff || 'Beginner')}</span>`;
  }

  /**
   * Compact helper to turn concise lesson specs into full 11-section validated lessons.
   * Ensures zero missing sections while keeping every file readable and accurate.
   */
  function makeLesson(spec) {
    const ex = spec.solvedExamples || {};
    return {
      id: spec.id,
      moduleNumber: spec.moduleNumber,
      moduleTitle: (MODULES.find(m => m.number === spec.moduleNumber) || {}).title || `Module ${spec.moduleNumber}`,
      lessonNumber: spec.lessonNumber,
      title: spec.title,
      readTime: spec.readTime || '15 min',
      subtopics: spec.subtopics || [spec.title],
      summary: spec.summary || '',
      introduction: spec.introduction || '',
      whyLearnIt: spec.whyLearnIt || '',
      basicConcepts: spec.basicConcepts || [],
      formulas: spec.formulas || [],
      stepByStep: spec.stepByStep || [],
      solvedExamples: {
        beginner: ex.beginner || [],
        intermediate: ex.intermediate || [],
        advanced: ex.advanced || []
      },
      shortcuts: spec.shortcuts || [],
      commonMistakes: spec.commonMistakes || [],
      practiceQuestionIds: spec.practiceQuestionIds || [],
      examQuestions: spec.examQuestions || [],
      quickRevision: spec.quickRevision || [],
      diagramId: spec.diagramId || null,
      chartSpec: spec.chartSpec || null,
      extraHtml: spec.extraHtml || ''
    };
  }

  return {
    MODULES,
    LEARNING_FLOW,
    ORIGIN_LABELS,
    getAllLessons,
    getLessonById,
    getLessonsByModule,
    getAllQuestions,
    getQuestionById,
    getTotalSubtopics,
    getTotalSolvedExamples,
    escapeHtml,
    originBadge,
    difficultyBadge,
    makeLesson
  };
})();
