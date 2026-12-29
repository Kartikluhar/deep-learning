/**
 * MLForge AI & Generative AI Inline SVG Architecture Diagrams
 * Accessible, responsive, high-contrast vector illustrations for all 24 modules.
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};

MLForge.genai.diagrams = (function () {
  function box(x, y, w, h, title, sub, fill, stroke, textColor) {
    const tCol = textColor || '#f8fafc';
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
        <text x="${x + w / 2}" y="${y + (sub ? h / 2 - 4 : h / 2 + 5)}" text-anchor="middle" fill="${tCol}" font-family="Inter, sans-serif" font-size="12" font-weight="700">${title}</text>
        ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="9.5">${sub}</text>` : ''}
      </g>
    `;
  }

  function arrow(x1, y1, x2, y2, color) {
    const c = color || '#94a3b8';
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.8" marker-end="url(#ga-arrow)"/>`;
  }

  function wrapSvg(w, h, label, body, caption) {
    return `
      <figure class="genai-diagram-wrap">
        <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="background:#0f172a;border-radius:10px;">
          <defs>
            <marker id="ga-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#94a3b8"/>
            </marker>
          </defs>
          ${body}
        </svg>
        ${caption ? `<figcaption class="genai-diagram-caption">${caption}</figcaption>` : ''}
      </figure>
    `;
  }

  const DIAGRAMS = {
    'ai-ml-dl-genai': () => wrapSvg(680, 270, 'Concentric hierarchy of AI, Machine Learning, Deep Learning, and Generative AI', `
      <ellipse cx="340" cy="135" rx="305" ry="118" fill="rgba(59,130,246,0.12)" stroke="#60a5fa" stroke-width="2"/>
      <text x="340" y="38" text-anchor="middle" fill="#93c5fd" font-family="Inter,sans-serif" font-size="13" font-weight="800">Artificial Intelligence (AI) — Smart Rules, Search &amp; Agents</text>
      <ellipse cx="340" cy="148" rx="235" ry="90" fill="rgba(139,92,246,0.14)" stroke="#a78bfa" stroke-width="2"/>
      <text x="340" y="79" text-anchor="middle" fill="#c4b5fd" font-family="Inter,sans-serif" font-size="12.5" font-weight="800">Machine Learning (ML) — Learns Patterns from Data</text>
      <ellipse cx="340" cy="162" rx="165" ry="62" fill="rgba(192,38,211,0.18)" stroke="#e879f9" stroke-width="2"/>
      <text x="340" y="120" text-anchor="middle" fill="#f0abfc" font-family="Inter,sans-serif" font-size="12" font-weight="800">Deep Learning (DL) — Multi-Layer Neural Nets</text>
      <ellipse cx="340" cy="176" rx="102" ry="36" fill="rgba(6,182,212,0.28)" stroke="#22d3ee" stroke-width="2"/>
      <text x="340" y="172" text-anchor="middle" fill="#ecfeff" font-family="Inter,sans-serif" font-size="11.5" font-weight="800">Generative AI</text>
      <text x="340" y="188" text-anchor="middle" fill="#cffafe" font-family="Inter,sans-serif" font-size="9.5">LLMs, Diffusion, Audio, Code</text>
    `, 'Generative AI sits inside Deep Learning, which sits inside Machine Learning, inside the broad AI umbrella.'),

    'search-bfs-dfs-astar': () => wrapSvg(700, 210, 'State space search comparison: BFS, DFS, and A* heuristic search', `
      ${box(20, 24, 195, 160, '', '', 'rgba(30,41,59,0.9)', '#60a5fa')}
      <text x="117" y="45" text-anchor="middle" fill="#93c5fd" font-family="Inter,sans-serif" font-size="12" font-weight="800">BFS (Queue — FIFO)</text>
      <circle cx="117" cy="72" r="11" fill="#2563eb"/><text x="117" y="76" text-anchor="middle" fill="#fff" font-size="10">S</text>
      <line x1="108" y1="81" x2="72" y2="108" stroke="#94a3b8"/><line x1="126" y1="81" x2="162" y2="108" stroke="#94a3b8"/>
      <circle cx="70" cy="115" r="11" fill="#3b82f6"/><text x="70" y="119" text-anchor="middle" fill="#fff" font-size="10">1</text>
      <circle cx="164" cy="115" r="11" fill="#3b82f6"/><text x="164" y="119" text-anchor="middle" fill="#fff" font-size="10">2</text>
      <line x1="63" y1="124" x2="48" y2="148" stroke="#94a3b8"/><line x1="77" y1="124" x2="92" y2="148" stroke="#94a3b8"/>
      <circle cx="48" cy="153" r="10" fill="#0ea5e9"/><text x="48" y="157" text-anchor="middle" fill="#fff" font-size="9">3</text>
      <circle cx="92" cy="153" r="10" fill="#0ea5e9"/><text x="92" y="157" text-anchor="middle" fill="#fff" font-size="9">4</text>
      <text x="117" y="177" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Level by level • Shortest path</text>

      ${box(252, 24, 195, 160, '', '', 'rgba(30,41,59,0.9)', '#a78bfa')}
      <text x="350" y="45" text-anchor="middle" fill="#c4b5fd" font-family="Inter,sans-serif" font-size="12" font-weight="800">DFS (Stack — LIFO)</text>
      <circle cx="350" cy="72" r="11" fill="#7c3aed"/><text x="350" y="76" text-anchor="middle" fill="#fff" font-size="10">S</text>
      <line x1="341" y1="81" x2="305" y2="108" stroke="#94a3b8"/><line x1="359" y1="81" x2="395" y2="108" stroke="#94a3b8"/>
      <circle cx="303" cy="115" r="11" fill="#8b5cf6"/><text x="303" y="119" text-anchor="middle" fill="#fff" font-size="10">1</text>
      <circle cx="397" cy="115" r="11" fill="#475569"/><text x="397" y="119" text-anchor="middle" fill="#fff" font-size="10">4</text>
      <line x1="296" y1="124" x2="281" y2="148" stroke="#94a3b8"/><line x1="310" y1="124" x2="325" y2="148" stroke="#94a3b8"/>
      <circle cx="281" cy="153" r="10" fill="#a855f7"/><text x="281" y="157" text-anchor="middle" fill="#fff" font-size="9">2</text>
      <circle cx="325" cy="153" r="10" fill="#6366f1"/><text x="325" y="157" text-anchor="middle" fill="#fff" font-size="9">3</text>
      <text x="350" y="177" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Goes deep first • Low memory</text>

      ${box(484, 24, 195, 160, '', '', 'rgba(30,41,59,0.9)', '#22d3ee')}
      <text x="581" y="45" text-anchor="middle" fill="#67e8f9" font-family="Inter,sans-serif" font-size="12" font-weight="800">A* (f = g + h)</text>
      <circle cx="530" cy="110" r="12" fill="#0891b2"/><text x="530" y="114" text-anchor="middle" fill="#fff" font-size="10">S</text>
      <circle cx="585" cy="80" r="12" fill="#06b6d4"/><text x="585" y="84" text-anchor="middle" fill="#082f49" font-size="9" font-weight="800">f=4</text>
      <circle cx="585" cy="138" r="12" fill="#334155"/><text x="585" y="142" text-anchor="middle" fill="#94a3b8" font-size="9">f=9</text>
      <circle cx="642" cy="100" r="12" fill="#10b981"/><text x="642" y="104" text-anchor="middle" fill="#052e16" font-size="10" font-weight="800">G</text>
      ${arrow(542, 105, 572, 86, '#22d3ee')}
      ${arrow(597, 83, 629, 96, '#10b981')}
      <line x1="542" y1="115" x2="572" y2="132" stroke="#475569" stroke-dasharray="4 3"/>
      <text x="581" y="177" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Guided by cost + heuristic</text>
    `, 'BFS explores ring by ring, DFS dives down one branch, and A* prioritizes nodes with lowest f(n) = g(n) + h(n).'),

    'nlp-pipeline': () => wrapSvg(740, 145, 'Classic NLP text processing pipeline', `
      ${box(14, 42, 95, 58, 'Raw Text', 'Dirty input', '#1e293b', '#60a5fa')}
      ${arrow(109, 71, 130, 71)}
      ${box(134, 42, 100, 58, 'Cleaning', 'Lowercase/regex', '#1e293b', '#818cf8')}
      ${arrow(234, 71, 255, 71)}
      ${box(259, 42, 102, 58, 'Tokenize', 'Words/Sentences', '#1e293b', '#a78bfa')}
      ${arrow(361, 71, 382, 71)}
      ${box(386, 42, 108, 58, 'Normalize', 'Stopwords/Lemma', '#1e293b', '#c026d3')}
      ${arrow(494, 71, 515, 71)}
      ${box(519, 42, 100, 58, 'Tag / NER', 'POS & Entities', '#1e293b', '#22d3ee')}
      ${arrow(619, 71, 640, 71)}
      ${box(644, 42, 84, 58, 'Vectors', 'TF-IDF / Emb', '#0f766e', '#34d399')}
    `, 'A standard NLP pipeline converts messy raw text into clean, structured tokens and numerical vectors.'),

    'transformer-full': () => wrapSvg(740, 390, 'Complete Encoder-Decoder Transformer architecture', `
      <rect x="28" y="20" width="305" height="335" rx="14" fill="rgba(59,130,246,0.08)" stroke="#60a5fa" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="180" y="42" text-anchor="middle" fill="#93c5fd" font-family="Inter,sans-serif" font-size="13" font-weight="800">ENCODER (×N Layers)</text>
      ${box(68, 295, 224, 42, 'Input Embeddings + Positional Enc.', 'Token IDs → Vectors + Order', '#1e293b', '#60a5fa')}
      ${arrow(180, 295, 180, 267, '#60a5fa')}
      ${box(68, 222, 224, 44, 'Multi-Head Self-Attention', 'Every token attends to every token', '#1e3a8a', '#60a5fa')}
      ${arrow(180, 222, 180, 198, '#60a5fa')}
      ${box(68, 160, 224, 36, 'Add & LayerNorm (Residual)', '', '#334155', '#94a3b8')}
      ${arrow(180, 160, 180, 136, '#60a5fa')}
      ${box(68, 98, 224, 36, 'Feed-Forward Network (MLP)', '', '#312e81', '#a78bfa')}
      ${arrow(180, 98, 180, 76, '#60a5fa')}
      ${box(68, 52, 224, 24, 'Add & LayerNorm → K, V Out', '', '#334155', '#34d399')}

      <rect x="395" y="20" width="317" height="335" rx="14" fill="rgba(192,38,211,0.08)" stroke="#e879f9" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="553" y="42" text-anchor="middle" fill="#f0abfc" font-family="Inter,sans-serif" font-size="13" font-weight="800">DECODER (×N Layers)</text>
      ${box(435, 300, 236, 40, 'Shifted Outputs + Positional Enc.', 'Previous tokens only', '#1e293b', '#e879f9')}
      ${arrow(553, 300, 553, 274, '#e879f9')}
      ${box(435, 232, 236, 40, 'Masked Multi-Head Self-Attention', 'No peeking at future tokens!', '#701a75', '#e879f9')}
      ${arrow(553, 232, 553, 210, '#e879f9')}
      ${box(435, 174, 236, 34, 'Add & Norm → Cross-Attention', 'Reads K, V from Encoder', '#4c1d95', '#a78bfa')}
      ${arrow(553, 174, 553, 152, '#e879f9')}
      ${box(435, 118, 236, 32, 'Feed-Forward Network + Add & Norm', '', '#312e81', '#818cf8')}
      ${arrow(553, 118, 553, 94, '#22d3ee')}
      ${box(435, 56, 236, 36, 'Linear + Softmax → Next Token Prob', 'Picks next word ID', '#0f766e', '#22d3ee')}

      <path d="M292,64 C355,64 345,191 432,191" fill="none" stroke="#34d399" stroke-width="2" marker-end="url(#ga-arrow)"/>
      <text x="364" y="114" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">K, V</text>
      <text x="370" y="376" text-anchor="middle" fill="#94a3b8" font-size="10.5">Residual skip connections wrap every sub-layer so gradients flow cleanly during deep training.</text>
    `, 'Complete Transformer architecture: Encoder produces rich context (K, V); Decoder predicts the next token with causal masking.'),

    'attention-qkv': () => wrapSvg(720, 200, 'Scaled dot-product attention flow using Q, K, and V', `
      ${box(16, 26, 98, 42, 'Query (Q)', 'What I seek', '#701a75', '#e879f9')}
      ${box(16, 80, 98, 42, 'Key (K)', 'What I offer', '#1e3a8a', '#60a5fa')}
      ${box(16, 134, 98, 42, 'Value (V)', 'My info', '#065f46', '#34d399')}
      ${arrow(114, 47, 152, 66, '#e879f9')}
      ${arrow(114, 101, 152, 76, '#60a5fa')}
      ${box(156, 48, 108, 48, 'MatMul Q·Kᵀ', 'Similarity scores', '#1e293b', '#a78bfa')}
      ${arrow(264, 72, 288, 72)}
      ${box(292, 48, 92, 48, 'Scale ÷√dₖ', 'Stable grads', '#1e293b', '#818cf8')}
      ${arrow(384, 72, 408, 72)}
      ${box(412, 48, 102, 48, 'Mask + Softmax', 'Weights sum=1', '#312e81', '#22d3ee')}
      ${arrow(514, 72, 548, 105, '#22d3ee')}
      ${arrow(114, 155, 548, 125, '#34d399')}
      ${box(552, 88, 150, 56, 'Weighted Sum × V', 'Context-aware vector', '#0f766e', '#34d399')}
    `, 'Scaled dot-product attention compares Queries against Keys, normalizes scores with Softmax, and blends Values.'),

    'llm-architectures': () => wrapSvg(720, 195, 'Comparison of Encoder-only, Decoder-only, and Encoder-Decoder LLMs', `
      ${box(20, 20, 212, 155, '', '', 'rgba(30,58,138,0.28)', '#60a5fa')}
      <text x="126" y="45" text-anchor="middle" fill="#93c5fd" font-size="12.5" font-weight="800">Encoder-Only (BERT)</text>
      <text x="126" y="68" text-anchor="middle" fill="#cbd5e1" font-size="10">Bidirectional Attention</text>
      ${box(50, 82, 152, 40, 'Full Context Encoder', 'Reads left ↔ right', '#1e3a8a', '#60a5fa')}
      <text x="126" y="148" text-anchor="middle" fill="#94a3b8" font-size="9.5">Best for: Classification, NER,</text>
      <text x="126" y="162" text-anchor="middle" fill="#94a3b8" font-size="9.5">Embeddings &amp; Rerankers</text>

      ${box(254, 20, 212, 155, '', '', 'rgba(112,26,117,0.28)', '#e879f9')}
      <text x="360" y="45" text-anchor="middle" fill="#f0abfc" font-size="12.5" font-weight="800">Decoder-Only (GPT/Llama)</text>
      <text x="360" y="68" text-anchor="middle" fill="#cbd5e1" font-size="10">Causal Masked Attention</text>
      ${box(284, 82, 152, 40, 'Next-Token Decoder', 'Reads left → right only', '#701a75', '#e879f9')}
      <text x="360" y="148" text-anchor="middle" fill="#94a3b8" font-size="9.5">Best for: Chat, Code, Agents,</text>
      <text x="360" y="162" text-anchor="middle" fill="#94a3b8" font-size="9.5">Reasoning &amp; Generation</text>

      ${box(488, 20, 212, 155, '', '', 'rgba(6,95,70,0.28)', '#34d399')}
      <text x="594" y="45" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="800">Encoder-Decoder (T5)</text>
      <text x="594" y="68" text-anchor="middle" fill="#cbd5e1" font-size="10">Encode Input → Decode Out</text>
      ${box(506, 82, 82, 40, 'Encoder', 'Bidirect', '#1e3a8a', '#60a5fa')}
      ${arrow(588, 102, 598, 102, '#34d399')}
      ${box(600, 82, 82, 40, 'Decoder', 'Causal', '#065f46', '#34d399')}
      <text x="594" y="148" text-anchor="middle" fill="#94a3b8" font-size="9.5">Best for: Translation,</text>
      <text x="594" y="162" text-anchor="middle" fill="#94a3b8" font-size="9.5">Seq2Seq Summarization</text>
    `, 'The three Transformer families specialize in understanding (BERT), generation (GPT/Llama/Claude), or sequence-to-sequence mapping (T5).'),

    'llm-sampling': () => wrapSvg(720, 145, 'LLM token sampling pipeline', `
      ${box(16, 42, 112, 58, 'Raw Logits', 'Vocab scores', '#1e293b', '#818cf8')}
      ${arrow(128, 71, 152, 71)}
      ${box(156, 42, 118, 58, 'Repetition Pen.', 'Lower used tok', '#1e293b', '#f59e0b')}
      ${arrow(274, 71, 298, 71)}
      ${box(302, 42, 116, 58, 'Temperature', 'Divide logits/T', '#701a75', '#e879f9')}
      ${arrow(418, 71, 442, 71)}
      ${box(446, 42, 126, 58, 'Top-K / Top-P', 'Filter tail', '#1e3a8a', '#60a5fa')}
      ${arrow(572, 71, 596, 71)}
      ${box(600, 42, 104, 58, 'Sample', 'Next Token', '#065f46', '#34d399')}
    `, 'Before picking the next token, LLMs apply repetition penalty, temperature scaling, softmax, and Top-K/Top-P filtering.'),

    'prompt-patterns': () => wrapSvg(720, 175, 'Prompt engineering techniques progression', `
      ${box(14, 48, 120, 74, 'Zero / Few-Shot', 'Direct task +\nexamples', '#1e293b', '#60a5fa')}
      ${arrow(134, 85, 154, 85)}
      ${box(158, 48, 122, 74, 'Chain-of-Thought', 'Step-by-step\nreasoning', '#1e3a8a', '#818cf8')}
      ${arrow(280, 85, 300, 85)}
      ${box(304, 48, 122, 74, 'Self-Consistency', 'Multiple paths\n→ vote', '#4c1d95', '#a78bfa')}
      ${arrow(426, 85, 446, 85)}
      ${box(450, 48, 120, 74, 'ReAct', 'Think → Act →\nObserve', '#701a75', '#e879f9')}
      ${arrow(570, 85, 590, 85)}
      ${box(594, 48, 112, 74, 'Tree of Thoughts', 'Branch, score\n& backtrack', '#0f766e', '#22d3ee')}
    `, 'Prompting strategies progress from simple instruction/examples to multi-branch reasoning and tool-augmented loops.'),

    'llm-api-flow': () => wrapSvg(720, 155, 'LLM API request and streaming response architecture', `
      ${box(14, 46, 118, 62, 'Client / App', 'Python / React', '#1e293b', '#60a5fa')}
      ${arrow(132, 77, 158, 77)}
      ${box(162, 46, 134, 62, 'Auth & Guard', 'API Key, Rate Limit', '#312e81', '#a78bfa')}
      ${arrow(296, 77, 322, 77)}
      ${box(326, 46, 130, 62, 'LLM Provider', 'OpenAI/Gemini/Claude', '#701a75', '#e879f9')}
      ${arrow(456, 77, 482, 77)}
      ${box(486, 46, 112, 62, 'SSE Stream', 'Token chunks', '#0f766e', '#22d3ee')}
      ${arrow(598, 77, 624, 77)}
      ${box(628, 46, 78, 62, 'Usage', 'Tokens/$', '#065f46', '#34d399')}
    `, 'Never put API keys in the browser. Proxy requests through your backend with auth, retries, streaming, and token logging.'),

    'embeddings-vector-db': () => wrapSvg(720, 175, 'Embeddings and vector database indexing and search flow', `
      ${box(16, 28, 120, 52, 'Documents', 'PDF, Web, SQL', '#1e293b', '#60a5fa')}
      ${arrow(136, 54, 158, 54)}
      ${box(162, 28, 118, 52, 'Chunker', 'Size + Overlap', '#1e293b', '#818cf8')}
      ${arrow(280, 54, 302, 54)}
      ${box(306, 28, 132, 52, 'Embedding Model', '[0.12, -0.44, ...]', '#4c1d95', '#a78bfa')}
      ${arrow(438, 54, 462, 54)}
      ${box(466, 28, 236, 118, 'Vector Database (HNSW)', 'Stores vectors + metadata\nFast ANN Similarity Search\n(Chroma, FAISS, Qdrant, pgvector)', '#0f766e', '#22d3ee')}
      ${box(16, 98, 180, 48, 'User Query', 'Natural language question', '#701a75', '#e879f9')}
      ${arrow(196, 122, 236, 122)}
      ${box(240, 98, 198, 48, 'Same Embedding Model', 'Must match index vectors!', '#4c1d95', '#e879f9')}
      ${arrow(438, 122, 462, 122, '#22d3ee')}
    `, 'Both stored documents and incoming user queries must be converted using the exact same embedding model.'),

    'rag-pipeline': () => wrapSvg(740, 235, 'Complete Retrieval-Augmented Generation (RAG) architecture', `
      <text x="24" y="24" fill="#93c5fd" font-size="11" font-weight="800">INDEXING PIPELINE (Offline / Ingestion)</text>
      ${box(20, 34, 118, 52, 'Load & Clean', 'PDF / Docs / HTML', '#1e293b', '#60a5fa')}
      ${arrow(138, 60, 164, 60)}
      ${box(168, 34, 118, 52, 'Split Chunks', '500 tok, 80 overlap', '#1e293b', '#818cf8')}
      ${arrow(286, 60, 312, 60)}
      ${box(316, 34, 124, 52, 'Embed Chunks', 'Dense Vectors', '#4c1d95', '#a78bfa')}
      ${arrow(440, 60, 466, 60)}
      ${box(470, 34, 146, 52, 'Vector Store', 'Vectors + Metadata', '#0f766e', '#22d3ee')}

      <text x="24" y="128" fill="#f0abfc" font-size="11" font-weight="800">QUERY PIPELINE (Online / Real-Time)</text>
      ${box(20, 140, 108, 56, 'User Question', '', '#701a75', '#e879f9')}
      ${arrow(128, 168, 152, 168)}
      ${box(156, 140, 118, 56, 'Embed Query', 'Same model', '#4c1d95', '#e879f9')}
      ${arrow(274, 168, 298, 168)}
      ${box(302, 140, 118, 56, 'Retriever', 'Top-K + Filter', '#0f766e', '#22d3ee')}
      ${arrow(543, 86, 361, 138, '#22d3ee')}
      ${arrow(420, 168, 444, 168)}
      ${box(448, 140, 128, 56, 'Augment Prompt', 'Q + Cited Context', '#312e81', '#818cf8')}
      ${arrow(576, 168, 600, 168)}
      ${box(604, 140, 118, 56, 'LLM Answer', 'Grounded + Citations', '#065f46', '#34d399')}
    `, 'RAG separates ingestion (indexing knowledge) from generation (retrieving top-K relevant passages at question time).'),

    'advanced-rag': () => wrapSvg(740, 160, 'Advanced RAG pipeline with rewrite, hybrid retrieval, reranking, and self-check', `
      ${box(10, 48, 100, 60, 'Query Rewrite', 'HyDE / Multi-Q', '#701a75', '#e879f9')}
      ${arrow(110, 78, 130, 78)}
      ${box(134, 48, 118, 60, 'Hybrid Search', 'BM25 + Dense', '#1e3a8a', '#60a5fa')}
      ${arrow(252, 78, 272, 78)}
      ${box(276, 48, 114, 60, 'Reranker', 'Cross-Encoder', '#4c1d95', '#a78bfa')}
      ${arrow(390, 78, 410, 78)}
      ${box(414, 48, 108, 60, 'Compression', 'Keep key lines', '#1e293b', '#22d3ee')}
      ${arrow(522, 78, 542, 78)}
      ${box(546, 48, 86, 60, 'LLM Gen', 'Grounded', '#0f766e', '#34d399')}
      ${arrow(632, 78, 650, 78)}
      ${box(654, 48, 76, 60, 'Self-Check', 'CRAG/Cite', '#92400e', '#fbbf24')}
    `, 'Advanced RAG dramatically improves accuracy over naive RAG by adding query transformation, hybrid retrieval, reranking, and grounding checks.'),

    'lcel-chain': () => wrapSvg(700, 140, 'LangChain LCEL pipe composition', `
      ${box(18, 42, 112, 56, 'Input Dict', '{"q": "..."}', '#1e293b', '#60a5fa')}
      <text x="148" y="75" text-anchor="middle" fill="#e879f9" font-size="18" font-weight="800">|</text>
      ${box(166, 42, 128, 56, 'PromptTemplate', 'Runnable', '#312e81', '#a78bfa')}
      <text x="312" y="75" text-anchor="middle" fill="#e879f9" font-size="18" font-weight="800">|</text>
      ${box(330, 42, 120, 56, 'ChatModel', 'Runnable', '#701a75', '#e879f9')}
      <text x="468" y="75" text-anchor="middle" fill="#e879f9" font-size="18" font-weight="800">|</text>
      ${box(486, 42, 130, 56, 'OutputParser', 'Str / Pydantic', '#0f766e', '#34d399')}
      ${arrow(616, 70, 640, 70)}
      ${box(642, 42, 46, 56, 'Out', '', '#065f46', '#34d399')}
    `, 'Modern LangChain uses LCEL (|) so every component supports invoke(), batch(), stream(), and ainvoke() out of the box.'),

    'langgraph-stateful': () => wrapSvg(720, 230, 'LangGraph stateful workflow with conditional loop and human-in-the-loop', `
      ${box(16, 86, 78, 48, 'START', '', '#1e293b', '#60a5fa')}
      ${arrow(94, 110, 124, 110)}
      ${box(128, 80, 130, 60, 'Agent Node', 'Reads/updates State', '#4c1d95', '#a78bfa')}
      ${arrow(258, 110, 294, 110)}
      ${box(298, 80, 122, 60, 'Router Edge', 'Tool call?', '#92400e', '#fbbf24')}
      ${arrow(420, 96, 476, 62, '#22d3ee')}
      ${box(480, 26, 126, 54, 'Tool Node', 'Search / API / DB', '#0f766e', '#22d3ee')}
      <path d="M543,26 C543,6 193,6 193,78" fill="none" stroke="#22d3ee" stroke-width="1.8" marker-end="url(#ga-arrow)"/>
      <text x="368" y="20" text-anchor="middle" fill="#67e8f9" font-size="10">Cycle: feed result back to State</text>
      ${arrow(420, 126, 476, 152, '#f59e0b')}
      ${box(480, 126, 126, 54, 'Human Review', 'Interrupt/Approve', '#701a75', '#e879f9')}
      ${arrow(606, 153, 634, 153, '#34d399')}
      ${box(638, 129, 68, 48, 'END', '', '#065f46', '#34d399')}
      ${box(128, 174, 292, 36, 'Checkpointer (Postgres / SQLite / Memory)', 'Persists state for resume & time-travel', '#1e293b', '#34d399')}
    `, 'LangGraph models AI apps as stateful cyclic graphs with checkpointing, conditional routing, and human-in-the-loop interrupts.'),

    'agent-react-loop': () => wrapSvg(700, 195, 'ReAct AI agent execution loop', `
      ${box(20, 72, 110, 52, 'User Goal', 'Task input', '#1e293b', '#60a5fa')}
      ${arrow(130, 98, 162, 98)}
      ${box(166, 72, 120, 52, '1. Reason', 'LLM plans step', '#4c1d95', '#a78bfa')}
      ${arrow(286, 98, 318, 98)}
      ${box(322, 72, 120, 52, '2. Act (Tool)', 'Calls API/Code', '#701a75', '#e879f9')}
      ${arrow(442, 98, 474, 98)}
      ${box(478, 72, 120, 52, '3. Observe', 'Reads result', '#0f766e', '#22d3ee')}
      <path d="M538,72 C538,24 226,24 226,70" fill="none" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#ga-arrow)"/>
      <text x="382" y="34" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Repeat until solved or max_steps hit</text>
      ${arrow(538, 124, 538, 148, '#34d399')}
      ${box(418, 150, 240, 34, 'Final Answer + Reflect / Memory Save', '', '#065f46', '#34d399')}
    `, 'An AI agent repeats a Think → Act → Observe loop until the goal is achieved or a safety step limit is reached.'),

    'multi-agent-system': () => wrapSvg(700, 200, 'Multi-agent supervisor collaboration diagram', `
      ${box(258, 18, 184, 52, 'Supervisor / Orchestrator', 'Plans & delegates', '#701a75', '#e879f9')}
      ${arrow(290, 70, 120, 114, '#60a5fa')}
      ${arrow(350, 70, 350, 114, '#22d3ee')}
      ${arrow(410, 70, 580, 114, '#34d399')}
      ${box(24, 118, 180, 62, 'Research Agent', 'Web + RAG search', '#1e3a8a', '#60a5fa')}
      ${box(260, 118, 180, 62, 'Builder / Coder Agent', 'Writes & runs code', '#0f766e', '#22d3ee')}
      ${box(496, 118, 180, 62, 'Critic / QA Agent', 'Verifies facts & tests', '#065f46', '#34d399')}
    `, 'A multi-agent system splits complex work across specialized agents coordinated by a supervisor or shared state.'),

    'mcp-architecture': () => wrapSvg(720, 210, 'Model Context Protocol (MCP) Host, Client, and Server architecture', `
      ${box(20, 42, 180, 126, 'MCP Host', 'AI App / IDE / Chat\nHolds LLM + Permissions', '#1e3a8a', '#60a5fa')}
      ${box(242, 58, 130, 94, 'MCP Client', '1:1 connection\nJSON-RPC 2.0', '#4c1d95', '#a78bfa')}
      ${arrow(200, 105, 240, 105, '#a78bfa')}
      ${arrow(372, 82, 422, 52, '#22d3ee')}
      ${arrow(372, 105, 422, 105, '#e879f9')}
      ${arrow(372, 128, 422, 158, '#34d399')}
      ${box(426, 22, 270, 46, 'MCP Server: Tools (GitHub / SQL)', 'Executable actions via stdio / HTTP', '#0f766e', '#22d3ee')}
      ${box(426, 82, 270, 46, 'MCP Server: Resources (Files/Docs)', 'Read-only structured context', '#701a75', '#e879f9')}
      ${box(426, 142, 270, 46, 'MCP Server: Prompts (Templates)', 'Reusable guided workflows', '#065f46', '#34d399')}
    `, 'MCP standardizes how AI apps connect to external Tools, Resources, and Prompts over JSON-RPC 2.0 (stdio or Streamable HTTP).'),

    'finetuning-lora': () => wrapSvg(720, 195, 'Full Fine-Tuning vs LoRA vs QLoRA', `
      ${box(20, 28, 210, 140, '', '', 'rgba(30,41,59,0.9)', '#f43f5e')}
      <text x="125" y="52" text-anchor="middle" fill="#fb7185" font-size="12.5" font-weight="800">Full Fine-Tuning</text>
      ${box(56, 68, 138, 62, 'All Weights W', '100% trainable\nHigh GPU VRAM', '#881337', '#f43f5e')}
      <text x="125" y="152" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Highest cost &amp; flexibility</text>

      ${box(255, 28, 210, 140, '', '', 'rgba(30,41,59,0.9)', '#a78bfa')}
      <text x="360" y="52" text-anchor="middle" fill="#c4b5fd" font-size="12.5" font-weight="800">LoRA (FP16 + Adapter)</text>
      ${box(274, 68, 86, 62, 'Frozen W', 'FP16/BF16', '#1e3a8a', '#60a5fa')}
      ${box(374, 68, 72, 28, 'A (d×r)', 'Train', '#701a75', '#e879f9')}
      ${box(374, 102, 72, 28, 'B (r×d)', 'Train', '#701a75', '#e879f9')}
      <text x="360" y="152" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Trains ~1% params (ΔW = B·A)</text>

      ${box(490, 28, 210, 140, '', '', 'rgba(30,41,59,0.9)', '#34d399')}
      <text x="595" y="52" text-anchor="middle" fill="#6ee7b7" font-size="12.5" font-weight="800">QLoRA (4-bit NF4)</text>
      ${box(509, 68, 86, 62, 'Frozen W', '4-bit NF4!', '#0f766e', '#22d3ee')}
      ${box(609, 68, 72, 62, 'A &amp; B', 'BF16\nAdapters', '#065f46', '#34d399')}
      <text x="595" y="152" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Fits 7B–14B on 1 consumer GPU</text>
    `, 'LoRA freezes the base model and learns tiny low-rank adapter matrices; QLoRA adds 4-bit quantization to shrink VRAM drastically.'),

    'multimodal-arch': () => wrapSvg(720, 180, 'Multimodal Vision-Language and Diffusion flow', `
      ${box(18, 24, 128, 52, 'Image / Frame', 'Pixels', '#1e293b', '#60a5fa')}
      ${box(18, 98, 128, 52, 'Audio / Speech', 'Waveform', '#1e293b', '#22d3ee')}
      ${arrow(146, 50, 184, 62)}
      ${arrow(146, 124, 184, 110)}
      ${box(188, 30, 152, 116, 'Modality Encoders', 'ViT / CLIP / Whisper\n→ Shared Embeddings', '#4c1d95', '#a78bfa')}
      ${arrow(340, 88, 376, 88)}
      ${box(380, 42, 152, 92, 'Unified LLM Core', 'Reasons over text,\nvision &amp; audio tokens', '#701a75', '#e879f9')}
      ${arrow(532, 88, 566, 88)}
      ${box(570, 42, 132, 92, 'Multimodal Out', 'Text / TTS Audio /\nDiffusion Image', '#065f46', '#34d399')}
    `, 'Modern multimodal AI maps images, audio, and text into shared embedding spaces so one model can understand and generate across media.'),

    'ai-app-arch': () => wrapSvg(740, 195, 'Full-stack AI web application architecture', `
      ${box(14, 64, 116, 66, 'React UI', 'Chat, Stream, Upload', '#1e3a8a', '#60a5fa')}
      ${arrow(130, 97, 158, 97)}
      ${box(162, 52, 144, 90, 'FastAPI / Django', 'Auth, SSE/WS,\nRate Limit, Logs', '#312e81', '#a78bfa')}
      ${arrow(306, 74, 344, 52, '#22d3ee')}
      ${arrow(306, 97, 344, 97, '#e879f9')}
      ${arrow(306, 120, 344, 142, '#34d399')}
      ${box(348, 22, 166, 44, 'Redis Cache / Queue', 'Caching + async jobs', '#92400e', '#fbbf24')}
      ${box(348, 76, 166, 44, 'LLM / Agent Layer', 'OpenAI, Gemini, Ollama', '#701a75', '#e879f9')}
      ${box(348, 130, 166, 44, 'Postgres + pgvector', 'Users, chats, vectors', '#0f766e', '#34d399')}
      ${arrow(514, 98, 548, 98)}
      ${box(552, 58, 170, 78, 'Observability', 'Langfuse / LangSmith\nCost, Tokens, Latency', '#1e293b', '#22d3ee')}
    `, 'A production AI app pairs a streaming React UI with an async backend, Postgres/pgvector memory, Redis caching, and LLM tracing.'),

    'llm-eval-observability': () => wrapSvg(720, 155, 'LLM evaluation and observability loop', `
      ${box(14, 44, 122, 62, 'Golden Dataset', 'Q + Context + Ref', '#1e293b', '#60a5fa')}
      ${arrow(136, 75, 160, 75)}
      ${box(164, 44, 124, 62, 'LLM / RAG Run', 'Logged spans', '#4c1d95', '#a78bfa')}
      ${arrow(288, 75, 312, 75)}
      ${box(316, 44, 132, 62, 'Evaluators', 'RAGAS / DeepEval\nLLM-as-a-Judge', '#701a75', '#e879f9')}
      ${arrow(448, 75, 472, 75)}
      ${box(476, 44, 114, 62, 'Metrics', 'Faithful/Rel', '#0f766e', '#22d3ee')}
      ${arrow(590, 75, 612, 75)}
      ${box(616, 44, 90, 62, 'CI Gate', 'Pass/Fail', '#065f46', '#34d399')}
    `, 'Treat prompts and RAG changes like code: trace runs, score with datasets + judges, and block regressions before shipping.'),

    'llm-security-layers': () => wrapSvg(720, 160, 'Defense-in-depth security layers for LLM apps', `
      ${box(14, 46, 120, 66, '1. Input Guard', 'Injection & PII\nscreening', '#881337', '#f43f5e')}
      ${arrow(134, 79, 156, 79)}
      ${box(160, 46, 122, 66, '2. Isolation', 'System prompt &\ndelimiter rules', '#92400e', '#fbbf24')}
      ${arrow(282, 79, 304, 79)}
      ${box(308, 46, 126, 66, '3. Least Privilege', 'Scoped tools &\nhuman approval', '#4c1d95', '#a78bfa')}
      ${arrow(434, 79, 456, 79)}
      ${box(460, 46, 122, 66, '4. Output Guard', 'Schema & XSS\nsanitization', '#0f766e', '#22d3ee')}
      ${arrow(582, 79, 604, 79)}
      ${box(608, 46, 98, 66, '5. Audit Log', 'Secrets safe\n& alerts', '#065f46', '#34d399')}
    `, 'Never trust LLM outputs or retrieved documents blindly. Layer input filters, least-privilege tools, human approval, and output validation.'),

    'llm-serving-scaling': () => wrapSvg(720, 185, 'Production LLM serving and horizontal scaling architecture', `
      ${box(14, 62, 114, 60, 'Load Balancer', 'API Gateway', '#1e3a8a', '#60a5fa')}
      ${arrow(128, 82, 164, 52)}
      ${arrow(128, 102, 164, 132)}
      ${box(168, 22, 146, 52, 'Semantic Cache', 'Redis / Exact Match', '#92400e', '#fbbf24')}
      ${box(168, 108, 146, 52, 'Prompt Router', 'SLM vs Frontier', '#4c1d95', '#a78bfa')}
      ${arrow(314, 134, 356, 96, '#22d3ee')}
      ${box(360, 40, 198, 104, 'vLLM / TGI GPU Fleet', 'Continuous Batching\nPagedAttention KV Cache\nINT4 / FP8 Quantized', '#701a75', '#e879f9')}
      ${arrow(558, 92, 588, 92)}
      ${box(592, 46, 114, 92, 'K8s HPA', 'Autoscaling\n+ Metrics', '#065f46', '#34d399')}
    `, 'Scale LLM inference with semantic caching, smart model routing, vLLM continuous batching, KV cache optimization, and GPU autoscaling.'),

    'emerging-ai-map': () => wrapSvg(720, 195, 'Map of advanced and emerging AI directions', `
      ${box(20, 22, 158, 66, 'Reasoning Models', 'Test-time compute\n& verification', '#701a75', '#e879f9')}
      ${box(196, 22, 158, 66, 'Computer & Coding', 'Software agents\n& UI control', '#1e3a8a', '#60a5fa')}
      ${box(372, 22, 158, 66, 'Edge SLMs', 'On-device AI &\nfederated learning', '#0f766e', '#22d3ee')}
      ${box(548, 22, 152, 66, 'World Models', 'Physics & future\nsimulation', '#4c1d95', '#a78bfa')}
      ${box(98, 110, 168, 64, 'GraphRAG & KG', 'Neuro-symbolic\nstructured memory', '#065f46', '#34d399')}
      ${box(282, 110, 168, 64, 'Synthetic Data', 'Self-improving\nflywheels', '#92400e', '#fbbf24')}
      ${box(466, 110, 168, 64, 'AI Alignment', 'Safe, helpful &\nhonest goals', '#881337', '#f43f5e')}
    `, 'Frontier AI focuses on deeper reasoning, reliable autonomous action, grounded graph memory, compact edge models, and alignment.')
  };

  function render(id) {
    const fn = DIAGRAMS[id];
    return fn ? fn() : '';
  }

  function listIds() {
    return Object.keys(DIAGRAMS);
  }

  return { render, listIds };
})();
