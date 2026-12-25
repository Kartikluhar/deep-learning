/**
 * MLForge Aptitude — Module 7: Quantitative and Mental Calculation Tricks (All 11 Lessons)
 * Simple English speed-math tricks — always taught AFTER showing the normal method!
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

(function () {
  const L = MLForge.aptitude.meta.makeLesson;

  function makeTrick(idx, id, title, summary, normal, trick, analogy, formulaName, latex, bQ, bS, bA, iQ, iS, iA, aQ, aS, aA, mist, fix, rev, extraHtml) {
    return L({
      id, moduleNumber: 7, lessonNumber: idx, title, readTime: '12 min',
      subtopics: [title], summary,
      introduction: `<p><strong>${title}</strong> helps you do everyday exam calculations cleanly in your head—saving precious seconds for harder word problems.</p>`,
      whyLearnIt: '<ul><li>Faster arithmetic directly leaves extra minutes for Puzzles, DI, and Mock Test review.</li></ul>',
      basicConcepts: [
        { subtopic: 'Normal Method First', explanation: normal, analogy },
        { subtopic: 'Fast Trick', explanation: trick, analogy: 'Use the trick only after you understand WHY the normal method gives the same number!' }
      ],
      formulas: [{ name: formulaName, latex, variables: [{ sym: 'Shortcut', desc: 'Safe mental breakdown' }], whyItWorks: 'Splits ugly numbers into friendly tens, hundreds, halves, or quarters.' }],
      stepByStep: [{ title: `Practice Flow for ${title}`, steps: ['Spot a friendly nearby base (10, 25, 50, 100).', 'Break the calculation into 2 tiny mental pieces.', 'Combine left-to-right and sanity-check the last digit!'] }],
      solvedExamples: {
        beginner: [{ question: bQ, solutionSteps: bS, answer: bA }],
        intermediate: [{ question: iQ, solutionSteps: iS, answer: iA }],
        advanced: [{ question: aQ, solutionSteps: aS, answer: aA }]
      },
      shortcuts: [{ title: title, normalMethod: normal, shortcutMethod: trick, whenToUse: 'Timed mental arithmetic.', example: `${bQ} → ${bA}` }],
      commonMistakes: [{ mistake: mist, whyWrong: 'Breaks place value or carry digits.', fix }],
      practiceQuestionIds: idx <= 2 ? ['q-mm-b1', 'q-mm-b2', 'q-mm-b3'] : idx <= 5 ? ['q-mm-i1', 'q-mm-i2', 'q-mm-b4', 'q-mm-i3', 'q-mm-i4'] : ['q-mm-b5', 'q-mm-b6', 'q-mm-a1', 'q-mm-i5'],
      examQuestions: [{ origin: 'original', sourceNote: 'Original MLForge speed check', difficulty: 'Beginner', question: iQ, options: [iA, 'Check your carry digit', 'Off by 10', 'None'], correctAnswer: 0, explanation: iS.join(' ') }],
      quickRevision: rev,
      extraHtml: extraHtml || ''
    });
  }

  // Interactive 1–20 Multiplication Tables HTML Grid for Lesson 7.8
  function buildTablesGrid() {
    let html = '<div class="apt-table-wrap"><table class="apt-table"><thead><tr><th>×</th>';
    for (let c = 1; c <= 10; c++) html += `<th>${c}</th>`;
    html += '</tr></thead><tbody>';
    for (let r = 11; r <= 20; r++) {
      html += `<tr><td style="font-weight:700;color:var(--color-apt-accent);">${r}</td>`;
      for (let c = 1; c <= 10; c++) html += `<td>${r * c}</td>`;
      html += '</tr>';
    }
    html += '</tbody></table></div>';
    return html;
  }

  MLForge.aptitude.data.tricks = [
    makeTrick(1, 'tricks-fast-add-sub', 'Fast Addition and Subtraction', 'Add left-to-right and use "round & adjust" for instant mental sums.',
      'Normal school method adds rightmost digits first with carries on paper.',
      '<strong>Left-to-Right Split:</strong> 68 + 47 = (60+40) + (8+7) = 100 + 15 = 115. <strong>Round & Adjust:</strong> 398 + 245 = 400 + 245 − 2 = 643. For <strong>1000 − ABC</strong>: "All from 9, Last from 10"!',
      'Paying ₹100 for a ₹63 item: count up cleanly (63→70 = +7, 70→100 = +30 → ₹37).',
      'All From 9, Last From 10', '1000 - \\overline{abc} = (9-a)(9-b)(10-c)',
      '398 + 245', ['Round 398 → 400 (+2).', '400 + 245 = 645.', 'Subtract extra 2: 643.'], '643',
      '1000 − 437', ['9−4=5, 9−3=6, 10−7=3.'], '563',
      '845 − 399', ['Subtract 400: 845 − 400 = 445.', 'Add back 1: 446.'], '446',
      'Forgetting to undo the rounding offset.', 'Always ask: "Did I add extra or subtract extra?"', ['Add tens before units.', 'Use 9-9-10 for subtracting from 1000.']),

    makeTrick(2, 'tricks-fast-mul', 'Fast Multiplication', 'Multiply by 11, 5, 25, 99, and split teens effortlessly.',
      'Normal method multiplies digit-by-digit and stacks partial rows.',
      '<strong>×11 (2 digits):</strong> split digits and place sum in middle (34×11 = 3[7]4 = 374; carry if ≥10!). <strong>×5:</strong> halve & ×10. <strong>×25:</strong> ÷4 & ×100. <strong>×99:</strong> ×100 minus the number!',
      'Buying 25 notebooks at ₹48 each is the same as buying 100 at ₹12 each = ₹1,200.',
      'Quick Multipliers', 'n \\times 25 = \\frac{n}{4} \\times 100, \\qquad n \\times 99 = 100n - n',
      '34 × 11', ['3, (3+4=7), 4 → 374.'], '374',
      '48 × 25', ['48 ÷ 4 = 12.', '12 × 100 = 1200.'], '1200',
      '67 × 99', ['6700 − 67 = 6633.'], '6633',
      'Forgetting carry in ×11 (e.g., 78×11 is NOT 7158!).', '7+8 = 15 → write 5, carry 1 to 7 → 858!', ['×5 = ÷2 ×10.', '×25 = ÷4 ×100.', '×11 carries when sum ≥ 10.']),

    makeTrick(3, 'tricks-fast-div', 'Fast Division', 'Divide by 5, 25, 125, and friendly chunks without long division.',
      'Normal long division writes steps vertically.',
      '<strong>÷5:</strong> double it, shift decimal left 1. <strong>÷25:</strong> multiply by 4, shift decimal left 2. <strong>÷125:</strong> multiply by 8, shift decimal left 3!',
      'Dividing by 5 is literally multiplying by 2/10 = 0.2.',
      'Fast Divisors', '\\frac{n}{5} = \\frac{2n}{10},\\qquad \\frac{n}{25} = \\frac{4n}{100},\\qquad \\frac{n}{125} = \\frac{8n}{1000}',
      '320 ÷ 5', ['Double 320 = 640.', '÷10 = 64.'], '64',
      '425 ÷ 25', ['425 × 4 = 1700.', '÷100 = 17.'], '17',
      '250 ÷ 125', ['250 × 8 = 2000.', '÷1000 = 2.'], '2',
      'Shifting the decimal the wrong direction.', 'Check size: dividing by 5 ALWAYS makes a positive number smaller!', ['÷5 → ×2 ÷10.', '÷25 → ×4 ÷100.']),

    makeTrick(4, 'tricks-squares', 'Square Calculation Tricks', 'Square numbers ending in 5 or near 50/100 in 3 seconds flat.',
      'Normal method multiplies N × N longhand.',
      '<strong>Ending in 5 (n5)²:</strong> compute n×(n+1), then attach <strong>25</strong>! (45² → 4×5=20 → 2025). <strong>Near 100:</strong> (100±d)² → (N±d) followed by 2-digit d²!',
      '45² = 2025 feels like magic once you try 3 of them!',
      'Ending-in-5 & Base-100', '(10n+5)^2 = 100n(n+1) + 25',
      '45²', ['4 × 5 = 20.', 'Attach 25 → 2025.'], '2025',
      '98²', ['d = 2 below 100.', '98 − 2 = 96; 2² = 04 (2 digits!).', 'Combine → 9604.'], '9604',
      '107²', ['d = 7 above 100.', '107 + 7 = 114; 7² = 49 → 11449.'], '11449',
      'Writing 964 instead of 9604 (forgetting the leading zero!).', 'The right block MUST always have 2 digits (01, 04, 09).', ['Ends in 5: n(n+1) | 25.', 'Base 100 keeps 2 digits on the right.']),

    makeTrick(5, 'tricks-cubes', 'Cube Calculation Tricks', 'Memorize cubes 1–12 and use (a+b)³ for quick mental cubes.',
      'Normal method multiplies N × N × N.',
      'Memorize <strong>1³=1, 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343, 8³=512, 9³=729, 10³=1000, 11³=1331, 12³=1728</strong>. For cube roots, notice EVERY last digit (0–9) maps uniquely (2↔8, 3↔7; rest match themselves)!',
      'Unique last digits make finding exact cube roots faster than square roots!',
      'Cube Identity', '(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3',
      '11³', ['11 × 11 = 121; 121 × 11 = 1331.'], '1331',
      '∛17576 (exact cube)', ['Last digit 6 → ends in 6.', 'Drop last 3 digits → 17 lies between 2³=8 & 3³=27 → front is 2.', 'Result = 26.'], '26',
      '21³', ['(20+1)³ = 8000 + 3(400)(1) + 3(20)(1) + 1 = 9261.'], '9261',
      'Swapping 2↔8 and 3↔7 incorrectly in cube roots.', 'Notice 2+8=10 and 3+7=10—they pair nicely!', ['Memorize 1³ to 12³.', 'Cube roots: 2↔8, 3↔7, all other digits stay identical!']),

    makeTrick(6, 'tricks-pct-tricks', 'Percentage Calculation Tricks', 'Break any tricky percentage into 10%, 5%, 1%, and flip x% of y.',
      'Normal method computes (x × y) ÷ 100.',
      '<strong>Flip Trick:</strong> x% of y = y% of x! <strong>Split Trick:</strong> 17% = 10% + 5% + 2×(1%).',
      '48% of 50 sounds hard—flip to 50% of 48 = 24!',
      'Flip Identity', 'x\\%\\text{ of }y = y\\%\\text{ of }x',
      '18% of 50', ['Flip to 50% of 18 = 9.'], '9',
      '15% of 360', ['10% = 36, 5% = 18 → 36 + 18 = 54.'], '54',
      '99% of 450', ['100% − 1% = 450 − 4.5 = 445.5.'], '445.5',
      'Shifting decimal 1 place instead of 2 for 1%.', '10% shifts 1 left; 1% shifts 2 left.', ['Always try flipping x and y first.', 'Use 100% − tiny% for 95%–99%.']),

    makeTrick(7, 'tricks-frac-pct', 'Fraction to Percentage Shortcuts', 'Swap messy percentages like 16.67% or 37.5% straight into simple fractions.',
      'Normal method multiplies by 16.67/100.',
      'Memorize: 1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/7=14.28%, 1/8=12.5%, 1/9=11.11%, 1/11=9.09%, 1/12=8.33%.',
      'Computing 16.67% of 360 is hard; taking 1/6 of 360 (= 60) takes 1 second!',
      'Golden Pairs', '\\frac{1}{6}=16.67\\%,\\; \\frac{1}{7}=14.28\\%,\\; \\frac{1}{8}=12.5\\%,\\; \\frac{1}{9}=11.11\\%',
      '12.5% of 640', ['12.5% = 1/8.', '640 ÷ 8 = 80.'], '80',
      '37.5% of 80', ['37.5% = 3/8.', '(80 ÷ 8) × 3 = 30.'], '30',
      '66.67% of 270', ['2/3 × 270 = 180.'], '180',
      'Mixing up 1/9 (11.11%) with 1/11 (9.09%).', 'Memory hook: 9 goes with 11s; 11 goes with 09s!', ['Learn 1/2 through 1/12 by heart.']),

    makeTrick(8, 'tricks-tables', 'Multiplication Tables', 'Boost fluency in the crucial 11–20 tables used constantly in aptitude math.',
      'Counting repeatedly wastes exam minutes.',
      'Use <strong>10× + rest</strong> for tables 12–19 (e.g., 17 × 6 = 60 + 42 = 102)!',
      'Knowing 11–20 tables removes 80% of slow scratch-work.',
      'Split Trick', '(10 + k) \\times m = 10m + km',
      '14 × 7', ['10×7 = 70; 4×7 = 28; sum = 98.'], '98',
      '17 × 8', ['80 + 56 = 136.'], '136',
      '19 × 6', ['20×6 − 6 = 120 − 6 = 114.'], '114',
      'Relying only on paper multiplication for 13×7 or 16×8.', 'Drill tables 11–20 for 2 min/day until automatic.', ['Tables 1–20 unlock fast HCF, ratios, and %!'],
      buildTablesGrid()),

    makeTrick(9, 'tricks-vedic', 'Vedic Mathematics Basics', 'Learn the Base-100 Nikhilam multiplication and Digital Root (Sum of Digits) check.',
      'Standard 2-digit multiplication takes 3 lines.',
      '<strong>Base-100:</strong> 96 × 97 → deficits −4, −3. Left: 96 − 3 = 93. Right: 4×3 = 12 → <strong>9312</strong>! <strong>Digital Root:</strong> add digits until 1 digit remains to verify answers quickly!',
      'Digital root works like a quick checksum confirming your multiplication didn’t slip.',
      'Base-100 Nikhilam', '(100-a)(100-b) = 100(100-a-b) + ab',
      '96 × 97', ['−4 and −3 from 100.', 'Left: 96 − 3 = 93. Right: 4 × 3 = 12.'], '9312',
      '92 × 95', ['−8 and −5.', 'Left: 92 − 5 = 87. Right: 8 × 5 = 40 → 8740.'], '8740',
      'Digital root check: does 23 × 14 = 322?', ['DR(23)=5, DR(14)=5 → 5×5=25 → DR=7.', 'DR(322)=3+2+2=7. Matches!'], 'Valid (DR = 7)',
      'Digital root mismatch proves wrong, but match is a quick sanity check (not 100% proof).', 'Use it mainly to rule out clearly wrong MCQ options.', ['Base-100 shines for 88–99 × 88–99.']),

    makeTrick(10, 'tricks-estimation', 'Estimation Techniques', 'Eliminate bad MCQ choices safely by bounding your answer high and low.',
      'Computing exact decimals wastes time when options are 20% apart.',
      'Round numbers to friendly values and track whether your estimate is <strong>slightly high</strong> or <strong>slightly low</strong>.',
      'Like knowing a basket costs "about ₹500" before hitting the checkout.',
      'Safe Opposite Rounding', 'A\\uparrow \\times B\\downarrow \\approx A \\times B',
      '19.8 × 29.7', ['≈ 20 × 30 = 600 (slightly below since both rounded up → ~588).'], '≈ 588–590',
      '498 ÷ 24.9', ['≈ 500 ÷ 25 = 20.'], '≈ 20',
      '103 × 97', ['(100+3)(100−3) = 10000 − 9 = 9991 (exact!).'], '9991',
      'Rounding both numbers up in division (error compounds).', 'Round numerator and denominator in the SAME direction for division; opposite for multiplication!', ['Always track direction of rounding.']),

    makeTrick(11, 'tricks-mental-practice', 'Mental Math Practice', 'Build lasting speed with 5-minute daily interactive drills.',
      'Reading tricks once does not create speed—short, repeated practice does.',
      'Spend 5 minutes each day inside our <strong>Interactive Mental Math Speed Drill</strong> (<a href="#aptitude/mental-math" style="color:var(--color-apt-accent);font-weight:700;">Open Drill &rarr;</a>) focusing on accuracy first, then speed!',
      'Musicians play scales 5 minutes daily before concerts.',
      'Practice Habit', '\\text{5 min/day} \\times \\text{30 days} = \\text{Automatic Exam Fluency}',
      'Warmup: 25 × 16 = ?', ['16 ÷ 4 = 4 → 400.'], '400',
      'Mid: 65² = ?', ['6 × 7 = 42, attach 25 → 4225.'], '4225',
      'Pro: 94 × 98 = ?', ['Deficits −6, −2. Left 94−2=92, right 6×2=12 → 9212.'], '9212',
      'Chasing speed while making careless errors.', 'Aim for 90%+ accuracy first, then gradually beat your personal best!', ['Try the interactive drill right now!'],
      '<div class="apt-callout-tip" style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;"><span><strong>Ready to test your speed?</strong> Practice live timed addition, multiplication, squares, cubes, and %↔fraction questions!</span><a href="#aptitude/mental-math" class="btn btn-sm apt-btn-primary">Launch Mental Math Drill &rarr;</a></div>')
  ];
})();
