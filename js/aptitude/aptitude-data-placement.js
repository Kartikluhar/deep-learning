/**
 * MLForge Aptitude — Module 6: Placement-Specific Aptitude
 * - 11 Placement Strategy & Exam Lessons
 * - 10 Editable Company-Specific Preparation Categories (explicitly marked ILLUSTRATIVE)
 *
 * NOTE: Company patterns change over time. Update `companies` below whenever verified official
 * test blueprints are confirmed. Never present illustrative guides as guaranteed current patterns.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

(function () {
  const L = MLForge.aptitude.meta.makeLesson;

  function makePlace(idx, id, title, summary, intro, concept, analogy, rule, ruleLatex, bQ, bS, bA, iQ, iS, iA, aQ, aS, aA, mist, fix, rev) {
    return L({
      id, moduleNumber: 6, lessonNumber: idx, title, readTime: '12 min',
      subtopics: [title], summary, introduction: intro,
      whyLearnIt: '<ul><li>Turns raw chapter knowledge into higher scores on real timed placement exams.</li></ul>',
      basicConcepts: [{ subtopic: title, explanation: concept, analogy }],
      formulas: [{ name: rule, latex: ruleLatex, variables: [{ sym: 'Strategy', desc: 'Adapt to the actual exam instructions on test day' }], whyItWorks: 'Good exam strategy converts more knowledge into marks per minute.' }],
      stepByStep: [{ title: `Action Plan: ${title}`, steps: ['Read official instructions & marking scheme carefully.', 'Attempt high-confidence easy questions in Round 1.', 'Flag tricky ones for Round 2 instead of stalling.'] }],
      solvedExamples: {
        beginner: [{ question: bQ, solutionSteps: bS, answer: bA }],
        intermediate: [{ question: iQ, solutionSteps: iS, answer: iA }],
        advanced: [{ question: aQ, solutionSteps: aS, answer: aA }]
      },
      shortcuts: [{ title: 'Two-Pass Exam Rule', normalMethod: 'Get stuck 5 minutes on Question 4.', shortcutMethod: 'Pass 1: solve every ≤45s easy question. Pass 2: tackle flagged medium/hard ones.', whenToUse: 'All timed online tests.', example: 'Boosts attempts without raising panic.' }],
      commonMistakes: [{ mistake: mist, whyWrong: 'Costs avoidable marks and time.', fix }],
      practiceQuestionIds: [`q-plm-${Math.min(idx, 5)}`],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement strategy scenario', difficulty: 'Beginner', question: bQ, options: [bA, 'Spend 10 minutes on one tough question', 'Leave easy questions unanswered', 'Ignore timer completely'], correctAnswer: 0, explanation: bS.join(' ') }],
      quickRevision: rev
    });
  }

  MLForge.aptitude.data.placement = [
    makePlace(1, 'plm-campus', 'Campus Placement Aptitude', 'Understand how college recruitment aptitude rounds work from start to finish.',
      '<p>Most companies begin campus hiring with an online <strong>Aptitude Test</strong> to shortlist students before technical and HR interviews.</p>',
      'Tests typically mix Quantitative Aptitude, Logical Reasoning, Verbal Ability, and sometimes Data Interpretation or basic coding.', 'Think of it as the entry gate to the interview room.',
      'Smart Prep Split', '\\text{40\\% Quant} + \\text{30\\% Reasoning} + \\text{20\\% Verbal} + \\text{10\\% DI (illustrative)}',
      'What should you check first when your college announces a placement test?', ['Syllabus, duration, and whether negative marking applies.'], 'Check official test notice, sections, time limit, and negative marking',
      'Why do students with strong coding sometimes miss campus shortlists?', ['They skip timed aptitude practice and run out of time in Round 1.'], 'Practicing timed basic Quant/LR unlocks technical interviews',
      'How far ahead should you start daily 30-min drills?', ['6–8 weeks builds calm speed without cramming.'], 'Start 6–8 weeks early with daily topic + timed practice',
      'Only studying hard questions and ignoring speed on basics.', 'Master Beginner & Intermediate questions first—they make up most of the paper.', ['Check official notice every time.', 'Build daily timed accuracy habits.']),

    makePlace(2, 'plm-company-tests', 'Company-Based Aptitude Tests', 'Learn how different IT & consulting firms emphasize different aptitude skills.',
      '<p>Different companies emphasize different mixes—some lean toward numeric speed, others toward puzzles, communication, or situational judgement. Always verify the current official pattern before test day.</p>',
      'Use company categories in our Placement Hub as <strong>editable illustrative guides</strong>, not rigid promises.', 'Different sports use the same fitness base with slightly different drills.',
      'Core Formula', '\\text{Strong Fundamentals} + \\text{Targeted Mock Practice}',
      'Should you rely only on rumor-based "leaked" papers?', ['No—patterns update frequently; strong concepts handle any question variation.'], 'No, build strong concepts and verify official instructions',
      'Which skill helps most across ALL 10 IT company categories?', ['Fast arithmetic, clean percentage/ratio logic, and calm reading.'], 'Percentages, ratios, series, syllogisms, and reading comprehension',
      'How should you handle an unexpected new section on exam day?', ['Stay calm, read the sample question carefully, and apply general elimination.'], 'Read instructions slowly and use logical elimination',
      'Memorizing fixed question counts from old blog posts.', 'Treat older patterns only as illustrative references.', ['Verify official guidelines.', 'Master core fundamentals first.']),

    makePlace(3, 'plm-time-bound', 'Time-Bound Aptitude Tests', 'Handle strict per-question or per-section countdown clocks calmly.',
      '<p>Some tests lock a fixed timer per section (or even per question) with <strong>no going back</strong>! Practicing with a live timer removes exam shock.</p>',
      'Use our Mock Test Simulator with timers to train your internal 60-second clock.', 'Running a timed 5K feels very different from jogging casually.',
      'Per-Question Budget', '\\text{Target Time} = \\frac{\\text{Total Minutes} \\times 60}{\\text{Total Questions}}',
      'If a section has 20 questions in 20 minutes, what is your average budget?', ['20×60 ÷ 20 = 60 seconds per question.'], '60 seconds per question',
      'Should you spend 3 minutes on one tough question in a no-backtrack test?', ['No—if stuck past 90 seconds, make your best educated guess (if no negative mark) and move on.'], 'Move on after ~90 seconds so easier questions aren’t missed',
      'What helps most in sectional lock tests?', ['Knowing your top 3 fastest topics and skipping weak time-sinks quickly.'], 'Protect time for your strongest topics',
      'Watching the countdown every 5 seconds.', 'Glance at the timer only every 5 questions.', ['Know average seconds/question.', 'Practice with live Mock Tests.']),

    makePlace(4, 'plm-quant-focus', 'Quantitative Aptitude for Placements', 'Focus first on the highest-yield Quant chapters asked across campus tests.',
      '<p>If your placement exam is in 2 weeks, you should prioritize high-frequency chapters instead of studying randomly.</p>',
      'Highest-yield core: <strong>Percentage, Profit & Loss, Ratio, Average, Time & Work, Time/Speed/Distance, Number System, P&C, and Probability</strong>.', 'Eat the biggest healthy meals first before the snacks.',
      'Priority Order', '\\text{Pct/Ratio/Avg} \\rightarrow \\text{P\\&L / SI-CI} \\rightarrow \\text{T\\&W / TSD} \\rightarrow \\text{P\\&C / Prob}',
      'Which 3 chapters unlock the rest of Quant?', ['Percentage, Ratio & Proportion, and Average.'], 'Percentage, Ratio, and Average',
      'Why practice LCM unit method before exam week?', ['Eliminates fraction mistakes under stress in Time & Work.'], 'Faster and cleaner than 1/x fractions',
      'Should you memorize 100 obscure tricks?', ['No—memorize 15 reliable core formulas and practice applying them fast.'], 'No, master core formulas + Mental Math tricks',
      'Skipping Geometry/Probability entirely.', 'At least revise basic area/volume, card counts, and dice pairs.', ['Follow the priority roadmap.', 'Practice both MCQ and Numerical formats.']),

    makePlace(5, 'plm-lr-focus', 'Logical Reasoning for Placements', 'Spot high-return reasoning question families quickly.',
      '<p>Reasoning rounds reward clean scratch-paper sketches—never try to solve seating arrangements or blood relations purely in your head!</p>',
      'Priority order: <strong>Coding-Decoding, Series, Blood Relations, Directions, Syllogism, Seating/Puzzles, Ranking, Clock/Calendar</strong>.', 'One 5-second sketch saves 2 minutes of rereading.',
      'Sketch Rule', '\\text{Draw FIRST} \\rightarrow \\text{Deduce} \\rightarrow \\text{Verify All Clues}',
      'What single habit raises Blood Relation accuracy fastest?', ['Drawing +/− gender marks and parent→child arrows.'], 'Draw a clean family tree with +/− marks',
      'How do you avoid losing time on a 1-mark hard puzzle?', ['Skip mega-puzzles worth only 1 mark until all quick series/coding items are done.'], 'Check mark reward vs time cost before diving into a puzzle',
      'Why test Statement Reasoning with the Negation Test?', ['Removes personal opinion bias completely.'], 'Negation Test proves if an assumption is genuinely required',
      'Solving seating puzzles mentally without drawing dots.', 'Always draw seats with facing arrows on scratch paper.', ['Draw diagrams cleanly.', 'Respect mark-to-time ratio.']),

    makePlace(6, 'plm-verbal-focus', 'Verbal Ability for Placements', 'Score reliably in English grammar, vocabulary, RC, and para jumbles.',
      '<p>Even students from non-English mediums can score 80%+ in Verbal by following simple structural checklists instead of "what sounds fancy".</p>',
      'Focus on: <strong>Subject-Verb Agreement, Tenses, Prepositions, Articles, Confused Words, RC Main Idea, and Para Jumble Opening Lines</strong>.', 'Grammar checklists beat guessing by ear every time.',
      'Verbal Scan Order', '\\text{Subject-Verb} \\rightarrow \\text{Tense} \\rightarrow \\text{Pronoun} \\rightarrow \\text{Preposition}',
      'How do you answer RC faster?', ['Read the question keywords, skim opening/closing lines, verify exact sentence.'], 'Skim main idea + verify answers in the passage text',
      'What clue solves most Para Jumbles quickly?', ['Finding the independent opening sentence + a pronoun-noun mandatory pair.'], 'Full Noun → Pronoun mandatory pairs',
      'How should you build vocabulary in 15 min/day?', ['Learn 5 root words/prefixes daily instead of cramming 100 random words.'], 'Use roots, prefixes, and suffixes daily',
      'Overthinking Error Detection and picking errors that aren’t there.', 'Read calmly with the 4-item scan checklist; "No Error" can be right!', ['Check Subject-Verb first.', 'Never bring outside facts into RC.']),

    makePlace(7, 'plm-di-focus', 'Data Interpretation for Placements', 'Convert DI sets into fast, guaranteed points using rounding and reusable totals.',
      '<p>DI scares beginners only because charts look busy. Once you jot down row totals and check units, DI becomes straightforward Percentage/Ratio/Average!</p>',
      'Spend the first 20 seconds reading the title, axis scale, units, and legend—never jump straight to Q1.', 'Reading the map before driving saves wrong turns.',
      'Speed Rule', '\\text{Save Totals Once} + \\text{Round Only When Options Are Wide}',
      'If a pie chart asks the ratio of 30% to 45%, do you need the total ₹ amount?', ['No—30:45 reduces directly to 2:3!'], 'No, compute the ratio directly as 2 : 3',
      'When can you round 497 to 500 safely?', ['When answer options differ by more than ~3–5%.'], 'Whenever options are widely spaced',
      'What if a DI question asks exact total across two pies with different bases?', ['Convert each slice to its actual value using its OWN pie’s total first.'], 'Multiply each slice by its own pie total before comparing',
      'Skipping DI because calculations look long.', 'Do the easy ratio/average Qs inside the set first.', ['Check units & legend first.', 'Use 10%/1% splits for quick %.']),

    makePlace(8, 'plm-common-patterns', 'Common Placement Question Patterns', 'Recognize the 10 evergreen exam patterns that repeat across companies.',
      '<p>Even when wording changes, aptitude exams recycle the same core problem patterns dressed in new stories.</p>',
      'Top evergreen patterns: successive %, false weight, 2-year CI−SI gap, LCM work/bells, train crossing bridge, boat down/up, circular seating, blood photo, syllogism either-or, clock mirror.', 'Different costumes, same actor underneath!',
      'Pattern Matching', '\\text{Spot Keywords} \\rightarrow \\text{Recall Core Method} \\rightarrow \\text{Plug Numbers}',
      'Keyword "two trains running toward each other" triggers which step?', ['Add lengths AND add speeds (opposite directions).'], 'Add both lengths and add both speeds',
      'Keyword "A is 25% more than B; B is ?% less than A" triggers which shortcut?', ['+1/4 more → −1/5 = 20% less.'], '1/(n+1) rule → 20% less',
      'Keyword "at least one head/ball" triggers which rule?', ['Complement rule: 1 − P(none).'], '1 − P(none)',
      'Panicking because the story uses unfamiliar words (e.g., "drones" instead of "trains").', 'Strip the story down to Distance, Speed, Time or Work units.', ['Map keywords to known patterns.', 'Ignore decorative story fluff.']),

    makePlace(9, 'plm-negative-marking', 'Negative Marking Strategies', 'Learn mathematically when to guess and when to leave a question blank.',
      '<p>When an exam subtracts marks for wrong answers (like −0.25 for a 1-mark MCQ), blind guessing can wipe out your score—but <strong>eliminating 2 wrong options</strong> tilts the math in your favor!</p>',
      'Expected value of a random 4-option guess with −0.25 penalty is 0. Eliminating 1 option makes it positive (+0.083). Eliminating 2 options makes it <strong>+0.375 marks</strong>!', 'Treat guessing like smart odds, not gambling.',
      'Expected Value Formula', 'E = \\left(\\frac{1}{k}\\right)(+1) + \\left(\\frac{k-1}{k}\\right)(-p)',
      'With 4 options and −0.25 penalty, what is the expected value of a blind guess?', ['0.25(1) − 0.75(0.25) = 0.25 − 0.1875 = +0.0625 (near break-even).'], 'Slightly positive (+0.0625) — tiny edge, big variance',
      'With −0.33 (1/3) penalty, should you guess blindly among 4 options?', ['0.25(1) − 0.75(0.333) = 0.25 − 0.25 = 0. Only guess after eliminating at least 1 option!'], 'Avoid blind guessing; eliminate 1–2 options first',
      'If there is NO negative marking, should you leave any question blank?', ['NEVER! Always fill your best option before the timer ends.'], 'Never leave blanks when negative marking is 0',
      'Blindly guessing 10 questions when penalty is −0.5 or −1.', 'Only guess if penalty is 0 OR you eliminated 2+ options cleanly.', ['Zero penalty = never leave blank.', 'High penalty = eliminate 2 options first.']),

    makePlace(10, 'plm-speed-accuracy', 'Speed and Accuracy Improvement', 'Understand why accuracy must always come BEFORE raw speed.',
      '<p>Rushing to finish 40 questions with 50% accuracy scores WORSE than calmly answering 28 questions with 90% accuracy (especially with negative marking!).</p>',
      'Track your <strong>Error Log</strong> (our Progress page’s Incorrect Questions Queue!) to fix repeated slips instead of solving blindly.', 'Slow is smooth, and smooth becomes fast.',
      'Score Reality', '\\text{Effective Score} = \\text{Correct} - (p \\times \\text{Wrong})',
      'Compare: 25 right & 5 wrong (−0.25) vs 20 right & 0 wrong. Who wins?', ['25 − 1.25 = 23.75 vs 20. Both good, wait—what about 18 right & 12 wrong? 18 − 3 = 15!'], 'High accuracy beats sloppy rushing',
      'What single daily drill doubles arithmetic speed safely?', ['5 minutes of our interactive Mental Math Drill daily.'], '5 minutes daily of Mental Math Speed Drills',
      'How do you stop repeating the same silly mistake?', ['Review Incorrect Queue before starting a new mock test.'], 'Review and retry wrong answers regularly',
      'Starting a new mock test without reading solutions of the previous one.', 'Spend 15 minutes reviewing EVERY wrong & slow question.', ['Accuracy first, speed second.', 'Always retry incorrect questions.']),

    makePlace(11, 'plm-time-mgmt', 'Time Management During Exams', 'Execute a calm, repeatable clock plan from minute 1 to final submit.',
      '<p>Great test-takers do not just know more formulas—they manage their <strong>minutes and emotions</strong> better during the exam.</p>',
      'Use the <strong>3-Bucket Triage</strong>: Bucket A (≤45s, solve now), Bucket B (mark for review, solve in Pass 2), Bucket C (long/unfamiliar, skip or guess at end).', 'Clear the easy balls first; save the risky shots for the end.',
      'Triage Plan', '\\text{Pass 1 (60\\% time): Easy} \\rightarrow \\text{Pass 2 (30\\%): Medium} \\rightarrow \\text{Pass 3 (10\\%): Review}',
      'In a 60-minute complete mock test, how long should Pass 1 last?', ['60% of 60 = ~35 minutes sweeping all easy questions.'], '~35 minutes',
      'What should you do in the final 2 minutes?', ['Check palette for unanswered easy questions and verify no negative-mark slips.'], 'Audit palette and answer any unattempted zero-penalty items',
      'How do you handle a tough question after spending 60 seconds with no progress?', ['Click "Mark for Review" and immediately move to the next question.'], 'Mark for Review and move on immediately',
      'Letting one hard question steal 7 minutes and hurt your confidence.', 'Set a strict 60–75 second walk-away timer.', ['Use 3-Bucket Triage.', 'Never leave Pass 1 stuck on one question.'])
  ];

  /**
   * 10 Editable Company-Specific Preparation Categories
   * Explicitly tagged `patternStatus: "illustrative"` — update when verified!
   */
  MLForge.aptitude.data.companies = [
    {
      id: 'tcs', name: 'TCS', category: 'IT Services', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['Numerical Ability (Pct, TSD, P&C, DI, Statistics)', 'Verbal Ability (Cloze, Error Spotting, RC)', 'Reasoning Ability (Seating, Coding, Puzzles, Visual)'],
      prepTips: ['Focus strongly on speed in Percentages, Ratios, Time & Work, and Number System.', 'Expect multi-step word problems that test clean reading rather than just one formula.', 'Practice both MCQ and numerical fill-in-the-blank style questions.'],
      suggestedMockId: 'mock-company-tcs'
    },
    {
      id: 'infosys', name: 'Infosys', category: 'IT Services', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['Reasoning Ability (Puzzles, Data Sufficiency, Syllogism)', 'Mathematical Ability (P&C, Probability, Crypto/Number Puzzles)', 'Verbal Ability (Para Jumbles, RC, Critical Reasoning)'],
      prepTips: ['Strengthen Data Sufficiency and Syllogism—they test pure logic.', 'Practice grid/table puzzles and seating arrangements carefully.', 'Work on reading passages calmly for inference and main-idea questions.'],
      suggestedMockId: 'mock-company-infosys'
    },
    {
      id: 'wipro', name: 'Wipro', category: 'IT Services', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['Quantitative Aptitude (LCM/HCF, P&L, SI/CI, Logs, Divisibility)', 'Logical Reasoning (Series, Blood Relations, Directions, Data Arrangement)', 'Verbal Ability (Grammar, Synonyms/Antonyms, Sentence Correction)'],
      prepTips: ['Review Logarithms, Powers/Surds, and HCF/LCM thoroughly.', 'Practice rapid 45-second checks on coding-decoding and letter series.', 'Drill Subject-Verb Agreement, Articles, and Prepositions.'],
      suggestedMockId: 'mock-company-service'
    },
    {
      id: 'accenture', name: 'Accenture', category: 'Consulting & IT', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['English Ability (Grammar, Reading, Sentence Skills)', 'Critical Reasoning & Problem Solving (Syllogism, Blood Relations, Visual)', 'Abstract Reasoning (Pattern Recognition, Series, Odd One Out)'],
      prepTips: ['Practice Critical Reasoning (assumptions, conclusions, arguments) alongside core logic.', 'Sharpen non-verbal pattern recognition and figure sequences.', 'Keep reading speed steady for short workplace-style English items.'],
      suggestedMockId: 'mock-company-service'
    },
    {
      id: 'cognizant', name: 'Cognizant', category: 'IT Services', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['Quantitative Aptitude (Percentage, Ratios, Time & Work, TSD, Probability)', 'Logical Reasoning (Number Series, Directions, Seating, Analogy)', 'English Comprehension (Error Detection, Cloze, Para Jumbles)'],
      prepTips: ['Practice mixed-topic timed sets to build smooth mental switching.', 'Focus on accuracy in Percentage, Profit & Loss, and Average word problems.', 'Review common idiom pairs and confused English words.'],
      suggestedMockId: 'mock-company-service'
    },
    {
      id: 'capgemini', name: 'Capgemini', category: 'Consulting & IT', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['English Communication (Grammar, Vocab, RC)', 'Game-Based / Analytical Aptitude (Inductive/Deductive Patterns, Logic)', 'Quantitative & Problem Solving (Core arithmetic & logic puzzles)'],
      prepTips: ['Train on pattern recognition, visual rules, and quick deductive puzzles.', 'Stay calm under strict short timers—accuracy beats panic.', 'Revisit basic mental math drills for rapid estimation.'],
      suggestedMockId: 'mock-complete'
    },
    {
      id: 'deloitte', name: 'Deloitte', category: 'Consulting', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['Quantitative Aptitude (DI, Ratios, Percentages, SI/CI, P&L)', 'Logical & Analytical Reasoning (Puzzles, Critical Thinking, Data Sufficiency)', 'Verbal Ability (Business Reading Comprehension, Grammar, Tone)'],
      prepTips: ['Prioritize Data Interpretation sets (tables, mixed charts, caselets).', 'Practice Critical Reasoning and Situational Judgement thoughtfully.', 'Read RC passages carefully for tone and logical inference.'],
      suggestedMockId: 'mock-di'
    },
    {
      id: 'ibm', name: 'IBM', category: 'Technology & Consulting', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['Numerical Reasoning & Number Series', 'Logical Puzzles & Pattern Recognition', 'English Proficiency & Workplace Judgement'],
      prepTips: ['Focus on quick number patterns, fractions, and ratio estimation.', 'Practice calm decision-making and situational judgement items.', 'Keep a reliable 1-minute pacing check on every question.'],
      suggestedMockId: 'mock-complete'
    },
    {
      id: 'tech-mahindra', name: 'Tech Mahindra', category: 'IT Services', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['Quantitative Aptitude (Time/Work, TSD, Averages, Mensuration)', 'Logical Reasoning (Blood Relations, Coding, Odd One Out, Seating)', 'Verbal Ability (Tenses, Articles, Prepositions, RC)'],
      prepTips: ['Drill core arithmetic formulas (CP/MP/SP, SI/CI, Area/Volume).', 'Review Calendar, Clock, and Direction shortcuts.', 'Practice fast Grammar error spotting daily.'],
      suggestedMockId: 'mock-company-service'
    },
    {
      id: 'other-it', name: 'Other IT Companies', category: 'Product & Service Firms', patternStatus: 'illustrative', lastReviewed: 'Editable template — verify official notice',
      focusAreas: ['General Quantitative Aptitude (All Module 1 topics)', 'Analytical & Logical Puzzles (Modules 2 & 5)', 'Data Interpretation & Verbal Clarity (Modules 3 & 4)'],
      prepTips: ['Build balanced mastery across all 7 modules rather than chasing one template.', 'Use our Complete Aptitude Mock Test weekly to locate weak topics.', 'Check the company’s official hiring portal for the latest exam format and marking rules.'],
      suggestedMockId: 'mock-complete'
    }
  ];
})();
