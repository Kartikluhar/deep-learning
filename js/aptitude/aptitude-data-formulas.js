/**
 * MLForge Aptitude — Quick Formula & Shortcut Reference (All 14 Categories)
 * Plus reference lookup tables (Fractions↔%, Squares 1–30, Cubes 1–20, Primes ≤ 100).
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

MLForge.aptitude.data.formulas = [
  // 1. Important Aptitude Formulas (Overview)
  { id: 'f-gen-1', category: 'Core Overview', title: 'Division Remainder Rule', latex: '\\text{Dividend} = (\\text{Divisor} \\times \\text{Quotient}) + \\text{Remainder}', tip: 'Remainder always lies between 0 and Divisor − 1.', topicId: 'quant-number-system' },
  { id: 'f-gen-2', category: 'Core Overview', title: 'HCF × LCM (2 Numbers Only)', latex: '\\text{HCF}(a,b) \\times \\text{LCM}(a,b) = a \\times b', tip: 'Only valid for two numbers, never three.', topicId: 'quant-number-system' },
  { id: 'f-gen-3', category: 'Core Overview', title: 'Total Positive Factors', latex: 'N = p^a q^b r^c \\implies (a+1)(b+1)(c+1)', tip: 'Prime factorize first before adding 1 to each exponent.', topicId: 'quant-number-system' },
  { id: 'f-gen-4', category: 'Core Overview', title: 'Sum of First n Naturals', latex: 'S_n = \\frac{n(n+1)}{2}', tip: 'Use for quick 1+2+…+100 = 5050.', topicId: 'quant-series' },

  // 2. Percentage Shortcuts
  { id: 'f-pct-1', category: 'Percentage Shortcuts', title: 'Percentage Change', latex: '\\%\\text{ Change} = \\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100', tip: 'Base is ALWAYS the original value.', topicId: 'quant-percentage' },
  { id: 'f-pct-2', category: 'Percentage Shortcuts', title: 'Successive % Change', latex: '\\text{Net }\\% = a + b + \\frac{ab}{100}', tip: 'Equal +r% and −r% ALWAYS gives −r²/100% loss.', topicId: 'quant-percentage' },
  { id: 'f-pct-3', category: 'Percentage Shortcuts', title: 'Reversible Percentage Flip', latex: 'x\\%\\text{ of }y = y\\%\\text{ of }x', tip: '16% of 25 = 25% of 16 = 4!', topicId: 'tricks-pct-tricks' },

  // 3. Ratio Shortcuts
  { id: 'f-rat-1', category: 'Ratio Shortcuts', title: 'Proportion Rule', latex: 'a:b = c:d \\iff ad = bc', tip: 'Product of extremes = product of means.', topicId: 'quant-ratio-proportion' },
  { id: 'f-rat-2', category: 'Ratio Shortcuts', title: 'Mean Proportional', latex: 'x = \\sqrt{ab}', tip: 'Between 9 and 16 → √144 = 12.', topicId: 'quant-ratio-proportion' },
  { id: 'f-rat-3', category: 'Ratio Shortcuts', title: 'Partnership Profit Ratio', latex: 'P_1 : P_2 = (I_1 T_1) : (I_2 T_2)', tip: 'Multiply capital × months invested.', topicId: 'quant-ratio-proportion' },

  // 4. Average Formulas
  { id: 'f-avg-1', category: 'Average Formulas', title: 'Weighted / Combined Average', latex: 'A = \\frac{n_1 A_1 + n_2 A_2}{n_1 + n_2}', tip: 'Always weight by group size.', topicId: 'quant-average' },
  { id: 'f-avg-2', category: 'Average Formulas', title: 'Evenly Spaced Series Avg', latex: '\\text{Avg} = \\frac{\\text{First} + \\text{Last}}{2}', tip: 'Works for AP and consecutive odds/evens.', topicId: 'quant-average' },
  { id: 'f-avg-3', category: 'Average Formulas', title: 'Assumed Mean Trick', latex: '\\text{Avg} = M + \\frac{\\sum(x_i - M)}{n}', tip: 'Saves giant additions in DI sets.', topicId: 'di-average' },

  // 5. Profit & Loss Formulas
  { id: 'f-pl-1', category: 'Profit & Loss', title: 'Profit % & Loss %', latex: 'P\\% = \\frac{SP-CP}{CP}\\times 100,\\quad L\\% = \\frac{CP-SP}{CP}\\times 100', tip: 'Profit/Loss is always on CP.', topicId: 'quant-profit-loss' },
  { id: 'f-pl-2', category: 'Profit & Loss', title: 'Discount & Single Equivalent', latex: 'SP = MP\\left(1-\\frac{d}{100}\\right),\\quad D_{eq} = d_1 + d_2 - \\frac{d_1 d_2}{100}', tip: 'Discount is always on MP.', topicId: 'quant-profit-loss' },
  { id: 'f-pl-3', category: 'Profit & Loss', title: 'False Weight Gain %', latex: '\\text{Gain}\\% = \\frac{\\text{Error}}{\\text{True Weight Given}} \\times 100', tip: 'Divide by weight delivered, NOT 1000 g.', topicId: 'quant-profit-loss' },

  // 6. Interest Formulas
  { id: 'f-int-1', category: 'Interest (SI & CI)', title: 'Simple Interest', latex: 'SI = \\frac{P \\times R \\times T}{100}', tip: 'Same interest added every year.', topicId: 'quant-si-ci' },
  { id: 'f-int-2', category: 'Interest (SI & CI)', title: 'Compound Amount', latex: 'A = P\\left(1 + \\frac{R}{100}\\right)^T,\\quad CI = A - P', tip: 'Half-yearly: R/2, 2T. Quarterly: R/4, 4T.', topicId: 'quant-si-ci' },
  { id: 'f-int-3', category: 'Interest (SI & CI)', title: '2-Year CI − SI Difference', latex: 'CI - SI = P\\left(\\frac{R}{100}\\right)^2', tip: 'Valid for 2 years annual compounding.', topicId: 'quant-si-ci' },

  // 7. Time & Work Formulas
  { id: 'f-tw-1', category: 'Time & Work', title: 'Two Workers Together', latex: 'T = \\frac{A \\times B}{A + B}', tip: 'Prefer LCM Unit Method for 3+ workers/pipes.', topicId: 'quant-time-work' },
  { id: 'f-tw-2', category: 'Time & Work', title: 'MDH Chain Rule', latex: '\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}', tip: 'Workers × Days × Hours per unit work is constant.', topicId: 'quant-time-work' },

  // 8. Speed & Distance Formulas
  { id: 'f-tsd-1', category: 'Speed & Distance', title: 'Unit Conversion & Avg Speed', latex: '1\\text{ km/h} = \\frac{5}{18}\\text{ m/s},\\quad S_{\\text{avg}} = \\frac{2xy}{x+y}', tip: '2xy/(x+y) only for equal distances.', topicId: 'quant-tsd' },
  { id: 'f-tsd-2', category: 'Speed & Distance', title: 'Boats & Streams', latex: 'B = \\frac{D_s + U_s}{2},\\qquad W = \\frac{D_s - U_s}{2}', tip: 'Downstream = B+W; Upstream = B−W.', topicId: 'quant-tsd' },

  // 9. Probability Formulas
  { id: 'f-pr-1', category: 'Probability', title: 'Complement & Addition', latex: 'P(\\text{at least 1}) = 1 - P(\\text{none}),\\quad P(A\\cup B)=P(A)+P(B)-P(A\\cap B)', tip: 'Remember to subtract overlap (e.g., King of Hearts).', topicId: 'quant-probability' },
  { id: 'f-pr-2', category: 'Probability', title: 'Conditional Probability', latex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}', tip: 'Shrinks sample space to outcomes where B occurs.', topicId: 'quant-probability' },

  // 10. P&C Formulas
  { id: 'f-pnc-1', category: 'Permutation & Combination', title: 'nPr, nCr & Circle', latex: '{}^{n}P_r = \\frac{n!}{(n-r)!},\\quad {}^{n}C_r = \\frac{n!}{r!(n-r)!},\\quad \\text{Circle}=(n-1)!', tip: 'Order matters = P; selection = C.', topicId: 'quant-pnc' },
  { id: 'f-pnc-2', category: 'Permutation & Combination', title: 'Handshakes / Pairs', latex: '{}^{n}C_2 = \\frac{n(n-1)}{2}', tip: 'Matches total games in a round-robin league.', topicId: 'quant-pnc' },

  // 11. Geometry Formulas
  { id: 'f-geo-1', category: 'Geometry', title: 'Pythagoras & Polygons', latex: 'a^2 + b^2 = c^2,\\qquad \\text{Ext. Angle} = \\frac{360^\\circ}{n}', tip: 'Triples: 3-4-5, 5-12-13, 8-15-17.', topicId: 'quant-geometry' },
  { id: 'f-geo-2', category: 'Geometry', title: '2D Areas', latex: '\\triangle = \\tfrac{1}{2}bh,\\; \\text{Rect}=lb,\\; \\text{Circle}=\\pi r^2,\\; \\text{Trap}=\\tfrac{1}{2}(a+b)h', tip: 'r = 7 → C = 44, Area = 154.', topicId: 'quant-geometry' },

  // 12. Mensuration Formulas
  { id: 'f-men-1', category: 'Mensuration (3D)', title: 'Cube & Cuboid', latex: 'V_{\\text{cube}}=a^3,\\; TSA=6a^2,\\quad V_{\\text{cuboid}}=lbh', tip: 'Melting/recasting always preserves Volume.', topicId: 'quant-geometry' },
  { id: 'f-men-2', category: 'Mensuration (3D)', title: 'Cylinder, Cone & Sphere', latex: 'V_{\\text{cyl}}=\\pi r^2 h,\\; V_{\\text{cone}}=\\tfrac{1}{3}\\pi r^2 h,\\; V_{\\text{sph}}=\\tfrac{4}{3}\\pi r^3', tip: 'A cone holds 1/3 of a cylinder with same r and h.', topicId: 'quant-geometry' },

  // 13. Reasoning Patterns
  { id: 'f-lr-1', category: 'Reasoning Patterns', title: 'Clock Hands Angle', latex: '\\theta = |30H - 5.5M|,\\qquad \\text{Mirror} = 11:60 - \\text{Time}', tip: 'If θ > 180°, return 360° − θ.', topicId: 'lr-other-topics' },
  { id: 'f-lr-2', category: 'Reasoning Patterns', title: 'Ranking Total Formula', latex: '\\text{Total} = L + R - 1', tip: 'Subtract 1 to avoid double counting.', topicId: 'lr-ranking-order' },
  { id: 'f-lr-3', category: 'Reasoning Patterns', title: 'Shortest Direction Distance', latex: 'd = \\sqrt{(N-S)^2 + (E-W)^2}', tip: 'Right turn = 90° CW; Left = 90° ACW.', topicId: 'lr-direction-distance' },
  { id: 'f-lr-4', category: 'Reasoning Patterns', title: 'EJOTY & Opposite Letters', latex: 'E=5,\\; J=10,\\; O=15,\\; T=20,\\; Y=25,\\quad \\text{Opp Sum}=27', tip: 'A↔Z, B↔Y, …, M↔N.', topicId: 'lr-coding-decoding' },

  // 14. Mental Calculation Tricks
  { id: 'f-mm-1', category: 'Mental Math Tricks', title: 'Square Ending in 5', latex: '(\\overline{n5})^2 = n(n+1)\\,\\vert\\,25', tip: '75² → 7×8=56 → 5625.', topicId: 'tricks-squares' },
  { id: 'f-mm-2', category: 'Mental Math Tricks', title: 'Base-100 Multiplication', latex: '(100-a)(100-b) = (100-a-b)\\,\\vert\\,(ab)', tip: 'Keep right part as 2 digits (e.g., 06).', topicId: 'tricks-vedic' },
  { id: 'f-mm-3', category: 'Mental Math Tricks', title: 'All-From-9 Last-From-10', latex: '1000 - \\overline{abc} = (9-a)(9-b)(10-c)', tip: '1000 − 348 = 652.', topicId: 'tricks-fast-add-sub' }
];

MLForge.aptitude.data.formulaTables = {
  fractionsToPct: [
    ['1/2', '50%'], ['1/3', '33.33%'], ['1/4', '25%'], ['1/5', '20%'],
    ['1/6', '16.67%'], ['1/7', '14.28%'], ['1/8', '12.5%'], ['1/9', '11.11%'],
    ['1/10', '10%'], ['1/11', '9.09%'], ['1/12', '8.33%'], ['1/15', '6.67%'],
    ['2/3', '66.67%'], ['3/4', '75%'], ['3/8', '37.5%'], ['5/8', '62.5%']
  ],
  squares: Array.from({ length: 30 }, (_, i) => [i + 1, (i + 1) ** 2]),
  cubes: Array.from({ length: 20 }, (_, i) => [i + 1, (i + 1) ** 3]),
  primesTo100: [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]
};
