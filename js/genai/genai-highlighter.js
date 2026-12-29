/**
 * MLForge AI & Generative AI Syntax Highlighter & Copy Helper
 * Supports Python (modern GenAI SDKs), JSON, Bash, YAML, SQL, and JS/React.
 */

window.MLForge = window.MLForge || {};
window.MLForge.genai = window.MLForge.genai || {};

MLForge.genai.highlight = (function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeCode(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightPython(code) {
    const tokens = [];
    const save = (cls, text) => {
      const i = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `\u0000GATOK${i}\u0000`;
    };
    let out = escapeCode(code);
    out = out.replace(/("""[\s\S]*?"""|'''[\s\S]*?'''|[rfbRFB]?"(?:\\.|[^"\n])*"|[rfbRFB]?'(?:\\.|[^'\n])*')/g, m => save('tok-str', m));
    out = out.replace(/(#[^\n]*)/g, m => save('tok-cmt', m));
    out = out.replace(/^([ \t]*)(@[A-Za-z_][A-Za-z0-9_.]*)/gm, (_, sp, dec) => `${sp}${save('tok-dec', dec)}`);
    out = out.replace(/\b(async|await|def|class|return|import|from|as|if|elif|else|for|while|in|is|not|and|or|try|except|finally|raise|with|yield|pass|break|continue|lambda|True|False|None|assert|nonlocal|global)\b/g, m => save('tok-kw', m));
    out = out.replace(/\b(OpenAI|AsyncOpenAI|Anthropic|genai|ChatOpenAI|ChatGoogleGenerativeAI|ChatAnthropic|ChatPromptTemplate|StrOutputParser|RecursiveCharacterTextSplitter|Chroma|FAISS|QdrantClient|Pinecone|StateGraph|MessagesState|START|END|MemorySaver|BaseModel|Field|FastAPI|StreamingResponse|HTTPException|Depends|Redis|AutoTokenizer|AutoModelForCausalLM|AutoModel|LoraConfig|SFTTrainer|TrainingArguments|BitsAndBytesConfig|FastMCP|ClientSession|Agent|Crew|Task|RAGAS|np|pd|torch|nn|F|re|json|os|asyncio|httpx|math|heapq|deque|typing|List|Dict|Optional|Any|Literal|TypedDict|Annotated)\b/g, m => save('tok-cls', m));
    out = out.replace(/\b(\d+(?:\.\d+)?(?:e[+-]?\d+)?)\b/gi, m => save('tok-num', m));
    out = out.replace(/\u0000GATOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function highlightJson(code) {
    let out = escapeCode(code);
    out = out.replace(/("(?:\\.|[^"])*")(\s*:)/g, '<span class="tok-key">$1</span>$2');
    out = out.replace(/(:\s*)("(?:\\.|[^"])*")/g, '$1<span class="tok-str">$2</span>');
    out = out.replace(/\b(true|false|null)\b/g, '<span class="tok-kw">$1</span>');
    out = out.replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    return out;
  }

  function highlightBash(code) {
    const tokens = [];
    const save = (cls, text) => {
      const i = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `\u0000GATOK${i}\u0000`;
    };
    let out = escapeCode(code);
    out = out.replace(/(#[^\n]*)/g, m => save('tok-cmt', m));
    out = out.replace(/("(?:\\.|[^"])*"|'(?:\\.|[^'])*')/g, m => save('tok-str', m));
    out = out.replace(/\b(pip|uv|python|python3|ollama|vllm|docker|kubectl|helm|uvicorn|export|curl|mkdir|cd|git|pytest|npx|npm|FROM|WORKDIR|COPY|RUN|EXPOSE|CMD|ENV|apiVersion|kind|metadata|spec|name|image|ports)\b/g, m => save('tok-kw', m));
    out = out.replace(/\u0000GATOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function highlightSql(code) {
    let out = escapeCode(code);
    out = out.replace(/(--[^\n]*)/g, '<span class="tok-cmt">$1</span>');
    out = out.replace(/\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|CREATE|EXTENSION|TABLE|INDEX|USING|ON|ORDER|BY|LIMIT|AS|VECTOR|TEXT|SERIAL|PRIMARY|KEY|JSONB|HNSW|IVFFLAT)\b/gi, '<span class="tok-kw">$1</span>');
    return out;
  }

  function highlightCode(code, lang = 'python') {
    const l = (lang || 'python').toLowerCase();
    if (l === 'python' || l === 'py') return highlightPython(code);
    if (l === 'json') return highlightJson(code);
    if (l === 'sql') return highlightSql(code);
    if (['bash', 'sh', 'shell', 'yaml', 'yml', 'dockerfile', 'env'].includes(l)) return highlightBash(code);
    return escapeCode(code);
  }

  const store = new Map();
  let counter = 0;

  function renderBlock(code, lang = 'python', label = '') {
    const clean = String(code || '').trim();
    if (!clean) return '';
    const id = `genai-code-${++counter}`;
    store.set(id, clean);
    const displayLabel = label || `${lang.toUpperCase()} • EXAMPLE`;
    return `
      <div class="genai-code-block no-math">
        <div class="genai-code-header">
          <span class="genai-code-lang">${escapeHtml(displayLabel)}</span>
          <button type="button" class="genai-copy-btn" aria-label="Copy code snippet" onclick="MLForge.genai.highlight.copyById('${id}', this)">Copy Code</button>
        </div>
        <pre class="genai-code-pre no-math"><code>${highlightCode(clean, lang)}</code></pre>
      </div>
    `;
  }

  function copyById(id, btn) {
    const text = store.get(id) || '';
    if (window.MLForge && MLForge.ui && MLForge.ui.copyToClipboard) {
      MLForge.ui.copyToClipboard(text, 'Code copied to clipboard!');
    }
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = orig; }, 1500);
    }
  }

  return { escapeHtml, highlightCode, renderBlock, copyById };
})();
