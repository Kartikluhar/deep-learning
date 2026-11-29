/**
 * MLForge FastAPI Curriculum — Modules 21 to 26
 * Advanced FastAPI & Lifespan, Architecture & Design Patterns, Deployment & Production,
 * Logging & Observability, Microservices, and FastAPI for AI & Machine Learning.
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
    summary: "Master modern lifespan context managers, app.state & request.state, Custom APIRoute subclasses, mounted sub-applications, API versioning (/v1, /v2), Generic[T] response envelopes, and modular monolith boundaries.",
    checklist: [
      "Replace deprecated @app.on_event('startup') with @asynccontextmanager lifespan",
      "Share pools, HTTPX clients, and ML models safely via app.state",
      "Build custom APIRoute wrappers, mounted sub-apps, and API versioning",
      "Create reusable Generic[T] API response envelopes"
    ],
    intro: "Moving beyond standard CRUD requires mastering FastAPI's lifecycle hooks, extensible routing classes, sub-application mounting, and typed generic response envelopes.",
    whatIsIt: `
      <p>Advanced FastAPI gives you hooks into application startup/shutdown (<code>lifespan</code>), per-route timing/logging (<code>APIRoute</code>), isolated sub-apps (<code>app.mount</code>), and type-safe <code>Generic[T]</code> wrappers.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Clean Resource Lifecycles:</strong> Open HTTPX pools, Redis clients, or ML models once on startup and close them gracefully on SIGTERM shutdown.</li>
        <li><strong>Zero-Break API Evolution:</strong> Mount <code>v1</code> and <code>v2</code> routers cleanly while preserving backwards compatibility.</li>
      </ul>
    `,
    howItWorks: `
      <p>Pass an <code>@asynccontextmanager</code> <code>lifespan(app: FastAPI)</code> function to <code>FastAPI(lifespan=lifespan)</code>. Code before <code>yield</code> executes before serving requests; code after <code>yield</code> executes on shutdown. Store shared singletons on <code>app.state</code> (or yield a state dict in newer Starlette) and read them from <code>request.app.state</code> inside dependencies.</p>
    `,
    realWorldUseCase: "An enterprise platform mounts an internal Admin sub-app at <code>/admin-api</code> with its own OpenAPI docs, exposes public <code>/api/v1</code> and <code>/api/v2</code> routers, and wraps every list endpoint in <code>ApiResponse[Page[T]]</code>.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Coffee Shop Opening &amp; Closing Checklist Analogy:</strong> <code>lifespan</code> is the manager's opening/closing checklist: unlock doors and preheat the espresso machine (<code>app.state.db_pool</code>) before the first customer enters (<code>yield</code>), and purge/turn off machines cleanly at closing time!
      </div>
    `,
    subtopicsHtml: `
      <h3>API Versioning Strategies &amp; Modular Monolith</h3>
      <ul>
        <li><strong>URL Path Versioning (Most Common):</strong> <code>/api/v1/users</code> and <code>/api/v2/users</code> via separate <code>APIRouter</code> prefixes—clear, cacheable, easy to route in Nginx.</li>
        <li><strong>Sub-Applications (<code>app.mount("/v2", v2_app)</code>):</strong> Gives <code>/v2/docs</code> its own completely independent Swagger UI and middleware stack.</li>
        <li><strong>Modular Monolith:</strong> Organize domains (<code>billing/</code>, <code>auth/</code>, <code>catalog/</code>) as self-contained packages communicating through public service interfaces before ever splitting into microservices.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "advanced/lifespan_generics_route.py",
        lang: "python",
        code: `from contextlib import asynccontextmanager
import time
from typing import Generic, TypeVar
import httpx
from fastapi import APIRouter, FastAPI, Request, Response
from fastapi.routing import APIRoute
from pydantic import BaseModel

T = TypeVar("T")


class ApiResponse(BaseModel, Generic[T]):
    success: bool = True
    data: T
    message: str = "OK"


class TimedRoute(APIRoute):
    def get_route_handler(self):
        original_handler = super().get_route_handler()

        async def custom_handler(request: Request) -> Response:
            start = time.perf_counter()
            response = await original_handler(request)
            response.headers["X-Route-Time-Ms"] = f"{(time.perf_counter() - start) * 1000:.2f}"
            return response

        return custom_handler


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: initialize shared pools/clients once
    app.state.http_client = httpx.AsyncClient(timeout=5.0)
    yield
    # Shutdown: gracefully close connections
    await app.state.http_client.aclose()


app = FastAPI(title="Advanced FastAPI", lifespan=lifespan)
v1_router = APIRouter(prefix="/api/v1", route_class=TimedRoute)


@v1_router.get("/ping", response_model=ApiResponse[dict[str, str]])
async def ping(request: Request):
    # Access shared app.state singleton
    client_open = not request.app.state.http_client.is_closed
    return ApiResponse(data={"status": "ok", "http_pool": str(client_open)})


app.include_router(v1_router)`
      }
    ],
    lineByLine: [
      { code: "@asynccontextmanager async def lifespan(app: FastAPI):", explanation: "Modern FastAPI lifecycle hook replacing deprecated @app.on_event('startup'/'shutdown')." },
      { code: "app.state.http_client = httpx.AsyncClient(...)", explanation: "Shares one pooled client across all requests without global module-level side effects." },
      { code: "class TimedRoute(APIRoute):", explanation: "Customizes route execution per router without touching global middleware." },
      { code: "class ApiResponse(BaseModel, Generic[T]):", explanation: "Pydantic v2 Generic model generating exact typed OpenAPI schemas for any T." }
    ],
    commonMistakes: [
      "Using deprecated <code>@app.on_event('startup')</code>—it is deprecated in modern FastAPI in favor of <code>lifespan</code>.",
      "Forgetting to use <code>with TestClient(app) as client:</code> in tests, which skips running <code>lifespan</code>."
    ],
    bestPractices: [
      "Keep <code>lifespan</code> startup fast and fail loudly if critical dependencies (DB/Redis/ML weights) are unreachable.",
      "Use <code>Generic[T]</code> for standardized pagination envelopes (<code>Page[StudentOut]</code>)."
    ],
    relatedConcepts: [
      { id: "module-22-architecture", label: "Module 22: Clean Architecture & Patterns" },
      { id: "module-26-ml", label: "Module 26: Loading ML Models in Lifespan" }
    ],
    interviewQuestions: [
      {
        q: "Why did FastAPI replace @app.on_event('startup'/'shutdown') with lifespan?",
        a: "lifespan uses a single async context manager so resources initialized before yield are guaranteed cleanup in the same scope after yield—matching ASGI lifespan spec cleanly without shared global state.",
        followUp: "How do you inspect or customize the OpenAPI schema? (Override app.openapi with a custom function that caches app.openapi_schema.)"
      }
    ],
    exercises: [
      {
        id: "ex-m21-1",
        difficulty: "Hard",
        title: "Generic Paginated Response + Lifespan",
        prompt: "Build a Page[T] Pydantic v2 generic schema (items: list[T], total: int, page: int) and a lifespan hook initializing an in-memory cache dictionary on app.state.",
        hint: "Use class Page(BaseModel, Generic[T]): and access request.app.state.cache."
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
    summary: "Architect scalable, maintainable FastAPI backends using Layered & Clean Architecture, Repository Pattern, Service Layer, Unit of Work, Factory Pattern, SOLID & DRY principles, and Dependency Inversion.",
    checklist: [
      "Separate Router, Service, Repository, Schema, Model, Config, and Core layers",
      "Apply SOLID (especially Single Responsibility & Dependency Inversion) in FastAPI",
      "Implement Repository + Service + Unit of Work patterns cleanly",
      "Design a production-ready folder layout where every file has a clear role"
    ],
    intro: "Putting SQL queries directly inside router functions works for 3 endpoints—and turns into an untestable tangle at 50 endpoints. Clean layered architecture keeps FastAPI backends joyful to scale for years.",
    whatIsIt: `
      <p><strong>Layered / Clean Architecture</strong> separates HTTP transport (Routers), business rules (Services), data persistence (Repositories), validation contracts (Schemas), and ORM tables (Models) into distinct boundaries.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Testability:</strong> Unit-test business rules in Services without spinning up HTTP or real PostgreSQL.</li>
        <li><strong>Zero Framework Lock-In:</strong> Services don't import <code>fastapi</code>—you can call the exact same Service from a Celery worker or CLI script!</li>
      </ul>
    `,
    howItWorks: `
      <p>Dependencies flow strictly downward: <strong>Router</strong> (validates HTTP/JWT, calls Service) -> <strong>Service</strong> (enforces business rules, orchestrates transactions) -> <strong>Repository</strong> (runs SQLAlchemy queries) -> <strong>Database</strong>. Dependencies are injected via FastAPI <code>Depends()</code> (Dependency Inversion).</p>
    `,
    realWorldUseCase: "Fintech and SaaS teams use Service + Repository + Unit of Work so transferring funds debits Account A, credits Account B, and writes an Audit row atomically in one transaction—callable from both REST APIs and background jobs.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Restaurant Roles Analogy:</strong> The <strong>Router</strong> is the waiter (speaks HTTP/JSON); the <strong>Service</strong> is the head chef (knows recipes &amp; business rules); the <strong>Repository</strong> is the pantry manager (fetches raw ingredients from SQL/Redis). The waiter never walks into the freezer, and the pantry manager never talks to customers!
      </div>
    `,
    subtopicsHtml: `
      <h3>Production Folder Structure Explained</h3>
      <div class="fastapi-table-wrap">
        <table class="fastapi-table">
          <thead><tr><th>Layer / File</th><th>Responsibility</th></tr></thead>
          <tbody>
            <tr><td><code>app/core/config.py</code></td><td>Typed <code>BaseSettings</code> env config</td></tr>
            <tr><td><code>app/core/security.py</code></td><td>Argon2 hashing, JWT encode/decode</td></tr>
            <tr><td><code>app/db/session.py</code></td><td>SQLAlchemy Engine &amp; <code>get_db</code> session dependency</td></tr>
            <tr><td><code>app/models/</code></td><td>SQLAlchemy ORM table definitions</td></tr>
            <tr><td><code>app/schemas/</code></td><td>Pydantic v2 request/response DTOs</td></tr>
            <tr><td><code>app/repositories/</code></td><td>Pure DB queries (CRUD, filters, joins)</td></tr>
            <tr><td><code>app/services/</code></td><td>Business logic, domain exceptions, orchestration</td></tr>
            <tr><td><code>app/api/v1/routers/</code></td><td>Thin HTTP endpoints calling Services via <code>Depends()</code></td></tr>
          </tbody>
        </table>
      </div>
    `,
    codeExamples: [
      {
        label: "architecture/repo_service_router.py — Repository + Service + Router",
        lang: "python",
        code: `from typing import Annotated, Protocol
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session


# 1. Repository Protocol (Dependency Inversion Principle)
class UserRepoProtocol(Protocol):
    def get_by_email(self, email: str): ...
    def create(self, email: str, hashed_pw: str): ...


# 2. Concrete SQLAlchemy Repository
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


# 3. Pure Service Layer (No FastAPI HTTP imports!)
class UserService:
    def __init__(self, repo: UserRepoProtocol):
        self.repo = repo

    def register_user(self, email: str, raw_password: str):
        if self.repo.get_by_email(email):
            raise ValueError("Email already registered")
        return self.repo.create(email, hash_password(raw_password))


# 4. Dependency Factory + Thin Router
def get_user_service(db: Session = Depends(get_db)) -> UserService:
    return UserService(repo=SqlAlchemyUserRepo(db))


router = APIRouter(prefix="/users", tags=["Users"])


@router.post("/", status_code=201)
def register(payload: UserCreate, service: Annotated[UserService, Depends(get_user_service)]):
    try:
        return service.register_user(payload.email, payload.password)
    except ValueError as err:
        raise HTTPException(status_code=409, detail=str(err))`
      }
    ],
    lineByLine: [
      { code: "class UserRepoProtocol(Protocol):", explanation: "Defines an interface so UserService depends on an abstraction, not concrete SQLAlchemy (SOLID 'D')." },
      { code: "class SqlAlchemyUserRepo:", explanation: "Encapsulates all SQL queries in one place—easy to swap or optimize." },
      { code: "class UserService:", explanation: "Contains pure Python business logic reusable by CLI, Celery, or tests." },
      { code: "def get_user_service(db=Depends(get_db)):", explanation: "Factory dependency wiring Repo + Service cleanly per request." }
    ],
    commonMistakes: [
      "Importing <code>HTTPException</code> inside <code>services/</code> or <code>repositories/</code>—ties business logic permanently to HTTP.",
      "Over-engineering a 3-endpoint microservice with 12 abstraction layers when a clean <code>router + service + schema</code> layout suffices."
    ],
    bestPractices: [
      "Keep routers thin: parse input, call one Service method, return output.",
      "Use the <strong>Unit of Work</strong> pattern when multiple repositories must commit or roll back together in one atomic transaction."
    ],
    relatedConcepts: [
      { id: "module-6-di", label: "Module 6: Dependency Injection" },
      { id: "module-21-advanced", label: "Module 21: Modular Monolith" }
    ],
    interviewQuestions: [
      {
        q: "Explain the difference between a Service layer and a Repository layer in FastAPI.",
        a: "The Repository layer handles only data access (SQLAlchemy queries, Redis lookups) with no business rules. The Service layer implements business rules, validation logic, and transaction orchestration across one or more repositories.",
        followUp: "How does Unit of Work complement Repository? (It coordinates a single shared Session across multiple repositories so all changes commit or roll back atomically.)"
      }
    ],
    exercises: [
      {
        id: "ex-m22-1",
        difficulty: "Medium",
        title: "Refactor Fat Route into Service + Repository",
        prompt: "Take a fat POST /enrollments route that checks student existence, checks course capacity, and inserts an enrollment row, and split it into EnrollmentRepo, EnrollmentService, and a thin router.",
        hint: "Raise domain exceptions like CourseFullError in EnrollmentService and handle them in the router or global handler."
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
    summary: "Ship FastAPI reliably to production: Uvicorn workers & Gunicorn, multi-stage Dockerfiles, Docker Compose (FastAPI + PostgreSQL + Redis), Nginx reverse proxy with SSL, Alembic deploy migrations, AWS EC2/ECS, Render/Railway, and GitHub Actions CI/CD.",
    checklist: [
      "Configure production ASGI servers (uvicorn --workers or gunicorn -k uvicorn.workers.UvicornWorker)",
      "Build lean multi-stage Dockerfiles running as a non-root user",
      "Orchestrate FastAPI + PostgreSQL + Redis via Docker Compose",
      "Set up Nginx reverse proxy, HTTPS/SSL, health checks, and GitHub Actions CI/CD"
    ],
    intro: "Running uvicorn --reload on localhost is only for development. Production deployment requires process supervision across CPU cores, containerization, reverse proxies with TLS, automated DB migrations, and graceful shutdowns.",
    whatIsIt: `
      <p><strong>Production Deployment</strong> packages your FastAPI app into a reproducible container (Docker), runs multiple ASGI worker processes, sits behind a TLS reverse proxy (Nginx/ALB), and deploys automatically via CI/CD.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Multi-Core Utilization:</strong> A single Uvicorn process uses 1 CPU core. Running <code>workers = 2 * cores + 1</code> (or Kubernetes pod replicas) utilizes all hardware.</li>
        <li><strong>Zero-Downtime &amp; Portability:</strong> Docker ensures identical Python, OS, and dependency versions from laptop to AWS ECS, Render, or VPS.</li>
      </ul>
    `,
    howItWorks: `
      <p>Client HTTPS requests hit <strong>Nginx / AWS ALB</strong> (terminating SSL, enforcing body limits, buffering slow clients) -> reverse-proxied over HTTP to <strong>Uvicorn/Gunicorn workers</strong> -> FastAPI processes requests -> PostgreSQL &amp; Redis. Before new containers receive traffic, CI/CD or an entrypoint runs <code>alembic upgrade head</code> and hits <code>GET /health</code>.</p>
    `,
    realWorldUseCase: "A team pushes to <code>main</code> -> GitHub Actions runs <code>pytest</code> &amp; <code>ruff</code> -> builds a slim Docker image -> pushes to ECR -> runs Alembic migrations -> performs a rolling deploy on AWS ECS Fargate with zero dropped requests.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Food Truck vs Commercial Restaurant Analogy:</strong> Running <code>uvicorn --reload</code> on your laptop is cooking in a home kitchen. Production uses <strong>Docker</strong> (standardized commercial kitchen), <strong>Multiple Workers</strong> (4 chefs working simultaneously), and <strong>Nginx</strong> (the front host greeting guests, checking IDs, and handing tickets to chefs)!
      </div>
    `,
    subtopicsHtml: `
      <h3>Cloud Hosting Options Comparison</h3>
      <ul>
        <li><strong>Render / Railway / Fly.io:</strong> Fastest zero-DevOps PaaS—connect GitHub repo + managed Postgres and deploy with automatic HTTPS in 5 minutes.</li>
        <li><strong>VPS / AWS EC2 + Docker Compose + Nginx + Certbot:</strong> Full control and lowest cost for predictable single-server workloads.</li>
        <li><strong>AWS ECS Fargate / Kubernetes:</strong> Auto-scaling container orchestration—run <strong>1 Uvicorn process per container</strong> (<code>fastapi run</code> / <code>uvicorn --workers 1</code>) and let ECS/K8s scale container replicas!</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "Dockerfile — Lean Production Multi-Stage Build (Non-Root)",
        lang: "dockerfile",
        code: `FROM python:3.12-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip wheel --no-cache-dir --no-deps --wheel-dir /wheels -r requirements.txt

FROM python:3.12-slim
WORKDIR /app
RUN addgroup --system app && adduser --system --group app
COPY --from=builder /wheels /wheels
RUN pip install --no-cache /wheels/*
COPY ./app ./app

USER app
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health')"
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]`
      },
      {
        label: "docker-compose.yml — FastAPI + PostgreSQL + Redis",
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
        label: "nginx.conf — Reverse Proxy with WebSocket & Proxy Headers",
        lang: "nginx",
        code: `server {
    listen 443 ssl http2;
    server_name api.mlforge.dev;
    client_max_body_size 10M;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        # Required for WebSockets:
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}`
      }
    ],
    lineByLine: [
      { code: "USER app", explanation: "Runs FastAPI as an unprivileged non-root user inside Docker for container security." },
      { code: "--workers 4", explanation: "Spawns 4 Uvicorn worker processes on a VPS/VM (use 1 worker per pod in Kubernetes/ECS)." },
      { code: "proxy_set_header X-Forwarded-Proto $scheme", explanation: "Tells FastAPI/Uvicorn (--proxy-headers) that the original client connection used HTTPS." },
      { code: "condition: service_healthy", explanation: "Waits until Postgres passes pg_isready before starting FastAPI." }
    ],
    commonMistakes: [
      "Running <code>uvicorn --reload</code> in Docker production—causes high CPU usage and breaks graceful shutdowns.",
      "Running multiple workers inside a Kubernetes pod with tight memory limits—prefer 1 worker per container and let K8s/ECS scale containers."
    ],
    bestPractices: [
      "Add <code>--proxy-headers --forwarded-allow-ips='*'</code> (when behind trusted Nginx/ALB) so client IP logging and redirect URLs reflect HTTPS correctly.",
      "Run <code>alembic upgrade head</code> as a dedicated pre-deploy migration step/job before rolling out new worker containers."
    ],
    relatedConcepts: [
      { id: "module-24-logging", label: "Module 24: Health Checks & Observability" },
      { id: "module-26-ml", label: "Module 26: Dockerizing ML APIs" }
    ],
    interviewQuestions: [
      {
        q: "How do Gunicorn + Uvicorn workers work together, and when do you use uvicorn --workers vs Kubernetes scaling?",
        a: "On a single VM/VPS, Gunicorn (with -k uvicorn.workers.UvicornWorker) or uvicorn --workers N manages multiple ASGI worker processes across CPU cores and restarts crashed workers. In Kubernetes/ECS, you typically run 1 Uvicorn worker per container and let the orchestrator scale pods.",
        followUp: "How do you run database migrations safely during deployment? (Run alembic upgrade head in a pre-deploy CI/CD step using backward-compatible migrations before swapping traffic.)"
      }
    ],
    exercises: [
      {
        id: "ex-m23-1",
        difficulty: "Medium",
        title: "GitHub Actions CI Workflow",
        prompt: "Write a .github/workflows/ci.yml that installs dependencies, runs pytest, and builds the Docker image on every push to main.",
        hint: "Use actions/checkout@v4, actions/setup-python@v5, and docker/build-push-action@v6."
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
    summary: "Gain full production observability: structured JSON logging, request correlation IDs, liveness vs readiness health checks (/health/live, /health/ready), Prometheus metrics, Grafana dashboards, OpenTelemetry tracing, and Sentry error tracking.",
    checklist: [
      "Configure structured JSON logging with request correlation IDs",
      "Implement separate Liveness (/health/live) and Readiness (/health/ready) probes",
      "Expose Prometheus request latency/count metrics for Grafana",
      "Understand OpenTelemetry distributed tracing and Sentry error tracking"
    ],
    intro: "Never deploy a black box. When an API slows down at 3 AM, structured logs, Prometheus latency histograms, health probes, and OpenTelemetry traces pinpoint the exact failing database query or microservice in seconds.",
    whatIsIt: `
      <p><strong>Observability</strong> rests on three pillars: <strong>Logs</strong> (structured JSON event records), <strong>Metrics</strong> (Prometheus counters/histograms graphed in Grafana), and <strong>Traces</strong> (OpenTelemetry spans across services).</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Fast Root-Cause Analysis:</strong> Search logs by <code>request_id</code> instead of grepping unstructured <code>print()</code> lines.</li>
        <li><strong>Smart Load Balancers:</strong> Readiness checks prevent Nginx/K8s from sending users to a pod whose DB connection is down.</li>
      </ul>
    `,
    howItWorks: `
      <p>Use <code>contextvars</code> to bind a per-request <code>correlation_id</code> into every log record emitted during that async request. Expose <code>/metrics</code> via <code>prometheus-fastapi-instrumentator</code> and instrument HTTP/SQLAlchemy spans with OpenTelemetry.</p>
    `,
    realWorldUseCase: "Kubernetes pings <code>/health/live</code> every 10s (restarts frozen pods) and <code>/health/ready</code> (checks Postgres + Redis before routing traffic), while Grafana alerts Slack if p99 latency exceeds 500ms.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Car Dashboard Analogy:</strong> <strong>Health checks</strong> are the engine check light; <strong>Prometheus/Grafana</strong> are the speedometer and RPM gauges; <strong>Structured Logs</strong> are the black-box flight recorder; and <strong>OpenTelemetry</strong> tracks every millisecond of a trip across toll booths!
      </div>
    `,
    subtopicsHtml: `
      <h3>Liveness vs Readiness Probes</h3>
      <ul>
        <li><strong>Liveness (<code>/health/live</code>):</strong> Returns 200 immediately if the Python event loop is alive. Do <em>not</em> query the database here (otherwise a temporary DB blip restarts all your API containers!).</li>
        <li><strong>Readiness (<code>/health/ready</code>):</strong> Runs fast <code>SELECT 1</code> on Postgres and <code>PING</code> on Redis—returns 503 if dependencies are down so the load balancer temporarily stops routing traffic to this instance.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "observability/health_and_logging.py",
        lang: "python",
        code: `import contextvars
import json
import logging
from fastapi import APIRouter, FastAPI, HTTPException
from prometheus_fastapi_instrumentator import Instrumentator
from sqlalchemy import text

correlation_id_ctx: contextvars.ContextVar[str] = contextvars.ContextVar("correlation_id", default="-")


class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        log_obj = {
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "request_id": correlation_id_ctx.get(),
        }
        return json.dumps(log_obj)


app = FastAPI()
# Automatically exposes /metrics for Prometheus scraping
Instrumentator().instrument(app).expose(app, include_in_schema=False)


@app.get("/health/live", tags=["Health"])
async def liveness():
    return {"status": "alive"}


@app.get("/health/ready", tags=["Health"])
async def readiness():
    try:
        # Run lightweight DB/Redis ping here: await db.execute(text("SELECT 1"))
        return {"status": "ready", "database": "ok", "redis": "ok"}
    except Exception:
        raise HTTPException(status_code=503, detail="Dependencies unavailable")`
      }
    ],
    lineByLine: [
      { code: "contextvars.ContextVar('correlation_id')", explanation: "Async-safe storage carrying the request_id across awaited coroutines without passing it everywhere." },
      { code: "Instrumentator().instrument(app).expose(app)", explanation: "Tracks request counts, status codes, and latency buckets at /metrics for Prometheus + Grafana." },
      { code: "/health/live vs /health/ready", explanation: "Separates process health from downstream dependency readiness." }
    ],
    commonMistakes: [
      "Using <code>print()</code> instead of Python <code>logging</code>—prints lack log levels, timestamps, JSON structure, and correlation IDs.",
      "Checking PostgreSQL inside the <em>liveness</em> probe—a 5-second DB failover causes Kubernetes to kill-loop every healthy API pod!"
    ],
    bestPractices: [
      "Emit JSON logs to <code>stdout</code> so Docker, CloudWatch, Datadog, or Loki can index fields automatically.",
      "Add Sentry (<code>sentry-sdk[fastapi]</code>) for instant grouped tracebacks in production."
    ],
    relatedConcepts: [
      { id: "module-10-middleware", label: "Module 10: Request ID Middleware" },
      { id: "module-23-deployment", label: "Module 23: Deployment & Docker Healthcheck" }
    ],
    interviewQuestions: [
      {
        q: "What is the difference between a liveness probe and a readiness probe in FastAPI?",
        a: "Liveness checks only whether the application process/event loop is responsive (returns 200 without external DB calls). Readiness checks whether downstream dependencies like PostgreSQL and Redis are reachable before the load balancer sends traffic.",
        followUp: "How do you track a single user request across 3 FastAPI microservices? (Propagate an X-Request-ID / OpenTelemetry traceparent header across HTTPX calls and log it via ContextVar.)"
      }
    ],
    exercises: [
      {
        id: "ex-m24-1",
        difficulty: "Medium",
        title: "Correlation ID Logger",
        prompt: "Combine a FastAPI middleware setting correlation_id_ctx.set(req_id) with JsonFormatter so every log line inside any endpoint includes the active request_id.",
        hint: "Reset the ContextVar token in a finally block: token = correlation_id_ctx.set(...); try: ... finally: correlation_id_ctx.reset(token)."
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
    summary: "Understand monolith vs microservices trade-offs, build independent FastAPI services, design REST & gRPC communication, API Gateways, Database-per-Service, event-driven messaging (Redis Pub/Sub, RabbitMQ, Kafka), Sagas, and Circuit Breakers.",
    checklist: [
      "Decide objectively when a modular monolith beats microservices (and vice versa)",
      "Design Database-per-Service and service-to-service REST/gRPC/Event contracts",
      "Implement resilient inter-service calls with timeouts, retries, and Circuit Breakers",
      "Understand API Gateways, inter-service JWT/mTLS auth, and Saga distributed transactions"
    ],
    intro: "FastAPI's tiny memory footprint and fast startup make it a favorite for microservices. However, splitting a system too early creates distributed complexity—knowing both the patterns and when to use them marks a senior engineer.",
    whatIsIt: `
      <p><strong>Microservices</strong> decompose a large backend into independently deployable FastAPI services (e.g., Auth Service, Order Service, Notification Service), each owning its own codebase, scaling policy, and database.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Independent Scaling:</strong> Scale a GPU ML Inference service to 20 replicas while keeping the Billing service at 2 replicas.</li>
        <li><strong>Fault Isolation &amp; Team Autonomy:</strong> Teams ship independently without coordinating monolith releases.</li>
      </ul>
    `,
    howItWorks: `
      <p>Clients enter through an <strong>API Gateway</strong> (handling auth, rate limiting, routing). Services communicate synchronously via <strong>REST (HTTPX)</strong> or <strong>gRPC</strong> (binary Protobuf for ultra-low latency), or asynchronously via <strong>Message Brokers</strong> (RabbitMQ / Apache Kafka / Redis Pub/Sub). Distributed transactions avoid fragile 2-phase locks by using the <strong>Saga Pattern</strong> (compensating events on failure).</p>
    `,
    diagramId: "microservices-arch",
    realWorldUseCase: "An e-commerce backend runs an API Gateway routing to User, Catalog, Order, and Payment FastAPI services; Order publishes an <code>order.created</code> event to Kafka/RabbitMQ, triggering Payment and Email services asynchronously.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Food Court vs Giant Kitchen Analogy:</strong> A <strong>Monolith</strong> is one kitchen making pizza, sushi, and coffee. <strong>Microservices</strong> are a food court with separate specialized stalls (Order Stall, Payment Stall, Notification Stall) connected by an intercom (<strong>Kafka/RabbitMQ</strong>) and a front ticket counter (<strong>API Gateway</strong>).
      </div>
    `,
    subtopicsHtml: `
      <h3>Key Microservices Patterns</h3>
      <ul>
        <li><strong>Database per Service:</strong> Services never query another service's SQL tables directly—they call its API or subscribe to its domain events.</li>
        <li><strong>Circuit Breaker:</strong> If Service B fails 5 times in a row, Service A opens the circuit and fails fast for 30s instead of piling up hanging timeouts across the system.</li>
        <li><strong>Inter-Service Auth:</strong> Verify user JWTs at the Gateway and forward signed internal service tokens or mTLS certificates downstream.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "microservices/circuit_breaker.py — Resilient Service-to-Service HTTPX Call",
        lang: "python",
        code: `import time
import httpx
from fastapi import FastAPI, HTTPException

app = FastAPI()


class SimpleCircuitBreaker:
    def __init__(self, failure_threshold: int = 3, recovery_seconds: int = 20):
        self.failure_threshold = failure_threshold
        self.recovery_seconds = recovery_seconds
        self.failures = 0
        self.opened_at: float | None = None

    def allow_request(self) -> bool:
        if self.opened_at is None:
            return True
        if time.time() - self.opened_at >= self.recovery_seconds:
            self.failures = 0
            self.opened_at = None
            return True  # Half-open retry allowed
        return False

    def record_success(self):
        self.failures = 0
        self.opened_at = None

    def record_failure(self):
        self.failures += 1
        if self.failures >= self.failure_threshold:
            self.opened_at = time.time()


breaker = SimpleCircuitBreaker()


@app.get("/checkout-status/{order_id}")
async def check_payment_service(order_id: int):
    if not breaker.allow_request():
        raise HTTPException(status_code=503, detail="Payment service circuit open; try shortly")

    try:
        async with httpx.AsyncClient(timeout=2.0) as client:
            res = await client.get(f"http://payment-service:8001/payments/{order_id}")
            res.raise_for_status()
            breaker.record_success()
            return res.json()
    except Exception:
        breaker.record_failure()
        raise HTTPException(status_code=502, detail="Payment service unavailable")`
      }
    ],
    lineByLine: [
      { code: "if not breaker.allow_request():", explanation: "Fails fast in <1ms when downstream service is known unhealthy, preventing cascading failure." },
      { code: "http://payment-service:8001/...", explanation: "Uses Docker Compose / Kubernetes DNS service discovery name instead of hardcoded IPs." },
      { code: "timeout=2.0", explanation: "Strict inter-service timeout bounds latency propagation." }
    ],
    commonMistakes: [
      "Starting a brand-new 2-person startup with 10 microservices—start with a clean <strong>Modular Monolith</strong> and extract services only when scaling or team boundaries demand it.",
      "Sharing one database across multiple services and letting Service A join Service B's private tables—this creates a tightly coupled 'distributed monolith'."
    ],
    bestPractices: [
      "Prefer asynchronous event messaging (Kafka / RabbitMQ) for non-blocking side effects like emails, analytics, and inventory sync.",
      "Always pair retries with timeouts, jitter, and idempotency keys."
    ],
    relatedConcepts: [
      { id: "module-15-external-apis", label: "Module 15: HTTPX & Retries" },
      { id: "module-23-deployment", label: "Module 23: Docker Compose" }
    ],
    interviewQuestions: [
      {
        q: "How do you handle a business workflow spanning Order Service and Payment Service without a distributed SQL lock?",
        a: "Use the Saga pattern (Choreography via events or Orchestration). Order Service creates a PENDING order and emits OrderCreated; if Payment fails, it emits PaymentFailed and Order Service runs a compensating action to mark the order CANCELLED.",
        followUp: "Why should each microservice own its own database? (Loose coupling—each team can change schemas, indexes, or even DB engines independently.)"
      }
    ],
    exercises: [
      {
        id: "ex-m25-1",
        difficulty: "Hard",
        title: "Two-Service Docker Compose Setup",
        prompt: "Design a docker-compose.yml connecting an order-api (port 8000) and inventory-api (port 8001) on a shared bridge network with Redis event messaging.",
        hint: "Services on the same Compose network resolve each other by service name, e.g. http://inventory-api:8001."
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
    summary: "Deploy Scikit-learn, PyTorch, and TensorFlow/Keras models with FastAPI: load weights once during lifespan, validate ML feature vectors with Pydantic, build single & batch prediction endpoints, image/text inference APIs, GPU/GIL considerations, model versioning, and Dockerize an end-to-end ML API.",
    checklist: [
      "Load serialized ML models (.joblib, .pt, .onnx) once inside lifespan onto app.state",
      "Validate numeric, text, and image ML inputs strictly with Pydantic v2 & UploadFile",
      "Implement single + batch prediction endpoints with version metadata",
      "Avoid blocking the async event loop during CPU/GPU inference"
    ],
    intro: "FastAPI is the #1 Python framework in AI and ML engineering—used to serve Scikit-learn pipelines, PyTorch vision/NLP models, ONNX runtimes, and LLM gateways. Because you are learning inside ML Forge, let's build a production-grade ML inference service.",
    whatIsIt: `
      <p><strong>ML Model Serving with FastAPI</strong> wraps trained models behind typed REST endpoints—loading model artifacts into RAM/VRAM once on startup and validating feature payloads before running inference.</p>
    `,
    whyUseIt: `
      <ul>
        <li><strong>Strict Feature Validation:</strong> Pydantic catches missing features, NaN/Inf values, and out-of-range inputs before they crash NumPy/PyTorch.</li>
        <li><strong>Zero Cold-Load Per Request:</strong> Loading a 500 MB model inside <code>lifespan</code> means inference takes 5 ms instead of 4 seconds per request.</li>
      </ul>
    `,
    howItWorks: `
      <p>During <code>lifespan</code> startup, load your model (<code>joblib.load</code> or <code>torch.jit.load</code>) into <code>app.state.models["v1"]</code>. Keep prediction endpoints as regular <code>def</code> (so FastAPI runs CPU-bound inference in a worker threadpool without blocking health checks!) or offload GPU inference cleanly with <code>torch.inference_mode()</code> and batching.</p>
    `,
    realWorldUseCase: "A fraud-detection service loads a Scikit-learn/XGBoost model (v2.3) in <code>lifespan</code>, validates transaction features in Pydantic, scores transactions in 4 ms, logs model version + latency for drift monitoring, and ships in a pinned Docker container.",
    easyExplanation: `
      <div class="fastapi-callout-analogy">
        <strong>Chef &amp; Preheated Oven Analogy:</strong> Loading your ML model inside a route function is like building a new brick oven every time a customer orders pizza! Loading it once inside <code>lifespan</code> keeps the oven preheated 24/7 so every prediction comes out in milliseconds.
      </div>
    `,
    subtopicsHtml: `
      <h3>ML Production Best Practices</h3>
      <ul>
        <li><strong>CPU vs GPU Inference:</strong> Standard CPU inference (Scikit-learn, PyTorch CPU) is CPU-bound—use <code>def predict(...)</code> (threadpool) or multiple Uvicorn workers, or <code>asyncio.to_thread()</code> inside <code>async def</code>. For PyTorch GPU, wrap with <code>with torch.inference_mode():</code> and limit worker count so multiple workers don't duplicate VRAM and OOM the GPU!</li>
        <li><strong>Model Versioning:</strong> Include <code>model_version</code> in every prediction response and expose <code>/api/v1/predict</code> &amp; <code>/api/v2/predict</code> (or query/header routing for A/B canary tests).</li>
        <li><strong>Batch Inference:</strong> Accept <code>list[PredictionInput]</code> so NumPy/PyTorch runs vectorized matrix math in one pass—10x–50x faster than looping one item at a time.</li>
      </ul>
    `,
    codeExamples: [
      {
        label: "ml_api/main.py — End-to-End Scikit-learn + PyTorch Style Inference API",
        lang: "python",
        code: `from contextlib import asynccontextmanager
import io
import time
from typing import Annotated
import joblib
import numpy as np
from fastapi import Depends, FastAPI, File, HTTPException, Request, UploadFile
from pydantic import BaseModel, Field

MODEL_VERSION = "churn-rf-v1.2.0"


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
    # Load serialized model once at startup (fallback demo predictor if file absent)
    try:
        app.state.model = joblib.load("artifacts/churn_model.joblib")
    except FileNotFoundError:
        app.state.model = None
    yield
    app.state.model = None


app = FastAPI(title="ML Forge Inference API", lifespan=lifespan)


def get_model(request: Request):
    return request.app.state.model


# Regular 'def' runs inference in threadpool so /health stays responsive!
@app.post("/predict", response_model=PredictionResult)
def predict_churn(features: CustomerFeatures, model=Depends(get_model)):
    start = time.perf_counter()
    X = np.array([[features.tenure_months, features.monthly_charges, features.support_tickets]])

    if model is not None:
        prob = float(model.predict_proba(X)[0][1])
    else:
        # Deterministic logistic demo score when artifact isn't mounted
        z = -1.5 + 0.02 * features.monthly_charges + 0.4 * features.support_tickets - 0.03 * features.tenure_months
        prob = float(1.0 / (1.0 + np.exp(-z)))

    return PredictionResult(
        churn_probability=round(prob, 4),
        will_churn=prob >= 0.5,
        model_version=MODEL_VERSION,
        latency_ms=round((time.perf_counter() - start) * 1000, 3),
    )


@app.post("/predict/batch", response_model=list[PredictionResult])
def predict_batch(items: Annotated[list[CustomerFeatures], ...], model=Depends(get_model)):
    if len(items) > 500:
        raise HTTPException(status_code=400, detail="Maximum batch size is 500")
    return [predict_churn(item, model) for item in items]


@app.post("/predict/image")
async def predict_image(file: UploadFile = File(...)):
    if file.content_type not in {"image/jpeg", "image/png"}:
        raise HTTPException(status_code=415, detail="Upload JPEG or PNG image")
    raw_bytes = await file.read()
    # Pass io.BytesIO(raw_bytes) to PIL.Image.open() -> torchvision transforms -> model
    return {"filename": file.filename, "bytes": len(raw_bytes), "predicted_class": "cat", "confidence": 0.96}`,
        input: `POST /predict  |  {"tenure_months": 4, "monthly_charges": 89.5, "support_tickets": 5}`,
        output: `{
  "churn_probability": 0.8975,
  "will_churn": true,
  "model_version": "churn-rf-v1.2.0",
  "latency_ms": 0.142
}`
      }
    ],
    lineByLine: [
      { code: "app.state.model = joblib.load(...)", explanation: "Loads trained model weights once during startup rather than per request." },
      { code: "def predict_churn(...):", explanation: "Sync def keeps CPU-bound NumPy/PyTorch inference off the asyncio event loop." },
      { code: "model_version: str", explanation: "Tags every prediction for A/B testing, auditing, and drift monitoring." },
      { code: "if len(items) > 500:", explanation: "Caps batch payload size to protect server memory and latency SLAs." }
    ],
    commonMistakes: [
      "Calling <code>joblib.load()</code> or <code>torch.load()</code> inside the <code>@app.post('/predict')</code> function—reloads gigabytes on every request!",
      "Spawning 8 Gunicorn/Uvicorn workers on a GPU server with an 8 GB VRAM model—8 x 8 GB = 64 GB VRAM crash! Use 1 GPU worker or dedicated Triton/TorchServe + FastAPI gateway."
    ],
    bestPractices: [
      "Warm up the model inside <code>lifespan</code> with a dummy input so JIT/CUDA kernels compile before the first live user hits the API.",
      "Log prediction inputs, latency, and output probabilities asynchronously for model drift monitoring."
    ],
    relatedConcepts: [
      { id: "module-14-async", label: "Module 14: CPU-bound vs Event Loop" },
      { id: "module-23-deployment", label: "Module 23: Dockerizing for Production" }
    ],
    interviewQuestions: [
      {
        q: "What happens if you deploy a 4 GB PyTorch GPU model with uvicorn --workers 8?",
        a: "Each Uvicorn worker is a separate OS process that loads its own copy of the model onto the GPU, attempting to allocate 32 GB of VRAM and causing CUDA Out-Of-Memory errors. Instead, run 1 worker process per GPU (or batch via a queue/Triton) and scale across separate GPU instances.",
        followUp: "Should a Scikit-learn CPU /predict endpoint be async def or def? (Regular def—so FastAPI runs the CPU-bound predict() in the threadpool without stalling async health checks.)"
      }
    ],
    exercises: [
      {
        id: "ex-m26-1",
        difficulty: "Hard",
        title: "End-to-End Iris / Sentiment ML Microservice",
        prompt: "Build a FastAPI app that trains or loads a Scikit-learn pipeline on startup in lifespan, exposes POST /predict and POST /predict/batch with Pydantic validation, and adds a Dockerfile.",
        hint: "Use pydantic.Field constraints matching your training feature ranges and return model_version in the response."
      }
    ]
  }
];
