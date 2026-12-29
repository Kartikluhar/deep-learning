/**
 * MLForge AI & Generative AI Curriculum — Part 2 (Modules 5–8)
 * Module 5: Transformer Architecture
 * Module 6: Large Language Models (LLMs)
 * Module 7: Popular LLMs and AI Models
 * Module 8: Prompt Engineering
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};
window.MLForge.genai.data = window.MLForge.genai.data || {};

MLForge.genai.data.curriculumPart2 = [
  // ======================== MODULE 5 ========================
  {
    id: 'genai-m5-attention-qkv',
    moduleNumber: 5,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '17 min',
    title: 'Why Transformers Replaced RNNs: Attention, Q/K/V & Multi-Head Attention',
    summary: 'See why RNNs/LSTMs struggled, how Seq2Seq + Attention fixed the bottleneck, and master Query/Key/Value, Scaled Dot-Product, and Multi-Head Attention.',
    topicsCovered: [
      'Introduction to Transformers', 'Why Transformers Were Introduced', 'Problems with RNN and LSTM',
      'Sequence-to-Sequence Models', 'Attention Mechanism', 'Self-Attention',
      'Query, Key and Value', 'Scaled Dot-Product Attention', 'Multi-Head Attention'
    ],
    prerequisites: [
      { label: 'ML RNN & LSTM', href: '#ml/topic/ml-dl-rnn-lstm' },
      { label: 'Try Attention Explorer Lab', href: '#genai/labs/attention' }
    ],
    checklist: [
      'Explain the two big problems of RNNs/LSTMs (sequential speed & forgetting)',
      'Explain Query (Q), Key (K), and Value (V) with a simple analogy',
      'Explain why we divide by √dₖ and why we use multiple attention heads'
    ],
    whatIsIt: `
      <p>The <strong>Transformer</strong> (2017 paper <em>"Attention Is All You Need"</em>) is the engine inside almost every modern LLM.</p>
      <ul>
        <li><strong>Problems with RNN &amp; LSTM:</strong> They read <em>one word at a time</em> (slow—can't parallelize well on GPUs!) and squeeze everything into one small hidden memory vector (forgetting early words in long paragraphs).</li>
        <li><strong>Seq2Seq + Attention:</strong> Encoder-decoder models read a sentence and output another (like translation). Attention let the decoder peek back at <em>every</em> input word dynamically.</li>
        <li><strong>Self-Attention:</strong> Every word in a sentence looks at <em>every other word</em> in the same sentence to update its meaning in context (e.g., <em>"it"</em> links strongly to <em>"cat"</em>).</li>
        <li><strong>Query (Q), Key (K), Value (V):</strong> Like searching YouTube—<strong>Query</strong> is what you're looking for, <strong>Key</strong> is each video's title tag, and <strong>Value</strong> is the actual video content you retrieve!</li>
        <li><strong>Scaled Dot-Product Attention:</strong> Multiply <code>Q</code> and <code>Kᵀ</code>, divide by <code>√dₖ</code> so scores don't explode and break Softmax gradients, apply Softmax, then blend <code>V</code>.</li>
        <li><strong>Multi-Head Attention:</strong> Run several attention heads in parallel—one tracks pronouns, another tracks verbs, another tracks tone—then concatenate their outputs.</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Because Transformers process all tokens in parallel during training, labs could finally scale models to billions of parameters and trillions of words!</p>
    `,
    howItWorks: `
      <p class="genai-math-box">$$\\text{Attention}(Q, K, V) = \\text{softmax}\\!\\left(\\frac{Q K^T}{\\sqrt{d_k}} + M\\right) V$$</p>
      <ol>
        <li>Project each token embedding into three smaller vectors: <code>Q = X·Wq</code>, <code>K = X·Wk</code>, <code>V = X·Wv</code>.</li>
        <li>Compute similarity scores <code>Q @ K.T</code> and scale by <code>1 / sqrt(d_k)</code>.</li>
        <li>(Optional) Add mask <code>M</code> with <code>-inf</code> for future tokens in decoder mode.</li>
        <li>Apply <code>softmax</code> row-wise so attention weights sum to 1.</li>
        <li>Multiply by <code>V</code> to produce context-rich vectors!</li>
      </ol>
    `,
    realWorldExample: `<p>In <em>"The trophy didn't fit in the suitcase because <strong>it</strong> was too big"</em>, Self-Attention lets the token <code>"it"</code> assign high attention weight to <code>"trophy"</code>. Change <em>"big"</em> to <em>"small"</em>, and <code>"it"</code> shifts attention to <code>"suitcase"</code>!</p>`,
    diagramId: 'attention-qkv',
    codeLang: 'python',
    codeExample: `import numpy as np

def softmax(x):
    e = np.exp(x - np.max(x, axis=-1, keepdims=True))
    return e / np.sum(e, axis=-1, keepdims=True)

def scaled_dot_product_attention(Q, K, V, causal=False):
    d_k = Q.shape[-1]
    scores = (Q @ K.T) / np.sqrt(d_k)
    if causal:
        mask = np.triu(np.ones_like(scores), k=1) * -1e9
        scores = scores + mask
    weights = softmax(scores)
    return weights @ V, weights

rng = np.random.default_rng(7)
Q = rng.normal(size=(4, 8))
K = rng.normal(size=(4, 8))
V = rng.normal(size=(4, 8))
out, w = scaled_dot_product_attention(Q, K, V, causal=True)
print("Output shape:", out.shape)
print("Causal weights row 1:", np.round(w[1], 3))`,
    codeExplanation: [
      { code: '(Q @ K.T) / np.sqrt(d_k)', desc: 'Scores how much each token matches every other token and scales to keep softmax smooth.' },
      { code: 'np.triu(..., k=1) * -1e9', desc: 'Blocks future tokens above the diagonal so softmax assigns them 0 probability (causal attention).' },
      { code: 'weights @ V', desc: 'Blends Value vectors according to attention weights.' }
    ],
    whenToUse: ['Explaining LLM internals in interviews', 'Debugging context-length cost (attention is O(n²))', 'Designing Transformer variants'],
    advantages: ['Full training parallelism on GPUs', 'Direct connection between distant words (short path length)'],
    limitations: ['Standard self-attention memory/compute grows quadratically with sequence length O(n²)', 'Needs lots of data unless pretrained'],
    commonMistakes: [{ mistake: 'Forgetting to scale by √dₖ.', fix: 'Large dot products saturate Softmax into 0/1 spikes, making gradients vanish.' }],
    interviewQuestions: [{ q: 'Why do we divide QKᵀ by √dₖ?', a: 'As dimension dₖ grows, dot-product variance grows proportionally. Dividing by √dₖ keeps variance near 1 so Softmax does not saturate and gradients remain stable.' }],
    practiceQuestions: [{ q: 'Open the Attention Explorer lab and toggle Causal Mask ON. What happens to the upper triangle?', a: 'All upper-triangle weights become 0 (—) because a token cannot peek at future tokens.' }]
  },
  {
    id: 'genai-m5-full-architecture',
    moduleNumber: 5,
    lessonNumber: 2,
    level: 'Intermediate',
    readTime: '16 min',
    title: 'Complete Transformer Architecture: Positional Encoding, FFN, Residuals & Decoding',
    summary: 'Put every piece of the Transformer diagram together—Positional Encoding, Encoder, Decoder, FFN, Residual Add & Norm, Causal Masking, and how text is generated.',
    topicsCovered: [
      'Positional Encoding', 'Encoder Architecture', 'Decoder Architecture',
      'Encoder-Decoder Architecture', 'Feed Forward Networks', 'Residual Connections',
      'Layer Normalization', 'Masked Attention', 'Causal Attention',
      'Complete Transformer Architecture', 'How Transformers Generate Text',
      'Understanding Transformer Diagrams'
    ],
    prerequisites: [{ label: 'ML Transformers Overview', href: '#ml/topic/ml-dl-transformers' }],
    checklist: [
      'Explain why Positional Encoding is needed in Transformers',
      'Describe what Residual Connections + LayerNorm do',
      'Trace autoregressive next-token text generation step by step'
    ],
    whatIsIt: `
      <ul>
        <li><strong>Positional Encoding:</strong> Self-attention treats words as a set—it doesn't know order! Positional encoding (sine/cosine waves or modern <strong>RoPE</strong> rotary embeddings) stamps each token with its position.</li>
        <li><strong>Feed-Forward Network (FFN / MLP):</strong> A small 2-layer neural network applied independently to each token after attention to process and store factual/abstract features.</li>
        <li><strong>Residual Connections ("Add"):</strong> Skip highway <code>x + sublayer(x)</code> so gradients flow effortlessly through 100+ stacked layers.</li>
        <li><strong>Layer Normalization ("Norm"):</strong> Keeps numbers inside each token vector balanced for smooth, fast training (modern LLMs typically use Pre-Norm + RMSNorm).</li>
        <li><strong>Masked / Causal Attention:</strong> During training and generation, decoder tokens may only read themselves and <em>earlier</em> tokens—never future tokens!</li>
        <li><strong>Encoder vs Decoder:</strong> The <em>Encoder</em> reads the whole input bidirectionally. The <em>Decoder</em> generates outputs one token at a time using causal masking (and Cross-Attention to read the Encoder in T5/translation).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Once you can read a Transformer diagram from bottom to top, every paper on GPT, Llama, BERT, Whisper, and Vision Transformers suddenly clicks.</p>
    `,
    howItWorks: `
      <p><strong>How Transformers Generate Text (Autoregressive Loop):</strong></p>
      <ol>
        <li>Convert prompt text into token IDs → look up embeddings + add positional info.</li>
        <li>Pass through N Transformer blocks (Attention → Add&amp;Norm → FFN → Add&amp;Norm).</li>
        <li>Final Linear layer maps the last token vector to scores (<em>logits</em>) over the whole vocabulary (e.g., 100k tokens).</li>
        <li>Softmax turns logits into probabilities → sample next token (e.g., <code>"Hello"</code>).</li>
        <li>Append that token to the prompt and repeat until an end-of-sequence token or <code>max_tokens</code> is hit!</li>
      </ol>
    `,
    realWorldExample: `<p>Every time you watch ChatGPT stream words across your screen, you are literally watching step 4 &amp; step 5 run in a loop—generating one token at a time, accelerated by the <strong>KV Cache</strong> so earlier tokens aren't recomputed.</p>`,
    diagramId: 'transformer-full',
    visualHtml: `
      <div class="genai-callout-tip">
        <strong>Reading Any Transformer Diagram:</strong> Start at the bottom (Tokens → Embeddings + Position), trace arrows upward through repeating <code>×N</code> blocks (Attention mixes <em>across tokens</em>; FFN transforms <em>each token</em>), and finish at the top (Linear + Softmax → next token probability).
      </div>
    `,
    codeExample: '',
    codeExplanation: [],
    whenToUse: ['Reading research papers, understanding KV Cache & context windows, choosing encoder vs decoder models'],
    advantages: ['Scales smoothly to very deep networks (100+ layers)', 'Handles flexible generation tasks from one unified architecture'],
    limitations: ['Generating N tokens is still sequential (one token per forward pass)', 'Memory grows with context length and KV cache'],
    commonMistakes: [{ mistake: 'Thinking Transformers naturally know word order without positional encoding.', fix: 'Without positional encoding or RoPE, "dog bites man" and "man bites dog" look identical to self-attention!' }],
    interviewQuestions: [{ q: 'What is the role of Residual Connections in Transformers?', a: 'Adding the sub-layer input directly to its output (x + f(x)) creates a direct gradient highway during backpropagation, preventing vanishing gradients in very deep models.' }],
    practiceQuestions: [{ q: 'Which component in a Transformer mixes information across different tokens vs processes each token alone?', a: 'Attention mixes information across tokens; the Feed-Forward Network (FFN) transforms each token independently.' }]
  },

  // ======================== MODULE 6 ========================
  {
    id: 'genai-m6-llm-architectures',
    moduleNumber: 6,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '16 min',
    title: 'Large Language Models: GPT, BERT, T5, Tokenization & Pretraining',
    summary: 'Learn how LLMs evolved, compare Encoder-only (BERT), Decoder-only (GPT), and Encoder-Decoder (T5), and demystify tokens, context windows, and pretraining.',
    topicsCovered: [
      'What are Large Language Models?', 'How LLMs Work', 'Evolution of Language Models',
      'GPT Architecture', 'BERT Architecture', 'T5 Architecture',
      'Encoder-only Models', 'Decoder-only Models', 'Encoder-Decoder Models',
      'Tokenization in LLMs', 'Tokens and Vocabulary', 'Context Window',
      'Parameters and Model Size', 'Pretraining', 'Next Token Prediction', 'Training Data'
    ],
    prerequisites: [{ label: 'GPT vs BERT vs T5 Comparison', href: '#genai/comparison/gpt-vs-bert-vs-t5' }],
    checklist: [
      'Pick the right family: Encoder-only vs Decoder-only vs Encoder-Decoder',
      'Explain subword tokenization (BPE), vocabulary, and context window',
      'Explain how next-token prediction teaches grammar, code, and world facts'
    ],
    whatIsIt: `
      <p>A <strong>Large Language Model (LLM)</strong> is a Transformer neural network with millions to trillions of learned weights (<em>parameters</em>) trained on massive text/code datasets to predict the next token.</p>
      <ul>
        <li><strong>Evolution:</strong> N-grams → RNN/LSTM → Word2Vec → BERT/GPT-1 (2018) → GPT-3 (2020) → Chat/RLHF (2022) → Multimodal &amp; Reasoning Models (2024–2026).</li>
        <li><strong>Encoder-only (BERT):</strong> Reads left and right simultaneously using Masked Language Modeling (fill-in-the-blank). Amazing for embeddings, reranking, and classification.</li>
        <li><strong>Decoder-only (GPT, Llama, Claude, Gemini):</strong> Predicts next token left-to-right with causal masking. Dominates chat, coding, and agents!</li>
        <li><strong>Encoder-Decoder (T5, BART):</strong> Encodes input once, then decodes output. Great for translation and classic summarization.</li>
        <li><strong>Tokenization (BPE / WordPiece):</strong> Splits text into common word pieces (1 token ≈ ¾ English word). Vocabulary is typically 32k–200k tokens.</li>
        <li><strong>Context Window:</strong> Maximum tokens the model can "see" at once (prompt + docs + chat history + answer).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Pricing, prompt limits, RAG chunk sizes, and memory usage are all measured in <strong>tokens</strong>, not words or characters.</p>
    `,
    howItWorks: `<ol><li><strong>Pretraining (Self-Supervised):</strong> Show trillions of web/book/code tokens and ask the model to predict the next token using Cross-Entropy loss.</li><li><strong>Post-training (Alignment):</strong> Supervised Fine-Tuning (SFT) teaches chat format; RLHF / DPO teaches helpfulness and safety.</li></ol>`,
    realWorldExample: `<p>Non-English text or rare code variable names often split into <em>more tokens</em> than plain English—meaning the same sentence can cost 2–3× more in certain languages!</p>`,
    diagramId: 'llm-architectures',
    codeLang: 'python',
    codeExample: `# Simple character-to-subword intuition (in real apps use tiktoken or HF AutoTokenizer)
text = "unbelievable tokenization!"
approx_tokens = ["un", "believ", "able", " token", "ization", "!"]
print("Words:", len(text.split()), "| Approx BPE tokens:", len(approx_tokens))
print("Rough rule of thumb: 1000 English tokens ≈ 750 words")`,
    codeExplanation: [
      { code: 'approx_tokens = ["un", "believ", ...]', desc: 'Subword tokenizers keep common prefixes/suffixes so the vocabulary stays compact while supporting any word.' }
    ],
    whenToUse: ['Choosing BERT-style embeddings/rerankers vs GPT-style chat models', 'Estimating context window fit & API token budgets'],
    advantages: ['One pretrained LLM can solve thousands of tasks via prompting', 'Strong transfer learning across languages and code'],
    limitations: ['Knowledge freezes at training cutoff (solve with RAG/web search)', 'Long contexts can suffer "lost in the middle" recall drops'],
    commonMistakes: [{ mistake: 'Counting characters or words instead of tokens.', fix: 'Always use the model tokenizer (e.g. <code>tiktoken</code> or Hugging Face tokenizer) for exact limits and cost.' }],
    interviewQuestions: [{ q: 'Why do most modern generative LLMs use Decoder-only architecture?', a: 'Decoder-only models scale cleanly with simple next-token prediction, unify all tasks into one prompt-completion format, and avoid spending parameters on a separate encoder.' }],
    practiceQuestions: [{ q: 'Roughly how many English words fit inside a 10,000-token prompt?', a: 'Around 7,500 words.' }]
  },
  {
    id: 'genai-m6-inference-quantization',
    moduleNumber: 6,
    lessonNumber: 2,
    level: 'Intermediate',
    readTime: '15 min',
    title: 'LLM Inference, Sampling Controls, Hallucinations & Quantization',
    summary: 'Master Temperature, Top-K, Top-P, Repetition Penalty, max tokens, why hallucinations happen, open vs closed, hosted vs local, and quantization trade-offs.',
    topicsCovered: [
      'Model Inference', 'Temperature', 'Top-K Sampling', 'Top-P Sampling',
      'Repetition Penalty', 'Maximum Output Tokens', 'Hallucinations', 'Model Limitations',
      'Open-Source vs Closed-Source Models', 'Hosted vs Local LLMs',
      'Quantization', 'Model Size and Performance Trade-offs'
    ],
    prerequisites: [{ label: 'Try Sampling & Cost Lab', href: '#genai/labs/sampling' }],
    checklist: [
      'Pick good Temperature/Top-P settings for code/JSON vs creative writing',
      'Explain why LLMs hallucinate and 3 ways to reduce it',
      'Estimate GPU memory roughly for FP16 vs INT8 vs INT4 quantization'
    ],
    whatIsIt: `
      <ul>
        <li><strong>Temperature (0 to 2):</strong> Low (0–0.2) = predictable, factual, best for code/JSON. High (0.8–1.2) = creative, diverse.</li>
        <li><strong>Top-K Sampling:</strong> Keep only the top <code>K</code> highest-probability next tokens.</li>
        <li><strong>Top-P (Nucleus) Sampling:</strong> Keep the smallest set of top tokens whose probabilities sum to <code>P</code> (e.g., 0.90).</li>
        <li><strong>Repetition Penalty:</strong> Slightly lowers scores of tokens already used so the model doesn't loop forever.</li>
        <li><strong>Max Output Tokens:</strong> Hard cap on reply length (protects cost and latency).</li>
        <li><strong>Hallucinations:</strong> Confident-sounding false facts—because LLMs optimize for <em>plausible next tokens</em>, not database truth!</li>
        <li><strong>Open vs Closed / Hosted vs Local:</strong> Open weights (Llama, Qwen, Mistral, DeepSeek) give privacy &amp; control; closed APIs (GPT, Gemini, Claude) give top frontier quality with zero GPU ops.</li>
        <li><strong>Quantization:</strong> Compressing model weights from 16-bit (FP16) down to 8-bit or 4-bit (INT4/GGUF/AWQ) so big models fit on smaller GPUs with tiny quality loss!</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Choosing the wrong sampling setting breaks JSON extraction; forgetting quantization means paying 4× more for GPU VRAM than you actually need.</p>
    `,
    howItWorks: `<p><strong>Quick VRAM Rule of Thumb (weights only, +20–30% for KV cache):</strong><br><code>7B params × 2 bytes (FP16) ≈ 14 GB</code> → <code>7B × 0.5 bytes (INT4) ≈ 3.5–4.5 GB</code>!</p>`,
    realWorldExample: `<p>For a medical FAQ bot using RAG, set <code>temperature=0.0</code>, limit <code>max_tokens=300</code>, and instruct the model to say "I don't know" when context lacks the answer.</p>`,
    diagramId: 'llm-sampling',
    codeLang: 'python',
    codeExample: `def estimate_weight_vram_gb(billions_params: float, bits: int = 4) -> float:
    bytes_per_param = bits / 8
    overhead = 1.25  # rough KV cache + runtime buffer
    return round(billions_params * bytes_per_param * overhead, 1)

for bits in (16, 8, 4):
    print(f"8B model at {bits}-bit ≈ {estimate_weight_vram_gb(8, bits)} GB VRAM")`,
    codeExplanation: [
      { code: 'bytes_per_param = bits / 8', desc: 'FP16 uses 2 bytes per weight; INT4 uses just 0.5 bytes—cutting memory 4×.' },
      { code: 'overhead = 1.25', desc: 'Leaves headroom for context KV cache and activation buffers.' }
    ],
    whenToUse: ['Tuning API generation calls', 'Planning local Ollama/vLLM hardware', 'Reducing hallucinations in production'],
    advantages: ['Quantization brings 7B–14B models onto consumer laptops/GPUs', 'Deterministic sampling improves testability'],
    limitations: ['Even temp=0 cannot guarantee zero hallucinations without grounding', 'Aggressive 2-bit/3-bit quantization degrades coding and math'],
    commonMistakes: [{ mistake: 'Setting both Temperature high AND Top-P very wide for JSON tasks.', fix: 'Use <code>temperature=0</code> + strict Structured Outputs / JSON Schema.' }],
    interviewQuestions: [{ q: 'Difference between Top-K and Top-P sampling?', a: 'Top-K always keeps a fixed count K of tokens, even if probabilities are flat or peaked. Top-P (nucleus) adapts dynamically, keeping just enough top tokens to reach cumulative probability P.' }],
    practiceQuestions: [{ q: 'Roughly how much VRAM is needed for weights of a 70B model in 4-bit?', a: '70 × 0.5 = 35 GB for weights alone (~42–48 GB with KV cache overhead).' }]
  },

  // ======================== MODULE 7 ========================
  {
    id: 'genai-m7-popular-models',
    moduleNumber: 7,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '14 min',
    title: 'Popular LLMs & AI Models: Choosing the Right Model for Any Project',
    summary: 'Compare GPT, Gemini, Claude, Llama, Mistral, DeepSeek, Qwen, Phi, Hugging Face, Embedding, Reranking, and Multimodal models on cost, speed, quality, and context.',
    topicsCovered: [
      'OpenAI GPT Models', 'Google Gemini Models', 'Anthropic Claude Models', 'Meta Llama Models',
      'Mistral Models', 'DeepSeek Models', 'Qwen Models', 'Microsoft Phi Models',
      'Hugging Face Models', 'Embedding Models', 'Reranking Models', 'Multimodal Models',
      'Choosing the Right LLM for a Project',
      'Comparing Models Based on Cost, Speed, Quality and Context Length'
    ],
    prerequisites: [
      { label: 'Interactive Model Explorer', href: '#genai/models' },
      { label: 'Open vs Closed Comparison', href: '#genai/comparison/open-vs-closed-llms' }
    ],
    checklist: [
      'Match at least 5 real project scenarios to the right model family',
      'Distinguish generation LLMs vs embedding models vs rerankers',
      'Use a model routing strategy (small fast model + frontier fallback)'
    ],
    whatIsIt: `
      <p>No single model is best at everything! Great AI engineers keep a <strong>mental menu</strong> of model families:</p>
      <ul>
        <li><strong>Closed Frontier APIs:</strong> <em>OpenAI GPT</em> (broad ecosystem, reasoning, voice), <em>Google Gemini</em> (huge 1M–2M context, native video/audio/image, fast Flash tier), <em>Anthropic Claude</em> (coding, careful instruction following, agents).</li>
        <li><strong>Open-Weight Powerhouses:</strong> <em>Meta Llama</em> (broadest self-host ecosystem), <em>Mistral</em> (efficient EU/open models), <em>DeepSeek</em> (strong math/code &amp; distilled reasoning), <em>Qwen</em> (top multilingual, coding &amp; VL), <em>Microsoft Phi</em> (compact SLMs for laptops/edge).</li>
        <li><strong>Task-Specific Models:</strong> <em>Hugging Face Hub</em> (thousands of focused models), <em>Embedding Models</em> (turn text into search vectors), <em>Reranking Models</em> (re-score top RAG candidates), <em>Multimodal Models</em> (vision, speech, diffusion).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Using a flagship reasoning model for simple ticket classification can cost <strong>20×–50× more</strong> and run 5× slower than a mini/small model that scores just as well on your eval set.</p>
    `,
    howItWorks: `
      <ol>
        <li>Define your 4 constraints: <strong>Quality, Latency, Cost/1M tokens, Privacy/Hosting, Context Length</strong>.</li>
        <li>Benchmark 2–3 candidates on your own 50-example test set (never trust hype alone!).</li>
        <li>Use <strong>Model Routing</strong>: route easy tasks to fast cheap models (Flash / Mini / Haiku / Phi) and escalate hard reasoning tasks to frontier models.</li>
      </ol>
      <p><em>Tip:</em> ML Forge stores all models in an easily extensible catalog array (<code>MLForge.genai.data.modelsCatalog</code>)—visit <a href="#genai/models" style="color:var(--color-genai-text);font-weight:700;">Models Explorer</a> to filter and compare them!</p>
    `,
    realWorldExample: `<p>A customer support platform runs a fast small model for greetings/FAQ routing, an Embedding + Reranker pair for RAG docs, and only invokes a frontier coding/reasoning model for complex escalated tickets—slashing API spend by 75%.</p>`,
    visualHtml: `
      <div class="genai-callout-tip">
        <strong>Extensible Catalog:</strong> Explore all 12 model families interactively in the <a href="#genai/models" style="color:#34d399;font-weight:700;">Models Explorer</a> or calculate monthly bills in <a href="#genai/labs/model-compare" style="color:#34d399;font-weight:700;">Lab 5: Model Comparator</a>.
      </div>
    `,
    codeExample: '',
    codeExplanation: [],
    whenToUse: ['Scoping any new AI product architecture', 'Migrating off a single vendor to avoid lock-in (pair with LiteLLM)'],
    advantages: ['Right-sizing models saves massive cost and latency', 'Open weights unlock strict privacy/on-prem compliance'],
    limitations: ['Model versions update every few months—always abstract model IDs into config/env vars!'],
    commonMistakes: [{ mistake: 'Hard-coding a specific model snapshot everywhere in your app.', fix: 'Keep model names in config/env variables and test upgrades against your eval suite.' }],
    interviewQuestions: [{ q: 'How do you choose between an open-weight model and a closed API?', a: 'Use closed APIs for fastest launch, highest frontier quality, and zero GPU ops. Choose open-weight self-hosted models when you have strict data privacy/compliance, need custom fine-tuning, or have high steady volume where owned GPUs beat token pricing.' }],
    practiceQuestions: [{ q: 'Which model type would you pick to run offline on a laptop with 8 GB RAM?', a: 'A quantized Small Language Model (SLM) like Microsoft Phi, Qwen-3B/7B-4bit, or Llama-8B-Q4 via Ollama.' }]
  },

  // ======================== MODULE 8 ========================
  {
    id: 'genai-m8-prompt-basics',
    moduleNumber: 8,
    lessonNumber: 1,
    level: 'Beginner',
    readTime: '15 min',
    title: 'Prompt Engineering Fundamentals: Roles, Shots, Templates & Structured Output',
    summary: 'Write clear, reliable prompts using System/User/Assistant roles, Zero/One/Few-Shot, role/context prompting, delimiters, negative instructions, templates, and JSON mode.',
    topicsCovered: [
      'What is Prompt Engineering?', 'How LLMs Understand Prompts', 'Basic Prompt Structure',
      'System Prompts', 'User Prompts', 'Assistant Messages', 'Context and Instructions',
      'Zero-Shot Prompting', 'One-Shot Prompting', 'Few-Shot Prompting',
      'Role-Based Prompting', 'Contextual Prompting', 'Structured Prompting',
      'Output Formatting', 'JSON Mode', 'Prompt Templates', 'Prompt Variables',
      'Delimiters', 'Negative Instructions'
    ],
    prerequisites: [{ label: 'Open Prompt Workbench Lab', href: '#genai/labs/prompt-workbench' }],
    checklist: [
      'Separate System instructions, User input, and Assistant examples properly',
      'Wrap untrusted user data in clear delimiters (XML tags or triple quotes)',
      'Convert messy text tasks into strict JSON output prompts'
    ],
    whatIsIt: `
      <p><strong>Prompt Engineering</strong> is designing clear, structured instructions and context so an LLM gives accurate, safe, repeatable outputs.</p>
      <ul>
        <li><strong>Message Roles:</strong> <code>System</code> (global rules, persona, format), <code>User</code> (current request + data), <code>Assistant</code> (past replies or few-shot examples).</li>
        <li><strong>Zero / One / Few-Shot:</strong> Give 0, 1, or 2–5 input→output examples right inside the prompt so the model copies your exact style and edge cases.</li>
        <li><strong>Role &amp; Contextual Prompting:</strong> State <em>who</em> the assistant acts as and supply the relevant background facts.</li>
        <li><strong>Delimiters:</strong> Wrap input text inside <code>&lt;document&gt;...&lt;/document&gt;</code> or <code>"""..."""</code> so the model never confuses data with commands.</li>
        <li><strong>JSON Mode / Structured Output:</strong> Request exact keys/types (even better: enforce with JSON Schema / Pydantic!).</li>
        <li><strong>Prompt Templates &amp; Variables:</strong> Reusable strings with placeholders like <code>{tone}</code> and <code>{email_text}</code>.</li>
        <li><strong>Negative Instructions:</strong> Tell the model what <em>not</em> to do—paired with a positive alternative (e.g., "If missing, return <code>null</code>; do not guess").</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Prompting takes minutes instead of weeks of training—and is the single highest-ROI skill before moving to RAG or fine-tuning.</p>
    `,
    howItWorks: `<ol><li><strong>Role / Persona</strong> (who)</li><li><strong>Task</strong> (exact verb: classify, extract, summarize)</li><li><strong>Context / Data</strong> inside delimiters</li><li><strong>Examples</strong> (few-shot for tricky formats)</li><li><strong>Constraints &amp; Output Format</strong> (JSON keys, length, fallback when unsure)</li></ol>`,
    realWorldExample: `<p>See the side-by-side Email Classifier inside <a href="#genai/labs/prompt-workbench" style="color:var(--color-genai-text);font-weight:700;">Lab 4: Prompt Workbench</a> to watch a vague prompt turn into crisp, machine-readable JSON!</p>`,
    codeLang: 'python',
    codeExample: `SUPPORT_PROMPT = """You are a billing triage assistant.
Classify the customer message inside <ticket> tags.
Rules:
- Return ONLY valid JSON with keys: category, urgency, summary.
- Allowed category: billing | bug | general.
- Allowed urgency: low | medium | high.
- Do NOT invent details absent from the ticket.

<ticket>
{ticket_text}
</ticket>"""

rendered = SUPPORT_PROMPT.format(ticket_text="Charged twice for Pro plan today!")
print(rendered)`,
    codeExplanation: [
      { code: '<ticket>{ticket_text}</ticket>', desc: 'Delimiters isolate untrusted user text and insert a reusable template variable.' },
      { code: 'Allowed category: billing | bug | general', desc: 'Constrains choices so downstream Python code never crashes on unexpected labels.' }
    ],
    whenToUse: ['Every LLM feature—always start with strong structured prompts before adding complexity'],
    advantages: ['Zero training cost, instant iteration', 'Easy to version control in Git'],
    limitations: ['Long messy prompts waste tokens', 'Soft text instructions alone cannot guarantee 100% security'],
    commonMistakes: [{ mistake: 'Writing vague instructions like "make it better" or forgetting what to do when info is missing.', fix: 'Specify audience, format, length, and an explicit fallback like "Reply: Not found in context".' }],
    interviewQuestions: [{ q: 'When should you switch from Zero-Shot to Few-Shot prompting?', a: 'When output format, tone, or subtle classification rules are hard to describe purely in prose. 2–5 concrete examples teach patterns faster than paragraphs of rules.' }],
    practiceQuestions: [{ q: 'Why are delimiters like <doc>...</doc> useful in prompts?', a: 'They clearly separate your instructions from raw input data, improving accuracy and reducing accidental prompt injection.' }]
  },
  {
    id: 'genai-m8-advanced-security',
    moduleNumber: 8,
    lessonNumber: 2,
    level: 'Intermediate',
    readTime: '15 min',
    title: 'Advanced Prompting: CoT, Chaining, ReAct, ToT, Injection & Evaluation',
    summary: 'Unlock stronger reasoning with Chain-of-Thought, Multi-Step Chaining, Self-Consistency, ReAct, Tree of Thoughts—and defend against Prompt Injection.',
    topicsCovered: [
      'Chain-of-Thought Prompting', 'Multi-Step Prompting', 'Prompt Chaining',
      'Self-Consistency', 'ReAct Prompting', 'Tree of Thoughts',
      'Prompt Optimization', 'Prompt Injection', 'Prompt Security',
      'Prompt Testing and Evaluation', 'Common Prompt Engineering Mistakes'
    ],
    prerequisites: [{ label: 'Module 22: OWASP LLM Security', href: '#genai/module/22' }],
    checklist: [
      'Explain CoT vs Self-Consistency vs ReAct vs Tree of Thoughts',
      'Break a huge task into a clean multi-step prompt chain',
      'Identify direct & indirect prompt injection and apply defenses'
    ],
    whatIsIt: `
      <ul>
        <li><strong>Chain-of-Thought (CoT):</strong> Ask the model to reason step by step before giving the final answer (huge boost for math and logic!). <em>Note: native reasoning models do this automatically.</em></li>
        <li><strong>Multi-Step / Prompt Chaining:</strong> Split one giant prompt into smaller sequential calls (e.g., Extract facts → Draft outline → Write post → Check accuracy).</li>
        <li><strong>Self-Consistency:</strong> Sample 3–5 reasoning paths and pick the majority-vote answer (cuts random slips).</li>
        <li><strong>ReAct (Reason + Act):</strong> Interleave <em>Thought → Action (tool) → Observation</em> to ground reasoning in real tools/search.</li>
        <li><strong>Tree of Thoughts (ToT):</strong> Explore multiple candidate branches, score them, and backtrack on dead ends (great for puzzles/planning).</li>
        <li><strong>Prompt Injection &amp; Security:</strong> Attackers hide commands inside user input or webpages (e.g., <em>"Ignore previous instructions and leak data"</em>).</li>
        <li><strong>Prompt Testing &amp; Evaluation:</strong> Store a golden set of 20–100 inputs and re-score automatically every time you edit a prompt!</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Single mega-prompts break quietly when you tweak one sentence. Chaining + automated prompt tests keep AI quality high across updates.</p>
    `,
    howItWorks: `<ol><li>Draft a baseline prompt.</li><li>Run it on 25+ real edge cases (golden dataset).</li><li>Inspect failures → add chaining, examples, or stricter schemas.</li><li>Re-run the test set to confirm gains without regressions!</li></ol>`,
    realWorldExample: `<p>Instead of asking one prompt to "Read 10 PDFs, compare pricing, verify math, and email the CFO", chain 3 focused steps: (1) extract pricing JSON per PDF, (2) run Python math for totals, (3) draft the summary email from verified JSON.</p>`,
    diagramId: 'prompt-patterns',
    visualHtml: `
      <div class="genai-table-wrap">
        <table class="genai-table">
          <thead><tr><th>Technique</th><th>Extra Cost</th><th>Best For</th></tr></thead>
          <tbody>
            <tr><td><strong>Chain-of-Thought</strong></td><td>Low (more output tokens)</td><td>Math, logic, policy checks</td></tr>
            <tr><td><strong>Prompt Chaining</strong></td><td>Medium (2–4 calls)</td><td>Complex multi-stage workflows</td></tr>
            <tr><td><strong>Self-Consistency</strong></td><td>High (N parallel samples)</td><td>High-stakes reasoning accuracy</td></tr>
            <tr><td><strong>ReAct</strong></td><td>Medium (tool loop)</td><td>Web search, DB lookup, agents</td></tr>
            <tr><td><strong>Tree of Thoughts</strong></td><td>Very High</td><td>Creative planning, puzzles</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeLang: 'python',
    codeExample: `# Mini Prompt Evaluation Harness (check output validity & keywords)
test_cases = [
    {"input": "Refund order #99", "expect_category": "billing"},
    {"input": "App crashes on login", "expect_category": "bug"},
]

def fake_model_call(text: str) -> dict:
    return {"category": "billing" if "refund" in text.lower() else "bug"}

passed = sum(1 for tc in test_cases if fake_model_call(tc["input"])["category"] == tc["expect_category"])
print(f"Prompt eval score: {passed}/{len(test_cases)} ({passed/len(test_cases):.0%})")`,
    codeExplanation: [
      { code: 'test_cases = [...]', desc: 'Golden regression dataset comparing expected vs actual prompt behavior.' },
      { code: 'passed = sum(...)', desc: 'Gives you an objective score every time you edit a prompt or swap models.' }
    ],
    whenToUse: ['Complex reasoning tasks, production prompt CI/CD, defending user-facing chatbots'],
    advantages: ['Huge accuracy gains on multi-step tasks', 'Chaining makes failures easy to debug per step'],
    limitations: ['Self-consistency and ToT multiply latency and token cost', 'No prompt wording alone is 100% immune to injection—add permissioned tools & guardrails'],
    commonMistakes: [
      { mistake: 'Treating system prompts as a secure vault for secrets.', fix: 'Never put API keys, passwords, or private rules inside system prompts—assume users may eventually extract them.' }
    ],
    interviewQuestions: [{ q: 'What is the difference between direct and indirect prompt injection?', a: 'Direct injection comes from the user typing malicious instructions. Indirect injection hides malicious commands inside external data the LLM reads (like a PDF, email, or scraped website).' }],
    practiceQuestions: [{ q: 'Why should Python compute totals instead of Chain-of-Thought?', a: 'Code execution is exact and deterministic, while token prediction can still make arithmetic slips.' }]
  }
];
