/**
 * MLForge AI & Generative AI Curriculum — Part 4 (Modules 13–16)
 * Module 13: LangGraph and Stateful AI Workflows
 * Module 14: AI Agents (+ Frameworks)
 * Module 15: Model Context Protocol (MCP)
 * Module 16: Fine-Tuning and LLM Customization
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};
window.MLForge.genai.data = window.MLForge.genai.data || {};

MLForge.genai.data.curriculumPart4 = [
  // ======================== MODULE 13 ========================
  {
    id: 'genai-m13-langgraph-workflows',
    moduleNumber: 13,
    lessonNumber: 1,
    level: 'Advanced',
    readTime: '17 min',
    title: 'LangGraph: Stateful Cyclic Workflows, Checkpointing & Human-in-the-Loop',
    summary: 'Design reliable agentic apps as graphs with Nodes, Edges, State, Cycles, Persistent Checkpoints, Interrupts, Streaming, Tool Integration, and Stateful RAG.',
    topicsCovered: [
      'What is LangGraph?', 'LangChain vs LangGraph', 'Graph-Based AI Workflows',
      'Nodes and Edges', 'State Management', 'Conditional Edges', 'Workflow Execution',
      'Cycles and Loops', 'Checkpointing', 'Persistent State', 'Human-in-the-Loop',
      'Interrupts', 'Multi-Agent Workflows', 'Tool Integration', 'Error Handling',
      'Streaming', 'Memory Management', 'Building Stateful AI Applications',
      'LangGraph with RAG', 'LangGraph with LLM APIs'
    ],
    prerequisites: [
      { label: 'Module 12: LangChain', href: '#genai/module/12' },
      { label: 'LangChain vs LangGraph', href: '#genai/comparison/langchain-vs-langgraph' }
    ],
    checklist: [
      'Explain why cyclic graphs beat linear chains for agents & CRAG',
      'Define a TypedDict State with reducers (like add_messages)',
      'Explain how Checkpointing enables pause/resume & Human-in-the-Loop'
    ],
    whatIsIt: `
      <p><strong>LangGraph</strong> is a low-level orchestration framework for building <em>stateful, looping, controllable</em> AI workflows using graphs.</p>
      <ul>
        <li><strong>State:</strong> A shared dictionary/schema passed to every node (e.g., messages, retrieved docs, retry count, approval status).</li>
        <li><strong>Nodes:</strong> Plain Python functions (or LLM/tool steps) that read State and return partial updates.</li>
        <li><strong>Edges &amp; Conditional Edges:</strong> Arrows deciding what runs next—including <strong>cycles/loops</strong> (e.g., keep retrying until tests pass or <code>retries &gt;= 3</code>!).</li>
        <li><strong>Checkpointing &amp; Persistence:</strong> Saves State after every step (in memory, SQLite, or PostgreSQL) so conversations survive restarts and support time-travel debugging.</li>
        <li><strong>Human-in-the-Loop (Interrupts):</strong> Pause the graph before sending an email or refund, ask a human to approve/edit State, then resume right where it stopped!</li>
      </ul>
    `,
    whyNeedIt: `
      <p>Linear LCEL chains (<code>A | B | C</code>) cannot easily loop, backtrack, wait hours for human approval, or resume after a server crash. LangGraph handles all four cleanly.</p>
    `,
    howItWorks: `<ol><li>Define <code>State</code> with <code>TypedDict</code>.</li><li>Add nodes (<code>agent</code>, <code>tools</code>, <code>grade_docs</code>).</li><li>Wire normal and conditional edges from <code>START</code> to <code>END</code>.</li><li>Compile with a <code>checkpointer</code> and pass a <code>thread_id</code> per user session.</li></ol>`,
    realWorldExample: `<p>In a <strong>Corrective RAG</strong> graph: <code>retrieve → grade_relevance → (if poor) rewrite_query → web_search → generate</code>. Every step is explicit, inspectable, and capped by a max-loop guard!</p>`,
    diagramId: 'langgraph-stateful',
    codeLang: 'python',
    codeExample: `# Modern LangGraph pattern (install: langgraph)
from typing import TypedDict, Literal
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver

class ReviewState(TypedDict):
    draft: str
    score: int
    retries: int

def write_draft(state: ReviewState):
    return {"draft": f"Improved draft v{state['retries'] + 1}", "retries": state["retries"] + 1}

def score_draft(state: ReviewState):
    return {"score": 9 if state["retries"] >= 2 else 5}

def route(state: ReviewState) -> Literal["rewrite", "done"]:
    return "done" if (state["score"] >= 8 or state["retries"] >= 3) else "rewrite"

builder = StateGraph(ReviewState)
builder.add_node("write", write_draft)
builder.add_node("score", score_draft)
builder.add_edge(START, "write")
builder.add_edge("write", "score")
builder.add_conditional_edges("score", route, {"rewrite": "write", "done": END})

graph = builder.compile(checkpointer=MemorySaver())
result = graph.invoke(
    {"draft": "", "score": 0, "retries": 0},
    config={"configurable": {"thread_id": "demo-thread-1"}}
)
print("Final state:", result)`,
    codeExplanation: [
      { code: 'builder.add_conditional_edges("score", route, ...)', desc: 'Creates a controlled loop back to "write" until quality reaches 8+ or 3 retries hit.' },
      { code: 'checkpointer=MemorySaver()', desc: 'Saves every step snapshot under thread_id (swap to PostgresSaver in production).' }
    ],
    whenToUse: ['Corrective/Agentic RAG, multi-step approval workflows, persistent multi-agent systems'],
    advantages: ['Full control over loops, error handling & retries', 'Built-in persistence, streaming, and human approval interrupts'],
    limitations: ['Overkill for a simple 1-call prompt', 'Needs explicit max-step guards to prevent runaway token loops'],
    commonMistakes: [{ mistake: 'Writing a conditional cycle with no exit counter.', fix: 'Always track <code>retries</code> or <code>recursion_limit</code> so a confused model never loops forever!' }],
    interviewQuestions: [{ q: 'How does LangGraph differ from LangChain?', a: 'LangChain focuses on composable building blocks and linear chains (prompts, loaders, retrievers, LCEL). LangGraph builds stateful, cyclic graphs with checkpointing, conditional branching, and human-in-the-loop control.' }],
    practiceQuestions: [{ q: 'In the code above, what prevents infinite looping if score stays 5?', a: 'The route check state["retries"] >= 3.' }]
  },

  // ======================== MODULE 14 ========================
  {
    id: 'genai-m14-agents-core',
    moduleNumber: 14,
    lessonNumber: 1,
    level: 'Advanced',
    readTime: '17 min',
    title: 'AI Agents: Architecture, ReAct Loop, Memory, Multi-Agent & Safety',
    summary: 'Learn how LLM-powered agents plan, reason, call tools, remember context, reflect, coordinate in multi-agent teams, and stay safe under human control.',
    topicsCovered: [
      'What are AI Agents?', 'Traditional AI vs AI Agents', 'LLM-Powered Agents', 'Agent Architecture',
      'Agent Components', 'Planning', 'Reasoning', 'Memory', 'Tools', 'Actions', 'Observation',
      'Agent Execution Loop', 'ReAct Architecture', 'Tool Calling', 'Function Calling',
      'Short-Term Memory', 'Long-Term Memory', 'Working Memory', 'Agent Planning',
      'Task Decomposition', 'Reflection', 'Self-Correction', 'Multi-Agent Systems',
      'Agent Communication', 'Agent Coordination', 'Human Approval', 'Agent Safety',
      'Agent Evaluation', 'Agent Failure Handling', 'Autonomous vs Controlled Agents'
    ],
    prerequisites: [
      { label: 'AI Chatbots vs AI Agents', href: '#genai/comparison/chatbots-vs-agents' },
      { label: 'Single vs Multi-Agent', href: '#genai/comparison/single-vs-multi-agent' }
    ],
    checklist: [
      'List the 4 core components of an LLM agent (Brain, Planning, Memory, Tools)',
      'Trace ReAct: Reason → Action → Observation → Reflect',
      'Distinguish Short-Term, Working, and Long-Term agent memory'
    ],
    whatIsIt: `
      <p>An <strong>AI Agent</strong> is a system where an LLM does more than answer one question—it <strong>plans steps, uses tools (search, APIs, SQL, code), observes results, remembers progress, and loops until a goal is finished</strong>.</p>
      <ul>
        <li><strong>Planning &amp; Task Decomposition:</strong> Breaking <em>"Research competitors and write a report"</em> into smaller sub-tasks.</li>
        <li><strong>Memory Types:</strong>
          <ul>
            <li><em>Working Memory:</em> Current step variables and scratchpad.</li>
            <li><em>Short-Term Memory:</em> Ongoing chat/thread messages.</li>
            <li><em>Long-Term Memory:</em> Persistent facts/user preferences saved in a DB or vector store across sessions.</li>
          </ul>
        </li>
        <li><strong>Reflection &amp; Self-Correction:</strong> Checking its own draft or test error and fixing mistakes on the next loop.</li>
        <li><strong>Autonomous vs Controlled Agents:</strong> Fully autonomous loops risk expensive mistakes; <strong>controlled workflows</strong> add step caps, permission scopes, and <strong>human approval</strong> before irreversible actions (payments, deletes, emails).</li>
      </ul>
    `,
    whyNeedIt: `<p>Many real tasks aren't one-shot Q&amp;A—they require gathering facts, running checks, retrying errors, and coordinating actions across apps.</p>`,
    howItWorks: `<ol><li>Receive Goal.</li><li><strong>Reason</strong> which step/tool comes next.</li><li><strong>Act</strong> via validated tool call.</li><li><strong>Observe</strong> tool output &amp; update memory.</li><li><strong>Reflect / Repeat</strong> until goal complete or <code>max_steps</code> reached!</li></ol>`,
    realWorldExample: `<p>A coding agent reads an issue, searches repo files, edits code, runs <code>pytest</code>, sees a failing assertion, fixes the bug, re-runs tests until green, and waits for human PR approval.</p>`,
    diagramId: 'agent-react-loop',
    visualHtml: MLForge.genai.diagrams ? MLForge.genai.diagrams.render('multi-agent-system') : '',
    codeLang: 'python',
    codeExample: `# Minimal Controlled ReAct Agent Loop (no hidden framework magic!)
def calc_tool(expr: str) -> str:
    allowed = set("0123456789+-*/(). ")
    if not set(expr).issubset(allowed):
        return "ERROR: unsafe characters"
    return str(eval(expr))

TOOLS = {"calc": calc_tool}

def run_agent(goal: str, max_steps: int = 4):
    history = [f"GOAL: {goal}"]
    for step in range(1, max_steps + 1):
        # In real code, the LLM chooses the next thought + tool call JSON
        if step == 1:
            thought, tool, arg = "Need exact sum.", "calc", "125 * 4"
            obs = TOOLS[tool](arg)
            history.append(f"Step {step} | Thought: {thought} | Action: {tool}({arg}) | Obs: {obs}")
        else:
            return {"answer": "Total cost is $500.", "steps": history}
    return {"answer": "Stopped: max_steps reached", "steps": history}

print(run_agent("Compute 4 licenses at $125 each."))`,
    codeExplanation: [
      { code: 'for step in range(1, max_steps + 1):', desc: 'Hard step budget stops runaway loops and protects API cost.' },
      { code: 'if not set(expr).issubset(allowed):', desc: 'Input validation keeps tool execution safe from arbitrary code injection.' }
    ],
    whenToUse: ['Multi-step research, support triage with live DB tools, coding assistants, dynamic workflows'],
    advantages: ['Handles open-ended tasks impossible with fixed if-else', 'Recovers from tool errors via observation + retry'],
    limitations: ['Higher latency & cost than single calls', 'Harder to evaluate (must check trajectory + final output)'],
    commonMistakes: [{ mistake: 'Giving an agent full admin database/email tools with zero approval gate.', fix: 'Use read-only tools by default and require human approval for destructive/external actions.' }],
    interviewQuestions: [{ q: 'Why do agent reliability rates drop sharply over many steps?', a: 'Compounding error! If each step is 90% accurate, 10 chained steps succeed only 0.9¹⁰ ≈ 35% of the time—so keep workflows tight, add validation, and test each tool step.' }],
    practiceQuestions: [{ q: 'When should you prefer a simple workflow over an autonomous agent?', a: 'Whenever the exact sequence of steps is already known in advance—deterministic code is faster, cheaper, and more reliable.' }]
  },
  {
    id: 'genai-m14-agent-frameworks',
    moduleNumber: 14,
    lessonNumber: 2,
    level: 'Advanced',
    readTime: '14 min',
    title: 'Agent Frameworks Compared: LangGraph, CrewAI, AutoGen, OpenAI Agents SDK & MCP',
    summary: 'Know the exact purpose, strengths, and best use cases of the top 5 agent frameworks and protocols—and when to use each.',
    topicsCovered: [
      'Framework: LangGraph', 'Framework: CrewAI', 'Framework: AutoGen',
      'Framework: OpenAI Agents SDK', 'Framework: Model Context Protocol (MCP)'
    ],
    prerequisites: [{ label: 'Module 13: LangGraph', href: '#genai/module/13' }],
    checklist: [
      'Pick the right framework for strict workflows vs role-playing teams vs lightweight handoffs',
      'Explain why MCP is a connectivity standard rather than a competitor to LangGraph/CrewAI'
    ],
    whatIsIt: `
      <p>Each agent framework solves a different engineering problem:</p>
      <div class="genai-table-wrap">
        <table class="genai-table">
          <thead><tr><th>Framework / Protocol</th><th>Core Strength</th><th>When to Use It</th></tr></thead>
          <tbody>
            <tr><td><strong>LangGraph</strong></td><td>Explicit stateful graphs, loops, checkpoints, interrupts</td><td>Production apps needing full control, retries, persistence &amp; human approval</td></tr>
            <tr><td><strong>CrewAI</strong></td><td>Role-based multi-agent "crews" (Researcher, Writer, QA)</td><td>Fast prototyping of collaborative content/research teams</td></tr>
            <tr><td><strong>AutoGen (Microsoft)</strong></td><td>Conversational &amp; async multi-agent orchestration + code exec</td><td>Multi-agent simulation, research, code-generating collaborative flows</td></tr>
            <tr><td><strong>OpenAI Agents SDK</strong></td><td>Minimalist Python API: Agents, Handoffs, Guardrails, Tracing</td><td>Clean, lightweight agent loops &amp; handoffs without heavy abstractions</td></tr>
            <tr><td><strong>MCP</strong></td><td>Open USB-C-style protocol for connecting Tools/Resources/Prompts</td><td><em>Complements all of the above!</em> Connect any agent cleanly to external tools</td></tr>
          </tbody>
        </table>
      </div>
    `,
    whyNeedIt: `<p>Choosing a heavy multi-agent framework when a simple graph or plain SDK loop fits wastes weeks of debugging abstractions.</p>`,
    howItWorks: `<p><strong>Golden Rule:</strong> Learn the <em>underlying agent loop</em> (Module 14.1) first—frameworks change fast, but State, Tools, Loops, Guardrails, and Evals never change!</p>`,
    realWorldExample: `<p>A team can build its orchestrator in <strong>LangGraph</strong> or <strong>OpenAI Agents SDK</strong> while connecting GitHub, Postgres, and Slack tools through reusable <strong>MCP servers</strong>.</p>`,
    codeExample: `# Conceptual CrewAI-style role definition vs OpenAI Agents SDK handoff
# CrewAI idea: role + goal + backstory + tools -> Task -> Crew.kickoff()
# OpenAI Agents SDK idea: Agent(name, instructions, tools, handoffs=[...]) -> Runner.run()
# LangGraph idea: StateGraph with explicit nodes, conditional edges & checkpointer`,
    codeExplanation: [
      { code: 'Framework comparison', desc: 'All five sit on top of the exact same LLM tool-calling primitive—they differ only in how they structure state, routing, and tool discovery.' }
    ],
    whenToUse: ['Picking an agent stack for a hackathon, startup MVP, or enterprise platform'],
    advantages: ['Saves boilerplate for tracing, retries, handoffs, and tool schemas'],
    limitations: ['Frameworks hide prompt formatting—always inspect actual LLM traces in Langfuse/LangSmith!'],
    commonMistakes: [{ mistake: 'Thinking MCP replaces LangGraph or CrewAI.', fix: 'MCP standardizes tool/data connections; orchestrators control reasoning loops and state.' }],
    interviewQuestions: [{ q: 'Which agent framework gives the finest control over cycles and persistent human-in-the-loop state?', a: 'LangGraph, because you explicitly define the graph state, conditional edges, checkpointer, and interrupt points.' }],
    practiceQuestions: [{ q: 'Your startup wants a tiny, readable Python support triage agent with handoffs and guardrails. Which is a great minimal pick?', a: 'OpenAI Agents SDK (or a small custom loop / Pydantic AI).' }]
  },

  // ======================== MODULE 15 ========================
  {
    id: 'genai-m15-mcp',
    moduleNumber: 15,
    lessonNumber: 1,
    level: 'Advanced',
    readTime: '16 min',
    title: 'Model Context Protocol (MCP): Architecture, JSON-RPC & Custom Servers',
    summary: 'Understand MCP Hosts, Clients, Servers, Tools/Resources/Prompts, JSON-RPC 2.0, stdio & Streamable HTTP transports, security, and building custom FastMCP servers.',
    topicsCovered: [
      'What is MCP?', 'Why MCP Was Created', 'MCP Architecture', 'MCP Host', 'MCP Client',
      'MCP Server', 'MCP Protocol', 'Tools', 'Resources', 'Prompts', 'Transport Mechanisms',
      'JSON-RPC Basics', 'MCP Server Development', 'MCP Client Development',
      'Connecting MCP Servers to AI Applications', 'Authentication and Security',
      'MCP Tool Execution', 'Error Handling', 'Building Custom MCP Servers',
      'Real-World MCP Applications'
    ],
    prerequisites: [{ label: 'MCP vs Function Calling', href: '#genai/comparison/mcp-vs-function-calling' }],
    checklist: [
      'Explain the M×N integration problem MCP solves',
      'Contrast MCP Tools, Resources, and Prompts',
      'Compare stdio (local) vs Streamable HTTP (remote) transports'
    ],
    whatIsIt: `
      <p>The <strong>Model Context Protocol (MCP)</strong> is an open standard (like <strong>USB-C for AI</strong>) that lets AI apps connect to databases, files, GitHub, Slack, and internal APIs through one universal protocol—instead of custom glue code for every app × tool pair!</p>
      <ul>
        <li><strong>MCP Host:</strong> The AI app the user interacts with (IDE, desktop assistant, custom chat app).</li>
        <li><strong>MCP Client:</strong> Connector inside the Host maintaining a 1:1 session with an MCP Server.</li>
        <li><strong>MCP Server:</strong> Lightweight service exposing 3 primitives:
          <ul>
            <li><strong>Tools:</strong> Model-controlled actions (e.g., <code>create_issue</code>, <code>query_db</code>).</li>
            <li><strong>Resources:</strong> Read-only app/data context (e.g., <code>docs://onboarding.md</code>).</li>
            <li><strong>Prompts:</strong> Reusable workflow templates users can trigger.</li>
          </ul>
        </li>
        <li><strong>Protocol &amp; Transports:</strong> Speaks <strong>JSON-RPC 2.0</strong> over <strong>stdio</strong> (local subprocess) or <strong>Streamable HTTP</strong> (remote networked servers with OAuth/auth tokens).</li>
      </ul>
    `,
    whyNeedIt: `<p>Without MCP, connecting 5 AI apps to 10 tools requires <code>5 × 10 = 50</code> custom integrations. With MCP, you build 10 standard servers once and reuse them everywhere!</p>`,
    howItWorks: `<ol><li>Host spawns/connects Client to Server.</li><li>Client sends <code>initialize</code> + <code>tools/list</code> via JSON-RPC 2.0.</li><li>LLM sees available tool schemas and requests a tool call.</li><li>Client invokes <code>tools/call</code> (after permission check!) and returns the result cleanly—even structured errors!</li></ol>`,
    realWorldExample: `<p>Build one custom <strong>Student Grades MCP Server</strong> backed by PostgreSQL. Connect it to your desktop AI assistant, VS Code, or your company React chat app without changing a single line of server code.</p>`,
    diagramId: 'mcp-architecture',
    codeLang: 'python',
    codeExample: `# Custom MCP Server using official FastMCP Python SDK (pip install mcp)
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("mlforge-notes")

NOTES = {
    "rag": "RAG fetches relevant document chunks before generating an answer.",
    "mcp": "MCP is a standard USB-C-like protocol for AI tools and data."
}

@mcp.tool()
def lookup_note(topic: str) -> str:
    """Look up a short study note by topic keyword."""
    key = topic.strip().lower()
    if key not in NOTES:
        return f"No note found for '{topic}'. Try: {', '.join(NOTES)}"
    return NOTES[key]

@mcp.resource("notes://index")
def list_topics() -> str:
    """Return available study note topics."""
    return ", ".join(NOTES.keys())

@mcp.prompt()
def quiz_prompt(topic: str) -> str:
    return f"Ask me 3 simple interview questions about {topic}."

if __name__ == "__main__":
    mcp.run()  # Default: stdio transport (or transport="streamable-http")`,
    codeExplanation: [
      { code: '@mcp.tool()', desc: 'Automatically generates JSON schema from Python type hints and docstring.' },
      { code: '@mcp.resource("notes://index")', desc: 'Exposes read-only context identified by a URI.' },
      { code: 'mcp.run()', desc: 'Starts the JSON-RPC 2.0 MCP server ready for any compliant MCP client.' }
    ],
    whenToUse: ['Sharing internal tools across multiple AI apps/IDEs, building reusable enterprise connectors'],
    advantages: ['Build once, connect to any MCP-compatible host', 'Clear separation of tools, resources & prompts'],
    limitations: ['Extra process/network hop', 'Must carefully authenticate remote HTTP servers and prevent tool-poisoning prompt injections!'],
    commonMistakes: [{ mistake: 'Trusting tool descriptions from untrusted third-party MCP servers.', fix: 'Verify server origin, enforce OAuth/least-privilege tokens, and ask user approval on sensitive tool calls.' }],
    interviewQuestions: [{ q: 'Difference between MCP Tools and MCP Resources?', a: 'Tools are executable actions/functions that can compute or change state (typically chosen by the LLM). Resources are read-only data URIs (like files or DB snapshots) injected as context.' }],
    practiceQuestions: [{ q: 'Which MCP transport is best for a local CLI tool vs a shared cloud server?', a: 'stdio for local subprocess tools; Streamable HTTP with OAuth/HTTPS for shared remote servers.' }]
  },

  // ======================== MODULE 16 ========================
  {
    id: 'genai-m16-finetuning-peft',
    moduleNumber: 16,
    lessonNumber: 1,
    level: 'Advanced',
    readTime: '18 min',
    title: 'Fine-Tuning LLMs: SFT, Datasets, LoRA, QLoRA, PEFT & TRL',
    summary: 'Learn when to fine-tune vs RAG vs prompt, prepare JSONL instruction datasets, and run parameter-efficient LoRA/QLoRA fine-tuning with Transformers, PEFT & TRL.',
    topicsCovered: [
      'What is Fine-Tuning?', 'Why Fine-Tuning is Needed', 'Prompt Engineering vs RAG vs Fine-Tuning',
      'Pretraining vs Fine-Tuning', 'Supervised Fine-Tuning (SFT)', 'Instruction Tuning',
      'Dataset Preparation', 'Data Formatting', 'Training and Validation Data', 'Tokenization',
      'Training Arguments', 'Loss Functions', 'Training Evaluation', 'Transfer Learning',
      'Parameter-Efficient Fine-Tuning (PEFT)', 'LoRA', 'QLoRA', 'Quantization',
      'Full Fine-Tuning', 'Hugging Face Transformers', 'Hugging Face PEFT', 'TRL',
      'Fine-Tuning Open-Source LLMs', 'Model Merging', 'Model Evaluation',
      'Saving and Deploying Fine-Tuned Models'
    ],
    prerequisites: [
      { label: 'LoRA vs QLoRA vs Full FT', href: '#genai/comparison/lora-vs-qlora-vs-full' },
      { label: 'Strategy Decision Wizard', href: '#genai/labs/strategy-wizard' }
    ],
    checklist: [
      'Decide cleanly between Prompting, RAG, and Fine-Tuning',
      'Format clean chat JSONL instruction data with train/val splits',
      'Explain how LoRA (B·A) and QLoRA (4-bit NF4) slash GPU VRAM'
    ],
    whatIsIt: `
      <p><strong>Fine-Tuning</strong> continues training a pretrained LLM on your smaller curated examples (transfer learning) so it learns a specialized <em>behavior, tone, domain style, or strict output format</em>—or teaches a tiny cheap model to mimic a giant model!</p>
      <ul>
        <li><strong>SFT (Supervised Fine-Tuning) / Instruction Tuning:</strong> Trains on <code>(instruction/messages → ideal answer)</code> pairs using Cross-Entropy loss (often masked so loss is computed only on assistant tokens!).</li>
        <li><strong>Full Fine-Tuning:</strong> Updates 100% of model weights—needs massive GPUs and risks forgetting general skills.</li>
        <li><strong>PEFT &amp; LoRA:</strong> Freezes the giant base matrix \\(W\\) and trains two tiny rank-\\(r\\) matrices \\(A, B\\) so \\(\\Delta W = B A\\) (often &lt;1% trainable parameters!).</li>
        <li><strong>QLoRA:</strong> Loads the frozen base weights in <strong>4-bit NF4</strong> quantization while training BF16 LoRA adapters—lets you fine-tune 7B–8B models on a single 12–16 GB GPU (like free Colab T4!).</li>
        <li><strong>Model Merging:</strong> Blending two fine-tuned checkpoints or merging LoRA adapters back into base weights for fast deployment.</li>
      </ul>
    `,
    whyNeedIt: `<p>Fine-tuning shines when prompts become huge/expensive, style must be rock-solid, or you want a tiny fast self-hosted model for one focused job.</p>`,
    howItWorks: `<ol><li>Collect 500–5,000 high-quality clean examples (<em>quality beats quantity!</em>).</li><li>Split into train (90%) + validation (10%) to catch overfitting.</li><li>Format with the model's exact chat template and tokenize.</li><li>Configure <code>BitsAndBytesConfig</code> (4-bit) + <code>LoraConfig</code> + <code>SFTTrainer</code> (TRL).</li><li>Evaluate loss + real task benchmark vs base prompted model → merge &amp; deploy!</li></ol>`,
    realWorldExample: `<p>A medical startup distills 2,000 doctor-reviewed clinical notes into a QLoRA-tuned 3B/8B model. It runs privately on-prem at 10× lower cost and follows exact JSON formatting every time.</p>`,
    diagramId: 'finetuning-lora',
    codeLang: 'python',
    codeExample: `# Hands-on QLoRA config with Transformers + PEFT + TRL (small model, e.g. Qwen2.5-0.5B / 1.5B)
# pip install transformers peft trl bitsandbytes datasets accelerate
from peft import LoraConfig
from trl import SFTConfig

# 1. Sample SFT chat JSONL row format:
sample_row = {
    "messages": [
        {"role": "system", "content": "Reply with valid triage JSON only."},
        {"role": "user", "content": "My login returns 500 error."},
        {"role": "assistant", "content": '{"team": "auth", "priority": "high"}'}
    ]
}

# 2. LoRA adapter config (updates tiny low-rank matrices on attention + MLP layers)
lora_config = LoraConfig(
    r=16,                   # rank (8, 16, or 32 are great defaults)
    lora_alpha=32,          # scaling factor (often 2 * r)
    lora_dropout=0.05,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    task_type="CAUSAL_LM"
)

# 3. Training arguments (small GPU friendly)
sft_args = SFTConfig(
    output_dir="./out-lora",
    num_train_epochs=2,
    per_device_train_batch_size=2,
    gradient_accumulation_steps=8,  # effective batch = 16
    learning_rate=2e-4,
    fp16=True,
    eval_strategy="steps",
    eval_steps=50,
    save_strategy="epoch"
)
print("Sample ready | LoRA rank:", lora_config.r, "| LR:", sft_args.learning_rate)`,
    codeExplanation: [
      { code: 'r=16, lora_alpha=32', desc: 'Rank controls adapter capacity; tiny r saves memory while keeping strong adaptation.' },
      { code: 'gradient_accumulation_steps=8', desc: 'Simulates a larger batch size on limited GPU VRAM without crashing OOM.' },
      { code: 'eval_strategy="steps"', desc: 'Monitors validation loss so you spot overfitting early.' }
    ],
    whenToUse: ['Consistent specialized tone/format, high-volume cost reduction via small tuned models, domain jargon mastery'],
    advantages: ['LoRA adapters are tiny (10–200 MB) and swappable on one base model', 'QLoRA runs on affordable single GPUs'],
    limitations: ['Poor choice for fast-changing factual data (use RAG!)', 'Bad noisy training data ruins model quality fast'],
    commonMistakes: [{ mistake: 'Fine-tuning on uncleaned data or forgetting to test against a strong prompted baseline first.', fix: 'Always beat your zero/few-shot prompt baseline on a held-out eval set before shipping a fine-tuned model.' }],
    interviewQuestions: [{ q: 'Why does LoRA save so much memory during training?', a: 'Optimizer states (like Adam) and gradients dominate GPU memory. By freezing base weights W and only training tiny matrices A and B, LoRA stores gradients and optimizer states for <1% of parameters.' }],
    practiceQuestions: [{ q: 'What is the difference between Pretraining and SFT?', a: 'Pretraining teaches raw language/world knowledge on trillions of unlabeled tokens. SFT teaches instruction-following and task format on smaller curated input-output pairs.' }]
  }
];
