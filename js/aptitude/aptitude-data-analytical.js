/**
 * MLForge Aptitude — Module 5: Analytical and Critical Reasoning (All 13 Lessons)
 * Simple English lessons teaching structured thinking, deductions, arguments, and situational judgement.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

(function () {
  const L = MLForge.aptitude.meta.makeLesson;

  function makeAnalytical(idx, id, title, summary, concept, analogy, ruleName, ruleLatex, bQ, bSteps, bAns, iQ, iSteps, iAns, aQ, aSteps, aAns, mistake, fix, rev) {
    return L({
      id, moduleNumber: 5, lessonNumber: idx, title, readTime: '12 min',
      subtopics: [title],
      summary,
      introduction: `<p><strong>${title}</strong> helps you slow down, separate proven facts from personal opinions, and choose the most logical answer in placement and management tests.</p>`,
      whyLearnIt: '<ul><li>Heavily tested in Deloitte, Accenture, Cognizant, and campus HR/analytical rounds.</li></ul>',
      basicConcepts: [{ subtopic: title, explanation: concept, analogy }],
      formulas: [{ name: ruleName, latex: ruleLatex, variables: [{ sym: 'Evidence', desc: 'Facts written directly in the prompt' }], whyItWorks: 'Prevents jumping to emotional or unsupported conclusions.' }],
      stepByStep: [{ title: `3-Step Check for ${title}`, steps: ['Separate Facts (proven) from Opinions (assumptions).', 'Reject extreme words (always, never, only, every) unless proven.', 'Pick the choice directly anchored to the passage.'] }],
      solvedExamples: {
        beginner: [{ question: bQ, solutionSteps: bSteps, answer: bAns }],
        intermediate: [{ question: iQ, solutionSteps: iSteps, answer: iAns }],
        advanced: [{ question: aQ, solutionSteps: aSteps, answer: aAns }]
      },
      shortcuts: [{ title: 'Stick to the Text Box', normalMethod: 'Invent imaginary "what-if" stories.', shortcutMethod: 'Treat the short prompt like a sealed box—only use clues inside it.', whenToUse: 'All critical reasoning questions.', example: 'Eliminates out-of-scope traps fast.' }],
      commonMistakes: [{ mistake, whyWrong: 'Breaks strict logical validity.', fix }],
      practiceQuestionIds: [`q-ar-${idx}`],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative analytical-style', difficulty: 'Intermediate', question: iQ, options: [iAns, 'Insufficient evidence to conclude', 'Always reject the premise', 'None of these'], correctAnswer: 0, explanation: iSteps.join(' ') }],
      quickRevision: rev
    });
  }

  MLForge.aptitude.data.analytical = [
    makeAnalytical(1, 'ar-critical-thinking', 'Critical Thinking Basics', 'Question claims calmly using facts, evidence, and clear logic.',
      'Critical thinking simply means asking <em>"How do we know this is true?"</em> before accepting any claim.', 'Like checking product reviews before buying a phone instead of trusting one flashy ad.',
      'Fact vs Opinion Test', '\\text{Fact} = \\text{Verifiable} \\quad|\\quad \\text{Opinion} = \\text{Personal Belief}',
      'Claim: "City A has 2 million residents." Fact or opinion?', ['Can be measured by a census.'], 'Fact',
      'Claim: "This movie is the greatest ever made." Fact or opinion?', ['Depends on personal taste, not measurement.'], 'Opinion',
      'Why avoid jumping straight to correlation = causation?', ['Two things happening together may share a hidden third cause.'], 'Ask for evidence of a direct link first',
      'Accepting confident-sounding opinions as facts.', 'Look for measurable proof vs emotional words.', ['Check source & evidence.', 'Separate facts from feelings.']),

    makeAnalytical(2, 'ar-logical-deductions', 'Logical Deductions', 'Draw guaranteed conclusions from fixed rules and facts.',
      'A deduction is 100% certain IF the starting rules are true. Example: If P → Q and P is true, then Q MUST be true.', 'If every ticket holder enters the hall and Ravi holds a ticket, Ravi can enter.',
      'If-Then Rule (Modus Ponens)', '(P \\rightarrow Q) \\land P \\implies Q \\quad|\\quad (P \\rightarrow Q) \\land \\neg Q \\implies \\neg P',
      'Rule: If it rains, ground gets wet. It is raining. Deduction?', ['P is true → Q must be true.'], 'The ground gets wet',
      'Rule: If it rains, ground gets wet. Ground is DRY. Deduction?', ['Contrapositive: ¬Q ⇒ ¬P.'], 'It did NOT rain',
      'Rule: If it rains, ground gets wet. Ground is WET. Did it definitely rain?', ['Someone could have watered the garden! (Affirming the consequent is FALSE.)'], 'Cannot be determined',
      'Reversing "If P then Q" into "If Q then P".', 'Use the contrapositive: "If NOT Q then NOT P".', ['P → Q gives ¬Q → ¬P.', 'Never assume Q → P.']),

    makeAnalytical(3, 'ar-assumptions', 'Identifying Assumptions', 'Spot the hidden unstated belief a speaker relies on.',
      'An assumption is the invisible bridge connecting what someone knows to what they say or advise.', 'Saying "Wear a jacket" assumes "It is cold outside."',
      'Negation Check', '\\text{Negate candidate} \\rightarrow \\text{Breaks argument?} \\Rightarrow \\text{Valid Assumption}',
      '"Use recycled bags to reduce plastic waste." Hidden assumption?', ['If recycled bags did NOT reduce waste, the advice collapses.'], 'Recycled bags help reduce plastic waste',
      '"Study this book to pass the aptitude test." Hidden assumption?', ['The book contains relevant material that helps students pass.'], 'The book prepares candidates effectively',
      '"Hire 2 more testers to cut bug reports." Hidden assumption?', ['More testers will actually catch bugs before release.'], 'Testers improve pre-release bug detection',
      'Confusing a possible outcome with a required hidden assumption.', 'Always run the Negation Test.', ['Assumptions are unstated & necessary.']),

    makeAnalytical(4, 'ar-conclusions', 'Identifying Conclusions', 'Find the final claim that follows strictly from given facts.',
      'A conclusion summarizes what the premises PROVE—without adding brand-new facts.', 'Premises are clues; the conclusion is the verdict supported by those clues.',
      'Proof Rule', '\\text{Premises} \\models \\text{Conclusion (no new unproven claims)}',
      'Facts: All team leads know SQL. Asha is a team lead. Conclusion?', ['Direct match.'], 'Asha knows SQL',
      'Facts: Sales dropped in Q2 after a price hike. Conclusion?', ['Safe conclusion notes the drop followed the hike—do not claim it was the ONLY cause.'], 'The drop occurred following the price hike',
      'Facts: Most coders prefer dark mode. Sam is a coder. Definite conclusion?', ['"Most" does NOT mean "All"!'], 'No definite conclusion about Sam alone',
      'Treating "most/some" as "all".', 'Respect qualifiers: some, most, may, often.', ['Only accept what premises guarantee.']),

    makeAnalytical(5, 'ar-strengthen', 'Strengthening Arguments', 'Choose new evidence that makes a claim much more believable.',
      'A strengthener plugs a gap or removes an alternative explanation supporting the author’s conclusion.', 'Like adding a clear CCTV clip to back up a witness.',
      'Strengthen Formula', '\\text{Evidence} \\uparrow \\text{Link between Premise \\& Conclusion}',
      'Claim: "Online classes improve quiz scores." What strengthens it?', ['Controlled comparison showing higher scores with online classes.'], 'Students using online classes scored 15% higher on the same exam',
      'Claim: "New bike lanes cut traffic." What strengthens it?', ['Data showing car travel times improved after lanes opened.'], 'Average rush-hour commute dropped by 18% after installation',
      'Claim: "Company X grew due to its new ad campaign." What strengthens it?', ['Ruling out other causes like discounts or competitor shutdowns.'], 'Prices and competitor activity stayed unchanged during the campaign',
      'Picking irrelevant positive facts that ignore the specific claim.', 'Check the link between cause and conclusion.', ['Rule out alternate explanations to strengthen.']),

    makeAnalytical(6, 'ar-weaken', 'Weakening Arguments', 'Spot the counter-fact that breaks or weakens an argument.',
      'A weakener exposes a hidden flaw, shows the reverse happened, or offers a stronger alternate cause.', 'Claim: "Ice cream causes sunburns because both peak in July." Weakener: Summer heat causes both!',
      'Weakener Check', '\\text{Alternate Cause} \\;\\text{or}\\; \\text{Counter-Example} \\Rightarrow \\text{Weakens}',
      'Claim: "Free coffee doubled productivity." What weakens it?', ['Finding another change made the same week.'], 'A new faster software tool launched the exact same week',
      'Claim: "All top scorers studied 8 hours daily." What weakens it?', ['One counter-example breaks "all".'], 'Several top scorers studied only 4 hours daily',
      'Claim: "City crime fell due to new cameras." What weakens it?', ['Show crime fell equally in cities without cameras.'], 'Neighboring cities with no cameras saw the exact same drop',
      'Picking a statement that merely adds unrelated negativity.', 'Attack the core causal link directly.', ['One counter-example breaks "all/never".']),

    makeAnalytical(7, 'ar-evaluating-args', 'Evaluating Arguments', 'Tell Strong practical arguments apart from Weak vague ones.',
      'Evaluate strength by logic, facts, and real impact—NOT whether you personally agree with Yes or No!', 'A strong argument addresses a real benefit or harm directly.',
      'Strong vs Weak', '\\text{Strong} = \\text{Relevant + Specific + Practical}',
      'Issue: Should schools teach basic finance? Arg: "Yes, money skills help adults avoid debt." Strong/Weak?', ['Direct practical benefit.'], 'Strong argument',
      'Issue: Should exams go digital? Arg: "Yes, because my cousin likes tablets." Strong/Weak?', ['Personal anecdote = weak.'], 'Weak argument',
      'Issue: Should plastic bottles be banned? Arg: "No, without reusable alternatives, clean water access could suffer." Strong/Weak?', ['Identifies real practical risk.'], 'Strong argument',
      'Judging Yes/No by emotion instead of reason quality.', 'Judge the REASON, ignore personal preference.', ['Strong arguments can be Yes OR No.']),

    makeAnalytical(8, 'ar-cause-effect', 'Cause and Effect', 'Tell which event triggered the other—or if both share a common cause.',
      'The <strong>Cause</strong> always happens BEFORE the <strong>Effect</strong>. Sometimes two events have an independent third cause (like rain causing both wet roads AND traffic jams).', 'Lightning (cause) → Thunder (effect).',
      'Time Order Test', '\\text{Cause precedes Effect};\\; \\text{Shared Cause?} \\Rightarrow \\text{Independent Effects}',
      '(I) Heavy rainfall occurred overnight. (II) Roads flooded this morning.', ['I happened first and directly caused II.'], 'I is the cause, II is the effect',
      '(I) Power outage hit the office. (II) Laptop batteries ran low.', ['Power cut caused batteries to drain.'], 'I is the cause, II is the effect',
      '(I) Umbrella sales jumped. (II) Flights delayed due to storms.', ['Both triggered by a common weather event (storm/rain).'], 'Both are effects of a common cause',
      'Confusing two co-occurring effects as causing each other.', 'Always ask: "Could A physically create B?"', ['Check time order and hidden common cause.']),

    makeAnalytical(9, 'ar-decision-making', 'Decision Making', 'Apply strict eligibility checklists without skipping exceptions.',
      'Decision-making problems give a list of criteria (age ≥ 21, degree = CS, experience ≥ 2 yrs) plus exception rules, and ask whether a candidate qualifies.', 'Just like an HR resume filter with clear checkboxes!',
      'Checklist Rule', '\\text{Pass ALL criteria} \\;(\\text{or exact Exception}) \\Rightarrow \\text{Select}',
      'Need age ≥ 21 AND score ≥ 60%. Maya: age 22, score 65%. Decision?', ['Passes both.'], 'Selected',
      'Need score ≥ 60%, exception: score ≥ 55% + internship → refer to manager. Raj: 57% + internship.', ['Fails base rule, hits exact exception.'], 'Refer to manager',
      'Missing age clue for a candidate who meets all other criteria.', ['Cannot verify age ≥ 21.'], 'Data inadequate',
      'Skipping one tiny rule or exception note.', 'Tick a mini table for every single criterion!', ['Write ✓ / ✗ / ? next to each rule.']),

    makeAnalytical(10, 'ar-situational', 'Situational Judgement', 'Choose calm, ethical, team-first workplace responses.',
      'Situational Judgement Tests (SJTs) ask how you would handle a conflict, missed deadline, or mistake at work.', 'Think: polite, honest, proactive, solution-focused!',
      'SJT Golden Compass', '\\text{Listen} \\rightarrow \\text{Verify Facts} \\rightarrow \\text{Solve Collaboratively}',
      'You spot a small typo right before a team demo. Best action?', ['Quietly fix it and inform the lead calmly.'], 'Fix it promptly and briefly inform your team lead',
      'A teammate missed a deadline. Best response?', ['Blaming them publicly hurts the team; offer help and realign schedule.'], 'Talk privately to understand the blocker and plan recovery together',
      'A client requests something violating policy. Best response?', ['Never break policy secretly; escalate politely with safe alternatives.'], 'Politely decline per policy and suggest an approved alternative',
      'Choosing aggressive, blaming, or silent avoidance answers.', 'Pick calm, transparent, constructive actions.', ['Integrity + teamwork + clear communication win.']),

    makeAnalytical(11, 'ar-analytical-puzzles', 'Analytical Puzzles', 'Combine clues across categories using elimination grids.',
      'Analytical puzzles link people, colors, cities, and hobbies. Crossing out impossible pairs in a grid makes the single right match pop out!', 'Like playing mini-Sudoku with labels.',
      'Elimination Rule', '\\text{Cross out impossible cells } (\\times) \\text{ until one } (\\checkmark) \\text{ remains per row/col}',
      '3 friends (A,B,C) like 3 colors (Red,Blue,Green). A dislikes Red. B loves Green. What does A like?', ['B = Green, so A can be Blue or Red. A dislikes Red → A = Blue!'], 'Blue',
      'Continuing above: what color is left for C?', ['Red is the only color left.'], 'Red',
      'Whenever one row gets a ✓, mark × across its rest of row AND column.', ['Unique 1-to-1 matching prevents repeats.'], 'Lock ✓ and clear its row & column immediately',
      'Forgetting to eliminate used items from other rows.', 'Always put × in the matching row & column right after placing ✓.', ['Use ✓ for YES, × for NO.']),

    makeAnalytical(12, 'ar-pattern-recognition', 'Pattern Recognition', 'Spot hidden visual, numeric, and rule-based patterns quickly.',
      'Pattern recognition finds repeating cycles, symmetry, step changes, or groupings inside unfamiliar problems.', 'A detective notices the repeating clue before guessing.',
      'Scan Order', '\\text{Shape/Size} \\rightarrow \\text{Rotation/Flip} \\rightarrow \\text{Count} \\rightarrow \\text{Arithmetic Rule}',
      'Sequence rotates an arrow 90° CW: ↑ → ↓ ?', ['Next 90° CW from ↓ is ←.'], '←',
      'Number pairs: (2,5), (3,10), (4,17), (5, ?)', ['Rule: n² + 1 → 5² + 1 = 26.'], '26',
      'Matrix row: 2, 3, 6 | 4, 5, 20 | 3, 7, ?', ['Col 1 × Col 2 = Col 3 → 3 × 7 = 21.'], '21',
      'Locking onto your first weak guess without checking all rows.', 'Verify the rule holds on ALL given examples!', ['Test your rule on every item before picking.']),

    makeAnalytical(13, 'ar-problem-solving', 'Problem-Solving Techniques', 'Break intimidating word problems into small solvable chunks.',
      'Big scary aptitude problems are almost always 2–3 tiny easy problems glued together. Slice them up!', 'You eat a pizza one slice at a time, never whole.',
      '4-Step Solve Framework', '\\text{Understand} \\rightarrow \\text{Break Down} \\rightarrow \\text{Solve} \\rightarrow \\text{Sanity Check}',
      'Should a distance answer ever be negative?', ['No—distances are non-negative.'], 'No, sanity check caught a sign error',
      'If a problem mentions "first half" and "second half", how do you simplify?', ['Solve each half separately, then combine totals.'], 'Split into Part 1 and Part 2',
      'Why plug your answer back into the word problem?', ['Confirms it satisfies every single sentence in 5 seconds!'], 'Guarantees zero silly slips',
      'Jumping straight into equations without reading the last line.', 'Underline exactly what is asked BEFORE writing step 1.', ['Read → Split → Compute → Verify.'])
  ];
})();
