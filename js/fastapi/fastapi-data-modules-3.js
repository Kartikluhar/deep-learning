/**
 * MLForge FastAPI Curriculum — Modules 15 to 20 (Rewritten in Simple English)
 * Covers: External APIs & Webhooks, WebSockets & SSE, OpenAPI Docs,
 * Pytest Testing, API Security Best Practices, and Performance Optimization.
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
    summary: "Learn how your FastAPI app calls other APIs (like Stripe or OpenAI) safely using HTTPX, timeouts, and retries—and how to verify incoming Webhooks so strangers cannot send fake events.",
    checklist: [
      "Use httpx.AsyncClient instead of requests in async FastAPI endpoints",
      "Always set timeouts and retry temporary errors (429, 502, 503)",
      "Send API keys and Bearer headers cleanly",
      "Check Webhook HMAC signatures safely using hmac.compare_digest()"
    ],
    whatIsIt: `
      <p><strong>External API Integration</strong> means two things: (1) your FastAPI app calling another company's API (like Stripe for payments or OpenAI for AI answers), and (2) receiving <strong>Webhooks</strong>—automatic messages those services send to your server when something happens.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Don't Freeze Your Server:</strong> If a third-party server goes down and you forget a <strong>timeout</strong>, your users sit waiting forever.</li>
        <li><strong>Retry Temporary Glitches:</strong> Sometimes an outside API fails for half a second (503) or says "slow down" (429). Retrying 2–3 times fixes it automatically.</li>
        <li><strong>Block Fake Webhooks:</strong> Anyone on the internet can POST fake JSON to your <code>/webhooks/stripe</code> URL saying "Order Paid!" Checking the secret <strong>HMAC signature</strong> proves the message truly came from Stripe or GitHub.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Phone Call vs Doorbell Seal Example:</strong><br>
        • Calling an external API with <code>httpx</code> and a <strong>timeout</strong> is like calling a delivery shop: if nobody picks up in 5 seconds, hang up and try again instead of holding the phone for an hour.<br>
        • A <strong>Webhook</strong> is the opposite: instead of calling them repeatedly, you give them your address so they ring your doorbell when the package arrives—and they stamp the letter with a secret wax seal (<strong>HMAC signature</strong>) so pranksters can't fake a delivery!
      </div>
    `,
    howItWorks: `
      <p><strong>Calling Out (HTTPX):</strong> Create an <code>httpx.AsyncClient</code> with explicit connect/read timeouts. Send your API key in headers, check status codes, and retry only temporary 429/5xx errors with short waits (0.5s, 1s, 2s).</p>
      <p><strong>Receiving Webhooks:</strong> Read the raw request bytes (<code>await request.body()</code>), compute a SHA-256 hash using your shared webhook secret, and compare it against the provider's header using <code>hmac.compare_digest()</code>.</p>
    `,
    subtopicsHtml: `
      <h3><code>requests</code> vs <code>httpx</code></h3>
      <ul>
        <li><strong><code>requests</code>:</strong> Sync only. If you put it inside <code>async def</code>, it freezes the Event Loop.</li>
        <li><strong><code>httpx</code>:</strong> Looks almost identical to <code>requests</code>, works with <code>async</code>/<code>await</code>, supports timeouts and HTTP/2, and is built right into FastAPI's <code>TestClient</code>.</li>
      </ul>
    `,
    intro: "Let's write a helper that calls an external API with timeouts and automatic retries, plus a secure GitHub/Stripe webhook endpoint.",
    codeExamples: [
      {
        goal: "Call an external API safely with timeouts & retries, and verify an incoming webhook's HMAC signature.",
        label: "integrations/client_and_webhook.py",
        lang: "python",
        code: `import asyncio
import hashlib
import hmac
import httpx
from fastapi import APIRouter, Header, HTTPException, Request

router = APIRouter(prefix="/integrations", tags=["External APIs"])
WEBHOOK_SECRET = b"my_shared_webhook_secret"


async def fetch_with_retry(client: httpx.AsyncClient, url: str, api_key: str, retries: int = 3) -> dict:
    for attempt in range(retries):
        try:
            res = await client.get(
                url,
                headers={"Authorization": f"Bearer {api_key}"},
                timeout=httpx.Timeout(connect=2.0, read=5.0, write=5.0, pool=2.0),
            )
            # Retry only temporary rate-limit or server errors
            if res.status_code in {429, 502, 503, 504} and attempt < retries - 1:
                await asyncio.sleep(0.5 * (2 ** attempt))
                continue
            res.raise_for_status()
            return res.json()
        except httpx.TimeoutException:
            if attempt == retries - 1:
                raise HTTPException(status_code=504, detail="External API timed out")
            await asyncio.sleep(0.5 * (2 ** attempt))
    raise HTTPException(status_code=502, detail="External API failed")


@router.post("/webhooks/github")
async def github_webhook(request: Request, x_hub_signature_256: str = Header(...)):
    # Always read EXACT raw bytes before parsing JSON!
    raw_bytes = await request.body()
    expected_sig = "sha256=" + hmac.new(WEBHOOK_SECRET, raw_bytes, hashlib.sha256).hexdigest()

    # Safe constant-time check
    if not hmac.compare_digest(expected_sig, x_hub_signature_256):
        raise HTTPException(status_code=401, detail="Fake or invalid webhook signature")

    event = await request.json()
    return {"received": True, "action": event.get("action")}`,
        method: "POST",
        url: "http://127.0.0.1:8000/integrations/webhooks/github",
        statusCode: "200 OK (or 401 if signature fails)",
        output: `{
  "received": true,
  "action": "opened"
}`
      }
    ],
    flowSummary: "GitHub sends POST to /webhooks/github -> FastAPI reads raw body bytes -> computes expected SHA-256 HMAC using WEBHOOK_SECRET -> compares safely with X-Hub-Signature-256 -> only runs event logic if signature matches.",
    lineByLine: [
      { code: "httpx.Timeout(connect=2.0, read=5.0, ...)", explanation: "Limits how long we wait to connect and read so slow third-party servers never freeze us." },
      { code: "await asyncio.sleep(0.5 * (2 ** attempt))", explanation: "Waits 0.5s, then 1s, then 2s between retries (called exponential backoff)." },
      { code: "raw_bytes = await request.body()", explanation: "Gets the exact raw bytes sent over the network, required for matching signatures." },
      { code: "hmac.compare_digest(expected_sig, header)", explanation: "Compares two secret signatures safely without leaking timing clues." }
    ],
    realWorldUseCase: "Payment confirmations (Stripe), shipping updates, AI API calls, weather/currency lookups, and GitHub push automations.",
    commonMistakes: [
      "Accepting a Pydantic model on a webhook route and converting it back to JSON to check the signature—tiny spacing changes break the HMAC hash! Always hash <code>await request.body()</code>.",
      "Retrying <code>400 Bad Request</code> or <code>401 Wrong API Key</code> errors—those won't fix themselves on retry."
    ],
    bestPractices: [
      "Create one shared <code>httpx.AsyncClient</code> at app startup (in <code>lifespan</code>) so connections are reused.",
      "Save processed webhook event IDs so if a provider accidentally sends the same webhook twice, you don't charge or email a customer twice."
    ],
    quickRevision: [
      "Use <code>httpx.AsyncClient</code> with timeouts in async FastAPI apps.",
      "Retry only temporary network/5xx/429 errors, never 400/401 errors.",
      "Always verify Webhook signatures using raw <code>await request.body()</code> and <code>hmac.compare_digest()</code>."
    ],
    relatedConcepts: [
      { id: "module-14-async", label: "Module 14: Async FastAPI" },
      { id: "module-21-advanced", label: "Module 21: Sharing HTTPX Client in Lifespan" }
    ],
    interviewQuestions: [
      {
        q: "Why do we read raw request.body() bytes instead of a Pydantic model when verifying a webhook?",
        a: "Providers sign the exact raw bytes they sent. If FastAPI parses JSON into a Pydantic object and turns it back into text, spacing or key order changes and the signature won't match.",
        followUp: "Why use hmac.compare_digest() instead of ==? (Normal == stops at the first wrong character, which can leak timing clues; compare_digest always takes the same time.)"
      }
    ],
    exercises: [
      {
        id: "ex-m15-1",
        difficulty: "Medium",
        title: "Weather API Proxy",
        prompt: "Create GET /weather/{city} using httpx.AsyncClient with a 3-second timeout. Return 504 if it times out.",
        hint: "Catch httpx.TimeoutException and raise HTTPException(status_code=504, detail='Timed out')."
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
    summary: "Learn how live two-way WebSockets work, how to build a chat room with ConnectionManager, how to check tokens on WebSocket connect, how Redis Pub/Sub scales across servers, and when to use SSE instead.",
    checklist: [
      "Compare WebSockets vs Server-Sent Events (SSE) vs Polling",
      "Accept WebSocket connections, send/receive messages, and handle disconnects",
      "Build a ConnectionManager for chat rooms and broadcasts",
      "Scale WebSockets across multiple server workers using Redis Pub/Sub"
    ],
    whatIsIt: `
      <p>Normal HTTP works like walkie-talkies where the server can only speak when the client asks first. A <strong>WebSocket</strong> opens a permanent two-way tunnel so the server and browser can send messages to each other anytime, instantly.</p>
      <p><strong>SSE (Server-Sent Events)</strong> is a simpler one-way live stream over normal HTTP where only the server pushes updates to the browser (like ChatGPT typing word by word).</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Instant Live Updates:</strong> Chat apps, live sports scores, stock prices, and multiplayer apps cannot wait for the user to hit Refresh.</li>
        <li><strong>Much Faster Than Polling:</strong> Repeatedly asking the server "Any new messages?" every 2 seconds wastes huge battery and server CPU.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Pizza Shop Communication Example:</strong><br>
        • <strong>Polling:</strong> You call the pizza shop every 30 seconds asking "Is my pizza ready?" (annoying &amp; wasteful).<br>
        • <strong>SSE (1-Way Stream):</strong> The pizza shop texts your phone live updates: "In oven... Out for delivery!" (only they send updates to you).<br>
        • <strong>WebSocket (2-Way Tunnel):</strong> You and the chef stay on an open phone call where both of you can talk anytime!
      </div>
    `,
    howItWorks: `
      <p>Step-by-step WebSocket flow:</p>
      <ol>
        <li>The browser sends a special HTTP upgrade request (called the <strong>WebSocket Handshake</strong>) to <code>ws://...</code>.</li>
        <li>Your FastAPI <code>@router.websocket("/ws/{room}")</code> route checks the auth token, then calls <code>await websocket.accept()</code>.</li>
        <li>A <code>ConnectionManager</code> stores active sockets in a room list. Inside a <code>while True:</code> loop, FastAPI waits for <code>await websocket.receive_text()</code> and broadcasts messages to everyone in that room.</li>
        <li>When a user closes their browser tab, FastAPI raises <code>WebSocketDisconnect</code> so we remove them cleanly.</li>
        <li><strong>Scaling to Multiple Workers:</strong> If you run 4 Uvicorn workers, User A (on Worker 1) and User B (on Worker 2) are in different Python processes! Connect all workers to <strong>Redis Pub/Sub</strong> so when Worker 1 publishes a chat message to Redis, all 4 workers receive it and forward it to their connected browsers.</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3>WebSockets vs SSE vs Polling</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Tool</th><th>Direction</th><th>Best Used For</th></tr></thead>
          <tbody>
            <tr><td><strong>WebSockets</strong></td><td>Two-Way (Client &lt;-&gt; Server)</td><td>Live chat rooms, multiplayer games, shared whiteboards</td></tr>
            <tr><td><strong>SSE (Server-Sent Events)</strong></td><td>One-Way (Server -&gt; Client)</td><td>AI/LLM word-by-word replies, live notifications, progress bars</td></tr>
            <tr><td><strong>Polling</strong></td><td>Client keeps asking</td><td>Simple background status checks every 30 seconds</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "Let's build a simple room-based WebSocket chat with token checking and a live SSE notification stream.",
    codeExamples: [
      {
        goal: "Manage multiple users in chat rooms via ConnectionManager, check a token on connect, and stream SSE notifications.",
        label: "routers/realtime.py",
        lang: "python",
        code: `import asyncio
from fastapi import APIRouter, Query, WebSocket, WebSocketDisconnect, status
from fastapi.responses import StreamingResponse

router = APIRouter(tags=["Real-Time"])


class ConnectionManager:
    def __init__(self):
        # Keeps a list of connected sockets per room name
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
async def chat_room(websocket: WebSocket, room: str, token: str = Query(...)):
    # Check auth token before accepting connection
    if token != "valid-demo-token":
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    await manager.connect(room, websocket)
    try:
        while True:
            text = await websocket.receive_text()
            await manager.broadcast(room, f"[{room}] {text}")
    except WebSocketDisconnect:
        manager.disconnect(room, websocket)
        await manager.broadcast(room, "Someone left the room")


@router.get("/sse/alerts")
async def sse_alerts():
    async def event_stream():
        for i in range(1, 4):
            # SSE format requires "data: ..." followed by two newlines
            yield f"data: Alert #{i}\\n\\n"
            await asyncio.sleep(1)

    return StreamingResponse(event_stream(), media_type="text/event-stream")`,
        method: "WS",
        url: "ws://127.0.0.1:8000/ws/chat/general?token=valid-demo-token",
        statusCode: "101 Switching Protocols",
        output: `[general] Hello everyone!`
      }
    ],
    flowSummary: "Browser opens ws://.../ws/chat/general -> chat_room verifies token -> await ws.accept() upgrades connection -> waits for messages -> broadcasts every incoming message to all sockets in that room -> cleans up on WebSocketDisconnect.",
    lineByLine: [
      { code: "await ws.accept()", explanation: "Completes the WebSocket handshake so live messages can start flowing." },
      { code: "status.WS_1008_POLICY_VIOLATION", explanation: "Closes the socket cleanly if the auth token is missing or invalid." },
      { code: "except WebSocketDisconnect:", explanation: "Runs automatically when a user closes the tab so dead connections are removed." },
      { code: "yield f'data: Alert #{i}\\n\\n'", explanation: "Standard SSE message format that browsers read automatically with EventSource." }
    ],
    realWorldUseCase: "Live team chat, real-time stock/crypto dashboards, multiplayer collaboration, and streaming AI chatbot replies with SSE.",
    commonMistakes: [
      "Thinking an in-memory Python list works across 4 server workers—Worker 1 cannot talk to Worker 2's sockets without Redis Pub/Sub!",
      "Forgetting to wrap <code>ws.send_text()</code> in <code>try/except</code>, causing one closed tab to crash broadcasts for everyone else."
    ],
    bestPractices: [
      "Use <strong>SSE</strong> when only the server sends updates (like AI token streaming)—it is simpler and works smoothly over standard HTTP.",
      "Use <strong>Redis Pub/Sub</strong> whenever running multiple FastAPI workers with WebSockets."
    ],
    quickRevision: [
      "WebSockets provide two-way live communication after an HTTP 101 upgrade.",
      "Use a <code>ConnectionManager</code> to track active users and broadcast messages.",
      "Always handle <code>WebSocketDisconnect</code> to avoid memory leaks.",
      "Use <strong>Redis Pub/Sub</strong> to share WebSocket messages across multiple server workers."
    ],
    relatedConcepts: [
      { id: "module-25-microservices", label: "Module 25: Redis Pub/Sub & Events" },
      { id: "module-26-ml", label: "Module 26: AI Serving & Streaming" }
    ],
    interviewQuestions: [
      {
        q: "How do you scale FastAPI WebSockets when running multiple server workers or containers?",
        a: "Keep local sockets on each worker, and connect all workers to a central Redis Pub/Sub channel. When Worker A gets a message, it publishes to Redis, and every worker forwards that Redis message to its local sockets.",
        followUp: "When is SSE better than WebSockets? (When you only need server-to-client streaming, like AI chat responses or notification feeds.)"
      }
    ],
    exercises: [
      {
        id: "ex-m16-1",
        difficulty: "Medium",
        title: "JSON Chat Room",
        prompt: "Update chat_room to receive JSON ({'user': ..., 'text': ...}) using receive_json() and broadcast JSON to everyone in the room.",
        hint: "Use data = await websocket.receive_json() and await ws.send_json(data)."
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
    summary: "Learn how FastAPI builds interactive Swagger UI (/docs) and ReDoc (/redoc) pages from your code, how to add examples and error docs, and how to hide internal endpoints.",
    checklist: [
      "Understand what OpenAPI, Swagger UI (/docs), and ReDoc (/redoc) are",
      "Add app title, description, version, and tag descriptions",
      "Show realistic sample JSON in Swagger UI using json_schema_extra",
      "Document error codes (404, 409) and hide private routes with include_in_schema=False"
    ],
    whatIsIt: `
      <p><strong>OpenAPI</strong> is a universal blueprint format (a JSON file at <code>/openapi.json</code>) that lists every URL, input field, and output field in your API.</p>
      <p>FastAPI creates this blueprint automatically from your Python type hints and shows it on two built-in web pages: <strong>Swagger UI</strong> (<code>/docs</code>, where you can click "Try it out") and <strong>ReDoc</strong> (<code>/redoc</code>, a clean reading guide).</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Never Outdated:</strong> Because docs come straight from your live Python code, adding a new field updates <code>/docs</code> right away.</li>
        <li><strong>Easy Frontend Teamwork:</strong> Frontend developers can read <code>/docs</code> or even auto-generate TypeScript client code directly from <code>/openapi.json</code>.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Smart Restaurant Menu Example:</strong><br>
        Instead of printing paper menus that become wrong every time a recipe changes, FastAPI reads your kitchen recipes directly and builds an interactive tablet menu (<code>/docs</code>) where guests can even place test orders!
      </div>
    `,
    howItWorks: `
      <p>When FastAPI starts, it scans every route decorator, Pydantic schema, docstring, and <code>Depends()</code> security rule. It builds one OpenAPI JSON schema, serves Swagger UI at <code>/docs</code>, and serves ReDoc at <code>/redoc</code>. You can enrich this page using descriptions, examples, <code>responses={404: ...}</code>, or hide sensitive routes with <code>include_in_schema=False</code>.</p>
    `,
    intro: "Let's customize FastAPI's title, tag descriptions, sample request JSON, 404 error documentation, and hide an internal debug route.",
    codeExamples: [
      {
        goal: "Add tag descriptions, sample request JSON, 404 docs, and hide an internal route.",
        label: "docs_config.py",
        lang: "python",
        code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, ConfigDict, Field

tags_info = [
    {"name": "Students", "description": "Create, update, and search student records."},
]

app = FastAPI(
    title="ML Forge Student API",
    summary="Simple API to manage students",
    version="1.0.0",
    openapi_tags=tags_info,
    # Tip: In private production apps, you can turn off docs with docs_url=None
)


class ErrorResponse(BaseModel):
    detail: str


class StudentInput(BaseModel):
    # Shows realistic sample JSON in Swagger UI
    model_config = ConfigDict(
        json_schema_extra={"examples": [{"name": "Aisha Patel", "gpa": 3.85}]}
    )
    name: str = Field(min_length=2)
    gpa: float = Field(ge=0.0, le=4.0)


@app.post(
    "/students/{student_id}",
    tags=["Students"],
    summary="Update a student",
    responses={
        404: {"model": ErrorResponse, "description": "Student not found"},
    },
)
async def update_student(student_id: int, body: StudentInput):
    """Update a student's name and GPA (supports **Markdown** in docs!)."""
    if student_id == 0:
        raise HTTPException(status_code=404, detail="Student not found")
    return {"id": student_id, **body.model_dump()}


@app.get("/internal/metrics", include_in_schema=False)
async def secret_metrics():
    return {"uptime": "99.9%"}`,
        method: "GET",
        url: "http://127.0.0.1:8000/docs",
        statusCode: "200 OK (Interactive Swagger UI Page)",
        output: `Swagger UI displays 'Students' group, sample JSON {"name": "Aisha Patel", "gpa": 3.85}, 404 schema, and hides /internal/metrics.`
      }
    ],
    flowSummary: "FastAPI reads StudentInput's json_schema_extra, the function docstring, and responses={404: ...} -> puts them into /openapi.json -> Swagger UI displays them nicely at /docs.",
    lineByLine: [
      { code: "openapi_tags=tags_info", explanation: "Adds helpful group titles and descriptions in Swagger UI." },
      { code: "json_schema_extra={'examples': [...]}", explanation: "Pre-fills realistic example values in Swagger's 'Try it out' box." },
      { code: "responses={404: {'model': ErrorResponse}}", explanation: "Shows callers what error JSON looks like if a student isn't found." },
      { code: "include_in_schema=False", explanation: "Hides internal routes from /docs while keeping the URL working." }
    ],
    realWorldUseCase: "Public partner APIs use rich OpenAPI examples so external developers integrate in minutes, while private admin APIs turn off public docs using <code>docs_url=None</code>.",
    commonMistakes: [
      "Putting real passwords or real customer emails inside schema <code>examples</code>—remember <code>/openapi.json</code> is public!",
      "Leaving public Swagger docs enabled on private internal admin APIs without checking your company's security policy."
    ],
    bestPractices: [
      "Write clear 1-line <code>summary</code> text and short Markdown docstrings on key routes.",
      "Disable <code>docs_url</code> and <code>redoc_url</code> in production if your API is private."
    ],
    quickRevision: [
      "FastAPI builds <code>/openapi.json</code>, Swagger UI (<code>/docs</code>), and ReDoc (<code>/redoc</code>) automatically.",
      "Use <code>json_schema_extra</code> for sample payloads and <code>responses={}</code> to document errors.",
      "Use <code>include_in_schema=False</code> to hide individual internal routes."
    ],
    relatedConcepts: [
      { id: "module-3-routing", label: "Module 3: Route Tags & Descriptions" },
      { id: "module-21-advanced", label: "Module 21: Customizing OpenAPI" }
    ],
    interviewQuestions: [
      {
        q: "How can you hide a single endpoint or turn off Swagger docs completely?",
        a: "Pass include_in_schema=False on a route decorator to hide one route. Pass docs_url=None, redoc_url=None, openapi_url=None to FastAPI() to turn off docs completely.",
        followUp: "Where does FastAPI serve the raw OpenAPI schema? (At /openapi.json by default.)"
      }
    ],
    exercises: [
      {
        id: "ex-m17-1",
        difficulty: "Easy",
        title: "Add Examples & 404 Docs",
        prompt: "Add a realistic JSON example to a BookCreate schema and document a 404 response on GET /books/{book_id}.",
        hint: "Use model_config = ConfigDict(json_schema_extra={'examples': [...]}) and responses={404: ...}."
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
    summary: "Learn how to write fast automated tests using pytest, TestClient, and httpx.AsyncClient—including isolated test databases, dependency_overrides, mocking external APIs, and a full test suite for the Student Management API.",
    checklist: [
      "Know the difference between Unit Tests and Integration Tests",
      "Test GET, POST, PATCH, DELETE, and 422 validation errors with TestClient",
      "Swap real databases and login dependencies using app.dependency_overrides",
      "Run async tests with httpx.AsyncClient and mock external HTTP calls"
    ],
    whatIsIt: `
      <p><strong>API Testing</strong> means writing small Python test functions (using <strong>pytest</strong>) that automatically call your FastAPI routes and check that they return the exact right status code and JSON.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Catch Bugs Early:</strong> Manually clicking buttons in <code>/docs</code> after every small edit takes forever and misses hidden bugs. Pytest checks 50 endpoints in under 1 second!</li>
        <li><strong>Safe Refactoring:</strong> You can clean up database code confidently because tests warn you immediately if anything breaks.</li>
        <li><strong>No Live Server Needed:</strong> <code>TestClient</code> calls your FastAPI app directly inside Python memory—you don't even have to start Uvicorn!</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Car Crash-Test Lab Example:</strong><br>
        Before putting real families into a new car (<strong>Production</strong>), engineers test it inside a safe crash-test lab using dummies (<strong>Fake Test Database &amp; <code>dependency_overrides</code></strong>). If an airbag fails, they catch it in the lab, never on the highway!
      </div>
    `,
    howItWorks: `
      <p>How a FastAPI test works step by step:</p>
      <ol>
        <li>A pytest <strong>fixture</strong> creates a clean temporary test database (like in-memory SQLite) before the test runs.</li>
        <li>It uses <code>app.dependency_overrides[get_db] = override_get_db</code> so FastAPI talks to the temporary test database instead of your real database.</li>
        <li>It opens <code>with TestClient(app) as client:</code> and sends <code>client.post(...)</code>, <code>client.get(...)</code>, <code>client.patch(...)</code>, and <code>client.delete(...)</code>.</li>
        <li>After the test finishes, it clears overrides and wipes the test database so the next test starts fresh!</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3>Unit Tests vs Integration Tests</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Type</th><th>What It Tests</th><th>Example</th></tr></thead>
          <tbody>
            <tr><td><strong>Unit Test</strong></td><td>One small helper function by itself</td><td>Testing <code>hash_password()</code> or a discount math helper</td></tr>
            <tr><td><strong>Integration Test</strong></td><td>A full HTTP request through Router + Pydantic + Test DB</td><td>Calling <code>POST /students/</code> via <code>TestClient</code> and checking 201 + DB row</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "Let's write a complete pytest test suite for our Module 8 Student Management API, plus an async test with httpx.AsyncClient.",
    codeExamples: [
      {
        goal: "Test Create, Search/Pagination, PATCH, DELETE, 422 validation errors, and async routes safely.",
        label: "tests/test_students.py — Complete Student API Test Suite",
        lang: "python",
        code: `import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

# Create a temporary in-memory SQLite database just for tests
engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestSessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


@pytest.fixture(name="client")
def client_fixture():
    Base.metadata.create_all(bind=engine)

    def override_get_db():
        db = TestSessionLocal()
        try:
            yield db
        finally:
            db.close()

    # Swap real DB for our test DB
    app.dependency_overrides[get_db] = override_get_db

    # "with" ensures FastAPI lifespan startup/shutdown runs properly
    with TestClient(app) as c:
        yield c

    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=engine)


def test_student_crud_flow(client: TestClient):
    # 1. Create (POST)
    create_res = client.post(
        "/students/",
        json={"full_name": "Sara Khan", "email": "sara@uni.edu", "major": "CS", "gpa": 3.9},
    )
    assert create_res.status_code == 201
    sid = create_res.json()["id"]

    # 2. Search & Pagination (GET)
    list_res = client.get("/students/?q=sara&page=1&size=5")
    assert list_res.status_code == 200
    assert list_res.json()["total"] == 1

    # 3. Partial Update (PATCH)
    patch_res = client.patch(f"/students/{sid}", json={"gpa": 3.95})
    assert patch_res.status_code == 200
    assert patch_res.json()["gpa"] == 3.95

    # 4. Delete (DELETE)
    del_res = client.delete(f"/students/{sid}")
    assert del_res.status_code == 204


def test_invalid_student_returns_422(client: TestClient):
    res = client.post("/students/", json={"full_name": "A", "email": "bad-email", "gpa": 9.9})
    assert res.status_code == 422


# Async endpoint test using httpx.AsyncClient
@pytest.mark.anyio
async def test_async_health():
    from httpx import ASGITransport, AsyncClient
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        res = await ac.get("/health")
        assert res.status_code == 200`,
        input: "pytest -v --cov=app",
        output: `tests/test_students.py::test_student_crud_flow PASSED
tests/test_students.py::test_invalid_student_returns_422 PASSED
tests/test_students.py::test_async_health PASSED`,
        outputLang: "bash"
      }
    ],
    flowSummary: "Pytest runs client_fixture -> builds fresh SQLite tables -> overrides get_db -> TestClient sends POST/GET/PATCH/DELETE in memory -> assertions check status & JSON -> drops tables & clears overrides.",
    lineByLine: [
      { code: "poolclass=StaticPool", explanation: "Keeps the in-memory SQLite database alive across multiple requests during one test." },
      { code: "app.dependency_overrides[get_db] = override_get_db", explanation: "Replaces the real database dependency with our safe test database." },
      { code: "with TestClient(app) as c:", explanation: "Using 'with' runs FastAPI startup/shutdown hooks just like a real server." },
      { code: "app.dependency_overrides.clear()", explanation: "Cleans up overrides after each test so tests never interfere with each other." }
    ],
    realWorldUseCase: "Every serious company runs <code>pytest</code> automatically on GitHub Actions whenever a developer opens a Pull Request—blocking broken code from going live.",
    commonMistakes: [
      "Testing against your real development or production database! Always isolate tests with a temporary DB.",
      "Forgetting <code>with TestClient(app) as c:</code> when your app loads models or DB pools inside <code>lifespan</code>."
    ],
    bestPractices: [
      "Test both success cases (200/201/204) AND failure cases (401, 403, 404, 409, 422).",
      "Mock external paid APIs (like Stripe or OpenAI) using <code>respx</code> or <code>AsyncMock</code> so tests run fast offline."
    ],
    quickRevision: [
      "Use <code>pytest</code> + <code>TestClient</code> (or <code>httpx.AsyncClient</code> for async tests).",
      "Use <code>app.dependency_overrides</code> to swap databases and fake logged-in users.",
      "Always clear <code>dependency_overrides</code> after each test.",
      "Check test coverage with <code>pytest --cov=app</code>."
    ],
    relatedConcepts: [
      { id: "module-6-di", label: "Module 6: Dependency Overrides" },
      { id: "module-23-deployment", label: "Module 23: Running Pytest in GitHub Actions" }
    ],
    interviewQuestions: [
      {
        q: "How do you test a route that requires JWT authentication without logging in every time?",
        a: "Override the get_current_user dependency in your test using app.dependency_overrides[get_current_user] = lambda: {'email': 'test@app.com', 'role': 'admin'}, run TestClient assertions, and clear overrides afterward.",
        followUp: "Why use 'with TestClient(app) as client:'? (Because the context manager triggers FastAPI's lifespan startup and shutdown code.)"
      }
    ],
    exercises: [
      {
        id: "ex-m18-1",
        difficulty: "Medium",
        title: "Test Unauthorized & Forbidden Routes",
        prompt: "Write two pytest functions: one confirming GET /admin-only without a token returns 401, and one overriding get_current_user with role='user' confirming it returns 403.",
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
    summary: "Learn how hackers attack APIs and how to defend your FastAPI backend: stopping IDOR/BOLA, SQL injection, brute-force logins, leaked secrets, and unsafe file uploads.",
    checklist: [
      "Always check object ownership (stop BOLA/IDOR attacks)",
      "Never build SQL queries with Python f-strings",
      "Add rate limiting to protect login and public endpoints",
      "Keep secret keys in .env, use HTTPS, and scan packages with pip-audit"
    ],
    whatIsIt: `
      <p><strong>API Security</strong> means closing common doors hackers use to steal data, guess passwords, or crash your server—guided by the industry-standard <strong>OWASP API Security Top 10</strong> list.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Login Alone Is Not Enough:</strong> Even if User A is logged in, if they change <code>/orders/10</code> to <code>/orders/11</code> in the URL and see User B's order, your API has a major security hole (called <strong>BOLA</strong> or <strong>IDOR</strong>—the #1 API vulnerability!).</li>
        <li><strong>Stop Password Guessing:</strong> Without rate limiting, bots can try 10,000 passwords per second on <code>/auth/login</code>.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Hotel Room Keycard Example:</strong><br>
        Showing your ID at the front desk proves you are a hotel guest (<strong>Authentication</strong>).<br>
        Checking that your keycard opens <em>only Room 302</em> and NOT Room 305 is <strong>Object Ownership Security (preventing BOLA)</strong>!<br>
        And locking the keypad for 1 minute after 5 wrong PIN tries is <strong>Rate Limiting (preventing brute-force attacks)</strong>!
      </div>
    `,
    howItWorks: `
      <p>Good FastAPI security uses multiple safety layers:</p>
      <ol>
        <li><strong>Strict Input Rules:</strong> Pydantic schemas with <code>extra="forbid"</code> and length/number limits block weird payloads.</li>
        <li><strong>Ownership Filters in SQL:</strong> Always filter private records by <code>where(Order.id == order_id, Order.owner_id == current_user.id)</code>.</li>
        <li><strong>Safe SQL Queries:</strong> Always use SQLAlchemy ORM methods (<code>select(User).where(...)</code>)—never put user variables inside f-strings!</li>
        <li><strong>Rate Limiting:</strong> Count requests per IP/user in Redis (using libraries like <code>slowapi</code> or Nginx) and return <code>429 Too Many Requests</code> if someone spams.</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3>Common API Attacks &amp; FastAPI Fixes</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Attack Name</th><th>Mistake</th><th>Simple Fix</th></tr></thead>
          <tbody>
            <tr><td><strong>BOLA / IDOR</strong></td><td><code>db.get(Order, order_id)</code> (anyone can read any ID)</td><td>Check <code>Order.owner_id == user.id</code></td></tr>
            <tr><td><strong>SQL Injection</strong></td><td><code>text(f"... WHERE name='{q}'")</code></td><td>Use <code>select(User).where(User.name == q)</code></td></tr>
            <tr><td><strong>Brute Force</strong></td><td>Unlimited tries on <code>/login</code></td><td>Redis rate limit (e.g. max 5 tries/min)</td></tr>
            <tr><td><strong>XSS / CSRF</strong></td><td>Wildcard CORS + unsafe cookies</td><td>Strict CORS origins + <code>HttpOnly; SameSite=Lax</code></td></tr>
            <tr><td><strong>Leaked Secrets</strong></td><td>Putting <code>SECRET_KEY</code> in Git</td><td>Use <code>.env</code> / Cloud Secrets Manager</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "Let's see how to protect an order endpoint against BOLA (ownership check) and add a rate-limiter dependency.",
    codeExamples: [
      {
        goal: "Block spam requests with a rate-limit dependency and stop BOLA by checking owner_id in SQL.",
        label: "security/hardening.py",
        lang: "python",
        code: `import time
from fastapi import Depends, FastAPI, HTTPException, Request
from sqlalchemy import select
from sqlalchemy.orm import Session

app = FastAPI()

# Simple demo counter (use Redis in production with multiple workers!)
REQUEST_TIMES: dict[str, list[float]] = {}


def rate_limit(max_calls: int = 10, window_seconds: int = 60):
    def limiter(request: Request):
        ip = request.client.host if request.client else "unknown"
        now = time.time()
        recent = [t for t in REQUEST_TIMES.get(ip, []) if now - t < window_seconds]
        if len(recent) >= max_calls:
            raise HTTPException(
                status_code=429,
                detail="Too many requests. Please wait a minute.",
                headers={"Retry-After": str(window_seconds)},
            )
        recent.append(now)
        REQUEST_TIMES[ip] = recent
    return limiter


@app.get("/orders/{order_id}", dependencies=[Depends(rate_limit(30, 60))])
def get_my_order(
    order_id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    # Check BOTH order_id AND owner_id so User A cannot read User B's order!
    order = db.scalar(
        select(Order).where(Order.id == order_id, Order.owner_id == current_user["id"])
    )
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order`,
        method: "GET",
        url: "http://127.0.0.1:8000/orders/99 (owned by someone else)",
        statusCode: "404 Not Found",
        output: `{
  "detail": "Order not found"
}`
      }
    ],
    flowSummary: "Request enters rate_limit -> checks recent timestamps for this IP -> rejects with 429 if over limit -> get_current_user checks JWT -> SQL checks both id and owner_id -> returns 404 if user doesn't own that order.",
    lineByLine: [
      { code: "where(Order.id == order_id, Order.owner_id == current_user['id'])", explanation: "Ensures a logged-in user can ONLY view their own orders." },
      { code: "status_code=429 ... Retry-After", explanation: "Tells spammy clients to slow down and wait 60 seconds." }
    ],
    realWorldUseCase: "Banking, healthcare, e-commerce, and multi-tenant SaaS apps all enforce object ownership checks and Redis rate limits on every sensitive route.",
    commonMistakes: [
      "Using Python f-strings inside SQLAlchemy <code>text()</code>—this allows SQL injection hackers to dump your database!",
      "Using a plain Python dictionary for rate limiting in production with 4 workers (each worker has separate memory—use Redis)."
    ],
    bestPractices: [
      "Run <code>pip-audit</code> regularly to check if any installed Python library has known security flaws.",
      "Always run live APIs behind HTTPS and limit maximum file/request body sizes in Nginx."
    ],
    quickRevision: [
      "Always check resource ownership (<code>owner_id == current_user.id</code>) to prevent BOLA/IDOR.",
      "Never use Python f-strings inside SQL queries.",
      "Rate-limit login, signup, and password-reset endpoints using Redis.",
      "Keep secret keys out of Git and keep production error messages generic."
    ],
    relatedConcepts: [
      { id: "module-9-auth", label: "Module 9: JWT & Argon2 Passwords" },
      { id: "module-10-middleware", label: "Module 10: CORS & Security Headers" }
    ],
    interviewQuestions: [
      {
        q: "What is BOLA (Broken Object Level Authorization) and how do you stop it?",
        a: "BOLA happens when a logged-in user guesses another user's ID in the URL (like /invoices/55) and reads their data. Stop it by always checking owner_id == current_user.id in your database query.",
        followUp: "Does SQLAlchemy prevent SQL injection automatically? (Yes when using ORM select().where() or bound parameters, but NO if you put f-strings inside text().)"
      }
    ],
    exercises: [
      {
        id: "ex-m19-1",
        difficulty: "Medium",
        title: "Secure a Vulnerable Route",
        prompt: "A route runs text(f'SELECT * FROM notes WHERE id={note_id}'), skips owner check, and returns the note. Rewrite it safely using select(Note).where(...) and owner_id check.",
        hint: "Use select(Note).where(Note.id == note_id, Note.owner_id == user['id'])."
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
    summary: "Find and fix slow FastAPI endpoints: eliminate N+1 database queries with selectinload, add database indexes, cache frequent reads in Redis, use cursor pagination, ORJSONResponse, and GZip.",
    checklist: [
      "Understand and fix the N+1 query problem using selectinload",
      "Cache repeated database reads in Redis with an expiration time (TTL)",
      "Use ORJSONResponse and GZipMiddleware for faster, smaller JSON replies",
      "Know when to add database indexes and switch from OFFSET to Cursor pagination"
    ],
    whatIsIt: `
      <p><strong>Performance Optimization</strong> means finding why an API endpoint feels slow (usually slow database queries or missing caching) and making it respond in a few milliseconds even when thousands of users visit at once.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>FastAPI Is Already Fast:</strong> FastAPI adds under 1 millisecond of overhead. Almost every slow API is caused by talking to the database too many times (N+1 queries) or scanning huge unindexed tables.</li>
        <li><strong>Save Database Costs:</strong> Caching popular data in Redis cuts database work by 80%–95%!</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Grocery Shopping Example (N+1 Queries &amp; Caching):</strong><br>
        • An <strong>N+1 Query</strong> is driving to the grocery store 20 separate times—once for milk, once for bread, once for eggs. <strong>Eager Loading (<code>selectinload</code>)</strong> brings one shopping list and grabs everything in 2 quick steps!<br>
        • <strong>Redis Caching</strong> is keeping cold milk inside your kitchen fridge—so you grab it in 2 seconds without driving to the store at all!
      </div>
    `,
    howItWorks: `
      <p>Four biggest speed wins in FastAPI:</p>
      <ol>
        <li><strong>Fix N+1 Queries:</strong> When fetching 50 authors and their books, add <code>.options(selectinload(Author.books))</code> so SQLAlchemy loads all books in 1 batched SQL query instead of 50 extra queries.</li>
        <li><strong>Redis Cache-Aside:</strong> Check Redis first -> if found, return immediately! If not found, query PostgreSQL, save the JSON in Redis for 60 seconds (<code>setex</code>), and return it.</li>
        <li><strong>Faster JSON &amp; Compression:</strong> Use <code>ORJSONResponse</code> (built in Rust/C) and <code>GZipMiddleware</code> to shrink large JSON responses.</li>
        <li><strong>Cursor Pagination &amp; Indexes:</strong> Add SQL indexes on columns used in <code>WHERE</code>/<code>ORDER BY</code>, and use cursor pagination (<code>WHERE id &lt; last_id LIMIT 20</code>) instead of huge <code>OFFSET 100000</code>.</li>
      </ol>
    `,
    intro: "Let's load authors + books without N+1 queries using selectinload, add Redis caching, and enable ORJSONResponse + GZip compression.",
    codeExamples: [
      {
        goal: "Speed up database lists with selectinload, Redis caching, ORJSONResponse, and GZip.",
        label: "perf/optimization.py",
        lang: "python",
        code: `import json
from fastapi import Depends, FastAPI
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import ORJSONResponse
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

# Use ultra-fast ORJSONResponse by default across the app
app = FastAPI(default_response_class=ORJSONResponse)
# Compress responses larger than 1000 bytes
app.add_middleware(GZipMiddleware, minimum_size=1000)


@app.get("/authors-with-books")
async def get_authors_fast(db: AsyncSession = Depends(get_async_db)):
    # selectinload loads all books in 1 extra query instead of 50 separate queries!
    stmt = select(Author).options(selectinload(Author.books)).limit(50)
    authors = (await db.scalars(stmt)).all()
    return authors


@app.get("/leaderboard")
async def get_leaderboard(redis_client=Depends(get_redis), db: AsyncSession = Depends(get_async_db)):
    cache_key = "leaderboard:top10"

    # 1. Check Redis fridge first
    cached = await redis_client.get(cache_key)
    if cached:
        return json.loads(cached)

    # 2. Cache miss: query PostgreSQL once and save in Redis for 60 seconds
    rows = (await db.scalars(select(Student).order_by(Student.gpa.desc()).limit(10))).all()
    data = [{"id": s.id, "name": s.full_name, "gpa": s.gpa} for s in rows]
    await redis_client.setex(cache_key, 60, json.dumps(data))
    return data`,
        method: "GET",
        url: "http://127.0.0.1:8000/leaderboard",
        statusCode: "200 OK",
        output: `[{"id": 4, "name": "Sara Khan", "gpa": 3.98}]  # Served in ~1ms from Redis on repeat calls!`
      }
    ],
    flowSummary: "GET /leaderboard -> checks Redis for 'leaderboard:top10' -> if cached, returns in ~1ms -> if missing, queries Postgres once, stores result in Redis for 60s, and returns compressed ORJSON.",
    lineByLine: [
      { code: "default_response_class=ORJSONResponse", explanation: "Serializes big Python lists to JSON much faster than standard json." },
      { code: "GZipMiddleware(minimum_size=1000)", explanation: "Compresses responses over 1 KB so they travel faster over the internet." },
      { code: "options(selectinload(Author.books))", explanation: "Fixes N+1 queries by loading related items in one single batched query." },
      { code: "await redis_client.setex(cache_key, 60, ...)", explanation: "Saves the answer in Redis and automatically deletes it after 60 seconds." }
    ],
    realWorldUseCase: "High-traffic homepages, leaderboards, product catalogs, and analytics dashboards use Redis caching + <code>selectinload</code> + load testing (with <strong>Locust</strong> or <strong>k6</strong>) to handle thousands of users smoothly.",
    commonMistakes: [
      "Thinking <code>async def</code> makes a slow SQL query faster by itself—if a table lacks an index on <code>email</code>, Postgres still scans every row!",
      "Saving private user data in a shared Redis key without putting <code>user_id</code> in the key name."
    ],
    bestPractices: [
      "Test your API speed under load with <strong>Locust</strong> or <strong>k6</strong> before launching.",
      "Add indexes on columns you search or sort by often."
    ],
    quickRevision: [
      "Fix N+1 queries with SQLAlchemy's <code>selectinload()</code>.",
      "Cache repeated read-heavy queries in Redis with a TTL.",
      "Use <code>ORJSONResponse</code> and <code>GZipMiddleware</code> for large JSON replies.",
      "Use cursor pagination (<code>WHERE id &lt; last_id</code>) on huge tables."
    ],
    relatedConcepts: [
      { id: "module-7-database", label: "Module 7: Connection Pooling & Databases" },
      { id: "module-24-logging", label: "Module 24: Monitoring Latency" }
    ],
    interviewQuestions: [
      {
        q: "What is the N+1 query problem and how do you fix it in SQLAlchemy 2.0?",
        a: "It happens when you fetch N parent items (1 query) and then accidentally trigger N extra SQL queries inside a loop reading item.children. Fix it with select(Parent).options(selectinload(Parent.children)).",
        followUp: "How does Redis caching speed up FastAPI? (It keeps frequent answers in super-fast RAM so FastAPI skips querying the database on repeat requests.)"
      }
    ],
    exercises: [
      {
        id: "ex-m20-1",
        difficulty: "Medium",
        title: "Cursor Pagination Route",
        prompt: "Build GET /posts?cursor=0&limit=20 using WHERE Post.id > cursor ORDER BY Post.id ASC LIMIT 20, returning items and next_cursor.",
        hint: "Set next_cursor = items[-1].id if items else None."
      }
    ]
  }
];
