/**
 * MLForge FastAPI Curriculum — Modules 21 to 26 (Rewritten in Simple English)
 * Covers: Advanced FastAPI (Lifespan, Versioning, Generics), Clean Architecture & Patterns,
 * Docker & Cloud Deployment, Logging & Monitoring, Microservices, and AI/ML Model Serving.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};
window.MLForge.fastapi.data = window.MLForge.fastapi.data || {};

MLForge.fastapi.data.modulesPart4 = [
  // =========================================================================
  // MODULE 21: ADVANCED FASTAPI CONCEPTS
  // =========================================================================
  {
    id: "module-21-advanced",
    moduleNumber: 21,
    title: "Advanced FastAPI Concepts (Lifespan, Sub-Apps, Versioning & Generics)",
    phase: "Advanced",
    readTime: "24 min",
    summary: "Learn how to run code once at app startup/shutdown using lifespan, share objects via app.state, version your APIs (/v1 and /v2), customize routes with APIRoute, and create reusable Generic[T] responses.",
    checklist: [
      "Use @asynccontextmanager lifespan instead of old @app.on_event('startup')",
      "Store shared clients or ML models in app.state",
      "Version APIs safely (/api/v1 vs /api/v2) and mount sub-apps",
      "Build reusable Generic[T] response envelopes like ApiResponse[StudentOut]"
    ],
    whatIsIt: `
      <p>These advanced FastAPI features help your application grow cleanly: <strong>Lifespan</strong> runs setup once when the server turns on and cleans up when it turns off; <strong>Versioning</strong> lets you release v2 without breaking old mobile apps on v1; and <strong>Generic[T]</strong> lets you reuse one standard response wrapper for any data type.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Load Heavy Things Once:</strong> You don't want to open a new HTTPX connection pool or load a 500 MB AI model on every single request. <code>lifespan</code> loads them once at startup!</li>
        <li><strong>Don't Break Old Users:</strong> Keeping <code>/api/v1</code> running while launching <code>/api/v2</code> lets old mobile app users keep working smoothly.</li>
        <li><strong>Consistent Output Wrapper:</strong> Using <code>ApiResponse[T]</code> lets every endpoint return <code>{"success": true, "data": ...}</code> with full OpenAPI docs.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Coffee Shop Opening &amp; Closing Checklist Example:</strong><br>
        • <strong><code>lifespan</code></strong> is the shop manager's daily checklist: before unlocking the doors (before <code>yield</code>), turn on the espresso machine and store it on the counter (<code>app.state</code>). At closing time (after <code>yield</code>), turn everything off cleanly.<br>
        • <strong>API Versioning (<code>/v1</code>, <code>/v2</code>)</strong> is keeping your classic menu available on Page 1 while introducing a brand-new menu on Page 2!
      </div>
    `,
    howItWorks: `
      <p>Here is how each piece works:</p>
      <ol>
        <li><strong>Lifespan:</strong> Write an <code>@asynccontextmanager async def lifespan(app: FastAPI):</code> function and pass <code>FastAPI(lifespan=lifespan)</code>. Anything before <code>yield</code> runs once on startup; anything after <code>yield</code> runs on shutdown.</li>
        <li><strong><code>app.state</code> &amp; <code>request.state</code>:</strong> Store app-wide singletons (like an HTTPX client or ML model) on <code>app.state</code>. Store per-request info (like <code>request_id</code>) on <code>request.state</code>.</li>
        <li><strong>Custom <code>APIRoute</code>:</strong> Subclass <code>APIRoute</code> when you want one specific router (not the whole app) to time requests or transform inputs automatically.</li>
        <li><strong>Mounted Sub-Apps:</strong> <code>app.mount("/admin", admin_app)</code> attaches a completely separate FastAPI app with its own <code>/admin/docs</code> page.</li>
      </ol>
    `,
    intro: "Let's combine lifespan startup/shutdown, app.state, a custom TimedRoute, and a Generic ApiResponse[T] wrapper in one clean example.",
    codeExamples: [
      {
        goal: "Initialize one shared HTTPX client in lifespan, attach a custom route timer, and wrap output in ApiResponse[T].",
        label: "advanced/lifespan_generics.py",
        lang: "python",
        code: `from contextlib import asynccontextmanager
import time
from typing import Generic, TypeVar
import httpx
from fastapi import APIRouter, FastAPI, Request, Response
from fastapi.routing import APIRoute
from pydantic import BaseModel

T = TypeVar("T")


# Reusable Generic response wrapper for ANY data type T
class ApiResponse(BaseModel, Generic[T]):
    success: bool = True
    data: T
    message: str = "OK"


# Custom APIRoute that measures speed for every route on its router
class TimedRoute(APIRoute):
    def get_route_handler(self):
        original_handler = super().get_route_handler()

        async def timed_handler(request: Request) -> Response:
            start = time.perf_counter()
            response = await original_handler(request)
            ms = (time.perf_counter() - start) * 1000
            response.headers["X-Route-Time-Ms"] = f"{ms:.2f}"
            return response

        return timed_handler


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Runs ONCE when FastAPI starts
    app.state.http_client = httpx.AsyncClient(timeout=5.0)
    yield
    # Runs ONCE when FastAPI shuts down
    await app.state.http_client.aclose()


app = FastAPI(title="Versioned API", lifespan=lifespan)
v1_router = APIRouter(prefix="/api/v1", route_class=TimedRoute)


@v1_router.get("/status", response_model=ApiResponse[dict[str, str]])
async def read_status(request: Request):
    pool_ready = not request.app.state.http_client.is_closed
    return ApiResponse(data={"server": "up", "http_pool_open": str(pool_ready)})


app.include_router(v1_router)`,
        method: "GET",
        url: "http://127.0.0.1:8000/api/v1/status",
        statusCode: "200 OK (Header: X-Route-Time-Ms)",
        output: `{
  "success": true,
  "data": {
    "server": "up",
    "http_pool_open": "True"
  },
  "message": "OK"
}`
      }
    ],
    flowSummary: "Server boots -> lifespan creates one shared httpx.AsyncClient on app.state -> client calls /api/v1/status -> TimedRoute starts timer -> read_status reads app.state -> ApiResponse wraps JSON -> TimedRoute adds header -> on server exit, lifespan closes client cleanly.",
    lineByLine: [
      { code: "@asynccontextmanager async def lifespan(app: FastAPI):", explanation: "Modern FastAPI way to run startup code (before yield) and cleanup code (after yield)." },
      { code: "app.state.http_client = ...", explanation: "Saves one shared object on the app so every request can reuse it." },
      { code: "class ApiResponse(BaseModel, Generic[T]):", explanation: "Creates a flexible template wrapper where T can be any dict, list, or Pydantic schema." },
      { code: "route_class=TimedRoute", explanation: "Applies our custom route timer to every endpoint inside v1_router." }
    ],
    realWorldUseCase: "Used in large production apps to load ML models, keep shared Redis/HTTPX pools open, support <code>/v1</code> and <code>/v2</code> APIs together, and keep all JSON replies uniform.",
    commonMistakes: [
      "Using old deprecated <code>@app.on_event('startup')</code> instead of <code>lifespan</code>.",
      "Opening <code>TestClient(app)</code> without <code>with TestClient(app) as client:</code>—without <code>with</code>, <code>lifespan</code> never runs during tests!"
    ],
    bestPractices: [
      "Keep <code>lifespan</code> startup clean and fast so your server starts quickly.",
      "Use URL path versioning (<code>/api/v1</code>, <code>/api/v2</code>) when making breaking API changes."
    ],
    quickRevision: [
      "Use <code>lifespan</code> + <code>app.state</code> to load shared pools or ML models once on startup.",
      "Use <code>Generic[T]</code> to create reusable wrappers like <code>Page[T]</code> or <code>ApiResponse[T]</code>.",
      "Use <code>APIRouter(prefix='/api/v1')</code> or <code>app.mount()</code> for clean API versioning."
    ],
    relatedConcepts: [
      { id: "module-22-architecture", label: "Module 22: Clean Architecture & Folder Design" },
      { id: "module-26-ml", label: "Module 26: Loading ML Models in Lifespan" }
    ],
    interviewQuestions: [
      {
        q: "Why did FastAPI replace @app.on_event('startup') with lifespan?",
        a: "lifespan uses one clean async context manager so resources created before yield are guaranteed to close in the exact same function after yield, matching the ASGI standard cleanly.",
        followUp: "How can you run lifespan during pytest tests? (Use 'with TestClient(app) as client:' instead of 'client = TestClient(app)'.)"
      }
    ],
    exercises: [
      {
        id: "ex-m21-1",
        difficulty: "Hard",
        title: "Generic Page[T] Wrapper",
        prompt: "Build a Generic[T] Pydantic schema Page(items: list[T], total: int, page: int) and use it as response_model=Page[dict] on an endpoint.",
        hint: "Declare T = TypeVar('T') and class Page(BaseModel, Generic[T]):."
      }
    ]
  },

  // =========================================================================
  // MODULE 22: FASTAPI ARCHITECTURE AND DESIGN PATTERNS
  // =========================================================================
  {
    id: "module-22-architecture",
    moduleNumber: 22,
    title: "FastAPI Architecture and Design Patterns",
    phase: "Advanced",
    readTime: "24 min",
    summary: "Learn how senior developers organize large FastAPI projects cleanly using Layers (Router -> Service -> Repository -> DB), SOLID & DRY principles in plain English, Unit of Work, and Factory patterns.",
    checklist: [
      "Understand why splitting Routers, Services, and Repositories keeps large apps clean",
      "Know what every folder does in a professional FastAPI codebase",
      "Understand Repository, Service, Unit of Work, and Factory patterns in simple English",
      "Apply DRY (Don't Repeat Yourself) and SOLID principles without over-complicating code"
    ],
    whatIsIt: `
      <p><strong>Software Architecture</strong> is simply how you organize your code into clean layers so a big project with 50+ endpoints stays easy to read, test, and update—instead of turning into spaghetti code.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Easy Testing:</strong> When business rules live in a <strong>Service</strong> class instead of inside a FastAPI route, you can test those rules with plain Python without needing HTTP or Swagger.</li>
        <li><strong>Reusable Business Logic:</strong> Your Celery background worker, CLI script, and FastAPI web route can all call the exact same Service!</li>
        <li><strong>Easy Database Swaps:</strong> Putting all SQL queries inside a <strong>Repository</strong> file keeps SQL out of your business rules.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Restaurant Team Roles Example:</strong><br>
        • <strong>Router (Waiter):</strong> Speaks HTTP/JSON. Takes the customer's order, checks the menu (Pydantic), hands it to the chef, and brings back the plate.<br>
        • <strong>Service (Head Chef):</strong> Knows the business rules ("Apply 10% student discount, check if stock is enough"). Never worries about HTTP status codes.<br>
        • <strong>Repository (Pantry Manager):</strong> Fetches and saves raw rows in the database (SQLAlchemy).<br>
        The waiter doesn't walk into the freezer, and the pantry manager doesn't talk to customers!
      </div>
    `,
    howItWorks: `
      <p>Every layer has one clear job (<strong>Single Responsibility</strong> &amp; <strong>Separation of Concerns</strong>):</p>
      <ol>
        <li><strong>Router Layer (<code>routers/</code>):</strong> Receives HTTP request -> validates input with <code>schemas/</code> -> calls a Service -> returns response schema.</li>
        <li><strong>Service Layer (<code>services/</code>):</strong> Runs business rules (like checking if a student can enroll or hashing passwords) and calls Repositories.</li>
        <li><strong>Repository Layer (<code>repositories/</code>):</strong> Runs SQLAlchemy <code>select()</code>, <code>add()</code>, and <code>delete()</code> queries.</li>
        <li><strong>Unit of Work Pattern:</strong> Makes sure multiple repository changes (like taking money from Account A and adding it to Account B) save together in one single transaction—or undo together if anything fails.</li>
        <li><strong>Factory Pattern:</strong> A helper dependency function like <code>get_user_service(db=Depends(get_db))</code> that builds and wires the Repository + Service automatically!</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3>Professional Folder Structure (Every File Explained)</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Folder / File</th><th>Simple Job</th></tr></thead>
          <tbody>
            <tr><td><code>app/core/config.py</code></td><td>Loads <code>.env</code> settings (database URL, secret keys)</td></tr>
            <tr><td><code>app/core/security.py</code></td><td>Hashes passwords and creates/checks JWT tokens</td></tr>
            <tr><td><code>app/db/session.py</code></td><td>Creates SQLAlchemy Engine and <code>get_db()</code> session</td></tr>
            <tr><td><code>app/models/</code></td><td>Database table classes (SQLAlchemy)</td></tr>
            <tr><td><code>app/schemas/</code></td><td>JSON input &amp; output shapes (Pydantic)</td></tr>
            <tr><td><code>app/repositories/</code></td><td>Database query functions (no business rules)</td></tr>
            <tr><td><code>app/services/</code></td><td>Business logic (no FastAPI HTTP imports)</td></tr>
            <tr><td><code>app/api/v1/routers/</code></td><td>Thin HTTP endpoints calling Services</td></tr>
          </tbody>
        </table>
      </div>
      <h3>SOLID &amp; DRY in Simple Words</h3>
      <p><strong>DRY (Don't Repeat Yourself):</strong> Put shared code into one helper or dependency instead of copy-pasting it. <strong>Dependency Inversion (the 'D' in SOLID):</strong> Your Service asks for a repository interface (<code>Protocol</code>) via <code>__init__</code> instead of hardcoding SQLite or Postgres directly—making unit tests super easy!</p>
    `,
    intro: "Let's see a complete small example connecting a Repository, a Service, a Factory dependency, and a thin Router.",
    codeExamples: [
      {
        goal: "Separate database queries (Repository), business rules (Service), and HTTP handling (Router).",
        label: "architecture/clean_layers.py",
        lang: "python",
        code: `from typing import Annotated, Protocol
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session


# 1. Interface describing what the Service needs (Dependency Inversion)
class UserRepoProtocol(Protocol):
    def get_by_email(self, email: str): ...
    def create(self, email: str, hashed_pw: str): ...


# 2. Repository: ONLY talks to the SQL database
class SqlAlchemyUserRepo:
    def __init__(self, db: Session):
        self.db = db

    def get_by_email(self, email: str):
        return self.db.scalar(select(User).where(User.email == email))

    def create(self, email: str, hashed_pw: str):
        user = User(email=email, hashed_password=hashed_pw)
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user


# 3. Service: ONLY handles business rules (no FastAPI imports!)
class UserService:
    def __init__(self, repo: UserRepoProtocol):
        self.repo = repo

    def register_user(self, email: str, raw_password: str):
        if self.repo.get_by_email(email):
            raise ValueError("Email already registered")
        return self.repo.create(email, hash_password(raw_password))


# 4. Factory Dependency: wires Repo + Service together
def get_user_service(db: Session = Depends(get_db)) -> UserService:
    return UserService(repo=SqlAlchemyUserRepo(db))


# 5. Thin Router: ONLY handles HTTP + JSON
router = APIRouter(prefix="/users", tags=["Users"])


@router.post("/", status_code=201)
def register(payload: UserCreate, service: Annotated[UserService, Depends(get_user_service)]):
    try:
        return service.register_user(payload.email, payload.password)
    except ValueError as err:
        raise HTTPException(status_code=409, detail=str(err))`
      }
    ],
    flowSummary: "POST /users/ hits Router -> Depends(get_user_service) creates SqlAlchemyUserRepo(db) and passes it into UserService -> Router calls service.register_user(...) -> Service checks duplicates and creates user -> Router returns result or converts ValueError to HTTP 409.",
    lineByLine: [
      { code: "class UserRepoProtocol(Protocol):", explanation: "Describes what methods a repository must have—so tests can pass a fake in-memory repo without a database." },
      { code: "class SqlAlchemyUserRepo:", explanation: "Keeps all SQLAlchemy select/add/commit code neatly in one place." },
      { code: "class UserService:", explanation: "Holds pure Python business rules so Celery workers or CLI scripts can reuse it too." },
      { code: "def get_user_service(db=Depends(get_db)):", explanation: "Factory dependency that builds the Service cleanly for each request." }
    ],
    realWorldUseCase: "Used in medium and enterprise company backends where multiple engineers maintain billing, auth, orders, and notifications over several years.",
    commonMistakes: [
      "Importing <code>HTTPException</code> inside <code>services/</code>—keep HTTP errors inside routers or global exception handlers so services stay reusable.",
      "Over-building 8 folders and 10 interfaces for a tiny 2-endpoint script! Keep small scripts simple, and add layers as the project grows."
    ],
    bestPractices: [
      "Keep routers short (5–15 lines): validate input, call one Service method, return output.",
      "Use the Unit of Work pattern when two repositories must commit or roll back together in one transaction."
    ],
    quickRevision: [
      "<strong>Router</strong> handles HTTP &amp; JSON; <strong>Service</strong> handles business rules; <strong>Repository</strong> handles database queries.",
      "Inject dependencies from outside so Services are easy to unit-test with fake repositories.",
      "Keep small apps simple; use layered architecture as your codebase grows."
    ],
    relatedConcepts: [
      { id: "module-6-di", label: "Module 6: Dependency Injection" },
      { id: "module-21-advanced", label: "Module 21: Modular Monolith & Versioning" }
    ],
    interviewQuestions: [
      {
        q: "What is the difference between a Service layer and a Repository layer?",
        a: "The Repository layer only reads and writes data in the database (SQL/Redis). The Service layer contains the business rules (like checking discounts, hashing passwords, or coordinating two repositories) without worrying about HTTP or SQL details.",
        followUp: "Why does Dependency Inversion make testing easier? (Because in tests, you can pass a fast fake dictionary repository into UserService instead of connecting to PostgreSQL.)"
      }
    ],
    exercises: [
      {
        id: "ex-m22-1",
        difficulty: "Medium",
        title: "Clean Up a Fat Endpoint",
        prompt: "Imagine a POST /enroll route that checks if a student exists, checks if course seats > 0, and inserts an enrollment row. Split it into EnrollmentRepo, EnrollmentService, and a thin router.",
        hint: "Have EnrollmentService raise ValueError('Course is full') and convert it to HTTP 409 in the router."
      }
    ]
  },

  // =========================================================================
  // MODULE 23: DEPLOYMENT AND PRODUCTION
  // =========================================================================
  {
    id: "module-23-deployment",
    moduleNumber: 23,
    title: "Deployment and Production (Docker, Uvicorn Workers, Nginx & CI/CD)",
    phase: "Production & AI",
    readTime: "28 min",
    summary: "Learn how to put your FastAPI app online for real users: running multiple Uvicorn workers, Docker & Docker Compose with Postgres and Redis, Nginx with HTTPS, cloud hosting (Render, Railway, AWS), and GitHub Actions.",
    checklist: [
      "Know the difference between running --reload locally and running production workers",
      "Write a clean Dockerfile and Docker Compose (FastAPI + Postgres + Redis)",
      "Understand why Nginx sits in front of FastAPI for HTTPS and WebSockets",
      "Know how Render, Railway, AWS EC2/ECS, Alembic deploy migrations, and GitHub Actions work"
    ],
    whatIsIt: `
      <p><strong>Deployment</strong> means moving your FastAPI app off your personal laptop onto a cloud server so anyone in the world can use it safely over <code>https://</code>, 24 hours a day.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Use All CPU Cores:</strong> Running 1 Uvicorn process uses only 1 CPU core. In production, running multiple workers (or multiple containers) handles much more traffic.</li>
        <li><strong>"Works on My Machine" Solved (Docker):</strong> A <strong>Docker container</strong> bundles your Python version, packages, and FastAPI code into one standard box that runs the exact same way on your laptop, AWS, and Render.</li>
        <li><strong>Safe Traffic Gate (Nginx + HTTPS):</strong> Nginx handles SSL certificates (HTTPS padlock), blocks huge uploads, and passes clean requests to FastAPI.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Home Kitchen vs Real Restaurant Example:</strong><br>
        • Running <code>uvicorn --reload</code> on your laptop is like cooking dinner in your home kitchen.<br>
        • Going to production uses <strong>Docker</strong> (a standardized kitchen box you can ship anywhere), <strong>Multiple Workers</strong> (4 chefs cooking at once), and <strong>Nginx</strong> (the front reception desk that checks IDs, handles HTTPS security, and sends orders smoothly to the chefs)!
      </div>
    `,
    howItWorks: `
      <p>How a live production server handles traffic step by step:</p>
      <ol>
        <li>A user visits <code>https://api.myapp.com</code>.</li>
        <li><strong>Nginx</strong> (or AWS Load Balancer) handles the HTTPS encryption and forwards the request to Uvicorn/Gunicorn workers on port <code>8000</code>.</li>
        <li>Multiple <strong>Uvicorn workers</strong> (<code>--workers 4</code> on a VPS/EC2 server, or 1 worker per container in Kubernetes/AWS ECS) process requests using your PostgreSQL &amp; Redis containers.</li>
        <li>When you push new code to GitHub, <strong>GitHub Actions (CI/CD)</strong> automatically runs <code>pytest</code>, builds a new Docker image, runs <code>alembic upgrade head</code> to update the database, and restarts the server cleanly (<strong>graceful shutdown</strong> finishes active requests before stopping old workers).</li>
      </ol>
    `,
    subtopicsHtml: `
      <h3>Docker vs Virtual Machine &amp; Hosting Choices</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Option</th><th>How It Works</th><th>Best Used For</th></tr></thead>
          <tbody>
            <tr><td><strong>Docker Container</strong></td><td>Shares host OS kernel; boots in 1 second; tiny size</td><td>Packaging FastAPI + dependencies reliably everywhere</td></tr>
            <tr><td><strong>Virtual Machine (EC2)</strong></td><td>Full separate OS; boots in minutes; heavier</td><td>Full server control running Docker Compose + Nginx</td></tr>
            <tr><td><strong>Render / Railway</strong></td><td>Connect GitHub + click Deploy (auto HTTPS + DB)</td><td>Fastest, easiest cloud deploy without managing Linux</td></tr>
            <tr><td><strong>AWS ECS / Kubernetes</strong></td><td>Auto-scales many Docker containers across machines</td><td>Large production systems with high traffic</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "Below are three production files every FastAPI developer uses: a lean Dockerfile, a Docker Compose file with Postgres + Redis, and an Nginx reverse proxy config.",
    codeExamples: [
      {
        goal: "Package FastAPI safely in a slim, non-root Docker image.",
        label: "Dockerfile",
        lang: "dockerfile",
        code: `FROM python:3.12-slim
WORKDIR /app

# Create a non-root user for better container security
RUN addgroup --system app && adduser --system --group app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY ./app ./app

USER app
EXPOSE 8000

# Run 4 Uvicorn workers in production (no --reload!)
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4", "--proxy-headers"]`
      },
      {
        goal: "Run FastAPI + PostgreSQL + Redis together with one command.",
        label: "docker-compose.yml",
        lang: "yaml",
        code: `services:
  api:
    build: .
    env_file: .env
    ports:
      - "8000:8000"
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: appuser
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD}
      POSTGRES_DB: mlforge
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U appuser -d mlforge"]
      interval: 5s
      retries: 5

  redis:
    image: redis:7-alpine`
      },
      {
        goal: "Configure Nginx as an HTTPS front door forwarding requests and WebSockets to FastAPI.",
        label: "nginx.conf",
        lang: "nginx",
        code: `server {
    listen 443 ssl http2;
    server_name api.mlforge.dev;
    client_max_body_size 10M;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Needed if your app uses WebSockets:
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}`
      }
    ],
    flowSummary: "Client connects via HTTPS -> Nginx handles SSL and checks 10 MB body limit -> proxies to Uvicorn workers -> FastAPI connects to Postgres ('db') and Redis ('redis') over Docker's private network.",
    lineByLine: [
      { code: "USER app", explanation: "Runs FastAPI as a restricted user instead of root inside Docker for safety." },
      { code: "--workers 4", explanation: "Starts 4 Uvicorn worker processes on a single VM (use 1 worker per container in Kubernetes/ECS)." },
      { code: "--proxy-headers", explanation: "Lets FastAPI read the real client IP and HTTPS scheme forwarded by Nginx." },
      { code: "condition: service_healthy", explanation: "Waits until PostgreSQL is ready before starting the FastAPI container." }
    ],
    realWorldUseCase: "Startups often deploy on Render or Railway in 10 minutes; growing teams run Docker Compose + Nginx on a VPS/EC2 or auto-scaling containers on AWS ECS.",
    commonMistakes: [
      "Leaving <code>--reload</code> in your Dockerfile <code>CMD</code>—this wastes CPU and causes issues in production.",
      "Putting <code>.env</code> secrets inside the Docker image with <code>COPY . .</code>—use <code>.dockerignore</code> and inject <code>.env</code> at runtime."
    ],
    bestPractices: [
      "Run <code>alembic upgrade head</code> during deployment before routing traffic to new containers.",
      "Add a <code>/health</code> endpoint so load balancers know when your app is ready."
    ],
    quickRevision: [
      "Never use <code>--reload</code> in production; use multiple <code>--workers</code> (or Gunicorn with UvicornWorker) on VMs.",
      "Use Docker + Docker Compose to run FastAPI, Postgres, and Redis identically everywhere.",
      "Put Nginx or a cloud Load Balancer in front of FastAPI for HTTPS SSL and size limits.",
      "Automate testing and deploys using GitHub Actions CI/CD."
    ],
    relatedConcepts: [
      { id: "module-24-logging", label: "Module 24: Health Checks & Logs" },
      { id: "module-26-ml", label: "Module 26: Dockerizing ML APIs" }
    ],
    interviewQuestions: [
      {
        q: "How should you run Uvicorn workers on a single VPS vs inside Kubernetes/ECS?",
        a: "On a single VPS or EC2 server, run multiple workers (like uvicorn --workers 4 or Gunicorn with UvicornWorker) to use all CPU cores. Inside Kubernetes or ECS, run 1 worker per container and let the platform scale multiple containers.",
        followUp: "Why do we put Nginx in front of Uvicorn? (To handle HTTPS SSL certificates, enforce upload size limits, buffer slow clients, and serve static files fast.)"
      }
    ],
    exercises: [
      {
        id: "ex-m23-1",
        difficulty: "Medium",
        title: "Write a .dockerignore & CI Step",
        prompt: "List 4 files/folders you must put in .dockerignore (.venv, .env, __pycache__, .git) and describe the 3 steps a GitHub Actions deploy pipeline should run.",
        hint: "1. Install deps & run pytest, 2. Build/push Docker image, 3. Run alembic upgrade head & restart service."
      }
    ]
  },

  // =========================================================================
  // MODULE 24: LOGGING AND MONITORING
  // =========================================================================
  {
    id: "module-24-logging",
    moduleNumber: 24,
    title: "Logging and Monitoring (Structured Logs, Prometheus & OpenTelemetry)",
    phase: "Production & AI",
    readTime: "20 min",
    summary: "Learn how to see what is happening inside your live FastAPI app: structured JSON logs, request IDs, Liveness vs Readiness health checks, Prometheus + Grafana charts, and OpenTelemetry tracing.",
    checklist: [
      "Use Python logging with levels (INFO, WARNING, ERROR) instead of print()",
      "Write structured JSON logs with a Request Correlation ID",
      "Build separate /health/live and /health/ready endpoints",
      "Understand Prometheus metrics, Grafana dashboards, OpenTelemetry tracing, and Sentry"
    ],
    whatIsIt: `
      <p><strong>Logging and Monitoring</strong> let you see inside your live server—recording what requests came in, how fast they ran, and why an error happened at 3 AM.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong><code>print()</code> Breaks in Production:</strong> <code>print()</code> has no timestamps, no severity levels, and no Request ID. When 50 requests happen at once, printed lines mix together!</li>
        <li><strong>Catch Slowness Before Users Complain:</strong> Monitoring dashboards (Grafana) alert your team immediately if error rates jump or database queries get slow.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Car Dashboard &amp; Flight Recorder Example:</strong><br>
        • <strong>Health Checks</strong> are the "Check Engine" light telling the cloud platform if your app is alive.<br>
        • <strong>Prometheus &amp; Grafana</strong> are the speedometer and fuel gauge showing live requests/sec and response speed.<br>
        • <strong>Structured JSON Logs</strong> are the black-box recorder keeping searchable details of every error.<br>
        • <strong>OpenTelemetry Tracing</strong> is a GPS timeline showing exactly how many milliseconds a request spent in Auth, Database, and External APIs!
      </div>
    `,
    howItWorks: `
      <p>Three key tools in production FastAPI:</p>
      <ol>
        <li><strong>JSON Logs + Request Correlation ID:</strong> Store the request's ID inside Python's async-safe <code>ContextVar</code> so every log message during that request automatically includes <code>"request_id": "..."</code>.</li>
        <li><strong>Liveness vs Readiness Health Checks:</strong><br>
          • <strong><code>/health/live</code> (Liveness):</strong> Checks only if Python is alive (returns 200 right away—never query the DB here!).<br>
          • <strong><code>/health/ready</code> (Readiness):</strong> Checks if PostgreSQL (<code>SELECT 1</code>) and Redis (<code>PING</code>) are reachable before sending user traffic to this server.</li>
        <li><strong>Metrics &amp; Tracing:</strong> Add <code>prometheus-fastapi-instrumentator</code> to expose <code>/metrics</code> for Prometheus + Grafana, and use <strong>Sentry</strong> or <strong>OpenTelemetry</strong> to track crashes and slow spans across services.</li>
      </ol>
    `,
    intro: "Let's set up a JSON logger using ContextVar for request IDs, expose Prometheus /metrics, and write both liveness and readiness probes.",
    codeExamples: [
      {
        goal: "Emit JSON logs with request_id, expose Prometheus /metrics, and separate /health/live from /health/ready.",
        label: "observability/monitoring.py",
        lang: "python",
        code: `import contextvars
import json
import logging
from fastapi import FastAPI, HTTPException
from prometheus_fastapi_instrumentator import Instrumentator

# Async-safe box storing the current request's ID
request_id_ctx: contextvars.ContextVar[str] = contextvars.ContextVar("request_id", default="-")


class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        return json.dumps({
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "request_id": request_id_ctx.get(),
        })


app = FastAPI()

# Automatically tracks request count, latency, and status codes at /metrics
Instrumentator().instrument(app).expose(app, include_in_schema=False)


@app.get("/health/live", tags=["Health"])
async def liveness_check():
    # Fast check: only proves Python/FastAPI is running
    return {"status": "alive"}


@app.get("/health/ready", tags=["Health"])
async def readiness_check():
    try:
        # In real apps: run quick "SELECT 1" on Postgres and PING on Redis
        return {"status": "ready", "database": "ok", "redis": "ok"}
    except Exception:
        raise HTTPException(status_code=503, detail="Database not ready yet")`,
        method: "GET",
        url: "http://127.0.0.1:8000/health/ready",
        statusCode: "200 OK",
        output: `{
  "status": "ready",
  "database": "ok",
  "redis": "ok"
}`
      }
    ],
    flowSummary: "Prometheus scrapes /metrics every 15 seconds for Grafana graphs -> Kubernetes/Load Balancer calls /health/live and /health/ready -> JsonFormatter attaches request_id_ctx to every log line written to stdout.",
    lineByLine: [
      { code: "contextvars.ContextVar('request_id')", explanation: "Keeps each async user's request_id separate even when 100 requests run together." },
      { code: "Instrumentator().instrument(app).expose(app)", explanation: "Creates a /metrics endpoint with request speed and error counters for Prometheus." },
      { code: "/health/live vs /health/ready", explanation: "Liveness checks if Python froze; Readiness checks if Postgres/Redis are ready." }
    ],
    realWorldUseCase: "Every production Kubernetes/ECS deployment uses <code>/health/live</code>, <code>/health/ready</code>, JSON logs (sent to CloudWatch/Datadog/Loki), Prometheus + Grafana, and Sentry.",
    commonMistakes: [
      "Checking PostgreSQL inside <code>/health/live</code>! If the database restarts for 5 seconds, Kubernetes will think your FastAPI app is dead and reboot all your healthy API servers!",
      "Logging passwords or credit card numbers inside request logs."
    ],
    bestPractices: [
      "Always print JSON logs to <code>stdout</code> so Docker and cloud log collectors index them easily.",
      "Never log sensitive headers (<code>Authorization</code>), passwords, or JWTs."
    ],
    quickRevision: [
      "Use Python <code>logging</code> (JSON format) with levels and <code>request_id</code>—never <code>print()</code>.",
      "<code>/health/live</code> checks only the app process; <code>/health/ready</code> checks Postgres/Redis.",
      "Use Prometheus + Grafana for graphs, OpenTelemetry for tracing, and Sentry for crash alerts."
    ],
    relatedConcepts: [
      { id: "module-10-middleware", label: "Module 10: Request ID Middleware" },
      { id: "module-23-deployment", label: "Module 23: Production Deployment" }
    ],
    interviewQuestions: [
      {
        q: "What is the difference between a Liveness check and a Readiness check?",
        a: "Liveness (/health/live) checks only if the FastAPI process is alive and not frozen—it never queries external databases. Readiness (/health/ready) checks if PostgreSQL and Redis are reachable so the load balancer knows whether to send traffic.",
        followUp: "How do you trace one user click across 3 FastAPI microservices? (Pass an X-Request-ID or OpenTelemetry trace header in HTTPX calls and log it in every service.)"
      }
    ],
    exercises: [
      {
        id: "ex-m24-1",
        difficulty: "Medium",
        title: "Attach Request ID to Logs",
        prompt: "Combine a middleware that sets token = request_id_ctx.set(req_id) (and resets it in finally) with JsonFormatter.",
        hint: "Use try: return await call_next(request) finally: request_id_ctx.reset(token)."
      }
    ]
  },

  // =========================================================================
  // MODULE 25: MICROSERVICES WITH FASTAPI
  // =========================================================================
  {
    id: "module-25-microservices",
    moduleNumber: 25,
    title: "Microservices with FastAPI",
    phase: "Production & AI",
    readTime: "24 min",
    summary: "Understand Monolith vs Microservices in simple terms, how services talk (REST, gRPC, Kafka/RabbitMQ/Redis), API Gateways, Database-per-Service, and the Circuit Breaker pattern.",
    checklist: [
      "Know when a Modular Monolith is better than Microservices",
      "Understand API Gateway, Service Discovery, and Database-per-Service",
      "Compare REST, gRPC, and async Message Queues (Redis Pub/Sub, RabbitMQ, Kafka)",
      "Protect services from chain-reaction crashes using Timeouts, Retries, and Circuit Breakers"
    ],
    whatIsIt: `
      <p>A <strong>Monolith</strong> is one single FastAPI application holding all features (Users, Orders, Payments) in one project. <strong>Microservices</strong> means splitting those features into separate small FastAPI apps that run independently and talk over a network.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Scale Only What Needs Power:</strong> If your AI inference service needs heavy GPU servers while your Auth service needs tiny CPUs, microservices let you scale them separately.</li>
        <li><strong>Independent Teams:</strong> Large companies with 50+ engineers let each team deploy their own service without waiting for everyone else.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>One Kitchen vs Food Court Example:</strong><br>
        • A <strong>Monolith</strong> is one restaurant kitchen making pizza, pasta, and coffee—simple, fast to manage for a small team.<br>
        • <strong>Microservices</strong> are a mall food court with separate stalls (Auth Stall, Order Stall, ML Stall). A front receptionist (<strong>API Gateway</strong>) sends customers to the right stall, and stalls send notes to each other using a ticket bell (<strong>Kafka / RabbitMQ</strong>).<br>
        If the Coffee Stall's machine breaks, a <strong>Circuit Breaker</strong> stops sending coffee tickets for 30 seconds so the whole food court doesn't get jammed!
      </div>
    `,
    howItWorks: `
      <p>How FastAPI microservices work together:</p>
      <ol>
        <li><strong>API Gateway:</strong> The single front door (like Nginx or Kong) that checks rate limits/auth and routes <code>/orders</code> to Order Service and <code>/users</code> to User Service.</li>
        <li><strong>Service-to-Service Communication:</strong> Services call each other directly via <strong>REST (HTTPX)</strong> or super-fast binary <strong>gRPC</strong>—or send background events through <strong>Message Queues</strong> (Redis Pub/Sub, RabbitMQ, or Kafka).</li>
        <li><strong>Database per Service:</strong> Each service owns its own database. Order Service never runs SQL directly on Auth Service's tables.</li>
        <li><strong>Circuit Breaker &amp; Sagas:</strong> If Payment Service goes down, a <strong>Circuit Breaker</strong> stops calling it for 20 seconds so Order Service fails fast instead of hanging. For multi-service workflows, a <strong>Saga</strong> sends an undo event if step 2 fails!</li>
      </ol>
    `,
    diagramId: "microservices-arch",
    subtopicsHtml: `
      <h3>Monolith vs Microservices</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Feature</th><th>Modular Monolith (1 App)</th><th>Microservices (Many Apps)</th></tr></thead>
          <tbody>
            <tr><td><strong>Speed to Build</strong></td><td>Very fast; simple debugging</td><td>Slower; needs Docker/K8s &amp; tracing</td></tr>
            <tr><td><strong>Communication</strong></td><td>Instant Python function calls</td><td>Network calls (HTTPX, gRPC, Kafka)</td></tr>
            <tr><td><strong>Best For</strong></td><td>Startups, solo devs, small/medium teams</td><td>Large teams &amp; heavy separate workloads (like GPU AI)</td></tr>
          </tbody>
        </table>
      </div>
    `,
    intro: "Let's write a simple Circuit Breaker protecting an Order Service when it calls a downstream Payment Service over HTTPX.",
    codeExamples: [
      {
        goal: "Protect one FastAPI service from hanging when another service goes down using a Circuit Breaker.",
        label: "microservices/circuit_breaker.py",
        lang: "python",
        code: `import time
import httpx
from fastapi import FastAPI, HTTPException

app = FastAPI()


class SimpleCircuitBreaker:
    def __init__(self, max_failures: int = 3, wait_seconds: int = 20):
        self.max_failures = max_failures
        self.wait_seconds = wait_seconds
        self.failures = 0
        self.opened_at: float | None = None

    def allow_request(self) -> bool:
        if self.opened_at is None:
            return True
        # After wait_seconds, let one test call through
        if time.time() - self.opened_at >= self.wait_seconds:
            self.failures = 0
            self.opened_at = None
            return True
        return False

    def record_success(self):
        self.failures = 0
        self.opened_at = None

    def record_failure(self):
        self.failures += 1
        if self.failures >= self.max_failures:
            self.opened_at = time.time()


breaker = SimpleCircuitBreaker()


@app.get("/checkout-status/{order_id}")
async def check_payment(order_id: int):
    if not breaker.allow_request():
        raise HTTPException(status_code=503, detail="Payment service resting; please try again shortly")

    try:
        async with httpx.AsyncClient(timeout=2.0) as client:
            # Uses Docker/Kubernetes service name 'payment-service' (Service Discovery)
            res = await client.get(f"http://payment-service:8001/payments/{order_id}")
            res.raise_for_status()
            breaker.record_success()
            return res.json()
    except Exception:
        breaker.record_failure()
        raise HTTPException(status_code=502, detail="Payment service could not be reached")`,
        method: "GET",
        url: "http://127.0.0.1:8000/checkout-status/12",
        statusCode: "503 Service Unavailable (when circuit is open)",
        output: `{
  "detail": "Payment service resting; please try again shortly"
}`
      }
    ],
    flowSummary: "Order Service receives request -> checks breaker.allow_request() -> if healthy, calls payment-service:8001 with 2s timeout -> if payment-service fails 3 times, circuit opens for 20s and replies instantly with 503.",
    lineByLine: [
      { code: "if not breaker.allow_request():", explanation: "Returns 503 immediately instead of waiting 2 seconds per user when Payment Service is known down." },
      { code: "http://payment-service:8001/...", explanation: "Docker Compose & Kubernetes automatically translate service names into internal IP addresses." },
      { code: "timeout=2.0", explanation: "Never wait forever on another microservice." }
    ],
    realWorldUseCase: "Large e-commerce platforms, ride-sharing apps, and AI platforms splitting heavy GPU inference away from lightweight user/billing APIs.",
    commonMistakes: [
      "Splitting a brand-new startup app into 10 microservices on day one—start with a clean <strong>Modular Monolith</strong> first!",
      "Letting two microservices read and write to each other's private database tables directly."
    ],
    bestPractices: [
      "Give each microservice its own database and use async queues (RabbitMQ/Kafka) when you don't need an instant answer.",
      "Always pass <code>X-Request-ID</code> and JWT/internal auth tokens between services."
    ],
    quickRevision: [
      "Start with a clean Modular Monolith; split into Microservices only when scale or team size requires it.",
      "Each microservice should own its own database.",
      "Services talk via REST (HTTPX), gRPC, or async queues (Redis/RabbitMQ/Kafka).",
      "Use Timeouts + Circuit Breakers so one broken service doesn't crash the rest."
    ],
    relatedConcepts: [
      { id: "module-15-external-apis", label: "Module 15: Calling Services with HTTPX" },
      { id: "module-23-deployment", label: "Module 23: Docker Compose" }
    ],
    interviewQuestions: [
      {
        q: "Why should every microservice have its own database?",
        a: "If Service A and Service B share one database table, any column change by Team A can break Team B. Separate databases keep services independent so teams can deploy and scale freely.",
        followUp: "What is the Circuit Breaker pattern? (If a downstream service fails repeatedly, stop calling it temporarily and fail fast so timeouts don't pile up.)"
      }
    ],
    exercises: [
      {
        id: "ex-m25-1",
        difficulty: "Hard",
        title: "Two-Service Docker Compose",
        prompt: "Write a docker-compose.yml with two FastAPI services: order-api (port 8000) and inventory-api (port 8001) plus redis.",
        hint: "On the default Compose network, order-api can call http://inventory-api:8001."
      }
    ]
  },

  // =========================================================================
  // MODULE 26: FASTAPI WITH AI AND MACHINE LEARNING
  // =========================================================================
  {
    id: "module-26-ml",
    moduleNumber: 26,
    title: "FastAPI with AI and Machine Learning Model Deployment",
    phase: "Production & AI",
    readTime: "28 min",
    summary: "Learn why FastAPI is the #1 choice for serving ML/AI models: loading Scikit-learn/PyTorch/TensorFlow models once in lifespan, validating inputs, single & batch predictions, image/text APIs, GPU VRAM tips, and Docker.",
    checklist: [
      "Understand why FastAPI is popular for Scikit-learn, PyTorch, and TensorFlow serving",
      "Load saved models (.joblib, .pt, .keras) once in lifespan onto app.state",
      "Build validated single, batch, and image/text prediction endpoints",
      "Avoid freezing the Event Loop or crashing GPU VRAM with too many workers"
    ],
    whatIsIt: `
      <p>Training an ML model in a Jupyter Notebook is only step one. <strong>ML Model Deployment</strong> wraps your trained model (Scikit-learn, PyTorch, or TensorFlow/Keras) inside a FastAPI endpoint so websites, mobile apps, and other services can send new data and receive predictions over HTTP!</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Built in Python:</strong> Your ML model is already Python/NumPy/PyTorch, so FastAPI runs in the exact same ecosystem—no rewriting models in Java or Go.</li>
        <li><strong>Protects Your Model:</strong> Pydantic checks that numbers are in valid ranges and required features aren't missing before your model runs.</li>
        <li><strong>Fast Startup Loading:</strong> Loading a model inside <code>lifespan</code> keeps it warm in memory so predictions take milliseconds instead of seconds.</li>
      </ul>
    `,
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Pizza Oven Example:</strong><br>
        Loading a 500 MB ML model inside your <code>@app.post("/predict")</code> route function is like building a brand-new brick oven every time a customer orders one pizza—way too slow!<br>
        Loading the model <strong>once</strong> inside <code>lifespan</code> is like preheating the oven when the shop opens so every pizza (prediction) comes out in milliseconds!
      </div>
    `,
    howItWorks: `
      <p>Follow these 5 simple rules for production ML APIs:</p>
      <ol>
        <li><strong>Save Model After Training:</strong> Save Scikit-learn models with <code>joblib.dump()</code>, PyTorch models with <code>torch.save()</code>/TorchScript, or export to ONNX.</li>
        <li><strong>Load Once in <code>lifespan</code>:</strong> Load the model into <code>app.state.model</code> on startup (never inside the prediction endpoint).</li>
        <li><strong>Use Normal <code>def</code> for CPU Math:</strong> Predict functions do heavy CPU work, so write <code>def predict(...)</code> (not <code>async def</code>). FastAPI runs it in the Thread Pool so <code>/health</code> stays responsive!</li>
        <li><strong>Watch GPU Memory (VRAM):</strong> If using a GPU model, do <em>not</em> run <code>--workers 4</code>—4 workers will load 4 copies of your model onto the GPU and crash VRAM! Run 1 worker per GPU (with <code>with torch.inference_mode():</code>) and cache repeated inputs in Redis.</li>
        <li><strong>Version &amp; Monitor:</strong> Always return <code>model_version</code> in every prediction JSON so you can track accuracy and speed.</li>
      </ol>
    `,
    intro: "Let's build a complete end-to-end Customer Churn Prediction API supporting single predictions, batch predictions, and image uploads.",
    codeExamples: [
      {
        goal: "Load a trained Scikit-learn model once in lifespan, validate input features with Pydantic, and serve single, batch, and image predictions.",
        label: "ml_api/main.py — End-to-End ML Prediction API",
        lang: "python",
        code: `from contextlib import asynccontextmanager
import time
import joblib
import numpy as np
from fastapi import Depends, FastAPI, File, HTTPException, Request, UploadFile
from pydantic import BaseModel, Field

MODEL_VERSION = "churn-rf-v1.2"


class CustomerFeatures(BaseModel):
    tenure_months: int = Field(ge=0, le=120)
    monthly_charges: float = Field(gt=0, le=10000)
    support_tickets: int = Field(ge=0, le=100)


class PredictionResult(BaseModel):
    churn_probability: float
    will_churn: bool
    model_version: str
    latency_ms: float


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Load model ONCE when the API starts
    try:
        app.state.model = joblib.load("artifacts/churn_model.joblib")
    except FileNotFoundError:
        app.state.model = None  # Fallback demo scoring if file isn't present
    yield
    app.state.model = None


app = FastAPI(title="ML Forge Prediction API", lifespan=lifespan)


def get_model(request: Request):
    return request.app.state.model


# Regular 'def' keeps heavy NumPy/Scikit-learn math off the async Event Loop
@app.post("/predict", response_model=PredictionResult)
def predict_churn(features: CustomerFeatures, model=Depends(get_model)):
    start = time.perf_counter()
    X = np.array([[features.tenure_months, features.monthly_charges, features.support_tickets]])

    if model is not None:
        prob = float(model.predict_proba(X)[0][1])
    else:
        # Simple fallback formula for local testing
        score = -1.5 + 0.02 * features.monthly_charges + 0.4 * features.support_tickets - 0.03 * features.tenure_months
        prob = float(1.0 / (1.0 + np.exp(-score)))

    return PredictionResult(
        churn_probability=round(prob, 4),
        will_churn=prob >= 0.5,
        model_version=MODEL_VERSION,
        latency_ms=round((time.perf_counter() - start) * 1000, 3),
    )


@app.post("/predict/batch", response_model=list[PredictionResult])
def predict_batch(items: list[CustomerFeatures], model=Depends(get_model)):
    if len(items) > 500:
        raise HTTPException(status_code=400, detail="Maximum 500 items per batch")
    return [predict_churn(item, model) for item in items]


@app.post("/predict/image")
async def predict_image(file: UploadFile = File(...)):
    if file.content_type not in {"image/jpeg", "image/png"}:
        raise HTTPException(status_code=415, detail="Please upload a JPEG or PNG image")
    image_bytes = await file.read()
    # Next step with PyTorch/Keras: open io.BytesIO(image_bytes) with PIL and run model
    return {"filename": file.filename, "bytes": len(image_bytes), "label": "cat", "confidence": 0.96}`,
        method: "POST",
        url: "http://127.0.0.1:8000/predict",
        statusCode: "200 OK",
        requestBody: `{
  "tenure_months": 4,
  "monthly_charges": 89.5,
  "support_tickets": 5
}`,
        output: `{
  "churn_probability": 0.8975,
  "will_churn": true,
  "model_version": "churn-rf-v1.2",
  "latency_ms": 0.142
}`
      }
    ],
    flowSummary: "Server starts -> lifespan loads churn_model.joblib into app.state -> client sends CustomerFeatures JSON -> Pydantic checks numbers -> predict_churn runs in Thread Pool -> returns PredictionResult with probability and model_version.",
    lineByLine: [
      { code: "app.state.model = joblib.load(...)", explanation: "Loads the saved ML model once at startup instead of reloading it on every user click." },
      { code: "def predict_churn(...):", explanation: "Uses a normal def route so CPU-heavy prediction math doesn't freeze async endpoints." },
      { code: "model_version: str", explanation: "Records which model version produced each prediction for tracking and A/B tests." },
      { code: "if len(items) > 500:", explanation: "Stops huge batch uploads from running out of RAM." }
    ],
    realWorldUseCase: "Fraud detection, customer churn prediction, recommendation engines, spam text classification, medical image scanning, and Dockerized AI microservices.",
    commonMistakes: [
      "Calling <code>joblib.load()</code> or <code>torch.load()</code> inside the <code>/predict</code> function—makes every prediction terribly slow!",
      "Running <code>uvicorn --workers 8</code> with a large PyTorch GPU model, causing 8 copies to fill up GPU VRAM and crash immediately."
    ],
    bestPractices: [
      "Run a dummy warmup prediction inside <code>lifespan</code> so the very first real user gets fast speed.",
      "Wrap your ML API in a pinned <code>Dockerfile</code> (with exact <code>numpy</code> / <code>scikit-learn</code> / <code>torch</code> versions matching training) and cache frequent predictions in Redis."
    ],
    quickRevision: [
      "Load ML models once during <code>lifespan</code> onto <code>app.state</code>.",
      "Validate model input features with Pydantic <code>Field()</code> rules.",
      "Use normal <code>def</code> for CPU model predictions; use 1 worker per GPU to avoid VRAM crashes.",
      "Always include <code>model_version</code> and <code>latency_ms</code> in ML responses."
    ],
    relatedConcepts: [
      { id: "module-14-async", label: "Module 14: CPU Work vs Event Loop" },
      { id: "module-23-deployment", label: "Module 23: Dockerizing Your ML API" }
    ],
    interviewQuestions: [
      {
        q: "Why does running uvicorn --workers 4 often crash a large PyTorch GPU API?",
        a: "Each Uvicorn worker is a separate process and loads its own copy of the model onto the GPU. 4 copies of a large model quickly overflow GPU VRAM. Use 1 worker per GPU container instead.",
        followUp: "Where should you load your Scikit-learn or PyTorch model in FastAPI? (Once during startup inside the lifespan function, saved on app.state.)"
      }
    ],
    exercises: [
      {
        id: "ex-m26-1",
        difficulty: "Hard",
        title: "Text Sentiment Prediction Endpoint",
        prompt: "Create POST /predict/sentiment accepting text (min_length=3, max_length=1000) and returning {'sentiment': 'positive'|'negative', 'confidence': float, 'model_version': 'v1'}.",
        hint: "Load your pipeline/vectorizer in lifespan onto app.state.model and validate text length with Field()."
      }
    ]
  }
];
