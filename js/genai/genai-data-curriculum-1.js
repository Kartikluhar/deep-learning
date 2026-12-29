/**
 * MLForge AI & Generative AI Curriculum — Part 1 (Modules 1–4)
 * Module 1: Introduction to Artificial Intelligence
 * Module 2: Mathematics and Probability for AI
 * Module 3: Python for AI Development
 * Module 4: Natural Language Processing (NLP)
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};
window.MLForge.genai.data = window.MLForge.genai.data || {};

MLForge.genai.data.curriculumPart1 = [
  // ======================== MODULE 1 ========================
  {
    id: 'genai-m1-foundations',
    moduleNumber: 1,
    lessonNumber: 1,
    level: 'Beginner',
    readTime: '14 min',
    title: 'AI Fundamentals: History, Types & GenAI vs Traditional AI',
    summary: 'Learn what Artificial Intelligence really is, how it evolved from simple rules to Generative AI, and how Narrow AI, AGI, and Super AI differ.',
    topicsCovered: [
      'What is Artificial Intelligence?', 'History and evolution of AI', 'How AI works',
      'AI vs Machine Learning vs Deep Learning', 'Generative AI vs Traditional AI',
      'Narrow AI vs General AI vs Super AI', 'Real-world applications of AI', 'Limitations and challenges of AI'
    ],
    prerequisites: [{ label: 'ML Foundations (AI vs ML vs DL vs DS)', href: '#ml/topic/ml-intro-ai-ml-dl-ds' }],
    checklist: [
      'Explain AI, ML, Deep Learning, and Generative AI in one clear sentence each',
      'Describe how Traditional AI differs from Generative AI',
      'Distinguish Narrow AI, General AI (AGI), and Super AI',
      'List at least 3 real-world AI uses and 3 key limitations'
    ],
    whatIsIt: `
      <p><strong>Artificial Intelligence (AI)</strong> is the field of building computer programs that can perform tasks that normally need human thinking—such as understanding language, recognizing photos, planning routes, playing games, or writing code.</p>
      <ul>
        <li><strong>AI:</strong> The big umbrella—any smart computer behavior, whether from hand-written rules or learning.</li>
        <li><strong>Machine Learning (ML):</strong> A part of AI where computers learn patterns from past data instead of hard-coded rules.</li>
        <li><strong>Deep Learning (DL):</strong> A part of ML using multi-layer neural networks, great for images, audio, and text.</li>
        <li><strong>Generative AI (GenAI):</strong> A part of DL that <em>creates new content</em>—text, images, audio, video, or code—instead of only predicting a label or number.</li>
      </ul>
      <p><strong>Types of AI by Capability:</strong></p>
      <ul>
        <li><strong>Narrow AI (Weak AI):</strong> Built for one specific task (spam filters, GPS routing, chess engines, even today's LLMs). All AI today is Narrow AI.</li>
        <li><strong>General AI (AGI):</strong> Hypothetical AI that can learn and reason across <em>any</em> intellectual task as flexibly as a human.</li>
        <li><strong>Super AI (ASI):</strong> Hypothetical AI that surpasses the smartest humans in every field.</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Modern software teams mix rules, classic ML, and Generative AI in the same product. Knowing which type solves your problem prevents wasted budget and helps you spot hype versus real capability.</p>
    `,
    howItWorks: `
      <ol>
        <li><strong>History &amp; Evolution:</strong>
          <ul>
            <li><em>1950s–1970s (Symbolic AI):</em> Turing Test, early logic programs, hand-written rules.</li>
            <li><em>1980s (Expert Systems):</em> IF-THEN rules written with doctors and engineers.</li>
            <li><em>1990s–2000s (Statistical ML):</em> Spam filters, Decision Trees, SVMs learn from data.</li>
            <li><em>2012–2016 (Deep Learning Boom):</em> GPUs + neural nets master vision and speech.</li>
            <li><em>2017–Present (Transformers &amp; GenAI):</em> Attention unlocked ChatGPT, Gemini, Claude, Diffusion image models, and AI agents.</li>
          </ul>
        </li>
        <li><strong>How AI Works (High Level):</strong> Every AI system takes <em>inputs</em> (data, rules, or goals), processes them with a <em>reasoning method</em> (search, rules, or neural network), and produces an <em>output or action</em> (decision, prediction, or generated content).</li>
      </ol>
    `,
    realWorldExample: `
      <p><strong>Hospital Example:</strong> A <strong>Traditional AI</strong> model looks at an X-ray and outputs <code>"Pneumonia: 87%"</code> (classification). A <strong>Generative AI</strong> assistant reads the doctor's messy voice notes and writes a clean, plain-English discharge summary for the patient. Both are Narrow AI helping the same team!</p>
    `,
    diagramId: 'ai-ml-dl-genai',
    visualHtml: `
      <div class="genai-table-wrap">
        <table class="genai-table">
          <thead><tr><th>Aspect</th><th>Traditional AI / ML</th><th>Generative AI</th></tr></thead>
          <tbody>
            <tr><td><strong>Main Goal</strong></td><td>Classify, predict a number, or choose from fixed options</td><td>Create new text, code, images, audio, or plans</td></tr>
            <tr><td><strong>Example Output</strong></td><td><code>"Spam"</code> or <code>Price = $320k</code></td><td>Full email reply, Python function, product image</td></tr>
            <tr><td><strong>Data Needs</strong></td><td>Often smaller labeled tables</td><td>Massive pretraining datasets + fine-tuning</td></tr>
            <tr><td><strong>Biggest Risk</strong></td><td>Bias or poor accuracy on unseen rows</td><td>Hallucinations (sounding confident when wrong)</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExample: '',
    codeExplanation: [],
    whenToUse: [
      'Use Traditional ML for tabular prediction (fraud score, churn, price) because it is cheaper, faster, and easier to audit.',
      'Use Generative AI for open-ended language, summarization, coding, extraction, and multimodal creation.',
      'Use simple deterministic rules when the logic is exact and never changes (e.g., tax brackets, password length).'
    ],
    advantages: [
      'Automates repetitive cognitive work across healthcare, finance, education, and software.',
      'Scales to millions of users 24/7 with fast response times.',
      'GenAI lowers the barrier to building software, prototypes, and learning tools.'
    ],
    limitations: [
      'Hallucinations and factual mistakes when guessing beyond known data.',
      'High energy, GPU, and API cost for very large models.',
      'Bias inherited from human training data, privacy risks, and lack of true common-sense understanding.'
    ],
    commonMistakes: [
      { mistake: 'Calling every chatbot "AGI".', fix: 'Even frontier LLMs are Narrow AI—they can write great code yet still struggle with novel physical reasoning or persistent real-world goals.' },
      { mistake: 'Using an LLM for math or exact sorting.', fix: 'Pair AI with normal Python code, calculators, and databases for exact operations.' }
    ],
    interviewQuestions: [
      { q: 'What is the difference between Traditional AI and Generative AI?', a: 'Traditional AI analyzes data to predict, classify, or decide (e.g., spam vs not spam). Generative AI learns the underlying distribution of data to produce brand-new content such as text, images, code, or audio.' },
      { q: 'Does AGI exist today?', a: 'No. All deployed systems today are Narrow AI because they lack general, self-directed human-level adaptability across arbitrary new domains.' }
    ],
    practiceQuestions: [
      { q: 'Is an invoice PDF parser that outputs structured JSON Traditional AI or Generative AI?', a: 'Modern LLM-based parsers use Generative AI to extract and format JSON, though older OCR+regex versions are rule-based/traditional AI.' },
      { q: 'Why did the 2017 Transformer paper spark the modern GenAI wave?', a: 'Transformers processed words in parallel using Self-Attention, letting researchers train massive models on huge text datasets far faster than RNNs.' }
    ]
  },
  {
    id: 'genai-m1-rule-expert-kb',
    moduleNumber: 1,
    lessonNumber: 2,
    level: 'Beginner',
    readTime: '11 min',
    title: 'Rule-Based, Expert & Knowledge-Based Systems',
    summary: 'Understand classical symbolic AI: IF-THEN rules, inference engines, knowledge bases, and why modern AI still combines rules with LLMs.',
    topicsCovered: ['Rule-Based Systems', 'Expert Systems', 'Knowledge-Based Systems'],
    prerequisites: [],
    checklist: [
      'Explain the difference between a Knowledge Base and an Inference Engine',
      'Trace forward chaining (data → conclusion) step by step',
      'Recognize when rules beat neural networks in production'
    ],
    whatIsIt: `
      <p>Before machines learned from millions of examples, engineers built smart programs by writing human knowledge directly into software:</p>
      <ul>
        <li><strong>Rule-Based Systems:</strong> Programs made of clear <code>IF condition THEN action</code> rules.</li>
        <li><strong>Knowledge-Based Systems (KBS):</strong> Split the brain into two parts: a <strong>Knowledge Base</strong> (stored facts + rules) and an <strong>Inference Engine</strong> (the logic that combines facts with rules to answer questions).</li>
        <li><strong>Expert Systems:</strong> A famous type of KBS designed to mimic a human specialist—like diagnosing infections (MYCIN) or approving loans.</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Even in the age of LLMs, rules matter! Banks, hospitals, and AI guardrails still use strict rules whenever decisions must be <strong>100% predictable, explainable, and legally auditable</strong>.</p>
    `,
    howItWorks: `
      <ol>
        <li>Store known <strong>facts</strong> (e.g., <code>fever = True</code>, <code>cough = True</code>).</li>
        <li>Store <strong>rules</strong> (e.g., <code>IF fever AND cough THEN suggest_flu_test</code>).</li>
        <li>Run the <strong>Inference Engine</strong>:
          <ul>
            <li><em>Forward chaining:</em> Start from known facts and trigger rules until you find a conclusion.</li>
            <li><em>Backward chaining:</em> Start from a goal (e.g., "Could this be flu?") and check if facts support it.</li>
          </ul>
        </li>
      </ol>
    `,
    realWorldExample: `
      <p><strong>Banking Fraud Guard:</strong> Before calling an ML model, a rule checks: <code>IF transaction_amount &gt; $10,000 AND new_country == True THEN require_OTP</code>. It runs in under 1 millisecond and can be explained clearly to regulators.</p>
    `,
    visualHtml: `
      <div class="genai-table-wrap">
        <table class="genai-table">
          <thead><tr><th>System</th><th>How Knowledge Is Stored</th><th>Best Strength</th><th>Main Weakness</th></tr></thead>
          <tbody>
            <tr><td><strong>Rule-Based</strong></td><td>Simple <code>IF-THEN</code> code</td><td>Predictable &amp; instant</td><td>Breaks on messy edge cases</td></tr>
            <tr><td><strong>Knowledge-Based</strong></td><td>Separate facts + rules graph</td><td>Easy to update facts without rewriting logic</td><td>Hard to encode common sense</td></tr>
            <tr><td><strong>Expert System</strong></td><td>Specialist rules + inference engine</td><td>Clear audit trail ("why?" explanation)</td><td>Expensive to maintain thousands of rules</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeLang: 'python',
    codeExample: `# Tiny Forward-Chaining Expert System for Laptop Troubleshooting
rules = [
    ({"no_power", "charger_light_off"}, "check_wall_outlet"),
    ({"check_wall_outlet", "outlet_works"}, "replace_charger"),
    ({"slow_boot", "disk_full"}, "free_disk_space"),
    ({"no_wifi", "airplane_mode_on"}, "turn_off_airplane_mode"),
]

def run_expert_system(facts):
    known = set(facts)
    conclusions = []
    changed = True
    while changed:
        changed = False
        for conditions, result in rules:
            if conditions.issubset(known) and result not in known:
                known.add(result)
                conclusions.append(result)
                changed = True
    return conclusions

print("Advice:", run_expert_system(["no_power", "charger_light_off", "outlet_works"]))`,
    codeExplanation: [
      { code: 'rules = [(conditions, result), ...]', desc: 'Stores the Knowledge Base as clear IF-THEN pairs.' },
      { code: 'conditions.issubset(known)', desc: 'Checks whether all required symptoms/facts are currently true.' },
      { code: 'while changed:', desc: 'Repeats forward chaining so new facts can trigger follow-up rules (like checking outlet -> replacing charger).' }
    ],
    whenToUse: [
      'Compliance, safety guardrails, tax/billing formulas, and strict business policies.',
      'Combining with LLMs (Neuro-Symbolic AI) so AI stays creative while rules enforce safety.'
    ],
    advantages: ['100% explainable and deterministic', 'Zero training data or GPU needed', 'Very fast execution'],
    limitations: ['Becomes messy as rules grow past hundreds', 'Cannot handle raw pixels, messy speech, or subtle language nuance'],
    commonMistakes: [
      { mistake: 'Hard-coding rules that conflict with each other.', fix: 'Keep rules ordered with clear priority and write unit tests for every rule.' }
    ],
    interviewQuestions: [
      { q: 'What is the difference between forward chaining and backward chaining?', a: 'Forward chaining starts with known facts and applies rules to reach new conclusions (data-driven). Backward chaining starts with a hypothesis/goal and works backward to check if facts prove it (goal-driven).' }
    ],
    practiceQuestions: [
      { q: 'Add a rule to the Python example so "replace_charger" suggests "contact_support" if "under_warranty" is true.', a: 'Add ({"replace_charger", "under_warranty"}, "contact_support") to the rules list.' }
    ]
  },
  {
    id: 'genai-m1-search-algorithms',
    moduleNumber: 1,
    lessonNumber: 3,
    level: 'Beginner',
    readTime: '16 min',
    title: 'AI Search Algorithms: BFS, DFS, A*, Minimax & Alpha-Beta',
    summary: 'See how AI solves mazes, route planning, and board games using State Space Search, BFS, DFS, Heuristics, A*, Minimax, and Alpha-Beta Pruning.',
    topicsCovered: [
      'Search Algorithms in AI', 'State Space Search', 'Breadth-First Search (BFS)',
      'Depth-First Search (DFS)', 'Heuristic Search', 'A* Search Algorithm',
      'Minimax Algorithm', 'Alpha-Beta Pruning'
    ],
    prerequisites: [{ label: 'DSA Graphs & Trees', href: '#dsa/dashboard' }],
    checklist: [
      'Explain states, actions, goal test, and path cost',
      'Compare BFS (queue) vs DFS (stack) vs A* (g + h)',
      'Trace how Alpha-Beta Pruning skips useless branches in Minimax'
    ],
    whatIsIt: `
      <p><strong>State Space Search</strong> treats a problem like a map of all possible situations (<em>states</em>) connected by moves (<em>actions</em>). The AI searches from a <strong>start state</strong> to a <strong>goal state</strong>.</p>
      <ul>
        <li><strong>BFS (Breadth-First Search):</strong> Explores level by level using a Queue (FIFO). Guarantees the fewest-steps path in unweighted graphs.</li>
        <li><strong>DFS (Depth-First Search):</strong> Dives as deep as possible down one path using a Stack (LIFO) or recursion. Uses less memory, but may miss the shortest path.</li>
        <li><strong>Heuristic Search:</strong> Uses a smart guess function <code>h(n)</code> estimating how close node <code>n</code> is to the goal.</li>
        <li><strong>A* Search:</strong> Picks the node minimizing \\(f(n) = g(n) + h(n)\\), where \\(g(n)\\) is cost so far and \\(h(n)\\) is estimated cost remaining.</li>
        <li><strong>Minimax:</strong> Used in two-player games (chess, tic-tac-toe). One player maximizes score (MAX); opponent minimizes score (MIN).</li>
        <li><strong>Alpha-Beta Pruning:</strong> Speeds up Minimax by safely cutting off game branches that cannot beat a move already found.</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Search powers GPS navigation, robotics pathfinding, puzzle solvers, game AI—and even modern <strong>Tree of Thoughts</strong> prompting and planning agents!</p>
    `,
    howItWorks: `
      <ol>
        <li>Define the start state, neighbors (valid moves), and goal check.</li>
        <li>Keep a <strong>frontier</strong> (to explore) and a <strong>visited set</strong> (to avoid loops).</li>
        <li>For <strong>A*</strong>, use a priority queue ordered by <code>f = g + h</code>. If <code>h(n)</code> never overestimates the true remaining cost (<em>admissible heuristic</em>), A* guarantees the optimal shortest path.</li>
        <li>For <strong>Minimax + Alpha-Beta</strong>, track <code>alpha</code> (best MAX guarantee so far) and <code>beta</code> (best MIN guarantee so far). Whenever <code>beta &lt;= alpha</code>, stop exploring that branch!</li>
      </ol>
    `,
    realWorldExample: `
      <p><strong>Google Maps Route:</strong> Blind BFS would check roads equally in every direction (even away from your destination). A* uses straight-line distance as heuristic <code>h(n)</code> so it aims straight toward your city while still tracking exact travel time <code>g(n)</code>.</p>
    `,
    diagramId: 'search-bfs-dfs-astar',
    codeLang: 'python',
    codeExample: `import heapq
from collections import deque

# Simple weighted graph with coordinates for A* heuristic
graph = {
    'S': [('A', 2), ('B', 4)],
    'A': [('C', 2), ('D', 5)],
    'B': [('D', 1)],
    'C': [('G', 3)],
    'D': [('G', 2)],
    'G': []
}
heuristic = {'S': 5, 'A': 4, 'B': 3, 'C': 2, 'D': 2, 'G': 0}

def bfs(start, goal):
    q = deque([(start, [start])])
    seen = {start}
    while q:
        node, path = q.popleft()
        if node == goal:
            return path
        for nxt, _ in graph[node]:
            if nxt not in seen:
                seen.add(nxt)
                q.append((nxt, path + [nxt]))

def a_star(start, goal):
    pq = [(heuristic[start], 0, start, [start])]
    best_g = {start: 0}
    while pq:
        f, g, node, path = heapq.heappop(pq)
        if node == goal:
            return path, g
        for nxt, cost in graph[node]:
            new_g = g + cost
            if new_g < best_g.get(nxt, float('inf')):
                best_g[nxt] = new_g
                heapq.heappush(pq, (new_g + heuristic[nxt], new_g, nxt, path + [nxt]))

print("BFS path (fewest hops):", bfs('S', 'G'))
print("A* path (lowest cost):", a_star('S', 'G'))`,
    codeExplanation: [
      { code: 'deque([(start, [start])])', desc: 'BFS uses a FIFO queue so closer hop-counts are checked first.' },
      { code: 'heapq.heappop(pq)', desc: 'A* always expands the node with the smallest f = g + h.' },
      { code: 'new_g + heuristic[nxt]', desc: 'Combines actual distance traveled (g) with estimated distance left (h).' }
    ],
    whenToUse: [
      'BFS when every step has equal cost and you want the fewest moves.',
      'DFS for maze/puzzle checks or memory-tight tree traversal.',
      'A* when steps have weights (road times) and you have a good heuristic.',
      'Minimax + Alpha-Beta for turn-based adversarial games.'
    ],
    advantages: ['Exact and guaranteed optimal for BFS (unweighted) and A* (admissible heuristic)', 'Alpha-Beta cuts search time dramatically with zero loss in accuracy'],
    limitations: ['State space explodes on huge problems (e.g., Go has too many states for plain Minimax)', 'Needs domain-specific heuristic design'],
    commonMistakes: [
      { mistake: 'Forgetting the visited set in graphs with cycles.', fix: 'Always record visited states (or best known g-cost in A*) to avoid infinite loops.' }
    ],
    interviewQuestions: [
      { q: 'When does A* guarantee the optimal shortest path?', a: 'When the heuristic h(n) is admissible—meaning it never overestimates the true minimum remaining cost to reach the goal.' },
      { q: 'Does Alpha-Beta Pruning change Minimax output?', a: 'No! It always picks the exact same best move while skipping branches that cannot affect the final decision.' }
    ],
    practiceQuestions: [
      { q: 'In the code above, both S->A->C->G and S->B->D->G cost 7. Which heuristic change would prefer S->B->D->G?', a: 'If h(B) is lower than h(A), the priority queue pops B first.' }
    ]
  },

  // ======================== MODULE 2 ========================
  {
    id: 'genai-m2-linear-algebra',
    moduleNumber: 2,
    lessonNumber: 1,
    level: 'Beginner',
    readTime: '15 min',
    title: 'Linear Algebra for Modern AI: Vectors, Matrices & Eigenvalues',
    summary: 'Master the exact linear algebra behind LLMs and embeddings: vectors, matrices, dot products, matrix multiplication, vector spaces, and eigenvalues.',
    topicsCovered: [
      'Linear Algebra Basics', 'Vectors and Matrices', 'Matrix Operations',
      'Dot Product', 'Matrix Multiplication', 'Vector Spaces', 'Eigenvalues and Eigenvectors'
    ],
    prerequisites: [{ label: 'ML Linear Algebra Guide', href: '#ml/topic/ml-math-linear-algebra' }],
    checklist: [
      'Compute a dot product by hand and explain why it measures similarity',
      'Match matrix shapes correctly for multiplication (m×k)(k×n) → (m×n)',
      'Explain eigenvalues and eigenvectors intuitively (stretching directions)'
    ],
    whatIsIt: `
      <p>Every AI model works on numbers arranged in grids:</p>
      <ul>
        <li><strong>Vector:</strong> A 1D list of numbers, like an embedding <code>[0.8, 0.2, -0.5]</code> representing meaning.</li>
        <li><strong>Matrix:</strong> A 2D table of numbers (rows × columns), like neural network weights or a batch of token vectors.</li>
        <li><strong>Dot Product:</strong> Multiply matching items and add them up: \\(a \\cdot b = \\sum a_i b_i\\). High dot product = pointing in the same direction (similar meaning!).</li>
        <li><strong>Matrix Multiplication:</strong> Repeated dot products between rows of matrix A and columns of matrix B. This is what GPUs do billions of times inside Transformers!</li>
        <li><strong>Vector Space:</strong> The geometric "universe" where all vectors of the same size live and can be added or scaled.</li>
        <li><strong>Eigenvalues &amp; Eigenvectors:</strong> When a matrix transforms space, most vectors rotate—but <strong>eigenvectors</strong> keep their direction and only stretch by a factor called the <strong>eigenvalue</strong> (used in PCA and understanding data variance).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Inside Attention, <code>Q @ K.T</code> is matrix multiplication. Inside RAG, cosine similarity is a normalized dot product. Inside LoRA fine-tuning, low-rank matrices shrink giant weight grids. Knowing shapes and dot products removes the magic!</p>
    `,
    howItWorks: `
      <p>For matrix multiplication <code>A @ B</code>, the inner dimensions must match: <code>(m, k) @ (k, n) = (m, n)</code>.</p>
      <p class="genai-math-box">$$a \\cdot b = \\sum_{i=1}^{d} a_i b_i, \\qquad A v = \\lambda v$$</p>
    `,
    realWorldExample: `
      <p><strong>Semantic Search:</strong> Imagine each movie is a 2-number vector <code>[action, romance]</code>. User query <code>[0.9, 0.1]</code> has a high dot product with an action movie <code>[0.8, 0.2]</code> and a low score with a rom-com <code>[0.1, 0.9]</code>.</p>
    `,
    codeLang: 'python',
    codeExample: `import numpy as np

# 1. Token embeddings (2 tokens, 3 dimensions each)
X = np.array([[1.0, 0.5, 0.0],
              [0.0, 1.0, 0.5]])

# 2. Weight matrix (3 -> 2)
W = np.array([[0.2, 0.8],
              [0.5, -0.3],
              [0.1, 0.9]])

# Dot product & Matrix multiplication
sim = np.dot(X[0], X[1])
out = X @ W  # Shape: (2, 3) @ (3, 2) -> (2, 2)

# 3. Eigenvalues / Eigenvectors of a covariance-like matrix
M = np.array([[3.0, 1.0],
              [1.0, 3.0]])
eigvals, eigvecs = np.linalg.eig(M)

print("Dot product similarity:", sim)
print("Projected output shape:", out.shape, "\\n", out)
print("Eigenvalues:", eigvals)`,
    codeExplanation: [
      { code: 'np.dot(X[0], X[1])', desc: 'Measures alignment between the two 3D vectors (0.5 here).' },
      { code: 'X @ W', desc: 'Projects both token vectors into a new 2D space using matrix multiplication.' },
      { code: 'np.linalg.eig(M)', desc: 'Finds the principal stretch factors (eigenvalues 4 and 2) and directions.' }
    ],
    whenToUse: ['Reading Transformer/LLM tensor shapes', 'Debugging shape mismatch errors in PyTorch/NumPy', 'Building embeddings search or PCA'],
    advantages: ['GPUs accelerate matrix multiplication massively in parallel', 'Compact notation describes millions of neuron connections'],
    limitations: ['Large matrix multiplies scale quadratically in sequence length for standard Attention'],
    commonMistakes: [
      { mistake: 'Using element-wise <code>*</code> instead of matrix multiply <code>@</code>.', fix: 'Use <code>@</code> (or <code>np.matmul</code>) for linear layers and attention scores.' }
    ],
    interviewQuestions: [
      { q: 'Why do GPUs shine at LLMs?', a: 'Because LLM layers and attention consist mostly of huge parallel matrix multiplications, which GPUs execute simultaneously across thousands of cores.' }
    ],
    practiceQuestions: [
      { q: 'If matrix A has shape (10, 512) and B has shape (512, 64), what is the shape of A @ B?', a: '(10, 64) — inner 512 cancels out.' }
    ]
  },
  {
    id: 'genai-m2-probability-stats',
    moduleNumber: 2,
    lessonNumber: 2,
    level: 'Beginner',
    readTime: '15 min',
    title: "Probability, Bayes' Theorem, Distributions & Hypothesis Testing",
    summary: 'Understand uncertainty in AI: conditional probability, Bayes theorem, random variables, Normal/Bernoulli/Binomial distributions, summary stats, and A/B testing.',
    topicsCovered: [
      'Probability Fundamentals', 'Conditional Probability', "Bayes' Theorem",
      'Random Variables', 'Probability Distributions', 'Normal Distribution',
      'Bernoulli Distribution', 'Binomial Distribution', 'Mean, Median, Mode and Variance',
      'Statistics Fundamentals', 'Hypothesis Testing'
    ],
    prerequisites: [{ label: 'ML Probability Guide', href: '#ml/topic/ml-math-probability' }],
    checklist: [
      'Compute conditional probability P(A|B) and apply Bayes theorem',
      'Pick between Bernoulli, Binomial, and Normal distributions',
      'Explain mean, median, mode, variance, and p-value in simple English'
    ],
    whatIsIt: `
      <p>LLMs do not output one certain fact—they output <strong>probabilities over every possible next token</strong>.</p>
      <ul>
        <li><strong>Conditional Probability \\(P(A\\mid B)\\):</strong> Chance of A happening <em>given</em> we already know B (like predicting the next word given the prompt!).</li>
        <li><strong>Bayes' Theorem:</strong> Updates your belief when new evidence arrives: \\(P(A\\mid B) = \\frac{P(B\\mid A)P(A)}{P(B)}\\).</li>
        <li><strong>Random Variable:</strong> A variable whose value comes from chance (e.g., whether a user likes an AI answer: 0 or 1).</li>
        <li><strong>Bernoulli Distribution:</strong> One single yes/no trial (e.g., one thumbs-up or thumbs-down).</li>
        <li><strong>Binomial Distribution:</strong> Count of "yes" outcomes across \\(n\\) independent yes/no trials (e.g., 8 correct answers out of 10 quiz prompts).</li>
        <li><strong>Normal (Gaussian) Distribution:</strong> Classic bell curve centered at the mean (common in weight initialization and measurement noise).</li>
        <li><strong>Mean / Median / Mode / Variance:</strong> Average, middle value, most frequent value, and how spread out values are around the mean.</li>
        <li><strong>Hypothesis Testing:</strong> Checking whether an improvement (say, Prompt B scoring higher than Prompt A) is <em>real</em> or just random luck (using a <strong>p-value</strong>, commonly &lt; 0.05).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Every prompt evaluation, A/B test, hallucination check, and LLM next-token prediction depends on probability and statistics.</p>
    `,
    howItWorks: `
      <p class="genai-math-box">$$P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B)}, \\qquad \\text{Var}(X) = \\frac{1}{n}\\sum (x_i - \\mu)^2$$</p>
      <p>In LLM generation, predicting a whole sentence chains conditional probabilities: \\(P(w_1, w_2, w_3) = P(w_1)P(w_2\\mid w_1)P(w_3\\mid w_1, w_2)\\).</p>
    `,
    realWorldExample: `
      <p><strong>Prompt A/B Test:</strong> Prompt A got 70% accuracy on 20 questions; Prompt B got 75%. With only 20 questions, one lucky flip moves accuracy by 5%! Hypothesis testing tells you whether to collect more test cases before declaring a winner.</p>
    `,
    codeLang: 'python',
    codeExample: `import numpy as np

# 1. Bayes' Theorem: Spam filter example
p_spam = 0.20          # 20% of emails are spam
p_free_given_spam = 0.60
p_free_given_ham = 0.05
p_free = (p_free_given_spam * p_spam) + (p_free_given_ham * (1 - p_spam))
p_spam_given_free = (p_free_given_spam * p_spam) / p_free
print(f"P(Spam | contains 'FREE') = {p_spam_given_free:.2%}")

# 2. Summary stats for LLM response latencies (ms)
latencies = np.array([320, 340, 355, 330, 1450])
print("Mean ms:", np.mean(latencies), "| Median ms:", np.median(latencies), "| Std:", round(np.std(latencies), 1))`,
    codeExplanation: [
      { code: 'p_spam_given_free = ...', desc: 'Updates our belief from 20% prior spam rate to 75% after seeing the word "FREE".' },
      { code: 'np.mean(latencies) vs np.median(latencies)', desc: 'One slow 1450ms outlier drags the mean up sharply while median stays representative (340ms)—always check median/p95 for AI latency!' }
    ],
    whenToUse: ['Comparing prompt/model versions fairly', 'Reporting p50/p95 latency instead of misleading averages', 'Understanding next-token probabilities'],
    advantages: ['Prevents fooled-by-randomness decisions', 'Forms the foundation of evaluation and uncertainty estimates'],
    limitations: ['Small sample sizes produce noisy p-values', 'Distributions assume conditions (like independence) that real data can violate'],
    commonMistakes: [
      { mistake: 'Using average latency for LLM APIs.', fix: 'Use p50 (median) and p95/p99 because occasional slow calls hide inside averages.' }
    ],
    interviewQuestions: [
      { q: 'Why does an outlier affect the mean more than the median?', a: 'The mean sums all values, so one huge number shifts it strongly. The median only looks at the middle sorted position.' }
    ],
    practiceQuestions: [
      { q: 'You test a prompt on 50 independent questions where each has 80% chance of passing. Which distribution models the pass count?', a: 'Binomial distribution (n = 50, p = 0.8).' }
    ]
  },
  {
    id: 'genai-m2-information-theory',
    moduleNumber: 2,
    lessonNumber: 3,
    level: 'Intermediate',
    readTime: '12 min',
    title: 'Information Theory for LLMs: Entropy, Cross-Entropy & KL Divergence',
    summary: 'Finally understand the loss functions that train every LLM: Shannon Entropy, Cross-Entropy, and KL Divergence in plain English.',
    topicsCovered: ['Information Theory', 'Entropy', 'Cross Entropy', 'KL Divergence'],
    prerequisites: [{ label: 'ML Loss Functions', href: '#ml/topic/ml-eval-loss-cost' }],
    checklist: [
      'Explain Entropy as "average surprise"',
      'Explain why Cross-Entropy trains LLMs to predict the next token',
      'Explain KL Divergence and how it keeps fine-tuned LLMs from drifting'
    ],
    whatIsIt: `
      <ul>
        <li><strong>Entropy \\(H(P)\\):</strong> Measures <em>uncertainty / surprise</em>. A fair coin (50/50) has maximum binary entropy (1 bit). A trick coin that always lands heads has 0 entropy (zero surprise!).</li>
        <li><strong>Cross-Entropy \\(H(P, Q)\\):</strong> Measures how bad a model's predicted probabilities \\(Q\\) are compared to the true distribution \\(P\\). <strong>This is the exact loss function used to pretrain GPT, Gemini, Claude, and Llama!</strong></li>
        <li><strong>KL Divergence \\(D_{KL}(P \\parallel Q)\\):</strong> Measures the <em>extra surprise</em> (distance) between two probability distributions: \\(D_{KL} = H(P, Q) - H(P)\\). Used in RLHF / DPO alignment to stop a model from drifting too far from its base behavior.</li>
      </ul>
    `,
    whyNeedIt: `
      <p>When you see <code>loss = 1.8</code> during LLM fine-tuning (or <code>perplexity = exp(loss)</code>), that loss is Cross-Entropy. Lower cross-entropy means the model puts higher probability on the real next token.</p>
    `,
    howItWorks: `
      <p class="genai-math-box">$$H(P) = -\\sum p_i \\log p_i, \\qquad H(P, Q) = -\\sum p_i \\log q_i, \\qquad D_{KL}(P \\parallel Q) = \\sum p_i \\log \\frac{p_i}{q_i}$$</p>
    `,
    realWorldExample: `
      <p>Suppose the real next word is <code>"Paris"</code>. Model A gives <code>"Paris"</code> probability 0.90 → low loss (0.105). Model B gives <code>"Paris"</code> probability 0.01 → huge loss (4.605)! That sharp penalty forces the model to learn real patterns quickly.</p>
    `,
    codeLang: 'python',
    codeExample: `import math

def entropy(p):
    return -sum(x * math.log(x) for x in p if x > 0)

def cross_entropy(p, q):
    return -sum(pi * math.log(max(qi, 1e-12)) for pi, qi in zip(p, q))

def kl_div(p, q):
    return sum(pi * math.log(pi / max(qi, 1e-12)) for pi, qi in zip(p, q) if pi > 0)

true_p = [1.0, 0.0, 0.0]          # True next token is index 0
good_q = [0.85, 0.10, 0.05]       # Confident & correct model
bad_q  = [0.10, 0.70, 0.20]       # Wrong model

print("Cross-entropy (good):", round(cross_entropy(true_p, good_q), 3))
print("Cross-entropy (bad): ", round(cross_entropy(true_p, bad_q), 3))
print("KL(true || good):    ", round(kl_div(true_p, good_q), 3))`,
    codeExplanation: [
      { code: 'math.log(max(qi, 1e-12))', desc: 'Prevents log(0) crash if a model predicts zero probability.' },
      { code: 'true_p = [1.0, 0.0, 0.0]', desc: 'One-hot target distribution for the single real next token.' }
    ],
    whenToUse: ['Reading fine-tuning loss curves', 'Understanding Perplexity (= exp(Cross-Entropy))', 'Understanding RLHF/DPO KL penalties'],
    advantages: ['Heavily penalizes confident wrong predictions', 'Smooth and differentiable for gradient descent'],
    limitations: ['KL divergence is not symmetric: KL(P||Q) != KL(Q||P)'],
    commonMistakes: [{ mistake: 'Confusing Entropy (data uncertainty) with Cross-Entropy (prediction error).', fix: 'Entropy depends only on P; Cross-Entropy compares true P against predicted Q.' }],
    interviewQuestions: [{ q: 'What is the relationship between Cross-Entropy and Perplexity?', a: 'Perplexity is simply e raised to the average Cross-Entropy loss: exp(H). Lower perplexity means less confusion when predicting the next token.' }],
    practiceQuestions: [{ q: 'If a model assigns probability 1.0 to the true token, what is its Cross-Entropy loss?', a: '0.0, because -log(1.0) = 0.' }]
  },

  // ======================== MODULE 3 ========================
  {
    id: 'genai-m3-python-ai-apps',
    moduleNumber: 3,
    lessonNumber: 1,
    level: 'Beginner',
    readTime: '14 min',
    title: 'Python for AI Apps: OOP, JSON, Typing, Env Vars & Exceptions',
    summary: 'Practical Python refresher focused on building AI apps—skipping basic syntax to cover classes, modules, files, JSON, type hints, error handling, and API keys.',
    topicsCovered: [
      'Python refresher for AI development', 'Functions and Modules', 'Object-Oriented Programming',
      'Exception Handling', 'File Handling', 'Working with JSON',
      'Virtual Environments', 'Python typing and type hints', 'Environment Variables',
      'Working with AI-related Python libraries'
    ],
    prerequisites: [{ label: 'ML Python Functions & OOP', href: '#ml/topic/ml-py-functions-oop' }],
    checklist: [
      'Use type hints and dataclasses/Pydantic for clean LLM payloads',
      'Load API keys safely from environment variables (.env)',
      'Handle flaky network/JSON errors with try/except'
    ],
    whatIsIt: `
      <p>Building Generative AI apps uses a specific slice of Python every single day:</p>
      <ul>
        <li><strong>Functions &amp; Modules:</strong> Keep prompts, tools, and retrieval logic in separate reusable files.</li>
        <li><strong>OOP (Classes):</strong> Frameworks like LangChain, Pydantic, and OpenAI SDK model clients, messages, and tools as classes.</li>
        <li><strong>Type Hints:</strong> <code>def ask(prompt: str) -&gt; dict[str, Any]:</code> lets editors catch bugs early and powers <strong>Structured Outputs</strong> &amp; <strong>FastAPI</strong>.</li>
        <li><strong>JSON &amp; File Handling:</strong> Every LLM API speaks JSON over HTTP, and datasets are stored as JSONL, CSV, or PDFs.</li>
        <li><strong>Exception Handling:</strong> APIs time out or return bad JSON—always guard calls with <code>try/except</code>.</li>
        <li><strong>Virtual Environments &amp; Env Vars:</strong> Isolate dependencies with <code>python -m venv .venv</code> (or <code>uv</code>) and keep secrets in <code>.env</code> (never in git!).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>AI prototypes break fast when API keys leak into GitHub, dependencies conflict across projects, or malformed LLM JSON crashes your backend.</p>
    `,
    howItWorks: `
      <ol>
        <li>Create a virtual environment: <code>python -m venv .venv</code> and install packages (<code>openai</code>, <code>python-dotenv</code>, <code>httpx</code>, <code>pydantic</code>).</li>
        <li>Put <code>OPENAI_API_KEY=...</code> inside <code>.env</code> and add <code>.env</code> to <code>.gitignore</code>.</li>
        <li>Structure AI helpers as typed classes/functions returning validated dictionaries or Pydantic objects.</li>
      </ol>
    `,
    realWorldExample: `<p>Every production RAG service has a <code>config.py</code> reading env vars, a <code>retriever.py</code> class, and a <code>schemas.py</code> with Python type hints defining the exact JSON shape returned to React.</p>`,
    codeLang: 'python',
    codeExample: `import json, os
from pathlib import Path
from typing import Optional
from dataclasses import dataclass

# Safe config loading (use python-dotenv: load_dotenv() in real projects)
API_KEY: Optional[str] = os.getenv("OPENAI_API_KEY")

@dataclass
class ChatConfig:
    model: str = "gpt-4o-mini"
    temperature: float = 0.2

def save_jsonl(records: list[dict], path: str) -> None:
    try:
        Path(path).write_text(
            "\\n".join(json.dumps(r, ensure_ascii=False) for r in records),
            encoding="utf-8"
        )
    except OSError as exc:
        print(f"File write failed: {exc}")

def parse_llm_json(raw: str) -> dict:
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {"error": "Invalid JSON returned by model", "raw": raw}

print(ChatConfig())
print(parse_llm_json('{"intent": "refund", "urgent": true}'))`,
    codeExplanation: [
      { code: 'os.getenv("OPENAI_API_KEY")', desc: 'Reads secrets from environment instead of hard-coding keys in source files.' },
      { code: '@dataclass class ChatConfig:', desc: 'Clean OOP config container with Python type hints and defaults.' },
      { code: 'except json.JSONDecodeError:', desc: 'Safely handles malformed JSON strings sometimes produced by LLMs.' }
    ],
    whenToUse: ['Every AI script, FastAPI backend, agent tool, and fine-tuning data pipeline'],
    advantages: ['Prevents secret leaks and dependency conflicts', 'Type hints enable IDE autocomplete and auto-generated tool schemas'],
    limitations: ['Python type hints are checked by tools/Pydantic, not enforced automatically by plain Python runtime'],
    commonMistakes: [
      { mistake: 'Committing API keys inside Python files to GitHub.', fix: 'Always use environment variables and put <code>.env</code> inside <code>.gitignore</code>.' }
    ],
    interviewQuestions: [{ q: 'Why are virtual environments important for AI development?', a: 'AI packages (PyTorch, Transformers, LangChain) move fast and have strict version dependencies. Virtual envs isolate each project so updates never break another app.' }],
    practiceQuestions: [{ q: 'Why is JSONL (one JSON object per line) preferred over one giant JSON array for fine-tuning datasets?', a: 'You can stream and append lines without loading the entire file into RAM.' }]
  },
  {
    id: 'genai-m3-http-async-data',
    moduleNumber: 3,
    lessonNumber: 2,
    level: 'Intermediate',
    readTime: '14 min',
    title: 'HTTP APIs, Async Python, Regex & AI Data Libraries',
    summary: 'Call LLM APIs concurrently with async/await and httpx, clean messy text with regex, and process AI datasets with NumPy, Pandas, and Matplotlib.',
    topicsCovered: [
      'Working with APIs', 'HTTP Requests', 'Asynchronous Python',
      'NumPy', 'Pandas', 'Matplotlib', 'Data Processing',
      'Working with Text Data', 'Regular Expressions'
    ],
    prerequisites: [
      { label: 'NumPy Guide', href: '#ml/topic/ml-lib-numpy' },
      { label: 'Pandas Guide', href: '#ml/topic/ml-lib-pandas' }
    ],
    checklist: [
      'Run multiple LLM/API calls concurrently using asyncio.gather',
      'Clean emails, HTML tags, and extra whitespace using regex',
      'Use NumPy/Pandas to inspect embeddings, costs, and evaluation CSVs'
    ],
    whatIsIt: `
      <ul>
        <li><strong>HTTP Requests:</strong> Sending JSON payloads (<code>POST</code>) with headers like <code>Authorization: Bearer KEY</code> and reading status codes (<code>200</code> OK, <code>429</code> rate limit, <code>500</code> server error).</li>
        <li><strong>Asynchronous Python (<code>async/await</code>):</strong> While waiting 2 seconds for an LLM API response, your app handles other users or parallel requests instead of freezing!</li>
        <li><strong>Regular Expressions (<code>re</code>):</strong> Fast pattern matching to strip HTML, redact phone numbers/emails (PII), or extract code blocks from LLM outputs.</li>
        <li><strong>NumPy / Pandas / Matplotlib:</strong> Store vector embeddings (<code>np.ndarray</code>), analyze eval logs/datasets (<code>pd.DataFrame</code>), and plot latency/accuracy charts (<code>plt</code>).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Calling 10 documents one by one sequentially takes 20 seconds; calling them concurrently with <code>asyncio.gather()</code> takes ~2 seconds. Regex keeps your RAG inputs clean and PII-safe.</p>
    `,
    howItWorks: `<ol><li>Use <code>httpx.AsyncClient</code> for non-blocking HTTP calls.</li><li>Clean messy raw text with <code>re.sub</code> before chunking/embedding.</li><li>Inspect token counts, eval scores, and similarity matrices with Pandas and NumPy.</li></ol>`,
    realWorldExample: `<p>An AI resume screener downloads 20 resumes concurrently via <code>async</code>, redacts emails/phones with regex for privacy, scores them via an LLM API, and saves a Pandas summary table.</p>`,
    codeLang: 'python',
    codeExample: `import asyncio, re
import numpy as np

# 1. Regex text cleaning & PII redaction before sending to an LLM
def clean_and_redact(text: str) -> str:
    text = re.sub(r"<[^>]+>", " ", text)                       # remove HTML tags
    text = re.sub(r"[\\w.-]+@[\\w.-]+\\.\\w+", "[EMAIL]", text)  # redact emails
    return re.sub(r"\\s+", " ", text).strip()

# 2. Concurrent async tasks (simulated LLM API calls)
async def summarize_doc(doc_id: int) -> str:
    await asyncio.sleep(0.1)  # simulates network wait
    return f"Summary for doc #{doc_id}"

async def main():
    results = await asyncio.gather(*(summarize_doc(i) for i in range(1, 5)))
    print("Parallel results:", results)

print(clean_and_redact("<p>Contact bob@acme.com   today!</p>"))
asyncio.run(main())`,
    codeExplanation: [
      { code: 're.sub(r"<[^>]+>", " ", text)', desc: 'Strips HTML tags so vector embeddings focus on meaning, not markup.' },
      { code: 'asyncio.gather(...)', desc: 'Fires all 4 requests at once so total time equals the slowest single call, not the sum.' }
    ],
    whenToUse: ['Batch summarization, parallel RAG queries, FastAPI streaming endpoints, PII scrubbing'],
    advantages: ['Huge speedup for I/O-bound LLM API workloads', 'Zero wasted thread overhead'],
    limitations: ['CPU-heavy local model inference should use GPUs/worker processes, not plain asyncio', 'Respect provider rate limits with a semaphore'],
    commonMistakes: [{ mistake: 'Calling sync <code>requests.post()</code> inside an <code>async def</code> FastAPI route.', fix: 'Use <code>httpx.AsyncClient</code> or the SDK async client so you do not block the event loop.' }],
    interviewQuestions: [{ q: 'Why does async/await speed up LLM API apps so much?', a: 'LLM API calls are I/O-bound (waiting on network/remote GPU). Async lets Python switch to other requests while waiting instead of sitting idle.' }],
    practiceQuestions: [{ q: 'Write a regex pattern to remove URLs starting with http or https.', a: 're.sub(r"https?://\\S+", "", text)' }]
  },

  // ======================== MODULE 4 ========================
  {
    id: 'genai-m4-nlp-pipeline',
    moduleNumber: 4,
    lessonNumber: 1,
    level: 'Beginner',
    readTime: '14 min',
    title: 'NLP Pipeline: Cleaning, Tokenization, Stemming, Lemma, POS & NER',
    summary: 'Walk through the classic Natural Language Processing pipeline from raw messy text to clean normalized tokens, grammar tags, and named entities.',
    topicsCovered: [
      'What is NLP?', 'How NLP Works', 'Text Processing Pipeline', 'Text Cleaning and Normalization',
      'Tokenization', 'Sentence Tokenization', 'Word Tokenization', 'Stop Words Removal',
      'Stemming', 'Lemmatization', 'Part-of-Speech Tagging', 'Named Entity Recognition (NER)', 'Chunking'
    ],
    prerequisites: [{ label: 'ML Text Preprocessing', href: '#ml/topic/ml-prep-text-dates' }],
    checklist: [
      'Trace every step of a classic NLP pipeline',
      'Compare Stemming vs Lemmatization with examples',
      'Explain POS Tagging, NER, and Chunking'
    ],
    whatIsIt: `
      <p><strong>Natural Language Processing (NLP)</strong> teaches computers to read, understand, and work with human language.</p>
      <ul>
        <li><strong>Cleaning &amp; Normalization:</strong> Lowercasing, fixing spaces, removing noise/HTML.</li>
        <li><strong>Sentence Tokenization:</strong> Splitting paragraphs into sentences.</li>
        <li><strong>Word Tokenization:</strong> Splitting sentences into words/punctuation.</li>
        <li><strong>Stop Words Removal:</strong> Optionally dropping common filler words (<em>the, is, at</em>) for classic keyword search.</li>
        <li><strong>Stemming:</strong> Fast chopping of word endings (<em>"studies" → "studi"</em>). Crude, sometimes not a real word.</li>
        <li><strong>Lemmatization:</strong> Smart dictionary lookup returning the base word (<em>"better" → "good", "studies" → "study"</em>).</li>
        <li><strong>Part-of-Speech (POS) Tagging:</strong> Labeling words as Noun, Verb, Adjective, etc.</li>
        <li><strong>Named Entity Recognition (NER):</strong> Spotting real-world entities like Person, Company, Date, Money, Location.</li>
        <li><strong>Chunking (Shallow Parsing):</strong> Grouping adjacent POS-tagged words into short phrases (e.g., noun phrases like <em>"the red car"</em>).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Even with modern LLMs, fast classic NLP pipelines are awesome for PII redaction, keyword search (BM25), document indexing, and lightweight analytics at near-zero cost.</p>
    `,
    howItWorks: `<ol><li>Clean text safely (don't lowercase if doing NER where capitals matter!).</li><li>Tokenize into sentences and words.</li><li>Normalize via lemma/stem only when building bag-of-words/search indexes.</li><li>Extract entities (NER) or phrases (chunking) for structured metadata.</li></ol>`,
    realWorldExample: `<p>Input: <code>"Apple bought Beats for $3B in May 2014."</code> → NER extracts <code>ORG: Apple</code>, <code>ORG: Beats</code>, <code>MONEY: $3B</code>, <code>DATE: May 2014</code>.</p>`,
    diagramId: 'nlp-pipeline',
    codeLang: 'python',
    codeExample: `import re

text = "Running faster! Dr. Rao visited Delhi on 5 May 2026."

# Sentence & Word Tokenization (zero-dependency demo)
sentences = [s.strip() for s in re.split(r"(?<=[!?])\\s+", text) if s.strip()]
words = re.findall(r"[A-Za-z0-9]+", text.lower())
stop_words = {"on", "the", "a", "an", "is", "in"}
filtered = [w for w in words if w not in stop_words]

# Simple Stem vs Lemma illustration
lemma_map = {"running": "run", "visited": "visit", "faster": "fast"}
print("Sentences:", sentences)
print("Filtered words:", filtered)
print("Lemmatized sample:", [lemma_map.get(w, w) for w in filtered])`,
    codeExplanation: [
      { code: 're.findall(r"[A-Za-z0-9]+", text.lower())', desc: 'Splits text into clean lowercase alphanumeric word tokens.' },
      { code: 'lemma_map.get(w, w)', desc: 'Shows how lemmatization maps inflected words back to valid dictionary root forms (in real apps use spaCy or NLTK).' }
    ],
    whenToUse: ['Search indexing, resume/contract entity extraction, lightweight preprocessing, hybrid RAG BM25 index'],
    advantages: ['Super fast and cheap (runs on CPU in milliseconds)', 'Interpretable outputs'],
    limitations: ['Rules miss sarcasm, idioms, and long-range meaning compared to LLMs'],
    commonMistakes: [{ mistake: 'Removing stop words like "not" in sentiment analysis!', fix: 'Negation changes meaning ("not good" becomes "good")—never blindly drop negations.' }],
    interviewQuestions: [{ q: 'Difference between Stemming and Lemmatization?', a: 'Stemming uses fast suffix-chopping rules and can produce non-words ("caring" -> "car"). Lemmatization uses vocabulary + grammar to return a real base word ("caring" -> "care", "better" -> "good").' }],
    practiceQuestions: [{ q: 'Why should you keep capitalization before running NER?', a: 'Capital letters help distinguish proper nouns like "Apple" (company) from "apple" (fruit).' }]
  },
  {
    id: 'genai-m4-vectors-tasks',
    moduleNumber: 4,
    lessonNumber: 2,
    level: 'Intermediate',
    readTime: '15 min',
    title: 'Text Representations & NLP Tasks: BoW, TF-IDF, Word2Vec, GloVe & FastText',
    summary: 'See how text becomes numbers—from Bag of Words, N-Grams, and TF-IDF to dense Word2Vec, GloVe, and FastText embeddings—plus classic NLP tasks and limits.',
    topicsCovered: [
      'Bag of Words', 'N-Grams', 'TF-IDF', 'Word Embeddings', 'Word2Vec', 'GloVe', 'FastText',
      'Semantic Similarity', 'Text Classification', 'Sentiment Analysis', 'Text Summarization',
      'Machine Translation', 'Question Answering', 'Limitations of Traditional NLP'
    ],
    prerequisites: [{ label: 'ML Text Embeddings', href: '#ml/topic/ml-adv-text-embeddings' }],
    checklist: [
      'Explain why TF-IDF improves on Bag of Words',
      'Contrast Word2Vec, GloVe, and FastText (subwords!)',
      'Explain why static word embeddings struggle with words like "bank"'
    ],
    whatIsIt: `
      <ul>
        <li><strong>Bag of Words (BoW):</strong> Counts how often each word appears—ignores word order completely.</li>
        <li><strong>N-Grams:</strong> Groups of N consecutive words (e.g., bigram <em>"not good"</em>) to keep short phrase order.</li>
        <li><strong>TF-IDF:</strong> Boosts words frequent in <em>this</em> document but rare across <em>all</em> documents (downweights filler words).</li>
        <li><strong>Word Embeddings:</strong> Compact dense vectors where similar words sit close together in space.
          <ul>
            <li><strong>Word2Vec:</strong> Learns word meaning from neighboring words (CBOW / Skip-gram).</li>
            <li><strong>GloVe:</strong> Uses global word co-occurrence count matrices across a whole corpus.</li>
            <li><strong>FastText:</strong> Breaks words into <em>character n-grams (subwords)</em> so it handles typos and rare/unseen words!</li>
          </ul>
        </li>
        <li><strong>Semantic Similarity:</strong> Comparing vectors (cosine similarity) to check if two texts mean similar things.</li>
        <li><strong>Core NLP Tasks:</strong> Text Classification, Sentiment Analysis, Summarization, Machine Translation, and Question Answering.</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Understanding TF-IDF (keyword match) vs Embeddings (meaning match) directly prepares you for <strong>Hybrid Search in RAG</strong>—one of the highest-impact production AI techniques!</p>
    `,
    howItWorks: `
      <p class="genai-math-box">$$\\text{TF-IDF}(t, d) = \\text{TF}(t, d) \\times \\log\\left(\\frac{N}{\\text{DF}(t)}\\right)$$</p>
      <p><strong>Why Traditional NLP Hit a Wall:</strong> BoW/TF-IDF miss synonyms (<em>"car"</em> ≠ <em>"automobile"</em>). Static embeddings (Word2Vec/GloVe) give <em>one fixed vector per word</em>—so <strong>"river bank"</strong> and <strong>"money bank"</strong> get the exact same vector! Transformers fixed this with <em>contextual embeddings</em>.</p>
    `,
    realWorldExample: `<p>On a product site, <strong>TF-IDF / BM25</strong> nails exact SKU searches like <code>"RTX-5090"</code>. <strong>Embeddings</strong> nail fuzzy searches like <code>"fast graphics card for AI"</code>. Combine them for best results!</p>`,
    visualHtml: `
      <div class="genai-table-wrap">
        <table class="genai-table">
          <thead><tr><th>Method</th><th>Order Kept?</th><th>Handles Synonyms?</th><th>Unseen Words?</th></tr></thead>
          <tbody>
            <tr><td><strong>Bag of Words</strong></td><td>No</td><td>No</td><td>No</td></tr>
            <tr><td><strong>N-Grams</strong></td><td>Short window</td><td>No</td><td>No</td></tr>
            <tr><td><strong>TF-IDF</strong></td><td>No (unless n-grams)</td><td>No</td><td>No</td></tr>
            <tr><td><strong>Word2Vec / GloVe</strong></td><td>Local context only</td><td>Yes</td><td>No (OOV fails)</td></tr>
            <tr><td><strong>FastText</strong></td><td>Subword chars</td><td>Yes</td><td><strong>Yes!</strong></td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeLang: 'python',
    codeExample: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

docs = [
    "I love learning deep learning and AI",
    "Neural networks power modern AI apps",
    "Fresh apples and bananas at the market"
]

vec = TfidfVectorizer(ngram_range=(1, 2))
X = vec.fit_transform(docs)
scores = cosine_similarity(X[0], X)[0]
print("Similarity to doc 0:", [round(float(s), 3) for s in scores])`,
    codeExplanation: [
      { code: 'TfidfVectorizer(ngram_range=(1, 2))', desc: 'Builds TF-IDF vectors using both single words (unigrams) and 2-word phrases (bigrams).' },
      { code: 'cosine_similarity(X[0], X)', desc: 'Compares doc 0 against all docs; doc 1 scores higher than doc 2 because both share "AI".' }
    ],
    whenToUse: ['Fast text classification, keyword/BM25 retrieval in RAG, low-resource search'],
    advantages: ['Tiny memory footprint & millisecond speed', 'Easy to debug which words matched'],
    limitations: ['Static word vectors fail on polysemy ("bank" has 2 meanings)', 'Struggles with complex reasoning, sarcasm, and long context'],
    commonMistakes: [{ mistake: 'Assuming TF-IDF understands synonyms.', fix: 'Use dense sentence embeddings (or hybrid search) when users phrase queries differently from docs.' }],
    interviewQuestions: [{ q: 'What key problem did FastText solve over Word2Vec?', a: 'Word2Vec cannot embed out-of-vocabulary (unseen/misspelled) words. FastText represents words as bags of character subwords, so it can compose vectors even for brand-new words.' }],
    practiceQuestions: [{ q: 'Why does "river bank" equal "money bank" in GloVe?', a: 'GloVe produces one static vector per word type regardless of the surrounding sentence.' }]
  }
];
