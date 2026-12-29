/**
 * MLForge AI & Generative AI — 18 Dedicated Comparison Lessons
 * Covers every requested side-by-side comparison in simple English.
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};
window.MLForge.genai.data = window.MLForge.genai.data || {};

MLForge.genai.data.comparisons = [
  {
    id: 'ai-vs-ml-vs-dl-vs-genai',
    title: 'AI vs ML vs Deep Learning vs Generative AI',
    category: 'Foundations',
    summary: 'See how these four nested layers relate and which one solves each everyday problem.',
    headers: ['Feature', 'AI', 'ML', 'Deep Learning', 'Generative AI'],
    rows: [
      ['Core Idea', 'Any smart program', 'Learns from data', 'Multi-layer neural nets', 'Creates brand-new content'],
      ['Needs Data?', 'Not always (rules work)', 'Yes', 'Yes (large datasets)', 'Massive pretraining data'],
      ['Typical Output', 'Rule/search decision', 'Label or number', 'Class, embedding, mask', 'Text, code, image, audio'],
      ['Example', 'Chess minimax bot', 'House price XGBoost', 'Face unlock CNN', 'ChatGPT, Gemini, Stable Diffusion']
    ],
    whenToChoose: 'Start from the simplest layer that solves your problem: exact rules → classic ML → Deep Learning → Generative AI.'
  },
  {
    id: 'traditional-nlp-vs-llms',
    title: 'Traditional NLP vs LLMs',
    category: 'Foundations',
    summary: 'Compare classic fast pipelines (TF-IDF, spaCy, NER) against modern general-purpose Large Language Models.',
    headers: ['Aspect', 'Traditional NLP', 'LLMs'],
    rows: [
      ['Setup', 'Task-specific pipeline & training', 'One model via prompt instructions'],
      ['Speed & Cost', 'Milliseconds on CPU, nearly free', '100ms–5s on GPU/API, per-token cost'],
      ['Strength', 'Exact keyword match, regex, NER', 'Reasoning, nuance, translation, writing'],
      ['Risk', 'Misses synonyms & context', 'Hallucinations & higher latency']
    ],
    whenToChoose: 'Use Traditional NLP (BM25, regex, spaCy) for fast cheap extraction/indexing and LLMs for nuanced understanding and generation.'
  },
  {
    id: 'rnn-vs-lstm-vs-transformers',
    title: 'RNN vs LSTM vs Transformers',
    category: 'Architecture',
    summary: 'Why Transformers beat recurrent networks at parallelism and long-range memory.',
    headers: ['Aspect', 'RNN', 'LSTM', 'Transformer'],
    rows: [
      ['Processing', 'Word by word (sequential)', 'Word by word + gates', 'All tokens in parallel (training)'],
      ['Long Context', 'Forgets quickly', 'Better, still bottlenecked', 'Direct attention across context'],
      ['GPU Scaling', 'Poor', 'Moderate', 'Excellent (billions–trillions)'],
      ['Best Today', 'Rare / tiny edge sequences', 'Small streaming sensors', 'LLMs, Vision, Audio, Multimodal']
    ],
    whenToChoose: 'Use Transformers for almost all modern language, vision, and multimodal AI.'
  },
  {
    id: 'gpt-vs-bert-vs-t5',
    title: 'GPT vs BERT vs T5',
    category: 'Architecture',
    summary: 'Know when to pick Decoder-only, Encoder-only, or Encoder-Decoder Transformer families.',
    headers: ['Aspect', 'BERT (Encoder-only)', 'GPT (Decoder-only)', 'T5 (Encoder-Decoder)'],
    rows: [
      ['Attention', 'Bidirectional (left ↔ right)', 'Causal (left → right)', 'Bidirectional enc + causal dec'],
      ['Pretraining', 'Fill masked blank words', 'Predict next token', 'Span corruption text-to-text'],
      ['Best Tasks', 'Embeddings, NER, rerank, classify', 'Chat, code, agents, reasoning', 'Translation, seq2seq summarization'],
      ['Typical Size', 'Compact (100M–500M)', 'Tiny to huge (1B–1T+)', 'Small to large (60M–11B)']
    ],
    whenToChoose: 'Use BERT-style models for fast retrieval/classification and GPT-style decoders for generation and agents.'
  },
  {
    id: 'open-vs-closed-llms',
    title: 'Open-Source vs Closed-Source LLMs',
    category: 'Models',
    summary: 'Balance privacy, customization, GPU ops, and frontier capability.',
    headers: ['Factor', 'Open-Weight (Llama/Qwen/Mistral/DeepSeek)', 'Closed API (GPT/Gemini/Claude)'],
    rows: [
      ['Privacy', 'Full control (self-host / VPC)', 'Data sent to provider API (check ZDR)'],
      ['Customization', 'Full LoRA/QLoRA fine-tuning', 'Limited provider fine-tuning / prompting'],
      ['Ops Effort', 'Need GPUs, vLLM, scaling', 'Zero infra—just call an HTTPS endpoint'],
      ['Top Quality', 'Strong & closing gap fast', 'Often leads newest frontier reasoning']
    ],
    whenToChoose: 'Prototype and launch fast with closed APIs; adopt open-weight models for strict privacy, custom fine-tuning, or high steady volume.'
  },
  {
    id: 'prompt-vs-rag-vs-finetuning',
    title: 'Prompt Engineering vs RAG vs Fine-Tuning',
    category: 'Core Strategy',
    summary: 'The single most important architecture decision in Generative AI.',
    headers: ['Factor', 'Prompt Engineering', 'RAG', 'Fine-Tuning (LoRA/QLoRA)'],
    rows: [
      ['Time to Build', 'Minutes', 'Hours to days', 'Days to weeks'],
      ['Fresh/Private Data', 'Only tiny snippets fit', '<strong>Best choice!</strong> Instant updates', 'Poor—facts go stale quickly'],
      ['Citations', 'Only if you paste context', '<strong>Built-in source refs</strong>', 'No natural citations'],
      ['Style / Format / Speed', 'Good for general cases', 'Depends on prompt + model', '<strong>Best choice!</strong> Locks behavior on small models'],
      ['Upfront Cost', 'Lowest ($0)', 'Low–Medium (vector DB)', 'Medium–High (dataset + GPU)']
    ],
    whenToChoose: 'Always follow the ladder: Prompting first → add RAG for private/fresh facts → add Fine-Tuning only for strict style, speed, or scale.'
  },
  {
    id: 'langchain-vs-langgraph',
    title: 'LangChain vs LangGraph',
    category: 'Frameworks',
    summary: 'Understand how LangChain components pair with LangGraph stateful workflows.',
    headers: ['Aspect', 'LangChain (LCEL)', 'LangGraph'],
    rows: [
      ['Execution Flow', 'Mostly linear DAG chains (A | B | C)', 'Cyclic stateful graphs with loops'],
      ['State & Memory', 'Simple per-call inputs/outputs', 'Explicit shared State + Checkpointers'],
      ['Human-in-the-Loop', 'Manual workaround', 'First-class interrupts & resume'],
      ['Best For', 'Simple RAG chains & provider swaps', 'Agents, CRAG, multi-agent & approvals']
    ],
    whenToChoose: 'Use LangChain blocks for clean provider abstractions; use LangGraph whenever you need loops, retries, persistence, or human approval.'
  },
  {
    id: 'langchain-vs-llamaindex',
    title: 'LangChain vs LlamaIndex',
    category: 'Frameworks',
    summary: 'Compare the two most popular orchestration and data-indexing frameworks.',
    headers: ['Aspect', 'LangChain', 'LlamaIndex'],
    rows: [
      ['Primary Focus', 'General LLM orchestration & apps', 'Data ingestion, indexing & deep RAG'],
      ['Document Connectors', 'Good', 'Very rich (LlamaHub parsers/readers)'],
      ['Query Engines', 'Flexible via LCEL/retrievers', 'Strong built-in hierarchical & sub-Q RAG'],
      ['Pair With', 'LangGraph for agents', 'Workflows for event-driven RAG apps']
    ],
    whenToChoose: 'Pick LlamaIndex when complex document indexing/RAG is your heart; pick LangChain/LangGraph for broader multi-tool app orchestration.'
  },
  {
    id: 'rag-vs-agentic-rag',
    title: 'RAG vs Agentic RAG',
    category: 'RAG & Agents',
    summary: 'Fixed one-shot retrieval vs reasoning agents that plan, search, verify, and retry.',
    headers: ['Aspect', 'Standard RAG', 'Agentic RAG'],
    rows: [
      ['Steps', 'Fixed: Retrieve → Generate', 'Dynamic loop: Plan → Search → Check → Retry'],
      ['Multi-Source', 'Single vector index usually', 'Chooses vector DB, SQL, web, or API tools'],
      ['Latency & Cost', 'Fast, predictable (1–2 calls)', 'Slower, higher (3–8 calls)'],
      ['Best For', 'Straightforward FAQ / doc lookup', 'Complex multi-hop research & comparisons']
    ],
    whenToChoose: 'Start with well-tuned Hybrid + Reranked RAG; upgrade to Agentic RAG only for multi-step queries that one retrieval cannot solve.'
  },
  {
    id: 'chatbots-vs-agents',
    title: 'AI Chatbots vs AI Agents',
    category: 'RAG & Agents',
    summary: 'Conversational answerers vs goal-driven tool-using problem solvers.',
    headers: ['Aspect', 'AI Chatbot', 'AI Agent'],
    rows: [
      ['Primary Action', 'Responds with text', 'Plans & takes actions using tools/APIs'],
      ['Autonomy', 'Reactive (1 turn per user prompt)', 'Loops autonomously until task done/stopped'],
      ['Risk Level', 'Low (wrong text)', 'Higher (real DB/email/API side effects)'],
      ['Example', 'FAQ Q&A bot', 'Support bot that looks up order + drafts refund']
    ],
    whenToChoose: 'Use a chatbot when information answers the need; use a controlled agent when completing a real multi-step workflow.'
  },
  {
    id: 'single-vs-multi-agent',
    title: 'Single-Agent vs Multi-Agent Systems',
    category: 'RAG & Agents',
    summary: 'Why one strong agent with clear tools often beats premature multi-agent complexity.',
    headers: ['Aspect', 'Single-Agent', 'Multi-Agent'],
    rows: [
      ['Debugging', 'Simple single trace', 'Complex handoffs & message passing'],
      ['Cost & Latency', 'Lower', 'Higher (multiple LLM roles talking)'],
      ['Context Hygiene', 'Cluttered if 25+ tools', 'Each specialist sees only its own tools/prompt'],
      ['Best For', 'Up to ~8–10 clear tools', 'Large distinct domains (Research + Code + QA)']
    ],
    whenToChoose: 'Always start with ONE strong agent. Split into multi-agent only when tool overload or conflicting instructions hurt reliability.'
  },
  {
    id: 'vector-db-vs-traditional-db',
    title: 'Vector Database vs Traditional Database',
    category: 'Data & RAG',
    summary: 'Compare exact relational lookups against semantic similarity search.',
    headers: ['Aspect', 'Traditional SQL DB', 'Vector Database'],
    rows: [
      ['Matches By', 'Exact values, ranges, joins', 'Semantic closeness (Cosine / L2 / Dot)'],
      ['Typical Query', '<code>WHERE id = 42</code>', 'Top-5 chunks closest to user question'],
      ['Transactions', 'Strong ACID guarantees', 'Often eventual (except pgvector!)'],
      ['Data Type', 'Rows, numbers, dates, text', 'High-dim float vectors + metadata']
    ],
    whenToChoose: 'Use both together—relational DB for users/orders/permissions, vector index (or pgvector!) for semantic retrieval.'
  },
  {
    id: 'semantic-vs-keyword-search',
    title: 'Semantic Search vs Keyword Search (BM25)',
    category: 'Data & RAG',
    summary: 'Why combining both in Hybrid Search beats using either alone.',
    headers: ['Aspect', 'Keyword Search (BM25)', 'Semantic Search (Embeddings)'],
    rows: [
      ['How It Works', 'Exact word/term overlap + rarity', 'Vector meaning similarity'],
      ['Exact Codes/SKUs', '<strong>Excellent!</strong> (e.g., <code>ERR_404</code>)', 'Can miss exact IDs & part numbers'],
      ['Paraphrases/Synonyms', 'Misses ("car" ≠ "automobile")', '<strong>Excellent!</strong> Matches intent'],
      ['Compute', 'Ultra fast on CPU', 'Needs embedding model + HNSW index']
    ],
    whenToChoose: 'Use Hybrid Search (BM25 + Vectors + RRF) for almost every production RAG application.'
  },
  {
    id: 'embeddings-vs-rerankers',
    title: 'Embeddings vs Rerankers',
    category: 'Data & RAG',
    summary: 'Bi-Encoder speed vs Cross-Encoder precision in two-stage retrieval.',
    headers: ['Aspect', 'Embedding Model (Bi-Encoder)', 'Reranker (Cross-Encoder)'],
    rows: [
      ['Input', 'Encodes query & doc <em>separately</em>', 'Reads query + doc <em>together</em>'],
      ['Speed', 'Precomputes offline; scans millions fast', 'Slow—run only on Top-20 to Top-50'],
      ['Accuracy', 'Great recall', 'Much sharper final Top-5 precision'],
      ['Pipeline Stage', 'Stage 1: Candidate Retrieval', 'Stage 2: Final Ranking']
    ],
    whenToChoose: 'Use embeddings to fetch Top-30 candidates quickly, then a reranker to pick the best Top-5 for the LLM.'
  },
  {
    id: 'lora-vs-qlora-vs-full',
    title: 'LoRA vs QLoRA vs Full Fine-Tuning',
    category: 'Fine-Tuning',
    summary: 'Choose the right customization method for your GPU budget and data size.',
    headers: ['Aspect', 'Full Fine-Tuning', 'LoRA', 'QLoRA'],
    rows: [
      ['Weights Updated', '100%', '~0.5%–2% adapters', '~0.5%–2% on 4-bit base'],
      ['GPU VRAM (8B model)', 'Very high (~64–120 GB)', 'Moderate (~24–32 GB)', '<strong>Low (~8–16 GB)</strong>'],
      ['Adapter Size', 'Full copy (~16 GB)', 'Tiny (~50–200 MB)', 'Tiny (~50–200 MB)'],
      ['Quality', 'Highest ceiling', 'Nearly matches full FT', 'Very close to LoRA']
    ],
    whenToChoose: 'Start with QLoRA on a single GPU, try LoRA if VRAM allows, and reserve Full Fine-Tuning for massive domain pretraining/adaptation.'
  },
  {
    id: 'ollama-vs-vllm',
    title: 'Ollama vs vLLM',
    category: 'Deployment',
    summary: 'Local developer convenience vs high-concurrency production GPU serving.',
    headers: ['Aspect', 'Ollama', 'vLLM'],
    rows: [
      ['Primary Use', 'Local dev, laptops, quick offline demos', 'Production multi-user GPU clusters'],
      ['Hardware', 'Mac Apple Silicon, Windows, CPU, single GPU', 'Linux NVIDIA/AMD data-center GPUs'],
      ['Batching', 'Simple / modest concurrency', '<strong>Continuous batching + PagedAttention</strong>'],
      ['Throughput', 'Great for 1–2 users', '5×–10×+ higher under heavy traffic']
    ],
    whenToChoose: 'Develop locally with Ollama; deploy in production with vLLM (or TGI) behind a load balancer.'
  },
  {
    id: 'mcp-vs-function-calling',
    title: 'MCP vs Function Calling',
    category: 'Agents & Protocols',
    summary: 'Understand how LLM tool calling works together with the MCP standard.',
    headers: ['Aspect', 'Function Calling', 'Model Context Protocol (MCP)'],
    rows: [
      ['What Is It?', 'LLM API feature outputting JSON args', 'Open protocol (JSON-RPC) exposing tools/data'],
      ['Reusability', 'Tied to each app’s custom glue code', 'Build one server, plug into any AI Host'],
      ['Capabilities', 'Functions only', 'Tools + Resources + Prompts'],
      ['Relationship', 'How the LLM requests an action', 'How the app discovers & executes tools uniformly']
    ],
    whenToChoose: 'They are NOT opposites! Use function calling inside your LLM loop and MCP to standardize and share tool servers.'
  },
  {
    id: 'sse-vs-websockets',
    title: 'SSE vs WebSockets for AI Applications',
    category: 'App Development',
    summary: 'Pick the simplest, most reliable real-time streaming transport for chat and voice apps.',
    headers: ['Aspect', 'Server-Sent Events (SSE)', 'WebSockets'],
    rows: [
      ['Direction', 'One-way (Server → Client tokens)', 'Two-way full-duplex (Client ↔ Server)'],
      ['Protocol', 'Standard HTTP/1.1 or HTTP/2', 'Persistent upgraded WS connection'],
      ['Proxies & Scaling', 'Easy through Nginx/CDNs + auto-reconnect', 'Needs sticky sessions / extra WS scaling'],
      ['Best AI Use', 'Text/Markdown token streaming & tool status', 'Live voice-to-voice, interruption, collaboration']
    ],
    whenToChoose: 'Default to SSE for 90% of AI chat apps; switch to WebSockets when you need real-time bidirectional audio or instant interrupts.'
  }
];
