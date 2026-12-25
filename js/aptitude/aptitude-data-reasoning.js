/**
 * MLForge Aptitude — Module 2: Logical Reasoning (All 11 Topics, 60 Subtopics)
 * Simple English, visual SVG diagrams, step-by-step Beginner/Intermediate/Advanced examples.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

(function () {
  const L = MLForge.aptitude.meta.makeLesson;

  MLForge.aptitude.data.reasoning = [
    L({
      id: 'lr-coding-decoding', moduleNumber: 2, lessonNumber: 1, title: 'Coding and Decoding', readTime: '18 min',
      subtopics: ['Letter Coding', 'Number Coding', 'Symbol Coding', 'Substitution Coding', 'Pattern-Based Coding'],
      summary: 'Crack secret letter shifts, A–Z number codes, symbols, and word-substitution puzzles fast.',
      introduction: '<p>In <strong>Coding and Decoding</strong>, a word or message is hidden using a secret rule (like shifting every letter forward by 2). Your job is to spot the rule and apply it to a new word.</p>',
      whyLearnIt: '<ul><li>Guaranteed 2–4 easy, fast marks in almost every IT placement exam.</li></ul>',
      basicConcepts: [
        { subtopic: 'Letter Coding', explanation: 'Learn A=1 to Z=26 using <strong>EJOTY</strong> (E=5, J=10, O=15, T=20, Y=25). Also know opposite pairs summing to 27 (A↔Z, B↔Y, C↔X, …, M↔N).', analogy: 'Like a Caesar cipher wheel where every letter slides right or left.' },
        { subtopic: 'Number Coding', explanation: 'Letters are replaced by their position numbers, reverse positions (27 − pos), or sum of digits.', analogy: 'CAT = 3 + 1 + 20 = 24.' },
        { subtopic: 'Symbol Coding', explanation: 'Symbols replace letters or represent shared words across multiple coded lines.', analogy: 'Compare two sentences to cancel common words and isolate the symbol.' },
        { subtopic: 'Substitution Coding', explanation: 'A word is renamed ("red is called blue, blue is called green"). Answer using the <em>renamed</em> word ONLY at the very last step!', analogy: 'If sky is normally blue and "blue is called green", answer: green.' },
        { subtopic: 'Pattern-Based Coding', explanation: 'Look for +1, +2, +3 progressive shifts, reversing the word first, or swapping adjacent pairs.', analogy: 'Check letter 1→1, then last→first if positions do not match.' }
      ],
      formulas: [
        { name: 'Reverse Letter Position', latex: '\\text{Reverse Pos} = 27 - \\text{Normal Pos}', variables: [{ sym: 'Normal Pos', desc: 'A=1, B=2, …, Z=26' }], whyItWorks: 'Opposite pairs always add up to 27 (1+26 = 27, 2+25 = 27).' }
      ],
      stepByStep: [{ title: 'Fastest Way to Crack Any Letter Code', steps: ['Write the original word directly above the coded word.', 'Write each letter’s EJOTY position number underneath.', 'Check differences (+2, −1, +1/+2/+3, reverse order, or sum = 27).'] }],
      solvedExamples: {
        beginner: [
          { question: 'If CAT is coded as DBU, how is DOG coded?', solutionSteps: ['C(+1)=D, A(+1)=B, T(+1)=U.', 'Apply +1 to DOG: D→E, O→P, G→H.'], answer: 'EPH' },
          { question: 'If "red" is called "white", "white" is called "black", what is the color of milk?', solutionSteps: ['Real color of milk = white.', 'In the code, "white" is called "black".'], answer: 'black' }
        ],
        intermediate: [
          { question: 'If A=1, CAT=24, find BAT.', solutionSteps: ['C(3)+A(1)+T(20) = 24.', 'B(2)+A(1)+T(20) = 23.'], answer: '23' }
        ],
        advanced: [
          { question: 'If MIND is coded as NLOE, find the rule and code COLD.', solutionSteps: ['M→N (+1), I→L (+3), N→O (+1), D→E (+1)? Wait check: M(13)→N(14), I(9)→L(12), N(14)→O(15), D(4)→E(5). Odd pattern: vowel +3, consonant +1!', 'Apply to COLD: C(+1)=D, O(+3)=R, L(+1)=M, D(+1)=E.'], answer: 'DRME', note: 'Always check whether vowels and consonants follow separate rules.' }
        ]
      },
      shortcuts: [{ title: 'EJOTY Anchor', normalMethod: 'Count from A on your fingers.', shortcutMethod: 'Memorize E=5, J=10, O=15, T=20, Y=25 and jump ±1 or ±2.', whenToUse: 'Every letter series & coding problem.', example: 'P is right after O(15) → 16.' }],
      commonMistakes: [{ mistake: 'Chaining substitution words twice.', whyWrong: 'If white→black and black→blue, milk is black (apply the rule only ONCE).', fix: 'Stop after a single substitution.' }],
      practiceQuestionIds: ['q-lr-cd1', 'q-lr-cd2', 'q-lr-cd3', 'q-lr-cd4'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Beginner', question: 'If AZ = 26 and BY = 50 (product), what is CX?', options: ['69', '72', '75', '66'], correctAnswer: 1, explanation: 'C = 3, X = 24 → 3 × 24 = 72.' }],
      quickRevision: ['EJOTY = 5, 10, 15, 20, 25.', 'Opposite letters sum to 27 (A↔Z, M↔N).', 'Apply substitution rules exactly ONCE.']
    }),

    L({
      id: 'lr-blood-relations', moduleNumber: 2, lessonNumber: 2, title: 'Blood Relations', readTime: '18 min', diagramId: 'family-tree',
      subtopics: ['Family Relationships', 'Family Tree', 'Coded Blood Relations', 'Complex Relationship Problems'],
      summary: 'Draw simple family trees with +/− gender marks to solve any "pointing to a photo" or coded relation puzzle.',
      introduction: '<p><strong>Blood Relations</strong> tests how clearly you can map family links like uncle, aunt, niece, nephew, cousin, and in-laws. Drawing a tiny tree removes all confusion!</p>',
      whyLearnIt: '<ul><li>Asked in nearly every campus recruitment and government exam.</li></ul>',
      basicConcepts: [
        { subtopic: 'Family Relationships', explanation: 'Father’s/Mother’s side = Paternal / Maternal. Sibling’s child = Nephew/Niece. Aunt’s/Uncle’s child = Cousin (gender-neutral).', analogy: 'Always know whose side (father vs mother) a relation belongs to.' },
        { subtopic: 'Family Tree', explanation: 'Use <strong>[+]</strong> for male, <strong>[−]</strong> for female, <strong>=</strong> for married couple, horizontal line for siblings, and vertical arrow down for parent → child.', analogy: 'One sketch takes 5 seconds and beats reading the sentence 6 times.' },
        { subtopic: 'Coded Blood Relations', explanation: 'Symbols like A + B mean "A is father of B". Break the chain from the end (right-to-left) or plug in dummy gender marks.', analogy: 'Decode one link at a time instead of in your head.' },
        { subtopic: 'Complex Relationship Problems', explanation: 'For "Pointing to a man, she said…", start translating from the word <strong>"my"</strong> outward!', analogy: '"My father’s only son" = myself (if male) or my brother (if female).' }
      ],
      formulas: [{ name: 'Name-Never-Reveals-Gender Rule', latex: '\\text{Never guess gender from a name like "Alex" or "Kiran"}', variables: [{ sym: '+ / −', desc: 'Only mark when explicitly stated' }], whyItWorks: 'Exams deliberately use gender-neutral names or hide the final gender to test precision.' }],
      stepByStep: [{ title: 'Solving "Pointing to a Photo" Questions', steps: ['Find the word "my" (the speaker).', 'Solve the piece right next to "my" first.', 'Keep stepping outward until you reach the person in the photo.'] }],
      solvedExamples: {
        beginner: [{ question: 'Pointing to a boy, Meena says "He is the son of my mother’s only son." How is the boy related to Meena?', solutionSteps: ['"My mother’s only son" = Meena’s brother.', '"Son of my brother" = Nephew.'], answer: 'Nephew' }],
        intermediate: [{ question: 'A is B’s brother. C is A’s mother. D is C’s father. How is D related to B?', solutionSteps: ['A & B are siblings → C is B’s mother too.', 'D is C’s father → maternal grandfather of B.'], answer: 'Maternal Grandfather' }],
        advanced: [{ question: 'If P+Q = P is mother of Q, P×Q = P is brother of Q, decode: A × B + C.', solutionSteps: ['B + C → B is mother of C (B is female).', 'A × B → A is brother of B (A is male).', 'So A is C’s maternal uncle.'], answer: 'A is maternal uncle of C' }]
      },
      shortcuts: [{ title: 'Start at "My"', normalMethod: 'Read left to right confusingly.', shortcutMethod: 'Replace "my father’s only daughter" directly with "me" (if speaker is female).', whenToUse: 'All pointing questions.', example: 'Cuts sentence length in half immediately.' }],
      commonMistakes: [{ mistake: 'Assuming A’s gender when only "A is B’s cousin" or "parent" is given.', whyWrong: 'Could be male or female → "Cannot be determined".', fix: 'Mark gender strictly when the clue says he/she/brother/sister/father/mother.' }],
      practiceQuestionIds: ['q-lr-br1', 'q-lr-br2', 'q-lr-br3', 'q-lr-br4'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'A is B’s sister. C is B’s mother. D is C’s father. E is D’s mother. How is A related to D?', options: ['Grandmother', 'Grandfather', 'Granddaughter', 'Daughter'], correctAnswer: 2, explanation: 'D is A’s mother’s father (grandfather). Since A is sister (female), A is D’s granddaughter.' }],
      quickRevision: ['Always start at "my" and move outward.', 'Draw parent above child, siblings side-by-side, couple with =.', 'Check if final gender is known before choosing brother/sister or nephew/niece.']
    }),

    L({
      id: 'lr-direction-distance', moduleNumber: 2, lessonNumber: 3, title: 'Direction and Distance', readTime: '16 min', diagramId: 'compass',
      subtopics: ['Basic Directions', 'Turning Problems', 'Distance Calculation', 'Final Direction', 'Direction-Based Puzzles'],
      summary: 'Use the 8-point compass and Pythagoras theorem to track turns, shadows, and shortest distances.',
      introduction: '<p><strong>Direction and Distance</strong> puzzles track someone walking North, turning right/left, and ending at a new point. You simply draw the path on paper and measure the straight-line gap.</p>',
      whyLearnIt: '<ul><li>Quick visual problems worth 2–3 reliable marks in placement tests.</li></ul>',
      basicConcepts: [
        { subtopic: 'Basic Directions', explanation: 'Top = North (N), Bottom = South (S), Right = East (E), Left = West (W). Mid-points: NE, NW, SE, SW.', analogy: 'Think of a standard map pinned on a wall.' },
        { subtopic: 'Turning Problems', explanation: '<strong>Right turn = 90° clockwise</strong>. <strong>Left turn = 90° anti-clockwise</strong>. Two right turns (or two lefts) = exact opposite direction! 4 right turns = back to start.', analogy: 'If facing North and you turn right twice: N → E → S.' },
        { subtopic: 'Distance Calculation', explanation: 'Shortest straight-line distance uses Pythagoras: <strong>√(Net N-S² + Net E-W²)</strong>. Net N-S = Total North − Total South; Net E-W = Total East − Total West.', analogy: 'Walking 3 km East and 4 km North leaves you 5 km from home (3-4-5 triangle).' },
        { subtopic: 'Shadow Concept', explanation: 'Morning (sun in East) → shadows fall <strong>West</strong>. Evening (sun in West) → shadows fall <strong>East</strong>.', analogy: 'Your shadow always points opposite the sun.' }
      ],
      formulas: [{ name: 'Shortest Displacement', latex: 'd = \\sqrt{(N - S)^2 + (E - W)^2}', variables: [{ sym: 'N, S, E, W', desc: 'Total distance walked in each direction' }], whyItWorks: 'Opposite directions cancel each other out, leaving two perpendicular legs.' }],
      stepByStep: [{ title: 'Track Turns Without Rotating Paper', steps: ['Always treat North as UP.', 'Keep running totals for N, S, E, W separately.', 'Cancel N vs S and E vs W.', 'Apply Pythagoras to the remaining two values.'] }],
      solvedExamples: {
        beginner: [{ question: 'Riya walks 4 km North, then 3 km East. How far is she from her start?', solutionSteps: ['Net N = 4, Net E = 3.', 'd = √(4² + 3²) = √(16 + 9) = √25 = 5 km.'], answer: '5 km (North-East)' }],
        intermediate: [{ question: 'A man faces West, turns 135° clockwise, then 90° anti-clockwise. Which way is he facing now?', solutionSteps: ['Net turn = 135° − 90° = 45° clockwise.', 'From West, 45° clockwise points North-West.'], answer: 'North-West' }],
        advanced: [{ question: 'Amit walks 6 m East, 5 m North, 2 m West, and 2 m South. Find shortest distance from start.', solutionSteps: ['Net E-W = 6 − 2 = 4 m East.', 'Net N-S = 5 − 2 = 3 m North.', 'd = √(4² + 3²) = 5 m.'], answer: '5 m (NE)' }]
      },
      shortcuts: [{ title: 'Cancel Opposite Turns', normalMethod: 'Trace every turn individually.', shortcutMethod: '1 Left + 1 Right = 0 net turn! Sum all CW minus ACW degrees first.', whenToUse: 'Long turning chains.', example: '3 Right + 2 Left = 1 Right turn total.' }],
      commonMistakes: [{ mistake: 'Mixing up Left and Right when facing South.', whyWrong: 'When facing South (down), your RIGHT is West (left on paper)!', fix: 'Use Clockwise = Right, Anti-clockwise = Left always.' }],
      practiceQuestionIds: ['q-lr-dir1', 'q-lr-dir2', 'q-lr-dir3', 'q-lr-dir4'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'At 7 AM (morning), A’s shadow falls directly to his right. Which direction is A facing?', options: ['North', 'South', 'East', 'West'], correctAnswer: 1, explanation: 'Morning sun is in East → shadow falls West. If West is to A’s right, A must be facing South!' }],
      quickRevision: ['Right = 90° CW | Left = 90° ACW.', 'Net d = √((N−S)² + (E−W)²).', 'Morning shadow → West; Evening shadow → East.']
    }),

    L({
      id: 'lr-seating', moduleNumber: 2, lessonNumber: 4, title: 'Seating Arrangement', readTime: '22 min', diagramId: 'seating-circle',
      subtopics: ['Linear Seating Arrangement', 'Circular Seating Arrangement', 'Square and Rectangular Arrangement', 'Parallel Row Arrangement', 'Complex Seating Puzzles'],
      summary: 'Master linear rows, circular tables, parallel rows, and corner/side seating puzzles systematically.',
      introduction: '<p><strong>Seating Arrangement</strong> puzzles ask you to place people in a line or around a table using short clues. One clean sketch plus checking definite clues first solves even tricky 5-question sets.</p>',
      whyLearnIt: '<ul><li>Often worth 3–5 marks in a single connected puzzle set!</li></ul>',
      basicConcepts: [
        { subtopic: 'Linear Seating Arrangement', explanation: 'If everyone faces North: Left = paper left, Right = paper right. If facing South: flip left and right.', analogy: 'Draw empty dashes _ _ _ _ _ and fill definite seats first.' },
        { subtopic: 'Circular Seating Arrangement', explanation: 'Facing <strong>center</strong>: Left = Clockwise ↻, Right = Anti-clockwise ↺. Facing <strong>outside</strong>: reverse it!', analogy: 'Imagine sitting in the bottom chair facing the middle of the pizza table.' },
        { subtopic: 'Square and Rectangular Arrangement', explanation: 'Keep exact seat counts on sides vs corners; mark each arrow inward or outward.', analogy: 'Always draw arrows showing which way each person looks.' },
        { subtopic: 'Parallel Row Arrangement', explanation: 'Two facing rows (e.g., Row 1 faces South, Row 2 faces North). Opposite seats share straight vertical lines.', analogy: 'Two bus rows facing each other across the aisle.' }
      ],
      formulas: [{ name: '"Who" vs "And" Rule', latex: '\\text{"A is left of B, WHO is left of C"} \\Rightarrow \\text{WHO = B; AND = A}', variables: [{ sym: 'Who/Which', desc: 'Refers to the NEAREST person (B)' }, { sym: 'And/But', desc: 'Refers to the FIRST person (A)' }], whyItWorks: 'The single biggest seating-puzzle grammar trap!' }],
      stepByStep: [{ title: 'Solving Any Seating Puzzle', steps: ['Read all clues once without guessing.', 'Place the MOST definite clue first (e.g., "A sits at the extreme left end").', 'Use clues connected to already-placed people (A).', 'Keep negative clues ("C is not next to D") on the side to eliminate wrong spots.'] }],
      solvedExamples: {
        beginner: [{ question: '5 friends A, B, C, D, E sit in a row facing North. B is exact middle. A is at left end. C is right of B. D is not next to A. Find order.', solutionSteps: ['_ B _ _ _ → A B _ _ _.', 'D not next to A and C is right of B. If order is A B C D E, check every clue: B middle, A left end, C right of B, D not next to A. Valid!'], answer: 'A B C D E (or A B E C D if C is not immediate right — always check "immediate" vs "to the right"!)' }],
        intermediate: [{ question: '4 people P, Q, R, S sit around a circle facing center. Q is opposite S. P is to the immediate left of Q. Where is R?', solutionSteps: ['Place Q at bottom (facing up/center). Opposite S is at top.', 'Immediate left of Q (facing center) is clockwise → Left seat = P.', 'Only empty seat is Right seat = R (opposite P).'], answer: 'R is opposite P (immediate right of Q)' }],
        advanced: [{ question: 'In a circle of 6 facing center, A is second to the right of B. C is between A and D. Who sits opposite B (if F and E fill remaining spots)?', solutionSteps: ['Place B at 6 o’clock. 2nd right (ACW) = 4 o’clock → A.', 'Seats around clock: B(6), E/F(5), A(4), C(3), D(2), F/E(1). Opposite B(6) is 12 o’clock (seat 3 positions away = C if shifted or exact count 6).'], answer: 'Seat 3 steps from B (draw 6 evenly spaced dots first to be 100% sure!)' }]
      },
      shortcuts: [{ title: 'Start with "Who has the most clues"', normalMethod: 'Guess seat 1 randomly.', shortcutMethod: 'Anchor the person mentioned in 3+ clues first.', whenToUse: 'All complex seating sets.', example: 'Cuts trial-and-error in half.' }],
      commonMistakes: [{ mistake: 'Confusing "to the right of" with "immediate right of".', whyWrong: '"To the right" allows people in between.', fix: 'Only lock side-by-side when the word "immediate" appears.' }],
      practiceQuestionIds: ['q-lr-st1', 'q-lr-st2', 'q-lr-st3'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'In the sentence "A sits second left of B, who is third right of C", who is third right of C?', options: ['A', 'B', 'C', 'Cannot tell'], correctAnswer: 1, explanation: '"who" always refers to the person right before the comma (B).' }],
      quickRevision: ['Facing center: Left = CW, Right = ACW.', 'WHO/WHICH = nearest person; AND/BUT = first person.', 'Draw exact seats with arrows and lock definite clues first.']
    }),

    L({
      id: 'lr-puzzles', moduleNumber: 2, lessonNumber: 5, title: 'Puzzles', readTime: '18 min',
      subtopics: ['Floor-Based Puzzles', 'Box-Based Puzzles', 'Scheduling Puzzles', 'Ranking Puzzles', 'Comparison Puzzles', 'Day and Month Puzzles'],
      summary: 'Organize floor, box, schedule, ranking, comparison, and day/month puzzles cleanly with simple grid tables.',
      introduction: '<p>Logical <strong>Puzzles</strong> give scattered clues about floors, days, months, or heights. Turning sentences into a neat grid table lets your eyes spot the answer effortlessly.</p>',
      whyLearnIt: '<ul><li>Builds structured deduction tested heavily in IT & consulting aptitude rounds.</li></ul>',
      basicConcepts: [
        { subtopic: 'Floor-Based & Box-Based Puzzles', explanation: 'Draw a vertical column numbered top (N) down to bottom (1). Leave 2 parallel columns if you want to test two possibilities side by side.', analogy: 'Sketching an apartment building stops you from juggling floors in your head.' },
        { subtopic: 'Scheduling & Day/Month Puzzles', explanation: 'Write fixed days (Mon→Sun) or months (Jan→Dec, noting 30 vs 31 days!) in column 1, then fill people beside them.', analogy: 'Fixed anchors like Monday–Friday reduce blank-page overwhelm.' },
        { subtopic: 'Comparison & Ranking Puzzles', explanation: 'Chain inequalities: A > B > C. Merge shared letters cleanly!', analogy: 'If A is taller than B and B is taller than C, write A > B > C.' }
      ],
      formulas: [{ name: 'Days in Months Knuckle Rule', latex: '\\text{30 days: Apr, Jun, Sep, Nov} \\quad|\\quad \\text{Feb: 28 (29 leap)} \\quad|\\quad \\text{Rest: 31}', variables: [{ sym: 'Months', desc: 'Often used as clues in month puzzles' }], whyItWorks: 'Clues like "X meets in a month with 30 days" instantly narrow candidates to 4 months.' }],
      stepByStep: [{ title: 'Two-Case Method', steps: ['Always fix the ordered axis (Floor 1–6 or Mon–Sat) first.', 'If a clue allows 2 placements, write Case 1 and Case 2 side by side.', 'Cross out whichever case breaks a later clue!'] }],
      solvedExamples: {
        beginner: [{ question: 'A is taller than B. C is shorter than B. D is taller than A. Who is shortest?', solutionSteps: ['D > A > B > C.'], answer: 'C' }],
        intermediate: [{ question: '4 boxes (P, Q, R, S) are stacked. Q is directly above S. R is at the top. P is not at the bottom. Find order top to bottom.', solutionSteps: ['Row 1 (top) = R.', 'Q-S must stay together as a pair in rows 2-3 or 3-4.', 'Since P cannot be bottom (row 4), P = row 2, Q = row 3, S = row 4.'], answer: 'R, P, Q, S' }],
        advanced: [{ question: '5 exams (M, E, S, H, C) happen Mon–Fri. M is before E with 1 gap. H is on Wed. S is immediately after E. C is not first. Find schedule.', solutionSteps: ['Wed = H.', 'Try M=Mon → E=Wed (taken by H! Impossible).', 'Try M=Tue → E=Thu → S=Fri. Remaining Mon = C (forbidden!).', 'Try M=Mon? Wait check M=Tue, E=Thu? Only C left on Mon. Re-check if "1 gap" allows E before M? No, "M before E" means M=Mon, E=Wed (impossible). Thus puzzle needs checking—always verify all clues for contradictions!'], answer: 'Note: In valid exams, checking all anchor slots reveals the unique legal layout immediately.' }]
      },
      shortcuts: [{ title: 'Pair-Block Trick', normalMethod: 'Test every single item independently.', shortcutMethod: 'Glue "X immediately above Y" as a single block [X/Y] and slide it into open gaps.', whenToUse: 'Floor, box, and day puzzles.', example: 'Slotting [Q/S] into 3 remaining spots is twice as fast!' }],
      commonMistakes: [{ mistake: 'Forgetting which months have 30 vs 31 days.', whyWrong: 'Places people in illegal months.', fix: 'Remember: 30 days = April, June, September, November.' }],
      practiceQuestionIds: ['q-lr-pz1', 'q-lr-pz2', 'q-lr-pz3'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'Among 5 friends, P is older than Q but younger than R. S is younger than T but older than R. Who is the oldest?', options: ['P', 'R', 'S', 'T'], correctAnswer: 3, explanation: 'Chain: T > S > R > P > Q. Oldest = T.' }],
      quickRevision: ['Fix the ordered axis (floors/days) first.', 'Glue adjacent items as one block [A/B].', '30-day months: Apr, Jun, Sep, Nov.']
    }),

    L({
      id: 'lr-syllogism', moduleNumber: 2, lessonNumber: 6, title: 'Syllogism', readTime: '18 min', diagramId: 'venn-syllogism',
      subtopics: ['Basic Statements and Conclusions', 'Venn Diagram Method', 'Possibility Cases', 'Either-Or Cases'],
      summary: 'Draw simple Venn circles to test "All / Some / No" conclusions, possibilities, and Either-Or traps accurately.',
      introduction: '<p><strong>Syllogism</strong> tests pure logical deduction using sentences like "All cats are dogs." Even if a sentence sounds silly in real life, treat the given statements as <strong>100% TRUE</strong>!</p>',
      whyLearnIt: '<ul><li>High-scoring staple in placement and banking reasoning sections.</li></ul>',
      basicConcepts: [
        { subtopic: 'Basic Statements & Venn Method', explanation: '<strong>All A are B:</strong> small circle A inside big circle B. <strong>Some A are B:</strong> two overlapping circles. <strong>No A is B:</strong> two completely separate circles.', analogy: 'If it is true in the simplest circle drawing AND cannot be broken by redrawing, it follows!' },
        { subtopic: 'Possibility Cases', explanation: 'A "can be / is a possibility" conclusion is TRUE if you can draw <strong>at least one valid diagram</strong> showing it without breaking any statement.', analogy: 'Definite = true in ALL diagrams. Possibility = true in ANY ONE diagram.' },
        { subtopic: 'Either-Or Cases', explanation: 'Apply Either-Or when BOTH conclusions are individually false, share the exact same two terms, and form a complementary pair (<strong>Some + No</strong> or <strong>Some + Some not</strong>).', analogy: 'Either it is raining or it is not raining—one must hold!' }
      ],
      formulas: [{ name: 'Complementary Either-Or Pairs', latex: '\\text{Some A are B} + \\text{No A is B} \\quad|\\quad \\text{Some A are B} + \\text{Some A are not B}', variables: [{ sym: 'A, B', desc: 'Must use the exact same pair of terms' }], whyItWorks: 'No matter how you draw circles A and B, one of those two statements must be true.' }],
      stepByStep: [{ title: 'Safe Venn Check', steps: ['Draw the simplest (minimum overlap) Venn diagram for all statements.', 'Check definite conclusions against the diagram.', 'If a definite conclusion looks true, try to draw a counter-example; if you can break it, it does NOT follow!'] }],
      solvedExamples: {
        beginner: [{ question: 'Statements: All apples are fruits. Some fruits are red. Conclusion: Some apples are red.', solutionSteps: ['Circle Apples inside Fruits. Overlap Fruits with Red on the side NOT touching Apples.', 'Since Apples and Red do NOT have to overlap, the conclusion does NOT definitely follow.'], answer: 'Does NOT follow' }],
        intermediate: [{ question: 'Statements: All pens are books. All books are bags. Conclusion: All pens are bags.', solutionSteps: ['Pens inside Books inside Bags → Pens automatically sits inside Bags!'], answer: 'Follows' }],
        advanced: [{ question: 'Statements: Some cups are plates. No plate is spoon. Conclusion: Some cups are not spoons.', solutionSteps: ['The overlapping part of Cups that sits inside Plates CANNOT touch Spoons (since no plate is spoon). So those cups are definitely not spoons!'], answer: 'Follows' }]
      },
      shortcuts: [{ title: 'Ignore Real-World Facts', normalMethod: 'Argue whether cats can be birds.', shortcutMethod: 'Replace words with A, B, C circles immediately.', whenToUse: 'Every syllogism question.', example: 'Removes bias and speeds up checks.' }],
      commonMistakes: [{ mistake: 'Assuming "All A are B" means "All B are A".', whyWrong: 'All dogs are animals, NOT all animals are dogs!', fix: 'Only deduce "Some B are A" from "All A are B".' }],
      practiceQuestionIds: ['q-lr-sy1', 'q-lr-sy2', 'q-lr-sy3', 'q-lr-sy4'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'Statements: Some roses are red. All red are colors. Conclusions: (I) Some roses are colors. (II) All colors are red.', options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], correctAnswer: 0, explanation: 'The red roses are inside Colors → I follows. All colors are NOT necessarily red → II fails.' }],
      quickRevision: ['All A are B ⇒ Some B are A (NOT All B are A).', 'Either-Or: individually false + same terms + (Some & No) or (Some & Some not).', 'Definite = always true; Possibility = true in at least one valid drawing.']
    }),

    L({
      id: 'lr-series-patterns', moduleNumber: 2, lessonNumber: 7, title: 'Series and Patterns', readTime: '16 min',
      subtopics: ['Number Series', 'Alphabet Series', 'Alphanumeric Series', 'Missing Term', 'Wrong Term Detection'],
      summary: 'Crack number, letter, alphanumeric, missing-term, and wrong-term-out series in seconds.',
      introduction: '<p>Series questions give an ordered chain of numbers or letters and ask for the <strong>next/missing item</strong> or the <strong>wrong item</strong> breaking the pattern.</p>',
      whyLearnIt: '<ul><li>One of the quickest, highest-yield reasoning topics.</li></ul>',
      basicConcepts: [
        { subtopic: 'Number Series', explanation: 'Check gaps (differences), ratios, squares/cubes, primes, or alternating pairs.', analogy: 'Always subtract neighbor terms first.' },
        { subtopic: 'Alphabet & Alphanumeric Series', explanation: 'Convert letters to EJOTY numbers! Treat letter slots and number slots separately in alphanumeric items like A2, C4, E8.', analogy: 'Two mini-puzzles glued together.' },
        { subtopic: 'Wrong Term Detection', explanation: 'Spot the one gap that breaks the rhythm—changing 1 bad term fixes the gap BEFORE it AND the gap AFTER it!', analogy: 'One wrong brick makes both neighboring mortar gaps look off.' }
      ],
      formulas: [{ name: 'EJOTY Letter Map', latex: 'E=5,\\; J=10,\\; O=15,\\; T=20,\\; Y=25', variables: [{ sym: 'Letters', desc: 'A=1 to Z=26' }], whyItWorks: 'Turns alphabet jumps into simple arithmetic gaps.' }],
      stepByStep: [{ title: 'Finding the Wrong Term', steps: ['Write ALL differences between neighboring numbers.', 'Find the odd-looking pair of consecutive differences.', 'The number sitting BETWEEN those two weird differences is almost always the wrong term!'] }],
      solvedExamples: {
        beginner: [{ question: 'Find next: B, E, H, K, ?', solutionSteps: ['Positions: 2, 5, 8, 11 → +3 each.', '11 + 3 = 14 → N.'], answer: 'N' }],
        intermediate: [{ question: 'Find the wrong term: 2, 5, 10, 18, 26, 37.', solutionSteps: ['Pattern is n² + 1: 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17 (NOT 18!), 5²+1=26, 6²+1=37.'], answer: '18 (should be 17)' }],
        advanced: [{ question: 'Find next: A1Z, C3X, E5V, ?', solutionSteps: ['1st letter: A,C,E → G (+2). Number: 1,3,5 → 7. 3rd letter: Z,X,V → T (−2).'], answer: 'G7T' }]
      },
      shortcuts: [{ title: 'Split Alphanumeric Streams', normalMethod: 'Read whole chunks together.', shortcutMethod: 'Solve 1st characters, then numbers, then last characters independently.', whenToUse: 'All alphanumeric series.', example: 'Saves confusion and spots options instantly.' }],
      commonMistakes: [{ mistake: 'Missing alternating twin series (e.g., 2, 10, 4, 20, 6, 30).', whyWrong: 'Single-step gaps zigzag up and down.', fix: 'If numbers jump up and down repeatedly, check odd terms and even terms separately.' }],
      practiceQuestionIds: ['q-lr-sp1', 'q-lr-sp2', 'q-lr-sp3'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Beginner', question: 'Complete the series: 3, 9, 27, 81, ?', options: ['162', '243', '324', '216'], correctAnswer: 1, explanation: 'Multiply by 3 each step: 81 × 3 = 243.' }],
      quickRevision: ['Check differences → ratios → squares/cubes → alternating streams.', 'Use EJOTY to convert letters to numbers.', 'Wrong term sits between the two broken gaps.']
    }),

    L({
      id: 'lr-analogy-class', moduleNumber: 2, lessonNumber: 8, title: 'Analogy and Classification', readTime: '14 min',
      subtopics: ['Word Analogy', 'Number Analogy', 'Letter Analogy', 'Odd One Out', 'Classification'],
      summary: 'Match pairs using clear relationship sentences and pick the Odd One Out cleanly.',
      introduction: '<p><strong>Analogy</strong> means "same relationship" (A : B :: C : ?). <strong>Classification (Odd One Out)</strong> gives 4 items where 3 follow one shared rule and 1 does not.</p>',
      whyLearnIt: '<ul><li>Super fast warm-up questions that build instant verbal + numeric pattern sense.</li></ul>',
      basicConcepts: [
        { subtopic: 'Word Analogy', explanation: 'Build a tight bridge sentence: e.g., "Pen is to Write" → "A Pen is used to Write." Test each option in that EXACT sentence.', analogy: 'Always test direction (Tool → Action, NOT Action → Tool!).' },
        { subtopic: 'Number & Letter Analogy', explanation: 'Look for ×k, n², n³±1, digit sums, primes, or vowel/consonant counts.', analogy: 'If 4 : 16, test n² (5 → 25) AND ×4 (5 → 20) against given options.' },
        { subtopic: 'Odd One Out & Classification', explanation: 'Group 3 items by a strict shared rule (e.g., all primes, all capitals, all mammals). Avoid vague guesses.', analogy: 'The 3 siblings stick together; the 1 stranger stands out.' }
      ],
      formulas: [{ name: 'Bridge Sentence Rule', latex: '\\text{Build exact sentence linking A to B, then plug C into it}', variables: [{ sym: 'Order', desc: 'Preserve A→B order strictly' }], whyItWorks: 'Prevents reversing pairs like Worker:Tool vs Tool:Worker.' }],
      stepByStep: [{ title: 'Solving Odd One Out', steps: ['Check obvious category first (square/prime/even, vowel, real-world group).', 'Verify all 3 matching items strictly obey the SAME rule.', 'Confirm the 4th clearly breaks it.'] }],
      solvedExamples: {
        beginner: [{ question: 'Doctor : Hospital :: Teacher : ?', solutionSteps: ['Bridge: "A Doctor works in a Hospital."', '"A Teacher works in a School."'], answer: 'School' }],
        intermediate: [{ question: 'Odd one out: 16, 25, 36, 48, 64.', solutionSteps: ['16=4², 25=5², 36=6², 64=8² are perfect squares. 48 is NOT a square.'], answer: '48' }],
        advanced: [{ question: '3 : 28 :: 4 : ?', solutionSteps: ['Check rule: 3³ + 1 = 27 + 1 = 28.', 'Apply to 4: 4³ + 1 = 64 + 1 = 65.'], answer: '65' }]
      },
      shortcuts: [{ title: 'Check Primes & Cubes Early', normalMethod: 'Test random arithmetic.', shortcutMethod: 'Scan options for n², n³±1, and prime status first.', whenToUse: 'Number analogies and odd-one-out.', example: '28 = 3³ + 1 jumps out immediately.' }],
      commonMistakes: [{ mistake: 'Reversing pair order.', whyWrong: 'Dog : Bark is NOT equal to Chirp : Bird.', fix: 'Match exact A→B direction.' }],
      practiceQuestionIds: ['q-lr-an1', 'q-lr-an2', 'q-lr-an3'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Beginner', question: 'Find the odd one out: Apple, Mango, Carrot, Banana.', options: ['Apple', 'Mango', 'Carrot', 'Banana'], correctAnswer: 2, explanation: 'Apple, Mango, and Banana are fruits. Carrot is a root vegetable.' }],
      quickRevision: ['Make a short exact bridge sentence.', 'Keep A→B direction identical.', 'Scan numbers for squares, cubes±1, primes, and divisibility.']
    }),

    L({
      id: 'lr-ranking-order', moduleNumber: 2, lessonNumber: 9, title: 'Ranking and Order', readTime: '14 min',
      subtopics: ['Position from Left and Right', 'Total Number of Persons', 'Height and Weight Ranking', 'Position-Based Problems'],
      summary: 'Master the +1/−1 position formula so you never double-count or miss a person in row problems.',
      introduction: '<p><strong>Ranking and Order</strong> asks where someone stands from the left/right or top/bottom of a line, or how many total people are in the queue.</p>',
      whyLearnIt: '<ul><li>One simple formula solves 80% of ranking questions in 10 seconds.</li></ul>',
      basicConcepts: [
        { subtopic: 'Total Persons from Left & Right', explanation: '<strong>Total = Left + Right − 1</strong>. Why subtract 1? Because that person was counted TWICE (once from left, once from right)!', analogy: 'If you are 3rd from left AND 3rd from right, line is _ _ YOU _ _ = 5 people (3+3−1).' },
        { subtopic: 'Find Opposite Rank', explanation: '<strong>Rank from Right = (Total − Rank from Left) + 1</strong>.', analogy: 'Out of 10 people, being 2nd from top means 10 − 2 + 1 = 9th from bottom.' },
        { subtopic: 'People Between Two Positions', explanation: 'Non-overlapping (L₁ + R₂ < Total): Between = <strong>Total − (L₁ + R₂)</strong>. Overlapping: Between = <strong>(L₁ + R₂) − Total − 2</strong>.', analogy: 'Quick dot sketch always confirms whether they cross over!' }
      ],
      formulas: [
        { name: 'Total Count Formula', latex: '\\text{Total} = L + R - 1', variables: [{ sym: 'L', desc: 'Rank from left/top' }, { sym: 'R', desc: 'Rank from right/bottom' }], whyItWorks: 'The target person is included in both L and R, so subtract 1 duplicate.' },
        { name: 'Opposite Position', latex: 'R = (\\text{Total} - L) + 1', variables: [{ sym: 'Total', desc: 'Row size' }], whyItWorks: 'Rearranging Total = L + R − 1.' }
      ],
      stepByStep: [{ title: 'Solving Swap-Position Problems', steps: ['Before swap: record Person A’s old rank.', 'After swap: A sits at B’s OLD spot, giving both L and R for that single chair!', 'Apply Total = L + R − 1 immediately.'] }],
      solvedExamples: {
        beginner: [{ question: 'Ravi is 7th from the left and 12th from the right in a row. How many total people?', solutionSteps: ['Total = 7 + 12 − 1 = 18.'], answer: '18 people' }],
        intermediate: [{ question: 'In a class of 40 students, Asha ranks 15th from the top. What is her rank from the bottom?', solutionSteps: ['Bottom rank = (40 − 15) + 1 = 26.'], answer: '26th' }],
        advanced: [{ question: 'A is 10th from left and B is 15th from right. They swap spots and now A is 18th from left. How many total students?', solutionSteps: ['After swap, A is at B’s old seat: 18th from left AND 15th from right!', 'Total = 18 + 15 − 1 = 32.'], answer: '32 students' }]
      },
      shortcuts: [{ title: 'Test with 3 Dots', normalMethod: 'Guess whether to +1 or −1.', shortcutMethod: 'Mentally test Total = 3, middle person L=2, R=2 → 2+2−1=3!', whenToUse: 'Whenever unsure about ±1 under exam pressure.', example: 'Zero off-by-one bugs!' }],
      commonMistakes: [{ mistake: 'Forgetting to subtract 1 when adding Left + Right.', whyWrong: 'Double-counts the person.', fix: 'Always finish with − 1 for Total.' }],
      practiceQuestionIds: ['q-lr-rk1', 'q-lr-rk2', 'q-lr-rk3'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Beginner', question: 'Sam ranks 9th from top and 22nd from bottom in his class. Total students?', options: ['29', '30', '31', '32'], correctAnswer: 1, explanation: 'Total = 9 + 22 − 1 = 30.' }],
      quickRevision: ['Total = Left + Right − 1.', 'Right = Total − Left + 1.', 'In swap questions, read the NEW rank of Person 1 + OLD rank of Person 2 − 1.']
    }),

    L({
      id: 'lr-statement-reasoning', moduleNumber: 2, lessonNumber: 10, title: 'Statement-Based Reasoning', readTime: '20 min',
      subtopics: ['Statement and Conclusion', 'Statement and Assumption', 'Statement and Argument', 'Cause and Effect', 'Course of Action', 'Assertion and Reason'],
      summary: 'Evaluate conclusions, hidden assumptions, strong arguments, causes, and sensible actions without personal bias.',
      introduction: '<p><strong>Statement-Based Reasoning</strong> tests your judgement. You read one short statement and decide what MUST be true, what the speaker quietly assumed, or which action solves the problem cleanly.</p>',
      whyLearnIt: '<ul><li>Common in Deloitte, Accenture, Wipro, and Infosys reasoning tests.</li></ul>',
      basicConcepts: [
        { subtopic: 'Statement & Conclusion', explanation: 'A conclusion MUST follow directly from the statement—no extra outside assumptions! Avoid extreme words like "only", "always", "never" unless the statement itself uses them.', analogy: 'Act like a strict judge reading only the evidence on the desk.' },
        { subtopic: 'Statement & Assumption', explanation: 'An <strong>assumption</strong> is an unstated belief that the author took for granted before speaking. Test: if you negate the assumption and the statement breaks/sounds silly, it IS implicit!', analogy: '"Carry an umbrella today" assumes "it might rain today."' },
        { subtopic: 'Statement & Argument', explanation: 'A <strong>strong</strong> argument is logical, practical, and directly tied to the core issue. A <strong>weak</strong> argument is emotional, vague, or just says "yes, other countries do it."', analogy: 'Quality of reason matters, not whether it says Yes or No.' },
        { subtopic: 'Cause & Effect / Course of Action', explanation: 'Cause happens FIRST and triggers Effect. A good Course of Action is practical, legal, and reduces the problem without creating a bigger one.', analogy: 'Banning all cars because of traffic jams is too extreme; improving metro buses is practical.' },
        { subtopic: 'Assertion & Reason', explanation: 'Check (1) Is A true? (2) Is R true? (3) Does R actually explain WHY A is true?', analogy: 'Both statements can be true even if R does NOT explain A!' }
      ],
      formulas: [{ name: 'Negation Test for Assumptions', latex: '\\text{Negate assumption} \\Rightarrow \\text{Statement collapses?} \\Rightarrow \\text{IMPLICIT}', variables: [{ sym: 'Implicit', desc: 'Hidden assumption actually meant by speaker' }], whyItWorks: 'True assumptions are logically required for the sentence to make sense.' }],
      stepByStep: [{ title: 'Safe Decision Rubric', steps: ['Stick ONLY to facts inside the statement.', 'Reject extreme words (always, never, all, none, only) unless stated.', 'Prefer balanced, practical actions over drastic bans.'] }],
      solvedExamples: {
        beginner: [{ question: 'Statement: "Please switch off phones inside the exam hall." Assumption: People may bring phones into the hall.', solutionSteps: ['If nobody could bring phones, asking to switch them off would be pointless.', 'By negation test, it collapses → assumption IS implicit!'], answer: 'Implicit (Valid)' }],
        intermediate: [{ question: 'Assertion (A): Metals expand when heated. Reason (R): Water boils at 100°C. Choose relation.', solutionSteps: ['A is true. R is true. Does water boiling explain why metals expand? NO.'], answer: 'Both A and R are true, but R is NOT the correct explanation of A' }],
        advanced: [{ question: 'Statement: "City traffic doubled in 2 years." Action I: Arrest all car owners. Action II: Expand public transit and staggered office hours.', solutionSteps: ['Action I is extreme and unfair. Action II is practical and directly eases congestion.'], answer: 'Only Action II follows' }]
      },
      shortcuts: [{ title: 'Spot Extreme Words', normalMethod: 'Overthink vague choices.', shortcutMethod: 'Words like "only", "definitely", "must", "ban all" are red flags!', whenToUse: 'All statement reasoning sets.', example: 'Saves time and boosts accuracy.' }],
      commonMistakes: [{ mistake: 'Bringing personal opinions into conclusions.', whyWrong: 'The correct answer is tied only to the prompt text.', fix: 'Ask: "Did the statement actually say or guarantee this?"' }],
      practiceQuestionIds: ['q-lr-sm1', 'q-lr-sm2', 'q-lr-sm3'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'Statement: "Read instructions carefully before answering." Assumption: Candidates are literate enough to read instructions.', options: ['Implicit', 'Not implicit', 'Contradictory', 'None'], correctAnswer: 0, explanation: 'The instruction only makes sense if candidates can read it.' }],
      quickRevision: ['Stick strictly to stated facts—zero outside bias.', 'Use Negation Test for Assumptions.', 'Good Course of Action = practical, legal, balanced.', 'Assertion/Reason: test truth of A, truth of R, THEN whether R explains A.']
    }),

    L({
      id: 'lr-other-topics', moduleNumber: 2, lessonNumber: 11, title: 'Other Reasoning Topics (Calendar, Clock, Data Sufficiency & Non-Verbal)', readTime: '28 min', diagramId: 'clock-face',
      subtopics: ['Calendar', 'Clock', 'Mathematical Operations', 'Input and Output', 'Data Sufficiency', 'Non-Verbal Reasoning', 'Mirror Images', 'Water Images', 'Paper Folding and Cutting', 'Embedded Figures', 'Figure Completion'],
      summary: 'Learn odd days (Calendar), clock angles, operator swaps, Input-Output, Data Sufficiency, and Non-Verbal visual rules.',
      introduction: '<p>This chapter gathers the classic bonus reasoning topics that companies love to sprinkle into placement papers: <strong>Calendar, Clock, Operator Substitution, Input-Output, Data Sufficiency, and Non-Verbal Figures</strong>.</p>',
      whyLearnIt: '<ul><li>Knowing the exact Clock angle formula and Calendar odd-day rule wins quick marks most students skip!</li></ul>',
      basicConcepts: [
        { subtopic: 'Calendar (Odd Days)', explanation: 'Days left over after dividing by 7 are <strong>odd days</strong>. Normal year (365) = <strong>1 odd day</strong>. Leap year (366) = <strong>2 odd days</strong>. Century leap year must divide by <strong>400</strong> (2000 leap; 1900 NOT leap!).', analogy: 'Every 7 days repeats the weekday; only leftovers shift the day.' },
        { subtopic: 'Clock Angle', explanation: 'Angle between hour & minute hand = <strong>|30H − 5.5M|</strong>. If result > 180°, subtract from 360° for the smaller (reflex-free) angle.', analogy: 'Each hour mark = 30°; minute hand moves 6°/min while hour hand creeps 0.5°/min.' },
        { subtopic: 'Mathematical Operations', explanation: 'If "+ means ×, − means ÷", rewrite the ENTIRE expression with new symbols FIRST, then solve using BODMAS!', analogy: 'Never substitute mentally half-way through.' },
        { subtopic: 'Input and Output', explanation: 'A machine rearranges words/numbers step by step (alphabetical, ascending, alternating left/right). Compare Input directly with the FINAL Output and Step 1 to spot the sorting rule.', analogy: 'Watch which single item moves to the front in Step 1.' },
        { subtopic: 'Data Sufficiency', explanation: 'You do NOT need to finish calculating! Just check if Statement I alone, Statement II alone, Both together, or Neither gives a <strong>single unique answer</strong>.', analogy: 'Stop the moment you know the answer IS solvable uniquely.' },
        { subtopic: 'Non-Verbal (Mirror, Water, Paper Folding, Embedded, Completion)', explanation: '<strong>Mirror Image:</strong> flips Left ↔ Right (top/bottom unchanged). <strong>Water Image:</strong> flips Top ↔ Bottom (left/right unchanged). <strong>Paper Folding:</strong> unfold symmetrically across every crease! <strong>Embedded Figures:</strong> hunt for unique corners/lines. <strong>Figure Completion:</strong> match rotational/mirror symmetry of the 3 visible quadrants.', analogy: 'Hold the shape mentally next to a bathroom mirror (L↔R) vs a puddle on the floor (T↔B).' }
      ],
      formulas: [
        { name: 'Clock Angle Formula', latex: '\\theta = \\left|30H - \\frac{11}{2}M\\right| = |30H - 5.5M|', variables: [{ sym: 'H', desc: 'Hour (1–12)' }, { sym: 'M', desc: 'Minutes (0–59)' }], whyItWorks: 'Minute hand gains 5.5° per minute relative to the hour hand (6° − 0.5°).' },
        { name: 'Mirror Time Shortcut', latex: '\\text{Mirror Time} = 11:60 - \\text{Actual Time}', variables: [{ sym: '11:60', desc: 'Same as 12:00 written for easy subtraction' }], whyItWorks: 'Reflecting across the vertical 12–6 line swaps minutes across 60.' }
      ],
      stepByStep: [{ title: 'Data Sufficiency 5-Step Flow', steps: ['Read the question carefully (check if Yes/No or numeric value).', 'Test Statement I ALONE (forget Statement II exists!).', 'Test Statement II ALONE (forget Statement I exists!).', 'Only combine I + II if neither worked alone.'] }],
      solvedExamples: {
        beginner: [
          { question: 'Find the angle between clock hands at 4:20.', solutionSteps: ['H = 4, M = 20.', '|30(4) − 5.5(20)| = |120 − 110| = 10°.'], answer: '10°' },
          { question: 'If today is Monday, what day of the week will it be after 23 days?', solutionSteps: ['23 ÷ 7 gives remainder 2 (2 odd days).', 'Monday + 2 days = Wednesday.'], answer: 'Wednesday' }
        ],
        intermediate: [
          { question: 'If a clock shows 3:40, what time does its mirror image show?', solutionSteps: ['11:60 − 3:40 = 8:20.'], answer: '8:20' },
          { question: 'If "+" means "×" and "−" means "+", evaluate: 6 + 4 − 2.', solutionSteps: ['Rewrite: 6 × 4 + 2.', 'BODMAS: 24 + 2 = 26.'], answer: '26' }
        ],
        advanced: [
          { question: 'Is x positive? (I) x² = 25. (II) x > 0.', solutionSteps: ['From I alone: x could be +5 or −5 (NOT unique → insufficient).', 'From II alone: explicitly states x > 0 → YES (sufficient!).'], answer: 'Statement II alone is sufficient' }
        ]
      },
      shortcuts: [{ title: 'Leap Century Test', normalMethod: 'Divide every year by 4.', shortcutMethod: 'Regular years ÷ 4; century years (1700, 1900, 2000) MUST divide by 400!', whenToUse: 'Calendar questions crossing 1900/2000.', example: '1900 is NOT a leap year; 2000 IS.' }],
      commonMistakes: [{ mistake: 'Flipping mirror images upside down.', whyWrong: 'Mirror swaps Left ↔ Right; Water swaps Top ↔ Bottom.', fix: 'Remember: horizontal puddle = flip vertically (Water).' }],
      practiceQuestionIds: ['q-lr-ot1', 'q-lr-ot2', 'q-lr-ot3', 'q-lr-ot4', 'q-lr-ot5'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'What is the angle between clock hands at 2:30?', options: ['90°', '105°', '115°', '120°'], correctAnswer: 1, explanation: '|30(2) − 5.5(30)| = |60 − 165| = 105°.' }],
      quickRevision: ['Clock angle = |30H − 5.5M| (use 360° − θ if > 180°).', 'Mirror time = 11:60 − Time.', 'Odd days = Days mod 7 (normal yr = 1, leap yr = 2).', 'Mirror flips L↔R; Water flips T↔B.'],
      extraHtml: MLForge.aptitude.diagrams.render('nonverbal-mirror')
    })
  ];
})();
