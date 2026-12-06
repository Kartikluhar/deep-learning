/**
 * MLForge FastAPI Interactive Learning Tools (10 Functional Tools)
 * 1. HTTP Status Code Explorer
 * 2. API Request & Response Visualizer
 * 3. JSON Request Body Editor & Pydantic Model Generator
 * 4. Pydantic v2 Validation Playground (Live 422 Error Simulator)
 * 5. JWT Structure Decoder & Sample Token Generator
 * 6. Authentication Flow Visualizer (Session vs JWT + RBAC Stepper)
 * 7. SQLAlchemy 2.0 Relationship Visualizer (1-1, 1-M, M-M)
 * 8. API Endpoint Builder (Code + OpenAPI Preview)
 * 9. Request Lifecycle Visualizer (Step-by-Step + Async vs Sync Simulator)
 * 10. Pagination Calculator (Offset/Limit vs Cursor/Keyset)
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};

MLForge.fastapi.tools = (function () {
  const STATUS_CODES = [
    { code: 200, name: "OK", cat: "2xx", constName: "status.HTTP_200_OK", when: "Successful GET, PUT, or PATCH returning a JSON body." },
    { code: 201, name: "Created", cat: "2xx", constName: "status.HTTP_201_CREATED", when: "POST created a new resource (Student, User, Order)." },
    { code: 202, name: "Accepted", cat: "2xx", constName: "status.HTTP_202_ACCEPTED", when: "Request accepted and queued to BackgroundTasks or Celery." },
    { code: 204, name: "No Content", cat: "2xx", constName: "status.HTTP_204_NO_CONTENT", when: "Successful DELETE with intentionally empty response body." },
    { code: 307, name: "Temporary Redirect", cat: "3xx", constName: "status.HTTP_307_TEMPORARY_REDIRECT", when: "RedirectResponse preserving HTTP method (e.g. URL shortener)." },
    { code: 400, name: "Bad Request", cat: "4xx", constName: "status.HTTP_400_BAD_REQUEST", when: "Domain business-rule failure (e.g. batch size > 500)." },
    { code: 401, name: "Unauthorized", cat: "4xx", constName: "status.HTTP_401_UNAUTHORIZED", when: "Missing, invalid, or expired Bearer JWT / login credentials." },
    { code: 403, name: "Forbidden", cat: "4xx", constName: "status.HTTP_403_FORBIDDEN", when: "User is logged in, but lacks required role/ownership (RBAC)." },
    { code: 404, name: "Not Found", cat: "4xx", constName: "status.HTTP_404_NOT_FOUND", when: "Requested resource ID does not exist (or hidden for BOLA safety)." },
    { code: 409, name: "Conflict", cat: "4xx", constName: "status.HTTP_409_CONFLICT", when: "Unique constraint collision (duplicate email/SKU) or out of stock." },
    { code: 413, name: "Content Too Large", cat: "4xx", constName: "status.HTTP_413_CONTENT_TOO_LARGE", when: "Uploaded file exceeds server MB limit." },
    { code: 415, name: "Unsupported Media Type", cat: "4xx", constName: "status.HTTP_415_UNSUPPORTED_MEDIA_TYPE", when: "Client uploaded disallowed MIME type (e.g. .exe instead of .pdf)." },
    { code: 422, name: "Unprocessable Content", cat: "4xx", constName: "status.HTTP_422_UNPROCESSABLE_CONTENT", when: "FastAPI automatic Pydantic / Path / Query validation failure." },
    { code: 429, name: "Too Many Requests", cat: "4xx", constName: "status.HTTP_429_TOO_MANY_REQUESTS", when: "Rate limiter triggered; pair with Retry-After header." },
    { code: 500, name: "Internal Server Error", cat: "5xx", constName: "status.HTTP_500_INTERNAL_SERVER_ERROR", when: "Unhandled backend crash (log internally, hide stack trace in prod)." },
    { code: 502, name: "Bad Gateway", cat: "5xx", constName: "status.HTTP_502_BAD_GATEWAY", when: "Upstream external API (Stripe, GitHub) returned invalid/error response." },
    { code: 503, name: "Service Unavailable", cat: "5xx", constName: "status.HTTP_503_SERVICE_UNAVAILABLE", when: "Readiness probe failed or Circuit Breaker is open." },
    { code: 504, name: "Gateway Timeout", cat: "5xx", constName: "status.HTTP_504_GATEWAY_TIMEOUT", when: "External HTTPX call exceeded timeout threshold." }
  ];

  function renderAll(container) {
    container.innerHTML = `
      <div style="margin-bottom: 2rem;">
        <div class="fastapi-hero-badge">Interactive FastAPI Engineering Lab</div>
        <h1 style="font-size: 2.1rem; font-weight: 800; color: var(--text-main); margin-bottom: 0.5rem;">Interactive FastAPI Tools (10)</h1>
        <p style="color: var(--text-secondary); max-width: 820px; line-height: 1.6;">
          Practice FastAPI concepts hands-on directly in your browser: simulate requests, inspect Pydantic v2 422 errors, decode JWTs, design SQLAlchemy 2.0 relationships, generate routers, and calculate pagination.
        </p>
        <div class="fastapi-filter-tabs" style="margin-top: 1.25rem;" id="fa-tool-jump-tabs">
          <button class="fastapi-filter-btn active" data-target="all">All 10 Tools</button>
          <button class="fastapi-filter-btn" data-target="tool-status">1. Status Codes</button>
          <button class="fastapi-filter-btn" data-target="tool-reqres">2. Request/Response</button>
          <button class="fastapi-filter-btn" data-target="tool-json">3. JSON -> Pydantic</button>
          <button class="fastapi-filter-btn" data-target="tool-pydantic">4. Validation Playground</button>
          <button class="fastapi-filter-btn" data-target="tool-jwt">5. JWT Decoder</button>
          <button class="fastapi-filter-btn" data-target="tool-authflow">6. Auth Flow</button>
          <button class="fastapi-filter-btn" data-target="tool-sqlalchemy">7. SQLAlchemy ER</button>
          <button class="fastapi-filter-btn" data-target="tool-builder">8. Endpoint Builder</button>
          <button class="fastapi-filter-btn" data-target="tool-lifecycle">9. Lifecycle</button>
          <button class="fastapi-filter-btn" data-target="tool-pagination">10. Pagination</button>
        </div>
      </div>

      <div id="fa-tools-wrapper">
        ${tool1StatusExplorerHtml()}
        ${tool2RequestResponseHtml()}
        ${tool3JsonEditorHtml()}
        ${tool4PydanticPlaygroundHtml()}
        ${tool5JwtDecoderHtml()}
        ${tool6AuthFlowHtml()}
        ${tool7SqlalchemyVisualizerHtml()}
        ${tool8EndpointBuilderHtml()}
        ${tool9LifecycleVisualizerHtml()}
        ${tool10PaginationCalcHtml()}
      </div>
    `;

    bindJumpTabs();
    bindTool1Status();
    bindTool2ReqRes();
    bindTool3Json();
    bindTool4Pydantic();
    bindTool5Jwt();
    bindTool6AuthFlow();
    bindTool7Sqlalchemy();
    bindTool8Builder();
    bindTool9Lifecycle();
    bindTool10Pagination();
  }

  function bindJumpTabs() {
    const tabs = document.querySelectorAll('#fa-tool-jump-tabs .fastapi-filter-btn');
    const cards = document.querySelectorAll('#fa-tools-wrapper .fastapi-tool-card');
    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        tabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-target');
        cards.forEach(c => {
          c.style.display = (target === 'all' || c.id === target) ? 'block' : 'none';
        });
      });
    });
  }

  // =========================================================================
  // TOOL 1: HTTP STATUS CODE EXPLORER
  // =========================================================================
  function tool1StatusExplorerHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-status">
        <span class="fastapi-badge">Tool 1 • HTTP Semantics</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">HTTP Status Code Explorer</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Search or filter FastAPI <code>status.HTTP_*</code> constants and learn exactly when to return each code.</p>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 1rem;">
          <input type="text" id="t1-status-search" class="form-input" placeholder="Search 422, 401, Conflict, Created..." style="max-width: 300px;">
          <select id="t1-status-cat" class="form-select" style="max-width: 170px;">
            <option value="all">All Categories</option>
            <option value="2xx">2xx Success</option>
            <option value="3xx">3xx Redirect</option>
            <option value="4xx">4xx Client Error</option>
            <option value="5xx">5xx Server Error</option>
          </select>
        </div>
        <div id="t1-status-list" class="fastapi-grid" style="grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));"></div>
      </div>
    `;
  }

  function bindTool1Status() {
    const searchEl = document.getElementById('t1-status-search');
    const catEl = document.getElementById('t1-status-cat');
    const listEl = document.getElementById('t1-status-list');

    function render() {
      const q = (searchEl.value || '').toLowerCase().trim();
      const cat = catEl.value;
      const filtered = STATUS_CODES.filter(s => {
        const matchCat = cat === 'all' || s.cat === cat;
        const matchQ = !q || `${s.code} ${s.name} ${s.constName} ${s.when}`.toLowerCase().includes(q);
        return matchCat && matchQ;
      });
      listEl.innerHTML = filtered.map(s => {
        const color = s.cat === '2xx' ? '#10b981' : (s.cat === '3xx' ? '#38bdf8' : (s.cat === '4xx' ? '#f59e0b' : '#f43f5e'));
        return `
          <div style="background: var(--bg-app); border: 1px solid var(--border-subtle); border-left: 4px solid ${color}; border-radius: var(--radius-sm); padding: 0.85rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
              <strong style="font-family: var(--font-mono); color: ${color}; font-size: 1rem;">${s.code} ${s.name}</strong>
              <span class="badge" style="font-size: 0.65rem;">${s.cat}</span>
            </div>
            <div style="font-family: var(--font-mono); font-size: 0.72rem; color: #2dd4bf; margin-bottom: 0.4rem;">${s.constName}</div>
            <div style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.45;">${s.when}</div>
          </div>
        `;
      }).join('') || `<div style="color: var(--text-muted);">No matching status codes.</div>`;
    }
    searchEl.addEventListener('input', render);
    catEl.addEventListener('change', render);
    render();
  }

  // =========================================================================
  // TOOL 2: API REQUEST & RESPONSE VISUALIZER
  // =========================================================================
  function tool2RequestResponseHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-reqres">
        <span class="fastapi-badge">Tool 2 • Live Simulator</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">API Request &amp; Response Visualizer</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Send simulated requests to a FastAPI Student endpoint and inspect the HTTP status, response headers, JSON output, and generated <code>curl</code> command.</p>
        <div class="fastapi-tool-grid">
          <div class="form-group">
            <label class="form-label">Endpoint Preset</label>
            <select id="t2-preset" class="form-select">
              <option value="get_list">GET /api/v1/students?major=AI&amp;page=1</option>
              <option value="post_create">POST /api/v1/students (Valid 201)</option>
              <option value="post_invalid">POST /api/v1/students (Invalid GPA -> 422)</option>
              <option value="get_auth_fail">GET /api/v1/admin/stats (No Token -> 401)</option>
              <option value="delete_ok">DELETE /api/v1/students/42 (204 No Content)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Bearer Token (Optional)</label>
            <input type="text" id="t2-token" class="form-input font-mono" placeholder="Leave empty or paste demo-admin-token">
          </div>
        </div>
        <button id="t2-send-btn" class="btn btn-primary" style="background: var(--color-fastapi-primary); border: none;">Send Simulated Request ▶</button>
        <div class="fastapi-output-box" id="t2-output"></div>
      </div>
    `;
  }

  function bindTool2ReqRes() {
    const presetEl = document.getElementById('t2-preset');
    const tokenEl = document.getElementById('t2-token');
    const outEl = document.getElementById('t2-output');
    const btn = document.getElementById('t2-send-btn');

    function simulate() {
      const p = presetEl.value;
      const tok = tokenEl.value.trim();
      let method = 'GET', url = '/api/v1/students?major=AI&page=1', status = '200 OK', statusColor = '#10b981', reqBody = null, resBody = {};

      if (p === 'get_list') {
        resBody = { items: [{ id: 1, full_name: "Sara Khan", major: "AI", gpa: 3.92 }], total: 1, page: 1, size: 10 };
      } else if (p === 'post_create') {
        method = 'POST'; url = '/api/v1/students'; status = '201 Created';
        reqBody = { full_name: "Liam Chen", email: "liam@uni.edu", major: "ML", gpa: 3.85 };
        resBody = { id: 2, ...reqBody };
      } else if (p === 'post_invalid') {
        method = 'POST'; url = '/api/v1/students'; status = '422 Unprocessable Content'; statusColor = '#f59e0b';
        reqBody = { full_name: "X", email: "bad-email", gpa: 5.5 };
        resBody = { detail: [
          { loc: ["body", "full_name"], msg: "String should have at least 2 characters", type: "string_too_short" },
          { loc: ["body", "email"], msg: "value is not a valid email address", type: "value_error" },
          { loc: ["body", "gpa"], msg: "Input should be less than or equal to 4", type: "less_than_equal" }
        ] };
      } else if (p === 'get_auth_fail') {
        method = 'GET'; url = '/api/v1/admin/stats';
        if (tok) {
          status = '200 OK';
          resBody = { total_users: 1420, active_models: 8 };
        } else {
          status = '401 Unauthorized'; statusColor = '#f43f5e';
          resBody = { detail: "Not authenticated" };
        }
      } else if (p === 'delete_ok') {
        method = 'DELETE'; url = '/api/v1/students/42'; status = '204 No Content'; statusColor = '#38bdf8';
        resBody = null;
      }

      const curlCmd = `curl -X ${method} "http://127.0.0.1:8000${url}"`
        + (tok ? ` \\\n  -H "Authorization: Bearer ${tok}"` : '')
        + (reqBody ? ` \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(reqBody)}'` : '');

      outEl.innerHTML = `
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.75rem;">
          <span><strong>Request:</strong> <code>${method} ${url}</code></span>
          <strong style="color: ${statusColor}; font-family: var(--font-mono);">Status: ${status}</strong>
        </div>
        ${reqBody ? `<div style="margin-bottom: 0.75rem;"><strong style="font-size: 0.8rem; color: var(--text-muted);">REQUEST JSON:</strong>${MLForge.fastapi.highlight.renderBlock(JSON.stringify(reqBody, null, 2), 'json', 'Request Payload')}</div>` : ''}
        <div style="margin-bottom: 0.75rem;"><strong style="font-size: 0.8rem; color: var(--text-muted);">RESPONSE BODY:</strong>${resBody !== null ? MLForge.fastapi.highlight.renderBlock(JSON.stringify(resBody, null, 2), 'json', `Response (${status})`) : '<div style="padding: 0.75rem; font-family: var(--font-mono); color: #38bdf8;">(Empty 204 No Content body)</div>'}</div>
        <div><strong style="font-size: 0.8rem; color: var(--text-muted);">EQUIVALENT CURL:</strong>${MLForge.fastapi.highlight.renderBlock(curlCmd, 'bash', 'cURL')}</div>
      `;
    }
    btn.addEventListener('click', simulate);
    presetEl.addEventListener('change', simulate);
    simulate();
  }

  // =========================================================================
  // TOOL 3: JSON REQUEST BODY EDITOR & PYDANTIC GENERATOR
  // =========================================================================
  function tool3JsonEditorHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-json">
        <span class="fastapi-badge">Tool 3 • Schema Generator</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">JSON Request Body Editor &amp; Pydantic v2 Generator</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Paste any JSON request payload to validate, prettify, or auto-generate a typed Pydantic v2 <code>BaseModel</code>.</p>
        <textarea id="t3-json-input" class="form-textarea font-mono" rows="6">{
  "title": "FastAPI Pro Course",
  "price": 49.99,
  "published": true,
  "tags": ["python", "backend"],
  "author": {"name": "Alex", "verified": true}
}</textarea>
        <div style="display: flex; gap: 0.65rem; flex-wrap: wrap; margin-top: 0.75rem;">
          <button id="t3-format-btn" class="btn btn-primary btn-sm" style="background: var(--color-fastapi-primary); border: none;">Format &amp; Generate Model</button>
          <button id="t3-minify-btn" class="btn btn-secondary btn-sm">Minify JSON</button>
        </div>
        <div class="fastapi-output-box" id="t3-output"></div>
      </div>
    `;
  }

  function bindTool3Json() {
    const inputEl = document.getElementById('t3-json-input');
    const outEl = document.getElementById('t3-output');

    function pyType(val, key, nestedModels) {
      if (val === null) return 'str | None = None';
      if (typeof val === 'boolean') return 'bool';
      if (typeof val === 'number') return Number.isInteger(val) ? 'int' : 'float';
      if (typeof val === 'string') return 'str';
      if (Array.isArray(val)) {
        if (!val.length) return 'list[str]';
        return `list[${pyType(val[0], key + 'Item', nestedModels)}]`;
      }
      if (typeof val === 'object') {
        const clsName = key.charAt(0).toUpperCase() + key.slice(1).replace(/[^a-zA-Z0-9]/g, '');
        buildModel(val, clsName, nestedModels);
        return clsName;
      }
      return 'Any';
    }

    function buildModel(obj, clsName, nestedModels) {
      const lines = [`class ${clsName}(BaseModel):`];
      for (const [k, v] of Object.entries(obj)) {
        lines.push(`    ${k}: ${pyType(v, k, nestedModels)}`);
      }
      nestedModels.push(lines.join('\n'));
    }

    function run(minify = false) {
      try {
        const parsed = JSON.parse(inputEl.value);
        inputEl.value = minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2);
        const models = [];
        if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
          buildModel(parsed, 'PayloadSchema', models);
        }
        const fullPy = `from pydantic import BaseModel\n\n` + models.join('\n\n\n');
        outEl.innerHTML = `
          <div style="color: #10b981; font-weight: 700; margin-bottom: 0.5rem;">✓ Valid JSON (${Object.keys(parsed).length || 0} top-level keys)</div>
          ${MLForge.fastapi.highlight.renderBlock(fullPy, 'python', 'Generated Pydantic v2 Models')}
        `;
      } catch (e) {
        outEl.innerHTML = `<div style="color: #f43f5e; font-weight: 700;">✗ JSON Syntax Error: ${MLForge.fastapi.highlight.escapeHtml(e.message)}</div>`;
      }
    }

    document.getElementById('t3-format-btn').addEventListener('click', () => run(false));
    document.getElementById('t3-minify-btn').addEventListener('click', () => run(true));
    run(false);
  }

  // =========================================================================
  // TOOL 4: PYDANTIC VALIDATION PLAYGROUND
  // =========================================================================
  function tool4PydanticPlaygroundHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-pydantic">
        <span class="fastapi-badge">Tool 4 • Interactive Validator</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">Pydantic v2 Validation Playground</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Edit fields below and test against rules: <code>username (min 3, alphanumeric)</code>, <code>email</code>, <code>age (18..120)</code>, <code>role (user|editor|admin)</code>, <code>extra="forbid"</code>.</p>
        <textarea id="t4-payload" class="form-textarea font-mono" rows="6">{
  "username": "al",
  "email": "invalid-email",
  "age": 15,
  "role": "superadmin",
  "is_verified": true
}</textarea>
        <div style="display: flex; gap: 0.65rem; flex-wrap: wrap; margin-top: 0.75rem;">
          <button id="t4-validate-btn" class="btn btn-primary btn-sm" style="background: var(--color-fastapi-primary); border: none;">Run Pydantic Validation</button>
          <button id="t4-fix-btn" class="btn btn-secondary btn-sm">Load Valid Example</button>
        </div>
        <div class="fastapi-output-box" id="t4-output"></div>
      </div>
    `;
  }

  function bindTool4Pydantic() {
    const payEl = document.getElementById('t4-payload');
    const outEl = document.getElementById('t4-output');

    function validate() {
      let data;
      try {
        data = JSON.parse(payEl.value);
      } catch (e) {
        outEl.innerHTML = `<div style="color: #f43f5e;"><strong>422 json_invalid:</strong> ${MLForge.fastapi.highlight.escapeHtml(e.message)}</div>`;
        return;
      }

      const errors = [];
      const allowedKeys = new Set(['username', 'email', 'age', 'role']);
      for (const k of Object.keys(data)) {
        if (!allowedKeys.has(k)) {
          errors.push({ type: "extra_forbidden", loc: ["body", k], msg: "Extra inputs are not permitted", input: data[k] });
        }
      }
      if (typeof data.username !== 'string' || data.username.length < 3 || !/^[a-zA-Z0-9_]+$/.test(data.username)) {
        errors.push({ type: "string_pattern_mismatch", loc: ["body", "username"], msg: "String must be >= 3 alphanumeric chars", input: data.username });
      }
      if (typeof data.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push({ type: "value_error", loc: ["body", "email"], msg: "value is not a valid email address", input: data.email });
      }
      if (typeof data.age !== 'number' || !Number.isInteger(data.age) || data.age < 18 || data.age > 120) {
        errors.push({ type: "greater_than_equal", loc: ["body", "age"], msg: "Input should be an integer between 18 and 120", input: data.age });
      }
      if (!['user', 'editor', 'admin'].includes(data.role)) {
        errors.push({ type: "enum", loc: ["body", "role"], msg: "Input should be 'user', 'editor' or 'admin'", input: data.role });
      }

      if (errors.length === 0) {
        outEl.innerHTML = `
          <div style="color: #10b981; font-weight: 700; margin-bottom: 0.5rem;">✓ HTTP 200 / 201 — Pydantic Validation Passed!</div>
          ${MLForge.fastapi.highlight.renderBlock(JSON.stringify(data, null, 2), 'json', 'Validated BaseModel Output')}
        `;
      } else {
        outEl.innerHTML = `
          <div style="color: #f43f5e; font-weight: 700; margin-bottom: 0.5rem;">✗ HTTP 422 Unprocessable Content (${errors.length} validation errors)</div>
          ${MLForge.fastapi.highlight.renderBlock(JSON.stringify({ detail: errors }, null, 2), 'json', 'FastAPI 422 Error Response')}
        `;
      }
    }

    document.getElementById('t4-validate-btn').addEventListener('click', validate);
    document.getElementById('t4-fix-btn').addEventListener('click', () => {
      payEl.value = JSON.stringify({ username: "alex_dev", email: "alex@mlforge.dev", age: 24, role: "admin" }, null, 2);
      validate();
    });
    validate();
  }

  // =========================================================================
  // TOOL 5: JWT STRUCTURE DECODER
  // =========================================================================
  function tool5JwtDecoderHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-jwt">
        <span class="fastapi-badge">Tool 5 • Security Inspector</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">JWT Structure Decoder &amp; Claims Inspector</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Inspect the three Base64URL segments of any JWT (Header, Payload, Signature) and generate fresh sample tokens with custom role &amp; expiry.</p>
        <div class="fastapi-tool-grid">
          <div class="form-group">
            <label class="form-label">Sample Claim <code>sub</code> (email)</label>
            <input type="text" id="t5-sub" class="form-input" value="alex@mlforge.dev">
          </div>
          <div class="form-group">
            <label class="form-label">Claim <code>role</code></label>
            <select id="t5-role" class="form-select">
              <option value="admin">admin</option>
              <option value="user">user</option>
            </select>
          </div>
          <div class="form-group" style="justify-content: flex-end;">
            <button id="t5-gen-btn" class="btn btn-secondary btn-sm" style="height: 38px;">Generate Sample JWT</button>
          </div>
        </div>
        <textarea id="t5-token" class="form-textarea font-mono" rows="3"></textarea>
        <div class="fastapi-output-box" id="t5-output"></div>
      </div>
    `;
  }

  function bindTool5Jwt() {
    const tokEl = document.getElementById('t5-token');
    const outEl = document.getElementById('t5-output');
    const subEl = document.getElementById('t5-sub');
    const roleEl = document.getElementById('t5-role');

    function b64UrlEncode(obj) {
      const json = JSON.stringify(obj);
      return btoa(unescape(encodeURIComponent(json))).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    }

    function b64UrlDecode(str) {
      const pad = str.replace(/-/g, '+').replace(/_/g, '/');
      return decodeURIComponent(escape(atob(pad)));
    }

    function generateSample() {
      const now = Math.floor(Date.now() / 1000);
      const header = { alg: "HS256", typ: "JWT" };
      const payload = { sub: subEl.value || "user@mlforge.dev", role: roleEl.value, type: "access", iat: now, exp: now + 900 };
      const fakeSig = "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
      tokEl.value = `${b64UrlEncode(header)}.${b64UrlEncode(payload)}.${fakeSig}`;
      decode();
    }

    function decode() {
      const parts = tokEl.value.trim().split('.');
      if (parts.length !== 3) {
        outEl.innerHTML = `<div style="color: #f43f5e;">Invalid JWT format: must contain 3 dot-separated segments (Header.Payload.Signature).</div>`;
        return;
      }
      try {
        const header = JSON.parse(b64UrlDecode(parts[0]));
        const payload = JSON.parse(b64UrlDecode(parts[1]));
        const expStatus = payload.exp
          ? (payload.exp > Math.floor(Date.now() / 1000) ? `Valid (${Math.round((payload.exp - Date.now() / 1000) / 60)} min remaining)` : 'Expired!')
          : 'No exp claim';

        outEl.innerHTML = `
          <div style="font-family: var(--font-mono); font-size: 0.78rem; word-break: break-all; margin-bottom: 1rem;">
            <span style="color: #f43f5e;">${parts[0]}</span>.<span style="color: #c084fc;">${parts[1]}</span>.<span style="color: #38bdf8;">${parts[2]}</span>
          </div>
          <div class="fastapi-tool-grid">
            <div><strong style="color: #f43f5e; font-size: 0.8rem;">HEADER (Algorithm &amp; Type)</strong>${MLForge.fastapi.highlight.renderBlock(JSON.stringify(header, null, 2), 'json', 'Header')}</div>
            <div><strong style="color: #c084fc; font-size: 0.8rem;">PAYLOAD (Claims — Readable by Anyone!)</strong>${MLForge.fastapi.highlight.renderBlock(JSON.stringify(payload, null, 2), 'json', 'Payload')}</div>
          </div>
          <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">
            <strong>Expiration Check:</strong> <span style="color: #10b981; font-weight: 700;">${expStatus}</span> &bull;
            <strong>Signature Segment:</strong> <code style="color: #38bdf8;">Verified only on server with SECRET_KEY</code>
          </div>
        `;
      } catch (e) {
        outEl.innerHTML = `<div style="color: #f43f5e;">Could not Base64URL decode token: ${MLForge.fastapi.highlight.escapeHtml(e.message)}</div>`;
      }
    }

    document.getElementById('t5-gen-btn').addEventListener('click', generateSample);
    tokEl.addEventListener('input', decode);
    generateSample();
  }

  // =========================================================================
  // TOOL 6: AUTHENTICATION FLOW VISUALIZER
  // =========================================================================
  function tool6AuthFlowHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-authflow">
        <span class="fastapi-badge">Tool 6 • Security Stepper</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">Authentication Flow Visualizer</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Step through how FastAPI handles OAuth2 + JWT Access/Refresh + RBAC vs Session-Cookie auth.</p>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem;">
          <button class="fastapi-filter-btn active" id="t6-mode-jwt">JWT + OAuth2 + RBAC</button>
          <button class="fastapi-filter-btn" id="t6-mode-session">Session Cookie + Redis</button>
        </div>
        <div id="t6-steps-view" class="fastapi-output-box"></div>
      </div>
    `;
  }

  function bindTool6AuthFlow() {
    const viewEl = document.getElementById('t6-steps-view');
    const btnJwt = document.getElementById('t6-mode-jwt');
    const btnSess = document.getElementById('t6-mode-session');
    let mode = 'jwt', step = 0;

    const FLOWS = {
      jwt: [
        { title: "1. Client Submits Credentials", detail: "POST /auth/login (OAuth2PasswordRequestForm) sends username & password over HTTPS." },
        { title: "2. Argon2 Password Check", detail: "pwdlib.PasswordHash.verify(plain, user.hashed_password) checks the saved password hash safely." },
        { title: "3. Give Out Short Access + Refresh JWTs", detail: "Server creates a 15-min Access JWT (type='access', role='admin') and a 7-day Refresh JWT (saved in Redis)." },
        { title: "4. Protected Route & Role Check", detail: "Client sends Authorization: Bearer <token>. Depends(get_current_user) reads the JWT; require_roles('admin') checks permissions." },
        { title: "5. Token Refresh / Logout", detail: "When Access expires (401), client sends Refresh token to /auth/refresh for a new token; /logout deletes Refresh ID from Redis." }
      ],
      session: [
        { title: "1. Client Submits Login Form", detail: "POST /login sends email and password over HTTPS." },
        { title: "2. Server Saves Random Session ID", detail: "Server saves {user_id, role} inside Redis under session:<random_id> with an expiration timer." },
        { title: "3. Set Safe Cookie", detail: "Response attaches Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax (JavaScript cannot read or steal it)." },
        { title: "4. Browser Sends Cookie Automatically", detail: "Every request carries the cookie; FastAPI checks Redis to find the logged-in user." },
        { title: "5. Instant Logout", detail: "POST /logout runs redis.delete('session:' + sid) — the user is logged out immediately." }
      ]
    };

    function render() {
      const steps = FLOWS[mode];
      const cur = steps[step];
      viewEl.innerHTML = `
        <div style="display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 1rem;">
          ${steps.map((s, i) => `
            <button type="button" class="btn btn-sm ${i === step ? 'btn-primary' : 'btn-secondary'} t6-step-btn" data-idx="${i}" style="${i === step ? 'background: var(--color-fastapi-primary); border: none;' : ''}">Step ${i + 1}</button>
          `).join('')}
        </div>
        <div style="padding: 1rem; background: var(--bg-card); border-left: 4px solid #10b981; border-radius: var(--radius-sm);">
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.35rem;">${cur.title}</h4>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin: 0;">${cur.detail}</p>
        </div>
      `;
      viewEl.querySelectorAll('.t6-step-btn').forEach(b => {
        b.addEventListener('click', () => { step = Number(b.getAttribute('data-idx')); render(); });
      });
    }

    btnJwt.addEventListener('click', () => { mode = 'jwt'; step = 0; btnJwt.classList.add('active'); btnSess.classList.remove('active'); render(); });
    btnSess.addEventListener('click', () => { mode = 'session'; step = 0; btnSess.classList.add('active'); btnJwt.classList.remove('active'); render(); });
    render();
  }

  // =========================================================================
  // TOOL 7: SQLALCHEMY RELATIONSHIP VISUALIZER
  // =========================================================================
  function tool7SqlalchemyVisualizerHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-sqlalchemy">
        <span class="fastapi-badge">Tool 7 • SQLAlchemy 2.0 ORM</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">SQLAlchemy 2.0 Relationship Visualizer</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Compare One-to-One, One-to-Many, and Many-to-Many foreign keys, link diagrams, and copy-ready SQLAlchemy 2.0 <code>Mapped</code> models.</p>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem;" id="t7-rel-tabs">
          <button class="fastapi-filter-btn active" data-rel="1-m">One-to-Many (Department -> Students)</button>
          <button class="fastapi-filter-btn" data-rel="1-1">One-to-One (User -> Profile)</button>
          <button class="fastapi-filter-btn" data-rel="m-m">Many-to-Many (Students <-> Courses)</button>
        </div>
        <div id="t7-output" class="fastapi-output-box"></div>
      </div>
    `;
  }

  function bindTool7Sqlalchemy() {
    const outEl = document.getElementById('t7-output');
    const RELS = {
      "1-m": {
        diagram: `[departments] (id PK, name)  1 ────────< ∞  [students] (id PK, name, department_id FK -> departments.id)`,
        code: `class Department(Base):
    __tablename__ = "departments"
    id: Mapped[int] = mapped_column(primary_key=True)
    students: Mapped[list["Student"]] = relationship(back_populates="department")

class Student(Base):
    __tablename__ = "students"
    id: Mapped[int] = mapped_column(primary_key=True)
    department_id: Mapped[int] = mapped_column(ForeignKey("departments.id"))
    department: Mapped["Department"] = relationship(back_populates="students")`
      },
      "1-1": {
        diagram: `[users] (id PK, email)  1 ──────── 1  [profiles] (id PK, bio, user_id FK UNIQUE -> users.id)`,
        code: `class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    profile: Mapped["Profile | None"] = relationship(back_populates="user", uselist=False)

class Profile(Base):
    __tablename__ = "profiles"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), unique=True)
    user: Mapped["User"] = relationship(back_populates="profile")`
      },
      "m-m": {
        diagram: `[students] (id)  1 ────< [enrollments] (student_id PK/FK, course_id PK/FK) >──── 1  [courses] (id)`,
        code: `enrollments = Table(
    "enrollments", Base.metadata,
    Column("student_id", ForeignKey("students.id"), primary_key=True),
    Column("course_id", ForeignKey("courses.id"), primary_key=True),
)

class Student(Base):
    __tablename__ = "students"
    id: Mapped[int] = mapped_column(primary_key=True)
    courses: Mapped[list["Course"]] = relationship(secondary=enrollments, back_populates="students")

class Course(Base):
    __tablename__ = "courses"
    id: Mapped[int] = mapped_column(primary_key=True)
    students: Mapped[list["Student"]] = relationship(secondary=enrollments, back_populates="courses")`
      }
    };

    function render(key) {
      const r = RELS[key];
      outEl.innerHTML = `
        <div style="padding: 0.75rem 1rem; background: var(--bg-card); border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 0.84rem; color: #38bdf8; margin-bottom: 0.75rem;">${MLForge.fastapi.highlight.escapeHtml(r.diagram)}</div>
        ${MLForge.fastapi.highlight.renderBlock(r.code, 'python', 'SQLAlchemy 2.0 Relationship Code')}
      `;
    }

    document.querySelectorAll('#t7-rel-tabs .fastapi-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#t7-rel-tabs .fastapi-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.getAttribute('data-rel'));
      });
    });
    render('1-m');
  }

  // =========================================================================
  // TOOL 8: API ENDPOINT BUILDER
  // =========================================================================
  function tool8EndpointBuilderHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-builder">
        <span class="fastapi-badge">Tool 8 • Code Generator</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">FastAPI Endpoint Builder</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Configure an endpoint's HTTP method, path, auth requirement, and status code to generate clean copyable FastAPI + Pydantic v2 code.</p>
        <div class="fastapi-tool-grid">
          <div class="form-group">
            <label class="form-label">HTTP Method</label>
            <select id="t8-method" class="form-select">
              <option value="get">GET</option>
              <option value="post" selected>POST</option>
              <option value="patch">PATCH</option>
              <option value="delete">DELETE</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Path</label>
            <input type="text" id="t8-path" class="form-input font-mono" value="/courses/{course_id}/enroll">
          </div>
          <div class="form-group">
            <label class="form-label">Tag Name</label>
            <input type="text" id="t8-tag" class="form-input" value="Enrollments">
          </div>
          <div class="form-group">
            <label class="form-label">Protect with Auth?</label>
            <select id="t8-auth" class="form-select">
              <option value="yes">Yes (CurrentUser Depends)</option>
              <option value="no">Public Endpoint</option>
            </select>
          </div>
        </div>
        <div class="fastapi-output-box" id="t8-output"></div>
      </div>
    `;
  }

  function bindTool8Builder() {
    const mEl = document.getElementById('t8-method');
    const pEl = document.getElementById('t8-path');
    const tEl = document.getElementById('t8-tag');
    const aEl = document.getElementById('t8-auth');
    const outEl = document.getElementById('t8-output');

    function build() {
      const m = mEl.value;
      const path = pEl.value.trim() || '/items';
      const tag = tEl.value.trim() || 'Items';
      const auth = aEl.value === 'yes';
      const statusMap = { get: 'status.HTTP_200_OK', post: 'status.HTTP_201_CREATED', patch: 'status.HTTP_200_OK', delete: 'status.HTTP_204_NO_CONTENT' };
      const pathParams = [...path.matchAll(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g)].map(x => `${x[1]}: int`);
      const params = [...pathParams];
      if (m === 'post' || m === 'patch') params.push('payload: RequestBodySchema');
      if (auth) params.push('current_user: Annotated[User, Depends(get_current_user)]');

      const code = `from typing import Annotated
from fastapi import APIRouter, Depends, status
from pydantic import BaseModel

router = APIRouter(tags=["${tag}"])


class RequestBodySchema(BaseModel):
    note: str


@router.${m}("${path}", status_code=${statusMap[m]})
async def handle_endpoint(${params.join(', ')}):
    ${m === 'delete' ? 'return None' : 'return {"ok": True}'}`;

      outEl.innerHTML = MLForge.fastapi.highlight.renderBlock(code, 'python', 'Generated FastAPI Router Endpoint');
    }

    [mEl, pEl, tEl, aEl].forEach(el => el.addEventListener('input', build));
    [mEl, aEl].forEach(el => el.addEventListener('change', build));
    build();
  }

  // =========================================================================
  // TOOL 9: REQUEST LIFECYCLE VISUALIZER
  // =========================================================================
  function tool9LifecycleVisualizerHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-lifecycle">
        <span class="fastapi-badge">Tool 9 • Architecture Simulator</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">Request Lifecycle &amp; Async vs Sync Simulator</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Compare how FastAPI processes 100 concurrent requests with <code>async def + await</code> vs blocking calls in <code>async def</code> vs regular <code>def</code> threadpool.</p>
        <div class="fastapi-tool-grid">
          <div class="form-group">
            <label class="form-label">Endpoint Type</label>
            <select id="t9-mode" class="form-select">
              <option value="async_ok">async def + await httpx/asyncpg (Non-blocking)</option>
              <option value="async_bad">async def + time.sleep / requests (EVENT LOOP BLOCKED!)</option>
              <option value="sync_pool">def + blocking I/O (AnyIO 40-Thread Pool)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Simulated I/O Wait per Request (ms)</label>
            <input type="number" id="t9-io" class="form-input" value="200" min="50" max="2000">
          </div>
          <div class="form-group">
            <label class="form-label">Concurrent Requests</label>
            <input type="number" id="t9-conc" class="form-input" value="100" min="10" max="500">
          </div>
        </div>
        <div class="fastapi-output-box" id="t9-output"></div>
      </div>
    `;
  }

  function bindTool9Lifecycle() {
    const modeEl = document.getElementById('t9-mode');
    const ioEl = document.getElementById('t9-io');
    const concEl = document.getElementById('t9-conc');
    const outEl = document.getElementById('t9-output');

    function calc() {
      const mode = modeEl.value;
      const io = Math.max(10, Number(ioEl.value) || 200);
      const n = Math.max(1, Number(concEl.value) || 100);
      let totalMs, verdict, color;

      if (mode === 'async_ok') {
        totalMs = io + Math.round(n * 0.25);
        verdict = "Event loop interleaves all sockets concurrently. Near-constant total latency!";
        color = '#10b981';
      } else if (mode === 'async_bad') {
        totalMs = n * io;
        verdict = "CRITICAL BOTTLENECK: Blocking I/O inside async def stalls the single event loop serially!";
        color = '#f43f5e';
      } else {
        const batches = Math.ceil(n / 40);
        totalMs = batches * io;
        verdict = `AnyIO runs blocking code across 40 worker threads (${batches} wave${batches > 1 ? 's' : ''}). Safe, though slightly higher memory than async.`;
        color = '#38bdf8';
      }

      outEl.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
          <div>
            <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 700;">ESTIMATED TOTAL WALL TIME (${n} CONCURRENT REQUESTS):</div>
            <div style="font-size: 1.7rem; font-weight: 800; font-family: var(--font-mono); color: ${color};">${(totalMs / 1000).toFixed(2)}s (${totalMs} ms)</div>
          </div>
          <div style="max-width: 480px; font-size: 0.875rem; color: var(--text-secondary);">${verdict}</div>
        </div>
      `;
    }

    [modeEl, ioEl, concEl].forEach(el => { el.addEventListener('input', calc); el.addEventListener('change', calc); });
    calc();
  }

  // =========================================================================
  // TOOL 10: PAGINATION CALCULATOR
  // =========================================================================
  function tool10PaginationCalcHtml() {
    return `
      <div class="fastapi-tool-card" id="tool-pagination">
        <span class="fastapi-badge">Tool 10 • Query Engineering</span>
        <h2 style="font-size: 1.35rem; font-weight: 700; margin: 0.4rem 0;">Pagination Calculator (Offset/Limit vs Cursor)</h2>
        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">Compute SQL <code>OFFSET</code> / <code>LIMIT</code>, <code>total_pages</code>, <code>has_next</code>, and inspect the exact FastAPI JSON pagination envelope.</p>
        <div class="fastapi-tool-grid">
          <div class="form-group">
            <label class="form-label">Total Matching Rows</label>
            <input type="number" id="t10-total" class="form-input" value="247" min="0">
          </div>
          <div class="form-group">
            <label class="form-label">Current Page (ge=1)</label>
            <input type="number" id="t10-page" class="form-input" value="3" min="1">
          </div>
          <div class="form-group">
            <label class="form-label">Page Size (1..100)</label>
            <input type="number" id="t10-size" class="form-input" value="20" min="1" max="100">
          </div>
        </div>
        <div class="fastapi-output-box" id="t10-output"></div>
      </div>
    `;
  }

  function bindTool10Pagination() {
    const totEl = document.getElementById('t10-total');
    const pageEl = document.getElementById('t10-page');
    const sizeEl = document.getElementById('t10-size');
    const outEl = document.getElementById('t10-output');

    function calc() {
      const total = Math.max(0, Number(totEl.value) || 0);
      const size = Math.min(100, Math.max(1, Number(sizeEl.value) || 10));
      const page = Math.max(1, Number(pageEl.value) || 1);
      const totalPages = Math.max(1, Math.ceil(total / size));
      const offset = (page - 1) * size;
      const hasNext = page < totalPages;
      const hasPrev = page > 1;
      const showingCount = Math.max(0, Math.min(size, total - offset));

      const sql = `SELECT * FROM students\nORDER BY id DESC\nLIMIT ${size} OFFSET ${offset};`;
      const envelope = { total, page, size, total_pages: totalPages, has_next: hasNext, has_prev: hasPrev, items_returned: showingCount };

      outEl.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0.75rem; margin-bottom: 1rem;">
          <div style="background: var(--bg-card); padding: 0.75rem; border-radius: var(--radius-sm);">
            <div style="font-size: 0.72rem; color: var(--text-muted);">SQL OFFSET</div>
            <div style="font-size: 1.3rem; font-weight: 800; color: #38bdf8; font-family: var(--font-mono);">${offset}</div>
          </div>
          <div style="background: var(--bg-card); padding: 0.75rem; border-radius: var(--radius-sm);">
            <div style="font-size: 0.72rem; color: var(--text-muted);">TOTAL PAGES</div>
            <div style="font-size: 1.3rem; font-weight: 800; color: #10b981; font-family: var(--font-mono);">${totalPages}</div>
          </div>
          <div style="background: var(--bg-card); padding: 0.75rem; border-radius: var(--radius-sm);">
            <div style="font-size: 0.72rem; color: var(--text-muted);">ITEMS ON PAGE</div>
            <div style="font-size: 1.3rem; font-weight: 800; color: #fbbf24; font-family: var(--font-mono);">${showingCount}</div>
          </div>
        </div>
        ${offset > 50000 ? `<div class="fastapi-callout-warning"><strong>Performance Warning:</strong> OFFSET ${offset} forces PostgreSQL to scan and discard ${offset} rows! Switch to Keyset/Cursor pagination (<code>WHERE id &lt; last_seen_id LIMIT ${size}</code>).</div>` : ''}
        ${MLForge.fastapi.highlight.renderBlock(sql, 'sql', 'Generated SQL Query')}
        ${MLForge.fastapi.highlight.renderBlock(JSON.stringify(envelope, null, 2), 'json', 'Paginated API Envelope')}
      `;
    }

    [totEl, pageEl, sizeEl].forEach(el => el.addEventListener('input', calc));
    calc();
  }

  return {
    renderAll
  };
})();
