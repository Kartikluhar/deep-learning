/**
 * MLForge AI & Generative AI Curriculum — Part 5 (Modules 17–20)
 * Module 17: Hugging Face Ecosystem
 * Module 18: Multimodal Generative AI
 * Module 19: Generative AI Frameworks and Tools
 * Module 20: AI Application Development
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};
window.MLForge.genai.data = window.MLForge.genai.data || {};

MLForge.genai.data.curriculumPart5 = [
  // ======================== MODULE 17 ========================
  {
    id: 'genai-m17-huggingface',
    moduleNumber: 17,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '15 min',
    title: 'Hugging Face Ecosystem: Hub, Model Cards, Datasets, Pipelines & Spaces',
    summary: 'Navigate the GitHub of AI: Hub, Model Cards, Datasets, Tokenizers, Transformers Pipelines, AutoModel/AutoTokenizer, local inference, sharing, Gradio & Spaces.',
    topicsCovered: [
      'Introduction to Hugging Face', 'Hugging Face Hub', 'Model Cards', 'Datasets', 'Tokenizers',
      'Transformers Library', 'Pipelines', 'AutoTokenizer', 'AutoModel', 'Text Generation',
      'Text Classification', 'Embeddings', 'Loading Pretrained Models', 'Running Local Models',
      'Saving and Sharing Models', 'Spaces', 'Gradio', 'Fine-Tuning with Hugging Face',
      'Model Evaluation', 'Model Deployment'
    ],
    prerequisites: [{ label: 'Module 6: LLMs', href: '#genai/module/6' }],
    checklist: [
      'Inspect a Model Card for license, task, limitations, and eval scores',
      'Use pipeline() for quick tests and AutoTokenizer + AutoModel for full control',
      'Build and publish a tiny demo app with Gradio on Hugging Face Spaces'
    ],
    whatIsIt: `
      <p><strong>Hugging Face</strong> is the open-source home (the "GitHub of AI") for pretrained models, datasets, libraries, and live demo apps:</p>
      <ul>
        <li><strong>Hub &amp; Model Cards:</strong> Repositories hosting model weights plus a README card listing license (Apache/MIT vs restricted!), training data, biases, and benchmark limits.</li>
        <li><strong>Datasets Library:</strong> Load, filter, map, and stream thousands of public datasets in 1 line.</li>
        <li><strong>Transformers Library:</strong> Unified Python API (<code>pipeline</code>, <code>AutoTokenizer</code>, <code>AutoModel</code>) for text generation, classification, translation, embeddings, OCR, and audio.</li>
        <li><strong>Gradio &amp; Spaces:</strong> Build shareable web UIs in ~15 lines of Python and host them live on Spaces.</li>
      </ul>
    `,
    whyNeedIt: `<p>Instead of paying per token for simple sentiment, NER, or embedding jobs, you can grab a fast specialized open model from Hugging Face and run it free and privately!</p>`,
    howItWorks: `<ol><li>Check the Model Card &amp; license first.</li><li>Load with <code>AutoTokenizer.from_pretrained()</code> + <code>AutoModel*.from_pretrained()</code> (or quick <code>pipeline()</code>).</li><li>Run inference, save local checkpoints with <code>save_pretrained()</code>, or push with <code>push_to_hub()</code>.</li></ol>`,
    realWorldExample: `<p>Need a private multilingual embedding model or fast toxicity filter? Grab a compact 100M–500M encoder from the Hub, serve locally on CPU/GPU, and demo it to stakeholders with Gradio Spaces in 10 minutes.</p>`,
    codeLang: 'python',
    codeExample: `# Hugging Face Transformers + Gradio quickstart (pip install transformers torch gradio)
# 1. Fastest way: high-level pipeline
# from transformers import pipeline
# clf = pipeline("sentiment-analysis")
# print(clf("Learning Generative AI on ML Forge is fun!"))

# 2. Full control: AutoTokenizer + AutoModel (great for embeddings & fine-tuning)
# from transformers import AutoTokenizer, AutoModel
# model_id = "BAAI/bge-small-en-v1.5"
# tok = AutoTokenizer.from_pretrained(model_id)
# model = AutoModel.from_pretrained(model_id)
# inputs = tok(["hello world"], padding=True, return_tensors="pt")
# outputs = model(**inputs)
# cls_embedding = outputs.last_hidden_state[:, 0]

# 3. Quick Gradio web UI (hostable on HF Spaces)
# import gradio as gr
# def greet(text): return f"Word count: {len(text.split())}"
# gr.Interface(fn=greet, inputs="text", outputs="text").launch()
print("Tip: Always inspect Model Card license before commercial deployment!")`,
    codeExplanation: [
      { code: 'pipeline("sentiment-analysis")', desc: 'Wraps tokenizer + model + postprocessing in one call for instant prototypes.' },
      { code: 'outputs.last_hidden_state[:, 0]', desc: 'Extracts the CLS vector representation for custom embedding pipelines.' }
    ],
    whenToUse: ['Running specialized open models locally, building datasets, fine-tuning, publishing live demos'],
    advantages: ['Massive open ecosystem', 'Consistent API across PyTorch tasks and architectures'],
    limitations: ['Anyone can upload models—always verify author reputation, eval scores, and license!', 'Large models need GPU VRAM or GGUF/quantized formats'],
    commonMistakes: [{ mistake: 'Ignoring <code>trust_remote_code=True</code> security risks.', fix: 'Never run arbitrary remote code from untrusted Hub repos without reviewing it first.' }],
    interviewQuestions: [{ q: 'What is a Model Card and why should engineers read it?', a: 'It is the structured documentation for a model covering intended use, license, training data, evaluation metrics, known biases, and limitations.' }],
    practiceQuestions: [{ q: 'When should you prefer AutoTokenizer + AutoModel over pipeline()?', a: 'When you need custom batching, embeddings, loss computation, LoRA fine-tuning, or custom post-processing.' }]
  },

  // ======================== MODULE 18 ========================
  {
    id: 'genai-m18-multimodal',
    moduleNumber: 18,
    lessonNumber: 1,
    level: 'Advanced',
    readTime: '16 min',
    title: 'Multimodal Generative AI: Vision, Audio, Video, CLIP, ViT & Diffusion',
    summary: 'Explore how AI understands and creates images, audio, video, and scanned documents using Vision Transformers, CLIP, VLMs, OCR, Speech AI, and Latent Diffusion.',
    topicsCovered: [
      'What is Multimodal AI?', 'Text-to-Text Models', 'Text-to-Image Models', 'Image-to-Text Models',
      'Image Understanding', 'Vision-Language Models', 'Audio-to-Text', 'Speech Recognition',
      'Text-to-Speech', 'Speech-to-Speech', 'Audio Understanding', 'Video Understanding',
      'Video Summarization', 'Document Understanding', 'OCR', 'Visual Question Answering',
      'Image Generation', 'Diffusion Models', 'Latent Diffusion', 'Stable Diffusion',
      'Image Editing with AI', 'Multimodal LLMs', 'CLIP', 'Vision Transformers',
      'Real-Time Multimodal AI', 'Practical Multimodal Applications'
    ],
    prerequisites: [{ label: 'ML CNN Foundations', href: '#ml/topic/ml-dl-cnn' }],
    checklist: [
      'Explain how Vision Transformers (ViT) turn image patches into tokens',
      'Explain CLIP (contrastive image-text alignment) and why it powers search & generation',
      'Explain Diffusion / Latent Diffusion in simple English (denoising step by step)'
    ],
    whatIsIt: `
      <p><strong>Multimodal AI</strong> processes and generates across multiple media types—<strong>text, images, audio, video, and documents</strong>—inside one system!</p>
      <ul>
        <li><strong>Vision Transformers (ViT):</strong> Slice an image into small square patches (e.g., 16×16 pixels) and feed them into a Transformer just like words!</li>
        <li><strong>CLIP:</strong> Dual encoder trained so matching image+caption pairs get close vectors—enabling zero-shot image search and guiding text-to-image generators.</li>
        <li><strong>Vision-Language Models (VLMs):</strong> Combine a vision encoder with an LLM for <strong>Visual QA</strong>, chart reading, UI debugging, and <strong>OCR / Document Understanding</strong> (invoices, tables, handwriting).</li>
        <li><strong>Audio &amp; Speech:</strong> Speech-to-Text / ASR (Whisper), Text-to-Speech (TTS), and low-latency native <strong>Speech-to-Speech</strong> assistants.</li>
        <li><strong>Video Understanding:</strong> Sample key frames + audio transcript to summarize lectures, demos, and security clips.</li>
        <li><strong>Diffusion &amp; Latent Diffusion (Stable Diffusion):</strong> Start from pure random static noise and learn to <em>remove noise step by step</em> guided by your text prompt! Latent Diffusion runs inside a compressed space so it's fast enough for consumer GPUs.</li>
      </ul>
    `,
    whyNeedIt: `<p>Real-world data is rarely clean plain text—it lives in scanned receipts, dashboards, screenshots, voice notes, and video calls.</p>`,
    howItWorks: `<ol><li>Convert each modality (image patches, audio spectrogram, text tokens) into vectors.</li><li>Align or fuse them inside a Multimodal Transformer core.</li><li>Generate text answers, spoken audio, or denoised images via Latent Diffusion.</li></ol>`,
    realWorldExample: `<p>Take a photo of a messy whiteboard flowchart → a VLM extracts the boxes, arrows, and text directly into Mermaid diagram code or JSON tasks—no manual typing!</p>`,
    diagramId: 'multimodal-arch',
    codeLang: 'python',
    codeExample: `# Sending an image + question to a Vision-Language Model (OpenAI SDK example)
import base64
from pathlib import Path

def encode_image_b64(path: str) -> str:
    return base64.b64encode(Path(path).read_bytes()).decode("utf-8")

# message_content = [
#   {"type": "text", "text": "Extract invoice number and total as JSON."},
#   {"type": "image_url", "image_url": {"url": f"data:image/png;base64,{encode_image_b64('inv.png')}"}}
# ]
print("Multimodal pipelines encode images/audio into tokens or shared embeddings!")`,
    codeExplanation: [
      { code: 'base64.b64encode(...)', desc: 'Encodes a local PNG/JPG into a data URL string accepted by multimodal REST APIs.' }
    ],
    whenToUse: ['Invoice/PDF OCR with tables, voice copilots, visual inspection, design generation, video summarization'],
    advantages: ['Handles rich real-world inputs directly without fragile OCR pipelines', 'Native speech-to-speech slashes latency'],
    limitations: ['High-resolution images & long videos consume lots of tokens and cost', 'Generated images can introduce artifacts or copyright/deepfake concerns'],
    commonMistakes: [{ mistake: 'Sending 4K uncompressed images for simple text extraction.', fix: 'Resize/compress images reasonably to cut token cost and latency without losing legibility.' }],
    interviewQuestions: [{ q: 'Why is Latent Diffusion much faster than pixel-space Diffusion?', a: 'Instead of denoising millions of raw RGB pixels directly, Latent Diffusion uses a VAE to compress images into a tiny latent space, denoises there, and decodes back to full resolution once at the end.' }],
    practiceQuestions: [{ q: 'How does CLIP let you search photos with natural English queries?', a: 'CLIP trains image and text encoders together so a photo of a dog and the phrase "a dog" land near each other in the same vector space.' }]
  },

  // ======================== MODULE 19 ========================
  {
    id: 'genai-m19-frameworks-tools',
    moduleNumber: 19,
    lessonNumber: 1,
    level: 'Intermediate',
    readTime: '15 min',
    title: 'GenAI Frameworks & Tools Guide (15 Essential Tools Compared)',
    summary: 'Understand what problem each tool solves, when to use it, and how it compares: LangChain, LangGraph, LlamaIndex, Haystack, Semantic Kernel, DSPy, HF, Ollama, vLLM, LiteLLM, Gradio, Streamlit, Chainlit, Instructor & Pydantic AI.',
    topicsCovered: [
      'LangChain', 'LangGraph', 'LlamaIndex', 'Haystack', 'Semantic Kernel', 'DSPy',
      'Hugging Face', 'Ollama', 'vLLM', 'LiteLLM', 'Gradio', 'Streamlit', 'Chainlit',
      'Instructor', 'Pydantic AI'
    ],
    prerequisites: [
      { label: 'LangChain vs LlamaIndex', href: '#genai/comparison/langchain-vs-llamaindex' },
      { label: 'Ollama vs vLLM', href: '#genai/comparison/ollama-vs-vllm' }
    ],
    checklist: [
      'Group all 15 tools into Orchestration, Data/RAG, Serving, UI, and Structured Output',
      'Pick a lean 3–4 tool stack for a real project instead of installing everything'
    ],
    whatIsIt: `
      <p>The GenAI ecosystem is huge, so organize tools by the <strong>exact job they do</strong>:</p>
      <div class="genai-table-wrap">
        <table class="genai-table">
          <thead><tr><th>Tool</th><th>Category</th><th>Problem It Solves / When to Use</th></tr></thead>
          <tbody>
            <tr><td><strong>LangChain</strong></td><td>Orchestration</td><td>Standard interfaces for LLMs, prompts, loaders &amp; linear LCEL pipelines.</td></tr>
            <tr><td><strong>LangGraph</strong></td><td>Agent Graphs</td><td>Stateful cyclic workflows, checkpointing &amp; human-in-the-loop agents.</td></tr>
            <tr><td><strong>LlamaIndex</strong></td><td>Data &amp; RAG</td><td>Rich document connectors, hierarchical indexing, and RAG retrieval engines.</td></tr>
            <tr><td><strong>Haystack</strong></td><td>RAG Pipelines</td><td>Explicit, clean production search/RAG pipeline graphs by deepset.</td></tr>
            <tr><td><strong>Semantic Kernel</strong></td><td>Enterprise SDK</td><td>Microsoft SDK integrating AI cleanly into C#/.NET, Python, and Java enterprise apps.</td></tr>
            <tr><td><strong>DSPy</strong></td><td>Prompt Optimizer</td><td>Replaces hand-tuned prompts with programmatic, auto-optimized pipelines + evals!</td></tr>
            <tr><td><strong>Hugging Face</strong></td><td>Open Ecosystem</td><td>Pretrained models, Datasets, Tokenizers, PEFT/TRL, Spaces.</td></tr>
            <tr><td><strong>Ollama</strong></td><td>Local Runner</td><td>Easiest 1-command local LLM runner on Mac/Windows/Linux laptops.</td></tr>
            <tr><td><strong>vLLM</strong></td><td>GPU Serving</td><td>High-throughput production serving with PagedAttention &amp; continuous batching.</td></tr>
            <tr><td><strong>LiteLLM</strong></td><td>API Gateway</td><td>One OpenAI-compatible interface for 100+ providers, fallbacks &amp; cost tracking.</td></tr>
            <tr><td><strong>Gradio</strong></td><td>ML Demo UI</td><td>Fast input/output demos for models, vision &amp; HF Spaces.</td></tr>
            <tr><td><strong>Streamlit</strong></td><td>Data App UI</td><td>Rapid Python dashboards, RAG prototypes &amp; interactive data apps.</td></tr>
            <tr><td><strong>Chainlit</strong></td><td>Chat App UI</td><td>Purpose-built ChatGPT-style streaming UI with tool-step visualization.</td></tr>
            <tr><td><strong>Instructor</strong></td><td>Structured Output</td><td>Lightweight wrapper enforcing Pydantic models + auto-retry on any LLM SDK.</td></tr>
            <tr><td><strong>Pydantic AI</strong></td><td>Typed Agents</td><td>Clean FastAPI-style type-safe agent framework from the Pydantic team.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    whyNeedIt: `<p>Knowing the landscape stops you from building a UI in the wrong tool or running Ollama under heavy production traffic when you need vLLM.</p>`,
    howItWorks: `<p><strong>Example Minimal Lean Stacks:</strong><br>
      • <em>Beginner RAG demo:</em> OpenAI/Gemini SDK + ChromaDB + Streamlit.<br>
      • <em>Local private chat:</em> Ollama + pgvector + Chainlit.<br>
      • <em>Production SaaS:</em> React + FastAPI + LiteLLM + LangGraph/Pydantic AI + pgvector/Qdrant + Langfuse.</p>`,
    realWorldExample: `<p>If you already love FastAPI &amp; Pydantic v2, <strong>Instructor</strong> (for extraction) or <strong>Pydantic AI</strong> (for agents) feels instantly natural with far less abstraction than giant frameworks.</p>`,
    codeExample: `# One-line local LLM with Ollama (terminal):
# ollama run qwen2.5:7b

# Unified proxy via LiteLLM (switch provider just by changing model string!):
# from litellm import completion
# resp = completion(model="anthropic/claude-3-5-sonnet-latest", messages=[{"role":"user","content":"Hi"}])
# resp2 = completion(model="ollama/qwen2.5:7b", messages=[{"role":"user","content":"Hi"}])`,
    codeExplanation: [
      { code: 'completion(model="provider/model")', desc: 'LiteLLM normalizes requests, responses, and costs across 100+ cloud & local LLM APIs.' }
    ],
    whenToUse: ['Selecting the smallest, cleanest toolset for any GenAI build'],
    advantages: ['Saves months of reinventing plumbing (streaming, retries, UIs, batching)'],
    limitations: ['Every extra dependency adds version churn—keep stacks minimal!'],
    commonMistakes: [{ mistake: 'Stacking LangChain + LlamaIndex + CrewAI all in one small app.', fix: 'Pick one core orchestrator, one vector DB, and one UI/backend framework.' }],
    interviewQuestions: [{ q: 'What problem does DSPy solve differently from LangChain?', a: 'Instead of manually tweaking prompt strings, DSPy lets you declare input/output signatures and programmatically compiles/optimizes prompts and few-shot demos against your evaluation metric.' }],
    practiceQuestions: [{ q: 'Which UI tool shines for a quick ChatGPT-like streaming interface showing tool steps?', a: 'Chainlit.' }]
  },

  // ======================== MODULE 20 ========================
  {
    id: 'genai-m20-ai-app-dev',
    moduleNumber: 20,
    lessonNumber: 1,
    level: 'Production',
    readTime: '18 min',
    title: 'Full-Stack AI App Development: FastAPI, Django, Postgres, SSE, Redis & React',
    summary: 'Architect complete production AI web apps: backend REST/SSE/WebSocket streaming, auth, chat history DB design, file uploads, background jobs, Redis caching, rate limits, token tracking & React integration.',
    topicsCovered: [
      'AI Application Architecture', 'LLM Backend Architecture', 'Integrating LLMs with Django',
      'Integrating LLMs with FastAPI', 'Building AI REST APIs', 'Authentication and Authorization',
      'Conversation Management', 'Chat History', 'Database Design for AI Applications',
      'PostgreSQL for AI Applications', 'Streaming AI Responses', 'Server-Sent Events (SSE)',
      'WebSockets for AI Applications', 'File Upload and Processing', 'Background Tasks',
      'Redis and Caching', 'Async Processing', 'Rate Limiting', 'API Usage Tracking',
      'Token Usage Tracking', 'Cost Management', 'Error Handling', 'Logging',
      'Building AI Chat Interfaces', 'Frontend Integration with React', 'Deploying AI Applications'
    ],
    prerequisites: [
      { label: 'FastAPI Production Hub', href: '#fastapi/dashboard' },
      { label: 'SSE vs WebSockets', href: '#genai/comparison/sse-vs-websockets' },
      { label: 'SQL & Databases Hub', href: '#sql/dashboard' }
    ],
    checklist: [
      'Design normalized PostgreSQL tables for users, conversations, messages, docs & token_usage',
      'Stream tokens from FastAPI to React using Server-Sent Events (SSE)',
      'Move heavy PDF parsing/embedding into background queues (Celery/ARQ/Redis)'
    ],
    whatIsIt: `
      <p>A real AI product is mostly <strong>great software engineering wrapped around an LLM call</strong>:</p>
      <ul>
        <li><strong>Backend (FastAPI or Django):</strong> Use <strong>FastAPI</strong> for async high-concurrency streaming APIs; use <strong>Django</strong> (DRF/Ninja + async views or Celery) when you want built-in admin, ORM, and auth fast!</li>
        <li><strong>Auth &amp; Rate Limiting:</strong> Protect endpoints with JWT/OAuth sessions and Redis sliding-window rate limits per user/plan so one abuser can't drain your API balance.</li>
        <li><strong>Database Design (PostgreSQL):</strong> Store <code>users</code>, <code>conversations</code>, <code>messages</code> (role, content, citations JSONB), <code>documents</code>, and <code>usage_logs</code> (model, input/output tokens, cost_usd, latency_ms).</li>
        <li><strong>Streaming (SSE vs WebSockets):</strong> Use <strong>SSE</strong> for simple 1-way token streaming over normal HTTP; use <strong>WebSockets</strong> for 2-way real-time voice/interruptible sessions.</li>
        <li><strong>Uploads, Background Jobs &amp; Caching:</strong> Never block an HTTP upload while embedding a 200-page PDF! Save file → return <code>202 Accepted</code> → chunk/embed in a Redis worker. Cache identical frequent Q&amp;As in Redis!</li>
      </ul>
    `,
    whyNeedIt: `<p>Users expect instant streaming UI, saved chat history, login security, and fast file uploads—plus founders need exact per-user cost visibility.</p>`,
    howItWorks: `<ol><li>React sends <code>POST /chat</code> with JWT token and <code>conversation_id</code>.</li><li>FastAPI verifies auth + rate limit + loads recent history from Postgres.</li><li>Streams LLM tokens back via SSE while accumulating final text.</li><li>Persists assistant message + token cost row into Postgres.</li></ol>`,
    realWorldExample: `<p>A SaaS PDF Assistant caps free users at 20 messages/day using Redis, streams answers over SSE into React Markdown, and logs every token in <code>usage_logs</code> for monthly billing dashboards.</p>`,
    diagramId: 'ai-app-arch',
    codeLang: 'python',
    codeExample: `# FastAPI SSE streaming endpoint skeleton (pip install fastapi uvicorn)
import asyncio, json
from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI(title="MLForge AI API")

async def token_stream(prompt: str):
    # Replace fake tokens with async OpenAI/Gemini/LangGraph stream!
    for word in f"Streaming answer for: {prompt}".split():
        yield f"data: {json.dumps({'token': word + ' '})}\\n\\n"
        await asyncio.sleep(0.05)
    yield "data: [DONE]\\n\\n"

@app.post("/api/chat/stream")
async def chat_stream(payload: dict):
    prompt = payload.get("prompt", "")
    return StreamingResponse(
        token_stream(prompt),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"}
    )`,
    codeExplanation: [
      { code: 'media_type="text/event-stream"', desc: 'Enables standard Server-Sent Events (SSE) token streaming over plain HTTP.' },
      { code: 'X-Accel-Buffering: no', desc: 'Stops Nginx reverse proxies from buffering SSE chunks until the response finishes!' },
      { code: 'yield "data: [DONE]\\n\\n"', desc: 'Clear end marker so React knows streaming finished and can re-enable the send button.' }
    ],
    whenToUse: ['Building any SaaS AI chatbot, RAG web app, or internal copilot'],
    advantages: ['Scales cleanly with async I/O & background workers', 'Full audit trail of token spend and errors'],
    limitations: ['Remember to handle client disconnects cleanly so you don\'t waste output tokens'],
    commonMistakes: [{ mistake: 'Forgetting <code>X-Accel-Buffering: no</code> behind Nginx—making streaming appear broken!', fix: 'Disable proxy buffering for SSE routes and verify live chunks in DevTools.' }],
    interviewQuestions: [{ q: 'When should you pick SSE over WebSockets for an AI chat app?', a: 'Pick SSE when tokens only stream server-to-client—it uses plain HTTP, works cleanly through proxies/CDNs, and auto-reconnects. Pick WebSockets for bidirectional live audio or interruptible real-time collaboration.' }],
    practiceQuestions: [{ q: 'Why process PDF embeddings in a background task instead of inside the upload HTTP request?', a: 'Large PDFs can take 10–60+ seconds to OCR, chunk, and embed, which would cause request timeouts and bad UX.' }]
  }
];
