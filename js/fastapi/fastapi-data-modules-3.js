/**
 * MLForge FastAPI Curriculum — Modules 15 to 20
 * External APIs & Webhooks, WebSockets & SSE, OpenAPI Docs,
 * Pytest Testing Suite, OWASP Security Best Practices, and Performance Optimization.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};
window.MLForge.fastapi.data = window.MLForge.fastapi.data || {};

MLForge.fastapi.data.modulesPart3 = [
  // =========================================================================
  // MODULE 15: EXTERNAL API INTEGRATION
  // =========================================================================
  {
    id: "module-15-external-apis",
    moduleNumber: 15,
    title: "External API Integration (HTTPX, Retries & Webhooks)",
    phase: "Intermediate",
    readTime: "22 min",
    summary: "Integrate third-party APIs cleanly with HTTPX AsyncClient, timeouts, exponential-backoff retries, rate-limit handling, shared client lifecycle, and cryptographically verified incoming Webhooks (HMAC-SHA256).",
    checklist: [
      "Replace requests with httpx.AsyncClient in async FastAPI services",
      "Enforce strict connect/read timeouts and retry transient 429/5xx errors",
      "Build clean client wrapper classes injecting API keys and bearer headers",
      "Verify incoming Webhook HMAC signatures using hmac.compare_digest()"
    ],
    intro: "Modern backends rarely live in isolation—they call Stripe for payments, OpenAI/Anthropic for AI, SendGrid for emails, and GitHub for webhooks. Doing this safely requires timeouts, retries, and signature verification.",
    whatIsIt: `
      <p><strong>External API Integration</strong> covers outbound HTTP calls from FastAPI (using <code>httpx</code>) and inbound event notifications from third-party providers (<strong>Webhooks</strong>).</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Async Compatibility:</strong> <code>requests</code> is synchronous and blocks FastAPI's event loop; <code>httpx</code> supports both sync and async APIs with HTTP/2 and connection pooling.</li>
        <li><strong>Resilience:</strong> External APIs hang or return temporary 502/429 errors—explicit timeouts prevent your worker pool from locking up.</li>
      </ul>
    `,
    howItWorks: `
      <p>Create one shared <code>httpx.AsyncClient(timeout=5.0)</code> during FastAPI's <code>lifespan</code> startup and inject it via <code>Depends()</code>. For incoming webhooks (e.g., Stripe or GitHub), read the raw request body bytes, compute an HMAC-SHA256 digest with your webhook secret, and compare using constant-time <code>hmac.compare_digest()</code>.</p>
    `,
    realWorldUseCase: "A SaaS billing service receives Stripe <code>invoice.paid</code> webhooks, validates the <code>Stripe-Signature</code> HMAC header, and triggers an idempotent database subscription upgrade.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Registered Mail Analogy:</strong> Calling an external API without a timeout is like dialing a helpline and holding forever even if nobody answers. A <strong>Webhook</strong> is the opposite—instead of calling every 5 seconds asking "Did the package arrive?", you leave your address and require a wax seal (<strong>HMAC signature</strong>) so strangers can't send fake delivery notices!
      </div>
    `,
    subtopicsHtml: `
      <h3>Requests vs HTTPX</h3>
      <ul>
        <li><strong>Requests:</strong> Sync-only, HTTP/1.1 only, blocks <code>async def</code> routes.</li>
        <li><strong>HTTPX:</strong> Familiar <code>requests</code>-like API, native <code>async/await</code>, HTTP/2 support, connection pooling, and used internally by FastAPI's <code>TestClient</code>!</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "integrations/client_and_webhook.py",
        lang: "python",
        code: `import hashlib
import hmac
import asyncio
import httpx
from fastapi import APIRouter, Header, HTTPException, Request

router = APIRouter(prefix="/integrations", tags=["External APIs"])
WEBHOOK_SECRET = b"whsec_super_secret_key"


async def call_with_retries(client: httpx.AsyncClient, url: str, api_key: str, retries: int = 3) -> dict:
    for attempt in range(retries):
        try:
            resp = await client.get(
                url,
                headers={"Authorization": f"Bearer {api_key}"},
                timeout=httpx.Timeout(connect=2.0, read=5.0, write=5.0, pool=2.0),
            )
            if resp.status_code in {429, 502, 503, 504} and attempt < retries - 1:
                await asyncio.sleep(0.5 * (2 ** attempt))
                continue
            resp.raise_for_status()
            return resp.json()
        except httpx.TimeoutException:
            if attempt == retries - 1:
                raise HTTPException(status_code=504, detail="Upstream API timed out")
            await asyncio.sleep(0.5 * (2 ** attempt))
    raise HTTPException(status_code=502, detail="Upstream API failed")


@router.post("/webhooks/github")
async def receive_webhook(
    request: Request,
    x_hub_signature_256: str = Header(...),
):
    raw_body = await request.body()
    expected = "sha256=" + hmac.new(WEBHOOK_SECRET, raw_body, hashlib.sha256).hexdigest()

    # Constant-time comparison defeats timing attacks
    if not hmac.compare_digest(expected, x_hub_signature_256):
        raise HTTPException(status_code=401, detail="Invalid webhook signature")

    event = await request.json()
    return {"received": True, "event_action": event.get("action")}`
      }
    ],
    lineByLine: [
      { code: "httpx.Timeout(connect=2.0, read=5.0, ...)", explanation: "Always bound connect and read waits so a slow third-party API cannot freeze your workers." },
      { code: "if resp.status_code in {429, 502, 503, 504}:", explanation: "Retries only transient rate-limit or gateway errors with exponential backoff (0.5s, 1s, 2s)." },
      { code: "raw_body = await request.body()", explanation: "HMAC signatures must be computed over exact raw bytes—never re-serialized JSON." },
      { code: "hmac.compare_digest(expected, received)", explanation: "Constant-time string comparison preventing cryptographic timing side-channel leaks." }
    ],
    commonMistakes: [
      "Parsing JSON via a Pydantic body parameter before verifying a webhook signature—JSON formatting/whitespace changes break the HMAC hash!",
      "Retrying HTTP <code>400</code> or <code>401</code> errors—client mistakes won't fix themselves on retry and waste quota."
    ],
    bestPractices: [
      "Reuse a single <code>httpx.AsyncClient</code> stored on <code>app.state</code> during <code>lifespan</code> to reuse TCP/TLS connections.",
      "Make webhook handlers <strong>idempotent</strong> (store processed <code>event_id</code>) because providers may deliver the same webhook twice."
    ],
    relatedConcepts: [
      { id: "module-14-async", label: "Module 14: Async Programming" },
      { id: "module-21-advanced", label: "Module 21: Lifespan & app.state" }
    ],
    interviewQuestions: [
      {
        q: "Why must you read raw request.body() bytes instead of a Pydantic model when validating webhook signatures?",
        a: "Providers sign the exact raw byte payload sent over HTTP. Re-encoding a parsed dict/model alters key ordering or whitespace, causing signature verification to fail.",
        followUp: "Why use hmac.compare_digest instead of ==? (== short-circuits on the first mismatched byte, leaking timing information.)"
      }
    ],
    exercises: [
      {
        id: "ex-m15-1",
        difficulty: "Medium",
        title: "Resilient Weather Proxy",
        prompt: "Build GET /weather/{city} using httpx.AsyncClient with a 3s timeout, catching httpx.HTTPStatusError and returning 502 Bad Gateway on upstream failure.",
        hint: "Use try/except (httpx.TimeoutException, httpx.HTTPStatusError)."
      }
    ]
  },

  // =========================================================================
  // MODULE 16: WEBSOCKETS AND REAL-TIME COMMUNICATION
  // =========================================================================
  {
    id: "module-16-websockets",
    moduleNumber: 16,
    title: "WebSockets and Real-Time Communication (WS, Redis Pub/Sub & SSE)",
    phase: "Advanced",
    readTime: "24 min",
    summary: "Build real-time chat rooms, live dashboards, and notifications using FastAPI WebSockets, ConnectionManager, JWT WebSocket auth, horizontal scaling via Redis Pub/Sub, and Server-Sent Events (SSE).",
    checklist: [
      "Understand HTTP vs WebSockets vs Server-Sent Events (SSE) vs Polling",
      "Implement @app.websocket endpoints with accept, receive, send, and WebSocketDisconnect",
      "Build a multi-client ConnectionManager for rooms and broadcasting",
      "Authenticate WebSockets and scale across multiple workers with Redis Pub/Sub"
    ],
    intro: "HTTP is request-response: the server cannot speak until the client asks. For live chat, collaborative cursors, stock tickers, or LLM token streaming, FastAPI provides native WebSockets and Streaming SSE.",
    whatIsIt: `
      <p>A <strong>WebSocket</strong> upgrades an HTTP connection via a <code>101 Switching Protocols</code> handshake into a persistent, full-duplex TCP tunnel where client and server push messages simultaneously.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Low Latency:</strong> No repeated HTTP headers or TCP handshakes for every message.</li>
        <li><strong>Bi-Directional:</strong> Both client and server initiate events anytime.</li>
      </ul>
    `,
    howItWorks: `
      <p>A <code>ConnectionManager</code> tracks active <code>WebSocket</code> objects in memory (or per room). When one user sends a message, the manager broadcasts it to every socket in that room. When scaling beyond 1 Uvicorn worker, each worker subscribes to a <strong>Redis Pub/Sub</strong> channel so a message arriving on Worker A broadcasts to clients connected on Worker B.</p>
    `,
    realWorldUseCase: "Real-time AI coding assistants stream tokens via SSE, while multiplayer whiteboards, live trading dashboards, and team chat apps use WebSockets + Redis Pub/Sub.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Communication Analogy:</strong> <strong>Polling</strong> is calling a pizza shop every 10 seconds asking "Is it ready?". <strong>SSE</strong> is the shop texting you updates one-way ("Baking... Out for delivery!"). A <strong>WebSocket</strong> is an open phone call where both of you talk freely at the same time!
      </div>
    `,
    subtopicsHtml: `
      <h3>WebSockets vs SSE vs Polling</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Tech</th><th>Direction</th><th>Protocol</th><th>Best Use Case</th></tr></thead>
          <tbody>
            <tr><td><strong>WebSockets</strong></td><td>Full-Duplex (2-way)</td><td><code>ws://</code> / <code>wss://</code></td><td>Chat apps, multiplayer games, live collaboration</td></tr>
            <tr><td><strong>SSE (Server-Sent Events)</strong></td><td>Server -> Client (1-way)</td><td>Standard HTTP <code>text/event-stream</code></td><td>LLM token streaming, live notifications, news feeds</td></tr>
            <tr><td><strong>Polling</strong></td><td>Client asks repeatedly</td><td>HTTP GET</td><td>Simple low-frequency status checks</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "routers/realtime.py — ConnectionManager, WebSocket Auth & SSE",
        lang: "python",
        code: `import asyncio
from fastapi import APIRouter, Query, WebSocket, WebSocketDisconnect, status
from fastapi.responses import StreamingResponse

router = APIRouter(tags=["Real-Time"])


class ConnectionManager:
    def __init__(self):
        self.rooms: dict[str, list[WebSocket]] = {}

    async def connect(self, room: str, ws: WebSocket):
        await ws.accept()
        self.rooms.setdefault(room, []).append(ws)

    def disconnect(self, room: str, ws: WebSocket):
        if room in self.rooms and ws in self.rooms[room]:
            self.rooms[room].remove(ws)

    async def broadcast(self, room: str, message: str):
        for ws in list(self.rooms.get(room, [])):
            try:
                await ws.send_text(message)
            except Exception:
                self.disconnect(room, ws)


manager = ConnectionManager()


@router.websocket("/ws/chat/{room}")
async def chat_endpoint(websocket: WebSocket, room: str, token: str = Query(...)):
    # Authenticate before or right on handshake
    if token != "valid-jwt-demo":
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    await manager.connect(room, websocket)
    try:
        while True:
            text = await websocket.receive_text()
            await manager.broadcast(room, f"[{room}] {text}")
    except WebSocketDisconnect:
        manager.disconnect(room, websocket)
        await manager.broadcast(room, "A user left the chat")


@router.get("/sse/notifications")
async def sse_stream():
    async def event_generator():
        for i in range(1, 4):
            yield f"data: Notification #{i}\\n\\n"
            await asyncio.sleep(1)

    return StreamingResponse(event_generator(), media_type="text/event-stream")`
      }
    ],
    lineByLine: [
      { code: "await ws.accept()", explanation: "Completes the WebSocket HTTP 101 handshake so messages can flow." },
      { code: "code=status.WS_1008_POLICY_VIOLATION", explanation: "Standard WebSocket close code when auth token is missing or invalid." },
      { code: "except WebSocketDisconnect:", explanation: "Triggered cleanly when a browser tab closes or network drops so stale sockets are removed." },
      { code: "yield f'data: ...\\n\\n'", explanation: "SSE wire format requires 'data: ' prefix and double newline '\\n\\n' per event." }
    ],
    commonMistakes: [
      "Assuming in-memory <code>ConnectionManager</code> works across 4 Gunicorn/Uvicorn workers—Worker 1 cannot see sockets connected to Worker 2 without Redis Pub/Sub.",
      "Forgetting to remove dead sockets on exception inside <code>broadcast()</code>, causing memory leaks."
    ],
    bestPractices: [
      "Use <strong>SSE</strong> whenever you only need server-to-client streaming (e.g., AI chat output, progress bars)—it works seamlessly through standard HTTP proxies and auto-reconnects in browsers.",
      "Use <strong>Redis Pub/Sub</strong> as the broadcast bus when deploying multiple WebSocket replicas."
    ],
    relatedConcepts: [
      { id: "module-25-microservices", label: "Module 25: Redis Pub/Sub & Event Systems" },
      { id: "module-26-ml", label: "Module 26: Streaming AI/ML Predictions" }
    ],
    interviewQuestions: [
      {
        q: "How do you scale FastAPI WebSockets horizontally across multiple server instances?",
        a: "Maintain local socket lists on each instance and connect all instances to a central Redis Pub/Sub channel. When an instance receives a message, it publishes to Redis, and every instance forwards that Redis message to its locally connected WebSockets.",
        followUp: "When is SSE better than WebSockets? (When communication is strictly server-to-client, such as LLM token streaming or live dashboards.)"
      }
    ],
    exercises: [
      {
        id: "ex-m16-1",
        difficulty: "Medium",
        title: "JSON Echo & Broadcast Room",
        prompt: "Update chat_endpoint to accept receive_json() payloads with {'sender': ..., 'body': ...} and broadcast formatted JSON to all clients in that room.",
        hint: "Use await websocket.receive_json() and await ws.send_json(payload)."
      }
    ]
  },

  // =========================================================================
  // MODULE 17: API DOCUMENTATION AND OPENAPI
  // =========================================================================
  {
    id: "module-17-openapi",
    moduleNumber: 17,
    title: "API Documentation and OpenAPI (Swagger UI & ReDoc)",
    phase: "Intermediate",
    readTime: "16 min",
    summary: "Customize FastAPI's automatic OpenAPI 3.1 schema, Swagger UI, ReDoc, tag metadata, rich request/response examples, documented error responses, hiding internal routes, and generating typed frontend SDKs.",
    checklist: [
      "Configure FastAPI title, summary, description, contact, license, and openapi_tags",
      "Add rich Field(examples=...) and ConfigDict(json_schema_extra=...) examples",
      "Document non-200 error responses using the responses={404: ...} parameter",
      "Hide internal routes (include_in_schema=False) or disable docs in locked-down prod"
    ],
    intro: "Great APIs are self-documenting. FastAPI builds an OpenAPI 3.1 JSON specification directly from your code, powering interactive Swagger UI (/docs) and ReDoc (/redoc) with zero stale YAML files.",
    whatIsIt: `
      <p><strong>OpenAPI</strong> is the industry-standard JSON/YAML specification describing REST endpoints, parameters, schemas, and security schemes. FastAPI auto-generates <code>/openapi.json</code> and renders Swagger UI &amp; ReDoc from it.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Always In Sync:</strong> Documentation never drifts out of date because it is compiled straight from your live Python types.</li>
        <li><strong>Client SDK Generation:</strong> Tools like <code>openapi-typescript</code> generate exact frontend TypeScript types directly from <code>/openapi.json</code>.</li>
      </ul>
    `,
    howItWorks: `
      <p>FastAPI inspects every route decorator, Pydantic schema, <code>Depends()</code> security scheme, and <code>responses={}</code> dictionary, merges them into an OpenAPI JSON graph (customizable via <code>app.openapi</code>), and serves Swagger UI at <code>/docs</code>.</p>
    `,
    realWorldUseCase: "Platform teams expose interactive Swagger docs to partner developers on staging, export <code>/openapi.json</code> in CI to regenerate React TypeScript clients, and set <code>docs_url=None</code> on private internal microservices in production.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Interactive Menu Analogy:</strong> Instead of printing a paper menu that gets outdated every week, FastAPI reads your live kitchen recipes and automatically prints an interactive menu where diners can even test-order dishes right at the table (Swagger "Try it out")!
      </div>
    `,
    subtopicsHtml: `
      <h3>Organizing Large API Documentation</h3>
      <ul>
        <li>Use <code>openapi_tags</code> on <code>FastAPI(...)</code> to add descriptions and ordering to router tag groups.</li>
        <li>Use docstrings inside route functions—FastAPI renders Markdown from your docstring directly inside Swagger UI!</li>
        <li>Set <code>include_in_schema=False</code> on internal Kubernetes <code>/metrics</code> or secret webhook endpoints.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "docs_config.py — Rich OpenAPI Metadata, Examples & Error Docs",
        lang: "python",
        code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, ConfigDict, Field

tags_metadata = [
    {"name": "Students", "description": "Manage student enrollments and profiles."},
]

app = FastAPI(
    title="ML Forge Student API",
    summary="Production backend for student records",
    version="2.0.0",
    openapi_tags=tags_metadata,
    # Set docs_url=None, redoc_url=None in high-security production if desired
)


class ErrorMessage(BaseModel):
    detail: str


class StudentInput(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={"examples": [{"name": "Aisha Patel", "gpa": 3.85}]}
    )
    name: str = Field(min_length=2)
    gpa: float = Field(ge=0.0, le=4.0)


@app.post(
    "/students/{student_id}",
    tags=["Students"],
    summary="Update student record",
    responses={
        404: {"model": ErrorMessage, "description": "Student ID does not exist"},
        409: {"description": "Duplicate email conflict"},
    },
)
async def update_student(student_id: int, body: StudentInput):
    """Update a student using **Markdown** directly in OpenAPI docs."""
    if student_id == 0:
        raise HTTPException(status_code=404, detail="Student not found")
    return {"id": student_id, **body.model_dump()}


@app.get("/internal/debug", include_in_schema=False)
async def hidden_endpoint():
    return {"internal": True}`
      }
    ],
    lineByLine: [
      { code: "openapi_tags=tags_metadata", explanation: "Adds rich descriptions and links to each Swagger UI tag section." },
      { code: "json_schema_extra={'examples': [...]}", explanation: "Populates realistic pre-filled payloads in Swagger UI's 'Try it out' editor." },
      { code: "responses={404: {'model': ErrorMessage}}", explanation: "Documents possible error status codes and their JSON schemas in OpenAPI." },
      { code: "include_in_schema=False", explanation: "Hides the route from /docs, /redoc, and /openapi.json while keeping it callable." }
    ],
    commonMistakes: [
      "Leaving public <code>/docs</code> and <code>/openapi.json</code> wide open on sensitive internal admin APIs without network/auth controls.",
      "Putting secrets inside schema <code>examples</code>—examples are publicly readable in <code>/openapi.json</code>!"
    ],
    bestPractices: [
      "Add <code>responses={404: ..., 409: ...}</code> on key endpoints so frontend teams handle every status code cleanly.",
      "Disable docs dynamically via settings when <code>ENVIRONMENT == 'production'</code> if API schema shouldn't be public."
    ],
    relatedConcepts: [
      { id: "module-3-routing", label: "Module 3: Routing & Tags" },
      { id: "module-21-advanced", label: "Module 21: Custom OpenAPI Generation" }
    ],
    interviewQuestions: [
      {
        q: "How do you hide an endpoint from Swagger UI or disable Swagger UI completely in production?",
        a: "Pass include_in_schema=False to a route decorator to hide a single endpoint, or pass docs_url=None, redoc_url=None, openapi_url=None to FastAPI() based on environment settings.",
        followUp: "How can frontend teams use /openapi.json? (They can auto-generate TypeScript interfaces and fetch clients with tools like openapi-typescript or Orval.)"
      }
    ],
    exercises: [
      {
        id: "ex-m17-1",
        difficulty: "Easy",
        title: "Document Custom Error Responses",
        prompt: "Add OpenAPI summary, Markdown docstring, schema example, and 404/403 response documentation to a GET /invoices/{invoice_id} endpoint.",
        hint: "Define ErrorResponse(BaseModel) and pass responses={403: {'model': ErrorResponse}, 404: {'model': ErrorResponse}}."
      }
    ]
  },

  // =========================================================================
  // MODULE 18: TESTING FASTAPI APPLICATIONS
  // =========================================================================
  {
    id: "module-18-testing",
    moduleNumber: 18,
    title: "Testing FastAPI Applications (Pytest, TestClient & AsyncClient)",
    phase: "Intermediate",
    readTime: "26 min",
    summary: "Write reliable automated tests using pytest, TestClient, httpx.AsyncClient, isolated test databases, fixtures, dependency_overrides, external API mocking, and build a complete test suite for the Student Management API.",
    checklist: [
      "Write endpoint tests for GET, POST, PATCH, DELETE, and 422 validation errors",
      "Isolate tests using SQLite in-memory / test PostgreSQL + app.dependency_overrides",
      "Test authenticated and role-protected endpoints cleanly",
      "Run async tests with pytest-asyncio + httpx.AsyncClient and mock external HTTPX calls"
    ],
    intro: "Manually clicking buttons in Swagger UI does not scale. Automated pytest suites verify every endpoint, auth guard, validation rule, and database query in milliseconds—catching regressions before code ever reaches production.",
    whatIsIt: `
      <p>FastAPI testing combines <strong>pytest</strong> with Starlette's synchronous <code>TestClient</code> (built on HTTPX) or <code>httpx.AsyncClient(transport=ASGITransport(app=app))</code> for async tests.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Confidence to Refactor:</strong> Change database queries or Pydantic schemas knowing your test suite immediately flags broken contracts.</li>
        <li><strong>Zero Network Overhead:</strong> <code>TestClient</code> calls your ASGI app directly in Python memory—no running Uvicorn server required!</li>
      </ul>
    `,
    howItWorks: `
      <p>Pytest fixtures spin up a clean, isolated test database (or rollback transaction per test), override <code>app.dependency_overrides[get_db]</code>, yield a <code>TestClient(app)</code>, execute HTTP assertions, and clear overrides afterward.</p>
    `,
    realWorldUseCase: "Every GitHub Actions CI pipeline runs <code>pytest --cov=app</code> on every Pull Request, blocking merges if coverage drops or any Student/Auth integration test fails.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Flight Simulator Analogy:</strong> You wouldn't test a new airplane wing by putting 200 passengers on board first! <code>TestClient</code> + <code>dependency_overrides</code> is a flight simulator where you swap out the real database/payment gateway for a safe sandbox and test every emergency scenario automatically.
      </div>
    `,
    subtopicsHtml: `
      <h3>Unit vs Integration Tests &amp; Test Coverage</h3>
      <ul>
        <li><strong>Unit Tests:</strong> Test pure helpers (password hashing, token decoding, pricing math) directly with zero HTTP/DB setup.</li>
        <li><strong>Integration Tests:</strong> Test full HTTP requests through FastAPI routers -> Pydantic -> Dependencies -> Test Database.</li>
        <li><strong>Coverage:</strong> Run <code>pytest --cov=app --cov-report=term-missing</code> to spot untested error branches.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "tests/test_students.py — Complete Student API Test Suite",
        lang: "python",
        code: `import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

# In-memory SQLite test DB shared across threads for TestClient
SQLALCHEMY_TEST_URL = "sqlite://"
engine = create_engine(
    SQLALCHEMY_TEST_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


@pytest.fixture(name="client")
def client_fixture():
    Base.metadata.create_all(bind=engine)

    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=engine)


def test_create_and_get_student(client: TestClient):
    res = client.post(
        "/students/",
        json={"full_name": "Sara Khan", "email": "sara@uni.edu", "major": "CS", "gpa": 3.9},
    )
    assert res.status_code == 201
    created = res.json()
    assert created["email"] == "sara@uni.edu"

    # Test pagination & search
    list_res = client.get("/students/?q=sara&page=1&size=5")
    assert list_res.status_code == 200
    assert list_res.json()["total"] == 1

    # Test PATCH partial update
    patch_res = client.patch(f"/students/{created['id']}", json={"gpa": 3.95})
    assert patch_res.status_code == 200
    assert patch_res.json()["gpa"] == 3.95

    # Test DELETE
    del_res = client.delete(f"/students/{created['id']}")
    assert del_res.status_code == 204


def test_invalid_student_returns_422(client: TestClient):
    res = client.post("/students/", json={"full_name": "A", "email": "not-an-email", "gpa": 9.9})
    assert res.status_code == 422


# Async test + mocking example using httpx.AsyncClient
@pytest.mark.anyio
async def test_async_health():
    from httpx import ASGITransport, AsyncClient
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        resp = await ac.get("/health")
        assert resp.status_code == 200`,
        input: "pytest -v --cov=app",
        output: `tests/test_students.py::test_create_and_get_student PASSED [ 33%]
tests/test_students.py::test_invalid_student_returns_422 PASSED [ 66%]
tests/test_students.py::test_async_health PASSED [100%]
========================= 3 passed in 0.24s =========================`
      }
    ],
    lineByLine: [
      { code: "poolclass=StaticPool", explanation: "Ensures SQLite ':memory:' persists the exact same database across multiple connections in one test." },
      { code: "app.dependency_overrides[get_db] = override_get_db", explanation: "Replaces the real Postgres/production DB dependency with our isolated test session." },
      { code: "with TestClient(app) as c:", explanation: "Context manager ensures FastAPI lifespan startup/shutdown events actually execute during tests." },
      { code: "app.dependency_overrides.clear()", explanation: "Always clear overrides after each test so tests never leak state into each other." },
      { code: "ASGITransport(app=app)", explanation: "Modern HTTPX >= 0.27 way to mount a FastAPI app directly inside httpx.AsyncClient." }
    ],
    commonMistakes: [
      "Calling <code>TestClient(app)</code> without a <code>with TestClient(app) as c:</code> block when your app relies on <code>lifespan</code> startup events (like loading ML models).",
      "Forgetting <code>app.dependency_overrides.clear()</code> in fixture teardown, causing later tests to fail mysteriously."
    ],
    bestPractices: [
      "Use <code>respx</code> or <code>unittest.mock.AsyncMock</code> to mock external HTTPX calls so tests stay fast and offline.",
      "Test both happy paths (200/201/204) AND failure paths (401/403/404/409/422)."
    ],
    relatedConcepts: [
      { id: "module-8-crud", label: "Module 8: Student Management API" },
      { id: "module-6-di", label: "Module 6: Dependency Overrides" }
    ],
    interviewQuestions: [
      {
        q: "How do you test protected FastAPI endpoints without hitting a real authentication server or production database?",
        a: "Use app.dependency_overrides to swap get_db with an isolated test DB fixture and swap get_current_user with a fake test user (or issue test JWTs via the test login endpoint).",
        followUp: "Why use with TestClient(app) as client: instead of client = TestClient(app)? (The context manager triggers FastAPI's lifespan startup and shutdown hooks.)"
      }
    ],
    exercises: [
      {
        id: "ex-m18-1",
        difficulty: "Medium",
        title: "Test Protected & Admin Routes",
        prompt: "Write two pytest functions: one confirming an unauthenticated GET /admin/stats returns 401, and one overriding get_current_user to role='user' confirming 403 Forbidden.",
        hint: "Use app.dependency_overrides[get_current_user] = lambda: {'email': 'u@test.com', 'role': 'user'}."
      }
    ]
  },

  // =========================================================================
  // MODULE 19: SECURITY BEST PRACTICES
  // =========================================================================
  {
    id: "module-19-security",
    moduleNumber: 19,
    title: "Security Best Practices & OWASP API Top 10",
    phase: "Advanced",
    readTime: "24 min",
    summary: "Harden production FastAPI apps against OWASP API Security Top 10: BOLA/IDOR, SQL injection, XSS/CSRF, CORS misconfiguration, rate limiting & brute-force defense, secret management, request size limits, and dependency auditing.",
    checklist: [
      "Prevent BOLA/IDOR (Object-Level Authorization) on every resource endpoint",
      "Eliminate SQL injection via SQLAlchemy bind parameters (never f-strings)",
      "Add rate limiting (slowapi / Redis sliding window) and security headers",
      "Enforce body size limits, safe file uploads, secret rotation, and pip-audit"
    ],
    intro: "Security is not a single library you install at the end—it is a set of habits built into every schema, SQL query, header, and deployment step. Here is how to protect FastAPI apps against real-world attacks.",
    whatIsIt: `
      <p><strong>API Security Hardening</strong> protects your backend against the <strong>OWASP API Security Top 10</strong>—especially Broken Object Level Authorization (BOLA), Broken Authentication, Injection, Unrestricted Resource Consumption, and Security Misconfiguration.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>BOLA (#1 API Vulnerability):</strong> Even with valid JWT login, if User A can request <code>GET /orders/99</code> belonging to User B without an ownership check, your API is breached.</li>
        <li><strong>Brute-Force &amp; DoS Defense:</strong> Rate limiting and request-size caps stop credential stuffing and memory-exhaustion payloads.</li>
      </ul>
    `,
    howItWorks: `
      <p>Defense-in-depth combines strict Pydantic schemas (<code>extra="forbid"</code>), parameterized SQLAlchemy queries, ownership checks (<code>where(Order.owner_id == user.id)</code>), Redis-backed rate limiters, HTTPS TLS termination, and automated dependency vulnerability scanning (<code>pip-audit</code>).</p>
    `,
    realWorldUseCase: "A healthcare API mitigates BOLA by scoping every database query with <code>tenant_id == current_user.tenant_id</code>, enforces 5 login attempts/minute via Redis rate limiting, and runs <code>pip-audit</code> + Trivy in GitHub Actions.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Hotel Keycard Analogy:</strong> Checking that a guest has a valid hotel keycard (<strong>Authentication</strong>) is not enough—the lock on Room 305 must also check that the keycard belongs to <em>Room 305</em> and not Room 102 (<strong>BOLA / Ownership Authorization</strong>)!
      </div>
    `,
    subtopicsHtml: `
      <h3>OWASP API Security Checklist for FastAPI</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Threat</th><th>Vulnerable Pattern</th><th>Secure FastAPI Fix</th></tr></thead>
          <tbody>
            <tr><td><strong>BOLA / IDOR</strong></td><td><code>db.get(Order, order_id)</code></td><td>Filter by <code>Order.id == order_id, Order.user_id == user.id</code></td></tr>
            <tr><td><strong>SQL Injection</strong></td><td><code>text(f"SELECT * FROM users WHERE name='{q}'")</code></td><td>Use ORM <code>select(User).where(User.name == q)</code> or bound <code>:q</code></td></tr>
            <tr><td><strong>Brute Force</strong></td><td>Unlimited <code>POST /auth/login</code></td><td>Redis rate limiter (e.g. <code>slowapi</code> / Nginx <code>limit_req</code>)</td></tr>
            <tr><td><strong>Mass Assignment</strong></td><td>Passing raw dict into <code>User(**data)</code></td><td>Dedicated Pydantic schema + <code>extra="forbid"</code></td></tr>
            <tr><td><strong>XSS / CSRF</strong></td><td>Wildcard CORS + unescaped HTML + cookies without SameSite</td><td>Strict CORS origins, <code>HttpOnly; Secure; SameSite=Lax</code>, CSP headers</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "security/hardening.py — Ownership Check, Safe SQL & Rate Limiting",
        lang: "python",
        code: `import time
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException, Request
from sqlalchemy import select
from sqlalchemy.orm import Session

app = FastAPI()

# Simple in-memory / Redis-style sliding rate limit dependency
REQUEST_LOG: dict[str, list[float]] = {}


def rate_limit(max_requests: int = 10, window_seconds: int = 60):
    def _limiter(request: Request):
        ip = request.client.host if request.client else "unknown"
        now = time.time()
        timestamps = [t for t in REQUEST_LOG.get(ip, []) if now - t < window_seconds]
        if len(timestamps) >= max_requests:
            raise HTTPException(status_code=429, detail="Rate limit exceeded", headers={"Retry-After": str(window_seconds)})
        timestamps.append(now)
        REQUEST_LOG[ip] = timestamps
    return _limiter


# Preventing BOLA (Object-Level Authorization)
@app.get("/orders/{order_id}", dependencies=[Depends(rate_limit(30, 60))])
def get_my_order(order_id: int, current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    # Always scope by BOTH resource id AND current_user.id!
    order = db.scalar(
        select(Order).where(Order.id == order_id, Order.owner_id == current_user["id"])
    )
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order`
      }
    ],
    lineByLine: [
      { code: "where(Order.id == order_id, Order.owner_id == current_user['id'])", explanation: "Enforces object ownership in SQL so users can never read another user's order." },
      { code: "status_code=429 ... Retry-After", explanation: "Throttles abusive clients; in multi-worker production, store counters in Redis (e.g. slowapi)." }
    ],
    commonMistakes: [
      "Using f-strings inside SQLAlchemy <code>text()</code>—even with an ORM, raw string interpolation opens SQL injection.",
      "Using an in-memory dict for rate limiting in production with 4 workers (each worker has its own dict—use Redis!)."
    ],
    bestPractices: [
      "Run <code>pip-audit</code> and Dependabot/Renovate regularly to patch vulnerable dependencies.",
      "Cap max request body size at Nginx/reverse-proxy (<code>client_max_body_size 10M;</code>) or ASGI middleware."
    ],
    relatedConcepts: [
      { id: "module-9-auth", label: "Module 9: Auth & RBAC" },
      { id: "module-10-middleware", label: "Module 10: Security Headers & CORS" }
    ],
    interviewQuestions: [
      {
        q: "What is BOLA (Broken Object Level Authorization) and how do you prevent it in FastAPI?",
        a: "BOLA occurs when an authenticated user accesses or modifies another user's resource simply by changing an ID in the URL (e.g., /invoices/102). Prevent it by always checking resource.owner_id == current_user.id (or admin role) in the query or dependency.",
        followUp: "Does SQLAlchemy protect against SQL injection automatically? (Yes when using ORM expressions or bound parameters like :param, but NOT if you pass f-strings into text().)"
      }
    ],
    exercises: [
      {
        id: "ex-m19-1",
        difficulty: "Medium",
        title: "Fix Vulnerable Endpoint",
        prompt: "Identify 3 vulnerabilities in a snippet that uses text(f'SELECT * FROM users WHERE id={uid}'), returns User ORM directly with hashed_password, and has CORSMiddleware(allow_origins=['*'], allow_credentials=True)—and rewrite it securely.",
        hint: "Replace text(f...) with select(User).where(...), add UserOut response_model, and list explicit CORS origins."
      }
    ]
  },

  // =========================================================================
  // MODULE 20: PERFORMANCE OPTIMIZATION
  // =========================================================================
  {
    id: "module-20-performance",
    moduleNumber: 20,
    title: "Performance Optimization & Caching",
    phase: "Advanced",
    readTime: "24 min",
    summary: "Profile and accelerate FastAPI backends: eliminate N+1 queries with selectinload/joinedload, add DB indexes, tune connection pools, cache hot reads in Redis, compress responses (GZip), use ORJSONResponse, and load-test with Locust/k6.",
    checklist: [
      "Diagnose and fix SQLAlchemy N+1 queries using selectinload / joinedload",
      "Implement Redis Cache-Aside with TTL and cache invalidation",
      "Use ORJSONResponse and GZipMiddleware for fast JSON serialization and smaller payloads",
      "Design DB indexes, cursor/keyset pagination, and load testing workflows"
    ],
    intro: "FastAPI itself adds less than a millisecond of overhead—almost every slow API bottleneck comes from N+1 database queries, missing indexes, uncached heavy reads, or blocking calls on the event loop.",
    whatIsIt: `
      <p><strong>Performance Optimization</strong> combines profiling, database query tuning, Redis caching, fast JSON serialization (<code>orjson</code>), and horizontal worker tuning to keep p95/p99 latency low under load.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Eliminate N+1 Queries:</strong> Fetching 50 orders and lazy-loading each order's customer runs 51 SQL queries instead of 2!</li>
        <li><strong>Sub-Millisecond Reads:</strong> Redis caching reduces database CPU load by 80–95% on read-heavy endpoints.</li>
      </ul>
    `,
    howItWorks: `
      <p>Use <strong>Cache-Aside</strong>: check Redis first -> on cache miss, query PostgreSQL -> store serialized JSON in Redis with a TTL -> return. On <code>PATCH</code>/<code>DELETE</code>, invalidate the key. For SQLAlchemy relationships, use <code>options(selectinload(Order.items))</code> to eager-load in 1 extra <code>IN (...)</code> query.</p>
    `,
    realWorldUseCase: "An e-commerce homepage endpoint dropped from 620 ms (140 DB queries) to 8 ms by fixing N+1 queries with <code>selectinload</code>, adding composite Postgres indexes, switching to <code>ORJSONResponse</code>, and caching product lists in Redis for 60 seconds.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Grocery Trip Analogy:</strong> An <strong>N+1 query</strong> is driving to the grocery store 20 separate times—once for milk, once for bread, once for eggs. <strong>Eager loading (<code>selectinload</code>)</strong> brings a shopping list and grabs everything in one trip! <strong>Redis caching</strong> is keeping milk in your own kitchen fridge so you don't drive to the store at all.
      </div>
    `,
    subtopicsHtml: `
      <h3>Key Bottlenecks &amp; Fixes</h3>
      <ul>
        <li><strong>N+1 Queries:</strong> Use <code>select(Author).options(selectinload(Author.books))</code>.</li>
        <li><strong>Slow Offset Pagination on Deep Pages:</strong> <code>OFFSET 100000</code> scans 100k rows; use <strong>Cursor/Keyset pagination</strong> (<code>WHERE id &lt; last_id ORDER BY id DESC LIMIT 20</code>).</li>
        <li><strong>JSON Serialization:</strong> Install <code>orjson</code> and set <code>FastAPI(default_response_class=ORJSONResponse)</code> for 3x–10x faster JSON encoding on large arrays.</li>
        <li><strong>Load Testing:</strong> Benchmark with <strong>Locust</strong> (Python) or <strong>k6</strong> to measure p95 latency and RPS before launching.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "perf/optimization.py — Eager Loading, Redis Cache-Aside & ORJSONResponse",
        lang: "python",
        code: `import json
from fastapi import Depends, FastAPI
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import ORJSONResponse
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

app = FastAPI(default_response_class=ORJSONResponse)
app.add_middleware(GZipMiddleware, minimum_size=1000)


@app.get("/authors-with-books")
async def list_authors_fast(db: AsyncSession = Depends(get_async_db)):
    # Fixes N+1: executes 2 fast SQL queries total regardless of how many authors exist
    stmt = select(Author).options(selectinload(Author.books)).limit(50)
    authors = (await db.scalars(stmt)).all()
    return authors


@app.get("/leaderboard")
async def get_leaderboard(redis_client=Depends(get_redis), db: AsyncSession = Depends(get_async_db)):
    cache_key = "leaderboard:top10"
    cached = await redis_client.get(cache_key)
    if cached:
        return json.loads(cached)

    rows = (await db.scalars(select(Student).order_by(Student.gpa.desc()).limit(10))).all()
    data = [{"id": s.id, "name": s.full_name, "gpa": s.gpa} for s in rows]
    await redis_client.setex(cache_key, 60, json.dumps(data))  # 60s TTL
    return data`
      }
    ],
    lineByLine: [
      { code: "default_response_class=ORJSONResponse", explanation: "Replaces stdlib json with Rust/C-backed orjson globally across all endpoints." },
      { code: "GZipMiddleware(minimum_size=1000)", explanation: "Compresses responses >= 1 KB to cut network transfer time." },
      { code: "options(selectinload(Author.books))", explanation: "Eager-loads related rows in one batched IN query—critical in async SQLAlchemy where lazy loading raises MissingGreenlet." },
      { code: "await redis_client.setex(cache_key, 60, ...)", explanation: "Caches expensive query results with an automatic 60-second expiration." }
    ],
    commonMistakes: [
      "Assuming async automatically makes a slow unindexed SQL query fast—async only helps concurrency, not single-query DB scan speed (add indexes!).",
      "Caching user-specific private data under a shared key without including <code>user_id</code> in the Redis key."
    ],
    bestPractices: [
      "Run <code>EXPLAIN ANALYZE</code> in PostgreSQL on slow queries and add B-tree/GIN indexes on frequent <code>WHERE</code> and <code>ORDER BY</code> columns.",
      "Benchmark realistic concurrent traffic with <strong>Locust</strong> or <strong>k6</strong> and track p95/p99 latency."
    ],
    relatedConcepts: [
      { id: "module-7-database", label: "Module 7: Connection Pooling & Indexes" },
      { id: "module-24-logging", label: "Module 24: Monitoring & Observability" }
    ],
    interviewQuestions: [
      {
        q: "What is the N+1 query problem in SQLAlchemy and how do you solve it?",
        a: "Fetching N parent records in 1 query and then triggering N extra queries when iterating over parent.children (lazy loading). Solve it with eager loading: selectinload() (for collections) or joinedload() (for many-to-one).",
        followUp: "Why does lazy loading fail immediately in AsyncSession? (Async SQLAlchemy forbids implicit synchronous I/O during attribute access and raises MissingGreenlet.)"
      }
    ],
    exercises: [
      {
        id: "ex-m20-1",
        difficulty: "Medium",
        title: "Keyset (Cursor) Pagination Endpoint",
        prompt: "Implement GET /feed?cursor=0&limit=20 using WHERE id > cursor ORDER BY id ASC LIMIT 20 and return next_cursor instead of slow OFFSET pagination.",
        hint: "Return {'items': rows, 'next_cursor': rows[-1].id if rows else None}."
      }
    ]
  }
];
