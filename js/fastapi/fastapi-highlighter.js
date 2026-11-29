/**
 * MLForge FastAPI Lightweight Syntax Highlighter & Code Block Renderer
 * Supports Python, Bash, JSON, YAML, SQL, and Dockerfile with copy buttons.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};

MLForge.fastapi.highlight = (function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightPython(code) {
    const tokens = [];
    const save = (cls, text) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `\u0000TOK${idx}\u0000`;
    };

    let out = escapeHtml(code);

    // 1. Triple-quoted strings & single/double strings
    out = out.replace(/("""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\n])*"|f?'(?:\\.|[^'\n])*')/g, m => save('tok-str', m));

    // 2. Comments
    out = out.replace(/(#[^\n]*)/g, m => save('tok-cmt', m));

    // 3. Decorators
    out = out.replace(/^([ \t]*)(@[A-Za-z_][A-Za-z0-9_.]*)/gm, (_, sp, dec) => `${sp}${save('tok-dec', dec)}`);

    // 4. Keywords
    out = out.replace(/\b(async|await|def|class|return|import|from|as|if|elif|else|for|while|in|is|not|and|or|try|except|finally|raise|with|yield|pass|break|continue|lambda|True|False|None|nonlocal|global|assert)\b/g, m => save('tok-kw', m));

    // 5. Common FastAPI / Pydantic / SQLAlchemy classes & types
    out = out.replace(/\b(FastAPI|APIRouter|Depends|Security|Query|Path|Body|Header|Cookie|Form|File|UploadFile|HTTPException|status|BackgroundTasks|WebSocket|WebSocketDisconnect|BaseModel|Field|ConfigDict|BaseSettings|EmailStr|Annotated|Optional|Union|Literal|Enum|DeclarativeBase|Mapped|mapped_column|relationship|Session|AsyncSession|JSONResponse|PlainTextResponse|HTMLResponse|RedirectResponse|FileResponse|StreamingResponse|CORSMiddleware|OAuth2PasswordBearer|OAuth2PasswordRequestForm|TestClient|AsyncClient)\b/g, m => save('tok-cls', m));

    // 6. Numbers
    out = out.replace(/\b(\d+(?:\.\d+)?)\b/g, m => save('tok-num', m));

    // 7. Restore tokens
    out = out.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function highlightJson(code) {
    let out = escapeHtml(code);
    out = out.replace(/("(?:\\.|[^"])*")(\s*:)/g, '<span class="tok-key">$1</span>$2');
    out = out.replace(/(:\s*)("(?:\\.|[^"])*")/g, '$1<span class="tok-str">$2</span>');
    out = out.replace(/\b(true|false|null)\b/g, '<span class="tok-kw">$1</span>');
    out = out.replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    return out;
  }

  function highlightBash(code) {
    const tokens = [];
    const save = (cls, text) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `\u0000TOK${idx}\u0000`;
    };
    let out = escapeHtml(code);
    out = out.replace(/(#[^\n]*)/g, m => save('tok-cmt', m));
    out = out.replace(/("(?:\\.|[^"])*"|'(?:\\.|[^'])*')/g, m => save('tok-str', m));
    out = out.replace(/\b(pip|uv|uvicorn|gunicorn|pytest|alembic|docker|docker-compose|curl|python|mkdir|cd|export|git|celery|nginx|systemctl)\b/g, m => save('tok-kw', m));
    out = out.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function highlightCode(code, lang = 'python') {
    const l = (lang || 'python').toLowerCase();
    if (l === 'python' || l === 'py') return highlightPython(code);
    if (l === 'json') return highlightJson(code);
    if (l === 'bash' || l === 'sh' || l === 'shell' || l === 'terminal') return highlightBash(code);
    return escapeHtml(code);
  }

  // Registry so copy buttons never fail on quotes/backticks/template literals
  const codeStore = new Map();
  let codeCounter = 0;

  function renderBlock(code, lang = 'python', label = '') {
    const cleanCode = (code || '').trim();
    const id = `fa-code-${++codeCounter}`;
    codeStore.set(id, cleanCode);
    const displayLabel = label || lang.toUpperCase();

    return `
      <div class="fastapi-code-block">
        <div class="fastapi-code-header">
          <span class="fastapi-code-lang">${escapeHtml(displayLabel)}</span>
          <button type="button" class="fastapi-copy-btn" onclick="MLForge.fastapi.highlight.copyById('${id}', this)">Copy</button>
        </div>
        <pre class="fastapi-code-pre"><code>${highlightCode(cleanCode, lang)}</code></pre>
      </div>
    `;
  }

  function copyById(id, btn) {
    const text = codeStore.get(id) || '';
    if (window.MLForge && MLForge.ui && MLForge.ui.copyToClipboard) {
      MLForge.ui.copyToClipboard(text, 'Code copied to clipboard!');
    }
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = orig; }, 1500);
    }
  }

  return {
    escapeHtml,
    highlightCode,
    renderBlock,
    copyById
  };
})();
