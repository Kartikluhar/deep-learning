/**
 * MLForge Aptitude — Module 3: Verbal Ability and English (All 4 Topics, 39 Subtopics)
 * Simple, everyday English explanations with clear tables, examples, and rules.
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};
window.MLForge.aptitude.data = window.MLForge.aptitude.data || {};

(function () {
  const L = MLForge.aptitude.meta.makeLesson;

  MLForge.aptitude.data.verbal = [
    L({
      id: 'vb-grammar', moduleNumber: 3, lessonNumber: 1, title: 'Grammar', readTime: '30 min',
      subtopics: ['Parts of Speech', 'Nouns', 'Pronouns', 'Verbs', 'Adjectives', 'Adverbs', 'Prepositions', 'Conjunctions', 'Articles', 'Tenses', 'Subject-Verb Agreement', 'Active and Passive Voice', 'Direct and Indirect Speech', 'Conditional Sentences', 'Modals', 'Sentence Structure'],
      summary: 'Master all 16 core English grammar areas in plain, everyday language for placement tests.',
      introduction: '<p>Good <strong>grammar</strong> simply means putting words in the right order so every sentence sounds clear and correct. You do NOT need to memorize giant rulebooks—a few golden rules handle 85% of aptitude grammar questions!</p>',
      whyLearnIt: '<ul><li>Directly tested in Error Detection, Sentence Correction, and Fill-in-the-Blanks.</li><li>Helps you write clean emails and speak clearly in HR interviews.</li></ul>',
      basicConcepts: [
        { subtopic: 'Parts of Speech (Nouns, Pronouns, Verbs, Adjectives, Adverbs, Prepositions, Conjunctions)', explanation: '<strong>Noun:</strong> naming word (book, Maya). <strong>Pronoun:</strong> replaces a noun (he, she, they). <strong>Verb:</strong> action/state (run, is). <strong>Adjective:</strong> describes a noun (<em>tall</em> boy). <strong>Adverb:</strong> describes a verb/adjective (runs <em>quickly</em>). <strong>Preposition:</strong> position/time link (<em>in, on, at, between, among</em>). <strong>Conjunction:</strong> joins ideas (<em>and, but, because, although</em>).', analogy: 'Every word has one clear job inside a sentence team.' },
        { subtopic: 'Articles (a, an, the)', explanation: 'Use <strong>an</strong> before a vowel <em>SOUND</em> (an apple, <em>an hour</em>, <em>an honest man</em>), NOT just a vowel letter (<em>a university</em> starts with "yu" sound!). Use <strong>the</strong> for specific or unique items (the sun, the book we bought).', analogy: 'Always trust your EARS, not just your eyes, when choosing a vs an!' },
        { subtopic: 'Tenses', explanation: 'Three time zones—<strong>Past, Present, Future</strong>—each with Simple, Continuous (ing), Perfect (has/have/had + V3), and Perfect Continuous. Match time clues: "yesterday/ago" → Simple Past; "since/for" → Perfect Continuous; "every day" → Simple Present.', analogy: 'Tenses are time-stamps telling listeners WHEN the action happened.' },
        { subtopic: 'Subject-Verb Agreement', explanation: 'Singular subject → singular verb (He <strong>goes</strong>). Plural subject → plural verb (They <strong>go</strong>). Words like <strong>Each, Every, Either, Neither, Everyone, News, Mathematics</strong> take a <strong>singular</strong> verb! With "Either…or / Neither…nor", match the verb to the <em>nearest</em> subject.', analogy: 'Strip away middle phrases ("along with", "of the students") to spot the real boss noun!' },
        { subtopic: 'Active and Passive Voice', explanation: '<strong>Active:</strong> Doer acts ("Ravi wrote the letter"). <strong>Passive:</strong> Receiver comes first ("The letter <em>was written by</em> Ravi"). Tense stays the same; always use <strong>be + V3</strong> (past participle).', analogy: 'Active shines a spotlight on WHO did it; Passive shines it on WHAT happened.' },
        { subtopic: 'Direct and Indirect Speech', explanation: 'Indirect speech removes quotation marks and usually shifts tense one step back into the past (is → was, will → would, can → could) when the reporting verb is past ("said").', analogy: 'Retelling a friend’s message later in your own words.' },
        { subtopic: 'Conditional Sentences & Modals', explanation: '<strong>Type 1 (real):</strong> If it rains, I <em>will</em> stay. <strong>Type 2 (imaginary):</strong> If I <em>were</em> you, I would study. <strong>Type 3 (past regret):</strong> If he <em>had</em> studied, he <em>would have</em> passed. <strong>Modals:</strong> can, could, may, might, must, should (always followed by base verb V1!).', analogy: 'Never write "must to go" or "should went"—modals take plain V1.' },
        { subtopic: 'Sentence Structure', explanation: 'A complete sentence needs a Subject + Verb + complete thought. Avoid comma splices (joining two full sentences with only a comma) and keep parallel form ("likes reading, swimming, and <em>jogging</em>").', analogy: 'Items in a list should wear matching uniforms.' }
      ],
      formulas: [
        { name: 'Since vs For Rule', latex: '\\text{SINCE} = \\text{Exact start point (2020, Monday)} \\quad|\\quad \\text{FOR} = \\text{Duration (3 hours, 5 years)}', variables: [{ sym: 'Since/For', desc: 'Classic exam fill-in-the-blank pair' }], whyItWorks: 'Point on a clock = since; length of time = for.' },
        { name: 'Between vs Among', latex: '\\text{BETWEEN} = \\text{2 items} \\quad|\\quad \\text{AMONG} = \\text{3 or more items}', variables: [{ sym: 'Count', desc: 'Check how many nouns share the action' }], whyItWorks: 'Quick visual rule for preposition error checks.' }
      ],
      stepByStep: [{ title: 'How to Check Subject-Verb Agreement Quickly', steps: ['Cross out extra phrases between commas or starting with "of / along with / together with".', 'Check if the real subject is singular (1) or plural (2+).', 'Match: singular noun takes verb+s (is, was, has, goes); plural takes base verb (are, were, have, go).'] }],
      solvedExamples: {
        beginner: [
          { question: 'Choose the right article: He is ___ honest officer.', solutionSteps: ['"Honest" begins with a silent h, so it sounds like "onest" (vowel sound!).', 'Use "an".'], answer: 'an' },
          { question: 'Fix: "Each of the students have a laptop."', solutionSteps: ['Real subject is "Each" (singular), NOT "students".', 'Change "have" to "has".'], answer: 'Each of the students has a laptop.' }
        ],
        intermediate: [
          { question: 'Convert to passive: "The team completed the project."', solutionSteps: ['Simple past active → was/were + V3.', 'Object "The project" becomes subject (singular → was).'], answer: 'The project was completed by the team.' },
          { question: 'Choose: She has been studying ___ 6 AM.', solutionSteps: ['6 AM is an exact starting time, not a duration → use "since".'], answer: 'since' }
        ],
        advanced: [
          { question: 'Fix the conditional: "If I would have known, I would help you."', solutionSteps: ['Type 3 past regret: If + had + V3, ... would have + V3.'], answer: 'If I had known, I would have helped you.' }
        ]
      },
      shortcuts: [{ title: 'Parallelism Check for Lists', normalMethod: 'Guess which sounds nicer.', shortcutMethod: 'Check that every item after "and / or" shares the exact same ending (-ing, to+verb, or noun).', whenToUse: 'Sentence correction questions.', example: '"She enjoys dancing, singing, and to paint" → fix to "painting".' }],
      commonMistakes: [
        { mistake: 'Using "although ... but" together.', whyWrong: 'Both words show contrast—double contrast is wrong in English!', fix: 'Use "Although X, Y" OR "X, but Y" (never both).' },
        { mistake: 'Using "did + past tense" (e.g., "did not went").', whyWrong: '"did" already carries the past tense.', fix: 'Always follow did/does/do with base V1: "did not go".' }
      ],
      practiceQuestionIds: ['q-vb-g1', 'q-vb-g2', 'q-vb-g3', 'q-vb-g4', 'q-vb-g5'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'Spot the error: "Neither the manager (A) / nor the employees (B) / was ready for the audit (C) / No error (D)."', options: ['A', 'B', 'C', 'D'], correctAnswer: 2, explanation: 'With "Neither…nor", the verb agrees with the nearest subject ("employees", plural). Change "was" to "were".' }],
      quickRevision: ['Trust SOUND for a/an (an hour, a university).', 'Each/Every/Everyone/News take SINGULAR verbs.', 'Since = start point; For = duration. Between = 2; Among = 3+.', 'After did/does/do and modals, ALWAYS use base verb V1.']
    }),

    L({
      id: 'vb-vocabulary', moduleNumber: 3, lessonNumber: 2, title: 'Vocabulary', readTime: '22 min',
      subtopics: ['Synonyms', 'Antonyms', 'Homophones', 'Homonyms', 'One-Word Substitution', 'Idioms and Phrases', 'Commonly Confused Words', 'Prefixes and Suffixes', 'Word Usage'],
      summary: 'Grow exam vocabulary smartly using prefixes, suffixes, root words, idioms, and commonly confused pairs.',
      introduction: '<p>You don’t need to memorize a giant dictionary to ace <strong>Vocabulary</strong>. Learning common word parts (prefixes & suffixes) lets you guess the meaning of brand-new words like a detective!</p>',
      whyLearnIt: '<ul><li>Direct marks in synonyms, antonyms, idioms, and fill-in-the-blanks.</li></ul>',
      basicConcepts: [
        { subtopic: 'Synonyms & Antonyms', explanation: '<strong>Synonyms</strong> share similar meanings (Happy ↔ Joyful). <strong>Antonyms</strong> have opposite meanings (Expand ↔ Shrink). Check the <em>positive/negative tone</em> of the word to eliminate wrong options fast!', analogy: 'Even if you don’t know "benevolent", "bene-" means GOOD (+), so its antonym must be negative (−).' },
        { subtopic: 'Homophones & Homonyms', explanation: '<strong>Homophones</strong> sound alike but differ in spelling/meaning (there/their/they’re, piece/peace). <strong>Homonyms</strong> share the same spelling with two meanings (bat = animal / cricket bat; bank = river / money).', analogy: 'Phone = sound (homo-phone = same sound).' },
        { subtopic: 'One-Word Substitution', explanation: 'Replacing a phrase with one crisp word. E.g., "One who loves books" = <strong>Bibliophile</strong>; "Fear of heights" = <strong>Acrophobia</strong>; "Handwriting that cannot be read" = <strong>Illegible</strong>.', analogy: 'Shortcut words for long descriptions.' },
        { subtopic: 'Idioms and Phrases', explanation: 'Expressions whose real meaning differs from literal words: <em>Break the ice</em> (start friendly talk), <em>Piece of cake</em> (very easy), <em>Once in a blue moon</em> (very rarely), <em>Burn the midnight oil</em> (study late).', analogy: 'Always read the figurative meaning, not the literal picture.' },
        { subtopic: 'Commonly Confused Words', explanation: '<strong>Affect</strong> (verb = change) vs <strong>Effect</strong> (noun = result). <strong>Accept</strong> (receive) vs <strong>Except</strong> (leave out). <strong>Principal</strong> (head/money) vs <strong>Principle</strong> (rule/belief). <strong>Loose</strong> (not tight) vs <strong>Lose</strong> (misplace).', analogy: 'R = Result (Effect is a noun); A = Action (Affect is a verb).' },
        { subtopic: 'Prefixes & Suffixes', explanation: '<strong>Prefixes</strong> go in front (un-, dis-, in-, mis- = NOT/wrong; pre- = before; re- = again; mal- = bad; bene- = good). <strong>Suffixes</strong> go at the end (-able = can be; -less = without; -logy = study of; -phobia = fear of).', analogy: 'Word parts act like modular blocks: un + break + able = cannot be broken.' }
      ],
      formulas: [{ name: 'Tone Elimination Method', latex: '\\text{Word (+)} \\implies \\text{Synonym is (+), Antonym is (−)}', variables: [{ sym: '+ / −', desc: 'Positive vs negative feeling' }], whyItWorks: 'Eliminates 2–3 options even when a word is unfamiliar.' }],
      stepByStep: [{ title: 'Guessing Any Unknown Word', steps: ['Split off prefixes (un-, mal-, pre-) and suffixes (-less, -ful).', 'Read the surrounding sentence for clue words ("but", "however", "similarly").', 'Tag the word as positive (+), negative (−), or neutral and eliminate misfits.'] }],
      solvedExamples: {
        beginner: [{ question: 'Choose the right word: Regular exercise has a good ___ on health. (affect / effect)', solutionSteps: ['After "a good ___" we need a NOUN (result). Effect is the noun!'], answer: 'effect' }],
        intermediate: [{ question: 'What does the idiom "hit the nail on the head" mean?', solutionSteps: ['Literal image: exact strike. Figurative meaning: describe a problem or answer with exact accuracy.'], answer: 'Say or do the exact right thing' }],
        advanced: [{ question: 'Using roots, guess the meaning of "philanthropist".', solutionSteps: ['"phil" = love, "anthrop" = humankind, "-ist" = person → one who loves and helps humankind.'], answer: 'A person who helps others (often through charity)' }]
      },
      shortcuts: [{ title: 'Prefix Charge Check', normalMethod: 'Guess blindly on synonyms/antonyms.', shortcutMethod: 'mal/mis/dis/anti = (−) | bene/eu/pro = (+).', whenToUse: 'Tough vocab MCQs.', example: 'Malicious (−) pairs with Harmful (−), never Kind (+).' }],
      commonMistakes: [{ mistake: 'Picking a synonym when the question asked for an ANTONYM.', whyWrong: 'Exams place a synonym right in Option A as a trap!', fix: 'Circle the word ANTONYM/OPPOSITE before reading options.' }],
      practiceQuestionIds: ['q-vb-v1', 'q-vb-v2', 'q-vb-v3', 'q-vb-v4'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Beginner', question: 'One word for "a person who looks at the bright side of things":', options: ['Pessimist', 'Optimist', 'Fatalist', 'Realist'], correctAnswer: 1, explanation: 'Optimist expects good outcomes; Pessimist expects bad ones.' }],
      quickRevision: ['Affect = verb (Action); Effect = noun (Result).', 'Principal = head/main; Principle = rule.', 'Read whether the question asks Synonym or Antonym twice!']
    }),

    L({
      id: 'vb-reading-comp', moduleNumber: 3, lessonNumber: 3, title: 'Reading and Comprehension', readTime: '18 min',
      subtopics: ['Reading Comprehension', 'Main Idea Identification', 'Supporting Details', 'Inference-Based Questions', "Author's Tone", 'Vocabulary in Context'],
      summary: 'Read passages faster and answer main idea, detail, inference, tone, and context-vocab questions accurately.',
      introduction: '<p><strong>Reading Comprehension (RC)</strong> gives you a short passage and checks how well you understood it. The secret is active reading—look for the <strong>main point</strong> first, not tiny numbers.</p>',
      whyLearnIt: '<ul><li>Usually carries 4–6 connected marks per placement exam.</li></ul>',
      basicConcepts: [
        { subtopic: 'Main Idea Identification', explanation: 'Ask: "If I had to explain this passage in ONE sentence to a friend, what would I say?" Check the first and last sentences closely.', analogy: 'The main idea is the umbrella that covers every paragraph underneath.' },
        { subtopic: 'Supporting Details', explanation: 'Facts, numbers, and examples directly written inside the passage. Scan quickly using keywords from the question.', analogy: 'Details are the pillars holding up the main idea roof.' },
        { subtopic: 'Inference-Based Questions', explanation: 'An <strong>inference</strong> is a small, safe conclusion proved by the passage—NOT a wild guess from outside knowledge.', analogy: 'Text says "Streets are wet and people hold umbrellas" → safe inference: it rained recently.' },
        { subtopic: "Author's Tone", explanation: 'Is the writer calm and factual (<strong>objective/informative</strong>), unhappy (<strong>critical</strong>), hopeful (<strong>optimistic</strong>), or mocking (<strong>sarcastic</strong>)? Watch adjectives!', analogy: 'Listen for the mood behind the writer’s word choices.' },
        { subtopic: 'Vocabulary in Context', explanation: 'Cover the target word and read the sentence with a blank. Pick the option that fits the <em>sentence’s meaning</em>, not just the dictionary’s #1 meaning!', analogy: '"Run a company" means manage, NOT jog!' }
      ],
      formulas: [{ name: 'RC Golden Strategy', latex: '\\text{Skim First} \\rightarrow \\text{Note Main Idea} \\rightarrow \\text{Verify Every Option in Text}', variables: [{ sym: 'Eliminate', desc: 'Drop options that are Too Extreme, Out of Scope, or Opposite' }], whyItWorks: 'Prevents falling for smart-sounding sentences that never appeared in the passage.' }],
      stepByStep: [{ title: 'How to Tackle Short RC Passages', steps: ['Read the opening and closing sentence of each paragraph carefully.', 'Summarize the author’s goal in 5–8 words.', 'For each question, point to the EXACT line in the text supporting your choice.'] }],
      solvedExamples: {
        beginner: [{ question: 'Passage: "Solar power is clean and never runs out. Though panels cost more upfront, electricity bills fall sharply within a few years." What is the main idea?', solutionSteps: ['Both sentences praise solar energy’s cleanliness and long-term savings despite higher initial cost.'], answer: 'Solar power is a clean, cost-saving long-term energy choice.' }],
        intermediate: [{ question: 'From the same passage, what is the author’s tone?', solutionSteps: ['Uses positive balanced words ("clean", "never runs out", "bills fall sharply") while noting cost fairly.'], answer: 'Positive / Informative' }],
        advanced: [{ question: 'Which can be safely inferred? (A) Everyone has already bought solar panels. (B) Solar panels may save money over several years.', solutionSteps: ['(A) is extreme and unsupported. (B) directly matches "bills fall sharply within a few years".'], answer: '(B)' }]
      },
      shortcuts: [{ title: 'Spot Trap Words', normalMethod: 'Re-read the whole passage 4 times.', shortcutMethod: 'Eliminate choices with "always", "never", "only", "all" unless the passage explicitly says so.', whenToUse: 'Main idea and inference MCQs.', example: 'Usually cuts choices down to 2 instantly.' }],
      commonMistakes: [{ mistake: 'Answering from general knowledge instead of the passage.', whyWrong: 'Only what the passage states/implies counts.', fix: 'Ask: "Which exact sentence proves this?"' }],
      practiceQuestionIds: ['q-vb-rc1', 'q-vb-rc2', 'q-vb-rc3'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'Passage: "Libraries used to hold only paper books, yet today they offer e-books, Wi-Fi, and coding clubs." Best meaning of "yet" here?', options: ['So far', 'However / Even so', 'Therefore', 'Because'], correctAnswer: 1, explanation: '"yet" connects the past role with the contrasting modern role → However.' }],
      quickRevision: ['Main idea = umbrella sentence covering all paragraphs.', 'Inference = small safe deduction strictly from the text.', 'Watch adjectives for Author’s Tone.', 'Always test Vocabulary in Context inside the actual sentence.']
    }),

    L({
      id: 'vb-sentence-skills', moduleNumber: 3, lessonNumber: 4, title: 'Sentence Skills', readTime: '22 min',
      subtopics: ['Sentence Correction', 'Error Detection', 'Sentence Improvement', 'Fill in the Blanks', 'Sentence Completion', 'Para Jumbles', 'Sentence Rearrangement', 'Cloze Test'],
      summary: 'Spot hidden errors, nail fill-in-the-blanks, link Para Jumbles using pronouns/connectors, and solve Cloze tests.',
      introduction: '<p><strong>Sentence Skills</strong> turns grammar and vocabulary into practical editing—fixing broken sentences, filling smart blanks, and arranging scrambled sentences into a smooth paragraph.</p>',
      whyLearnIt: '<ul><li>Accounts for over half of the Verbal Ability section in most campus recruitment exams.</li></ul>',
      basicConcepts: [
        { subtopic: 'Error Detection, Sentence Correction & Improvement', explanation: 'Scan in order: <strong>Subject-Verb → Tense → Pronoun → Preposition → Articles → Parallelism</strong>.', analogy: 'A pilot’s checklist catches errors much faster than reading randomly.' },
        { subtopic: 'Fill in the Blanks & Sentence Completion', explanation: 'Look for <strong>signal words</strong>: same-direction (and, also, similarly, because) vs opposite-direction (but, although, however, yet).', analogy: 'Signal words tell you whether the blank needs a (+) or (−) word.' },
        { subtopic: 'Para Jumbles & Sentence Rearrangement', explanation: 'Find the <strong>opening sentence</strong> first (introduces a full name/topic, never starts with "He/This/However"). Then glue <strong>mandatory pairs</strong>: Full Name → Pronoun (Ravi → He), Cause → Effect, Chronological dates.', analogy: 'Like assembling a train: find the engine (opening) first, then hook linked coaches.' },
        { subtopic: 'Cloze Test', explanation: 'A short paragraph with 4–5 numbered blanks. Read the <strong>entire paragraph once first</strong> to catch its topic and tense before picking any single blank!', analogy: 'Understanding the whole picture makes every missing puzzle piece obvious.' }
      ],
      formulas: [{ name: 'Para Jumble Golden Rule', latex: '\\text{Full Noun} \\rightarrow \\text{Pronoun (He/She/They/It/This)} \\quad|\\quad \\text{Cause} \\rightarrow \\text{Therefore/So}', variables: [{ sym: 'Mandatory Pair', desc: 'Two sentences that MUST stay side by side' }], whyItWorks: 'Pronouns always refer back to someone already introduced.' }],
      stepByStep: [{ title: 'Solving Para Jumbles in 30 Seconds', steps: ['Find the independent opening sentence (no orphan "he", "this", "also", "but").', 'Spot one mandatory pair (e.g., B introduces "Dr. Rao"; D says "He discovered...").', 'Eliminate options that split that mandatory pair or pick a bad opener!'] }],
      solvedExamples: {
        beginner: [{ question: 'Arrange: (P) He then served it hot. (Q) First, Amit boiled the water. (R) Next, he added tea leaves.', solutionSteps: ['Q starts with "First" and gives full name "Amit".', 'R follows with "Next". P ends with "then served".'], answer: 'Q → R → P' }],
        intermediate: [{ question: 'Fill blank: "She was very tired; ___, she finished her assignment on time." (therefore / however)', solutionSteps: ['"tired" (−) contrasts with "finished on time" (+) → opposite connector needed!'], answer: 'however' }],
        advanced: [{ question: 'Arrange: (A) This shift saves millions of liters yearly. (B) The factory upgraded to recycling water. (C) Water scarcity hit the town last summer. (D) In response, local industries sought solutions.', solutionSteps: ['C sets problem → D reacts ("In response") → B gives action ("upgraded") → A refers to it ("This shift").'], answer: 'C → D → B → A' }]
      },
      shortcuts: [{ title: 'Read Choices Backward in Para Jumbles', normalMethod: 'Build full order from scratch.', shortcutMethod: 'Check the first letter of all 4 options first—often only 2 openers make sense!', whenToUse: 'Timed MCQ para jumbles.', example: 'Cuts solving time in half.' }],
      commonMistakes: [{ mistake: 'Starting a Para Jumble with a pronoun ("This", "They", "Such").', whyWrong: 'The reader doesn’t know who/what it refers to yet.', fix: 'Find the sentence that names the topic fully.' }],
      practiceQuestionIds: ['q-vb-ss1', 'q-vb-ss2', 'q-vb-ss3', 'q-vb-ss4'],
      examQuestions: [{ origin: 'exam-style', sourceNote: 'Illustrative placement-style', difficulty: 'Intermediate', question: 'Choose the best filler: "Although the test was tricky, Maya stayed ___ and scored high."', options: ['panicked', 'composed', 'careless', 'absent'], correctAnswer: 1, explanation: '"Although" signals contrast. Opposite of tricky/stressed → composed (calm).' }],
      quickRevision: ['Checklist: Subject-Verb → Tense → Pronoun → Preposition → Parallelism.', 'Para Jumble: find opener (no orphan pronoun) + mandatory pairs.', 'Cloze Test: read the whole story once before answering blanks.']
    })
  ];
})();
