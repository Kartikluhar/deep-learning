/**
 * MLForge FastAPI Architecture & Flow SVG Diagrams
 * Renders crisp, theme-friendly responsive SVG diagrams for:
 * 1. Request-Response Lifecycle
 * 2. Dependency Injection Tree
 * 3. JWT Authentication Flow
 * 4. Database Connection & Session Flow
 * 5. Middleware Onion Execution
 * 6. Background Tasks vs Celery Processing
 * 7. Microservices Architecture
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};

MLForge.fastapi.diagrams = (function () {
  const DIAGRAMS = {
    "request-lifecycle": {
      title: "FastAPI Request–Response Lifecycle (ASGI -> Pydantic -> Response)",
      render: () => `
        <svg viewBox="0 0 860 185" style="width: 100%; height: auto; min-width: 620px;">
          <defs>
            <marker id="fa-arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6 Z" fill="#14b8a6" />
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="11" text-anchor="middle">
            <rect x="10" y="55" width="95" height="62" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="57" y="82" fill="#f8fafc" font-weight="700">Client</text>
            <text x="57" y="100" fill="#94a3b8" font-size="9.5">HTTP / JSON</text>

            <line x1="105" y1="86" x2="138" y2="86" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-arr)"/>

            <rect x="142" y="55" width="112" height="62" rx="8" fill="#111827" stroke="#14b8a6" stroke-width="1.5"/>
            <text x="198" y="80" fill="#2dd4bf" font-weight="700">Uvicorn ASGI</text>
            <text x="198" y="98" fill="#94a3b8" font-size="9.5">Event Loop + MW</text>

            <line x1="254" y1="86" x2="286" y2="86" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-arr)"/>

            <rect x="290" y="55" width="120" height="62" rx="8" fill="#111827" stroke="#8b5cf6" stroke-width="1.5"/>
            <text x="350" y="80" fill="#c084fc" font-weight="700">Starlette Router</text>
            <text x="350" y="98" fill="#94a3b8" font-size="9.5">Match Path &amp; Verb</text>

            <line x1="410" y1="86" x2="442" y2="86" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-arr)"/>

            <rect x="446" y="55" width="122" height="62" rx="8" fill="#111827" stroke="#10b981" stroke-width="1.5"/>
            <text x="507" y="80" fill="#34d399" font-weight="700">Pydantic v2</text>
            <text x="507" y="98" fill="#94a3b8" font-size="9.5">Validate (or 422)</text>

            <line x1="568" y1="86" x2="600" y2="86" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-arr)"/>

            <rect x="604" y="55" width="116" height="62" rx="8" fill="#111827" stroke="#f59e0b" stroke-width="1.5"/>
            <text x="662" y="80" fill="#fbbf24" font-weight="700">Depends &amp; Route</text>
            <text x="662" y="98" fill="#94a3b8" font-size="9.5">async / threadpool</text>

            <line x1="720" y1="86" x2="750" y2="86" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-arr)"/>

            <rect x="754" y="55" width="96" height="62" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="802" y="80" fill="#38bdf8" font-weight="700">Response</text>
            <text x="802" y="98" fill="#94a3b8" font-size="9.5">response_model</text>

            <path d="M 802 120 L 802 156 L 57 156 L 57 122" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#fa-arr)"/>
            <text x="430" y="148" fill="#38bdf8" font-size="10">JSON Serialized Response + yield Dependency Cleanup + Security Headers</text>
          </g>
        </svg>
      `
    },

    "dependency-injection": {
      title: "Dependency Injection Graph & Per-Request Caching",
      render: () => `
        <svg viewBox="0 0 820 220" style="width: 100%; height: auto; min-width: 580px;">
          <defs>
            <marker id="fa-di-arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6 Z" fill="#10b981" />
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="11" text-anchor="middle">
            <rect x="20" y="25" width="160" height="52" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="100" y="48" fill="#38bdf8" font-weight="700">oauth2_scheme</text>
            <text x="100" y="65" fill="#94a3b8" font-size="9.5">Extracts Bearer JWT</text>

            <rect x="20" y="130" width="160" height="52" rx="8" fill="#111827" stroke="#f59e0b" stroke-width="1.5"/>
            <text x="100" y="153" fill="#fbbf24" font-weight="700">get_db() [yield]</text>
            <text x="100" y="170" fill="#94a3b8" font-size="9.5">Opens &amp; Closes Session</text>

            <line x1="180" y1="51" x2="275" y2="75" stroke="#10b981" stroke-width="1.8" marker-end="url(#fa-di-arr)"/>
            <line x1="180" y1="156" x2="275" y2="95" stroke="#10b981" stroke-width="1.8" marker-end="url(#fa-di-arr)"/>
            <line x1="180" y1="156" x2="545" y2="156" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#fa-di-arr)"/>

            <rect x="280" y="52" width="185" height="62" rx="8" fill="#111827" stroke="#14b8a6" stroke-width="1.5"/>
            <text x="372" y="78" fill="#2dd4bf" font-weight="700">get_current_user()</text>
            <text x="372" y="96" fill="#94a3b8" font-size="9.5">Decodes JWT + Queries User</text>

            <line x1="465" y1="83" x2="545" y2="83" stroke="#10b981" stroke-width="1.8" marker-end="url(#fa-di-arr)"/>

            <rect x="550" y="52" width="240" height="125" rx="10" fill="#0d1424" stroke="#10b981" stroke-width="2"/>
            <text x="670" y="82" fill="#34d399" font-weight="800">@router.post("/orders")</text>
            <text x="670" y="104" fill="#e2e8f0" font-size="10">user: CurrentUser</text>
            <text x="670" y="122" fill="#e2e8f0" font-size="10">db: DBSession (cached!)</text>
            <text x="670" y="152" fill="#94a3b8" font-size="9.5">get_db() runs ONCE per request</text>
          </g>
        </svg>
      `
    },

    "jwt-flow": {
      title: "OAuth2 + JWT Access & Refresh Token Lifecycle",
      render: () => `
        <svg viewBox="0 0 840 210" style="width: 100%; height: auto; min-width: 600px;">
          <defs>
            <marker id="fa-jwt-arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6 Z" fill="#38bdf8" />
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="11">
            <rect x="20" y="25" width="140" height="155" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="90" y="50" fill="#38bdf8" font-weight="700" text-anchor="middle">Client App</text>
            <text x="90" y="75" fill="#94a3b8" font-size="9.5" text-anchor="middle">React / Mobile</text>

            <rect x="330" y="25" width="180" height="155" rx="8" fill="#111827" stroke="#14b8a6" stroke-width="1.5"/>
            <text x="420" y="50" fill="#2dd4bf" font-weight="700" text-anchor="middle">FastAPI Auth</text>
            <text x="420" y="75" fill="#94a3b8" font-size="9.5" text-anchor="middle">Argon2 + PyJWT</text>

            <rect x="640" y="25" width="170" height="155" rx="8" fill="#111827" stroke="#10b981" stroke-width="1.5"/>
            <text x="725" y="50" fill="#34d399" font-weight="700" text-anchor="middle">Protected API</text>
            <text x="725" y="75" fill="#94a3b8" font-size="9.5" text-anchor="middle">Depends(require_role)</text>

            <line x1="160" y1="88" x2="325" y2="88" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#fa-jwt-arr)"/>
            <text x="242" y="81" fill="#e2e8f0" font-size="9.5" text-anchor="middle">1. POST /login (email+pw)</text>

            <line x1="330" y1="118" x2="165" y2="118" stroke="#10b981" stroke-width="1.8" marker-end="url(#fa-jwt-arr)"/>
            <text x="245" y="111" fill="#34d399" font-size="9.5" text-anchor="middle">2. Access (15m) + Refresh (7d)</text>

            <line x1="160" y1="152" x2="635" y2="152" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#fa-jwt-arr)"/>
            <text x="420" y="145" fill="#fbbf24" font-size="9.5" text-anchor="middle">3. GET /orders (Authorization: Bearer &lt;JWT&gt;)</text>
          </g>
        </svg>
      `
    },

    "database-flow": {
      title: "SQLAlchemy 2.0 Connection Pool, Session & Transaction Flow",
      render: () => `
        <svg viewBox="0 0 840 170" style="width: 100%; height: auto; min-width: 580px;">
          <defs>
            <marker id="fa-db-arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6 Z" fill="#14b8a6" />
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="11" text-anchor="middle">
            <rect x="15" y="45" width="150" height="75" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="90" y="75" fill="#38bdf8" font-weight="700">FastAPI Route</text>
            <text x="90" y="95" fill="#94a3b8" font-size="9.5">Pydantic Validated</text>

            <line x1="165" y1="82" x2="210" y2="82" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-db-arr)"/>

            <rect x="215" y="45" width="180" height="75" rx="8" fill="#111827" stroke="#14b8a6" stroke-width="1.5"/>
            <text x="305" y="72" fill="#2dd4bf" font-weight="700">get_db() Session</text>
            <text x="305" y="92" fill="#94a3b8" font-size="9.5">Commit / Rollback / Close</text>

            <line x1="395" y1="82" x2="440" y2="82" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-db-arr)"/>

            <rect x="445" y="45" width="170" height="75" rx="8" fill="#111827" stroke="#f59e0b" stroke-width="1.5"/>
            <text x="530" y="72" fill="#fbbf24" font-weight="700">Connection Pool</text>
            <text x="530" y="92" fill="#94a3b8" font-size="9.5">pool_size=10, pre_ping=True</text>

            <line x1="615" y1="82" x2="660" y2="82" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-db-arr)"/>

            <rect x="665" y="45" width="155" height="75" rx="8" fill="#111827" stroke="#10b981" stroke-width="1.5"/>
            <text x="742" y="72" fill="#34d399" font-weight="700">PostgreSQL / Neon</text>
            <text x="742" y="92" fill="#94a3b8" font-size="9.5">Alembic Managed Schema</text>
          </g>
        </svg>
      `
    },

    "middleware-onion": {
      title: "Middleware LIFO (Onion) Execution Order",
      render: () => `
        <svg viewBox="0 0 820 190" style="width: 100%; height: auto; min-width: 580px;">
          <g font-family="Inter, sans-serif" font-size="11" text-anchor="middle">
            <rect x="20" y="18" width="780" height="154" rx="14" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="410" y="38" fill="#38bdf8" font-weight="700">Outer Layer (Added Last): CORSMiddleware + TrustedHostMiddleware</text>

            <rect x="75" y="50" width="670" height="106" rx="12" fill="rgba(20,184,166,0.08)" stroke="#14b8a6" stroke-width="1.5"/>
            <text x="410" y="70" fill="#2dd4bf" font-weight="700">Middle Layer: Request-ID + Timing + Logging Middleware</text>

            <rect x="145" y="84" width="530" height="58" rx="10" fill="#111827" stroke="#10b981" stroke-width="2"/>
            <text x="410" y="110" fill="#34d399" font-weight="800">Core: FastAPI Router -> Depends() -> Endpoint Handler</text>
            <text x="410" y="128" fill="#94a3b8" font-size="9.5">Request enters Outside -> Inside | Response exits Inside -> Outside</text>
          </g>
        </svg>
      `
    },

    "background-tasks": {
      title: "FastAPI BackgroundTasks vs Distributed Celery + Redis Queue",
      render: () => `
        <svg viewBox="0 0 840 205" style="width: 100%; height: auto; min-width: 580px;">
          <defs>
            <marker id="fa-bg-arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6 Z" fill="#10b981" />
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="11" text-anchor="middle">
            <rect x="20" y="20" width="800" height="72" rx="8" fill="#0d1424" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="125" y="52" fill="#38bdf8" font-weight="700">Quick (BackgroundTasks)</text>
            <rect x="240" y="34" width="160" height="44" rx="6" fill="#111827" stroke="#14b8a6"/>
            <text x="320" y="60" fill="#e2e8f0">POST /signup (202)</text>
            <line x1="400" y1="56" x2="465" y2="56" stroke="#10b981" stroke-width="2" marker-end="url(#fa-bg-arr)"/>
            <rect x="470" y="34" width="240" height="44" rx="6" fill="#111827" stroke="#10b981"/>
            <text x="590" y="60" fill="#34d399">Same Process runs send_email()</text>

            <rect x="20" y="110" width="800" height="80" rx="8" fill="#0d1424" stroke="#f59e0b" stroke-width="1.2"/>
            <text x="125" y="148" fill="#fbbf24" font-weight="700">Heavy / Durable (Celery)</text>
            <rect x="240" y="126" width="145" height="46" rx="6" fill="#111827" stroke="#14b8a6"/>
            <text x="312" y="153" fill="#e2e8f0">POST /analyze (202)</text>
            <line x1="385" y1="149" x2="435" y2="149" stroke="#10b981" stroke-width="2" marker-end="url(#fa-bg-arr)"/>
            <rect x="440" y="126" width="135" height="46" rx="6" fill="#111827" stroke="#f43f5e"/>
            <text x="507" y="153" fill="#fb7185">Redis Broker</text>
            <line x1="575" y1="149" x2="625" y2="149" stroke="#10b981" stroke-width="2" marker-end="url(#fa-bg-arr)"/>
            <rect x="630" y="126" width="165" height="46" rx="6" fill="#111827" stroke="#10b981"/>
            <text x="712" y="148" fill="#34d399">Celery Workers</text>
            <text x="712" y="164" fill="#94a3b8" font-size="9">Retries + Separate Scale</text>
          </g>
        </svg>
      `
    },

    "microservices-arch": {
      title: "Microservices Architecture with FastAPI, API Gateway & Event Broker",
      render: () => `
        <svg viewBox="0 0 840 220" style="width: 100%; height: auto; min-width: 600px;">
          <defs>
            <marker id="fa-ms-arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6 Z" fill="#14b8a6" />
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="11" text-anchor="middle">
            <rect x="20" y="75" width="135" height="65" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="87" y="104" fill="#38bdf8" font-weight="700">API Gateway</text>
            <text x="87" y="122" fill="#94a3b8" font-size="9.5">TLS, Auth, Rate Limit</text>

            <line x1="155" y1="90" x2="235" y2="48" stroke="#14b8a6" stroke-width="1.8" marker-end="url(#fa-ms-arr)"/>
            <line x1="155" y1="108" x2="235" y2="108" stroke="#14b8a6" stroke-width="1.8" marker-end="url(#fa-ms-arr)"/>
            <line x1="155" y1="125" x2="235" y2="168" stroke="#14b8a6" stroke-width="1.8" marker-end="url(#fa-ms-arr)"/>

            <rect x="240" y="20" width="175" height="52" rx="8" fill="#111827" stroke="#14b8a6"/>
            <text x="327" y="43" fill="#2dd4bf" font-weight="700">Auth FastAPI Service</text>
            <text x="327" y="59" fill="#94a3b8" font-size="9">auth_db (Postgres)</text>

            <rect x="240" y="82" width="175" height="52" rx="8" fill="#111827" stroke="#10b981"/>
            <text x="327" y="105" fill="#34d399" font-weight="700">Order FastAPI Service</text>
            <text x="327" y="121" fill="#94a3b8" font-size="9">orders_db + Circuit Breaker</text>

            <rect x="240" y="144" width="175" height="52" rx="8" fill="#111827" stroke="#8b5cf6"/>
            <text x="327" y="167" fill="#c084fc" font-weight="700">ML Inference FastAPI</text>
            <text x="327" y="183" fill="#94a3b8" font-size="9">GPU / ONNX Runtime</text>

            <line x1="415" y1="108" x2="500" y2="108" stroke="#f59e0b" stroke-width="2" marker-end="url(#fa-ms-arr)"/>

            <rect x="505" y="75" width="145" height="65" rx="8" fill="#111827" stroke="#f59e0b"/>
            <text x="577" y="104" fill="#fbbf24" font-weight="700">Kafka / RabbitMQ</text>
            <text x="577" y="122" fill="#94a3b8" font-size="9.5">Async Domain Events</text>

            <line x1="650" y1="108" x2="695" y2="108" stroke="#14b8a6" stroke-width="2" marker-end="url(#fa-ms-arr)"/>

            <rect x="700" y="75" width="120" height="65" rx="8" fill="#111827" stroke="#38bdf8"/>
            <text x="760" y="104" fill="#38bdf8" font-weight="700">Notify Worker</text>
            <text x="760" y="122" fill="#94a3b8" font-size="9.5">Email / Push / SSE</text>
          </g>
        </svg>
      `
    }
  };

  function renderDiagram(id) {
    const d = DIAGRAMS[id];
    if (!d) return '';
    return `
      <div class="fastapi-diagram-box">
        <div class="fastapi-diagram-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          <span>${d.title}</span>
        </div>
        ${d.render()}
      </div>
    `;
  }

  function getAllDiagrams() {
    return Object.entries(DIAGRAMS).map(([id, d]) => ({ id, ...d }));
  }

  return {
    renderDiagram,
    getAllDiagrams
  };
})();
