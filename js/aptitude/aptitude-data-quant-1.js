/**
 * MLForge Aptitude — Module 1: Quantitative Aptitude (Part A: Lessons 1–8)
 * Written in very simple English for absolute beginners through advanced placement level.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

(function () {
  const L = MLForge.aptitude.meta.makeLesson;

  MLForge.aptitude.data.quantPart1 = [
    // 1.1 NUMBER SYSTEM
    L({
      id: 'quant-number-system',
      moduleNumber: 1,
      lessonNumber: 1,
      title: 'Number System',
      readTime: '28 min',
      diagramId: 'number-tree',
      subtopics: [
        'Introduction to Number Systems',
        'Natural, Whole, Integer, Rational and Irrational Numbers',
        'Prime and Composite Numbers',
        'Even and Odd Numbers',
        'Factors and Multiples',
        'Divisibility Rules',
        'Prime Factorization',
        'HCF and LCM',
        'Remainder Theorem Basics',
        'Unit Digit Problems',
        'Cyclicity of Numbers',
        'Number Series Basics'
      ],
      summary: 'Learn every type of number, divisibility rules, HCF/LCM, remainders, unit digits, and cyclicity from scratch.',
      introduction: '<p>A <strong>number system</strong> is simply the way we name, group, and work with numbers. Just like books in a library are sorted by topic, numbers are sorted into families such as counting numbers, whole numbers, negative numbers, and fractions.</p><p>In aptitude exams, almost every calculation—percentages, ratios, speed, or puzzles—depends on knowing how numbers behave when you add, divide, or multiply them.</p>',
      whyLearnIt: '<ul><li>It is the base chapter for <strong>all</strong> Quantitative Aptitude topics.</li><li>Exams frequently ask 2–4 direct questions on divisibility, HCF/LCM, remainders, and last (unit) digits.</li><li>Knowing divisibility rules lets you check answer options in 5 seconds instead of doing long division.</li></ul>',
      basicConcepts: [
        { subtopic: 'Introduction to Number Systems', explanation: 'In daily life we use the <strong>decimal (base-10) system</strong> with ten digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, and 9. Each digit has a <strong>face value</strong> (the digit itself) and a <strong>place value</strong> (its position, like ones, tens, hundreds).', analogy: 'In ₹352, the digit 5 has face value 5, but its place value is 50 because it sits in the tens spot.' },
        { subtopic: 'Natural, Whole, Integer, Rational and Irrational Numbers', explanation: '<strong>Natural numbers</strong> start at 1 (1, 2, 3…). <strong>Whole numbers</strong> include 0 (0, 1, 2…). <strong>Integers</strong> add negative numbers (…, −2, −1, 0, 1, 2…). <strong>Rational numbers</strong> can be written as a fraction p/q where q ≠ 0 (like 3/4 or 0.5). <strong>Irrational numbers</strong> never end and never repeat as decimals (like √2 or π).', analogy: 'Think of Russian nesting dolls: Natural sits inside Whole, which sits inside Integers, which sits inside Rational numbers.' },
        { subtopic: 'Prime and Composite Numbers', explanation: 'A <strong>prime number</strong> has <em>exactly two</em> factors: 1 and itself (2, 3, 5, 7, 11…). A <strong>composite number</strong> has <em>more than two</em> factors (4, 6, 8, 9…). The number <strong>1 is neither prime nor composite</strong>. The number <strong>2 is the only even prime</strong>.', analogy: 'You can only arrange 7 chairs in one single row (1×7). You can arrange 6 chairs as 1×6 or 2×3.' },
        { subtopic: 'Even and Odd Numbers', explanation: '<strong>Even numbers</strong> divide cleanly by 2 (end in 0, 2, 4, 6, 8). <strong>Odd numbers</strong> leave remainder 1 when divided by 2 (end in 1, 3, 5, 7, 9). Zero is an even number. Remember: Odd + Odd = Even, Even + Odd = Odd, Odd × Odd = Odd.', analogy: 'Even numbers always pair up neatly like shoes; odd numbers always leave one shoe alone.' },
        { subtopic: 'Factors and Multiples', explanation: '<strong>Factors</strong> are numbers that divide a given number completely (factors of 12 are 1, 2, 3, 4, 6, 12). <strong>Multiples</strong> are the times-table results of that number (multiples of 12 are 12, 24, 36…).', analogy: 'Factors are smaller pieces you cut a cake into; multiples are stacking more whole cakes.' },
        { subtopic: 'Divisibility Rules', explanation: '<strong>2:</strong> last digit even. <strong>3:</strong> sum of digits divisible by 3. <strong>4:</strong> last 2 digits divisible by 4. <strong>5:</strong> ends in 0 or 5. <strong>6:</strong> divisible by both 2 and 3. <strong>8:</strong> last 3 digits divisible by 8. <strong>9:</strong> sum of digits divisible by 9. <strong>10:</strong> ends in 0. <strong>11:</strong> (sum of odd-place digits − sum of even-place digits) is 0 or a multiple of 11.', analogy: 'Instead of eating the whole dish to check salt, taste one spoonful—the rule checks just the key digits.' },
        { subtopic: 'Prime Factorization', explanation: 'Breaking any number down into a multiplication of only prime numbers. Example: 36 = 2 × 2 × 3 × 3 = 2² × 3². This unlocks total factors, HCF, and LCM.', analogy: 'Prime numbers are the Lego bricks that build every other number.' },
        { subtopic: 'HCF and LCM', explanation: '<strong>HCF (Highest Common Factor / GCD)</strong> is the largest number that divides both given numbers. <strong>LCM (Lowest Common Multiple)</strong> is the smallest positive number that both given numbers divide into.', analogy: 'HCF is the biggest square tile that fits two rooms evenly; LCM is when two bells ringing at different gaps ring together again.' },
        { subtopic: 'Remainder Theorem Basics', explanation: 'When you divide Dividend by Divisor: <strong>Dividend = (Divisor × Quotient) + Remainder</strong>. Remainders can be found piece by piece: Remainder of (A + B)/d equals Remainder of (Rem(A) + Rem(B))/d, and the same works for multiplication.', analogy: 'Sharing 17 candies among 5 friends gives 3 each (quotient) and 2 left over (remainder).' },
        { subtopic: 'Unit Digit Problems', explanation: 'The <strong>unit digit</strong> is the very last (rightmost) digit of a number. To find the unit digit of a product like 47 × 38, you only multiply the last digits: 7 × 8 = 56, so the unit digit is 6.', analogy: 'You only need the last letter of each word to know what the last letter is—ignore the front digits!' },
        { subtopic: 'Cyclicity of Numbers', explanation: 'When you raise a last digit to higher powers, its unit digit repeats in a loop (cycle). <strong>0, 1, 5, 6</strong> always repeat the same digit (cycle = 1). <strong>4, 9</strong> repeat every 2 powers. <strong>2, 3, 7, 8</strong> repeat every 4 powers (e.g., 2¹=2, 2²=4, 2³=8, 2⁴=16→6, 2⁵=32→2).', analogy: 'A traffic light loops Green→Yellow→Red→Green. Divide the power by 4 to find where in the loop it lands.' },
        { subtopic: 'Number Series Basics', explanation: 'Simple sequences grow by adding a fixed step (2, 5, 8, 11…), multiplying (3, 6, 12, 24…), or following squares (1, 4, 9, 16…) and cubes (1, 8, 27, 64…). Always check differences between neighboring numbers first.', analogy: 'Look at the footprints (gaps) between numbers to see how big the jumps are.' }
      ],
      formulas: [
        { name: 'Division Rule', latex: '\\text{Dividend} = (\\text{Divisor} \\times \\text{Quotient}) + \\text{Remainder}', variables: [{ sym: 'Dividend', desc: 'Number being divided' }, { sym: 'Divisor', desc: 'Number you divide by' }, { sym: 'Quotient', desc: 'Whole number answer' }, { sym: 'Remainder', desc: 'Leftover (0 ≤ R < Divisor)' }], whyItWorks: 'Grouping Dividend into equal packs of size Divisor leaves Quotient full packs plus Remainder loose items.' },
        { name: 'HCF & LCM Product Rule (for 2 numbers)', latex: '\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b', variables: [{ sym: 'a, b', desc: 'Two positive integers' }], whyItWorks: 'HCF takes the smaller power of each shared prime, and LCM takes the larger power. Together they include every prime factor once per number.' },
        { name: 'Total Number of Factors', latex: 'N = p^a q^b r^c \\implies \\text{Factors} = (a+1)(b+1)(c+1)', variables: [{ sym: 'p, q, r', desc: 'Distinct prime bases' }, { sym: 'a, b, c', desc: 'Their powers' }], whyItWorks: 'For each prime p, you can choose it 0, 1, 2, …, or a times—that is (a + 1) choices.' },
        { name: 'Sum of First n Natural Numbers', latex: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}', variables: [{ sym: 'n', desc: 'Last natural number' }], whyItWorks: 'Pairing the first and last number gives (n + 1), and there are n/2 such pairs.' }
      ],
      stepByStep: [
        { title: 'How to Find the Unit Digit of a Large Power (e.g., 7^53)', steps: ['Keep only the last digit of the base (here, 7).', 'Note the cyclicity of 7 is 4 (7¹=7, 7²=9, 7³=3, 7⁴=1).', 'Divide the power 53 by 4: 53 = 4×13 + 1, so remainder = 1.', 'If remainder is 0, use power 4. Here remainder is 1, so unit digit = unit digit of 7¹ = 7.'] },
        { title: 'How to Find HCF and LCM by Prime Factorization', steps: ['Break each number into prime factors with powers.', 'For HCF: pick ONLY common primes, with their LOWEST power.', 'For LCM: pick ALL primes present, with their HIGHEST power.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Is 4,725 divisible by 9? Also check if it is divisible by 5.', solutionSteps: ['Sum of digits = 4 + 7 + 2 + 5 = 18.', '18 ÷ 9 = 2 (no remainder), so 4,725 IS divisible by 9.', 'The last digit is 5, so 4,725 IS divisible by 5.'], answer: 'Yes, divisible by both 9 and 5', note: 'In fact, since it is divisible by both 9 and 5, it is also divisible by 45.' },
          { question: 'Find the HCF and LCM of 12 and 18.', solutionSteps: ['12 = 2² × 3¹', '18 = 2¹ × 3²', 'HCF = common primes with lowest powers = 2¹ × 3¹ = 6.', 'LCM = all primes with highest powers = 2² × 3² = 4 × 9 = 36.', 'Check: HCF × LCM = 6 × 36 = 216, and 12 × 18 = 216. Matches!'], answer: 'HCF = 6, LCM = 36' }
        ],
        intermediate: [
          { question: 'Find the total number of positive factors of 72.', solutionSteps: ['Prime factorize 72: 72 = 8 × 9 = 2³ × 3².', 'Powers are a = 3 and b = 2.', 'Total factors = (3 + 1) × (2 + 1) = 4 × 3 = 12.'], answer: '12 factors', note: 'They are 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72.' },
          { question: 'Two bells ring every 15 minutes and 20 minutes. If they ring together at 9:00 AM, when will they ring together next?', solutionSteps: ['Find LCM of 15 and 20.', '15 = 3 × 5, 20 = 2² × 5.', 'LCM = 2² × 3 × 5 = 60 minutes = 1 hour.', '9:00 AM + 1 hour = 10:00 AM.'], answer: '10:00 AM' }
        ],
        advanced: [
          { question: 'What is the unit digit of 3^64 + 7^35?', solutionSteps: ['For 3^64: cyclicity of 3 is 4. 64 ÷ 4 gives remainder 0 → use power 4. 3⁴ = 81 → unit digit is 1.', 'For 7^35: cyclicity of 7 is 4. 35 ÷ 4 gives remainder 3 → use power 3. 7³ = 343 → unit digit is 3.', 'Add unit digits: 1 + 3 = 4.'], answer: '4' },
          { question: 'Find the remainder when (17 × 29 × 43) is divided by 7.', solutionSteps: ['Find each remainder mod 7: 17 = 14 + 3 (rem 3); 29 = 28 + 1 (rem 1); 43 = 42 + 1 (rem 1).', 'Multiply the remainders: 3 × 1 × 1 = 3.', 'Since 3 < 7, the final remainder is 3.'], answer: '3' }
        ]
      },
      shortcuts: [
        { title: 'Zero-Ending Powers & Unit Digit of 4 or 9', normalMethod: 'Multiply 4×4×4… or use cycle 4.', shortcutMethod: 'For 4: odd power → 4, even power → 6. For 9: odd power → 9, even power → 1.', whenToUse: 'Whenever a base ends in 4 or 9.', example: '19^77 ends in 9 (odd power); 24^80 ends in 6 (even power).' },
        { title: 'Divisibility by 11 Quick Check', normalMethod: 'Do full long division by 11.', shortcutMethod: 'Sum digits in odd positions minus even positions. If 0 or ±11, ±22…, it is divisible by 11.', whenToUse: 'Checking large 4–6 digit numbers or finding a missing digit.', example: '528 → (5 + 8) − 2 = 11 → divisible by 11.' }
      ],
      commonMistakes: [
        { mistake: 'Treating 1 as a prime number.', whyWrong: 'A prime needs exactly two different factors; 1 has only one factor (itself).', fix: 'Always start the prime list at 2: 2, 3, 5, 7, 11, 13…' },
        { mistake: 'Using unit digit power 0 when exponent ÷ 4 gives remainder 0.', whyWrong: '2⁰ = 1, which is wrong! For example, 2⁴ = 16 ends in 6, not 1.', fix: 'When remainder is 0, always replace it with 4.' },
        { mistake: 'Applying HCF × LCM = a × b × c for three numbers.', whyWrong: 'That product rule ONLY holds for two numbers.', fix: 'Use prime factorization separately for three or more numbers.' }
      ],
      practiceQuestionIds: ['q-ns-b1', 'q-ns-b2', 'q-ns-i1', 'q-ns-i2', 'q-ns-a1', 'q-ns-a2'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'If the 5-digit number 45x24 is divisible by 9, what is the single digit x?', options: ['3', '5', '7', '9'], correctAnswer: 0, explanation: 'Sum of digits = 4 + 5 + x + 2 + 4 = 15 + x. The next multiple of 9 after 15 is 18. So 15 + x = 18 → x = 3.' }
      ],
      quickRevision: [
        '2 is the smallest and only even prime. 1 is neither prime nor composite.',
        'There are 25 primes between 1 and 100 (15 between 1 and 50).',
        'Divisibility by 3 & 9 uses digit sum; by 4 uses last 2 digits; by 8 uses last 3 digits.',
        'For 2 numbers: HCF × LCM = Product of the two numbers.',
        'Unit digit cycles: 0,1,5,6 → 1 | 4,9 → 2 | 2,3,7,8 → 4.'
      ]
    }),

    // 1.2 SIMPLIFICATION & APPROXIMATION
    L({
      id: 'quant-simplification',
      moduleNumber: 1,
      lessonNumber: 2,
      title: 'Simplification and Approximation',
      readTime: '22 min',
      subtopics: ['BODMAS Rule', 'Fractions', 'Decimals', 'Square and Cube Roots', 'Surds and Indices', 'Powers and Exponents', 'Approximation Techniques', 'Simplification Tricks'],
      summary: 'Master order of operations (BODMAS), fractions, decimals, roots, powers/surds, and fast rounding.',
      introduction: '<p><strong>Simplification</strong> means reducing a long math expression to one clean exact number. <strong>Approximation</strong> means rounding messy numbers to nearby friendly numbers so you can pick the closest answer option quickly.</p>',
      whyLearnIt: '<ul><li>Saves precious time in every online aptitude test.</li><li>Prevents silly sign and order-of-operation mistakes that cost marks.</li><li>Powers and roots appear inside Algebra, SI/CI, and Mensuration too.</li></ul>',
      basicConcepts: [
        { subtopic: 'BODMAS Rule', explanation: 'Always solve in this exact order: <strong>B</strong>rackets → <strong>O</strong>rders (powers/roots) → <strong>D</strong>ivision & <strong>M</strong>ultiplication (left to right) → <strong>A</strong>ddition & <strong>S</strong>ubtraction (left to right).', analogy: 'Like getting dressed: put on socks (brackets) before shoes (multiplication).' },
        { subtopic: 'Fractions', explanation: 'A fraction a/b means a parts out of b equal parts. To add/subtract, make the bottom number (denominator) the same using LCM. To divide by a fraction, flip it and multiply: (a/b) ÷ (c/d) = (a/b) × (d/c).', analogy: '1/2 of a pizza plus 1/4 of a pizza = 2/4 + 1/4 = 3/4.' },
        { subtopic: 'Decimals', explanation: 'Align decimal points vertically when adding or subtracting. When multiplying, ignore dots first, multiply, then put back the total count of decimal places.', analogy: '0.2 × 0.3: compute 2 × 3 = 6, count 2 decimal places total → 0.06.' },
        { subtopic: 'Square and Cube Roots', explanation: 'A square root √x asks "what number times itself equals x?" (√49 = 7). A cube root ∛x asks "what number multiplied 3 times equals x?" (∛27 = 3).', analogy: 'Square = area of a square tile; square root = length of one side.' },
        { subtopic: 'Surds and Indices', explanation: '<strong>Indices</strong> are powers (like 2⁵). <strong>Surds</strong> are roots that do not simplify to a clean whole number (like √3, √5). To simplify √12: √(4×3) = 2√3.', analogy: 'Treat √3 like an apple: 2√3 + 5√3 = 7√3 (just add the counts).' },
        { subtopic: 'Powers and Exponents', explanation: 'When bases match: add powers when multiplying, subtract when dividing, and multiply powers when raising a power to a power. Any non-zero number to power 0 is 1.', analogy: '2² × 2³ means (2×2) × (2×2×2) = five 2s = 2⁵.' },
        { subtopic: 'Approximation Techniques', explanation: 'When a question says "approximate value," round 19.92 → 20, 49.8% → 50%, 3.04 → 3. Round carefully in opposite directions when multiplying (one slightly up, one slightly down) to reduce error.', analogy: 'Estimating a grocery bill: ₹49 + ₹98 + ₹151 ≈ ₹50 + ₹100 + ₹150 = ₹300.' }
      ],
      formulas: [
        { name: 'Exponent Laws', latex: 'a^m \\cdot a^n = a^{m+n},\\quad \\frac{a^m}{a^n} = a^{m-n},\\quad (a^m)^n = a^{mn},\\quad a^0 = 1', variables: [{ sym: 'a', desc: 'Non-zero base' }, { sym: 'm, n', desc: 'Exponents' }], whyItWorks: 'Counting repeated multiplications naturally adds or subtracts how many copies of a are multiplied.' },
        { name: 'Negative & Fractional Powers', latex: 'a^{-n} = \\frac{1}{a^n},\\qquad a^{m/n} = \\sqrt[n]{a^m}', variables: [{ sym: 'a', desc: 'Positive base' }, { sym: 'n', desc: 'Root index' }], whyItWorks: 'Dividing a^0 by a^n gives 1/a^n = a^(0−n).' },
        { name: 'Fraction Addition', latex: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}', variables: [{ sym: 'b, d', desc: 'Non-zero denominators' }], whyItWorks: 'Cross-multiplying turns both fractions into equivalent parts of size bd.' }
      ],
      stepByStep: [
        { title: 'Solving Any BODMAS Expression Cleanly', steps: ['Underline the innermost bracket and solve it first.', 'Evaluate all powers, roots, and "of" (meaning multiply) next.', 'Work Division and Multiplication strictly left to right.', 'Finish with Addition and Subtraction strictly left to right.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Simplify: 24 ÷ 6 × 2 + 5 − 3', solutionSteps: ['Division & Multiplication left-to-right: 24 ÷ 6 = 4.', 'Then 4 × 2 = 8.', 'Addition & Subtraction: 8 + 5 − 3 = 10.'], answer: '10', note: 'Never do 6 × 2 first just because M comes before D in the spelling!' },
          { question: 'Compute: 3/4 + 2/5', solutionSteps: ['LCM of 4 and 5 is 20.', '3/4 = 15/20 and 2/5 = 8/20.', 'Add numerators: (15 + 8)/20 = 23/20 = 1.15.'], answer: '23/20 (or 1.15)' }
        ],
        intermediate: [
          { question: 'Find the approximate value of: 49.9% of 399.8 + √143.9 × 5.02', solutionSteps: ['Round each value: 50% of 400 + √144 × 5.', '50% of 400 = 200.', '√144 × 5 = 12 × 5 = 60.', 'Total = 200 + 60 = 260.'], answer: '≈ 260' },
          { question: 'Simplify: (2³ × 2⁵) ÷ 2⁶ + √50 ÷ √2', solutionSteps: ['(2³ × 2⁵) ÷ 2⁶ = 2^(3+5−6) = 2² = 4.', '√50 ÷ √2 = √(50/2) = √25 = 5.', '4 + 5 = 9.'], answer: '9' }
        ],
        advanced: [
          { question: 'If 3^(x+2) = 243, find the value of x.', solutionSteps: ['Write 243 as a power of 3: 3¹=3, 3²=9, 3³=27, 3⁴=81, 3⁵=243.', 'So 3^(x+2) = 3⁵.', 'Bases match, so powers match: x + 2 = 5 → x = 3.'], answer: 'x = 3' },
          { question: 'Find the exact value of (√72 − √18) ÷ √2.', solutionSteps: ['√72 = √(36×2) = 6√2.', '√18 = √(9×2) = 3√2.', 'Subtract: 6√2 − 3√2 = 3√2.', 'Divide by √2: 3√2 ÷ √2 = 3.'], answer: '3' }
        ]
      },
      shortcuts: [
        { title: 'Square Root Estimation for 4-Digit Perfect Squares', normalMethod: 'Long prime factorization.', shortcutMethod: 'Split off the last 2 digits. Match the last digit (e.g., 6 → ends in 4 or 6). Find the largest square ≤ front digits. Check with n×(n+1).', whenToUse: 'Finding exact roots like √2304.', example: '23|04 → front 23 is between 4²=16 and 5²=25 (pick 4). Ends in 4 → 42 or 48. Since 4×5=20 < 23, pick larger: 48.' }
      ],
      commonMistakes: [
        { mistake: 'Thinking (a + b)² = a² + b².', whyWrong: 'It misses the middle term 2ab!', fix: 'Always remember (3+4)² = 49, NOT 9 + 16 = 25.' },
        { mistake: 'Always doing Multiplication before Division.', whyWrong: 'Division and Multiplication share equal priority and go LEFT to RIGHT.', fix: 'For 12 ÷ 3 × 2, compute (12 ÷ 3) × 2 = 8, NOT 12 ÷ 6 = 2.' }
      ],
      practiceQuestionIds: ['q-simp-b1', 'q-simp-b2', 'q-simp-i1', 'q-simp-i2', 'q-simp-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative aptitude-style question', difficulty: 'Beginner', question: 'Find the value of (16)^(3/4).', options: ['4', '8', '12', '6'], correctAnswer: 1, explanation: '16 = 2⁴. So (2⁴)^(3/4) = 2^(4 × 3/4) = 2³ = 8.' }
      ],
      quickRevision: [
        'BODMAS: D & M go left to right; A & S go left to right.',
        'Keep the word "of" as multiplication done BEFORE regular ÷ and ×.',
        'a⁰ = 1 (for a ≠ 0), a⁻ⁿ = 1/aⁿ.',
        '√(a×b) = √a × √b, but √(a+b) ≠ √a + √b.',
        'Memorize squares 1–25 and cubes 1–15 for instant simplification.'
      ]
    }),

    // 1.3 PERCENTAGE
    L({
      id: 'quant-percentage',
      moduleNumber: 1,
      lessonNumber: 3,
      title: 'Percentage',
      readTime: '24 min',
      subtopics: ['Percentage Basics', 'Percentage to Fraction and Decimal', 'Percentage Increase and Decrease', 'Successive Percentage Changes', 'Percentage Comparison', 'Population Growth and Decrease', 'Percentage-Based Word Problems'],
      summary: 'Turn "per 100" ideas into fast fraction math for increases, decreases, successive changes, and word problems.',
      introduction: '<p><strong>Percent</strong> literally means <strong>"out of 100"</strong> (<em>per cent</em>). So 25% means 25 out of 100, or 25/100 = 1/4. Because every fraction is put on the same 100-point scale, percentages make comparing prices, scores, and growth effortless.</p>',
      whyLearnIt: '<ul><li>Percentages power Profit & Loss, SI/CI, Data Interpretation, and Mixtures.</li><li>Almost every placement exam has 2–4 direct percentage questions.</li><li>Using fraction equivalents cuts solving time by more than half.</li></ul>',
      basicConcepts: [
        { subtopic: 'Percentage Basics', explanation: 'To find x% of a number N, multiply N by x/100. For example, 10% of 350 is 350 ÷ 10 = 35, and 1% is 3.5.', analogy: 'If a class has 100 students and 40 like cricket, 40% like cricket.' },
        { subtopic: 'Percentage to Fraction and Decimal', explanation: 'Divide by 100 to move from % to fraction or decimal (50% = 1/2 = 0.5). Multiply by 100 to go the other way (3/4 = 75%). Key pairs: 1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/8=12.5%.', analogy: '1/4 of a dollar is 25 cents = 25%.' },
        { subtopic: 'Percentage Increase and Decrease', explanation: 'Always divide the <strong>change</strong> by the <strong>ORIGINAL (old) value</strong>, never the new value! New value after +r% is Old × (1 + r/100).', analogy: 'A ₹200 shirt rising to ₹250 changed by ₹50 on an original ₹200 → 50/200 × 100 = 25% increase.' },
        { subtopic: 'Successive Percentage Changes', explanation: 'When two changes happen one after another (+a% then +b%), the second change acts on the <em>new</em> number—so you CANNOT just add a + b! Net change = a + b + (ab/100).', analogy: 'A 10% rise on ₹100 makes ₹110. A 10% drop on ₹110 drops ₹11, landing at ₹99 (not ₹100!).' },
        { subtopic: 'Percentage Comparison', explanation: '"A is what % more than B?" uses <strong>B</strong> in the denominator: [(A − B)/B] × 100. "B is what % less than A?" uses <strong>A</strong> in the denominator!', analogy: 'Whichever name comes right after the word "than" or "of" goes at the bottom of the fraction.' },
        { subtopic: 'Population Growth and Decrease', explanation: 'Population grows like compound interest: after n years at r% per year, New Pop = P × (1 + r/100)ⁿ (use minus sign if decreasing).', analogy: 'Next year’s babies are born to this year’s bigger town, so growth multiplies.' }
      ],
      formulas: [
        { name: 'Percentage Change', latex: '\\%\\text{ Change} = \\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100', variables: [{ sym: 'Old', desc: 'Original starting value' }, { sym: 'New', desc: 'Final value after change' }], whyItWorks: 'Measures the change as a share of where you started, scaled to 100.' },
        { name: 'Successive Percentage Change', latex: '\\text{Net }\\% = a + b + \\frac{ab}{100}', variables: [{ sym: 'a, b', desc: 'Percentage changes (+ for increase, − for decrease)' }], whyItWorks: 'Expanding (1 + a/100)(1 + b/100) gives 1 + (a + b + ab/100)/100.' },
        { name: 'Population After n Years', latex: 'P_n = P \\left(1 \\pm \\frac{r}{100}\\right)^n', variables: [{ sym: 'P', desc: 'Current population' }, { sym: 'r', desc: 'Annual rate %' }, { sym: 'n', desc: 'Number of years' }], whyItWorks: 'Each year multiplies the previous year’s population by (1 ± r/100).' }
      ],
      stepByStep: [
        { title: 'Mental Way to Find Any Percentage (e.g., 35% of 240)', steps: ['Find 10% by shifting the decimal left 1 place: 10% of 240 = 24.', 'Multiply by 3 to get 30%: 24 × 3 = 72.', 'Find 5% by halving 10%: 24 ÷ 2 = 12.', 'Add them: 72 + 12 = 84.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'What is 15% of 400?', solutionSteps: ['10% of 400 = 40.', '5% of 400 = 40 ÷ 2 = 20.', '15% = 40 + 20 = 60.'], answer: '60' },
          { question: 'A student scored 42 marks out of 60. What is the percentage?', solutionSteps: ['Fraction = 42 / 60 = 7 / 10.', 'Multiply by 100: (7/10) × 100 = 70%.'], answer: '70%' }
        ],
        intermediate: [
          { question: 'A salary is increased by 20% and then decreased by 20%. What is the net percentage change?', solutionSteps: ['Let a = +20, b = −20.', 'Net % = 20 + (−20) + (20 × −20)/100 = 0 − 400/100 = −4%.', 'Check with ₹100: +20% → ₹120; −20% of 120 (= ₹24) → ₹96 (down 4%).'], answer: '4% decrease' },
          { question: 'If A is 25% more than B, by what percentage is B less than A?', solutionSteps: ['Assume B = 100. Then A = 125.', 'Difference = 125 − 100 = 25.', 'Compare against A (word after "than"): (25 / 125) × 100 = 20%.'], answer: '20% less' }
        ],
        advanced: [
          { question: 'The population of a town is 10,000. It grows by 10% in year 1 and 20% in year 2. Find the final population.', solutionSteps: ['After Year 1: 10,000 × 1.10 = 11,000.', 'After Year 2: 11,000 × 1.20 = 13,200.'], answer: '13,200' },
          { question: 'In an exam, a student needs 40% to pass. He gets 180 marks and fails by 20 marks. Find the maximum marks.', solutionSteps: ['Passing marks = 180 + 20 = 200.', 'So 40% of Total = 200.', 'Total = (200 × 100) / 40 = 500.'], answer: '500 marks' }
        ]
      },
      shortcuts: [
        { title: 'Flip Trick: x% of y = y% of x', normalMethod: 'Calculate 16% of 25 directly (0.16 × 25).', shortcutMethod: 'Swap them! 25% of 16 = 1/4 of 16 = 4.', whenToUse: 'Whenever the second number is a friendly percentage like 25, 50, 20, or 10.', example: '12% of 50 = 50% of 12 = 6.' },
        { title: 'Offset Rule for "If A is r% more, B is ?% less"', normalMethod: 'Assume B = 100 and compute.', shortcutMethod: 'If +1/n more, then −1/(n+1) less!', whenToUse: 'Quick comparison questions.', example: '+25% = +1/4 → −1/5 = 20% less.' }
      ],
      commonMistakes: [
        { mistake: 'Saying +10% followed by −10% gives 0% change.', whyWrong: 'The decrease applies to the bigger number (110), not 100.', fix: 'Use net % = −(r²/100) = −1% always for equal +r% and −r%.' },
        { mistake: 'Using the wrong base value after "more than / less than".', whyWrong: '25 is 25% of 100, but only 20% of 125.', fix: 'Always divide by the value mentioned right after "than" or "of".' }
      ],
      practiceQuestionIds: ['q-pct-b1', 'q-pct-b2', 'q-pct-i1', 'q-pct-i2', 'q-pct-a1', 'q-pct-a2'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'Price of sugar rises by 25%. By what percentage should a family cut usage so their spending stays the same?', options: ['25%', '20%', '15%', '16.67%'], correctAnswer: 1, explanation: 'Let old price = ₹100 for 100 kg (spend ₹10,000). New price = ₹125. Qty affordable = 10000/125 = 80 kg. Cut = 20 kg out of 100 = 20%.' }
      ],
      quickRevision: [
        'Percent means per 100. Move decimal 2 places to convert between % and decimal.',
        'Key fractions: 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/8=12.5%, 1/12=8.33%.',
        'Successive changes: a + b + (ab/100). Equal +r% and −r% ALWAYS gives −r²/100% loss.',
        'x% of y = y% of x.',
        'Base of percentage change is always the ORIGINAL value.'
      ]
    }),

    // 1.4 RATIO & PROPORTION
    L({
      id: 'quant-ratio-proportion',
      moduleNumber: 1,
      lessonNumber: 4,
      title: 'Ratio and Proportion',
      readTime: '22 min',
      subtopics: ['Ratio Basics', 'Properties of Ratios', 'Proportion', 'Direct Proportion', 'Inverse Proportion', 'Compound Ratio', 'Partnership', 'Dividing Amounts in a Given Ratio'],
      summary: 'Compare quantities cleanly using ratios, solve direct/inverse proportions, and split partnership profits.',
      introduction: '<p>A <strong>ratio</strong> compares two quantities of the <strong>same kind and unit</strong> by division. Written as <code>a : b</code> (or a/b), it tells you how many times bigger or smaller one amount is than another.</p>',
      whyLearnIt: '<ul><li>Ratio questions are fast, scoring, and heavily asked in campus tests.</li><li>Partnership, Ages, Mixtures, and Time & Work all rely on ratio thinking.</li></ul>',
      basicConcepts: [
        { subtopic: 'Ratio Basics', explanation: 'If Ravi has 10 pens and Sita has 15 pens, the ratio is 10 : 15. Divide both by HCF (5) to get the simplest form <strong>2 : 3</strong>. Always convert units first (e.g., compare meters to meters, not meters to cm).', analogy: 'A recipe saying "2 cups rice : 3 cups water" scales cleanly whether cooking for 2 people or 20.' },
        { subtopic: 'Properties of Ratios', explanation: 'Multiplying or dividing both parts of a ratio by the same non-zero number keeps the ratio unchanged. Order matters: 2 : 3 is NOT the same as 3 : 2.', analogy: '1:2 diluted juice tastes identical to 2:4 diluted juice.' },
        { subtopic: 'Proportion', explanation: 'When two ratios are equal, they form a <strong>proportion</strong>: <code>a : b = c : d</code> (written a:b :: c:d). Product of extremes = Product of means: <strong>a × d = b × c</strong>.', analogy: 'If 2 notebooks cost ₹40, then 5 notebooks cost ₹100 (2:40 = 5:100).' },
        { subtopic: 'Direct Proportion', explanation: 'If one value increases and the other increases at the same rate (like more apples → higher cost), it is direct proportion: x₁/y₁ = x₂/y₂.', analogy: 'Twice the hours worked → twice the wages earned.' },
        { subtopic: 'Inverse Proportion', explanation: 'If one value increases and the other decreases (like more workers → fewer days to finish a wall), it is inverse proportion: x₁ × y₁ = x₂ × y₂.', analogy: 'Twice the driving speed → half the travel time.' },
        { subtopic: 'Compound Ratio', explanation: 'The compound ratio of (a:b) and (c:d) is <strong>(a×c) : (b×d)</strong>.', analogy: 'Multiply all left sides together and all right sides together.' },
        { subtopic: 'Partnership', explanation: 'Profit is shared in the ratio of <strong>(Investment × Time)</strong> for each partner. If everyone invests for the same time, profit simply follows the investment ratio.', analogy: 'Someone who puts ₹10,000 for 6 months equals someone who puts ₹5,000 for 12 months.' },
        { subtopic: 'Dividing Amounts in a Given Ratio', explanation: 'To divide total T into ratio a : b, first add parts (a + b). Share of first = T × a/(a+b).', analogy: 'Splitting ₹100 in 2:3 means making 5 equal ₹20 packets and handing out 2 and 3 packets.' }
      ],
      formulas: [
        { name: 'Proportion Rule', latex: '\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c', variables: [{ sym: 'a, d', desc: 'Outer terms (extremes)' }, { sym: 'b, c', desc: 'Inner terms (means)' }], whyItWorks: 'Cross-multiplying both sides by bd clears both fractions.' },
        { name: 'Mean Proportional', latex: 'x = \\sqrt{a \\cdot b}', variables: [{ sym: 'a, b', desc: 'Two positive numbers' }], whyItWorks: 'From a : x = x : b, cross-multiplying gives x² = ab.' },
        { name: 'Partnership Profit Ratio', latex: 'P_1 : P_2 = (I_1 \\times T_1) : (I_2 \\times T_2)', variables: [{ sym: 'I', desc: 'Capital invested' }, { sym: 'T', desc: 'Duration invested' }], whyItWorks: 'Each rupee earns value every month it stays in the business.' }
      ],
      stepByStep: [
        { title: 'How to Combine A:B and B:C into A:B:C', steps: ['Write A:B on row 1 and B:C on row 2.', 'Make the middle value B identical in both rows by multiplying each row by a suitable number.', 'Read off A : B : C cleanly!'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Divide ₹500 between A and B in the ratio 2 : 3.', solutionSteps: ['Total parts = 2 + 3 = 5.', 'Value of 1 part = 500 ÷ 5 = ₹100.', 'A gets 2 × 100 = ₹200. B gets 3 × 100 = ₹300.'], answer: 'A = ₹200, B = ₹300' },
          { question: 'Find x if 4 : 6 :: 10 : x.', solutionSteps: ['Product of extremes = Product of means → 4 × x = 6 × 10 = 60.', 'x = 60 ÷ 4 = 15.'], answer: 'x = 15' }
        ],
        intermediate: [
          { question: 'If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.', solutionSteps: ['Middle term B is 3 and 4. LCM of 3 and 4 is 12.', 'Multiply A:B by 4 → 8 : 12.', 'Multiply B:C by 3 → 12 : 15.', 'Combine: A : B : C = 8 : 12 : 15.'], answer: '8 : 12 : 15' },
          { question: 'If 12 workers build a wall in 10 days, how many days will 15 workers take?', solutionSteps: ['More workers → fewer days (inverse proportion).', 'Workers × Days = constant: 12 × 10 = 15 × d.', 'd = 120 ÷ 15 = 8 days.'], answer: '8 days' }
        ],
        advanced: [
          { question: 'A starts a business with ₹20,000. After 4 months, B joins with ₹30,000. At year-end profit is ₹40,000. Find B’s share.', solutionSteps: ['A invests for 12 months: 20,000 × 12 = 2,40,000.', 'B invests for (12 − 4) = 8 months: 30,000 × 8 = 2,40,000.', 'Ratio A : B = 1 : 1.', 'B’s share = ₹40,000 ÷ 2 = ₹20,000.'], answer: '₹20,000' }
        ]
      },
      shortcuts: [
        { title: 'N-Rule for Combining A:B and B:C', normalMethod: 'Find LCM of B values.', shortcutMethod: 'Write A B / B C and multiply as (A×B₁) : (B₁×B₂) : (B₂×C), then reduce by common factor.', whenToUse: 'Two linked ratios.', example: '2:3 and 4:5 → (2×4):(3×4):(3×5) = 8:12:15.' }
      ],
      commonMistakes: [
        { mistake: 'Forgetting to convert units before forming a ratio.', whyWrong: '2 m : 50 cm is NOT 2 : 50; it is 200 cm : 50 cm = 4 : 1.', fix: 'Always convert both sides to the smaller common unit.' },
        { mistake: 'Using direct proportion when the problem is inverse.', whyWrong: 'More workers do NOT take more days.', fix: 'Ask yourself: "If X goes up, does Y go up or down?"' }
      ],
      practiceQuestionIds: ['q-rat-b1', 'q-rat-b2', 'q-rat-i1', 'q-rat-i2', 'q-rat-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'Find the fourth proportional to 3, 9, and 12.', options: ['24', '36', '18', '27'], correctAnswer: 1, explanation: '3 : 9 = 12 : x → 3x = 9 × 12 = 108 → x = 36.' }
      ],
      quickRevision: [
        'Ratio compares same-unit quantities in simplest form.',
        'Proportion: a/b = c/d ⇔ ad = bc.',
        'Direct: x/y constant. Inverse: x×y constant.',
        'Partnership profit ratio = (Capital × Time).',
        'Mean proportional of a and b is √(ab).'
      ]
    }),

    // 1.5 AVERAGE
    L({
      id: 'quant-average',
      moduleNumber: 1,
      lessonNumber: 5,
      title: 'Average',
      readTime: '18 min',
      subtopics: ['Average Basics', 'Weighted Average', 'Combined Average', 'Average Age Problems', 'Average Speed', 'Missing Number Problems'],
      summary: 'Think of average as fair equal sharing, solve weighted/combined averages, and find missing numbers fast.',
      introduction: '<p>The <strong>average</strong> (arithmetic mean) is the single middle-ground value you get if you put everything into one pile and share it <strong>equally</strong>.</p>',
      whyLearnIt: '<ul><li>Average appears in almost every campus aptitude paper and Data Interpretation set.</li><li>The Total = Average × Count rule makes word problems super easy.</li></ul>',
      basicConcepts: [
        { subtopic: 'Average Basics', explanation: 'Average = (Sum of all values) ÷ (Number of values). Equally useful: <strong>Sum = Average × Count</strong>.', analogy: 'If 3 friends bring ₹10, ₹20, and ₹30, pool it (₹60) and split equally → ₹20 each.' },
        { subtopic: 'Weighted Average', explanation: 'Used when groups have different sizes. Never just average two averages unless the group sizes are equal!', analogy: '10 students averaging 90 and 1 student scoring 50 does NOT average to 70—the bigger group pulls the average close to 90.' },
        { subtopic: 'Combined Average', explanation: 'Combined Avg = (n₁A₁ + n₂A₂) ÷ (n₁ + n₂), where n is count and A is average of each group.', analogy: 'Put both classes’ total marks together and divide by total students.' },
        { subtopic: 'Average Age Problems', explanation: 'After k years, everyone’s age increases by k, so the <strong>group’s average age also increases by k</strong>!', analogy: 'You do not need to add k to every person—just shift the average itself by k.' },
        { subtopic: 'Average Speed', explanation: 'Average Speed = <strong>Total Distance ÷ Total Time</strong>. For equal distances at speeds x and y, it is <strong>2xy / (x + y)</strong>, NOT (x + y)/2!', analogy: 'You spend MORE time moving slowly, so the slow speed drags the average down.' },
        { subtopic: 'Missing Number Problems', explanation: 'When one item is added, removed, or replaced: New item = Old Avg ± (shift × total count) — or simply subtract Old Total from New Total.', analogy: 'Compare the total before and after the change.' }
      ],
      formulas: [
        { name: 'Basic Average & Sum', latex: '\\text{Avg} = \\frac{\\text{Sum}}{n} \\quad\\Longleftrightarrow\\quad \\text{Sum} = \\text{Avg} \\times n', variables: [{ sym: 'n', desc: 'Number of observations' }], whyItWorks: 'Reversing division gives total sum immediately.' },
        { name: 'Combined / Weighted Average', latex: 'A_{\\text{combined}} = \\frac{n_1 A_1 + n_2 A_2}{n_1 + n_2}', variables: [{ sym: 'n_1, n_2', desc: 'Group sizes' }, { sym: 'A_1, A_2', desc: 'Group averages' }], whyItWorks: 'Numerator is grand total; denominator is grand count.' },
        { name: 'Average Speed (Equal Distance)', latex: 'S_{\\text{avg}} = \\frac{2xy}{x + y}', variables: [{ sym: 'x, y', desc: 'Two speeds over equal distances' }], whyItWorks: 'Total distance 2d divided by total time (d/x + d/y) simplifies to 2xy/(x+y).' }
      ],
      stepByStep: [
        { title: 'Replacement Problem Formula-Free Method', steps: ['Find total before change: Old Avg × n.', 'Find total after change: New Avg × n.', 'Difference between the two totals = (New Person − Replaced Person).'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Find the average of 12, 18, 24, 30, and 36.', solutionSteps: ['Sum = 12 + 18 + 24 + 30 + 36 = 120.', 'Count = 5.', 'Average = 120 ÷ 5 = 24.'], answer: '24', note: 'In evenly spaced series, the average is always the exact middle term!' },
          { question: 'The average of 4 numbers is 15. Three of them are 10, 14, and 16. Find the fourth.', solutionSteps: ['Total of 4 numbers = 15 × 4 = 60.', 'Sum of 3 known = 10 + 14 + 16 = 40.', 'Fourth number = 60 − 40 = 20.'], answer: '20' }
        ],
        intermediate: [
          { question: 'Class A has 20 students (avg 60 marks). Class B has 30 students (avg 70 marks). Find the combined average.', solutionSteps: ['Total A = 20 × 60 = 1,200.', 'Total B = 30 × 70 = 2,100.', 'Combined Avg = (1,200 + 2,100) ÷ (20 + 30) = 3,300 ÷ 50 = 66.'], answer: '66 marks' },
          { question: 'The average weight of 8 boys increases by 2 kg when a boy weighing 40 kg is replaced by a new boy. Find the new boy’s weight.', solutionSteps: ['Total weight increase = 8 × 2 = 16 kg.', 'New boy = 40 + 16 = 56 kg.'], answer: '56 kg' }
        ],
        advanced: [
          { question: 'A car travels from A to B at 40 km/h and returns at 60 km/h. Find the average speed.', solutionSteps: ['Equal distance each way → use 2xy / (x + y).', '2 × 40 × 60 / (40 + 60) = 4800 / 100 = 48 km/h.'], answer: '48 km/h' }
        ]
      },
      shortcuts: [
        { title: 'Evenly Spaced Series (AP) Average', normalMethod: 'Add all terms and divide by count.', shortcutMethod: 'Average = (First Term + Last Term) ÷ 2.', whenToUse: 'Whenever gaps are equal (like 1 to 100 or consecutive evens/odds).', example: 'Average of 1 to 99 = (1 + 99)/2 = 50.' }
      ],
      commonMistakes: [
        { mistake: 'Averaging speeds as (40 + 60)/2 = 50 km/h.', whyWrong: 'Works only if you drive equal TIME, not equal distance.', fix: 'Use Total Distance ÷ Total Time (or 2xy/(x+y) for equal distances).' }
      ],
      practiceQuestionIds: ['q-avg-b1', 'q-avg-b2', 'q-avg-i1', 'q-avg-i2', 'q-avg-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'The average of 5 consecutive odd numbers is 27. What is the largest number?', options: ['29', '31', '33', '27'], correctAnswer: 1, explanation: 'The middle (3rd) odd number is 27. The five numbers are 23, 25, 27, 29, 31. Largest = 31.' }
      ],
      quickRevision: [
        'Total = Average × Count.',
        'If every number increases by k, average increases by k.',
        'Combined average weights each group by its size.',
        'For consecutive / evenly spaced numbers: Avg = (First + Last)/2.'
      ]
    }),

    // 1.6 PROFIT, LOSS & DISCOUNT
    L({
      id: 'quant-profit-loss',
      moduleNumber: 1,
      lessonNumber: 6,
      title: 'Profit, Loss and Discount',
      readTime: '24 min',
      diagramId: 'cp-mp-sp',
      subtopics: ['Cost Price and Selling Price', 'Profit and Loss Percentage', 'Marked Price', 'Discount', 'Successive Discounts', 'False Weight Problems', 'Profit and Loss Applications'],
      summary: 'Understand CP, SP, Marked Price, discounts, successive discounts, and dishonest seller problems clearly.',
      introduction: '<p>Every shop transaction revolves around three prices: what the shopkeeper paid (<strong>Cost Price, CP</strong>), what is printed on the price tag (<strong>Marked Price, MP</strong>), and what you actually pay (<strong>Selling Price, SP</strong>).</p>',
      whyLearnIt: '<ul><li>One of the top 3 highest-frequency quantitative topics in placement tests.</li><li>Directly useful in real-life shopping, sales, and business math.</li></ul>',
      basicConcepts: [
        { subtopic: 'Cost Price and Selling Price', explanation: 'If SP > CP, you make a <strong>Profit = SP − CP</strong>. If CP > SP, you suffer a <strong>Loss = CP − SP</strong>.', analogy: 'Buy a pen for ₹10 (CP), sell for ₹13 (SP) → ₹3 profit.' },
        { subtopic: 'Profit and Loss Percentage', explanation: 'Unless a question explicitly says otherwise, Profit % and Loss % are <strong>ALWAYS calculated on Cost Price (CP)</strong>.', analogy: 'You measure gain against the money that left your own pocket.' },
        { subtopic: 'Marked Price', explanation: 'The sticker/MRP printed on the item. Shops often mark items up above CP first, then announce a sale discount.', analogy: 'A jacket bought at ₹1,000 is tagged ₹1,500 before a "20% off" banner goes up.' },
        { subtopic: 'Discount', explanation: '<strong>Discount is ALWAYS calculated on Marked Price (MP)</strong>, never on CP! SP = MP − Discount.', analogy: 'A "20% off" sticker takes 20% off the tag price.' },
        { subtopic: 'Successive Discounts', explanation: 'Two discounts of d₁% and d₂% are NOT simply d₁ + d₂. Effective single discount = <strong>d₁ + d₂ − (d₁d₂ / 100)</strong>.', analogy: '50% off + 50% off is NOT free—it is 50% off ₹100 (₹50), then 50% off ₹50 (₹25) = 75% total discount!' },
        { subtopic: 'False Weight Problems', explanation: 'If a dishonest seller claims to sell at CP but gives less weight (say 800 g instead of 1000 g), Profit % = <strong>(Error ÷ True Weight Delivered) × 100</strong>.', analogy: 'Customer pays for 1000 g; seller only parts with 800 g—gaining 200 g on every 800 g cost!' }
      ],
      formulas: [
        { name: 'Profit % & Loss %', latex: 'P\\% = \\frac{SP - CP}{CP} \\times 100, \\qquad L\\% = \\frac{CP - SP}{CP} \\times 100', variables: [{ sym: 'CP', desc: 'Cost Price' }, { sym: 'SP', desc: 'Selling Price' }], whyItWorks: 'Measures gain or loss as a percentage of money invested (CP).' },
        { name: 'Discount & SP', latex: 'SP = MP \\times \\left(1 - \\frac{d}{100}\\right)', variables: [{ sym: 'MP', desc: 'Marked Price' }, { sym: 'd', desc: 'Discount %' }], whyItWorks: 'Paying after d% off leaves (100 − d)% of the marked price.' },
        { name: 'Single Equivalent Discount', latex: 'D_{\\text{eq}} = d_1 + d_2 - \\frac{d_1 d_2}{100}', variables: [{ sym: 'd_1, d_2', desc: 'Two successive discount %' }], whyItWorks: 'Second discount applies to the remaining (1 − d₁/100) portion.' },
        { name: 'False Weight Gain %', latex: '\\text{Gain}\\% = \\frac{\\text{Short Weight}}{\\text{Weight Given}} \\times 100', variables: [{ sym: 'Short Weight', desc: 'Claimed − Actual weight' }], whyItWorks: 'Seller only spends money on the weight actually handed over.' }
      ],
      stepByStep: [
        { title: 'How to Solve CP → MP → SP Questions', steps: ['Assume CP = 100 if no rupee amount is given.', 'Add markup % to find MP.', 'Subtract discount % of MP (not CP!) to find SP.', 'Compare SP to 100 to read off Profit % or Loss %.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'An article bought for ₹400 is sold for ₹460. Find profit percentage.', solutionSteps: ['Profit = 460 − 400 = ₹60.', 'Profit % = (60 / 400) × 100 = 15%.'], answer: '15% profit' },
          { question: 'A shirt marked ₹800 is sold at 25% discount. Find SP.', solutionSteps: ['Discount = 25% of 800 = 800 ÷ 4 = ₹200.', 'SP = 800 − 200 = ₹600.'], answer: '₹600' }
        ],
        intermediate: [
          { question: 'Find the single equivalent discount for successive discounts of 20% and 10%.', solutionSteps: ['D = 20 + 10 − (20 × 10)/100 = 30 − 2 = 28%.', 'Verify on ₹100: −20% → ₹80; −10% of 80 (₹8) → ₹72. Total off = ₹28 = 28%.'], answer: '28%' },
          { question: 'A shopkeeper marks goods 40% above CP and offers 20% discount. Find his profit %.', solutionSteps: ['Let CP = ₹100. MP = ₹140.', 'Discount = 20% of 140 = ₹28.', 'SP = 140 − 28 = ₹112.', 'Profit = 112 − 100 = 12%.'], answer: '12% profit' }
        ],
        advanced: [
          { question: 'A dishonest seller claims to sell rice at cost price but uses a 900 g weight for 1 kg. Find his gain %.', solutionSteps: ['Claimed = 1000 g, Actual given = 900 g.', 'Short weight (error) = 100 g.', 'Gain % = (100 / 900) × 100 = 11.11%.'], answer: '11.11% gain' },
          { question: 'Two items are sold at ₹1,200 each: one at 20% gain and the other at 20% loss. Find net % gain or loss.', solutionSteps: ['Whenever SP is same with equal +r% and −r%, there is ALWAYS a loss of (r²/100)%.', 'Loss % = 20² / 100 = 400 / 100 = 4% loss.'], answer: '4% loss' }
        ]
      },
      shortcuts: [
        { title: 'Same SP, +r% and −r% Trick', normalMethod: 'Find CP₁ and CP₂ separately.', shortcutMethod: 'ALWAYS Net Loss % = r² / 100.', whenToUse: 'Two articles sold at the exact same Selling Price.', example: '+10% and −10% at same SP → 1% loss.' }
      ],
      commonMistakes: [
        { mistake: 'Calculating discount on CP instead of MP.', whyWrong: 'Shoppers only see the tag (MP), so discount is taken off MP.', fix: 'Profit/Loss base = CP; Discount base = MP.' },
        { mistake: 'Dividing by 1000 instead of actual weight given in false-weight problems.', whyWrong: 'Seller’s actual cost is only the weight handed over.', fix: 'Always divide by True Weight Given (e.g., 800 or 900).' }
      ],
      practiceQuestionIds: ['q-pl-b1', 'q-pl-b2', 'q-pl-i1', 'q-pl-i2', 'q-pl-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'If CP of 12 pens equals SP of 10 pens, find the profit percentage.', options: ['16.67%', '20%', '25%', '10%'], correctAnswer: 1, explanation: '12 CP = 10 SP → SP/CP = 12/10 = 1.2 → Profit = 0.2 on 1 = 20%.' }
      ],
      quickRevision: [
        'Profit/Loss % is always on CP; Discount % is always on MP.',
        'Successive discounts d₁% and d₂% = d₁ + d₂ − (d₁d₂/100)%.',
        'False weight gain % = (Error / Weight Given) × 100.',
        'Same SP with +r% and −r% always yields a loss of r²/100%.'
      ]
    }),

    // 1.7 SIMPLE & COMPOUND INTEREST
    L({
      id: 'quant-si-ci',
      moduleNumber: 1,
      lessonNumber: 7,
      title: 'Simple and Compound Interest',
      readTime: '22 min',
      diagramId: 'si-vs-ci',
      subtopics: ['Principal, Rate and Time', 'Simple Interest', 'Compound Interest', 'Annual, Half-Yearly and Quarterly Compounding', 'Difference Between SI and CI', 'Growth and Depreciation'],
      summary: 'Learn how money grows with simple vs compound interest, half-yearly/quarterly compounding, and depreciation.',
      introduction: '<p>When you borrow or save money, <strong>interest</strong> is the extra fee paid for using that money over time. With <strong>Simple Interest (SI)</strong>, interest is charged only on the original money. With <strong>Compound Interest (CI)</strong>, you earn <em>interest on top of previous interest</em>.</p>',
      whyLearnIt: '<ul><li>Direct questions on CI, SI, and the 2-year/3-year difference between them appear constantly.</li><li>Helps you understand real bank loans, EMIs, and savings!</li></ul>',
      basicConcepts: [
        { subtopic: 'Principal, Rate and Time', explanation: '<strong>Principal (P)</strong> = starting money. <strong>Rate (R)</strong> = % per year. <strong>Time (T)</strong> = duration in years. <strong>Amount (A)</strong> = Principal + Interest.', analogy: 'If you lend ₹1,000 (P) and get back ₹1,200 (A), your interest is ₹200.' },
        { subtopic: 'Simple Interest', explanation: 'Every year adds the <strong>exact same</strong> rupee amount of interest because it is always computed on original P.', analogy: '₹1,000 at 10% SI adds ₹100 every single year: ₹100, ₹100, ₹100.' },
        { subtopic: 'Compound Interest', explanation: 'Each year’s interest gets added to P, so next year’s interest is calculated on the <strong>new bigger total</strong>.', analogy: '₹1,000 at 10% CI earns ₹100 in Year 1 (total ₹1,100), then ₹110 in Year 2 (total ₹1,210).' },
        { subtopic: 'Annual, Half-Yearly and Quarterly Compounding', explanation: '<strong>Half-yearly:</strong> halve the rate (R/2), double the periods (2T). <strong>Quarterly:</strong> divide rate by 4 (R/4), multiply periods by 4 (4T).', analogy: 'Compounding twice a year gives half the annual interest every 6 months.' },
        { subtopic: 'Difference Between SI and CI', explanation: 'For 1 year (compounded annually), <strong>SI = CI</strong>. Starting from Year 2, CI is larger because Year 2 earns extra interest on Year 1’s interest!', analogy: 'That extra ₹10 in Year 2 is simply 10% of Year 1’s ₹100 interest.' },
        { subtopic: 'Growth and Depreciation', explanation: 'Assets like cars lose value each year (<strong>depreciation</strong>): use the CI formula with a minus sign: Value = P(1 − R/100)ᵀ.', analogy: 'A bike losing 10% value yearly drops 10% of its remaining price each year.' }
      ],
      formulas: [
        { name: 'Simple Interest', latex: 'SI = \\frac{P \\times R \\times T}{100}, \\qquad A = P + SI', variables: [{ sym: 'P', desc: 'Principal' }, { sym: 'R', desc: 'Annual rate %' }, { sym: 'T', desc: 'Time in years' }], whyItWorks: 'R% of P earned every year for T years.' },
        { name: 'Compound Amount & CI', latex: 'A = P\\left(1 + \\frac{R}{100}\\right)^T, \\qquad CI = A - P', variables: [{ sym: 'A', desc: 'Total final amount' }, { sym: 'CI', desc: 'Compound Interest earned' }], whyItWorks: 'Multiplying by (1 + R/100) T times compounds interest on prior interest.' },
        { name: '2-Year Difference (CI − SI)', latex: 'CI - SI = P\\left(\\frac{R}{100}\\right)^2', variables: [{ sym: 'P', desc: 'Principal' }, { sym: 'R', desc: 'Annual rate %' }], whyItWorks: 'It is simply R% interest earned on Year 1’s simple interest (PR/100).' }
      ],
      stepByStep: [
        { title: 'How to Handle Half-Yearly & Quarterly Questions', steps: ['Convert Rate and Time FIRST before touching any formula.', 'Half-yearly: new R = R ÷ 2, new n = 2 × T.', 'Quarterly: new R = R ÷ 4, new n = 4 × T.', 'Plug new R and n into A = P(1 + R/100)ⁿ.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'Find the SI and Amount on ₹2,000 at 5% per year for 3 years.', solutionSteps: ['SI = (2000 × 5 × 3) / 100 = 30,000 / 100 = ₹300.', 'Amount = 2000 + 300 = ₹2,300.'], answer: 'SI = ₹300, Amount = ₹2,300' },
          { question: 'Find the CI on ₹1,000 at 10% per year for 2 years compounded annually.', solutionSteps: ['Year 1 interest = 10% of 1000 = ₹100 → Amount = ₹1,100.', 'Year 2 interest = 10% of 1100 = ₹110 → Amount = ₹1,210.', 'CI = 1210 − 1000 = ₹210.'], answer: '₹210' }
        ],
        intermediate: [
          { question: 'Find the difference between CI and SI on ₹5,000 at 8% per year for 2 years.', solutionSteps: ['Difference = P × (R/100)² = 5000 × (8/100)².', '= 5000 × 64 / 10,000 = 320,000 / 10,000 = ₹32.'], answer: '₹32' },
          { question: 'A machine costs ₹50,000 and depreciates by 10% every year. Find its value after 2 years.', solutionSteps: ['After Year 1: 50,000 × 0.90 = ₹45,000.', 'After Year 2: 45,000 × 0.90 = ₹40,500.'], answer: '₹40,500' }
        ],
        advanced: [
          { question: 'Find the CI on ₹8,000 at 10% per year for 1 year, compounded half-yearly.', solutionSteps: ['Half-yearly: new R = 10/2 = 5%, new n = 2 periods.', 'A = 8000 × (1.05)² = 8000 × 1.1025 = ₹8,820.', 'CI = 8820 − 8000 = ₹820.'], answer: '₹820' }
        ]
      },
      shortcuts: [
        { title: 'Effective 2-Year CI Rate', normalMethod: 'Raise (1 + R/100)².', shortcutMethod: 'Effective CI % = 2R + (R²/100).', whenToUse: '2-year annual compounding.', example: 'At 10% for 2 years → 20 + 1 = 21% of P!' }
      ],
      commonMistakes: [
        { mistake: 'Thinking A = P(1+R/100)^T gives CI directly.', whyWrong: 'It gives the total AMOUNT (Principal + Interest).', fix: 'Always subtract P at the end: CI = A − P.' },
        { mistake: 'Forgetting to double T when halving R for half-yearly.', whyWrong: '1 year contains 2 half-years.', fix: 'Halve R AND double T together.' }
      ],
      practiceQuestionIds: ['q-sici-b1', 'q-sici-b2', 'q-sici-i1', 'q-sici-i2', 'q-sici-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: 'At what simple interest rate will a sum double itself in 10 years?', options: ['8%', '10%', '12%', '20%'], correctAnswer: 1, explanation: 'To double, SI must equal P. So P = (P × R × 10)/100 → R = 10%.' }
      ],
      quickRevision: [
        'SI = PRT / 100. For 1 year annual compounding, CI = SI.',
        'Half-yearly: R/2 and 2T. Quarterly: R/4 and 4T.',
        '2-year CI − SI = P(R/100)².',
        'Depreciation uses minus sign: P(1 − R/100)ᵀ.'
      ]
    }),

    // 1.8 TIME & WORK
    L({
      id: 'quant-time-work',
      moduleNumber: 1,
      lessonNumber: 8,
      title: 'Time and Work',
      readTime: '22 min',
      subtopics: ['Basic Work and Efficiency', 'Work Done Together', 'Work and Wages', 'Alternate-Day Work', 'Pipes and Cisterns', 'Work-Based Problems'],
      summary: 'Solve work, wages, alternate-day, and pipes & cisterns problems easily using the LCM Unit Method (no messy fractions!).',
      introduction: '<p><strong>Time and Work</strong> measures how quickly people, machines, or water pipes finish a job. If someone is faster, they have higher <strong>efficiency</strong> (more work done per day) and take <em>less</em> time.</p>',
      whyLearnIt: '<ul><li>One of the easiest topics to master once you switch from fractions to the <strong>LCM Unit Method</strong>.</li><li>Pipes & Cisterns uses the exact same rule (drain pipe simply has negative work!).</li></ul>',
      basicConcepts: [
        { subtopic: 'Basic Work and Efficiency', explanation: 'If A finishes a job in 10 days, A does 1/10 of the job per day. Better yet: pick Total Work = LCM of days so every person’s daily speed is a clean whole number!', analogy: 'Imagine painting a wall of 60 tiles instead of "1 wall"—no fractions needed.' },
        { subtopic: 'Work Done Together', explanation: 'Add everyone’s daily work units together, then divide Total Work by the combined speed.', analogy: 'If A paints 3 tiles/day and B paints 2 tiles/day, together they paint 5 tiles/day.' },
        { subtopic: 'Work and Wages', explanation: 'Payment (wages) is ALWAYS split in proportion to the <strong>work actually done</strong> (or efficiency if they work the same number of days).', analogy: 'Whoever builds more of the wall gets the bigger share of the pay.' },
        { subtopic: 'Alternate-Day Work', explanation: 'If A works Day 1 and B works Day 2, group them into a <strong>2-day cycle</strong>. Repeat full cycles until less than 1 cycle remains, then finish the leftover units day by day.', analogy: 'Count pairs of days cleanly, then handle the last partial lap.' },
        { subtopic: 'Pipes and Cisterns', explanation: 'An <strong>inlet (filling) pipe</strong> adds water (+ units/hr). An <strong>outlet (emptying) pipe</strong> removes water (− units/hr). Combined rate = Inlet − Outlet.', analogy: 'Filling a bathtub while the drain plug is left slightly open.' }
      ],
      formulas: [
        { name: 'Two Workers Together', latex: 'T_{\\text{together}} = \\frac{A \\times B}{A + B}', variables: [{ sym: 'A, B', desc: 'Days each takes alone' }], whyItWorks: 'Adding rates 1/A + 1/B gives (A+B)/AB; flip it to get time.' },
        { name: 'MDH Chain Rule', latex: '\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}', variables: [{ sym: 'M', desc: 'Workers' }, { sym: 'D', desc: 'Days' }, { sym: 'H', desc: 'Hours/day' }, { sym: 'W', desc: 'Work units' }], whyItWorks: 'Total effort (M×D×H) is directly proportional to work completed.' }
      ],
      stepByStep: [
        { title: 'The Magic LCM Unit Method', steps: ['Take Total Work = LCM of all given times.', 'Daily Work (Efficiency) of each person = Total Work ÷ Their Time.', 'Add/subtract efficiencies as the story describes.', 'Time needed = Remaining Work ÷ Active Efficiency.'] }
      ],
      solvedExamples: {
        beginner: [
          { question: 'A finishes a job in 12 days and B in 24 days. Together, how long do they take?', solutionSteps: ['LCM(12, 24) = 24 units of work.', 'A = 24 ÷ 12 = 2 units/day; B = 24 ÷ 24 = 1 unit/day.', 'Together = 2 + 1 = 3 units/day.', 'Time = 24 ÷ 3 = 8 days.'], answer: '8 days' },
          { question: 'A pipe fills a tank in 6 hours; a leak empties it in 12 hours. If both are open, how long to fill the tank?', solutionSteps: ['LCM(6, 12) = 12 units.', 'Fill = +2 units/hr; Leak = −1 unit/hr.', 'Net = 2 − 1 = +1 unit/hr.', 'Time = 12 ÷ 1 = 12 hours.'], answer: '12 hours' }
        ],
        intermediate: [
          { question: 'A takes 10 days and B takes 15 days. Together they earn ₹1,500. Find A’s share.', solutionSteps: ['LCM(10, 15) = 30 units.', 'A = 3 units/day, B = 2 units/day. Ratio of work = 3 : 2.', 'A’s share = ₹1,500 × (3/5) = ₹900.'], answer: '₹900' },
          { question: 'A (6 days) and B (12 days) work on alternate days starting with A. When does the job finish?', solutionSteps: ['LCM(6, 12) = 12 units. A = 2/day, B = 1/day.', '1 cycle (2 days: A then B) = 2 + 1 = 3 units.', 'Number of full cycles = 12 ÷ 3 = 4 cycles.', 'Total days = 4 × 2 = 8 days.'], answer: '8 days' }
        ],
        advanced: [
          { question: 'A can finish in 10 days, B in 15 days, C in 30 days. All start together, but A leaves after 2 days. How many total days to finish?', solutionSteps: ['LCM(10, 15, 30) = 30 units. Rates: A=3, B=2, C=1.', 'First 2 days (A+B+C): 2 × (3+2+1) = 12 units done.', 'Leftover = 30 − 12 = 18 units.', 'Now only B+C (rate 2+1 = 3/day): 18 ÷ 3 = 6 more days.', 'Total = 2 + 6 = 8 days.'], answer: '8 days' }
        ]
      },
      shortcuts: [
        { title: 'Never Use 1/x Fractions', normalMethod: '1/12 + 1/15 + 1/20 = ...', shortcutMethod: 'Assume Total Work = LCM (60 units). Rates become 5 + 4 + 3 = 12. Time = 60/12 = 5 days!', whenToUse: 'Virtually every Time & Work and Pipes problem.', example: 'Saves 50%+ calculation time and removes fraction errors.' }
      ],
      commonMistakes: [
        { mistake: 'Adding days together instead of rates.', whyWrong: 'Two helpers finish FASTER, not slower!', fix: 'Always convert to work-per-day first.' },
        { mistake: 'Splitting wages in the ratio of days taken.', whyWrong: 'Taking fewer days means doing MORE work!', fix: 'Split wages in the ratio of efficiency (or actual units done).' }
      ],
      practiceQuestionIds: ['q-tw-b1', 'q-tw-b2', 'q-tw-i1', 'q-tw-i2', 'q-tw-a1'],
      examQuestions: [
        { origin: 'exam-style', sourceNote: 'Illustrative placement-style question', difficulty: 'Intermediate', question: '10 men can complete a job in 12 days. In how many days will 15 men complete the same job?', options: ['6', '8', '9', '18'], correctAnswer: 1, explanation: 'M₁D₁ = M₂D₂ → 10 × 12 = 15 × D₂ → D₂ = 120/15 = 8 days.' }
      ],
      quickRevision: [
        'Use the LCM Unit Method: Total Work = LCM of days.',
        'Two workers together: (A×B)/(A+B).',
        'Drain/leak pipes subtract units (negative efficiency).',
        'Wages follow actual work done, NOT days taken.',
        'MDH rule: (M₁D₁H₁)/W₁ = (M₂D₂H₂)/W₂.'
      ]
    })
  ];
})();
