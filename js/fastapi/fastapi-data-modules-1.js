/**
 * MLForge FastAPI Curriculum — Modules 1 to 7 (Foundations, Routing, Pydantic v2, Responses, DI, Databases)
 * Modern FastAPI, Pydantic v2, SQLAlchemy 2.0, PostgreSQL, Alembic, MongoDB & Redis.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};
window.MLForge.fastapi.data = window.MLForge.fastapi.data || {};

MLForge.fastapi.data.modulesPart1 = [
  // =========================================================================
  // MODULE 1: INTRODUCTION TO FASTAPI
  // =========================================================================
  {
    id: "module-1-intro",
    moduleNumber: 1,
    title: "Introduction to FastAPI",
    phase: "Beginner",
    readTime: "18 min",
    summary: "Understand what FastAPI is, why companies adopt it over Flask/Django/Express, how Starlette, Pydantic, Uvicorn, and ASGI power it internally, and when to choose sync vs async APIs.",
    checklist: [
      "Understand FastAPI's core value proposition and features",
      "Compare FastAPI vs Django, Flask, DRF, and Node.js Express",
      "Distinguish ASGI vs WSGI and understand Uvicorn, Starlette, Pydantic",
      "Trace the HTTP request-response architecture and sync vs async execution"
    ],
    intro: "FastAPI is a modern, high-performance Python web framework built specifically for creating APIs using standard Python type hints. Because you already know Python, FastAPI lets you build production backends in a fraction of the time while automatically generating interactive API documentation.",
    whatIsIt: `
      <p><strong>FastAPI</strong> (created by Sebastián Ramírez in 2018) is an ASGI web framework for building REST APIs, microservices, WebSocket servers, and machine learning inference endpoints with Python 3.8+.</p>
      <p>Instead of writing separate code for routing, input validation, JSON serialization, and API documentation, you write standard Python type annotations once—and FastAPI handles all four automatically.</p>
    `,
    whyUseIt: `
      <p>Traditional Python frameworks forced developers to write repetitive boilerplate:</p>
      <ul>
        <li><strong>Automatic Validation:</strong> No manual <code>if not isinstance(...)</code> checks. Invalid data triggers a clear HTTP <code>422 Unprocessable Content</code> response.</li>
        <li><strong>Automatic Interactive Docs:</strong> Swagger UI (<code>/docs</code>) and ReDoc (<code>/redoc</code>) are generated live from your Python types.</li>
        <li><strong>High Performance:</strong> Benchmarks rival Node.js and Go because it runs on asynchronous ASGI (Starlette + Uvicorn) rather than blocking WSGI.</li>
        <li><strong>Editor Autocomplete & Fewer Bugs:</strong> Type hints catch mistakes before runtime in VS Code / PyCharm.</li>
      </ul>
    `,
    howItWorks: `
      <p>FastAPI is not built from scratch—it stands on the shoulders of two battle-tested libraries, served by an ASGI server:</p>
      <ul>
        <li><strong>Uvicorn (ASGI Server):</strong> Listens on TCP ports, parses raw HTTP bytes or WebSocket frames, and hands events to FastAPI via the ASGI protocol.</li>
        <li><strong>Starlette (Web Toolkit):</strong> Handles routing, middleware, WebSockets, background tasks, CORS, and static files.</li>
        <li><strong>Pydantic v2 (Data Engine):</strong> Written in Rust under the hood (<code>pydantic-core</code>), it validates incoming JSON, converts types, and serializes outgoing objects at C-like speed.</li>
      </ul>
    `,
    diagramId: "request-lifecycle",
    realWorldUseCase: "Netflix uses FastAPI for Dispatch (crisis management orchestration), Uber and Microsoft use it for internal ML/AI serving pipelines, and fintech startups use it to power high-throughput payment and KYC APIs.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Restaurant Kitchen Analogy:</strong> Think of <strong>WSGI (Flask/Django)</strong> as a waiter who takes one table's order, walks into the kitchen, stands completely frozen waiting for the chef to finish cooking, serves the dish, and only then walks to the next table. <strong>ASGI (FastAPI + Uvicorn)</strong> is an async waiter who drops off Table 1's ticket, immediately takes Table 2's order while Table 1's steak is grilling, and delivers whichever dish finishes first!
      </div>
    `,
    subtopicsHtml: `
      <h3>Framework Comparison: FastAPI vs Alternatives</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>FastAPI</th>
              <th>Flask</th>
              <th>Django + DRF</th>
              <th>Node.js Express</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Protocol</strong></td>
              <td>ASGI (Native Async + Sync)</td>
              <td>WSGI (Sync default)</td>
              <td>WSGI (ASGI partial)</td>
              <td>Event-loop Async JS</td>
            </tr>
            <tr>
              <td><strong>Validation</strong></td>
              <td>Built-in Pydantic v2</td>
              <td>Manual / Marshmallow</td>
              <td>DRF Serializers</td>
              <td>External (Zod / Joi)</td>
            </tr>
            <tr>
              <td><strong>API Docs</strong></td>
              <td>Auto OpenAPI / Swagger / ReDoc</td>
              <td>Plugins required</td>
              <td>drf-spectacular plugin</td>
              <td>Manual Swagger YAML</td>
            </tr>
            <tr>
              <td><strong>ORM / Admin</strong></td>
              <td>Bring your own (SQLAlchemy 2.0)</td>
              <td>Bring your own</td>
              <td>Built-in ORM &amp; Admin</td>
              <td>Prisma / TypeORM</td>
            </tr>
            <tr>
              <td><strong>Best For</strong></td>
              <td>APIs, Microservices, AI/ML serving</td>
              <td>Small scripts, legacy apps</td>
              <td>Monoliths needing Admin CMS</td>
              <td>JS/TS full-stack teams</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>WSGI vs ASGI &amp; Sync vs Async APIs</h3>
      <p><strong>WSGI (Web Server Gateway Interface)</strong> is synchronous: one worker thread processes one request from start to finish. While waiting on a database or external API, the thread sits idle.</p>
      <p><strong>ASGI (Asynchronous Server Gateway Interface)</strong> supports concurrent I/O via Python's <code>asyncio</code> event loop plus WebSockets and HTTP/2. In FastAPI, <code>async def</code> routes run directly on the event loop, while regular <code>def</code> routes safely run in an AnyIO worker threadpool so blocking code does not freeze other requests.</p>
      <h3>When Should We Use FastAPI?</h3>
      <ul>
        <li>Building REST or WebSocket APIs for web/mobile frontends.</li>
        <li>Serving Machine Learning, LLM, or RAG inference endpoints.</li>
        <li>Designing I/O-heavy microservices talking to Postgres, Redis, and third-party APIs.</li>
        <li><em>When NOT ideal:</em> If you need a server-rendered CMS with built-in admin dashboards out of the box, Django is often faster to ship.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "main.py — Your First FastAPI Endpoint",
        lang: "python",
        code: `from fastapi import FastAPI

app = FastAPI(title="ML Forge Intro API", version="1.0.0")


@app.get("/")
async def read_root() -> dict[str, str]:
    return {"message": "Welcome to FastAPI on ML Forge!"}


@app.get("/health")
def health_check() -> dict[str, str]:
    # Sync endpoints run in FastAPI's threadpool automatically
    return {"status": "healthy"}`,
        input: "GET http://127.0.0.1:8000/  |  Run: uvicorn main:app --reload",
        output: `{
  "message": "Welcome to FastAPI on ML Forge!"
}`
      }
    ],
    lineByLine: [
      { code: "from fastapi import FastAPI", explanation: "Imports the core FastAPI class (which inherits from Starlette)." },
      { code: 'app = FastAPI(title=..., version=...)', explanation: "Creates the ASGI application instance and configures OpenAPI metadata." },
      { code: '@app.get("/")', explanation: "Path operation decorator registering HTTP GET requests at the root path '/'." },
      { code: "async def read_root() -> dict[str, str]:", explanation: "Asynchronous handler running on Uvicorn's event loop with return type hint." },
      { code: "def health_check() -> dict[str, str]:", explanation: "Synchronous handler—FastAPI automatically dispatches it to a threadpool." }
    ],
    commonMistakes: [
      "Putting slow blocking calls (like <code>time.sleep(5)</code> or <code>requests.get()</code>) inside an <code>async def</code> function—this freezes the entire event loop for all users.",
      "Confusing FastAPI with a full-stack template monolith like Django; FastAPI focuses cleanly on APIs and expects you to pick your DB toolkit (e.g., SQLAlchemy 2.0)."
    ],
    bestPractices: [
      "Always declare explicit Python type hints on parameters and return values to unlock validation and OpenAPI docs.",
      "Use <code>async def</code> when awaiting async libraries (<code>httpx</code>, <code>asyncpg</code>) and plain <code>def</code> when calling blocking sync libraries (standard <code>pymongo</code>, CPU-heavy math)."
    ],
    relatedConcepts: [
      { id: "module-2-setup", label: "Module 2: Setup & Project Structure" },
      { id: "module-14-async", label: "Module 14: Async Programming in FastAPI" }
    ],
    interviewQuestions: [
      {
        q: "What is the difference between WSGI and ASGI, and why does FastAPI use ASGI?",
        a: "WSGI handles one synchronous request per thread and does not natively support WebSockets or async I/O. ASGI is an asynchronous specification supporting non-blocking I/O, WebSockets, and high concurrency via an event loop.",
        followUp: "Which library implements ASGI routing inside FastAPI? (Answer: Starlette, served by Uvicorn.)"
      },
      {
        q: "How does FastAPI achieve performance comparable to Node.js and Go?",
        a: "Through Starlette's fast ASGI routing, Uvicorn's uvloop/httptools event loop, and Pydantic v2's Rust-compiled validation engine (pydantic-core).",
        followUp: "Does FastAPI make CPU-bound Python code faster? (No—Python's GIL still applies to CPU work; use worker processes or multiprocessing for CPU-heavy tasks.)"
      }
    ],
    exercises: [
      {
        id: "ex-m1-1",
        difficulty: "Easy",
        title: "Inspect OpenAPI Docs",
        prompt: "Create a FastAPI app with two endpoints: GET /ping returning {'pong': True} and GET /info returning app name and Python version. Run Uvicorn and open /docs and /redoc.",
        hint: "Use uvicorn main:app --reload and visit http://127.0.0.1:8000/docs in your browser."
      }
    ]
  },

  // =========================================================================
  // MODULE 2: FASTAPI SETUP AND PROJECT STRUCTURE
  // =========================================================================
  {
    id: "module-2-setup",
    moduleNumber: 2,
    title: "FastAPI Setup and Project Structure",
    phase: "Beginner",
    readTime: "20 min",
    summary: "Install FastAPI and Uvicorn properly, configure host/port/reload, split growing apps with APIRouter, manage .env configuration with pydantic-settings, and organize small, medium, and production codebases.",
    checklist: [
      "Install fastapi[standard] or fastapi + uvicorn in a virtual environment",
      "Run Uvicorn with --reload, --host, and --port flags",
      "Split routes across modules using APIRouter",
      "Manage environment variables via pydantic-settings and dependencies via pyproject.toml"
    ],
    intro: "A single main.py file works great for learning, but real applications quickly grow to dozens of endpoints, database models, and authentication helpers. Setting up your environment and folder layout properly on day one saves painful refactoring later.",
    whatIsIt: `
      <p>FastAPI setup covers creating an isolated Python environment, installing the framework and ASGI server (Uvicorn), loading environment variables safely, and organizing code into modular packages using <code>APIRouter</code>.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Clean Separation:</strong> Routes, Pydantic schemas, database models, and business logic stay decoupled.</li>
        <li><strong>Team Scalability:</strong> Multiple engineers can edit <code>users/router.py</code> and <code>orders/router.py</code> without merge conflicts.</li>
        <li><strong>12-Factor Config:</strong> Secrets and database URLs live in <code>.env</code> files or cloud secrets, never hardcoded in Git.</li>
      </ul>
    `,
    howItWorks: `
      <p>FastAPI provides two ways to run in development: <code>fastapi dev app/main.py</code> (built into <code>fastapi[standard]</code>) or <code>uvicorn app.main:app --reload</code>. Both watch your files and restart the ASGI worker on save.</p>
      <p>To split routes across files, each feature module creates an <code>APIRouter</code> instance, and <code>main.py</code> attaches them via <code>app.include_router(...)</code>.</p>
    `,
    realWorldUseCase: "Every production SaaS backend separates <code>core/config.py</code>, <code>api/v1/endpoints/</code>, <code>schemas/</code>, <code>models/</code>, and <code>services/</code> so CI/CD, unit testing, and Docker builds stay fast and predictable.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Department Store Analogy:</strong> A single <code>main.py</code> file is a tiny corner kiosk where one clerk sells everything. Using <code>APIRouter</code> is like organizing a department store: Electronics, Groceries, and Clothing each have their own aisle (router module), while the store lobby (<code>main.py</code>) directs customers to the right department!
      </div>
    `,
    subtopicsHtml: `
      <h3>Small vs Medium vs Production Project Structures</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead>
            <tr><th>Scale</th><th>Recommended Structure</th><th>When to Use</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Small (Prototype)</strong></td>
              <td><code>main.py</code>, <code>models.py</code>, <code>schemas.py</code>, <code>requirements.txt</code></td>
              <td>Hackathons, single ML microservice, 1–5 endpoints</td>
            </tr>
            <tr>
              <td><strong>Medium (Team API)</strong></td>
              <td><code>app/main.py</code>, <code>app/routers/</code>, <code>app/schemas/</code>, <code>app/db.py</code>, <code>pyproject.toml</code></td>
              <td>Startups, 10–40 endpoints, multiple resource types</td>
            </tr>
            <tr>
              <td><strong>Production (Domain-Driven)</strong></td>
              <td><code>app/core/</code>, <code>app/api/v1/</code>, <code>app/services/</code>, <code>app/repositories/</code>, <code>alembic/</code>, <code>tests/</code>, <code>Dockerfile</code></td>
              <td>Enterprise backends, microservices, strict CI/CD &amp; testing</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "Terminal — Virtual Env & Installation",
        lang: "bash",
        code: `# Create and activate virtual environment
python -m venv .venv
source .venv/bin/activate   # Windows PowerShell: .venv\\Scripts\\Activate.ps1

# Install FastAPI with standard CLI/Uvicorn + pydantic-settings
pip install "fastapi[standard]" pydantic-settings

# Run development server with auto-reload on custom host/port
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload`,
        input: "Shell command in project root",
        output: `INFO:     Will watch for changes in these directories: ['/project']
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [4102] using StatReload`
      },
      {
        label: "app/core/config.py & app/main.py",
        lang: "python",
        code: `# app/core/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "ML Forge API"
    debug: bool = False
    database_url: str = "sqlite:///./dev.db"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()


# app/routers/items.py
from fastapi import APIRouter

router = APIRouter(prefix="/items", tags=["Items"])


@router.get("/")
async def list_items():
    return [{"id": 1, "name": "FastAPI Guide"}]


# app/main.py
from fastapi import FastAPI
from app.core.config import settings
from app.routers import items

app = FastAPI(title=settings.app_name, debug=settings.debug)
app.include_router(items.router, prefix="/api/v1")`
      },
      {
        label: "pyproject.toml — Modern Dependency Management",
        lang: "toml",
        code: `[project]
name = "mlforge-fastapi-service"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = [
    "fastapi[standard]>=0.115.0",
    "pydantic-settings>=2.6.0",
    "sqlalchemy>=2.0.35",
]

[project.optional-dependencies]
dev = ["pytest>=8.3.0", "httpx>=0.27.0", "ruff>=0.7.0"]`
      }
    ],
    lineByLine: [
      { code: "BaseSettings", explanation: "Automatically reads environment variables and .env files and validates their types." },
      { code: "SettingsConfigDict(env_file='.env')", explanation: "Pydantic v2 configuration telling BaseSettings where to load local env vars." },
      { code: "APIRouter(prefix='/items', tags=['Items'])", explanation: "Creates a modular sub-router grouping all /items endpoints under the 'Items' Swagger tag." },
      { code: "app.include_router(items.router, prefix='/api/v1')", explanation: "Mounts the items router so the full path becomes /api/v1/items/." }
    ],
    commonMistakes: [
      "Committing <code>.env</code> files containing database passwords or JWT secret keys to Git instead of adding <code>.env</code> to <code>.gitignore</code> and committing <code>.env.example</code>.",
      "Using <code>--reload</code> in production containers—file watchers consume CPU/memory and can crash under load."
    ],
    bestPractices: [
      "Use <code>pyproject.toml</code> (with <code>uv</code> or <code>pip</code>) and pin versions via lockfiles or <code>requirements.txt</code> for reproducible Docker builds.",
      "Centralize all environment variables inside one typed <code>Settings</code> object."
    ],
    relatedConcepts: [
      { id: "module-3-routing", label: "Module 3: Routing & HTTP Methods" },
      { id: "module-22-architecture", label: "Module 22: FastAPI Architecture & Patterns" }
    ],
    interviewQuestions: [
      {
        q: "How do you manage configuration across dev, staging, and production in FastAPI?",
        a: "Use pydantic-settings BaseSettings to read environment variables injected by Docker/Kubernetes/cloud providers, with an optional .env file for local development.",
        followUp: "Why use BaseSettings instead of os.getenv()? (BaseSettings fails fast on startup if a required secret is missing or has the wrong type.)"
      }
    ],
    exercises: [
      {
        id: "ex-m2-1",
        difficulty: "Easy",
        title: "Modularize with APIRouter",
        prompt: "Split a single-file app into app/main.py, app/core/config.py, and two routers: app/routers/users.py (/users) and app/routers/courses.py (/courses). Mount both under /api/v1.",
        hint: "Create an __init__.py inside app/ and app/routers/ so Python treats them as packages."
      }
    ]
  },

  // =========================================================================
  // MODULE 3: ROUTING AND HTTP METHODS
  // =========================================================================
  {
    id: "module-3-routing",
    moduleNumber: 3,
    title: "Routing and HTTP Methods",
    phase: "Beginner",
    readTime: "20 min",
    summary: "Master RESTful endpoints with GET, POST, PUT, PATCH, DELETE, typed path & query parameters, Query/Path validation, HTTP status codes, route ordering, and APIRouter tags & dependencies.",
    checklist: [
      "Choose the right HTTP method (GET, POST, PUT, PATCH, DELETE)",
      "Validate Path and Query parameters using Annotated, Path(), and Query()",
      "Apply proper HTTP status codes and route ordering rules",
      "Organize endpoints with APIRouter prefixes, tags, and route dependencies"
    ],
    intro: "Routing maps incoming URLs and HTTP verbs to Python functions. FastAPI uses Python type hints alongside Path() and Query() descriptors to parse, convert, and validate URL parameters automatically before your function even runs.",
    whatIsIt: `
      <p>An <strong>API endpoint</strong> (path operation) is the combination of an HTTP method (like <code>GET</code> or <code>POST</code>) and a URL path (like <code>/students/{student_id}</code>) bound to a Python handler.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Semantic Clarity:</strong> Clients immediately know whether an operation reads, creates, replaces, partially edits, or removes data.</li>
        <li><strong>Zero Manual Casting:</strong> Declaring <code>student_id: int</code> converts <code>"42"</code> to <code>42</code> and rejects <code>"abc"</code> with HTTP 422.</li>
        <li><strong>Built-in Constraints:</strong> Enforce <code>ge=1</code>, <code>max_length=50</code>, or regex patterns right in the signature.</li>
      </ul>
    `,
    howItWorks: `
      <p>Starlette evaluates registered routes in the exact order they are declared. Path variables inside <code>{braces}</code> match dynamically, while any function parameter <em>not</em> in the path and not a Pydantic model is treated as a <strong>query parameter</strong> (<code>?skip=0&limit=10</code>).</p>
    `,
    realWorldUseCase: "An e-commerce catalog API uses <code>GET /products?category=laptop&max_price=1500</code> for filtering, <code>GET /products/{id}</code> for details, <code>POST /products</code> (201) to create, <code>PATCH /products/{id}</code> to update stock, and <code>DELETE /products/{id}</code> (204) to remove.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Route Ordering Trap:</strong> Imagine two mailboxes: one labeled <code>"CEO"</code> and one labeled <code>"{employee_name}"</code>. If you put <code>{employee_name}</code> first, a letter addressed to <code>"CEO"</code> gets treated as an employee named "CEO"! Always register fixed paths like <code>/users/me</code> <strong>before</strong> dynamic paths like <code>/users/{user_id}</code>.
      </div>
    `,
    subtopicsHtml: `
      <h3>HTTP Methods &amp; Their Exact Use Cases</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead>
            <tr><th>Method</th><th>Purpose</th><th>Idempotent?</th><th>Typical Status Code</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="http-badge http-get">GET</span></td><td>Read resource(s); never mutates server state</td><td>Yes</td><td>200 OK</td></tr>
            <tr><td><span class="http-badge http-post">POST</span></td><td>Create a new resource or trigger an action</td><td>No</td><td>201 Created</td></tr>
            <tr><td><span class="http-badge http-put">PUT</span></td><td>Full replacement of an existing resource</td><td>Yes</td><td>200 OK</td></tr>
            <tr><td><span class="http-badge http-patch">PATCH</span></td><td>Partial update of specific fields only</td><td>Usually Yes</td><td>200 OK</td></tr>
            <tr><td><span class="http-badge http-delete">DELETE</span></td><td>Remove a resource</td><td>Yes</td><td>204 No Content / 200 OK</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "routers/courses.py — Path, Query, Validation & Ordering",
        lang: "python",
        code: `from typing import Annotated
from fastapi import APIRouter, Depends, Path, Query, status

router = APIRouter(prefix="/courses", tags=["Courses"])


def verify_api_client():
    return True


# IMPORTANT: Fixed path '/courses/featured' MUST come BEFORE '/courses/{course_id}'
@router.get("/featured", name="get_featured_courses")
async def get_featured():
    return {"featured": ["FastAPI Mastery", "ML Deployment"]}


@router.get(
    "/",
    status_code=status.HTTP_200_OK,
    response_description="Paginated list of matching courses",
    dependencies=[Depends(verify_api_client)],
)
async def list_courses(
    skip: Annotated[int, Query(ge=0, description="Items to skip")] = 0,
    limit: Annotated[int, Query(ge=1, le=100)] = 10,
    search: Annotated[str | None, Query(min_length=2, max_length=50)] = None,
):
    return {"skip": skip, "limit": limit, "search": search}


@router.get("/{course_id}")
async def get_course(
    course_id: Annotated[int, Path(gt=0, title="Course ID")],
    include_lessons: bool = False,
):
    return {"course_id": course_id, "include_lessons": include_lessons}


@router.delete("/{course_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_course(course_id: Annotated[int, Path(gt=0)]):
    return None`,
        input: "GET /courses/42?include_lessons=true",
        output: `{
  "course_id": 42,
  "include_lessons": true
}`
      }
    ],
    lineByLine: [
      { code: "@router.get('/featured')", explanation: "Declared before /{course_id} so '/courses/featured' is never mistaken for an integer course_id." },
      { code: "Annotated[int, Query(ge=1, le=100)] = 10", explanation: "Modern FastAPI style combining type hint, validation constraints, and default value." },
      { code: "search: Annotated[str | None, Query(...)] = None", explanation: "Optional query parameter validated only when the client supplies it." },
      { code: "Path(gt=0)", explanation: "Ensures course_id must be strictly greater than zero; 0 or -5 returns HTTP 422." },
      { code: "status_code=status.HTTP_204_NO_CONTENT", explanation: "Returns an empty 204 response body standard for successful DELETE operations." }
    ],
    commonMistakes: [
      "Declaring <code>/users/{username}</code> before <code>/users/me</code>, making <code>/users/me</code> unreachable.",
      "Returning a JSON body on <code>204 No Content</code>—HTTP specification forbids a response body on 204 and Uvicorn/Starlette will raise a RuntimeError."
    ],
    bestPractices: [
      "Use <code>Annotated[Type, Query(...)]</code> (recommended since FastAPI 0.95+) so default values stay standard Python defaults.",
      "Use plural nouns for REST resources (<code>/students</code>, <code>/orders</code>) and HTTP verbs for actions."
    ],
    relatedConcepts: [
      { id: "module-4-pydantic", label: "Module 4: Request Body & Pydantic" },
      { id: "module-5-responses", label: "Module 5: Response Handling" }
    ],
    interviewQuestions: [
      {
        q: "What is the difference between PUT and PATCH?",
        a: "PUT replaces the entire resource representation (missing fields reset or fail validation), whereas PATCH modifies only the fields supplied in the request body.",
        followUp: "How do you implement PATCH cleanly in Pydantic? (By making update schema fields Optional with default None and using model.model_dump(exclude_unset=True).)"
      }
    ],
    exercises: [
      {
        id: "ex-m3-1",
        difficulty: "Easy",
        title: "Search & Filter Endpoint",
        prompt: "Build GET /books/{genre} accepting a Path param genre (min_length=3), optional Query param author, and integer Query param page (ge=1, default=1) and size (ge=1, le=50, default=10).",
        hint: "Use Annotated[str, Path(min_length=3)] and Annotated[int, Query(ge=1, le=50)] = 10."
      }
    ]
  },

  // =========================================================================
  // MODULE 4: REQUEST BODY AND PYDANTIC
  // =========================================================================
  {
    id: "module-4-pydantic",
    moduleNumber: 4,
    title: "Request Body and Pydantic v2",
    phase: "Beginner",
    readTime: "24 min",
    summary: "Master Pydantic v2 BaseModel, Field() constraints, nested models, Enum validation, @field_validator, @model_validator, ConfigDict, schema inheritance, and Request Schema vs DB Model separation.",
    checklist: [
      "Define request schemas with BaseModel, Field(), required, and optional fields",
      "Validate nested models, lists, dicts, and Enums",
      "Write custom @field_validator and @model_validator rules in Pydantic v2",
      "Use model_dump(), model_validate(), ConfigDict, and schema inheritance"
    ],
    intro: "URL parameters handle short filters and IDs, while POST, PUT, and PATCH requests carry structured JSON payloads in the request body. FastAPI delegates all JSON parsing, validation, and serialization to Pydantic v2.",
    whatIsIt: `
      <p><strong>Pydantic</strong> is a data validation library powered by Python type annotations and a Rust core (<code>pydantic-core</code>). You define shapes by subclassing <code>BaseModel</code>.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Automatic Coercion &amp; Validation:</strong> Rejects malformed data, out-of-range numbers, invalid emails, and wrong types before your endpoint code executes.</li>
        <li><strong>Security Boundary:</strong> Request schemas block unwanted extra fields (e.g., preventing a user from sending <code>"is_admin": true</code> during signup).</li>
        <li><strong>Speed:</strong> Pydantic v2 is 5x–50x faster than Pydantic v1.</li>
      </ul>
    `,
    howItWorks: `
      <p>When a JSON body arrives, FastAPI passes it to your Pydantic model's Rust validator. Pydantic parses JSON, runs field constraints, executes custom <code>@field_validator</code> and <code>@model_validator</code> hooks, and delivers a clean Python object—or raises <code>RequestValidationError</code> (HTTP 422) listing every invalid field path.</p>
    `,
    realWorldUseCase: "A checkout endpoint validates a nested <code>OrderCreate</code> schema containing shipping address, an Enum payment method, a non-empty list of line items, and a cross-field rule checking that coupon expiration dates are valid.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Airport Security Scanner Analogy:</strong> Pydantic is the security scanner at the airport gate. Every suitcase (JSON payload) is checked for forbidden items, weight limits, and valid boarding passes <em>before</em> the passenger is allowed into the terminal (your route handler and database).
      </div>
    `,
    subtopicsHtml: `
      <h3>Request Schema vs Database Model</h3>
      <p>Never reuse a single SQLAlchemy database table class directly as an API request schema. Why?</p>
      <ul>
        <li><strong>Create Schema (<code>UserCreate</code>):</strong> Accepts plaintext <code>password</code>, excludes <code>id</code> and <code>created_at</code>.</li>
        <li><strong>Database Model (<code>User</code>):</strong> Stores <code>hashed_password</code>, internal audit timestamps, and foreign keys.</li>
        <li><strong>Response Schema (<code>UserPublic</code>):</strong> Returns <code>id</code> and <code>email</code>, strictly omitting <code>hashed_password</code>!</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "schemas/product.py — Pydantic v2 Complete Patterns",
        lang: "python",
        code: `from enum import Enum
from typing import Annotated
from fastapi import Body, FastAPI
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

app = FastAPI()


class Currency(str, Enum):
    USD = "USD"
    EUR = "EUR"
    INR = "INR"


class Tag(BaseModel):
    name: str = Field(min_length=2, max_length=20)


class ProductBase(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    title: str = Field(min_length=3, max_length=120, examples=["Mechanical Keyboard"])
    price: float = Field(gt=0, le=100_000)
    discount_price: float | None = Field(default=None, ge=0)
    currency: Currency = Currency.USD
    tags: list[Tag] = Field(default_factory=list, max_length=10)
    metadata: dict[str, str] = Field(default_factory=dict)

    @field_validator("title")
    @classmethod
    def no_forbidden_words(cls, v: str) -> str:
        if "test-spam" in v.lower():
            raise ValueError("Title contains prohibited text")
        return v

    @model_validator(mode="after")
    def check_discount_lower_than_price(self) -> "ProductBase":
        if self.discount_price is not None and self.discount_price >= self.price:
            raise ValueError("discount_price must be strictly less than price")
        return self


class ProductCreate(ProductBase):
    sku: str = Field(pattern=r"^[A-Z0-9-]{4,16}$")


@app.post("/products/")
async def create_product(
    product: ProductCreate,
    note: Annotated[str | None, Body(embed=True)] = None,
):
    # Pydantic v2 serialization: .model_dump() replaces v1 .dict()
    return {"created": product.model_dump(), "note": note}`,
        input: `POST /products/
{
  "product": {
    "title": "  Pro Mouse ",
    "price": 79.99,
    "discount_price": 59.99,
    "sku": "MOU-2025",
    "tags": [{"name": "wireless"}]
  },
  "note": "Launch item"
}`,
        output: `{
  "created": {
    "title": "Pro Mouse",
    "price": 79.99,
    "discount_price": 59.99,
    "currency": "USD",
    "tags": [{"name": "wireless"}],
    "metadata": {},
    "sku": "MOU-2025"
  },
  "note": "Launch item"
}`
      }
    ],
    lineByLine: [
      { code: "ConfigDict(str_strip_whitespace=True, extra='forbid')", explanation: "Pydantic v2 config: trims whitespace on strings and rejects unexpected JSON keys." },
      { code: "Field(gt=0, le=100_000)", explanation: "Numeric range validation: price must be > 0 and <= 100,000." },
      { code: "@field_validator('title') @classmethod", explanation: "Validates/transforms a single field in Pydantic v2 (replaces v1 @validator)." },
      { code: "@model_validator(mode='after')", explanation: "Cross-field validation running after all individual fields are parsed." },
      { code: "Body(embed=True)", explanation: "Expects {'product': {...}, 'note': '...'} because multiple body parameters exist." },
      { code: "product.model_dump()", explanation: "Pydantic v2 method to serialize the model to a Python dict (replaces .dict())." }
    ],
    commonMistakes: [
      "Using deprecated Pydantic v1 APIs like <code>@validator</code>, <code>class Config:</code>, <code>.dict()</code>, or <code>.parse_obj()</code> instead of <code>@field_validator</code>, <code>ConfigDict</code>, <code>.model_dump()</code>, and <code>.model_validate()</code>.",
      "Setting mutable defaults like <code>tags: list[str] = []</code> in non-Pydantic classes (Pydantic handles it, but <code>Field(default_factory=list)</code> is cleaner and explicit)."
    ],
    bestPractices: [
      "Inherit from a shared <code>Base</code> schema for Create, Update, and Read models to stay DRY.",
      "Use <code>extra='forbid'</code> on sensitive write schemas to catch client typos and mass-assignment attempts."
    ],
    relatedConcepts: [
      { id: "module-5-responses", label: "Module 5: Response Handling" },
      { id: "module-8-crud", label: "Module 8: CRUD Application Development" }
    ],
    interviewQuestions: [
      {
        q: "What are the major differences between Pydantic v1 and Pydantic v2 in FastAPI?",
        a: "Pydantic v2 uses a Rust core (pydantic-core) for massive speedups, replaces class Config with model_config = ConfigDict(...), replaces @validator/@root_validator with @field_validator/@model_validator, and renames .dict()/.json() to .model_dump()/.model_dump_json().",
        followUp: "How does Pydantic v2 convert an ORM object to a schema? (Set model_config = ConfigDict(from_attributes=True) and call Model.model_validate(orm_obj).)"
      }
    ],
    exercises: [
      {
        id: "ex-m4-1",
        difficulty: "Medium",
        title: "Event Registration Schema",
        prompt: "Create a RegistrationCreate Pydantic model with name, email, age (>= 18), ticket_type (Enum: STANDARD, VIP), and start_date/end_date with a @model_validator ensuring end_date >= start_date.",
        hint: "Use datetime.date fields and @model_validator(mode='after')."
      }
    ]
  },

  // =========================================================================
  // MODULE 5: RESPONSE HANDLING
  // =========================================================================
  {
    id: "module-5-responses",
    moduleNumber: 5,
    title: "Response Handling",
    phase: "Beginner",
    readTime: "18 min",
    summary: "Control every byte leaving your API with response_model filtering, response_model_include/exclude, JSONResponse, FileResponse, StreamingResponse, RedirectResponse, custom headers, and cookies.",
    checklist: [
      "Filter sensitive fields using response_model and return type annotations",
      "Use response_model_include, response_model_exclude, and exclude_unset",
      "Return JSONResponse, PlainTextResponse, HTMLResponse, RedirectResponse, FileResponse, and StreamingResponse",
      "Set custom HTTP headers, cookies, and dynamic status codes"
    ],
    intro: "Validating incoming requests is only half the job. Controlling what your API sends back—stripping internal secrets like password hashes, streaming large files, setting secure cookies, or redirecting clients—is equally critical.",
    whatIsIt: `
      <p><strong>Response Handling</strong> in FastAPI defines how return values are validated, filtered, serialized, and wrapped into HTTP responses with status codes, headers, and cookies.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Prevent Data Leaks:</strong> Even if your DB query returns <code>hashed_password</code> or internal tokens, <code>response_model=UserPublic</code> strips them automatically.</li>
        <li><strong>Accurate OpenAPI Docs:</strong> Clients see the exact output JSON schema in Swagger UI.</li>
        <li><strong>Flexible Formats:</strong> Serve JSON, HTML, CSV streams, binary files, or HTTP redirects natively.</li>
      </ul>
    `,
    howItWorks: `
      <p>When you declare <code>@app.get("/users/me", response_model=UserOut)</code> (or return annotation <code>-> UserOut</code>), FastAPI validates your return value against <code>UserOut</code>, drops unlisted attributes, runs <code>jsonable_encoder</code>, and returns a <code>JSONResponse</code>. Returning a <code>Response</code> subclass directly bypasses automatic JSON serialization for custom streaming or headers.</p>
    `,
    realWorldUseCase: "An analytics dashboard exports 500,000 rows as CSV using <code>StreamingResponse</code> without exhausting server RAM, while auth login sets an <code>HttpOnly</code> cookie on a <code>JSONResponse</code>.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Security Envelope Analogy:</strong> Imagine your database hands you a confidential employee folder (name, email, salary, SSN). <code>response_model</code> is a stencil envelope with cutouts only over <em>name</em> and <em>email</em>—anything outside the cutouts never leaves the office!
      </div>
    `,
    subtopicsHtml: `
      <h3>Built-in FastAPI / Starlette Response Classes</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Response Class</th><th>Content-Type</th><th>Primary Use Case</th></tr></thead>
          <tbody>
            <tr><td><code>JSONResponse</code></td><td><code>application/json</code></td><td>Custom status codes, custom headers, error bodies</td></tr>
            <tr><td><code>PlainTextResponse</code></td><td><code>text/plain</code></td><td>Health pings, Prometheus metrics, robots.txt</td></tr>
            <tr><td><code>HTMLResponse</code></td><td><code>text/html</code></td><td>Simple HTML snippets, Jinja2 templates, OAuth callbacks</td></tr>
            <tr><td><code>RedirectResponse</code></td><td>3xx Location header</td><td>OAuth redirects, shortened URL redirection (307/302)</td></tr>
            <tr><td><code>FileResponse</code></td><td>Auto MIME type</td><td>Serving disk files efficiently without loading all in RAM</td></tr>
            <tr><td><code>StreamingResponse</code></td><td>Chunked transfer</td><td>Large CSV exports, LLM token streaming, video/audio chunks</td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "routers/responses_demo.py",
        lang: "python",
        code: `from fastapi import FastAPI, Response, status
from fastapi.responses import (
    FileResponse,
    HTMLResponse,
    JSONResponse,
    PlainTextResponse,
    RedirectResponse,
    StreamingResponse,
)
from pydantic import BaseModel, ConfigDict

app = FastAPI()


class UserInDB(BaseModel):
    id: int
    username: str
    email: str
    hashed_password: str


class UserPublic(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    username: str
    email: str


@app.get("/users/me", response_model=UserPublic, response_model_exclude={"email"})
async def get_profile(response: Response):
    # Inject custom header & cookie alongside normal Pydantic return
    response.headers["X-App-Version"] = "2.1.0"
    response.set_cookie(key="theme", value="dark", httponly=True, samesite="lax")
    db_user = UserInDB(id=1, username="alex", email="alex@mlforge.dev", hashed_password="SECRET")
    return db_user


@app.get("/export-csv")
async def export_csv():
    def generate():
        yield "id,name\\n"
        for i in range(1, 4):
            yield f"{i},Student_{i}\\n"

    return StreamingResponse(
        generate(),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=students.csv"},
    )


@app.get("/docs-redirect")
async def go_to_docs():
    return RedirectResponse(url="/docs", status_code=status.HTTP_307_TEMPORARY_REDIRECT)


@app.get("/custom-error")
async def custom_err():
    return JSONResponse(status_code=418, content={"detail": "Custom JSON response"})`,
        input: "GET /users/me",
        output: `Headers: X-App-Version: 2.1.0 | Set-Cookie: theme=dark; HttpOnly; SameSite=lax
Body: {"id": 1, "username": "alex"}`
      }
    ],
    lineByLine: [
      { code: "response_model=UserPublic", explanation: "Ensures hashed_password is stripped even though db_user contains it." },
      { code: "response_model_exclude={'email'}", explanation: "Dynamically omits specific fields from the response model output." },
      { code: "response: Response", explanation: "Injects FastAPI's mutable response object so you can attach headers/cookies while returning a model." },
      { code: "StreamingResponse(generate(), media_type='text/csv')", explanation: "Streams chunks incrementally to avoid high memory usage." }
    ],
    commonMistakes: [
      "Using <code>response_model_exclude</code> to hide sensitive fields like passwords instead of creating a dedicated <code>UserPublic</code> schema (dedicated schemas are safer and self-documenting).",
      "Returning a direct <code>JSONResponse</code> when you still expect <code>response_model</code> to filter out fields—direct <code>Response</code> objects bypass <code>response_model</code> validation!"
    ],
    bestPractices: [
      "Always define explicit output schemas (<code>UserOut</code>, <code>OrderOut</code>) that omit internal secrets.",
      "Prefer <code>StreamingResponse</code> for large downloads or LLM SSE responses rather than building multi-megabyte strings in memory."
    ],
    relatedConcepts: [
      { id: "module-4-pydantic", label: "Module 4: Request Body & Pydantic" },
      { id: "module-11-errors", label: "Module 11: Error Handling & Exceptions" }
    ],
    interviewQuestions: [
      {
        q: "What happens if you return a dict with extra secret keys from an endpoint that has response_model=UserOut?",
        a: "FastAPI validates the returned data against UserOut and automatically strips any keys not defined in UserOut before sending JSON to the client.",
        followUp: "Does this also work if you return a JSONResponse directly? (No—returning JSONResponse directly bypasses response_model filtering.)"
      }
    ],
    exercises: [
      {
        id: "ex-m5-1",
        difficulty: "Easy",
        title: "Safe User Response + Custom Header",
        prompt: "Create an endpoint returning a UserInDB dictionary (containing secret_token) filtered by response_model=UserPublic, and attach an X-Request-Served-By header.",
        hint: "Accept response: Response as a parameter and set response.headers['X-Request-Served-By'] = 'FastAPI'."
      }
    ]
  },

  // =========================================================================
  // MODULE 6: DEPENDENCY INJECTION
  // =========================================================================
  {
    id: "module-6-di",
    moduleNumber: 6,
    title: "Dependency Injection",
    phase: "Intermediate",
    readTime: "24 min",
    summary: "Master FastAPI's signature feature: Depends(), Annotated dependencies, function & class dependencies, nested chains, yield cleanup (DB sessions), router/global dependencies, and dependency_overrides for testing.",
    checklist: [
      "Use Depends() with Annotated type aliases cleanly",
      "Build function-based, parameterized, and class-based dependencies",
      "Implement yield dependencies for setup/teardown (database sessions)",
      "Apply router-level/app-level dependencies and app.dependency_overrides in tests"
    ],
    intro: "Dependency Injection (DI) is FastAPI's superpower. Instead of hardcoding database connections, auth checks, or pagination logic inside every endpoint, you declare what an endpoint needs—and FastAPI builds, caches, injects, and cleans up those resources automatically.",
    whatIsIt: `
      <p><strong>Dependency Injection</strong> is a pattern where a function declares its required resources (dependencies) as parameters via <code>Depends(...)</code>, and the framework provides them at request time.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Zero Duplication:</strong> Write auth verification, DB session creation, or pagination parsing once and reuse across 100 endpoints.</li>
        <li><strong>Per-Request Caching:</strong> If three nested dependencies all depend on <code>get_db</code>, FastAPI calls <code>get_db</code> <strong>once</strong> per request (unless <code>use_cache=False</code>).</li>
        <li><strong>Effortless Testing:</strong> Swap production PostgreSQL or external payment clients with in-memory mocks in one line via <code>app.dependency_overrides</code>.</li>
      </ul>
    `,
    howItWorks: `
      <p>Before calling a route handler, FastAPI builds a Directed Acyclic Graph (DAG) of all <code>Depends()</code> parameters (including nested sub-dependencies). It resolves them top-down, runs route code, and then resumes any <code>yield</code> dependencies' <code>finally:</code> blocks for cleanup—even if the route raised an exception.</p>
    `,
    diagramId: "dependency-injection",
    realWorldUseCase: "In enterprise FastAPI apps, a protected endpoint depends on <code>get_current_user</code>, which depends on <code>oauth2_scheme</code> (extracting the Bearer token) AND <code>get_db</code> (opening a SQLAlchemy session), which cleans up automatically after the response is sent.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Surgical Room Analogy:</strong> A surgeon (your endpoint) does not walk down to the basement to sterilize scalpels or check patient insurance. The hospital staff (<code>Depends()</code>) prepares the sterile tools, verifies clearance, hands them to the surgeon, and sanitizes everything after the operation finishes (<code>yield</code> cleanup).
      </div>
    `,
    subtopicsHtml: `
      <h3>How Companies Use Dependency Injection in Production</h3>
      <ul>
        <li><strong>Database Session Lifecycle:</strong> <code>yield</code> dependencies open a transaction per request, yield the session, and close it in <code>finally:</code>.</li>
        <li><strong>Authentication &amp; RBAC Guards:</strong> <code>require_role("admin")</code> factory dependencies protect admin routes declaratively.</li>
        <li><strong>Tenant Isolation &amp; Rate Limiting:</strong> App-level or router-level <code>dependencies=[Depends(rate_limiter)]</code> enforce limits without cluttering handler signatures.</li>
        <li><strong>Test Overrides:</strong> <code>app.dependency_overrides[get_db] = override_get_db</code> isolates tests from production databases.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "dependencies.py — Yield, Class-based, Nested & Override",
        lang: "python",
        code: `from typing import Annotated, Generator
from fastapi import Depends, FastAPI, Header, HTTPException, Query

app = FastAPI()


# 1. Yield dependency (setup + guaranteed cleanup)
def get_db_session() -> Generator[dict, None, None]:
    session = {"connected": True, "queries": []}
    try:
        yield session
    finally:
        session["connected"] = False  # Always runs after response


DBSession = Annotated[dict, Depends(get_db_session)]


# 2. Class-based dependency for reusable pagination
class PaginationParams:
    def __init__(
        self,
        page: Annotated[int, Query(ge=1)] = 1,
        size: Annotated[int, Query(ge=1, le=100)] = 20,
    ):
        self.skip = (page - 1) * size
        self.limit = size


Pagination = Annotated[PaginationParams, Depends()]


# 3. Parameterized factory dependency (RBAC / API Key)
def require_header_token(expected_role: str):
    def _checker(x_role: Annotated[str | None, Header()] = None):
        if x_role != expected_role:
            raise HTTPException(status_code=403, detail=f"Requires role: {expected_role}")
        return x_role
    return _checker


@app.get("/admin/audit", dependencies=[Depends(require_header_token("admin"))])
async def read_audit_logs(db: DBSession, paging: Pagination):
    return {"skip": paging.skip, "limit": paging.limit, "db_open": db["connected"]}`,
        input: "GET /admin/audit?page=2&size=10  |  Header: X-Role: admin",
        output: `{
  "skip": 10,
  "limit": 10,
  "db_open": true
}`
      }
    ],
    lineByLine: [
      { code: "try: yield session finally: ...", explanation: "Code before yield runs before the endpoint; finally runs after the response is constructed." },
      { code: "DBSession = Annotated[dict, Depends(get_db_session)]", explanation: "Reusable type alias keeping route signatures clean and DRY." },
      { code: "Pagination = Annotated[PaginationParams, Depends()]", explanation: "Shorthand when the class itself is the dependency callable." },
      { code: "def require_header_token(expected_role: str):", explanation: "Closure factory returning a customized dependency function for route guards." }
    ],
    commonMistakes: [
      "Forgetting the <code>try ... finally:</code> block around <code>yield</code>—if an endpoint raises an exception, cleanup after <code>yield</code> won't run unless wrapped in <code>finally</code> (or re-raising properly).",
      "Doing heavy work directly inside a global dependency on every request when only a few routes need it."
    ],
    bestPractices: [
      "Define reusable <code>Annotated</code> aliases (<code>CurrentUser</code>, <code>DBSession</code>) in a central <code>deps.py</code> module.",
      "Use <code>dependencies=[Depends(...)]</code> in decorators/routers when you only need validation side-effects and don't need the return value."
    ],
    relatedConcepts: [
      { id: "module-7-database", label: "Module 7: Database Integration" },
      { id: "module-9-auth", label: "Module 9: Authentication & Authorization" },
      { id: "module-18-testing", label: "Module 18: Testing FastAPI Applications" }
    ],
    interviewQuestions: [
      {
        q: "How does FastAPI execute dependencies with yield, and what happens if the route raises an HTTPException?",
        a: "FastAPI executes code before yield, passes the yielded value into the endpoint, sends the HTTP response, and then resumes the generator after yield. Wrapping cleanup in try/finally ensures cleanup runs even if an exception occurs.",
        followUp: "How does dependency caching work within a single request? (By default use_cache=True, so identical dependencies in the same request graph execute once.)"
      }
    ],
    exercises: [
      {
        id: "ex-m6-1",
        difficulty: "Medium",
        title: "API Key Dependency + Test Override",
        prompt: "Create a dependency get_api_key checking header X-API-Key against 'secret-123'. Protect /metrics with it, then write a snippet overriding get_api_key using app.dependency_overrides.",
        hint: "Use Header() inside get_api_key and app.dependency_overrides[get_api_key] = lambda: 'test-key'."
      }
    ]
  },

  // =========================================================================
  // MODULE 7: DATABASE INTEGRATION
  // =========================================================================
  {
    id: "module-7-database",
    moduleNumber: 7,
    title: "Database Integration (SQLAlchemy 2.0, PostgreSQL, Alembic, MongoDB & Redis)",
    phase: "Intermediate",
    readTime: "30 min",
    summary: "Go from beginner to production database engineering: SQLAlchemy 2.0 DeclarativeBase, Mapped columns, 1-1/1-M/M-M relationships, async sessions, PostgreSQL & Neon, Alembic migrations, MongoDB (Motor/PyMongo), and Redis.",
    checklist: [
      "Configure SQLAlchemy 2.0 Engine, SessionLocal, and DeclarativeBase",
      "Model One-to-One, One-to-Many, and Many-to-Many relationships",
      "Write SQLAlchemy 2.0 select(), joins, aggregations, pagination, and transactions",
      "Connect PostgreSQL / Neon and manage schema evolution with Alembic migrations",
      "Understand Async SQLAlchemy, MongoDB (PyMongo/Motor), and Redis integration"
    ],
    intro: "Real backends persist state in databases. In the FastAPI ecosystem, SQLAlchemy 2.0 paired with PostgreSQL and Alembic is the gold standard for relational data, while MongoDB and Redis serve document and caching workloads.",
    whatIsIt: `
      <p>An <strong>ORM (Object-Relational Mapper)</strong> like SQLAlchemy 2.0 lets you define SQL tables as Python classes and execute type-safe queries using Python instead of brittle concatenated SQL strings.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>SQLAlchemy 2.0 Modern Typing:</strong> <code>Mapped[int]</code> and <code>mapped_column()</code> give full IDE autocomplete and mypy type safety.</li>
        <li><strong>Connection Pooling:</strong> Reuses open TCP database connections across requests instead of re-handshaking every call.</li>
        <li><strong>Alembic Migrations:</strong> Tracks schema changes in Git so production databases upgrade safely without data loss.</li>
      </ul>
    `,
    howItWorks: `
      <p>At startup, your app creates one SQLAlchemy <code>Engine</code> (holding a connection pool). Each HTTP request acquires a short-lived <code>Session</code> (or <code>AsyncSession</code>) via a <code>yield</code> dependency, runs queries inside a transaction, commits on success or rolls back on error, and closes the session back to the pool.</p>
    `,
    diagramId: "database-flow",
    realWorldUseCase: "A SaaS platform runs PostgreSQL (on Neon or AWS RDS) via async SQLAlchemy 2.0 for transactional billing and user accounts, Alembic for zero-downtime migrations, and Redis for sub-millisecond session/rate-limit state.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Library &amp; Librarian Analogy:</strong> The <strong>Database</strong> is the library vault, the <strong>Connection Pool</strong> is a fleet of carts ready to roll, a <strong>Session</strong> is your personal checkout basket for one visit, and <strong>Alembic</strong> is the blueprint logbook recording every time a new bookshelf is added or renamed!
      </div>
    `,
    subtopicsHtml: `
      <h3>SQL vs NoSQL (PostgreSQL vs MongoDB vs Redis)</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Database</th><th>Model &amp; Driver</th><th>Best Use Case</th></tr></thead>
          <tbody>
            <tr><td><strong>PostgreSQL</strong></td><td>Relational SQL (<code>psycopg</code> / <code>asyncpg</code> + SQLAlchemy 2.0)</td><td>Users, orders, billing, strict ACID integrity, complex joins</td></tr>
            <tr><td><strong>MongoDB</strong></td><td>Document JSON/BSON (<code>motor</code> async / <code>pymongo</code>)</td><td>Flexible schemas, catalogs, event payloads, nested docs</td></tr>
            <tr><td><strong>Redis</strong></td><td>In-memory Key-Value (<code>redis.asyncio</code>)</td><td>Caching, rate limiting, Pub/Sub, Celery broker</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Alembic Migration Commands</h3>
      <p>Never rely on <code>Base.metadata.create_all()</code> in production—it cannot add columns to existing tables! Initialize Alembic once with <code>alembic init alembic</code>, configure <code>target_metadata = Base.metadata</code> in <code>env.py</code>, then run:</p>
      <ul>
        <li><code>alembic revision --autogenerate -m "add users table"</code> — generates migration diff.</li>
        <li><code>alembic upgrade head</code> — applies pending migrations.</li>
        <li><code>alembic downgrade -1</code> — rolls back the latest migration cleanly.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "db/models.py — SQLAlchemy 2.0 Relationships (1-1, 1-M, M-M)",
        lang: "python",
        code: `from sqlalchemy import Column, ForeignKey, String, Table
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


# Association table for Many-to-Many (Student <-> Course)
enrollment_table = Table(
    "enrollments",
    Base.metadata,
    Column("student_id", ForeignKey("students.id", ondelete="CASCADE"), primary_key=True),
    Column("course_id", ForeignKey("courses.id", ondelete="CASCADE"), primary_key=True),
)


class Department(Base):
    __tablename__ = "departments"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(80), unique=True)
    # One-to-Many: Department -> Students
    students: Mapped[list["Student"]] = relationship(back_populates="department")


class Student(Base):
    __tablename__ = "students"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100), index=True)
    department_id: Mapped[int] = mapped_column(ForeignKey("departments.id"))

    department: Mapped["Department"] = relationship(back_populates="students")
    # One-to-One: Student <-> Profile (uselist=False)
    profile: Mapped["StudentProfile | None"] = relationship(back_populates="student", uselist=False)
    # Many-to-Many
    courses: Mapped[list["Course"]] = relationship(secondary=enrollment_table, back_populates="students")


class StudentProfile(Base):
    __tablename__ = "student_profiles"
    id: Mapped[int] = mapped_column(primary_key=True)
    bio: Mapped[str] = mapped_column(String(300))
    student_id: Mapped[int] = mapped_column(ForeignKey("students.id"), unique=True)
    student: Mapped["Student"] = relationship(back_populates="profile")


class Course(Base):
    __tablename__ = "courses"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(120))
    students: Mapped[list["Student"]] = relationship(secondary=enrollment_table, back_populates="courses")`
      },
      {
        label: "db/async_session.py — Async SQLAlchemy + Neon PostgreSQL",
        lang: "python",
        code: `from collections.abc import AsyncGenerator
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

# Neon PostgreSQL async connection string (sslmode=require -> ssl=require for asyncpg)
DATABASE_URL = "postgresql+asyncpg://user:pass@ep-cool-host.neon.tech/mlforge?ssl=require"

engine = create_async_engine(
    DATABASE_URL,
    pool_size=10,
    max_overflow=20,
    pool_pre_ping=True,  # Verifies stale connections before checkout
)
AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)


async def get_async_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise


# Example SQLAlchemy 2.0 query (filtering, sorting, pagination, aggregation)
async def fetch_students(session: AsyncSession, page: int = 1, size: int = 10):
    stmt = select(Student).order_by(Student.id.desc()).offset((page - 1) * size).limit(size)
    rows = (await session.scalars(stmt)).all()
    total = await session.scalar(select(func.count(Student.id)))
    return rows, total`
      },
      {
        label: "db/nosql.py — Async MongoDB (Motor) & Redis",
        lang: "python",
        code: `from motor.motor_asyncio import AsyncIOMotorClient
import redis.asyncio as aioredis

# MongoDB async client
mongo_client = AsyncIOMotorClient("mongodb://localhost:27017")
mongo_db = mongo_client["mlforge_logs"]

# Redis async client
redis_client = aioredis.from_url("redis://localhost:6379/0", decode_responses=True)


async def cache_and_log(user_id: int):
    await redis_client.setex(f"user:{user_id}:online", 300, "1")
    await mongo_db.events.insert_one({"user_id": user_id, "action": "login"})`
      }
    ],
    lineByLine: [
      { code: "class Base(DeclarativeBase):", explanation: "SQLAlchemy 2.0 base class replacing the legacy declarative_base() function." },
      { code: "Mapped[int] = mapped_column(primary_key=True)", explanation: "Strongly typed column definition providing full static type inference." },
      { code: "pool_pre_ping=True", explanation: "Automatically tests pooled DB connections (crucial for serverless Postgres like Neon)." },
      { code: "expire_on_commit=False", explanation: "Prevents DetachedInstanceError when FastAPI serializes ORM attributes after commit in async mode." },
      { code: "select(Student).offset(...).limit(...)", explanation: "SQLAlchemy 2.0 unified select() syntax replacing legacy session.query()." }
    ],
    commonMistakes: [
      "Using synchronous <code>psycopg2</code> inside an <code>async def</code> route without <code>asyncpg</code>—this blocks the entire event loop.",
      "Forgetting <code>expire_on_commit=False</code> on <code>async_sessionmaker</code>, causing implicit lazy-load errors during Pydantic serialization."
    ],
    bestPractices: [
      "Always use Alembic for schema migrations in production; never call <code>create_all()</code> on live prod databases.",
      "Enable <code>pool_pre_ping=True</code> with managed cloud Postgres (Neon, RDS, Supabase) to recover cleanly from idle disconnects."
    ],
    relatedConcepts: [
      { id: "module-8-crud", label: "Module 8: Complete CRUD API" },
      { id: "module-20-performance", label: "Module 20: Avoiding N+1 & Query Optimization" }
    ],
    interviewQuestions: [
      {
        q: "How do you prevent connection exhaustion or stale connections in FastAPI with PostgreSQL?",
        a: "Configure one shared Engine with bounded pool_size/max_overflow, enable pool_pre_ping=True, and manage per-request sessions via a yield dependency that always closes the session.",
        followUp: "Why use Alembic instead of Base.metadata.create_all()? (create_all only creates missing tables—it cannot alter columns, add constraints, or migrate existing rows.)"
      }
    ],
    exercises: [
      {
        id: "ex-m7-1",
        difficulty: "Medium",
        title: "One-to-Many Author & Books Schema",
        prompt: "Write SQLAlchemy 2.0 Mapped models for Author (1) -> Books (Many) with cascade delete, plus an async select() query filtering books by author_id sorted alphabetically.",
        hint: "Use relationship(back_populates='author', cascade='all, delete-orphan') and select(Book).where(Book.author_id == author_id).order_by(Book.title)."
      }
    ]
  }
];
