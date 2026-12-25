/**
 * MLForge Aptitude — Module 1: Quantitative Aptitude (Part B: Lessons 9–16)
 * Simple English, step-by-step Beginner/Intermediate/Advanced examples, KaTeX formulas.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

(function () {
  const L = MLForge.aptitude.meta.makeLesson;

  MLForge.aptitude.data.quantPart2 = [
    // 1.9 TIME, SPEED & DISTANCE
    L({
      id: 'quant-tsd',
      moduleNumber: 1,
      lessonNumber: 9,
      title: 'Time, Speed and Distance',
      readTime: '26 min',
      diagramId: 'tsd-relative',
      subtopics: ['Speed, Distance and Time', 'Unit Conversion', 'Average Speed', 'Relative Speed', 'Trains', 'Boats and Streams', 'Races', 'Circular Tracks', 'Problems on Meeting and Crossing'],
      summary: 'Master speed conversions, relative speed, train crossing, boats & streams, races, and circular track problems.',
      introduction: '<p><strong>Speed</strong> tells you how much distance you cover in one unit of time (like 60 km every hour). Almost every travel problem—cars, trains, boats, runners—is built from the single rule <strong>Distance = Speed × Time</strong>.</p>',
      whyLearnIt: '<ul><li>Trains and Boats & Streams are classic favorites in almost every campus recruitment test.</li><li>One unit-conversion slip (km/h vs m/s) can turn a right method into a wrong answer.</li></ul>',
      basicConcepts: [
        { subtopic: 'Speed, Distance and Time', explanation: '<strong>D = S × T</strong>, <strong>S = D ÷ T</strong>, and <strong>T = D ÷ S</strong>. When distance is constant, speed and time move inversely (double speed = half time).', analogy: 'Driving at 50 km/h for 3 hours takes you 150 km.' },
        { subtopic: 'Unit Conversion', explanation: 'To go from <strong>km/h to m/s</strong>, multiply by <strong>5/18</strong>. To go from <strong>m/s to km/h</strong>, multiply by <strong>18/5</strong>.', analogy: 'Memory hook: m/s is a smaller number, so multiply by the smaller fraction (5/18).' },
        { subtopic: 'Average Speed', explanation: 'Always Total Distance ÷ Total Time. For equal halves of distance at x and y, use <strong>2xy / (x + y)</strong>.', analogy: 'Slow parts take longer, so they pull the average down.' },
        { subtopic: 'Relative Speed', explanation: 'When two objects move toward each other (opposite directions), <strong>ADD</strong> speeds (S₁ + S₂). When moving the same direction, <strong>SUBTRACT</strong> speeds (|S₁ − S₂|).', analogy: 'Two cars passing in opposite lanes look twice as fast!' },
        { subtopic: 'Trains', explanation: 'Crossing a pole/person = distance equals <strong>Train Length</strong>. Crossing a bridge/platform = <strong>Train Length + Platform Length</strong>. Two trains crossing = <strong>L₁ + L₂</strong> using relative speed.', analogy: 'The train is only "past" the bridge once its very last coach leaves it.' },
        { subtopic: 'Boats and Streams', explanation: 'If boat speed in still water = B and river speed = W: <strong>Downstream (with river) = B + W</strong>; <strong>Upstream (against river) = B − W</strong>. Reverse: B = (Down + Up)/2, W = (Down − Up)/2.', analogy: 'Swimming with the river helps you; swimming against it slows you down.' },
        { subtopic: 'Races', explanation: '"A beats B by 20 m in a 100 m race" means when A reaches 100 m, B is at 80 m (same time → speed ratio = 100:80 = 5:4).', analogy: 'Same snapshot time compares distance covered directly.' },
        { subtopic: 'Circular Tracks', explanation: 'Meeting for the first time anywhere on a track of length L: <strong>L ÷ Relative Speed</strong>. Meeting again at the starting point: <strong>LCM of each runner’s full-lap time</strong>.', analogy: 'Runners re-sync at the start line just like ringing bells.' }
      ],
      formulas: [
        { name: 'Core Triangle & Conversion', latex: 'D = S \\times T,\\qquad 1\\text{ km/h} = \\frac{5}{18}\\text{ m/s},\\qquad 1\\text{ m/s} = \\frac{18}{5}\\text{ km/h}', variables: [{ sym: 'D, S, T', desc: 'Distance, Speed, Time (matching units!)' }], whyItWorks: '1 km = 1000 m and 1 hr = 3600 s, so 1000/3600 simplifies to 5/18.' },
        { name: 'Boats & Streams', latex: 'D_s = B + W,\\quad U_s = B - W,\\quad B = \\frac{D_s + U_s}{2},\\quad W = \\frac{D_s - U_s}{2}', variables: [{ sym: 'B', desc: 'Still-water boat speed' }, { sym: 'W', desc: 'Stream speed' }], whyItWorks: 'Adding/subtracting D_s and U_s cancels one variable cleanly.' }
      ],
      stepByStep: [
        { title: 'Solving Any Train Question', steps: ['Check units: convert km/h to m/s using × 5/18 if lengths are in meters.', 'Find total distance to travel (train alone for pole; sum of lengths for platform or another train).', 'Use relative speed if both objects move.', 'Divide Total Distance ÷ Speed = Time in seconds.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Convert 72 km/h into m/s.', solutionSteps: ['Multiply by 5/18: 72 × (5/18).', '72 ÷ 18 = 4.', '4 × 5 = 20 m/s.'], answer: '20 m/s' },
          { question: 'A 150 m train runs at 54 km/h. How long does it take to pass a pole?', solutionSteps: ['Speed = 54 × 5/18 = 15 m/s.', 'Distance = train length = 150 m.', 'Time = 150 ÷ 15 = 10 seconds.'], answer: '10 seconds' }
        ],
        intermediate: [
          { question: 'A 200 m train at 72 km/h crosses a 300 m platform. Find the time taken.', solutionSteps: ['Speed = 72 × 5/18 = 20 m/s.', 'Total distance = 200 + 300 = 500 m.', 'Time = 500 ÷ 20 = 25 seconds.'], answer: '25 seconds' },
          { question: 'A boat goes 12 km/h downstream and 6 km/h upstream. Find boat speed in still water and stream speed.', solutionSteps: ['B = (12 + 6)/2 = 9 km/h.', 'W = (12 − 6)/2 = 3 km/h.'], answer: 'Boat = 9 km/h, Stream = 3 km/h' }
        ],
        advanced: [
          { question: 'Two trains of lengths 120 m and 180 m run toward each other at 40 km/h and 50 km/h. When will they completely cross?', solutionSteps: ['Total distance = 120 + 180 = 300 m.', 'Opposite direction → add speeds: 40 + 50 = 90 km/h.', 'Convert: 90 × 5/18 = 25 m/s.', 'Time = 300 ÷ 25 = 12 seconds.'], answer: '12 seconds' },
          { question: 'Two runners start together on a 400 m circular track at 8 m/s and 12 m/s in the same direction. When do they meet again anywhere, and when at the start?', solutionSteps: ['Relative speed (same direction) = 12 − 8 = 4 m/s.', 'First meeting anywhere = 400 ÷ 4 = 100 s.', 'Lap times: 400/8 = 50 s and 400/12 = 100/3 s. LCM(50, 100/3) = 100 s at start.'], answer: '100 seconds (both)' }
        ]
      },
      shortcuts: [
        { title: 'Friendly 18-Table Speeds', normalMethod: 'Multiply by 5/18 every time.', shortcutMethod: 'Memorize: 18→5, 36→10, 54→15, 72→20, 90→25, 108→30 (km/h → m/s).', whenToUse: 'Instant train calculations.', example: '90 km/h = 25 m/s instantly!' }
      ],
      commonMistakes: [
        { mistake: 'Mixing km/h with meters and seconds.', whyWrong: 'Gives wildly wrong answers off by 3.6×.', fix: 'Keep either (km, hr, km/h) or (m, s, m/s).' },
        { mistake: 'Subtracting train lengths when crossing in same direction.', whyWrong: 'Even in same direction, distance covered to pass is ALWAYS L₁ + L₂.', fix: 'Subtract SPEEDS, never LENGTHS.' }
      ],
      practiceQuestionIds: ['q-tsd-b1', 'q-tsd-b2', 'q-tsd-i1', 'q-tsd-i2', 'q-tsd-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'Walking at 3/4 of his usual speed, a man reaches office 20 min late. Find his usual time.', options: ['40 min', '60 min', '80 min', '50 min'], correctAnswer: 1, explanation: 'Speed ratio = 3:4 → Time ratio = 4:3. Gap of 1 part = 20 min. Usual time = 3 parts = 60 min.' }
      ],
      quickRevision: [
        'km/h × 5/18 = m/s | m/s × 18/5 = km/h.',
        'Opposite directions: ADD speeds. Same direction: SUBTRACT speeds.',
        'Train crossing length is ALWAYS added (Train + Platform or L₁ + L₂).',
        'Boats: B = (Down + Up)/2, Stream = (Down − Up)/2.'
      ]
    }),

    // 1.10 PROBLEMS ON AGES
    L({
      id: 'quant-ages',
      moduleNumber: 1,
      lessonNumber: 10,
      title: 'Problems on Ages',
      readTime: '14 min',
      subtopics: ['Present Age', 'Past and Future Ages', 'Ratio of Ages', 'Family Age Problems'],
      summary: 'Turn age sentences into simple linear equations and ratio gaps that stay constant forever.',
      introduction: '<p>Age problems are just friendly word puzzles using one golden truth: <strong>the age gap between two people NEVER changes</strong>! If you are 5 years older than your sister today, you will still be 5 years older 40 years from now.</p>',
      whyLearnIt: '<ul><li>Quick, guaranteed marks in placement tests and banking/SSC exams.</li><li>Builds comfort translating English sentences into math equations.</li></ul>',
      basicConcepts: [
        { subtopic: 'Present Age', explanation: 'Usually call the unknown present age <strong>x</strong>. If two people are in ratio 3:5 today, write their ages as <strong>3x and 5x</strong>.', analogy: 'Using 3x and 5x keeps both ages tied to one single unknown.' },
        { subtopic: 'Past and Future Ages', explanation: 'k years ago = <strong>x − k</strong>. k years from now (hence) = <strong>x + k</strong>.', analogy: 'Move every person in the story backward or forward by the exact same k years.' },
        { subtopic: 'Ratio of Ages', explanation: 'Make a tiny 3-column table (Past | Present | Future), plug into the new ratio, and cross-multiply.', analogy: 'A neat table prevents mixing up "5 years ago" with "5 years later".' },
        { subtopic: 'Family Age Problems', explanation: 'For a family of n members, total age rises by <strong>n × k</strong> after k years. When a baby is born, count increases by 1 while baby’s age adds 0!', analogy: '4 people all age 5 years → total rises by 4 × 5 = 20 years.' }
      ],
      formulas: [
        { name: 'Constant Age Difference', latex: '(A - B)_{\\text{past}} = (A - B)_{\\text{present}} = (A - B)_{\\text{future}}', variables: [{ sym: 'A, B', desc: 'Ages of two people' }], whyItWorks: 'Both people age by +1 every year, so the difference cancels.' }
      ],
      stepByStep: [
        { title: 'Solving Ratio Age Questions', steps: ['Write present ages as ax and bx.', 'Add or subtract k years for BOTH people.', 'Set (ax ± k) / (bx ± k) = new ratio.', 'Cross-multiply to solve x, then answer the exact age asked!'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'The sum of A’s and B’s present ages is 50. A is 10 years older than B. Find B’s age.', solutionSteps: ['Let B = x. Then A = x + 10.', 'x + (x + 10) = 50 → 2x = 40 → x = 20.'], answer: '20 years' },
          { question: '5 years ago, Ravi was 18. How old will he be 7 years from now?', solutionSteps: ['Present age = 18 + 5 = 23.', 'After 7 years = 23 + 7 = 30.'], answer: '30 years' }
        ],
        intermediate: [
          { question: 'Present ages of A and B are in ratio 3 : 4. After 5 years, the ratio becomes 4 : 5. Find A’s present age.', solutionSteps: ['Notice both ratio terms rise by +1 part in 5 years!', 'So 1 part = 5 years.', 'A’s present age = 3 × 5 = 15 years.'], answer: '15 years' }
        ],
        advanced: [
          { question: 'Three years ago, the average age of a family of 5 was 17 years. A baby having been born, the average age of the family is the same today. Find the baby’s age.', solutionSteps: ['3 years ago total of 5 = 5 × 17 = 85.', 'Today total of those 5 = 85 + (5 × 3) = 100.', 'Today total of 6 (with baby) = 6 × 17 = 102.', 'Baby’s age = 102 − 100 = 2 years.'], answer: '2 years' }
        ]
      },
      shortcuts: [
        { title: 'Equal Ratio Gap Trick', normalMethod: 'Cross-multiply (3x+5)/(4x+5) = 4/5.', shortcutMethod: 'Make the difference between numerator & denominator equal in both ratios; then jump in parts = years!', whenToUse: 'Any two-time-point age ratio problem.', example: '3:4 (gap 1) → 4:5 (gap 1): +1 part = 5 yrs → x = 5!' }
      ],
      commonMistakes: [
        { mistake: 'Reading "A’s age after 5 years" but answering A’s present age (or vice versa).', whyWrong: 'Rushing past the final question line.', fix: 'Re-read the last 6 words of the question before clicking.' }
      ],
      practiceQuestionIds: ['q-age-b1', 'q-age-b2', 'q-age-i1', 'q-age-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Beginner', question: 'A father is 3 times as old as his son. After 12 years, he will be twice as old. Find the son’s present age.', options: ['10', '12', '15', '18'], correctAnswer: 1, explanation: 'Son = x, Father = 3x. After 12 yrs: 3x + 12 = 2(x + 12) → 3x + 12 = 2x + 24 → x = 12.' }
      ],
      quickRevision: [
        'Age gap between two people NEVER changes.',
        'Ratio a:b → write ages as ax and bx.',
        'n family members gain total n×k years after k years.'
      ]
    }),

    // 1.11 MIXTURES & ALLIGATION
    L({
      id: 'quant-mixtures',
      moduleNumber: 1,
      lessonNumber: 11,
      title: 'Mixtures and Alligation',
      readTime: '18 min',
      diagramId: 'alligation',
      subtopics: ['Mixture Basics', 'Alligation Rule', 'Replacement Problems', 'Concentration Problems'],
      summary: 'Blend items of two prices or strengths in seconds using the visual Alligation Cross Rule and replacement formula.',
      introduction: '<p><strong>Alligation</strong> is a super-fast cross-subtraction trick for finding the ratio in which you should mix a cheaper ingredient and a dearer (costlier) ingredient to hit a target average price or concentration.</p>',
      whyLearnIt: '<ul><li>Solves messy milk-water, tea-blending, and even weighted-average problems in 10 seconds.</li></ul>',
      basicConcepts: [
        { subtopic: 'Mixture Basics', explanation: 'If you mix 20 L of milk with 5 L of water, total mixture = 25 L, and milk concentration = 20/25 = 80%.', analogy: 'Adding plain water changes the total volume but adds 0 milk.' },
        { subtopic: 'Alligation Rule', explanation: 'Put Cheaper (C) on top-left, Dearer (D) on top-right, Target Mean (M) in the middle. Subtract diagonally (always bigger − smaller!). Bottom-left : Bottom-right = <strong>Cheaper Qty : Dearer Qty</strong>.', analogy: 'If the target mean sits closer to C, you need MORE of C.' },
        { subtopic: 'Replacement Problems', explanation: 'When you repeatedly remove y liters of mixture from a vessel holding x liters and refill with water n times, pure liquid left = <strong>x × (1 − y/x)ⁿ</strong>.', analogy: 'Removing 10% twice leaves 0.9 × 0.9 = 81% pure liquid (not 80%!).' },
        { subtopic: 'Concentration Problems', explanation: 'Treat pure water as <strong>0%</strong> milk/salt and pure milk/salt as <strong>100%</strong> when applying the alligation rule.', analogy: 'Adding 100% pure milk pushes concentration up toward 100%.' }
      ],
      formulas: [
        { name: 'Alligation Ratio', latex: '\\frac{\\text{Qty of Cheaper}}{\\text{Qty of Dearer}} = \\frac{D - M}{M - C}', variables: [{ sym: 'C', desc: 'Cheaper value' }, { sym: 'D', desc: 'Dearer value' }, { sym: 'M', desc: 'Mean mixture value (C < M < D)' }], whyItWorks: 'Rearranging weighted average (C·q₁ + D·q₂)/(q₁ + q₂) = M yields this ratio directly.' },
        { name: 'Repeated Replacement', latex: '\\text{Pure Left} = V\\left(1 - \\frac{r}{V}\\right)^n', variables: [{ sym: 'V', desc: 'Total initial volume' }, { sym: 'r', desc: 'Volume replaced each time' }, { sym: 'n', desc: 'Number of replacements' }], whyItWorks: 'Each step keeps fraction (1 − r/V) of whatever pure liquid was still inside.' }
      ],
      stepByStep: [
        { title: 'Using the Alligation Cross', steps: ['Ensure C, D, and M are in the EXACT same unit (e.g., all Cost Price, never mix CP with SP!).', 'Check C < M < D.', 'Subtract diagonally: (D − M) goes under C; (M − C) goes under D.', 'Simplify the ratio!'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'In what ratio must rice at ₹40/kg and ₹60/kg be mixed to get a mixture worth ₹45/kg?', solutionSteps: ['C = 40, D = 60, M = 45.', 'D − M = 60 − 45 = 15.', 'M − C = 45 − 40 = 5.', 'Ratio = 15 : 5 = 3 : 1.'], answer: '3 : 1 (Cheaper : Dearer)' }
        ],
        intermediate: [
          { question: 'A 40 L mixture has milk and water in ratio 3 : 1. How much water must be added to make the ratio 2 : 1?', solutionSteps: ['Milk = 40 × 3/4 = 30 L; Water = 10 L.', 'We only add water, so milk stays 30 L.', 'For 2 : 1 ratio, 2 parts = 30 L → 1 part (water) = 15 L.', 'Extra water to add = 15 − 10 = 5 L.'], answer: '5 liters' }
        ],
        advanced: [
          { question: 'From a vessel of 50 L pure milk, 5 L is taken out and replaced with water. This is done twice. How much pure milk remains?', solutionSteps: ['V = 50, r = 5, n = 2.', 'Pure left = 50 × (1 − 5/50)² = 50 × (0.9)² = 50 × 0.81 = 40.5 L.'], answer: '40.5 liters' }
        ]
      },
      shortcuts: [
        { title: 'Track the Unchanged Ingredient', normalMethod: 'Set up two fractions with x.', shortcutMethod: 'When adding water, Milk quantity stays fixed—equate initial milk to final milk!', whenToUse: 'Adding pure water or pure milk to a mixture.', example: '30 L milk = 2 parts → 1 part = 15 L immediately.' }
      ],
      commonMistakes: [
        { mistake: 'Mixing Cost Price (C, D) with Selling Price (M) in the alligation cross.', whyWrong: 'M must represent cost price of the blend, not marked-up SP.', fix: 'Convert SP to CP first using CP = SP / (1 + Profit%/100).' }
      ],
      practiceQuestionIds: ['q-mix-b1', 'q-mix-i1', 'q-mix-i2', 'q-mix-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'How many liters of water must be added to 20 L of a 40% salt solution to make it a 25% salt solution?', options: ['10 L', '12 L', '15 L', '8 L'], correctAnswer: 1, explanation: 'Salt = 40% of 20 = 8 L (unchanged). After adding water, 8 L = 25% of new total → new total = 32 L. Water added = 32 − 20 = 12 L.' }
      ],
      quickRevision: [
        'Alligation: Cheaper : Dearer = (D − M) : (M − C).',
        'Keep C, D, M in the exact same unit (all CP or all %).',
        'Pure water = 0% solute; pure liquid = 100%.',
        'Repeated replacement: V(1 − r/V)ⁿ.'
      ]
    }),

    // 1.12 ALGEBRA
    L({
      id: 'quant-algebra',
      moduleNumber: 1,
      lessonNumber: 12,
      title: 'Algebra',
      readTime: '24 min',
      subtopics: ['Algebraic Expressions', 'Linear Equations', 'Quadratic Equations', 'Algebraic Identities', 'Equations with Two Variables', 'Inequalities', 'Basic Logarithms', 'Word Problems Based on Algebra'],
      summary: 'Use variables, identities, linear/quadratic equations, inequalities, and basic logarithms with zero fear.',
      introduction: '<p><strong>Algebra</strong> simply uses letters like <code>x</code> and <code>y</code> as empty boxes for unknown numbers. Once you find what number belongs inside the box, the puzzle is solved!</p>',
      whyLearnIt: '<ul><li>Algebra identities let you solve scary expressions like 99² or x² + 1/x² in seconds.</li><li>Equations and logarithms appear regularly in IT company aptitude rounds.</li></ul>',
      basicConcepts: [
        { subtopic: 'Algebraic Expressions', explanation: 'Terms with the exact same letter powers ("like terms") can be added: 3x + 5x = 8x. Unlike terms (3x + 5y) cannot be combined.', analogy: '3 apples + 5 apples = 8 apples, but 3 apples + 5 bananas stays separate.' },
        { subtopic: 'Linear Equations', explanation: 'An equation where the highest power of x is 1 (like 2x + 3 = 11). Whatever you do to the left side, do the exact same to the right side.', analogy: 'A balanced weighing scale stays level only if you remove the same weight from both pans.' },
        { subtopic: 'Quadratic Equations', explanation: 'Form ax² + bx + c = 0. Usually has 2 solutions (roots). Solve by splitting the middle term or the quadratic formula.', analogy: 'Sum of roots = −b/a; Product of roots = c/a.' },
        { subtopic: 'Algebraic Identities', explanation: 'Ready-made shortcuts that are always true: (a+b)², (a−b)², (a²−b²) = (a+b)(a−b), (a+b)³.', analogy: 'Instead of computing 103² longhand, use (100+3)² = 10000 + 600 + 9 = 10609.' },
        { subtopic: 'Equations with Two Variables', explanation: 'Use elimination (multiply so y cancels) or substitution (solve for y and plug into equation 2).', analogy: 'Two clues unlock two unknowns.' },
        { subtopic: 'Inequalities', explanation: 'Uses <, >, ≤, ≥. Golden rule: <strong>when multiplying or dividing by a negative number, FLIP the inequality sign!</strong>', analogy: '5 > 3 is true, but multiplying by −1 gives −5 < −3!' },
        { subtopic: 'Basic Logarithms', explanation: '<code>log_b(N) = k</code> just asks: "What power do I put on b to get N?" Example: log₂(8) = 3 because 2³ = 8.', analogy: 'Logs are simply exponents asked backward.' }
      ],
      formulas: [
        { name: 'Core Identities', latex: '(a\\pm b)^2 = a^2 \\pm 2ab + b^2, \\qquad a^2 - b^2 = (a+b)(a-b)', variables: [{ sym: 'a, b', desc: 'Any real numbers or expressions' }], whyItWorks: 'Multiplying each term in the first bracket by each term in the second gives these patterns.' },
        { name: 'Quadratic Formula', latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', variables: [{ sym: 'a, b, c', desc: 'Coefficients of ax² + bx + c = 0' }], whyItWorks: 'Derived by completing the square. Discriminant D = b²−4ac tells root type.' },
        { name: 'Logarithm Rules', latex: '\\log(ab) = \\log a + \\log b,\\quad \\log\\!\\left(\\frac{a}{b}\\right) = \\log a - \\log b,\\quad \\log(a^k) = k\\log a', variables: [{ sym: 'a, b', desc: 'Positive numbers' }], whyItWorks: 'Logs turn multiplication into addition because exponents add when bases match.' }
      ],
      stepByStep: [
        { title: 'Solving x + 1/x Problems Instantly', steps: ['If x + 1/x = k, then square both sides.', 'x² + 2 + 1/x² = k² → x² + 1/x² = k² − 2.', 'For x − 1/x = k, x² + 1/x² = k² + 2.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Solve: 5x − 7 = 3x + 9', solutionSteps: ['Move x terms left: 5x − 3x = 9 + 7.', '2x = 16 → x = 8.'], answer: 'x = 8' },
          { question: 'Evaluate: log₁₀(1000) + log₂(16)', solutionSteps: ['10³ = 1000 → log₁₀(1000) = 3.', '2⁴ = 16 → log₂(16) = 4.', '3 + 4 = 7.'], answer: '7' }
        ],
        intermediate: [
          { question: 'If x + 1/x = 5, find x² + 1/x².', solutionSteps: ['Use formula k² − 2.', '5² − 2 = 25 − 2 = 23.'], answer: '23' },
          { question: 'Solve the quadratic: x² − 7x + 12 = 0.', solutionSteps: ['Find two numbers that multiply to +12 and add to −7: they are −3 and −4.', '(x − 3)(x − 4) = 0.', 'So x = 3 or x = 4.'], answer: 'x = 3, 4' }
        ],
        advanced: [
          { question: 'Solve the inequality: −3x + 4 ≥ 13', solutionSteps: ['Subtract 4: −3x ≥ 9.', 'Divide by −3 and FLIP the sign: x ≤ −3.'], answer: 'x ≤ −3' }
        ]
      },
      shortcuts: [
        { title: 'Sum & Product of Roots Without Solving', normalMethod: 'Use quadratic formula.', shortcutMethod: 'Sum = −b/a, Product = c/a immediately!', whenToUse: 'Questions asking α + β or αβ or α² + β².', example: 'x² − 5x + 6 = 0 → sum = 5, product = 6.' }
      ],
      commonMistakes: [
        { mistake: 'Forgetting to flip < or > when dividing by a negative number.', whyWrong: 'Reverses the number line order.', fix: 'Circle negative divisors as a reminder to flip the sign!' }
      ],
      practiceQuestionIds: ['q-alg-b1', 'q-alg-b2', 'q-alg-i1', 'q-alg-i2', 'q-alg-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'If (x − y) = 4 and xy = 12, find x² + y².', options: ['28', '40', '16', '32'], correctAnswer: 1, explanation: '(x − y)² = x² + y² − 2xy → 16 = x² + y² − 24 → x² + y² = 40.' }
      ],
      quickRevision: [
        'a² − b² = (a+b)(a−b).',
        'If x + 1/x = k, then x² + 1/x² = k² − 2.',
        'Dividing an inequality by a negative number FLIPS the sign.',
        'log_b(N) = k ⇔ b^k = N.'
      ]
    }),

    // 1.13 GEOMETRY & MENSURATION
    L({
      id: 'quant-geometry',
      moduleNumber: 1,
      lessonNumber: 13,
      title: 'Geometry and Mensuration',
      readTime: '26 min',
      diagramId: 'geometry-shapes',
      subtopics: ['Lines and Angles', 'Triangles', 'Quadrilaterals', 'Circles', 'Polygons', 'Perimeter and Area', 'Surface Area and Volume', '2D and 3D Shapes'],
      summary: 'Learn angles, triangles, circles, polygons, and every essential 2D area & 3D surface area/volume formula.',
      introduction: '<p><strong>Geometry</strong> studies shapes, angles, and lines. <strong>Mensuration</strong> means measuring them—finding boundaries (perimeter), flat space inside (area), outer skin (surface area), and capacity (volume).</p>',
      whyLearnIt: '<ul><li>Guaranteed 2–3 direct formula questions in placement tests.</li><li>Visual intuition helps you verify whether an answer looks reasonable.</li></ul>',
      basicConcepts: [
        { subtopic: 'Lines and Angles', explanation: 'Straight line = 180°. Full circle around a point = 360°. Complementary angles add to 90°; supplementary add to 180°. Vertically opposite angles are equal.', analogy: 'Think of a clock: half turn is 180°, full turn is 360°.' },
        { subtopic: 'Triangles', explanation: 'Angles inside ANY triangle add to <strong>180°</strong>. Right triangle follows Pythagoras: <strong>a² + b² = c²</strong> (common triples: 3-4-5, 5-12-13, 8-15-17).', analogy: 'A ladder leaning on a wall forms a right triangle.' },
        { subtopic: 'Quadrilaterals', explanation: '4-sided shapes (angles add to 360°): Square (all equal, 90°), Rectangle (opposite equal, 90°), Parallelogram (opposite parallel), Rhombus (all sides equal, diagonals meet at 90°), Trapezium (one pair parallel).', analogy: 'Push a rectangle sideways slightly → it becomes a parallelogram.' },
        { subtopic: 'Circles', explanation: 'Radius r = half of diameter d. Circumference (boundary) = 2πr. Area = πr². Use π = 22/7 when r is a multiple of 7!', analogy: 'Circumference is the fence around a round garden; area is the grass inside.' },
        { subtopic: 'Polygons', explanation: 'For an n-sided polygon: Sum of interior angles = <strong>(n − 2) × 180°</strong>. Sum of ALL exterior angles is ALWAYS <strong>360°</strong>!', analogy: 'Triangle (3): 180°; Square (4): 360°; Pentagon (5): 540°; Hexagon (6): 720°.' },
        { subtopic: 'Surface Area and Volume (3D Shapes)', explanation: '<strong>Cube (a):</strong> V = a³, TSA = 6a². <strong>Cuboid (l,b,h):</strong> V = lbh, TSA = 2(lb+bh+hl). <strong>Cylinder (r,h):</strong> V = πr²h, CSA = 2πrh. <strong>Cone:</strong> V = ⅓πr²h. <strong>Sphere:</strong> V = 4/3πr³, SA = 4πr².', analogy: 'Volume = how much water fits inside; Surface Area = how much gift wrap covers it.' }
      ],
      formulas: [
        { name: '2D Areas', latex: '\\triangle = \\tfrac{1}{2}bh,\\quad \\text{Rect} = lb,\\quad \\text{Circle} = \\pi r^2,\\quad \\text{Trap} = \\tfrac{1}{2}(a+b)h', variables: [{ sym: 'b, h', desc: 'Base & height' }, { sym: 'r', desc: 'Radius' }], whyItWorks: 'Every flat area counts how many 1×1 unit squares fit inside.' },
        { name: 'Polygon Angles', latex: '\\text{Sum Interior} = (n - 2)\\times 180^\\circ, \\qquad \\text{Each Exterior (regular)} = \\frac{360^\\circ}{n}', variables: [{ sym: 'n', desc: 'Number of sides' }], whyItWorks: 'An n-gon splits cleanly into (n − 2) triangles.' },
        { name: '3D Volumes', latex: 'V_{\\text{cyl}} = \\pi r^2 h,\\quad V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h,\\quad V_{\\text{sphere}} = \\tfrac{4}{3}\\pi r^3', variables: [{ sym: 'r, h', desc: 'Radius and perpendicular height' }], whyItWorks: 'A cone holds exactly one-third the water of a cylinder with the same base and height.' }
      ],
      stepByStep: [
        { title: 'Solving Melting & Recasting Problems', steps: ['When a 3D metal shape is melted into another shape, VOLUME stays unchanged!', 'Set Old Volume = New Volume.', 'Cancel π immediately if present on both sides to save time.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Find the area and circumference of a circle with radius 7 cm (use π = 22/7).', solutionSteps: ['Circumference = 2 × (22/7) × 7 = 44 cm.', 'Area = (22/7) × 7 × 7 = 22 × 7 = 154 cm².'], answer: 'Area = 154 cm², Circumference = 44 cm' },
          { question: 'Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.', solutionSteps: ['c² = 6² + 8² = 36 + 64 = 100.', 'c = √100 = 10 cm.'], answer: '10 cm', note: 'Notice 6-8-10 is just 2 × (3-4-5)!' }
        ],
        intermediate: [
          { question: 'Each interior angle of a regular hexagon (6 sides) is how many degrees?', solutionSteps: ['Exterior angle = 360° ÷ 6 = 60°.', 'Interior angle = 180° − 60° = 120°.'], answer: '120°' },
          { question: 'Find the volume of a cylinder with radius 7 cm and height 10 cm.', solutionSteps: ['V = πr²h = (22/7) × 7 × 7 × 10 = 154 × 10 = 1,540 cm³.'], answer: '1,540 cm³' }
        ],
        advanced: [
          { question: 'If the radius of a circle increases by 20%, by what % does its area increase?', solutionSteps: ['Area depends on r × r (two successive +20% changes).', 'Net % = 20 + 20 + (20×20)/100 = 44%.'], answer: '44% increase' }
        ]
      },
      shortcuts: [
        { title: 'Circle r = 7 Anchor', normalMethod: 'Multiply 22/7 × r².', shortcutMethod: 'Memorize r = 7 → Circumference = 44, Area = 154. Scale C by k and Area by k²!', whenToUse: 'r = 14, 21, 3.5, etc.', example: 'r = 14 (2×7) → C = 88, Area = 154 × 4 = 616!' }
      ],
      commonMistakes: [
        { mistake: 'Using diameter instead of radius in πr².', whyWrong: 'Gives an answer 4 times too big!', fix: 'Always halve the diameter first (r = d/2).' },
        { mistake: 'Confusing Curved Surface Area (CSA) with Total Surface Area (TSA).', whyWrong: 'TSA includes the flat top/bottom lids; CSA does not.', fix: 'Read whether the cylinder/cone is "open" or "closed".' }
      ],
      practiceQuestionIds: ['q-geo-b1', 'q-geo-b2', 'q-geo-i1', 'q-geo-i2', 'q-geo-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'How many small cubes of side 2 cm can be cut from a solid cube of side 6 cm?', options: ['9', '18', '27', '36'], correctAnswer: 2, explanation: 'Big volume = 6³ = 216. Small volume = 2³ = 8. Count = 216 ÷ 8 = 27 cubes.' }
      ],
      quickRevision: [
        'Pythagorean triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.',
        'Regular polygon exterior angle = 360°/n; interior = 180° − exterior.',
        'When melting/recasting, always equate VOLUMES.',
        'Scaling length by k scales area by k² and volume by k³.'
      ]
    }),

    // 1.14 PERMUTATION & COMBINATION
    L({
      id: 'quant-pnc',
      moduleNumber: 1,
      lessonNumber: 14,
      title: 'Permutation and Combination',
      readTime: '22 min',
      subtopics: ['Fundamental Counting Principle', 'Factorials', 'Permutations', 'Combinations', 'Circular Permutations', 'Arrangement Problems', 'Selection Problems'],
      summary: 'Learn when order matters (Permutation) vs when it does not (Combination) using simple slot-filling.',
      introduction: '<p><strong>Permutation and Combination (P&C)</strong> is simply smart counting. Instead of listing 720 possibilities by hand, you use a clean rule to count arrangements and team selections in seconds.</p>',
      whyLearnIt: '<ul><li>Direct foundation for Probability.</li><li>Very common in IT company aptitude tests (password counts, word arrangements, committees).</li></ul>',
      basicConcepts: [
        { subtopic: 'Fundamental Counting Principle', explanation: 'If Task A has m ways and Task B has n ways: <strong>AND → Multiply (m × n)</strong>; <strong>OR → Add (m + n)</strong>.', analogy: '3 shirts AND 2 jeans = 3×2 = 6 outfits. 3 buses OR 2 trains = 3+2 = 5 choices.' },
        { subtopic: 'Factorials', explanation: 'n! = n × (n−1) × … × 2 × 1. Example: 4! = 4×3×2×1 = 24. Remember: <strong>0! = 1</strong> and 1! = 1.', analogy: '5! is the number of ways 5 friends can stand in a photo line.' },
        { subtopic: 'Permutations (Order MATTERS)', explanation: 'Arranging r items from n in a line: <code>nPr = n! / (n − r)!</code>. Examples: PIN codes, race medals (Gold/Silver/Bronze), word anagrams.', analogy: 'In a password, "12" and "21" are DIFFERENT—that is Permutation.' },
        { subtopic: 'Combinations (Order DOES NOT Matter)', explanation: 'Choosing/selecting a group of r items from n: <code>nCr = n! / [r!(n − r)!]</code>. Examples: picking a cricket team, committee, handshakes.', analogy: 'Picking Ravi & Sita for a committee is the same as Sita & Ravi—that is Combination.' },
        { subtopic: 'Circular Permutations', explanation: 'Arranging n people around a round table = <strong>(n − 1)!</strong> because rotating everyone together gives the same arrangement. For necklaces (flippable), divide by 2: (n−1)!/2.', analogy: 'Fix 1 person in the top chair, then arrange the remaining (n−1) around them.' },
        { subtopic: 'Repeated Letters in Words', explanation: 'If a word has n letters with repeats p, q…, arrangements = <strong>n! / (p! q! …)</strong>.', analogy: 'Swapping two identical "A"s looks the exact same, so divide out duplicates.' }
      ],
      formulas: [
        { name: 'Permutation & Combination', latex: '{}^{n}P_r = \\frac{n!}{(n-r)!}, \\qquad {}^{n}C_r = \\frac{n!}{r!(n-r)!}', variables: [{ sym: 'n', desc: 'Total available items' }, { sym: 'r', desc: 'Items chosen/arranged' }], whyItWorks: 'nCr divides nPr by r! because each group of r items can be shuffled r! ways.' },
        { name: 'Handshakes Formula', latex: '\\text{Handshakes} = {}^{n}C_2 = \\frac{n(n-1)}{2}', variables: [{ sym: 'n', desc: 'Number of people' }], whyItWorks: 'Each handshake needs a unique pair of 2 people.' }
      ],
      stepByStep: [
        { title: 'How to Decide Between P and C', steps: ['Ask: "If I swap A and B, do I get a DIFFERENT outcome?"', 'YES (passwords, seats, podium ranks, words) → use PERMUTATION (nPr).', 'NO (teams, committees, handshakes, balls drawn) → use COMBINATION (nCr).'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'In how many ways can 4 books be arranged on a shelf?', solutionSteps: ['Order matters → 4! = 4 × 3 × 2 × 1 = 24 ways.'], answer: '24 ways' },
          { question: 'In how many ways can 2 captains be selected from 6 players?', solutionSteps: ['Selection (order doesn’t matter) → ⁶C₂ = (6 × 5) / (2 × 1) = 15.'], answer: '15 ways' }
        ],
        intermediate: [
          { question: 'How many distinct words can be formed from the letters of APPLE?', solutionSteps: ['Total letters = 5. Letter P repeats 2 times.', 'Arrangements = 5! / 2! = 120 / 2 = 60.'], answer: '60 words' },
          { question: 'How many ways can 5 friends sit around a circular table?', solutionSteps: ['Circular permutation = (n − 1)! = (5 − 1)! = 4! = 24.'], answer: '24 ways' }
        ],
        advanced: [
          { question: 'A committee of 3 is to be formed from 4 men and 3 women with at least 1 woman. How many ways?', solutionSteps: ['Total ways with NO restriction = ⁷C₃ = (7×6×5)/6 = 35.', 'Unwanted ways (all 3 men, 0 women) = ⁴C₃ = 4.', 'Valid ways = 35 − 4 = 31.'], answer: '31 ways' }
        ]
      },
      shortcuts: [
        { title: 'Symmetry Shortcut: nCr = nC(n−r)', normalMethod: 'Compute ¹⁰C₈ with 8 factors.', shortcutMethod: 'Flip to ¹⁰C₂ = (10 × 9)/2 = 45!', whenToUse: 'Whenever r is more than half of n.', example: '¹²C₁₀ = ¹²C₂ = 66.' }
      ],
      commonMistakes: [
        { mistake: 'Confusing AND with OR.', whyWrong: 'Adding when you should multiply massively undercounts.', fix: 'Both must happen (AND) → ×. Either choice (OR) → +.' }
      ],
      practiceQuestionIds: ['q-pnc-b1', 'q-pnc-b2', 'q-pnc-i1', 'q-pnc-i2', 'q-pnc-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'At a party, 10 people shake hands with every other person once. Total handshakes?', options: ['90', '45', '50', '100'], correctAnswer: 1, explanation: '¹⁰C₂ = (10 × 9) / 2 = 45 handshakes.' }
      ],
      quickRevision: [
        'AND → Multiply | OR → Add.',
        'Order matters = Permutation (nPr) | Selection = Combination (nCr).',
        'Circle seating = (n − 1)!. Repeated items divide by p!q!.',
        'nCr = nC(n − r) and 0! = 1.'
      ]
    }),

    // 1.15 PROBABILITY
    L({
      id: 'quant-probability',
      moduleNumber: 1,
      lessonNumber: 15,
      title: 'Probability',
      readTime: '22 min',
      diagramId: 'cards-deck',
      subtopics: ['Probability Basics', 'Events and Outcomes', 'Coins and Dice', 'Playing Cards', 'Independent and Dependent Events', 'Conditional Probability', 'Probability-Based Word Problems'],
      summary: 'Calculate chances cleanly for coins, dice, cards, bags of balls, independent events, and conditional probability.',
      introduction: '<p><strong>Probability</strong> measures how likely something is to happen, on a scale from <strong>0</strong> (impossible) to <strong>1</strong> (100% certain). A coin toss landing Heads is 1/2 (50%).</p>',
      whyLearnIt: '<ul><li>Frequently tested alongside P&C in placement and analytics exams.</li><li>Simple fraction logic keeps solutions clean and exact.</li></ul>',
      basicConcepts: [
        { subtopic: 'Probability Basics', explanation: 'P(Event) = <strong>Favorable Outcomes ÷ Total Possible Outcomes</strong>. Always lies between 0 and 1. P(Not A) = 1 − P(A).', analogy: '1 winning ticket out of 10 gives probability 1/10.' },
        { subtopic: 'Coins and Dice', explanation: 'n coins → 2ⁿ total outcomes (2 coins: HH, HT, TH, TT = 4). n dice → 6ⁿ total outcomes (2 dice = 36 pairs).', analogy: 'Each extra coin doubles the possibilities.' },
        { subtopic: 'Playing Cards', explanation: '52 total cards = <strong>26 Red</strong> (13 Hearts, 13 Diamonds) + <strong>26 Black</strong> (13 Spades, 13 Clubs). <strong>12 Face cards</strong> (J, Q, K of each suit). 4 Aces.', analogy: 'Know these counts by heart—they solve 90% of card questions instantly.' },
        { subtopic: 'Independent and Dependent Events', explanation: '<strong>Independent:</strong> first outcome does NOT affect second (drawing WITH replacement, flipping coins) → P(A and B) = P(A) × P(B). <strong>Dependent:</strong> WITHOUT replacement shrinks the remaining pool by 1!', analogy: 'Pulling a red marble and keeping it changes the odds of the next draw.' },
        { subtopic: 'Conditional Probability', explanation: 'P(A given B) = P(A ∩ B) ÷ P(B). It simply shrinks your total sample space to only the cases where B happened.', analogy: '"Given a die showed an even number, chance it is 6?" → pool is {2, 4, 6}, so 1/3!' }
      ],
      formulas: [
        { name: 'Basic & Complement', latex: 'P(E) = \\frac{n(E)}{n(S)}, \\qquad P(\\text{at least one}) = 1 - P(\\text{none})', variables: [{ sym: 'n(E)', desc: 'Favorable outcomes' }, { sym: 'n(S)', desc: 'Total sample space' }], whyItWorks: 'Every event either happens at least once or never happens.' },
        { name: 'Addition Rule', latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', variables: [{ sym: 'A ∩ B', desc: 'Overlap (both happen)' }], whyItWorks: 'Prevents double-counting the overlap.' },
        { name: 'Conditional Probability', latex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}', variables: [{ sym: 'P(B)', desc: 'Must be > 0' }], whyItWorks: 'Restricts the denominator to outcomes where B is true.' }
      ],
      stepByStep: [
        { title: 'Solving "At Least One" Problems Fast', steps: ['Never list all 1-hit, 2-hit, 3-hit cases separately.', 'Compute P(NONE happen).', 'Subtract from 1: Answer = 1 − P(none).'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'One card is drawn from a 52-card deck. Probability it is a red face card?', solutionSteps: ['Red suits = Hearts & Diamonds (2 suits).', 'Face cards per suit = 3 (J, Q, K). Total red face cards = 2 × 3 = 6.', 'P = 6/52 = 3/26.'], answer: '3/26' },
          { question: 'Two fair coins are tossed. Probability of getting at least one Head?', solutionSteps: ['Sample space = {HH, HT, TH, TT} (4 outcomes).', 'No head = {TT} (1 outcome).', 'P(at least one H) = 1 − 1/4 = 3/4.'], answer: '3/4' }
        ],
        intermediate: [
          { question: 'Two dice are thrown. Probability that their sum is 8?', solutionSteps: ['Total outcomes = 6 × 6 = 36.', 'Pairs giving sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 pairs.', 'P = 5/36.'], answer: '5/36' },
          { question: 'A bag has 4 red and 6 blue balls. Two balls are drawn WITHOUT replacement. Probability both are red?', solutionSteps: ['1st red = 4/10. Now 3 red and 9 total remain.', '2nd red = 3/9 = 1/3.', 'Combined = (4/10) × (1/3) = 4/30 = 2/15.'], answer: '2/15' }
        ],
        advanced: [
          { question: 'A card is drawn from a deck. Probability it is a King OR a Heart?', solutionSteps: ['P(King) = 4/52, P(Heart) = 13/52.', 'Overlap (King of Hearts) = 1/52.', 'P = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.'], answer: '4/13' }
        ]
      },
      shortcuts: [
        { title: 'Complement Rule', normalMethod: 'Add P(1) + P(2) + P(3) + ...', shortcutMethod: '1 − P(0).', whenToUse: 'Any "at least one" question.', example: '3 coins, at least 1 head = 1 − 1/8 = 7/8.' }
      ],
      commonMistakes: [
        { mistake: 'Forgetting to subtract overlap in OR questions (like King OR Heart).', whyWrong: 'Counts King of Hearts twice.', fix: 'Use P(A)+P(B)−P(A∩B).' },
        { mistake: 'Forgetting that denominator drops by 1 when drawing without replacement.', whyWrong: 'Treats dependent draws as independent.', fix: 'Update both numerator and denominator after each draw.' }
      ],
      practiceQuestionIds: ['q-prob-b1', 'q-prob-b2', 'q-prob-i1', 'q-prob-i2', 'q-prob-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'A fair die is rolled. Given the result is odd, what is the probability it is a prime number?', options: ['1/2', '2/3', '1/3', '5/6'], correctAnswer: 1, explanation: 'Odd outcomes = {1, 3, 5} (3 total). Primes among them = {3, 5} (2 favorable). So P = 2/3.' }
      ],
      quickRevision: [
        '0 ≤ P(E) ≤ 1. P(at least 1) = 1 − P(none).',
        '52 cards: 26 Red, 26 Black, 12 Face, 4 Aces.',
        'With replacement = independent; without = shrink total each pick.',
        'P(A|B) = P(A ∩ B) / P(B).'
      ]
    }),

    // 1.16 SEQUENCE & SERIES
    L({
      id: 'quant-series',
      moduleNumber: 1,
      lessonNumber: 16,
      title: 'Sequence and Series',
      readTime: '20 min',
      subtopics: ['Arithmetic Progression', 'Geometric Progression', 'Harmonic Progression', 'Number Patterns', 'Missing Number Series'],
      summary: 'Recognize AP, GP, HP, squares, cubes, and alternating patterns to compute nth terms and sums effortlessly.',
      introduction: '<p>A <strong>sequence</strong> is a list of numbers following a clear rule. When you add the terms up, it is called a <strong>series</strong>.</p>',
      whyLearnIt: '<ul><li>Missing-number series questions appear in almost every company aptitude round.</li><li>AP/GP sum formulas save huge time on long additions.</li></ul>',
      basicConcepts: [
        { subtopic: 'Arithmetic Progression (AP)', explanation: 'Each term grows by adding a fixed <strong>common difference d</strong> (e.g., 3, 7, 11, 15… where d = +4).', analogy: 'Climbing stairs where every step has the same height.' },
        { subtopic: 'Geometric Progression (GP)', explanation: 'Each term multiplies by a fixed <strong>common ratio r</strong> (e.g., 2, 6, 18, 54… where r = ×3).', analogy: 'A rumor where every person tells 3 new friends.' },
        { subtopic: 'Harmonic Progression (HP)', explanation: 'Numbers whose <strong>reciprocals (1/x)</strong> form an AP! Example: 1/2, 1/4, 1/6, 1/8 is HP because 2, 4, 6, 8 is AP.', analogy: 'Average speed for equal distances is actually the Harmonic Mean!' },
        { subtopic: 'Number Patterns & Missing Number Series', explanation: 'Common exam rules: +d, ×r, difference-of-differences, n² or n²±1, n³ or n³±1, prime numbers, Fibonacci (each term = sum of previous two), or alternating twin series.', analogy: 'Always check differences first, then ratios, then squares/cubes.' }
      ],
      formulas: [
        { name: 'AP nth Term & Sum', latex: 'a_n = a + (n-1)d, \\qquad S_n = \\frac{n}{2}\\bigl[2a + (n-1)d\\bigr] = \\frac{n}{2}(a + l)', variables: [{ sym: 'a', desc: 'First term' }, { sym: 'd', desc: 'Common difference' }, { sym: 'l', desc: 'Last term' }], whyItWorks: 'To reach the nth term, take (n−1) jumps of size d from a.' },
        { name: 'GP nth Term & Sum', latex: 'a_n = a r^{n-1}, \\qquad S_n = \\frac{a(r^n - 1)}{r - 1}\\;(r\\ne 1)', variables: [{ sym: 'a', desc: 'First term' }, { sym: 'r', desc: 'Common ratio' }], whyItWorks: 'Multiplies a by r exactly (n−1) times.' },
        { name: 'Sum of Squares & Cubes', latex: '\\sum n^2 = \\frac{n(n+1)(2n+1)}{6}, \\qquad \\sum n^3 = \\left(\\frac{n(n+1)}{2}\\right)^2', variables: [{ sym: 'n', desc: 'Last term number' }], whyItWorks: 'Closed shortcuts avoid adding dozens of squares/cubes by hand.' }
      ],
      stepByStep: [
        { title: 'How to Crack Any Missing Number Series', steps: ['If numbers grow slowly → subtract neighboring terms (check AP or 2nd-level difference).', 'If numbers jump steeply → check multiplication/division (GP or ×2+1).', 'If numbers bounce up and down → look for two alternating interleaved series.', 'Compare against squares (1,4,9,16,25,36…) and cubes (1,8,27,64,125…).'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Find the 10th term of the AP: 5, 9, 13, 17, …', solutionSteps: ['a = 5, d = 4, n = 10.', 'a₁₀ = 5 + (10 − 1) × 4 = 5 + 36 = 41.'], answer: '41' },
          { question: 'Find the missing number: 3, 6, 12, 24, ?', solutionSteps: ['Each term is multiplied by 2 (GP with r = 2).', 'Next term = 24 × 2 = 48.'], answer: '48' }
        ],
        intermediate: [
          { question: 'Find the sum of the first 20 natural numbers.', solutionSteps: ['S = n(n+1)/2 = (20 × 21) / 2 = 10 × 21 = 210.'], answer: '210' },
          { question: 'Find the missing number: 2, 5, 10, 17, 26, ?', solutionSteps: ['Differences: +3, +5, +7, +9 (consecutive odds!).', 'Next difference = +11 → 26 + 11 = 37.', 'Also notice pattern is n² + 1: 6² + 1 = 37.'], answer: '37' }
        ],
        advanced: [
          { question: 'Find the sum of the infinite GP: 12 + 6 + 3 + 1.5 + …', solutionSteps: ['a = 12, r = 1/2 (|r| < 1).', 'S∞ = a / (1 − r) = 12 / (1 − 0.5) = 12 / 0.5 = 24.'], answer: '24' }
        ]
      },
      shortcuts: [
        { title: 'Difference-of-Differences Ladder', normalMethod: 'Guess blindly.', shortcutMethod: 'Write gaps on row 2; if not constant, write gaps of gaps on row 3—they lock onto the rule immediately!', whenToUse: 'Any series growing smoothly without obvious ×r.', example: '2, 5, 10, 17 → gaps 3, 5, 7 → 2nd gaps +2, +2!' }
      ],
      commonMistakes: [
        { mistake: 'Using n×d instead of (n−1)×d in AP.', whyWrong: 'The 1st term has ZERO gaps added.', fix: 'Check with n = 1: a + 0·d = a.' }
      ],
      practiceQuestionIds: ['q-ser-b1', 'q-ser-b2', 'q-ser-i1', 'q-ser-i2', 'q-ser-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'Find the next number in: 0, 7, 26, 63, ?', options: ['124', '125', '126', '100'], correctAnswer: 0, explanation: 'Pattern is n³ − 1: 1³−1=0, 2³−1=7, 3³−1=26, 4³−1=63 → 5³−1 = 124.' }
      ],
      quickRevision: [
        'AP: aₙ = a + (n−1)d, Sₙ = n(a + l)/2.',
        'GP: aₙ = ar^(n−1). Infinite GP (|r|<1): S∞ = a/(1−r).',
        'HP = reciprocals of AP.',
        'Check differences first, then ratios, then n²±1 / n³±1.'
      ]
    })
  ];
})();
