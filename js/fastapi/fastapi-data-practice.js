/**
 * MLForge FastAPI Interview Preparation & Coding Practice Database
 * Categorized Q&As (Beginner, Intermediate, Advanced, Real-World Scenarios, Production),
 * Interactive Practice MCQs, and 16 Hands-On Coding Exercises across all 14 core areas.
 */

window.MLForge = window.MLForge || {};
window.MLForge.fastapi = window.MLForge.fastapi || {};
window.MLForge.fastapi.data = window.MLForge.fastapi.data || {};

MLForge.fastapi.data.interview = {
  questions: [
    // --- BEGINNER ---
    {
      id: "iq-1",
      level: "Beginner",
      category: "Fundamentals",
      question: "What is FastAPI?",
      shortAnswer: "FastAPI is a modern, high-performance Python web framework for building REST and WebSocket APIs using standard Python type hints.",
      example: `@app.get("/items/{item_id}")\nasync def read_item(item_id: int, q: str | None = None):\n    return {"item_id": item_id, "q": q}`,
      followUp: "Which two core libraries power FastAPI under the hood? (Starlette for web/ASGI and Pydantic for validation/serialization.)"
    },
    {
      id: "iq-2",
      level: "Beginner",
      category: "Architecture",
      question: "What is ASGI?",
      shortAnswer: "ASGI (Asynchronous Server Gateway Interface) is the Python specification for async web servers and frameworks supporting asyncio, HTTP/2, and WebSockets.",
      example: `uvicorn app.main:app --host 0.0.0.0 --port 8000`,
      followUp: "Name two popular ASGI servers. (Uvicorn and Hypercorn.)"
    },
    {
      id: "iq-3",
      level: "Beginner",
      category: "Architecture",
      question: "What is the difference between WSGI and ASGI?",
      shortAnswer: "WSGI (used by Flask/sync Django) handles one synchronous request per thread and blocks on I/O. ASGI (used by FastAPI) runs an async event loop allowing thousands of concurrent I/O operations plus WebSockets.",
      example: "# WSGI: 1 worker thread waits idle during 200ms DB call\n# ASGI: 1 worker switches to handle other requests while awaiting DB",
      followUp: "Can FastAPI still run synchronous libraries? (Yes—plain def routes run in an AnyIO threadpool automatically.)"
    },
    {
      id: "iq-4",
      level: "Beginner",
      category: "Validation",
      question: "What is Pydantic?",
      shortAnswer: "Pydantic is a Rust-accelerated data validation and serialization library (pydantic-core in v2) that parses incoming JSON into typed Python BaseModel instances and raises 422 errors on invalid input.",
      example: `class UserCreate(BaseModel):\n    email: EmailStr\n    age: int = Field(ge=18)`,
      followUp: "What replaced .dict() and @validator in Pydantic v2? (.model_dump() and @field_validator.)"
    },
    {
      id: "iq-5",
      level: "Beginner",
      category: "Routing",
      question: "What is APIRouter?",
      shortAnswer: "APIRouter is a mini-FastAPI router used to split endpoints by feature/domain (e.g., users.py, orders.py) with shared prefixes, OpenAPI tags, and dependencies, then mounted onto the main app.",
      example: `router = APIRouter(prefix="/users", tags=["Users"])\napp.include_router(router, prefix="/api/v1")`,
      followUp: "How do you apply an auth check to every route in one router? (Pass dependencies=[Depends(verify_user)] to APIRouter(...).)"
    },

    // --- INTERMEDIATE ---
    {
      id: "iq-6",
      level: "Intermediate",
      category: "Dependency Injection",
      question: "How does dependency injection work in FastAPI?",
      shortAnswer: "Using Depends(), FastAPI resolves a dependency tree before each request, caches duplicate dependencies per request by default, injects the result, and runs yield cleanup blocks after the response.",
      example: `DBSession = Annotated[Session, Depends(get_db)]\n@app.get("/users")\ndef list_users(db: DBSession): ...`,
      followUp: "How do you swap a dependency during pytest runs? (Use app.dependency_overrides[get_db] = override_fn.)"
    },
    {
      id: "iq-7",
      level: "Intermediate",
      category: "Async & Concurrency",
      question: "What is the difference between async def and def in FastAPI?",
      shortAnswer: "async def runs directly on the single-threaded asyncio event loop (must only use non-blocking await calls). Regular def runs in FastAPI's AnyIO worker threadpool so blocking sync code won't freeze other users.",
      example: `# Async route -> await httpx / asyncpg\n# Sync route -> psycopg2 / joblib CPU predict()`,
      followUp: "What happens if you call time.sleep(5) inside async def? (It blocks the entire worker event loop for 5 seconds for all concurrent clients!)"
    },
    {
      id: "iq-8",
      level: "Intermediate",
      category: "Lifecycle",
      question: "How does FastAPI handle requests end-to-end?",
      shortAnswer: "Uvicorn receives TCP bytes -> outer ASGI middleware (CORS, Request ID) -> Starlette router matches path -> Path/Query/Body validated by Pydantic -> Depends() tree resolved -> route executes -> response_model filters output -> yield cleanup + response middleware.",
      example: "# Request -> CORS -> Routing -> Pydantic -> Depends -> Handler -> response_model -> Response",
      followUp: "Why does route order matter? (Static paths like /users/me must be declared before /users/{user_id}.)"
    },
    {
      id: "iq-9",
      level: "Intermediate",
      category: "Middleware",
      question: "What is middleware in FastAPI?",
      shortAnswer: "Middleware wraps every incoming HTTP request and outgoing response to handle cross-cutting concerns like CORS, timing, correlation IDs, GZip compression, and security headers.",
      example: `@app.middleware("http")\nasync def timer(request: Request, call_next):\n    resp = await call_next(request)\n    return resp`,
      followUp: "In what order do multiple middlewares execute? (LIFO: the last registered middleware runs first on requests and last on responses.)"
    },
    {
      id: "iq-10",
      level: "Intermediate",
      category: "Databases",
      question: "What is SQLAlchemy and what is Alembic?",
      shortAnswer: "SQLAlchemy 2.0 is Python's premier SQL toolkit and ORM (mapping Python classes to SQL tables cleanly with Mapped/select). Alembic is SQLAlchemy's schema migration tool that tracks table/column changes in versioned scripts.",
      example: `alembic revision --autogenerate -m "add gpa column"\nalembic upgrade head`,
      followUp: "Why shouldn't you use Base.metadata.create_all() in production? (It cannot modify existing tables or columns without dropping data.)"
    },
    {
      id: "iq-11",
      level: "Intermediate",
      category: "Databases",
      question: "How do you handle database sessions cleanly in FastAPI?",
      shortAnswer: "Create one shared Engine at startup, then use a per-request yield dependency (get_db) that opens a Session, yields it to the route, commits/rolls back appropriately, and closes it in a finally block.",
      example: `def get_db():\n    db = SessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()`,
      followUp: "Why set expire_on_commit=False in async_sessionmaker? (Prevents MissingGreenlet errors when Pydantic reads attributes after commit.)"
    },

    // --- ADVANCED ---
    {
      id: "iq-12",
      level: "Advanced",
      category: "Authentication",
      question: "What is OAuth2 and how does JWT authentication work in FastAPI?",
      shortAnswer: "OAuth2 defines token-based flows (like OAuth2PasswordBearer reading Authorization: Bearer <token>). A JWT is a signed Header.Payload.Signature token containing claims (sub, role, exp) verified with your server's SECRET_KEY.",
      example: `oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")`,
      followUp: "Why should JWT payloads never store passwords or sensitive secrets? (JWT payloads are Base64URL-encoded, not encrypted—anyone can decode them.)"
    },
    {
      id: "iq-13",
      level: "Advanced",
      category: "Background Jobs",
      question: "What are background tasks, and what is the difference between BackgroundTasks and Celery?",
      shortAnswer: "BackgroundTasks runs quick in-process work right after sending an HTTP response (emails, audit logs). Celery + Redis runs durable, retryable, CPU-heavy or long tasks in separate worker processes that survive server restarts.",
      example: `background_tasks.add_task(send_email, user.email)  # vs celery_task.delay(job_id)`,
      followUp: "Can BackgroundTasks reuse the request's yield DB session? (No—the request session closes after response; open a fresh session inside the task.)"
    },
    {
      id: "iq-14",
      level: "Advanced",
      category: "Testing",
      question: "How do you test FastAPI applications effectively?",
      shortAnswer: "Use pytest with TestClient(app) (or httpx.AsyncClient + ASGITransport), swap databases and auth via app.dependency_overrides, and mock external APIs with respx/AsyncMock.",
      example: `with TestClient(app) as client:\n    res = client.post("/students/", json={...})\n    assert res.status_code == 201`,
      followUp: "Why wrap TestClient(app) in a with block? (So FastAPI's lifespan startup and shutdown hooks execute during tests.)"
    },

    // --- REAL-WORLD SCENARIOS & PRODUCTION ---
    {
      id: "iq-15",
      level: "Production",
      category: "Deployment",
      question: "How do you deploy FastAPI to production?",
      shortAnswer: "Package in a slim non-root Docker image, run Uvicorn workers (or Gunicorn with UvicornWorker) behind Nginx/ALB with HTTPS, store secrets in env vars, run Alembic migrations pre-deploy, and expose /health/live & /health/ready.",
      example: `uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4 --proxy-headers`,
      followUp: "How many workers should you run inside a Kubernetes pod? (Usually 1 worker per container so Kubernetes manages CPU limits and replica scaling.)"
    },
    {
      id: "iq-16",
      level: "Production",
      category: "Performance",
      question: "How do you diagnose and improve FastAPI API performance?",
      shortAnswer: "Eliminate N+1 SQL queries with selectinload, add Postgres indexes, tune connection pools, cache hot reads in Redis, replace sync requests/psycopg2 in async routes with httpx/asyncpg, use ORJSONResponse, and load-test with Locust/k6.",
      example: `select(Author).options(selectinload(Author.books))`,
      followUp: "Why does OFFSET 100000 slow down? (Postgres must scan and discard 100k rows; use keyset/cursor pagination WHERE id < last_id.)"
    },
    {
      id: "iq-17",
      level: "Production",
      category: "Security",
      question: "How do you secure a production FastAPI application?",
      shortAnswer: "Validate all inputs via Pydantic (extra='forbid'), hash passwords with Argon2 (pwdlib), enforce object ownership checks (prevent BOLA/IDOR), restrict CORS origins, rate-limit auth endpoints via Redis, use HTTPS, and strip stack traces in prod.",
      example: `select(Order).where(Order.id == order_id, Order.owner_id == user.id)`,
      followUp: "What is the #1 OWASP API vulnerability? (Broken Object Level Authorization / BOLA—failing to verify resource ownership after login.)"
    },
    {
      id: "iq-18",
      level: "Scenario",
      category: "Production Debugging",
      question: "Scenario: Your FastAPI service suddenly stalls for all users whenever one endpoint calls a slow third-party API. What is wrong and how do you fix it?",
      shortAnswer: "Someone likely used the synchronous `requests` library (or forgot `await`) inside an `async def` endpoint without a timeout, blocking the asyncio event loop. Fix by switching to a shared `httpx.AsyncClient` with strict timeouts (`connect=2.0, read=5.0`) and `await client.get(...)`.",
      example: `async with httpx.AsyncClient(timeout=5.0) as client:\n    r = await client.get(url)`,
      followUp: "What if the third-party SDK has no async version? (Make the endpoint a regular `def` or wrap the call with `await asyncio.to_thread(sdk_call)`.)"
    },
    {
      id: "iq-19",
      level: "Scenario",
      category: "ML Serving",
      question: "Scenario: A PyTorch FastAPI deployment crashes with CUDA Out-Of-Memory immediately on startup in Docker. Why?",
      shortAnswer: "Running `uvicorn --workers 4` spawns 4 separate OS processes, each loading a full copy of the GPU model into VRAM simultaneously. Fix by setting `--workers 1` per GPU container (loading once in `lifespan` with `torch.inference_mode()`), or batching via Triton/TorchServe.",
      example: `@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    app.state.model = load_model_once()\n    yield`,
      followUp: "How do you serve batch predictions efficiently? (Accept list[Features] and run one vectorized forward pass.)"
    },
    {
      id: "iq-20",
      level: "Scenario",
      category: "WebSockets",
      question: "Scenario: Chat messages sent by User A do not reach User B after scaling FastAPI from 1 worker to 4 workers. Why?",
      shortAnswer: "An in-memory ConnectionManager list only holds sockets connected to that single worker process. Fix by publishing messages to Redis Pub/Sub so all 4 workers receive every event and forward it to their local sockets.",
      example: `await redis.publish(f"chat:{room}", json_msg)`,
      followUp: "What Nginx headers are needed for WebSockets? (`proxy_http_version 1.1`, `Upgrade $http_upgrade`, and `Connection 'upgrade'`.)"
    }
  ],

  mcqs: [
    {
      id: "fa-mcq-1",
      question: "Which status code does FastAPI return automatically when a Pydantic request body fails validation?",
      options: ["400 Bad Request", "404 Not Found", "422 Unprocessable Content", "500 Internal Server Error"],
      answer: 2,
      explanation: "FastAPI follows RFC 9110 / WebDAV conventions and returns HTTP 422 with structured JSON field-level validation details."
    },
    {
      id: "fa-mcq-2",
      question: "How does FastAPI execute a synchronous `def endpoint()` (without `async`)?",
      options: [
        "It blocks the main asyncio event loop until finished",
        "It automatically runs the function inside an AnyIO worker threadpool",
        "It spawns a brand-new OS process per request",
        "FastAPI raises a StartupError unless async def is used"
      ],
      answer: 1,
      explanation: "Regular `def` path operations and dependencies are safely dispatched to an AnyIO threadpool so blocking code does not freeze the event loop."
    },
    {
      id: "fa-mcq-3",
      question: "In Pydantic v2, which method converts a BaseModel instance into a Python dictionary?",
      options: ["model.to_dict()", "model.dict()", "model.model_dump()", "model.serialize()"],
      answer: 2,
      explanation: "Pydantic v2 replaced `.dict()` with `.model_dump()` and `.json()` with `.model_dump_json()`."
    },
    {
      id: "fa-mcq-4",
      question: "Why should `CORSMiddleware` typically be registered LAST among `app.add_middleware()` calls?",
      options: [
        "So it runs outermost, ensuring preflight OPTIONS and error responses carry CORS headers",
        "Because Starlette executes middlewares in FIFO order",
        "Because CORSMiddleware refuses to boot if registered first",
        "To disable HTTPS redirects"
      ],
      answer: 0,
      explanation: "Middlewares execute in LIFO (onion) order—the last middleware added wraps everything else and runs first on incoming requests."
    },
    {
      id: "fa-mcq-5",
      question: "Which hook is the modern recommended replacement for `@app.on_event('startup')`?",
      options: [
        "@app.before_first_request",
        "An @asynccontextmanager `lifespan` passed to FastAPI(lifespan=lifespan)",
        "A global BackgroundTasks object",
        "A class-based Depends() inside main.py"
      ],
      answer: 1,
      explanation: "Modern FastAPI uses `@asynccontextmanager async def lifespan(app: FastAPI)` for clean startup and shutdown resource management."
    },
    {
      id: "fa-mcq-6",
      question: "What is the correct SQLAlchemy 2.0 option to load `Author.books` efficiently without N+1 queries in async sessions?",
      options: [
        "lazy='dynamic'",
        "session.query(Author).join_all()",
        "select(Author).options(selectinload(Author.books))",
        "Base.metadata.create_all()"
      ],
      answer: 2,
      explanation: "`selectinload` loads all related collections in one batched `WHERE author_id IN (...)` query and works cleanly with AsyncSession."
    }
  ]
};

MLForge.fastapi.data.exercises = [
  {
    id: "ex-1-endpoints",
    category: "Creating Endpoints",
    difficulty: "Easy",
    title: "Health & Version Metadata Endpoint",
    prompt: "Create a FastAPI app with GET /health returning {'status': 'ok'} (200) and GET /meta returning app_name and version from a Settings class.",
    starterCode: `from fastapi import FastAPI

app = FastAPI()

# TODO: Add GET /health and GET /meta endpoints`,
    hint: "Use @app.get('/health') and return a dict; optionally use BaseSettings from pydantic_settings.",
    solution: `from fastapi import FastAPI
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = "ML Forge API"
    version: str = "1.0.0"

settings = Settings()
app = FastAPI(title=settings.app_name, version=settings.version)

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.get("/meta")
async def meta():
    return {"app_name": settings.app_name, "version": settings.version}`,
    expectedOutput: "GET /meta -> 200 OK {\"app_name\": \"ML Forge API\", \"version\": \"1.0.0\"}"
  },
  {
    id: "ex-2-params",
    category: "Path & Query Parameters",
    difficulty: "Easy",
    title: "Validated Product Search Route",
    prompt: "Build GET /categories/{category}/products accepting Path category (min_length=2), Query min_price (ge=0, default=0), and optional Query sort ('asc'|'desc').",
    starterCode: `from typing import Annotated, Literal
from fastapi import FastAPI, Path, Query

app = FastAPI()

# TODO: Implement /categories/{category}/products`,
    hint: "Use Annotated[str, Path(min_length=2)] and Literal['asc', 'desc'] | None = None.",
    solution: `from typing import Annotated, Literal
from fastapi import FastAPI, Path, Query

app = FastAPI()

@app.get("/categories/{category}/products")
async def search_products(
    category: Annotated[str, Path(min_length=2, max_length=40)],
    min_price: Annotated[float, Query(ge=0)] = 0.0,
    sort: Literal["asc", "desc"] | None = None,
):
    return {"category": category, "min_price": min_price, "sort": sort}`,
    expectedOutput: "GET /categories/ai/products?min_price=10&sort=asc -> 200 OK"
  },
  {
    id: "ex-3-validation",
    category: "Request Validation",
    difficulty: "Medium",
    title: "Cross-Field Date Range Validation",
    prompt: "Create a BookingCreate Pydantic v2 schema with room_id (int > 0), check_in (date), check_out (date), and a @model_validator ensuring check_out > check_in.",
    starterCode: `from datetime import date
from pydantic import BaseModel, Field, model_validator

class BookingCreate(BaseModel):
    room_id: int = Field(gt=0)
    check_in: date
    check_out: date
    # TODO: Add @model_validator(mode='after')`,
    hint: "Check if self.check_out <= self.check_in and raise ValueError(...).",
    solution: `from datetime import date
from pydantic import BaseModel, Field, model_validator

class BookingCreate(BaseModel):
    room_id: int = Field(gt=0)
    check_in: date
    check_out: date

    @model_validator(mode="after")
    def validate_dates(self) -> "BookingCreate":
        if self.check_out <= self.check_in:
            raise ValueError("check_out must be after check_in")
        return self`,
    expectedOutput: "POST with check_out <= check_in automatically returns HTTP 422."
  },
  {
    id: "ex-4-schemas",
    category: "Pydantic Schemas",
    difficulty: "Easy",
    title: "Separate Input & Safe Output Schemas",
    prompt: "Define UserSignup (email, password min_length=8) and UserOut (id, email) with ConfigDict(from_attributes=True) so hashed_password is never exposed.",
    starterCode: `from pydantic import BaseModel, ConfigDict, EmailStr, Field

# TODO: UserSignup and UserOut`,
    hint: "Do not include password or hashed_password on UserOut, and attach response_model=UserOut on the route.",
    solution: `from pydantic import BaseModel, ConfigDict, EmailStr, Field

class UserSignup(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)

class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    email: EmailStr`,
    expectedOutput: "Returning DB user with hashed_password outputs only {'id': 1, 'email': '...'}"
  },
  {
    id: "ex-5-crud",
    category: "CRUD Operations",
    difficulty: "Medium",
    title: "Partial PATCH Update with exclude_unset",
    prompt: "Write a PATCH /tasks/{task_id} endpoint using TaskUpdate where missing JSON fields do NOT overwrite existing record values.",
    starterCode: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

class TaskUpdate(BaseModel):
    title: str | None = None
    done: bool | None = None

TASKS = {1: {"id": 1, "title": "Study FastAPI", "done": False}}
app = FastAPI()

# TODO: PATCH /tasks/{task_id}`,
    hint: "Use payload.model_dump(exclude_unset=True) and TASKS[task_id].update(updates).",
    solution: `@app.patch("/tasks/{task_id}")
async def patch_task(task_id: int, payload: TaskUpdate):
    task = TASKS.get(task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    task.update(payload.model_dump(exclude_unset=True))
    return task`,
    expectedOutput: "PATCH /tasks/1 {\"done\": true} -> {\"id\": 1, \"title\": \"Study FastAPI\", \"done\": true}"
  },
  {
    id: "ex-6-database",
    category: "Database Integration",
    difficulty: "Medium",
    title: "Async SQLAlchemy 2.0 Filtered Query",
    prompt: "Write an async FastAPI route GET /articles using AsyncSession and select(Article) with optional tag filter and pagination.",
    starterCode: `from fastapi import Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

# TODO: async def list_articles(...)`,
    hint: "Await session.scalars(stmt.offset((page-1)*size).limit(size)) and call .all().",
    solution: `async def list_articles(
    db: AsyncSession = Depends(get_async_db),
    tag: str | None = None,
    page: int = 1,
    size: int = 10,
):
    stmt = select(Article)
    if tag:
        stmt = stmt.where(Article.tag == tag)
    stmt = stmt.order_by(Article.id.desc()).offset((page - 1) * size).limit(size)
    return (await db.scalars(stmt)).all()`,
    expectedOutput: "Executes parameterized SELECT ... ORDER BY id DESC LIMIT 10 OFFSET 0"
  },
  {
    id: "ex-7-auth",
    category: "Authentication",
    difficulty: "Medium",
    title: "Verify Password & Issue JWT Access Token",
    prompt: "Implement verify_password using pwdlib PasswordHash.recommended() and issue an HS256 JWT containing sub and exp claims via PyJWT.",
    starterCode: `from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash

SECRET_KEY = "demo-dev-secret-key"
# TODO: create_access_token(user_email: str) -> str`,
    hint: "Include 'sub': user_email and 'exp': datetime.now(timezone.utc) + timedelta(minutes=15).",
    solution: `from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash

SECRET_KEY = "demo-dev-secret-key"
password_hash = PasswordHash.recommended()

def create_access_token(user_email: str, minutes: int = 15) -> str:
    now = datetime.now(timezone.utc)
    payload = {"sub": user_email, "exp": now + timedelta(minutes=minutes), "iat": now}
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")`,
    expectedOutput: "Returns compact JWT string eyJhbGciOiJIUzI1NiIs..."
  },
  {
    id: "ex-8-authz",
    category: "Authorization",
    difficulty: "Hard",
    title: "RBAC Role Dependency Factory",
    prompt: "Write a reusable require_roles(*roles) dependency factory returning 403 Forbidden if current_user['role'] is not allowed.",
    starterCode: `from typing import Annotated
from fastapi import Depends, HTTPException

# TODO: def require_roles(*allowed_roles: str):`,
    hint: "Return an inner dependency function accepting user: Annotated[dict, Depends(get_current_user)].",
    solution: `def require_roles(*allowed_roles: str):
    def _checker(user: Annotated[dict, Depends(get_current_user)]):
        if user.get("role") not in allowed_roles:
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return user
    return _checker`,
    expectedOutput: "Protected route returns 403 when user role is 'viewer' and route requires ('admin', 'editor')."
  },
  {
    id: "ex-9-middleware",
    category: "Middleware",
    difficulty: "Easy",
    title: "X-Process-Time Header Middleware",
    prompt: "Create an HTTP middleware measuring request latency in milliseconds and setting X-Process-Time-Ms on every response.",
    starterCode: `import time
from fastapi import FastAPI, Request

app = FastAPI()

# TODO: @app.middleware("http")`,
    hint: "Record start = time.perf_counter(), await call_next(request), then set response.headers[...].",
    solution: `@app.middleware("http")
async def timing_middleware(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    ms = (time.perf_counter() - start) * 1000
    response.headers["X-Process-Time-Ms"] = f"{ms:.2f}"
    return response`,
    expectedOutput: "Every HTTP response includes header X-Process-Time-Ms: 1.42"
  },
  {
    id: "ex-10-exceptions",
    category: "Exception Handling",
    difficulty: "Medium",
    title: "Custom InsufficientCreditsError Handler",
    prompt: "Define InsufficientCreditsError(needed: int, available: int) and register an @app.exception_handler returning HTTP 402 Payment Required with structured JSON.",
    starterCode: `from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

app = FastAPI()

# TODO: Exception class + handler`,
    hint: "Subclass Exception, store self.needed/self.available, and return JSONResponse(status_code=402, content={...}).",
    solution: `class InsufficientCreditsError(Exception):
    def __init__(self, needed: int, available: int):
        self.needed = needed
        self.available = available

@app.exception_handler(InsufficientCreditsError)
async def credits_handler(request: Request, exc: InsufficientCreditsError):
    return JSONResponse(
        status_code=402,
        content={"error": "INSUFFICIENT_CREDITS", "needed": exc.needed, "available": exc.available},
    )`,
    expectedOutput: "Raising InsufficientCreditsError(10, 2) -> HTTP 402 JSON body."
  },
  {
    id: "ex-11-uploads",
    category: "File Uploads",
    difficulty: "Medium",
    title: "Validated CSV Upload Endpoint",
    prompt: "Accept UploadFile, reject non-CSV files (415) and files > 2 MB (413) while counting rows safely.",
    starterCode: `from fastapi import FastAPI, HTTPException, UploadFile

app = FastAPI()
MAX_BYTES = 2 * 1024 * 1024

# TODO: POST /upload-csv`,
    hint: "Read in chunks with await file.read(65536) and check total bytes before storing.",
    solution: `@app.post("/upload-csv")
async def upload_csv(file: UploadFile):
    if file.content_type not in {"text/csv", "application/vnd.ms-excel"}:
        raise HTTPException(status_code=415, detail="Only CSV files allowed")
    chunks = []
    total = 0
    while chunk := await file.read(65536):
        total += len(chunk)
        if total > MAX_BYTES:
            raise HTTPException(status_code=413, detail="CSV exceeds 2 MB limit")
        chunks.append(chunk)
    lines = b"".join(chunks).decode("utf-8").splitlines()
    return {"filename": file.filename, "rows": max(0, len(lines) - 1)}`,
    expectedOutput: "Returns {'filename': 'data.csv', 'rows': 150} or 413/415 on violation."
  },
  {
    id: "ex-12-background",
    category: "Background Tasks",
    difficulty: "Easy",
    title: "Post-Response Webhook Dispatcher",
    prompt: "Create POST /invoices/{invoice_id}/finalize that marks status='finalized' immediately and schedules a background task to notify accounting.",
    starterCode: `from fastapi import BackgroundTasks, FastAPI

app = FastAPI()

# TODO: BackgroundTasks endpoint`,
    hint: "Inject background_tasks: BackgroundTasks and call background_tasks.add_task(notify_fn, invoice_id).",
    solution: `def notify_accounting(invoice_id: int):
    print(f"Dispatched invoice #{invoice_id} notice")

@app.post("/invoices/{invoice_id}/finalize")
async def finalize_invoice(invoice_id: int, background_tasks: BackgroundTasks):
    background_tasks.add_task(notify_accounting, invoice_id)
    return {"invoice_id": invoice_id, "status": "finalized"}`,
    expectedOutput: "Immediate 200 JSON response; notify_accounting runs right after."
  },
  {
    id: "ex-13-async",
    category: "Async Endpoints",
    difficulty: "Hard",
    title: "Concurrent Multi-Service Fan-Out",
    prompt: "Write GET /user-overview/{uid} calling /users/{uid} and /orders?user={uid} concurrently with asyncio.gather and httpx.AsyncClient, with a 2.5s timeout.",
    starterCode: `import asyncio
import httpx
from fastapi import FastAPI

app = FastAPI()

# TODO: async def user_overview(uid: int)`,
    hint: "Create one httpx.AsyncClient(timeout=2.5) and pass two client.get(...) coroutines into asyncio.gather().",
    solution: `@app.get("/user-overview/{uid}")
async def user_overview(uid: int):
    async with httpx.AsyncClient(timeout=2.5) as client:
        u_resp, o_resp = await asyncio.gather(
            client.get(f"https://api.example.com/users/{uid}"),
            client.get(f"https://api.example.com/orders?user={uid}"),
        )
    return {"user": u_resp.json(), "orders": o_resp.json()}`,
    expectedOutput: "Both HTTP calls execute concurrently in ~max(t1, t2) ms."
  },
  {
    id: "ex-14-testing",
    category: "Testing",
    difficulty: "Hard",
    title: "Pytest with Dependency Override",
    prompt: "Write a pytest function overriding get_current_user to simulate an admin user and assert GET /admin/stats returns 200 OK.",
    starterCode: `from fastapi.testclient import TestClient

def test_admin_stats():
    # TODO: Override get_current_user, test GET /admin/stats, then clear overrides
    pass`,
    hint: "Always wrap TestClient(app) in a with block and call app.dependency_overrides.clear() inside finally.",
    solution: `from fastapi.testclient import TestClient

def test_admin_stats():
    app.dependency_overrides[get_current_user] = lambda: {"email": "boss@mlforge.dev", "role": "admin"}
    try:
        with TestClient(app) as client:
            res = client.get("/admin/stats")
        assert res.status_code == 200
    finally:
        app.dependency_overrides.clear()`,
    expectedOutput: "pytest reports PASSED without needing real JWT login."
  }
];
