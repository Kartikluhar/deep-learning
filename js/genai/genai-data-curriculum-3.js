/**
 * MLForge AI & Generative AI Curriculum — Part 3 (Modules 9–12)
 * Module 9: Working with LLM APIs
 * Module 10: Embeddings and Vector Databases
 * Module 11: Retrieval-Augmented Generation (RAG)
 * Module 12: LangChain (Modern LCEL / v0.3+ practices)
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};
window.MLForge.genai.data = window.MLForge.genai.data || {};

MLForge.genai.data.curriculumPart3 = [
  // ======================== MODULE 9 ========================
  {
    id: 'genai-m9-llm-api-sdks',
    moduleNumber: 9,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '16 min',
    title: 'Working with LLM APIs: OpenAI, Gemini, Claude & Hugging Face',
    summary: 'Send chat completions, system instructions, and conversation history safely using REST and modern Python SDKs for OpenAI, Gemini, Claude, and Hugging Face.',
    topicsCovered: [
      'What is an LLM API?', 'API Keys and Authentication', 'REST APIs for LLMs',
      'OpenAI API', 'Gemini API', 'Claude API', 'Hugging Face Inference API',
      'Sending Messages to Models', 'Chat Completions', 'System Instructions',
      'Conversation History', 'Maintaining Context', 'Environment Variables', 'API Security'
    ],
    prerequisites: [{ label: 'FastAPI Hub (Backend Proxy)', href: '#fastapi/dashboard' }],
    checklist: [
      'Keep API keys strictly on the backend using env vars',
      'Maintain multi-turn chat history by sending the message array',
      'Compare the current SDK entrypoints for OpenAI, Gemini, Claude, and HF'
    ],
    whatIsIt: `
      <p>An <strong>LLM API</strong> is a web endpoint hosted by a provider (OpenAI, Google, Anthropic, Hugging Face) so your app can send text/images over HTTPS and get model completions back—no GPUs required!</p>
      <p><strong>Crucial Concept — LLM APIs are Stateless:</strong> The model forgets everything after each call unless you manage <strong>conversation history</strong> by sending prior <code>user</code> and <code>assistant</code> messages back (or using a session/thread API).</p>
    `,
    whyNeedIt: `
      <p>Using modern official SDKs gives you streaming, retries, structured outputs, and tool calling out of the box—letting you ship an AI app in an afternoon.</p>
    `,
    howItWorks: `<ol><li>Load your API key from <code>os.environ</code>.</li><li>Pass system instructions + message list + model name.</li><li>Read the generated text and log <code>usage</code> (input/output tokens).</li></ol>`,
    realWorldExample: `<p>Every web chat app stores messages in PostgreSQL. When a user sends message #6, your backend loads messages #1–#5 (or a summary if long), appends #6, calls the LLM API, and saves reply #7.</p>`,
    diagramId: 'llm-api-flow',
    codeLang: 'python',
    codeExample: `# Modern official Python SDK snippets (install: openai, google-genai, anthropic, huggingface_hub)
import os

# 1. OpenAI (Responses / Chat Completions)
# from openai import OpenAI
# client = OpenAI()  # reads OPENAI_API_KEY
# resp = client.chat.completions.create(
#     model="gpt-4o-mini",
#     messages=[
#         {"role": "system", "content": "Reply in simple English."},
#         {"role": "user", "content": "What is a token?"}
#     ]
# )
# print(resp.choices[0].message.content)

# 2. Google Gemini (modern google-genai SDK)
# from google import genai
# gclient = genai.Client()  # reads GEMINI_API_KEY
# r = gclient.models.generate_content(model="gemini-2.5-flash", contents="What is a token?")
# print(r.text)

# 3. Anthropic Claude
# import anthropic
# aclient = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY
# msg = aclient.messages.create(
#     model="claude-3-5-sonnet-latest", max_tokens=256,
#     system="Reply in simple English.",
#     messages=[{"role": "user", "content": "What is a token?"}]
# )
# print(msg.content[0].text)

# 4. Hugging Face InferenceClient
# from huggingface_hub import InferenceClient
# hf = InferenceClient(token=os.getenv("HF_TOKEN"))
print("API key loaded:", bool(os.getenv("OPENAI_API_KEY")))`,
    codeExplanation: [
      { code: 'from google import genai', desc: 'Uses the current unified Google GenAI SDK (replacing older legacy google-generativeai examples).' },
      { code: 'messages=[{"role": "system", ...}, {"role": "user", ...}]', desc: 'Passing the message list lets you control instructions and carry conversation history.' }
    ],
    whenToUse: ['Building chatbots, copilots, document analyzers, and internal automation scripts'],
    advantages: ['Zero GPU setup', 'Automatic scaling and access to frontier models'],
    limitations: ['Per-token costs add up', 'Network latency and vendor rate limits apply'],
    commonMistakes: [{ mistake: 'Exposing provider API keys inside React/JavaScript frontend code.', fix: 'Always call LLM APIs from a backend server (FastAPI/Django/Node) where keys stay hidden.' }],
    interviewQuestions: [{ q: 'How does an LLM chatbot remember earlier messages if the API is stateless?', a: 'The application stores the chat history in a database or memory and sends the relevant previous messages along with every new user prompt (trimming or summarizing when nearing the context window).' }],
    practiceQuestions: [{ q: 'What happens if you keep appending messages forever without trimming?', a: 'Token cost rises every turn and you eventually hit the model context-window error.' }]
  },
  {
    id: 'genai-m9-streaming-tools-ops',
    moduleNumber: 9,
    lessonNumber: 2,
    level: 'Intermediate',
    readTime: '16 min',
    title: 'Streaming, Structured Outputs, Tool Calling, Retries & Cost Control',
    summary: 'Turn basic API calls into production apps with streaming, Pydantic structured outputs, function/tool calling, exponential backoff retries, async calls, and cost tracking.',
    topicsCovered: [
      'Streaming Responses', 'Structured Outputs', 'Function Calling', 'Tool Calling',
      'JSON Responses', 'Token Usage', 'Rate Limits', 'API Errors',
      'Retry Mechanisms', 'Async API Calls', 'Cost Calculation', 'Building an LLM-Powered Application'
    ],
    prerequisites: [{ label: 'MCP vs Function Calling', href: '#genai/comparison/mcp-vs-function-calling' }],
    checklist: [
      'Explain why streaming improves perceived latency (TTFT)',
      'Trace the 2-turn Function/Tool Calling flow cleanly',
      'Handle HTTP 429 rate limits with exponential backoff + jitter'
    ],
    whatIsIt: `
      <ul>
        <li><strong>Streaming:</strong> Shows tokens as soon as each one is generated—slashing Time To First Token (TTFT) so your app feels instant!</li>
        <li><strong>Structured Outputs:</strong> Forces the model to emit JSON matching your exact Pydantic / JSON Schema.</li>
        <li><strong>Function / Tool Calling:</strong> You describe Python functions (name, args, description). The LLM does <em>not</em> execute them—it returns structured JSON asking <em>your code</em> to run the function and return the result!</li>
        <li><strong>Token Usage &amp; Cost:</strong> Every response reports <code>input_tokens</code> and <code>output_tokens</code>. Output tokens usually cost 3–5× more than input tokens.</li>
        <li><strong>Rate Limits &amp; Retries:</strong> Handle <code>429</code> (Too Many Requests) and <code>5xx</code> transient errors using <strong>exponential backoff</strong> (wait 1s, 2s, 4s + random jitter).</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Users abandon slow spinners after 3 seconds. Streaming, retries, cost logs, and strict JSON schemas are what separate a weekend script from a real SaaS product.</p>
    `,
    howItWorks: `
      <ol>
        <li><strong>Tool Calling Turn 1:</strong> App sends prompt + tool schemas → LLM replies with <code>tool_call: get_weather(city="Delhi")</code>.</li>
        <li><strong>Execution:</strong> Your Python backend validates args, executes <code>get_weather("Delhi")</code> safely, and gets <code>"31°C, Sunny"</code>.</li>
        <li><strong>Tool Calling Turn 2:</strong> App appends tool result → LLM writes the friendly final answer!</li>
      </ol>
    `,
    realWorldExample: `<p>An airline chatbot never guesses flight prices—it emits a <code>search_flights</code> tool call, your server queries the real booking database, and the LLM presents verified options in clean JSON/cards.</p>`,
    codeLang: 'python',
    codeExample: `import asyncio, random
from pydantic import BaseModel, Field

class ActionItem(BaseModel):
    owner: str
    task: str
    priority: str = Field(pattern="^(low|medium|high)$")

def calc_cost_usd(input_tokens: int, output_tokens: int, in_rate=0.15, out_rate=0.60) -> float:
    return (input_tokens / 1e6) * in_rate + (output_tokens / 1e6) * out_rate

async def call_with_retry(coro_fn, max_retries: int = 3):
    for attempt in range(max_retries):
        try:
            return await coro_fn()
        except TimeoutError:
            wait = (2 ** attempt) + random.uniform(0, 0.3)
            print(f"Retry {attempt + 1} in {wait:.2f}s...")
            await asyncio.sleep(wait)
    raise RuntimeError("LLM API failed after retries")

print("Est cost (50k in, 10k out): $", round(calc_cost_usd(50_000, 10_000), 5))
print("Schema JSON:", ActionItem.model_json_schema()["required"])`,
    codeExplanation: [
      { code: 'class ActionItem(BaseModel):', desc: 'Pydantic v2 schema passed to Structured Outputs so the LLM matches exact fields and allowed values.' },
      { code: 'wait = (2 ** attempt) + random.uniform(0, 0.3)', desc: 'Exponential backoff with random jitter prevents thundering-herd retry storms.' }
    ],
    whenToUse: ['Every user-facing AI application calling external LLM APIs'],
    advantages: ['Instant UX with streaming', 'Reliable backend parsing with schemas', 'Resilient against transient outages'],
    limitations: ['Streaming structured JSON requires partial-JSON parsing or final validation', 'Retries add delay and must never double-charge non-idempotent tools'],
    commonMistakes: [{ mistake: 'Thinking the LLM directly executes your Python function.', fix: 'The LLM only outputs JSON arguments; your backend validates and executes the function!' }],
    interviewQuestions: [{ q: 'Why add jitter to exponential backoff?', a: 'If 1,000 clients get rate-limited at once and all retry at exactly 2s, 4s, 8s, they slam the API again together. Random jitter spreads retries smoothly.' }],
    practiceQuestions: [{ q: 'If output tokens cost 4× input tokens, what helps cut cost faster?', a: 'Keep output responses concise (or cap max_tokens) and cache repeated inputs.' }]
  },

  // ======================== MODULE 10 ========================
  {
    id: 'genai-m10-embeddings-similarity',
    moduleNumber: 10,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '15 min',
    title: 'Embeddings, Similarity Metrics & Chunking Strategies',
    summary: 'Learn how text embeddings map meaning into numbers, compare Cosine, Euclidean, and Dot Product similarity, and pick smart chunking + metadata strategies.',
    topicsCovered: [
      'What are Embeddings?', 'How Text Embeddings Work', 'Word Embeddings vs Sentence Embeddings',
      'Document Embeddings', 'Semantic Search', 'Cosine Similarity', 'Euclidean Distance',
      'Dot Product Similarity', 'Vector Dimensions', 'Embedding Models',
      'Chunking Strategies', 'Overlapping Chunks', 'Metadata'
    ],
    prerequisites: [
      { label: 'Chunking & Vector Lab', href: '#genai/labs/chunking' },
      { label: 'Semantic vs Keyword Search', href: '#genai/comparison/semantic-vs-keyword-search' }
    ],
    checklist: [
      'Compare word vs sentence vs document embeddings',
      'Compute Cosine Similarity, Dot Product, and Euclidean distance',
      'Choose chunk size, overlap, and metadata fields for a doc set'
    ],
    whatIsIt: `
      <p>An <strong>Embedding</strong> turns text into a list of numbers (e.g., 384, 768, or 1536 dimensions) capturing its <em>meaning</em>. Sentences with similar ideas end up near each other in vector space—even when they share zero words!</p>
      <ul>
        <li><strong>Word vs Sentence vs Document Embeddings:</strong> Word vectors encode one token (<em>"cat"</em>). Sentence/chunk embeddings encode a whole idea (<em>"Reset your password in Settings"</em>). Document embeddings summarize a full file.</li>
        <li><strong>Cosine Similarity:</strong> Measures the angle between two vectors (−1 to +1, ignoring length). Most popular for text!</li>
        <li><strong>Euclidean Distance (L2):</strong> Straight-line distance between vector tips (0 = identical).</li>
        <li><strong>Dot Product:</strong> Fast; equals cosine similarity when vectors are unit-normalized!</li>
        <li><strong>Chunking &amp; Overlap:</strong> Splitting long PDFs into focused chunks (e.g., 300–800 tokens) with 10–20% overlap so sentences aren't cut in half across boundaries.</li>
        <li><strong>Metadata:</strong> Extra tags stored beside each vector (<code>source</code>, <code>page</code>, <code>department</code>, <code>date</code>, <code>access_role</code>) for accurate filtering!</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Poor chunking and missing metadata are the #1 cause of broken RAG systems—even when you use the best LLM on earth!</p>
    `,
    howItWorks: `<p class="genai-math-box">$$\\text{cos}(\\theta) = \\frac{A \\cdot B}{\\lVert A \\rVert \\lVert B \\rVert}, \\qquad d_{\\text{L2}}(A, B) = \\sqrt{\\sum (A_i - B_i)^2}$$</p>`,
    realWorldExample: `<p>A query <em>"How do I get my money back?"</em> has high cosine similarity (~0.84) to a policy chunk saying <em>"Refund requests are processed within 5 business days"</em>—even though the word <em>"refund"</em> was never in the query!</p>`,
    diagramId: 'embeddings-vector-db',
    codeLang: 'python',
    codeExample: `import numpy as np

def cosine_sim(a, b):
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))

q = np.array([0.92, 0.85, 0.05])
refund_chunk = np.array([0.88, 0.81, 0.12])
lunch_chunk  = np.array([0.05, 0.10, 0.96])

print("Cosine (Query vs Refund):", round(cosine_sim(q, refund_chunk), 4))
print("Cosine (Query vs Lunch): ", round(cosine_sim(q, lunch_chunk), 4))
print("Euclidean (Query vs Refund):", round(float(np.linalg.norm(q - refund_chunk)), 4))`,
    codeExplanation: [
      { code: 'np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))', desc: 'Dividing by both vector lengths keeps Cosine Similarity between -1 and 1 regardless of text length.' }
    ],
    whenToUse: ['Semantic search, RAG retrieval, clustering feedback tickets, duplicate detection, recommendations'],
    advantages: ['Matches meaning & paraphrases across languages', 'Fast nearest-neighbor lookup at scale'],
    limitations: ['Mixing vectors from two different embedding models produces garbage', 'Embeddings can miss exact product IDs/acronyms (pair with BM25!)'],
    commonMistakes: [{ mistake: 'Changing your embedding model without re-embedding all stored documents.', fix: 'Always track <code>embedding_model</code> version in metadata and re-index on model upgrades.' }],
    interviewQuestions: [{ q: 'When does Dot Product equal Cosine Similarity?', a: 'When all vectors are L2-normalized (length = 1). Normalized vectors make search faster because you skip dividing by norms.' }],
    practiceQuestions: [{ q: 'Why do we add 10–20% overlap between consecutive chunks?', a: 'So answers that span across a chunk boundary stay intact inside at least one chunk.' }]
  },
  {
    id: 'genai-m10-vector-databases',
    moduleNumber: 10,
    lessonNumber: 2,
    level: 'Intermediate',
    readTime: '16 min',
    title: 'Vector Databases, ANN/HNSW, Hybrid Search & Database Selection',
    summary: 'Understand how vector databases search millions of embeddings in milliseconds using ANN & HNSW, and compare Chroma, FAISS, Pinecone, Weaviate, Qdrant, Milvus & pgvector.',
    topicsCovered: [
      'Vector Indexing', 'Approximate Nearest Neighbors (ANN)', 'HNSW',
      'Vector Search', 'Similarity Search', 'Hybrid Search',
      'Vector Database Fundamentals', 'ChromaDB', 'FAISS', 'Pinecone',
      'Weaviate', 'Qdrant', 'Milvus', 'PostgreSQL with pgvector',
      'Vector Database Comparison', 'Choosing the Right Vector Database'
    ],
    prerequisites: [
      { label: 'Vector DB vs Traditional DB', href: '#genai/comparison/vector-db-vs-traditional-db' },
      { label: 'SQL & PostgreSQL Hub', href: '#sql/dashboard' }
    ],
    checklist: [
      'Explain why ANN/HNSW beats brute-force exact search at million-vector scale',
      'Explain Hybrid Search (Dense vectors + BM25 keywords via RRF)',
      'Choose the right vector DB for prototypes vs Postgres shops vs billion-scale'
    ],
    whatIsIt: `
      <ul>
        <li><strong>Brute-Force vs ANN:</strong> Comparing a query against 10 million vectors one by one is slow. <strong>Approximate Nearest Neighbors (ANN)</strong> trades ~1% recall for 100× faster search!</li>
        <li><strong>HNSW (Hierarchical Navigable Small World):</strong> The most popular vector index—builds multi-layer "highway" graphs so searches jump straight to the right neighborhood in milliseconds.</li>
        <li><strong>Hybrid Search:</strong> Combines <em>Vector Search</em> (meaning) + <em>Keyword/BM25 Search</em> (exact IDs, names, error codes), merging ranks with <strong>Reciprocal Rank Fusion (RRF)</strong>.</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Normal SQL <code>WHERE text LIKE '%refund%'</code> cannot search semantic meaning or index 1536-dim vectors quickly. Vector databases solve both semantic speed and metadata filtering.</p>
    `,
    howItWorks: `
      <p>Store <code>(id, vector, text, metadata)</code> → build HNSW index → query with Top-K + metadata filter (e.g., <code>tenant_id == "acme"</code>).</p>
    `,
    realWorldExample: `<p>If your app already runs PostgreSQL for users and orders, adding <strong>pgvector</strong> lets you filter permissions and run semantic search in <em>one ACID transaction</em>—no extra infrastructure needed until huge scale!</p>`,
    visualHtml: `
      <div class="genai-table-wrap">
        <table class="genai-table">
          <thead><tr><th>Tool</th><th>Hosting</th><th>Best Strength</th><th>Ideal Use Case</th></tr></thead>
          <tbody>
            <tr><td><strong>ChromaDB</strong></td><td>Local / Cloud</td><td>Tiny setup, beginner-friendly</td><td>Prototypes, tutorials, small apps</td></tr>
            <tr><td><strong>FAISS</strong></td><td>In-memory library</td><td>Blazing-fast Meta C++ search</td><td>Research, offline local indexes (not a full DB)</td></tr>
            <tr><td><strong>pgvector</strong></td><td>PostgreSQL extension</td><td>Joins with SQL tables + ACID</td><td>Teams already using Postgres</td></tr>
            <tr><td><strong>Qdrant</strong></td><td>Self-host / Cloud</td><td>Fast Rust engine + strong filtering &amp; hybrid</td><td>Production RAG &amp; multi-tenant apps</td></tr>
            <tr><td><strong>Pinecone</strong></td><td>Managed SaaS</td><td>Zero ops, serverless scaling</td><td>Teams wanting fully managed cloud</td></tr>
            <tr><td><strong>Weaviate</strong></td><td>Self-host / Cloud</td><td>Built-in hybrid search &amp; GraphQL</td><td>Rich semantic + keyword search apps</td></tr>
            <tr><td><strong>Milvus</strong></td><td>Self-host / Zilliz</td><td>Distributed billion-vector scale</td><td>Enterprise massive datasets</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeLang: 'sql',
    codeExample: `-- PostgreSQL + pgvector quick production setup
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE doc_chunks (
  id BIGSERIAL PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  embedding vector(1536)
);

-- Fast HNSW cosine index
CREATE INDEX ON doc_chunks USING hnsw (embedding vector_cosine_ops);

-- Filter by tenant AND find top 5 closest chunks
SELECT id, content, 1 - (embedding <=> $1) AS cosine_similarity
FROM doc_chunks
WHERE tenant_id = 'acme'
ORDER BY embedding <=> $1
LIMIT 5;`,
    codeExplanation: [
      { code: 'USING hnsw (embedding vector_cosine_ops)', desc: 'Creates an HNSW approximate nearest-neighbor index optimized for cosine distance.' },
      { code: 'WHERE tenant_id = ... ORDER BY embedding <=> $1', desc: 'Combines strict multi-tenant security filtering with fast vector ranking.' }
    ],
    whenToUse: ['Start with Chroma (learning) or pgvector (existing Postgres); adopt Qdrant/Pinecone/Weaviate for specialized RAG scale'],
    advantages: ['Millisecond search over millions of chunks', 'Built-in metadata filters & hybrid search'],
    limitations: ['HNSW uses extra RAM', 'Deleting/updating huge indexes needs careful compaction planning'],
    commonMistakes: [{ mistake: 'Calling FAISS a full database.', fix: 'FAISS is a vector search library—it lacks built-in auth, REST APIs, transactions, and live metadata filtering.' }],
    interviewQuestions: [{ q: 'Why do many production RAG systems prefer Hybrid Search over pure vector search?', a: 'Pure vectors miss exact names, SKUs, and error codes; pure keywords miss synonyms and paraphrases. Combining both boosts retrieval recall significantly.' }],
    practiceQuestions: [{ q: 'Which option minimizes extra infrastructure if your app already uses PostgreSQL?', a: 'pgvector.' }]
  },

  // ======================== MODULE 11 ========================
  {
    id: 'genai-m11-rag-core',
    moduleNumber: 11,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '17 min',
    title: 'RAG Fundamentals: Complete Indexing & Retrieval Pipeline',
    summary: 'Master Retrieval-Augmented Generation from scratch: why it is needed, document loading/parsing/cleaning/splitting, embedding, retrieval, context injection, and citations.',
    topicsCovered: [
      'What is RAG?', 'Why RAG is Needed', 'Problems RAG Solves', 'RAG Architecture', 'RAG Workflow',
      'Document Loading', 'Document Parsing', 'Data Cleaning', 'Document Splitting', 'Chunking Strategies',
      'Embedding Generation', 'Vector Storage', 'Retrieval Process', 'Similarity Search',
      'Context Retrieval', 'Context Injection', 'Generation', 'Basic RAG Pipeline'
    ],
    prerequisites: [{ label: 'Module 10: Embeddings & Vector DBs', href: '#genai/module/10' }],
    checklist: [
      'Draw the Offline Indexing pipeline and Online Query pipeline',
      'Explain 3 problems RAG solves (fresh data, private docs, citations)',
      'Build a grounded prompt that forces citations and avoids guessing'
    ],
    whatIsIt: `
      <p><strong>Retrieval-Augmented Generation (RAG)</strong> gives an LLM an <em>open-book exam</em>. Instead of relying purely on memorized training weights, your app fetches the most relevant passages from your private/fresh documents and places them right inside the prompt before asking the LLM to answer!</p>
    `,
    whyNeedIt: `
      <p>Plain LLMs have three big limits: (1) knowledge cutoffs (no recent news), (2) no access to your private company PDFs/databases, and (3) hallucinations without source proof. RAG solves all three without expensive retraining—and enforces user permissions at retrieval time!</p>
    `,
    howItWorks: `
      <ol>
        <li><strong>Offline Indexing:</strong> Load PDF/HTML/DOCX → Parse tables &amp; text → Clean noise → Split into overlapping chunks → Embed → Store vectors + metadata in Vector DB.</li>
        <li><strong>Online Querying:</strong> Embed user question (same model!) → Retrieve Top-K matching chunks (+ metadata permission filter) → Inject chunks into system/user prompt with source IDs → Generate grounded answer with citations!</li>
      </ol>
    `,
    realWorldExample: `<p>Your HR bot doesn't need retraining every time vacation policy changes. Update <code>leave_policy_2026.pdf</code>, re-index that single file in seconds, and every employee immediately gets accurate cited answers.</p>`,
    diagramId: 'rag-pipeline',
    codeLang: 'python',
    codeExample: `# Minimal Zero-Magic RAG Pipeline (shows the exact core steps clearly!)
import numpy as np

DOCS = [
    {"id": "policy-p1", "text": "Employees get 20 paid vacation days each year."},
    {"id": "policy-p2", "text": "Expense receipts must be uploaded within 14 days."},
    {"id": "policy-p3", "text": "Laptops are refreshed every 3 years by IT support."}
]

def toy_embed(text: str) -> np.ndarray:
    # Real apps replace this with OpenAI / Gemini / BGE embedding model
    vocab = ["vacation", "days", "paid", "expense", "receipt", "laptop", "it"]
    t = text.lower()
    v = np.array([float(w in t) for w in vocab])
    return v / (np.linalg.norm(v) or 1.0)

INDEX = [(d, toy_embed(d["text"])) for d in DOCS]

def retrieve(query: str, k: int = 2):
    qv = toy_embed(query)
    scored = [(float(np.dot(qv, dv)), d) for d, dv in INDEX]
    return sorted(scored, key=lambda x: x[0], reverse=True)[:k]

def build_rag_prompt(query: str):
    hits = retrieve(query, k=2)
    ctx = "\\n".join(f"[{d['id']}] {d['text']}" for _, d in hits)
    return f"Answer ONLY using the context. Cite [id].\\n\\nContext:\\n{ctx}\\n\\nQuestion: {query}"

print(build_rag_prompt("How many paid vacation days do I get?"))`,
    codeExplanation: [
      { code: 'INDEX = [(d, toy_embed(d["text"])) for d in DOCS]', desc: 'Offline step: precomputes and stores a vector for each document chunk.' },
      { code: 'sorted(scored, key=..., reverse=True)[:k]', desc: 'Online retrieval: picks Top-K highest-similarity chunks.' },
      { code: 'Answer ONLY using the context. Cite [id].', desc: 'Context injection grounds the LLM and produces verifiable citations.' }
    ],
    whenToUse: ['Private docs, policies, manuals, customer support, research libraries, frequently changing data'],
    advantages: ['Up-to-date instantly', 'Source citations build user trust', 'Cheaper and easier to update than fine-tuning'],
    limitations: ['Bad retrieval = bad answers ("garbage in, garbage out")', 'Extra latency from embed + search steps'],
    commonMistakes: [{ mistake: 'Dumping messy OCR PDFs with broken tables straight into fixed-size chunks.', fix: 'Invest heavily in parsing, cleaning, layout-aware chunking, and metadata first!' }],
    interviewQuestions: [{ q: 'Why does RAG usually beat Fine-Tuning for company knowledge bases?', a: 'RAG keeps data fresh instantaneously, provides exact source citations, respects per-user access control lists, and avoids the cost/staleness of retraining weights.' }],
    practiceQuestions: [{ q: 'Where should you enforce document access permissions in RAG?', a: 'Inside the retriever query (metadata filter) BEFORE chunks ever reach the LLM prompt!' }]
  },
  {
    id: 'genai-m11-advanced-rag-projects',
    moduleNumber: 11,
    lessonNumber: 2,
    level: 'Advanced',
    readTime: '18 min',
    title: 'Advanced RAG, Evaluation & 5 Practical RAG Projects',
    summary: 'Go beyond Naive RAG with query transformation, multi-query, hybrid search, reranking, compression, Parent-Doc, Graph RAG, Agentic RAG, CRAG, Self-RAG, and 5 real projects.',
    topicsCovered: [
      'Advanced RAG', 'Naive RAG vs Advanced RAG', 'Query Transformation', 'Query Expansion',
      'Multi-Query Retrieval', 'Hybrid Retrieval', 'Metadata Filtering', 'Reranking',
      'Contextual Compression', 'Parent Document Retrieval', 'Multi-Hop RAG', 'Graph RAG',
      'Agentic RAG', 'Corrective RAG', 'Self-RAG', 'RAG Evaluation', 'Retrieval Quality',
      'Faithfulness', 'Context Relevance', 'RAG Optimization', 'Common RAG Problems',
      'Project: Chat with PDF', 'Project: Chat with Multiple Documents',
      'Project: Website Knowledge Base Chatbot', 'Project: Company Documentation Assistant',
      'Project: College Notes Assistant'
    ],
    prerequisites: [{ label: 'RAG vs Agentic RAG', href: '#genai/comparison/rag-vs-agentic-rag' }],
    checklist: [
      'Explain 4 upgrades from Naive RAG to Advanced RAG',
      'Compare Graph RAG, Corrective RAG (CRAG), Self-RAG, and Agentic RAG',
      'Explain Faithfulness, Context Relevance, and Retrieval Recall'
    ],
    whatIsIt: `
      <p><strong>Naive RAG</strong> just embeds a query, grabs Top-K chunks, and calls an LLM. It fails on vague questions, multi-hop questions, and noisy chunks. <strong>Advanced RAG</strong> upgrades every stage:</p>
      <ul>
        <li><strong>Query Transformation / Expansion / Multi-Query:</strong> Rewrite ambiguous queries or generate 3 search phrasings (or hypothetical answer—HyDE) to catch more relevant chunks.</li>
        <li><strong>Hybrid Retrieval + Metadata Filtering:</strong> Combine BM25 keywords + dense vectors and filter by date/source/role.</li>
        <li><strong>Reranking (Cross-Encoder):</strong> Fetch Top-30 fast candidates, then let a sharper reranker read <code>(query, chunk)</code> together to keep the best Top-5!</li>
        <li><strong>Contextual Compression &amp; Parent Document Retrieval:</strong> Search small sharp chunks, then feed the LLM their wider parent paragraph (or only relevant trimmed lines).</li>
        <li><strong>Multi-Hop &amp; Graph RAG:</strong> Connects entities/relationships across many documents using a Knowledge Graph so broad questions like <em>"How did Project X affect Vendor Y?"</em> work!</li>
        <li><strong>Corrective RAG (CRAG) &amp; Self-RAG:</strong> Grade retrieved chunks; if weak, rewrite query or fall back to web search, and self-check faithfulness before replying.</li>
        <li><strong>Agentic RAG:</strong> An AI agent decides <em>whether</em> to search, <em>which</em> source/tool to query, and loops until it has enough evidence.</li>
      </ul>
    `,
    whyNeedIt: `<p>In real projects, jumping from Naive RAG to Hybrid + Reranking often lifts answer accuracy by 15–30 percentage points without changing your LLM!</p>`,
    howItWorks: `<p><strong>Evaluate RAG with the RAG Triad:</strong> (1) <em>Context Relevance</em> (did we fetch useful chunks?), (2) <em>Faithfulness</em> (did the LLM stick strictly to the chunks?), (3) <em>Answer Correctness</em> (did it actually answer the user?).</p>`,
    realWorldExample: `<p><strong>5 Practical RAG Projects (explore full code in Projects hub!):</strong></p>
      <ul>
        <li><strong>Chat with PDF:</strong> Upload PDF → extract pages → chunk + embed → cited Q&amp;A (<a href="#genai/project/chat-with-pdf" style="color:var(--color-genai-text);">Open Guide</a>).</li>
        <li><strong>Chat with Multiple Documents:</strong> Add source metadata filters &amp; cross-doc synthesis (<a href="#genai/project/multi-doc-chatbot" style="color:var(--color-genai-text);">Open Guide</a>).</li>
        <li><strong>Website Knowledge Base Chatbot:</strong> Crawl sitemap → strip nav HTML → incremental refresh (<a href="#genai/project/website-kb-chatbot" style="color:var(--color-genai-text);">Open Guide</a>).</li>
        <li><strong>Company Documentation Assistant:</strong> RBAC permissions + hybrid search + Slack/web UI (<a href="#genai/project/enterprise-knowledge-mgmt" style="color:var(--color-genai-text);">Open Guide</a>).</li>
        <li><strong>College Notes Assistant:</strong> Unit/subject metadata + quiz generator + exam summaries.</li>
      </ul>`,
    diagramId: 'advanced-rag',
    codeExample: `# Conceptual Advanced RAG step order
# 1. queries = rewrite_to_multi_queries(user_q)
# 2. candidates = hybrid_search(queries, bm25_weight=0.4, vec_weight=0.6, filters={"role": user.role}, top_k=30)
# 3. top_chunks = reranker.rerank(query=user_q, docs=candidates, top_n=5)
# 4. answer = llm.generate(grounded_prompt(user_q, top_chunks))
# 5. if not is_faithful(answer, top_chunks): answer = fallback_or_retry()`,
    codeExplanation: [
      { code: 'hybrid_search(..., top_k=30)', desc: 'Cast a wide net quickly using both keywords and semantic vectors.' },
      { code: 'reranker.rerank(..., top_n=5)', desc: 'Precision step: sharply filters 30 candidates down to the best 5 before calling the LLM.' }
    ],
    whenToUse: ['Whenever Naive RAG misses answers, cites wrong sections, or handles complex enterprise docs'],
    advantages: ['Much higher precision & recall', 'Fewer hallucinations and cleaner citations'],
    limitations: ['Extra rerank/rewrite calls add ~100–600ms latency', 'More knobs to tune and evaluate'],
    commonMistakes: [{ mistake: 'Skipping evaluation when tweaking chunk size or rerankers.', fix: 'Keep 30–50 labeled Q&A pairs and track recall@k + faithfulness on every change.' }],
    interviewQuestions: [{ q: 'Why not use a Cross-Encoder Reranker on the entire database?', a: 'A Cross-Encoder processes query + document together through the full Transformer—accurate, but far too slow for millions of docs. So retrieve Top-30 with fast Bi-Encoder vectors, then rerank Top-30!' }],
    practiceQuestions: [{ q: 'Which RAG metric catches an LLM making up facts not present in retrieved chunks?', a: 'Faithfulness (groundedness).' }]
  },

  // ======================== MODULE 12 ========================
  {
    id: 'genai-m12-langchain-modern',
    moduleNumber: 12,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '17 min',
    title: 'Modern LangChain: Runnables, LCEL, RAG, Tool Calling & Streaming',
    summary: 'Learn current LangChain (v0.3+ / LCEL) practices—avoiding outdated legacy LLMChain APIs—across Models, Prompts, Structured Output, Retrievers, Memory, Tools, and Callbacks.',
    topicsCovered: [
      'What is LangChain?', 'Why LangChain is Used', 'LangChain Architecture',
      'Models', 'Prompts', 'Output Parsers', 'Chains', 'Runnables',
      'LCEL (LangChain Expression Language)', 'Document Loaders', 'Text Splitters',
      'Embeddings', 'Vector Stores', 'Retrievers', 'Memory and Conversation History',
      'Tools', 'Tool Calling', 'Agents', 'Callbacks', 'Streaming', 'Structured Outputs',
      'LangChain RAG', 'LangChain with OpenAI', 'LangChain with Gemini',
      'LangChain with Local Models', 'Building Complete Applications with LangChain'
    ],
    prerequisites: [
      { label: 'LangChain vs LangGraph', href: '#genai/comparison/langchain-vs-langgraph' },
      { label: 'LangChain vs LlamaIndex', href: '#genai/comparison/langchain-vs-llamaindex' }
    ],
    checklist: [
      'Build composable chains with LCEL pipe operator (|)',
      'Use .with_structured_output() instead of brittle regex parsers',
      'Avoid deprecated LLMChain / ConversationBufferMemory patterns'
    ],
    whatIsIt: `
      <p><strong>LangChain</strong> is a modular Python/JS framework that gives a standard interface for ChatModels, PromptTemplates, Document Loaders, Text Splitters, Vector Stores, Retrievers, and Tool Calling—so you can swap OpenAI ↔ Gemini ↔ Ollama with minimal code changes!</p>
      <p><strong>Modern vs Outdated (Important!):</strong></p>
      <ul>
        <li>✅ <strong>Use:</strong> <code>langchain-core</code>, provider packages (<code>langchain-openai</code>, <code>langchain-google-genai</code>, <code>langchain-ollama</code>), LCEL <code>prompt | model | parser</code>, <code>.with_structured_output(PydanticModel)</code>, and <code>LangGraph</code> for stateful agents/memory.</li>
        <li>❌ <strong>Avoid (Legacy):</strong> Old <code>LLMChain</code>, <code>ConversationBufferMemory</code>, and monolithic <code>from langchain import OpenAI</code> imports.</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Every LCEL <code>Runnable</code> automatically supports <code>.invoke()</code>, <code>.batch()</code>, <code>.stream()</code>, <code>.ainvoke()</code>, and tracing callbacks in LangSmith—zero boilerplate!</p>
    `,
    howItWorks: `<ol><li><strong>Prompt</strong> turns variables into chat messages.</li><li><strong>ChatModel</strong> (OpenAI/Gemini/Ollama) generates response or tool calls.</li><li><strong>OutputParser / Structured Output</strong> returns clean string or validated Pydantic object.</li><li><strong>Retrievers</strong> plug right in via <code>RunnablePassthrough</code> for RAG pipelines.</li></ol>`,
    realWorldExample: `<p>Your team builds a doc Q&amp;A prototype on OpenAI. Next quarter, compliance asks for local hosting. Because your pipeline uses LangChain interfaces, swapping <code>ChatOpenAI</code> → <code>ChatOllama</code> takes one line!</p>`,
    diagramId: 'lcel-chain',
    codeLang: 'python',
    codeExample: `# Modern LangChain (v0.3+ LCEL) — install: langchain-core langchain-openai
from pydantic import BaseModel
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
# from langchain_openai import ChatOpenAI
# from langchain_google_genai import ChatGoogleGenerativeAI
# from langchain_ollama import ChatOllama

prompt = ChatPromptTemplate.from_messages([
    ("system", "Explain {topic} in simple English in 2 sentences."),
    ("user", "Audience: {audience}")
])

# Swap provider with 1 line:
# llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
# llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash")
# llm = ChatOllama(model="llama3.2")

# LCEL Chain:
# chain = prompt | llm | StrOutputParser()
# print(chain.invoke({"topic": "RAG", "audience": "beginner"}))
# for chunk in chain.stream({"topic": "RAG", "audience": "beginner"}):
#     print(chunk, end="", flush=True)

# Structured Output (preferred over manual JSON parsing):
class Summary(BaseModel):
    title: str
    bullets: list[str]
# structured_llm = llm.with_structured_output(Summary)

print("Prompt template variables:", prompt.input_variables)`,
    codeExplanation: [
      { code: 'prompt | llm | StrOutputParser()', desc: 'LCEL pipe composes Runnables cleanly and gives you invoke, batch, stream, and async automatically.' },
      { code: 'llm.with_structured_output(Summary)', desc: 'Uses native provider schema enforcement to return a validated Pydantic Summary object.' }
    ],
    whenToUse: ['Swapping multiple LLM/vector providers, building reusable RAG pipelines, standardizing tracing'],
    advantages: ['Huge ecosystem of loaders & integrations', 'Consistent Runnable API + streaming + LangSmith tracing'],
    limitations: ['Framework adds abstraction—for one single API call, the raw SDK is simpler!', 'Rapid past releases left many outdated tutorials online'],
    commonMistakes: [{ mistake: 'Copying 2023 blog posts using <code>LLMChain</code> or <code>AgentExecutor</code>.', fix: 'Use LCEL (<code>|</code>) for linear chains and <strong>LangGraph</strong> for loops, memory, and agents.' }],
    interviewQuestions: [{ q: 'What problem does LCEL solve?', a: 'It unifies prompts, models, retrievers, and parsers behind one Runnable interface supporting streaming, async, batching, parallel execution, and tracing out of the box.' }],
    practiceQuestions: [{ q: 'What is the modern LangChain replacement for ConversationBufferMemory in complex apps?', a: 'State persistence and message trimming/checkpointers in LangGraph (or RunnableWithMessageHistory for simple chains).' }]
  }
];
