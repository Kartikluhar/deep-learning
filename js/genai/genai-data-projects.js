/**
 * MLForge AI & Generative AI — 27 Practical Projects
 * 7 Beginner • 10 Intermediate • 10 Advanced
 * Every project contains overview, problem, concepts, tech, architecture diagram,
 * steps, code snippet, expected output, common errors, and improvements.
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};
window.MLForge.genai.data = window.MLForge.genai.data || {};

MLForge.genai.data.projects = [
  // ===================== 7 BEGINNER PROJECTS =====================
  {
    id: 'ai-text-summarizer', tier: 'Beginner', title: '1. AI Text Summarizer',
    overview: 'Summarize long articles, blogs, or transcripts into short bullets, key takeaways, and a one-line TL;DR.',
    problem: 'Busy readers spend too long skimming walls of text to find the main message.',
    concepts: ['Prompt Templates', 'System Instructions', 'Temperature Control', 'Chunking Long Text'],
    technologies: ['Python', 'OpenAI / Gemini API', 'Streamlit or FastAPI'],
    architecture: 'User Text -> Clean & Token Check -> Map-Reduce Chunking (if long) -> Structured Summary Prompt -> Bullet Output',
    steps: ['Validate non-empty text and count tokens.', 'Choose summary style: TL;DR, 5 bullets, or ELI5.', 'If text exceeds context limit, split into chunks and summarize summaries (map-reduce).', 'Display word-count savings and copy button.'],
    code: `def build_summary_prompt(text: str, style: str = "bullets") -> str:
    return f"""Summarize ONLY the facts inside <article>. Do not add outside claims.
Format: {style}. Keep under 120 words.
<article>
{text}
</article>"""`,
    expectedOutput: '• Main point 1\n• Main point 2\n• TL;DR: One crisp plain-English takeaway (saved 78% reading time).',
    commonErrors: ['Feeding huge PDFs without chunking causes context errors.', 'High temperature invents facts not in the article.'],
    improvements: ['Add URL article extraction, multilingual summaries, and side-by-side highlight links back to source sentences.']
  },
  {
    id: 'sentiment-analysis-app', tier: 'Beginner', title: '2. Sentiment Analysis Application',
    overview: 'Classify customer reviews into Positive, Neutral, or Negative with confidence, emotion tag, and key reason in strict JSON.',
    problem: 'Support and product teams cannot manually read thousands of daily reviews.',
    concepts: ['Structured Outputs', 'Few-Shot Prompting', 'JSON Validation', 'Evaluation'],
    technologies: ['Python', 'Pydantic v2', 'OpenAI / Gemini / HF Pipeline'],
    architecture: 'Review Batch (CSV/Text) -> Pydantic Schema Prompt -> LLM / HF Sentiment Model -> JSON Results + Chart',
    steps: ['Define a Pydantic schema with sentiment, score, and short reason.', 'Add 3 tricky sarcastic few-shot examples.', 'Batch-process reviews and plot sentiment distribution.', 'Compare accuracy vs a fast local Hugging Face classifier.'],
    code: `from pydantic import BaseModel, Field
from typing import Literal

class SentimentResult(BaseModel):
    label: Literal["positive", "neutral", "negative"]
    confidence: float = Field(ge=0.0, le=1.0)
    reason: str`,
    expectedOutput: '{"label": "negative", "confidence": 0.94, "reason": "Product arrived broken and refund link failed."}',
    commonErrors: ['Removing negation words ("not good") if doing classic preprocessing.', 'Missing sarcasm examples in few-shot prompts.'],
    improvements: ['Track sentiment trends per week, highlight urgent complaints, and add aspect-level sentiment (price vs delivery).']
  },
  {
    id: 'ai-email-writer', tier: 'Beginner', title: '3. AI Email Writer',
    overview: 'Generate polished emails tailored by tone (formal, friendly, concise), recipient role, and bullet-point goals.',
    problem: 'Writing clear professional emails for follow-ups, apologies, or outreach takes repetitive effort.',
    concepts: ['Role-Based Prompting', 'Prompt Variables', 'Output Formatting', 'Safety Check'],
    technologies: ['Python', 'LLM API', 'Gradio / Streamlit / React'],
    architecture: 'User Notes + Tone + Audience -> Template Renderer -> LLM Draft -> Subject + Body Preview + Copy',
    steps: ['Build inputs for goal, audience, tone, and max length.', 'Instruct model to output JSON with subject and body keys.', 'Add one-click "Shorter" and "More Polite" rewrite actions.', 'Remind users to review facts/dates before sending!'],
    code: `EMAIL_TEMPLATE = """Write a {tone} email to {audience}.
Goal: {goal}. Key points: {points}.
Return JSON: {{"subject": "...", "body": "..."}}. Keep concise."""`,
    expectedOutput: 'Subject: Follow-Up on Internship Interview\nBody: Hi Priya, thank you for speaking with me on Tuesday...',
    commonErrors: ['Leaving placeholder brackets like [Name] unnoticed.', 'Sending unreviewed LLM drafts automatically.'],
    improvements: ['Add Gmail draft integration with human approval, reply-thread awareness, and personal writing-style samples.']
  },
  {
    id: 'ai-qa-app', tier: 'Beginner', title: '4. AI Question Answering Application',
    overview: 'Build a clean Q&A app grounded in pasted notes or FAQ text that refuses to guess when info is missing.',
    problem: 'Users ask questions about specific text and need honest answers rather than guesses.',
    concepts: ['Contextual Prompting', 'Grounding', 'Negative Instructions', 'Delimiters'],
    technologies: ['Python', 'LLM API', 'FastAPI / Streamlit'],
    architecture: 'Context Passage + User Question -> Grounded Delimited Prompt -> LLM (temp=0) -> Answer + Quote',
    steps: ['Wrap reference text in <context> tags.', 'Instruct temperature=0 and explicit fallback: "Not found in context."', 'Ask the model to include one supporting quote.', 'Test with 5 unanswerable questions to verify zero hallucination.'],
    code: `def qa_prompt(context: str, question: str) -> str:
    return f"Use ONLY <context>. If absent, reply 'Not found in context.'\\n<context>{context}</context>\\nQ: {question}"`,
    expectedOutput: 'Answer: Warranty lasts 24 months.\nQuote: "All hardware includes a 24-month limited warranty."',
    commonErrors: ['Forgetting to test out-of-scope questions.', 'Using temperature > 0.5 for factual QA.'],
    improvements: ['Upgrade storage to embeddings + vector DB (turning this into full RAG!).']
  },
  {
    id: 'pdf-summarizer', tier: 'Beginner', title: '5. PDF Summarizer',
    overview: 'Upload a multi-page PDF, extract clean text per page, and generate section summaries + key action items.',
    problem: 'Students and analysts struggle to digest 30–100 page reports and research PDFs quickly.',
    concepts: ['Document Parsing', 'Chunking', 'Map-Reduce Summarization', 'Page Metadata'],
    technologies: ['Python', 'pypdf / PyMuPDF', 'LLM API', 'Streamlit'],
    architecture: 'PDF Upload -> Extract Pages -> Clean Headers/Footers -> Chunk Summarize -> Final Executive Synthesis',
    steps: ['Validate file type and max MB size.', 'Extract text page-by-page preserving page numbers.', 'Handle scanned PDFs gracefully (detect empty text -> suggest OCR/VLM).', 'Generate overall summary, glossary terms, and page-referenced bullets.'],
    code: `from pypdf import PdfReader
def read_pdf_pages(path: str) -> list[dict]:
    reader = PdfReader(path)
    return [{"page": i + 1, "text": p.extract_text() or ""} for i, p in enumerate(reader.pages)]`,
    expectedOutput: 'Executive Summary (3 paragraphs) + 5 Key Findings with [p.4], [p.11] citations + Action Items.',
    commonErrors: ['Expecting pypdf to read scanned image-only PDFs without OCR.', 'Exceeding token limits on 150-page books.'],
    improvements: ['Add async parallel chunk summarization, table extraction, and downloadable Markdown/PDF study guide.']
  },
  {
    id: 'ai-chatbot-llm-api', tier: 'Beginner', title: '6. AI Chatbot Using LLM API',
    overview: 'Build a multi-turn streaming chatbot with memory trimming, system persona, token counter, and clear-chat button.',
    problem: 'LLM APIs are stateless; users expect natural back-and-forth memory and live typing speed.',
    concepts: ['Chat Completions', 'Conversation History', 'Streaming', 'Token Budgeting'],
    technologies: ['Python', 'FastAPI / Chainlit', 'OpenAI / Gemini SDK'],
    architecture: 'User Input -> Trim History Window -> Stream LLM API -> Render Chunks -> Append Assistant Message',
    steps: ['Store list of {"role","content"} messages in session state or DB.', 'Keep last N turns (or summarize older turns) to stay under budget.', 'Stream chunks token by token to the UI.', 'Display input/output token estimate and handle API errors gracefully.'],
    code: `def trim_history(messages: list[dict], max_turns: int = 10) -> list[dict]:
    system = [m for m in messages if m["role"] == "system"][:1]
    rest = [m for m in messages if m["role"] != "system"][-(max_turns * 2):]
    return system + rest`,
    expectedOutput: 'Smooth word-by-word streaming replies that recall earlier context from the conversation.',
    commonErrors: ['Forgetting to keep the system prompt when slicing old messages.', 'Exposing API keys in frontend JS.'],
    improvements: ['Persist chats in PostgreSQL, add conversation titles, thumbs-up/down feedback, and persona switcher.']
  },
  {
    id: 'text-translation-app', tier: 'Beginner', title: '7. Text Translation Application',
    overview: 'Translate text across languages while preserving formatting, tone (casual vs formal), and a custom glossary.',
    problem: 'Word-for-word translators break idioms, code snippets, and brand/product terms.',
    concepts: ['Contextual Prompting', 'Glossary Injection', 'Formatting Preservation', 'Evaluation'],
    technologies: ['Python', 'LLM API / Qwen / Gemini', 'Streamlit or React'],
    architecture: 'Source Text + Target Lang + Glossary -> Prompt Rules -> LLM -> Translation + Back-Translation Check',
    steps: ['Select source/auto-detect, target language, and tone register.', 'Pass a "Do not translate" glossary for brand names & code variables.', 'Preserve Markdown/HTML tags cleanly.', 'Optionally show a concise nuance note for idioms.'],
    code: `def translate_prompt(text: str, target_lang: str, keep_terms: list[str]) -> str:
    return f"Translate to {target_lang}. Preserve formatting. Keep verbatim: {keep_terms}.\\n<text>{text}</text>"`,
    expectedOutput: 'Natural target-language output with all code blocks and brand terms preserved untouched.',
    commonErrors: ['Translating code keywords or JSON keys instead of only string values.'],
    improvements: ['Add audio playback (TTS), side-by-side diff highlighting, and glossary CSV upload.']
  },

  // ===================== 10 INTERMEDIATE PROJECTS =====================
  {
    id: 'chat-with-pdf', tier: 'Intermediate', title: '8. Chat with PDF Using RAG',
    overview: 'Complete single-PDF RAG assistant with page-level citations, overlapping chunks, vector search, and grounded answers.',
    problem: 'Searching long manuals or textbooks with Ctrl+F misses ideas phrased differently.',
    concepts: ['PDF Parsing', 'Chunking + Overlap', 'Embeddings', 'Vector Store', 'Grounded Citations'],
    technologies: ['Python', 'pypdf', 'ChromaDB / FAISS', 'Embedding Model', 'Streamlit'],
    architecture: 'PDF -> Page-Aware Chunks -> Embeddings -> ChromaDB -> Query Top-4 -> Grounded LLM Prompt -> Answer + [Page #]',
    steps: ['Extract text with page metadata.', 'Split into ~500-token chunks with 80-token overlap.', 'Embed and store chunks with source+page metadata.', 'Retrieve Top-4 chunks, inject into prompt requiring [Page X] citations, and verify with 10 real questions.'],
    code: `from langchain_text_splitters import RecursiveCharacterTextSplitter
splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=150)
chunks = splitter.split_text("Long extracted PDF page text...")`,
    expectedOutput: 'Clear answer strictly from the PDF followed by clickable page citations like [p. 12, p. 13].',
    commonErrors: ['Using different embedding models for indexing vs querying.', 'Chunks too tiny lose full sentences; too huge drown relevant facts.'],
    improvements: ['Add hybrid BM25+vector search, cross-encoder reranking, and PDF highlight viewer.']
  },
  {
    id: 'multi-doc-chatbot', tier: 'Intermediate', title: '9. Multiple Document Chatbot',
    overview: 'Upload PDFs, DOCX, Markdown, and TXT files into one searchable workspace with document-level metadata filters.',
    problem: 'Real answers span multiple policies, contracts, and notes at once.',
    concepts: ['Multi-Format Loaders', 'Metadata Filtering', 'Deduplication', 'Cross-Doc Synthesis'],
    technologies: ['Python', 'Chroma / Qdrant / pgvector', 'FastAPI', 'React'],
    architecture: 'Multi-File Upload -> SHA-256 Dedup -> Format Parsers -> Shared Vector Store (doc_id metadata) -> Filtered Retrieval -> Cited Answer',
    steps: ['Hash each file to prevent duplicate indexing.', 'Tag every chunk with doc_id, filename, upload_date, and page.', 'Allow users to filter Q&A to selected files.', 'Cite filename + page for every claim.'],
    code: `# Always store doc_id + filename so users can delete or filter cleanly:
metadata = {"doc_id": file_hash, "filename": "hr_policy.pdf", "page": 3}`,
    expectedOutput: 'Synthesized comparison citing both [hr_policy.pdf p.3] and [remote_work.docx p.1].',
    commonErrors: ['Forgetting deletion support—orphaned chunks keep showing up after users delete a file!'],
    improvements: ['Add background ingestion queue, folder tags, and incremental re-indexing on edits.']
  },
  {
    id: 'ai-resume-analyzer', tier: 'Intermediate', title: '10. AI Resume Analyzer',
    overview: 'Compare a candidate resume against a job description to score skill match, list missing keywords, and suggest concrete bullet rewrites.',
    problem: 'Candidates struggle to tailor resumes honestly for Applicant Tracking Systems and recruiters.',
    concepts: ['Structured Outputs', 'Hybrid Comparison', 'Rubric Scoring', 'Fairness / Anti-Bias'],
    technologies: ['Python', 'PyMuPDF', 'Pydantic v2', 'LLM API', 'Streamlit'],
    architecture: 'Resume PDF + Job Desc -> Extract Structured Skills -> Skill Gap Matrix -> Rewritten STAR Bullets',
    steps: ['Parse resume text cleanly.', 'Extract required vs preferred skills from job description as JSON.', 'Check exact + semantic overlap (no fabricated experience!).', 'Return strengths, gaps, and improved action-verb bullet suggestions.'],
    code: `class ResumeReport(BaseModel):
    match_score: int = Field(ge=0, le=100)
    matched_skills: list[str]
    missing_skills: list[str]
    rewrite_tips: list[str]`,
    expectedOutput: 'Match: 76/100 • Missing: Kubernetes, Terraform • 3 truthful STAR bullet rewrites.',
    commonErrors: ['Allowing the AI to invent fake job experience the candidate never had.'],
    improvements: ['Add ATS formatting checks, role-specific interview question generation, and PII stripping.']
  },
  {
    id: 'ai-interview-assistant', tier: 'Intermediate', title: '11. AI Interview Assistant',
    overview: 'Interactive mock interviewer that asks adaptive follow-up questions by role/level, grades answers, and coaches weak points.',
    problem: 'Practicing alone lacks realistic follow-ups and structured feedback.',
    concepts: ['Stateful Chat Loop', 'Rubric Evaluation', 'Difficulty Adaptation', 'Session Memory'],
    technologies: ['Python', 'LangGraph / LLM API', 'FastAPI', 'React'],
    architecture: 'Role + Level -> Question Generator -> User Answer -> Rubric Grader -> Adaptive Follow-Up / Final Scorecard',
    steps: ['Store interview state (topic, asked_questions, scores).', 'Ask one concise question at a time.', 'Grade each answer on clarity, accuracy, depth, and edge cases.', 'Generate a final study plan targeting lowest-scoring topics.'],
    code: `state = {"role": "AI Engineer", "difficulty": "mid", "scores": [], "turn": 1}`,
    expectedOutput: 'Live 5-question interview ending with a detailed scorecard (e.g. RAG: 9/10, Eval: 5/10) + study checklist.',
    commonErrors: ['Asking 4 questions in one wall of text or revealing answers too early.'],
    improvements: ['Add Speech-to-Text voice answers, timer mode, and system design diagram prompts.']
  },
  {
    id: 'website-kb-chatbot', tier: 'Intermediate', title: '12. Website Knowledge Base Chatbot',
    overview: 'Crawl a docs site sitemap, strip navigation clutter, index clean Markdown chunks, and answer questions with live page URLs.',
    problem: 'Visitors abandon cluttered documentation sites when they cannot find the right guide quickly.',
    concepts: ['Web Crawling', 'HTML Cleaning', 'Incremental Sync', 'Hybrid Retrieval', 'URL Citations'],
    technologies: ['Python', 'httpx', 'BeautifulSoup / Trafilatura', 'Qdrant / pgvector', 'SSE'],
    architecture: 'Sitemap URLs -> Respect robots.txt -> Main Content Extract -> Chunk + URL Metadata -> Vector Index -> Chat Widget',
    steps: ['Respect robots.txt and crawl delay.', 'Extract only article body (strip navbar, footer, scripts).', 'Store canonical URL + heading title in metadata.', 'Return concise answers with clickable source links.'],
    code: `from bs4 import BeautifulSoup
def clean_html(html: str) -> str:
    soup = BeautifulSoup(html, "html.parser")
    for tag in soup(["script", "style", "nav", "footer"]):
        tag.decompose()
    return soup.get_text(" ", strip=True)`,
    expectedOutput: 'Helpful answer linking directly to https://docs.example.com/auth/api-keys.',
    commonErrors: ['Indexing boilerplate nav menus into every chunk—pollutes vector search!', 'Ignoring indirect prompt injection on scraped pages.'],
    improvements: ['Add nightly diff re-crawling, embeddable JS widget, and analytics on unanswered queries.']
  },
  {
    id: 'ai-research-assistant', tier: 'Intermediate', title: '13. AI Research Assistant',
    overview: 'Break a research topic into search sub-questions, gather sources, synthesize balanced findings, and output cited Markdown.',
    problem: 'Reading 15 web articles or papers to write one clear brief takes hours.',
    concepts: ['Task Decomposition', 'Multi-Query Search', 'Source Grounding', 'Citation Tracking'],
    technologies: ['Python', 'Search API / arXiv API', 'LangGraph', 'Structured Outputs'],
    architecture: 'Topic -> Planner (3–5 Sub-Questions) -> Parallel Fetch -> Extract Notes -> Synthesize Cited Report',
    steps: ['Decompose broad topic into concrete sub-questions.', 'Fetch sources concurrently using asyncio.', 'Record source URL/title with every extracted claim.', 'Write executive summary + comparison table + references list.'],
    code: `sub_questions = ["How does X work?", "What are X limitations?", "Best benchmarks for X?"]`,
    expectedOutput: 'Structured Markdown research brief with inline [1][2] references pointing to real fetched papers/pages.',
    commonErrors: ['Letting the model fabricate fake paper titles/URLs from memory instead of fetched results.'],
    improvements: ['Add PDF deep-reading, conflict detection across sources, and export to Notion/PDF.']
  },
  {
    id: 'ai-sql-query-generator', tier: 'Intermediate', title: '14. AI SQL Query Generator',
    overview: 'Translate plain-English business questions into safe, read-only SQL queries grounded in your real database schema.',
    problem: 'Non-technical teammates wait on analysts for simple counts, trends, and filters.',
    concepts: ['Schema Injection', 'Few-Shot SQL', 'Read-Only Sandboxing', 'Error Self-Correction'],
    technologies: ['Python', 'SQLAlchemy / SQLite / Postgres', 'LLM API', 'Streamlit'],
    architecture: 'User Question -> Fetch Schema DDL -> Generate SELECT SQL -> AST Safety Guard -> Execute Read-Only -> Table + Chart',
    steps: ['Provide only relevant table DDL + sample rows to reduce tokens.', 'Enforce strict read-only DB user + reject DROP/DELETE/UPDATE!', 'If SQL syntax fails, feed error back once for auto-fix.', 'Display generated SQL transparently alongside results.'],
    code: `import re
def is_safe_select(sql: str) -> bool:
    s = sql.strip().upper()
    return s.startswith("SELECT") and not re.search(r"\\b(DROP|DELETE|UPDATE|INSERT|ALTER|TRUNCATE)\\b", s)`,
    expectedOutput: 'SQL: SELECT region, SUM(revenue) FROM orders GROUP BY region;\n+ clean table & bar chart.',
    commonErrors: ['Executing raw LLM SQL with write permissions (massive security hole!).', 'Sending a 200-table schema blindly into one prompt.'],
    improvements: ['Add schema retrieval via embeddings, query cost EXPLAIN check, and saved query templates.']
  },
  {
    id: 'ai-code-explanation-tool', tier: 'Intermediate', title: '15. AI Code Explanation Tool',
    overview: 'Paste code or upload a snippet to get plain-English walkthroughs, time/space complexity, bug warnings, and refactor ideas.',
    problem: 'Onboarding onto unfamiliar legacy codebases slows junior and senior developers alike.',
    concepts: ['Structured Prompting', 'AST / Language Detection', 'Security Hints', 'Markdown Rendering'],
    technologies: ['Python', 'LLM API', 'React / Streamlit'],
    architecture: 'Code + Language + Level -> Prompt (Walkthrough, Big-O, Bugs) -> Formatted Split View',
    steps: ['Add reader-level selector (Beginner vs Senior).', 'Ask for line-by-line summary, Big-O complexity, edge-case bugs, and refactored snippet.', 'Highlight security issues (SQLi, hardcoded secrets).'],
    code: `# Prompt asks for strict sections: Overview, Line-by-Line, Complexity, Potential Bugs, Improved Code`,
    expectedOutput: 'Clear plain-English walkthrough + "Bug: division by zero when list is empty" + clean fix.',
    commonErrors: ['Blindly trusting LLM refactoring without running unit tests!'],
    improvements: ['Add GitHub PR diff review, Mermaid flowchart generation, and auto-generated pytest tests.']
  },
  {
    id: 'meeting-notes-generator', tier: 'Intermediate', title: '16. Meeting Notes Generator',
    overview: 'Turn audio recordings or raw transcripts into concise summaries, key decisions, owners, and deadline action items.',
    problem: 'Teams forget decisions made on calls and miss follow-up tasks.',
    concepts: ['ASR (Whisper)', 'Structured Extraction', 'Chunking Long Transcripts', 'JSON Export'],
    technologies: ['Python', 'Whisper / Speech API', 'Pydantic', 'FastAPI'],
    architecture: 'Audio/Transcript -> Speech-to-Text -> Clean Speaker Turns -> Extract Summary + Decisions + Action Items',
    steps: ['Transcribe audio with Whisper API or local faster-whisper.', 'Split hour-long meetings into logical chunks.', 'Extract JSON: decisions, action_items(owner, task, due), open_questions.', 'Show transcript timestamps for verification.'],
    code: `class MeetingNotes(BaseModel):
    summary: str
    decisions: list[str]
    action_items: list[dict[str, str]]`,
    expectedOutput: 'Decisions list + Owner/Task table ready to paste into Jira, Linear, or Slack.',
    commonErrors: ['Assuming ASR never mishears names or numbers—always show source transcript excerpt.'],
    improvements: ['Add speaker diarization, calendar integration, and Slack auto-drafting with approval.']
  },
  {
    id: 'customer-support-chatbot', tier: 'Intermediate', title: '17. Customer Support AI Chatbot',
    overview: 'Combine policy RAG + order-lookup tools + sentiment-aware human escalation into one helpful support bot.',
    problem: 'Basic bots answer FAQs poorly and frustrate angry customers when they need a real human.',
    concepts: ['RAG + Tool Calling', 'Intent Routing', 'Escalation Guardrails', 'Tracing'],
    technologies: ['Python', 'LangGraph / FastAPI', 'pgvector', 'Redis'],
    architecture: 'User Msg -> Intent/Safety Check -> FAQ RAG OR Order Tool -> Answer OR Escalate to Human Ticket',
    steps: ['Index help center articles with category metadata.', 'Provide read-only lookup_order tool scoped strictly to authenticated user_id.', 'Escalate immediately on angry sentiment, billing disputes, or low confidence.', 'Log every conversation trace for review.'],
    code: `def should_escalate(confidence: float, text: str) -> bool:
    return confidence < 0.6 or any(w in text.lower() for w in ["human", "lawyer", "chargeback"])`,
    expectedOutput: 'Instant cited policy answers, verified order status lookups, and smooth handoff with summary to human agents.',
    commonErrors: ['Letting the bot promise unauthorized refunds or look up another user’s order ID.'],
    improvements: ['Add CRM webhook creation, CSAT survey tracking, and multilingual auto-reply.']
  },

  // ===================== 10 ADVANCED PROJECTS =====================
  {
    id: 'multi-agent-research-system', tier: 'Advanced', title: '18. Multi-Agent Research System',
    overview: 'Orchestrate Supervisor, Researcher, Analyst, and Critic agents to plan, gather verified sources, critique gaps, and write cited reports.',
    problem: 'One prompt juggling planning, search, math checks, and editing drops accuracy on deep reports.',
    concepts: ['Multi-Agent Orchestration', 'Shared State', 'Critic/Reflection Loop', 'Max-Step Caps'],
    technologies: ['Python', 'LangGraph / CrewAI', 'Search API', 'Langfuse'],
    architecture: 'Supervisor -> [Researcher Agent | Analyst Agent] -> Critic Review Loop -> Final Cited Report',
    steps: ['Define typed shared state holding plan, sources, draft, and critique.', 'Isolate tools per role (Researcher searches; Analyst runs sandboxed math).', 'Loop back to Researcher if Critic spots unsupported claims (max 2 rounds).', 'Trace full multi-agent costs and latency in Langfuse.'],
    code: `# Route pattern: if state["missing_citations"] and state["rounds"] < 2: return "researcher"`,
    expectedOutput: 'Verified deep-dive report with inline citations, data tables, and zero uncited claims.',
    commonErrors: ['Infinite Critic-Writer ping-pong loops burning API credits!'],
    improvements: ['Add streaming progress UI showing which agent is working, plus human outline approval.']
  },
  {
    id: 'agentic-rag-app', tier: 'Advanced', title: '19. Agentic RAG Application',
    overview: 'Build a self-correcting RAG system (CRAG + Self-RAG) that grades retrieved chunks, rewrites weak queries, switches tools, and verifies faithfulness.',
    problem: 'Standard RAG fails silently when top vector results are irrelevant or missing.',
    concepts: ['Corrective RAG', 'Self-RAG', 'Query Rewrite', 'Hybrid Search + Rerank', 'RAGAS Eval'],
    technologies: ['Python', 'LangGraph', 'Qdrant / pgvector', 'Reranker', 'RAGAS'],
    architecture: 'Query -> Hybrid Retrieve + Rerank -> Grade Docs -> (If Poor) Rewrite / Web Search -> Generate -> Faithfulness Check',
    steps: ['Implement hybrid retrieval + cross-encoder reranking.', 'Add LLM grader node returning relevant/irrelevant per chunk.', 'Branch to query rewrite or fallback web search if all chunks fail.', 'Evaluate against naive RAG on 50 golden questions using RAGAS.'],
    code: `# Conditional edge: grade_docs -> "generate" if relevant else ("rewrite" if tries < 2 else "web_search")`,
    expectedOutput: 'Higher faithfulness & answer correctness than naive RAG with visible retrieval/rewrite steps.',
    commonErrors: ['Adding LLM grading on every chunk sequentially instead of parallel batching (slow!).'],
    improvements: ['Add query routing across SQL + Vector + Graph indexes and automated CI regression checks.']
  },
  {
    id: 'ai-personal-assistant-tools', tier: 'Advanced', title: '20. AI Personal Assistant with Tools',
    overview: 'Stateful assistant combining long-term memory, calendar/notes/email tools, proactive reminders, and strict approval gates.',
    problem: 'Chatbots forget user preferences and cannot safely act across personal apps.',
    concepts: ['Long-Term Memory', 'Tool Calling', 'Human Approval', 'OAuth Security'],
    technologies: ['Python', 'LangGraph', 'PostgreSQL + pgvector', 'FastAPI', 'React'],
    architecture: 'User -> Memory Recall -> Planner Agent -> [Read Tools | Approval-Gated Write Tools] -> Memory Save',
    steps: ['Store structured user preferences & past facts in Postgres + vector store.', 'Separate read tools (auto-run) from write tools (require UI confirmation).', 'Persist thread checkpoints so assistant resumes next day.', 'Display transparent tool logs before executing edits.'],
    code: `# Mark write tools with requires_approval=True and trigger LangGraph interrupt_before`,
    expectedOutput: 'Assistant remembers preferences and asks "Confirm creating event Tue 10am with Sam?" before calling API.',
    commonErrors: ['Saving unverified noise into long-term memory or sending emails without confirmation.'],
    improvements: ['Add voice interface, mobile PWA, and scheduled morning briefings.']
  },
  {
    id: 'ai-software-dev-agent', tier: 'Advanced', title: '21. AI Software Development Agent',
    overview: 'Code agent that inspects a repo, plans edits, patches files in a sandbox, runs pytest, fixes errors, and prepares a reviewable PR diff.',
    problem: 'Copying code manually back and forth between chat and IDE wastes engineering time.',
    concepts: ['Sandboxed Execution', 'Reflection on Test Failures', 'Diff Patching', 'OWASP Agent Safety'],
    technologies: ['Python', 'Docker Sandbox', 'LangGraph / OpenAI Agents SDK', 'Git'],
    architecture: 'Issue -> Search Repo -> Plan -> Edit Files (Docker) -> Run Tests -> Fix Loop -> Human PR Review',
    steps: ['Always run generated code/tests inside an isolated Docker container (no host secrets!).', 'Give targeted file-search, read, patch, and test tools.', 'Loop on test stderr up to 3 times before escalating.', 'Present unified git diff for human review and merge.'],
    code: `# Never run arbitrary LLM shell commands directly on your host OS—use isolated container limits!`,
    expectedOutput: 'Clean passing minimal diff + test report ready for human PR approval.',
    commonErrors: ['Running unsandboxed commands on host machine or rewriting unrelated files.'],
    improvements: ['Add linter/typecheck nodes, AST symbol lookup, and GitHub Actions integration.']
  },
  {
    id: 'mcp-based-ai-assistant', tier: 'Advanced', title: '22. MCP-Based AI Assistant',
    overview: 'Build an AI Host/Client connected to multiple custom MCP servers (Notes, SQL DB, GitHub) exposing Tools, Resources, and Prompts.',
    problem: 'Custom tool integrations duplicated across every AI app are painful to maintain and secure.',
    concepts: ['MCP Host/Client/Server', 'JSON-RPC 2.0', 'Tools/Resources/Prompts', 'Auth & Isolation'],
    technologies: ['Python', 'FastMCP SDK', 'Streamable HTTP / stdio', 'LLM API'],
    architecture: 'Host App -> MCP Client Sessions -> [Notes MCP | Readonly SQL MCP | GitHub MCP] -> Permissioned Tool Exec',
    steps: ['Create 2–3 focused MCP servers using FastMCP.', 'Connect them in a client listing available tools dynamically.', 'Enforce per-server read/write permissions and user prompts on dangerous calls.', 'Log every JSON-RPC tool execution for auditing.'],
    code: `# Run server over HTTP for multi-app reuse: mcp.run(transport="streamable-http")`,
    expectedOutput: 'Assistant dynamically discovers and orchestrates tools from 3 decoupled MCP servers.',
    commonErrors: ['Connecting untrusted MCP servers with wide tokens or missing tool description checks.'],
    improvements: ['Add OAuth2 token scoping, dynamic server registry, and UI permission toggles.']
  },
  {
    id: 'enterprise-knowledge-mgmt', tier: 'Advanced', title: '23. Enterprise Knowledge Management System',
    overview: 'Multi-tenant RAG platform with RBAC permissions, document lifecycle sync, hybrid search, citations, analytics, and audit logs.',
    problem: 'Large organizations have fragmented knowledge across Drive, Confluence, Slack, and PDFs with strict access rules.',
    concepts: ['RBAC Security', 'Multi-Tenancy', 'Incremental Sync', 'Hybrid + Rerank', 'Observability'],
    technologies: ['FastAPI', 'PostgreSQL + pgvector / Qdrant', 'Redis', 'Celery', 'Langfuse', 'React'],
    architecture: 'Connectors -> Async Workers -> ACL-Tagged Index -> RBAC Retriever -> Reranker -> Cited LLM -> Audit Log',
    steps: ['Sync docs with ACL group IDs attached to every chunk.', 'Filter vector+BM25 search by user JWT groups BEFORE LLM sees text.', 'Support instant revocation/deletion.', 'Build admin dashboard for search gaps, cost/dept, and feedback.'],
    code: `# CRITICAL: apply ACL filter at retrieval layer: filter={"tenant_id": u.tenant, "groups": {"$in": u.groups}}`,
    expectedOutput: 'Two employees asking the same question see ONLY answers grounded in documents they are authorized to read.',
    commonErrors: ['Filtering permissions AFTER calling the LLM—causes sensitive data leakage!'],
    improvements: ['Add SSO/SAML, GraphRAG for cross-project links, and automated staleness alerts.']
  },
  {
    id: 'advanced-rag-search-engine', tier: 'Advanced', title: '24. Advanced RAG Search Engine',
    overview: 'Production hybrid search engine combining BM25, dense vectors, RRF fusion, cross-encoder reranking, contextual compression, and eval benchmarks.',
    problem: 'Keyword-only search misses meaning; vector-only search misses exact terms and acronyms.',
    concepts: ['BM25 + Dense Fusion (RRF)', 'Cross-Encoder Reranking', 'Parent-Doc Retrieval', 'Evaluation'],
    technologies: ['Python', 'Qdrant / Weaviate', 'rank-bm25', 'BGE Reranker', 'RAGAS'],
    architecture: 'Query -> [BM25 Top-30 + Vector Top-30] -> RRF Merge -> Cross-Encoder Top-5 -> Parent Expand -> Cited Answer',
    steps: ['Build dual BM25 and dense vector indexes.', 'Fuse both ranked lists using Reciprocal Rank Fusion: 1/(k+rank).', 'Rerank fused Top-30 down to Top-5.', 'Benchmark Precision@5, Recall@10, MRR, and latency against naive vector baseline.'],
    code: `def rrf_score(rank: int, k: int = 60) -> float:\n    return 1.0 / (k + rank)`,
    expectedOutput: 'Measurable +15–25% jump in Recall@5 and cleaner exact-term + conceptual hits.',
    commonErrors: ['Combining raw cosine scores and BM25 scores directly without rank fusion or normalization.'],
    improvements: ['Add query autocomplete, faceted filters, caching, and continuous A/B evaluation.']
  },
  {
    id: 'ai-workflow-automation-platform', tier: 'Advanced', title: '25. AI Workflow Automation Platform',
    overview: 'Webhook/cron-driven visual pipeline builder chaining triggers, LLM transforms, structured branches, HTTP tools, retries, and approval steps.',
    problem: 'Teams repeat manual triage across emails, forms, spreadsheets, Slack, and CRMs every day.',
    concepts: ['Event Queues', 'DAG/Graph Execution', 'Idempotency', 'Retries & DLQ', 'Human Approval'],
    technologies: ['FastAPI', 'Redis / ARQ', 'PostgreSQL', 'LangGraph', 'React'],
    architecture: 'Webhook/Cron -> Queue -> Step Runner (LLM / Tool / Branch / Approval) -> Retry/DLQ -> Audit Log',
    steps: ['Model workflows as versioned JSON node/edge specs.', 'Store every step run input/output/cost in Postgres.', 'Ensure idempotency keys so retries never send duplicate emails.', 'Add dead-letter queue + Slack alert for failed runs.'],
    code: `# Always store run_id + idempotency_key before executing side-effect nodes`,
    expectedOutput: 'Reliable automated workflows with live execution history, replay button, and per-run cost tracking.',
    commonErrors: ['Skipping idempotency—transient timeout retries end up duplicating tickets or invoices.'],
    improvements: ['Add drag-and-drop canvas editor, secret vault encryption, and reusable workflow templates.']
  },
  {
    id: 'multi-agent-customer-support', tier: 'Advanced', title: '26. Multi-Agent Customer Support Platform',
    overview: 'Router agent triages incoming tickets to Billing, Technical RAG, or Account specialists with QA tone review and human handoff queue.',
    problem: 'One giant prompt with every department’s rules and tools gets confused and leaks wrong advice.',
    concepts: ['Triage Routing', 'Specialist Agents', 'Scoped Tools', 'QA Guardrail', 'Live Escalation'],
    technologies: ['LangGraph', 'FastAPI', 'SSE / WebSockets', 'PostgreSQL + pgvector', 'Langfuse'],
    architecture: 'Customer -> Triage Router -> [Billing | Tech RAG | Account] -> QA/Policy Check -> Reply or Human Queue',
    steps: ['Create focused tools and knowledge bases per specialist agent.', 'Pass full ticket context cleanly during handoffs.', 'Run a fast policy/safety check before sending external messages.', 'Push unresolved or sensitive cases to a human agent dashboard with AI-written summary.'],
    code: `# Router outputs strict Literal["billing", "technical", "account", "human_escalation"]`,
    expectedOutput: 'Faster resolution, clean handoffs, policy-compliant answers, and supervisor KPI metrics.',
    commonErrors: ['Letting specialists loop endlessly re-routing tickets to each other.'],
    improvements: ['Add omnichannel adapters (Email, WhatsApp, Slack), SLA timers, and automated eval replay.']
  },
  {
    id: 'production-ai-saas-app', tier: 'Advanced', title: '27. Production-Ready AI SaaS Application',
    overview: 'End-to-end deployable AI SaaS: auth, billing quotas, streaming chat + RAG, Redis cache, rate limiting, eval CI, OWASP guards, Docker/K8s & monitoring.',
    problem: 'Turning an impressive local demo into a secure, profitable multi-user AI product requires full-stack discipline.',
    concepts: ['Full-Stack Architecture', 'Multi-Tenant Auth', 'Token Billing & Quotas', 'CI Evals', 'OWASP Security', 'K8s Scaling'],
    technologies: ['React', 'FastAPI', 'PostgreSQL + pgvector', 'Redis', 'LiteLLM', 'Langfuse', 'Docker / K8s'],
    architecture: 'CDN/React -> API Gateway/LB -> FastAPI (Auth, Rate Limit, SSE) -> Redis + LiteLLM/RAG -> Postgres + Langfuse',
    steps: ['Implement JWT auth, workspace multi-tenancy, and Stripe/plan token quotas.', 'Stream responses via SSE; process uploads asynchronously in Redis workers.', 'Add LiteLLM fallback routing, PII scrubbing, output sanitization, and rate limits.', 'Wire CI evals (DeepEval/RAGAS), Dockerfiles, health checks, dashboards, and cost alerts!'],
    code: `# Quota check middleware before calling any paid LLM endpoint:
# if monthly_tokens_used >= plan.limit: raise HTTPException(429, "Quota exceeded")`,
    expectedOutput: 'Live, monitored, cost-controlled, secure multi-tenant AI SaaS ready for real paying customers.',
    commonErrors: ['Shipping without per-user quotas (one viral user or bot drains your API key overnight!).', 'Skipping automated prompt/RAG regression tests before deploy.'],
    improvements: ['Add semantic caching, EU/US data residency routing, SOC2 audit logs, and usage-based billing alerts.']
  }
];
