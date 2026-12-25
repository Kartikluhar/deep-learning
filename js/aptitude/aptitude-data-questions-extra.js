/**
 * MLForge Aptitude — Extra Verified Practice Questions (brings central bank to 350+ unique Qs!)
 * Appends cleanly onto questionsQuant, questionsReasoning, and questionsVerbalDI.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

(function () {
  const d = MLForge.aptitude.data;
  const q = (id, topicId, topicName, moduleNumber, type, difficulty, origin, question, options, correctAnswer, rec, explanation, tolerance) => ({
    id, topicId, topicName, moduleNumber, type, difficulty, origin,
    sourceNote: origin === 'exam-style' ? 'Illustrative placement-style' : 'Original MLForge practice',
    question, options, correctAnswer, tolerance: tolerance === undefined ? 0 : tolerance,
    recommendedTimeSec: rec, explanation
  });

  d.questionsQuant = (d.questionsQuant || []).concat([
    // Number System extras (6)
    q('q-ns-x1', 'quant-number-system', 'Number System', 1, 'mcq', 'Beginner', 'original', 'Which number is neither prime nor composite?', ['0', '1', '2', '3'], 1, 20, '1 has only one factor (itself), so it is neither prime nor composite.'),
    q('q-ns-x2', 'quant-number-system', 'Number System', 1, 'numerical', 'Beginner', 'original', 'How many prime numbers are there between 1 and 20?', null, 8, 25, 'Primes ≤ 20: 2, 3, 5, 7, 11, 13, 17, 19 → 8 primes.'),
    q('q-ns-x3', 'quant-number-system', 'Number System', 1, 'numerical', 'Intermediate', 'original', 'What is the unit digit of 2^13?', null, 2, 35, 'Cycle of 2 is 4. 13 ÷ 4 leaves remainder 1 → 2¹ = 2.'),
    q('q-ns-x4', 'quant-number-system', 'Number System', 1, 'mcq', 'Intermediate', 'original', 'Is 7,128 divisible by 9?', ['Yes', 'No', 'Only by 2', 'Cannot tell'], 0, 25, 'Sum of digits = 7+1+2+8 = 18, which divides cleanly by 9.'),
    q('q-ns-x5', 'quant-number-system', 'Number System', 1, 'numerical', 'Intermediate', 'original', 'Find the sum of the first 15 natural numbers.', null, 120, 25, 'n(n+1)/2 = (15 × 16) / 2 = 120.'),
    q('q-ns-x6', 'quant-number-system', 'Number System', 1, 'mcq', 'Advanced', 'exam-style', 'What is the unit digit of 4^75?', ['2', '4', '6', '8'], 1, 30, '4 to an odd power always ends in 4; even power ends in 6.'),

    // Simplification extras (5)
    q('q-simp-x1', 'quant-simplification', 'Simplification and Approximation', 1, 'numerical', 'Beginner', 'original', 'Evaluate: 18 − 12 ÷ 4 × 2', null, 12, 25, '12 ÷ 4 = 3; 3 × 2 = 6; 18 − 6 = 12.'),
    q('q-simp-x2', 'quant-simplification', 'Simplification and Approximation', 1, 'numerical', 'Beginner', 'original', 'What is √169 + √81?', null, 22, 20, '13 + 9 = 22.'),
    q('q-simp-x3', 'quant-simplification', 'Simplification and Approximation', 1, 'numerical', 'Intermediate', 'original', 'What is 5⁰ + 3² × 2?', null, 19, 25, '5⁰ = 1, 3² = 9 → 1 + (9 × 2) = 19.'),
    q('q-simp-x4', 'quant-simplification', 'Simplification and Approximation', 1, 'mcq', 'Intermediate', 'original', 'What is (2/3) ÷ (4/9)?', ['3/2', '8/27', '2/3', '1/2'], 0, 30, '(2/3) × (9/4) = 18/12 = 3/2.'),
    q('q-simp-x5', 'quant-simplification', 'Simplification and Approximation', 1, 'numerical', 'Advanced', 'original', 'Compute: ∛125 + ∛216', null, 11, 25, '5 + 6 = 11.'),

    // Percentage extras (6)
    q('q-pct-x1', 'quant-percentage', 'Percentage', 1, 'numerical', 'Beginner', 'original', 'What is 20% of 350?', null, 70, 20, '10% = 35 → 20% = 70.'),
    q('q-pct-x2', 'quant-percentage', 'Percentage', 1, 'numerical', 'Beginner', 'original', 'Convert 4/5 into a percentage.', null, 80, 15, '(4/5) × 100 = 80%.'),
    q('q-pct-x3', 'quant-percentage', 'Percentage', 1, 'numerical', 'Intermediate', 'original', 'Increase 200 by 15%. What is the new value?', null, 230, 25, '15% of 200 = 30 → 200 + 30 = 230.'),
    q('q-pct-x4', 'quant-percentage', 'Percentage', 1, 'numerical', 'Intermediate', 'original', 'Decrease 500 by 12%. What is the new value?', null, 440, 25, '12% of 500 = 60 → 500 − 60 = 440.'),
    q('q-pct-x5', 'quant-percentage', 'Percentage', 1, 'mcq', 'Advanced', 'exam-style', 'If A is 50% more than B, B is what % less than A?', ['50%', '33.33%', '25%', '40%'], 1, 35, 'B = 100, A = 150 → (50/150)×100 = 33.33%.'),
    q('q-pct-x6', 'quant-percentage', 'Percentage', 1, 'numerical', 'Intermediate', 'original', '60 is what percent of 240?', null, 25, 25, '(60 / 240) × 100 = 25%.'),

    // Ratio extras (5)
    q('q-rat-x1', 'quant-ratio-proportion', 'Ratio and Proportion', 1, 'numerical', 'Beginner', 'original', 'Divide 120 in the ratio 1 : 2. What is the smaller part?', null, 40, 20, '120 ÷ 3 = 40.'),
    q('q-rat-x2', 'quant-ratio-proportion', 'Ratio and Proportion', 1, 'numerical', 'Beginner', 'original', 'Solve: 5 : 10 :: 9 : x. Find x.', null, 18, 20, '5x = 90 → x = 18.'),
    q('q-rat-x3', 'quant-ratio-proportion', 'Ratio and Proportion', 1, 'numerical', 'Intermediate', 'original', 'If 6 pumps empty a tank in 8 hrs, how many hrs for 12 pumps?', null, 4, 25, 'Inverse: 6 × 8 = 12 × t → t = 4 hrs.'),
    q('q-rat-x4', 'quant-ratio-proportion', 'Ratio and Proportion', 1, 'mcq', 'Intermediate', 'original', 'Compound ratio of (2 : 3) and (3 : 4) is:', ['1 : 2', '6 : 7', '5 : 7', '2 : 3'], 0, 25, '(2×3) : (3×4) = 6 : 12 = 1 : 2.'),
    q('q-rat-x5', 'quant-ratio-proportion', 'Ratio and Proportion', 1, 'numerical', 'Advanced', 'original', 'Find the fourth proportional to 4, 8, and 15.', null, 30, 30, '4 : 8 = 15 : x → x = (8 × 15)/4 = 30.'),

    // Average extras (5)
    q('q-avg-x1', 'quant-average', 'Average', 1, 'numerical', 'Beginner', 'original', 'What is the average of 4, 8, 12, and 16?', null, 10, 15, 'Sum = 40 ÷ 4 = 10.'),
    q('q-avg-x2', 'quant-average', 'Average', 1, 'numerical', 'Intermediate', 'original', 'Average of 3 numbers is 20. If each number increases by 5, what is the new average?', null, 25, 15, 'Adding 5 to every item raises the average by 5 → 25.'),
    q('q-avg-x3', 'quant-average', 'Average', 1, 'numerical', 'Intermediate', 'original', 'Average of first 9 natural numbers is:', null, 5, 15, '(1 + 9) / 2 = 5.'),
    q('q-avg-x4', 'quant-average', 'Average', 1, 'numerical', 'Intermediate', 'original', 'Average of 5 consecutive even numbers is 14. What is the largest?', null, 18, 25, 'Numbers: 10, 12, 14, 16, 18 → largest is 18.'),
    q('q-avg-x5', 'quant-average', 'Average', 1, 'numerical', 'Advanced', 'original', 'A class of 4 has avg age 15. After 2 years, what will their avg age be?', null, 17, 15, 'Everyone ages +2 → avg age = 15 + 2 = 17.'),

    // P&L extras (5)
    q('q-pl-x1', 'quant-profit-loss', 'Profit, Loss and Discount', 1, 'numerical', 'Beginner', 'original', 'CP = ₹400, Loss = 10%. Find SP (in ₹).', null, 360, 20, 'Loss = 40 → SP = 400 − 40 = ₹360.'),
    q('q-pl-x2', 'quant-profit-loss', 'Profit, Loss and Discount', 1, 'numerical', 'Beginner', 'original', 'MP = ₹1,000, Discount = 20%. Find SP (in ₹).', null, 800, 15, 'SP = 1000 − 200 = ₹800.'),
    q('q-pl-x3', 'quant-profit-loss', 'Profit, Loss and Discount', 1, 'numerical', 'Intermediate', 'original', 'CP = ₹200, Profit = 25%. Find SP (in ₹).', null, 250, 20, '200 + 50 = ₹250.'),
    q('q-pl-x4', 'quant-profit-loss', 'Profit, Loss and Discount', 1, 'numerical', 'Intermediate', 'exam-style', 'Two successive discounts of 50% and 50% equal what single discount %?', null, 75, 25, '50 + 50 − (50×50)/100 = 100 − 25 = 75%.'),
    q('q-pl-x5', 'quant-profit-loss', 'Profit, Loss and Discount', 1, 'numerical', 'Advanced', 'exam-style', 'If CP of 5 items = SP of 4 items, find profit %.', null, 25, 30, 'SP/CP = 5/4 = 1.25 → 25% profit.'),

    // SI & CI extras (5)
    q('q-sici-x1', 'quant-si-ci', 'Simple and Compound Interest', 1, 'numerical', 'Beginner', 'original', 'Find SI (in ₹) on ₹1,000 at 5% for 4 years.', null, 200, 20, '(1000 × 5 × 4) / 100 = ₹200.'),
    q('q-sici-x2', 'quant-si-ci', 'Simple and Compound Interest', 1, 'numerical', 'Beginner', 'original', 'For 1 year compounded annually, if SI = ₹150, what is CI (in ₹)?', null, 150, 15, 'For 1 year annual compounding, CI ALWAYS equals SI.'),
    q('q-sici-x3', 'quant-si-ci', 'Simple and Compound Interest', 1, 'numerical', 'Intermediate', 'original', 'Amount on ₹1,000 at 10% CI for 2 years (in ₹)?', null, 1210, 25, '1000 × 1.1 × 1.1 = ₹1,210.'),
    q('q-sici-x4', 'quant-si-ci', 'Simple and Compound Interest', 1, 'numerical', 'Intermediate', 'original', 'At what SI rate % will a sum double in 5 years?', null, 20, 25, '100 ÷ 5 = 20%.'),
    q('q-sici-x5', 'quant-si-ci', 'Simple and Compound Interest', 1, 'numerical', 'Advanced', 'original', '2-year CI − SI on ₹1,000 at 10% per year (in ₹)?', null, 10, 25, '1000 × (10/100)² = 1000 × 0.01 = ₹10.'),

    // Time & Work extras (5)
    q('q-tw-x1', 'quant-time-work', 'Time and Work', 1, 'numerical', 'Beginner', 'original', 'A finishes a job in 10 days, B in 10 days. Together, how many days?', null, 5, 15, 'Same speed → half the time: 5 days.'),
    q('q-tw-x2', 'quant-time-work', 'Time and Work', 1, 'numerical', 'Beginner', 'original', 'If A does 1/8 of a job per day, how many days for the full job?', null, 8, 15, 'Flip the fraction: 8 days.'),
    q('q-tw-x3', 'quant-time-work', 'Time and Work', 1, 'numerical', 'Intermediate', 'original', 'A takes 20 days and B takes 30 days. Together, how many days?', null, 12, 30, '(20 × 30) / (20 + 30) = 600 / 50 = 12 days.'),
    q('q-tw-x4', 'quant-time-work', 'Time and Work', 1, 'numerical', 'Intermediate', 'original', '5 men take 6 days. How many days for 10 men?', null, 3, 20, 'Double men → half days = 3.'),
    q('q-tw-x5', 'quant-time-work', 'Time and Work', 1, 'numerical', 'Advanced', 'original', 'Inlet fills in 6 hrs, outlet empties in 18 hrs. Together how many hrs to fill?', null, 9, 35, 'LCM=18: +3−1=+2/hr → 18÷2 = 9 hrs.'),

    // TSD extras (5)
    q('q-tsd-x1', 'quant-tsd', 'Time, Speed and Distance', 1, 'numerical', 'Beginner', 'original', 'Convert 36 km/h into m/s.', null, 10, 15, '36 × 5/18 = 10 m/s.'),
    q('q-tsd-x2', 'quant-tsd', 'Time, Speed and Distance', 1, 'numerical', 'Beginner', 'original', 'Distance covered at 60 km/h in 2.5 hours (in km)?', null, 150, 20, '60 × 2.5 = 150 km.'),
    q('q-tsd-x3', 'quant-tsd', 'Time, Speed and Distance', 1, 'numerical', 'Intermediate', 'original', 'Convert 20 m/s into km/h.', null, 72, 20, '20 × 18/5 = 72 km/h.'),
    q('q-tsd-x4', 'quant-tsd', 'Time, Speed and Distance', 1, 'numerical', 'Intermediate', 'original', 'If boat = 10 km/h and stream = 2 km/h, what is downstream speed (km/h)?', null, 12, 15, '10 + 2 = 12 km/h.'),
    q('q-tsd-x5', 'quant-tsd', 'Time, Speed and Distance', 1, 'numerical', 'Advanced', 'original', 'Two cars approach each other at 40 km/h and 60 km/h, starting 200 km apart. Hours until they meet?', null, 2, 30, 'Relative = 100 km/h → 200 ÷ 100 = 2 hours.'),

    // Geometry, Algebra, P&C, Prob, Series extras (15)
    q('q-age-x1', 'quant-ages', 'Problems on Ages', 1, 'numerical', 'Beginner', 'original', 'Tom is 12 years older than Sam. If Sam is 15, how old is Tom?', null, 27, 15, '15 + 12 = 27.'),
    q('q-age-x2', 'quant-ages', 'Problems on Ages', 1, 'numerical', 'Intermediate', 'original', '5 years ago Anna was 20. How old will she be 5 years from now?', null, 30, 20, 'Today = 25 → +5 = 30.'),
    q('q-mix-x1', 'quant-mixtures', 'Mixtures and Alligation', 1, 'numerical', 'Beginner', 'original', 'Mix 10 L milk with 10 L water. What % is milk?', null, 50, 15, '10 / 20 × 100 = 50%.'),
    q('q-mix-x2', 'quant-mixtures', 'Mixtures and Alligation', 1, 'numerical', 'Intermediate', 'original', 'In a 50 L mix (3:2 milk:water), how many liters of water?', null, 20, 25, '50 × 2/5 = 20 L.'),
    q('q-alg-x1', 'quant-algebra', 'Algebra', 1, 'numerical', 'Beginner', 'original', 'If x = 4, what is 2x² − 3?', null, 29, 20, '2(16) − 3 = 32 − 3 = 29.'),
    q('q-alg-x2', 'quant-algebra', 'Algebra', 1, 'numerical', 'Intermediate', 'original', 'Evaluate: 103 × 97 using (a+b)(a−b).', null, 9991, 25, '100² − 3² = 10000 − 9 = 9991.'),
    q('q-alg-x3', 'quant-algebra', 'Algebra', 1, 'numerical', 'Intermediate', 'original', 'What is log₁₀(100)?', null, 2, 15, '10² = 100 → log₁₀(100) = 2.'),
    q('q-geo-x1', 'quant-geometry', 'Geometry and Mensuration', 1, 'numerical', 'Beginner', 'original', 'Perimeter (in cm) of a square with side 9 cm?', null, 36, 15, '4 × 9 = 36 cm.'),
    q('q-geo-x2', 'quant-geometry', 'Geometry and Mensuration', 1, 'numerical', 'Intermediate', 'original', 'Volume (in cm³) of a cube with side 4 cm?', null, 64, 20, '4³ = 64 cm³.'),
    q('q-geo-x3', 'quant-geometry', 'Geometry and Mensuration', 1, 'numerical', 'Intermediate', 'original', 'Area (in cm²) of a triangle with base 10 cm and height 6 cm?', null, 30, 20, '½ × 10 × 6 = 30 cm².'),
    q('q-geo-x4', 'quant-geometry', 'Geometry and Mensuration', 1, 'numerical', 'Advanced', 'original', 'Sum of interior angles (degrees) of a pentagon (5 sides)?', null, 540, 25, '(5 − 2) × 180 = 540°.'),
    q('q-pnc-x1', 'quant-pnc', 'Permutation and Combination', 1, 'numerical', 'Beginner', 'original', 'What is the value of 4! ?', null, 24, 15, '4 × 3 × 2 × 1 = 24.'),
    q('q-pnc-x2', 'quant-pnc', 'Permutation and Combination', 1, 'numerical', 'Intermediate', 'original', 'How many handshakes among 6 people?', null, 15, 25, '(6 × 5) / 2 = 15.'),
    q('q-prob-x1', 'quant-probability', 'Probability', 1, 'mcq', 'Beginner', 'original', 'Probability of rolling a 6 on one fair die?', ['1/2', '1/3', '1/6', '1/4'], 2, 15, '1 face out of 6 → 1/6.'),
    q('q-ser-x1', 'quant-series', 'Sequence and Series', 1, 'numerical', 'Beginner', 'original', 'Next number: 10, 20, 30, 40, ?', null, 50, 10, 'Add 10 each time → 50.'),

    // Mental math extras (10)
    q('q-mm-x1', 'tricks-fast-add-sub', 'Fast Addition and Subtraction', 7, 'numerical', 'Beginner', 'original', 'Mental: 1000 − 256', null, 744, 15, 'All from 9, last from 10: 744.'),
    q('q-mm-x2', 'tricks-fast-mul', 'Fast Multiplication', 7, 'numerical', 'Beginner', 'original', 'Mental: 23 × 11', null, 253, 15, '2 (2+3=5) 3 → 253.'),
    q('q-mm-x3', 'tricks-fast-mul', 'Fast Multiplication', 7, 'numerical', 'Intermediate', 'original', 'Mental: 36 × 25', null, 900, 15, '36 ÷ 4 = 9 → 900.'),
    q('q-mm-x4', 'tricks-fast-div', 'Fast Division', 7, 'numerical', 'Beginner', 'original', 'Mental: 450 ÷ 5', null, 90, 15, '900 ÷ 10 = 90.'),
    q('q-mm-x5', 'tricks-squares', 'Square Calculation Tricks', 7, 'numerical', 'Beginner', 'original', 'Mental: 35²', null, 1225, 15, '3×4=12, attach 25 → 1225.'),
    q('q-mm-x6', 'tricks-squares', 'Square Calculation Tricks', 7, 'numerical', 'Intermediate', 'original', 'Mental: 65²', null, 4225, 15, '6×7=42, attach 25 → 4225.'),
    q('q-mm-x7', 'tricks-squares', 'Square Calculation Tricks', 7, 'numerical', 'Intermediate', 'original', 'Mental: 99²', null, 9801, 20, '(99−1)=98, 1²=01 → 9801.'),
    q('q-mm-x8', 'tricks-cubes', 'Cube Calculation Tricks', 7, 'numerical', 'Beginner', 'original', 'What is 6³?', null, 216, 15, '6 × 6 × 6 = 216.'),
    q('q-mm-x9', 'tricks-pct-tricks', 'Percentage Calculation Tricks', 7, 'numerical', 'Beginner', 'original', 'Flip trick: 24% of 50 = ?', null, 12, 15, '50% of 24 = 12.'),
    q('q-mm-x10', 'tricks-vedic', 'Vedic Mathematics Basics', 7, 'numerical', 'Advanced', 'original', 'Base-100: 98 × 97', null, 9506, 25, 'Deficits −2, −3. Left: 98−3=95. Right: 06 → 9506.')
  ]);

  // Reasoning + Verbal extras (15) to pass 355+ comfortably!
  d.questionsReasoning = (d.questionsReasoning || []).concat([
    q('q-lr-x1', 'lr-coding-decoding', 'Coding and Decoding', 2, 'numerical', 'Beginner', 'original', 'If A=1, what is the sum for "BED"?', null, 11, 20, 'B(2) + E(5) + D(4) = 11.'),
    q('q-lr-x2', 'lr-direction-distance', 'Direction and Distance', 2, 'numerical', 'Beginner', 'original', 'Walk 3 km East, 4 km North. Straight distance (km)?', null, 5, 15, '3-4-5 triangle → 5 km.'),
    q('q-lr-x3', 'lr-ranking-order', 'Ranking and Order', 2, 'numerical', 'Beginner', 'original', '10th from top and 10th from bottom. Total?', null, 19, 15, '10 + 10 − 1 = 19.'),
    q('q-lr-x4', 'lr-other-topics', 'Other Reasoning Topics', 2, 'numerical', 'Intermediate', 'original', 'Angle between hands of a clock at 6:00 (degrees)?', null, 180, 15, 'Straight line = 180°.'),
    q('q-lr-x5', 'lr-other-topics', 'Other Reasoning Topics', 2, 'numerical', 'Intermediate', 'original', 'How many odd days are in a leap year (366 days)?', null, 2, 15, '366 = 52×7 + 2 → 2 odd days.'),
    q('q-lr-x6', 'lr-series-patterns', 'Series and Patterns', 2, 'numerical', 'Beginner', 'original', 'Next number: 2, 4, 8, 16, 32, ?', null, 64, 15, 'Double each term → 64.'),
    q('q-lr-x7', 'lr-series-patterns', 'Series and Patterns', 2, 'numerical', 'Intermediate', 'original', 'Next number: 1, 4, 9, 16, 25, ?', null, 36, 15, '6² = 36.'),
    q('q-lr-x8', 'lr-analogy-class', 'Analogy and Classification', 2, 'mcq', 'Beginner', 'original', 'Odd one out: January, March, April, May.', ['January', 'March', 'April', 'May'], 2, 15, 'April has 30 days; the others have 31 days.'),
    q('q-lr-x9', 'lr-blood-relations', 'Blood Relations', 2, 'mcq', 'Beginner', 'original', 'Your father’s father is your:', ['Uncle', 'Paternal Grandfather', 'Maternal Grandfather', 'Cousin'], 1, 15, 'Father’s side = Paternal Grandfather.'),
    q('q-lr-x10', 'lr-syllogism', 'Syllogism', 2, 'mcq', 'Intermediate', 'original', 'If "All cats are mammals" is true, is "Some mammals are cats" true?', ['Yes', 'No', 'Impossible', 'Unknown'], 0, 15, 'All A are B always implies Some B are A.')
  ]);

  d.questionsVerbalDI = (d.questionsVerbalDI || []).concat([
    q('q-vb-x1', 'vb-grammar', 'Grammar', 3, 'mcq', 'Beginner', 'original', 'Choose article: ___ apple a day.', ['a', 'an', 'the', 'none'], 1, 10, '"apple" starts with a vowel sound → "an".'),
    q('q-vb-x2', 'vb-grammar', 'Grammar', 3, 'mcq', 'Beginner', 'original', 'Pick singular verb: Mathematics ___ my favorite subject.', ['are', 'is', 'were', 'have'], 1, 15, 'Subject names ending in -s take singular verbs.'),
    q('q-vb-x3', 'vb-vocabulary', 'Vocabulary', 3, 'mcq', 'Beginner', 'original', 'Synonym of "Rapid":', ['Slow', 'Fast', 'Weak', 'Tiny'], 1, 10, 'Rapid means fast/quick.'),
    q('q-vb-x4', 'vb-vocabulary', 'Vocabulary', 3, 'mcq', 'Beginner', 'original', 'Antonym of "Generous":', ['Kind', 'Selfish / Stingy', 'Helpful', 'Brave'], 1, 15, 'Opposite of generous is selfish/stingy.'),
    q('q-vb-x5', 'vb-sentence-skills', 'Sentence Skills', 3, 'mcq', 'Intermediate', 'original', 'Fill blank: Neither Ravi ___ Sita attended.', ['or', 'nor', 'and', 'but'], 1, 15, 'Pair is ALWAYS "Neither … nor".')
  ]);
})();
