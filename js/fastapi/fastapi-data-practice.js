/**
 * MLForge FastAPI Interview Preparation & Coding Practice (Simple English)
 * 20 Q&As (Beginner -> Production & Scenarios) + 6 MCQs + 14 Hands-On Coding Exercises.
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
      category: "Basics",
      question: "What is FastAPI?",
      shortAnswer: "FastAPI is a modern, very fast Python framework for building web APIs using normal Python type hints. It checks incoming data and builds interactive test pages (/docs) automatically.",
      example: `@app.get("/items/{item_id}")\nasync def read_item(item_id: int, q: str | None = None):\n    return {"item_id": item_id, "q": q}`,
      followUp: "Which two Python libraries power FastAPI inside? (Starlette for web routing and Pydantic for checking data.)"
    },
    {
      id: "iq-2",
      level: "Beginner",
      category: "Architecture",
      question: "What is ASGI?",
      shortAnswer: "ASGI (Asynchronous Server Gateway Interface) is a modern rulebook that lets Python web servers handle many waiting tasks at the same time (using async/await) as well as live WebSockets.",
      example: `uvicorn app.main:app --host 0.0.0.0 --port 8000`,
      followUp: "Which ASGI server is normally used to run FastAPI? (Uvicorn.)"
    },
    {
      id: "iq-3",
      level: "Beginner",
      category: "Architecture",
      question: "What is the difference between WSGI and ASGI?",
      shortAnswer: "WSGI (used by Flask and older Django) handles only one synchronous request per worker thread at a time—if it waits on a database, that worker sits idle. ASGI handles many waiting tasks at once on one worker and also supports WebSockets.",
      example: "# WSGI: 1 worker waits frozen during a 200ms database call\n# ASGI: 1 worker helps other users while waiting for the database",
      followUp: "Can FastAPI still run older synchronous libraries? (Yes—FastAPI runs regular def endpoints in a worker thread pool automatically.)"
    },
    {
      id: "iq-4",
      level: "Beginner",
      category: "Validation",
      question: "What is Pydantic?",
      shortAnswer: "Pydantic is a fast Python library that checks incoming JSON data against your rules (like email format or age >= 18). If data is wrong, FastAPI automatically replies with a clear HTTP 422 error.",
      example: `class UserCreate(BaseModel):\n    email: EmailStr\n    age: int = Field(ge=18)`,
      followUp: "What replaced .dict() and @validator in Pydantic v2? (.model_dump() and @field_validator.)"
    },
    {
      id: "iq-5",
      level: "Beginner",
      category: "Routing",
      question: "What is APIRouter?",
      shortAnswer: "APIRouter lets you split routes into separate clean files by feature (like users.py and orders.py) with shared URL prefixes and tags, then connect them into main.py.",
      example: `router = APIRouter(prefix="/users", tags=["Users"])\napp.include_router(router, prefix="/api/v1")`,
      followUp: "How do you run a login check on every route in one router? (Pass dependencies=[Depends(get_current_user)] to APIRouter(...).)"
    },

    // --- INTERMEDIATE ---
    {
      id: "iq-6",
      level: "Intermediate",
      category: "Dependency Injection",
      question: "How does dependency injection work in FastAPI?",
      shortAnswer: "Dependency Injection means giving a route what it needs (like a database session or logged-in user) from outside using Depends(). FastAPI runs the helper function first, caches its result for that request, and runs yield cleanup afterward.",
      example: `DBSession = Annotated[Session, Depends(get_db)]\n@app.get("/users")\ndef list_users(db: DBSession): ...`,
      followUp: "How do you replace a dependency during automated tests? (Use app.dependency_overrides[get_db] = test_db_fn.)"
    },
    {
      id: "iq-7",
      level: "Intermediate",
      category: "Async & Sync",
      question: "What is the difference between async def and def in FastAPI?",
      shortAnswer: "async def runs directly on the single Event Loop—use it ONLY with non-blocking await libraries (httpx, asyncpg). Normal def runs in FastAPI's Thread Pool so blocking sync code (requests, time.sleep, ML math) does not freeze other users.",
      example: `# Async route -> await httpx / asyncpg\n# Normal def route -> requests / psycopg2 / ML predict()`,
      followUp: "What happens if you call time.sleep(5) inside async def? (It freezes the entire worker for 5 seconds for every user!)"
    },
    {
      id: "iq-8",
      level: "Intermediate",
      category: "Lifecycle",
      question: "How does FastAPI handle a request from start to finish?",
      shortAnswer: "Uvicorn gets the HTTP request -> Middleware (CORS, Request ID) runs -> Router matches the URL -> Pydantic checks Path/Query/Body -> Depends() prepares DB/User -> Your function runs -> response_model hides secrets -> yield cleanup & Middleware finish.",
      example: "# Client -> Uvicorn -> Middleware -> Router -> Pydantic -> Depends -> Handler -> response_model -> Client",
      followUp: "Why does route order matter? (Static paths like /users/me must come before /users/{user_id}.)"
    },
    {
      id: "iq-9",
      level: "Intermediate",
      category: "Middleware",
      question: "What is middleware in FastAPI?",
      shortAnswer: "Middleware is code that wraps every single request and response in your app. Developers use it for CORS headers, measuring speed, adding Request IDs, and security headers.",
      example: `@app.middleware("http")\nasync def timer(request: Request, call_next):\n    resp = await call_next(request)\n    return resp`,
      followUp: "In what order do multiple middlewares run? (Like an onion: the last one added runs first on incoming requests.)"
    },
    {
      id: "iq-10",
      level: "Intermediate",
      category: "Databases",
      question: "What is SQLAlchemy and what is Alembic?",
      shortAnswer: "SQLAlchemy 2.0 lets you define SQL tables as Python classes and write safe Python queries instead of raw SQL strings. Alembic is a migration tool that safely adds or edits columns on live databases without losing data.",
      example: `alembic revision --autogenerate -m "add gpa column"\nalembic upgrade head`,
      followUp: "Why shouldn't we use Base.metadata.create_all() in production? (It cannot add new columns to tables that already exist.)"
    },
    {
      id: "iq-11",
      level: "Intermediate",
      category: "Databases",
      question: "How do you handle database sessions cleanly in FastAPI?",
      shortAnswer: "Create one database Engine at startup, then use a yield dependency (get_db) that opens a Session for one request, commits or rolls back changes, and always closes the Session in a finally block.",
      example: `def get_db():\n    db = SessionLocal()\n    try:\n        yield db\n    finally:\n        db.close()`,
      followUp: "Why set expire_on_commit=False in async_sessionmaker? (So FastAPI can still read fields on returned objects after commit without raising an error.)"
    },

    // --- ADVANCED ---
    {
      id: "iq-12",
      level: "Advanced",
      category: "Authentication",
      question: "What is OAuth2 and how does JWT authentication work?",
      shortAnswer: "OAuth2 gives us standard login flows like OAuth2PasswordBearer (reading 'Authorization: Bearer <token>'). A JWT is a signed token with 3 parts (Header.Payload.Signature) carrying user info and an expiry time, checked using your server's SECRET_KEY.",
      example: `oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")`,
      followUp: "Why should you never store passwords inside a JWT payload? (Because anyone can decode Base64 and read the payload; the signature only stops editing.)"
    },
    {
      id: "iq-13",
      level: "Advanced",
      category: "Background Jobs",
      question: "What is the difference between BackgroundTasks and Celery?",
      shortAnswer: "FastAPI BackgroundTasks runs tiny, quick jobs (like sending 1 welcome email) right after replying to the user, inside the same server. Celery + Redis runs slow, heavy, or critical jobs on separate workers with automatic retries even if the web server restarts.",
      example: `background_tasks.add_task(send_email, user.email)  # vs celery_task.delay(job_id)`,
      followUp: "Can BackgroundTasks reuse the route's get_db session? (No—the route closes that session when finished; open a fresh session inside the task.)"
    },
    {
      id: "iq-14",
      level: "Advanced",
      category: "Testing",
      question: "How do you test FastAPI applications?",
      shortAnswer: "Use pytest with TestClient(app) (or httpx.AsyncClient), replace the real database and auth user using app.dependency_overrides, and mock outside APIs so tests run fast in milliseconds.",
      example: `with TestClient(app) as client:\n    res = client.post("/students/", json={...})\n    assert res.status_code == 201`,
      followUp: "Why wrap TestClient(app) in a 'with' block? (So FastAPI's lifespan startup and shutdown functions run during tests.)"
    },

    // --- REAL-WORLD SCENARIOS & PRODUCTION ---
    {
      id: "iq-15",
      level: "Production",
      category: "Deployment",
      question: "How do you deploy FastAPI to production?",
      shortAnswer: "Put the app in a small non-root Docker image, run multiple Uvicorn workers (or scale containers behind a load balancer), place Nginx in front for HTTPS SSL, keep secrets in environment variables, run Alembic migrations, and add /health checks.",
      example: `uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4 --proxy-headers`,
      followUp: "How many Uvicorn workers should run inside one Kubernetes container? (Usually 1 worker per container, and let Kubernetes run multiple containers.)"
    },
    {
      id: "iq-16",
      level: "Production",
      category: "Performance",
      question: "How do you make a slow FastAPI endpoint faster?",
      shortAnswer: "Fix N+1 database queries using selectinload(), add SQL indexes on columns you search, cache popular answers in Redis, replace blocking calls in async def with httpx/asyncpg, use ORJSONResponse, and test under load with Locust or k6.",
      example: `select(Author).options(selectinload(Author.books))`,
      followUp: "Why does OFFSET 100000 get slow? (The database has to count and throw away 100,000 rows first; use cursor pagination WHERE id < last_id.)"
    },
    {
      id: "iq-17",
      level: "Production",
      category: "Security",
      question: "How do you keep a FastAPI application secure?",
      shortAnswer: "Validate inputs with Pydantic (extra='forbid'), hash passwords with Argon2, always check resource ownership (owner_id == current_user.id), restrict CORS origins, rate-limit login routes with Redis, use HTTPS, and hide raw tracebacks in production.",
      example: `select(Order).where(Order.id == order_id, Order.owner_id == user.id)`,
      followUp: "What is BOLA / IDOR? (When a logged-in user accesses someone else's data just by changing an ID in the URL because the server forgot to check owner_id.)"
    },
    {
      id: "iq-18",
      level: "Scenario",
      category: "Production Debugging",
      question: "Scenario: Your FastAPI server freezes for ALL users whenever one endpoint calls a slow third-party API. Why and how do you fix it?",
      shortAnswer: "Someone probably used the blocking 'requests' library (or forgot 'await') inside an 'async def' route without a timeout, freezing the whole Event Loop. Fix it by using 'httpx.AsyncClient' with a strict timeout and 'await client.get(...)'.",
      example: `async with httpx.AsyncClient(timeout=5.0) as client:\n    r = await client.get(url)`,
      followUp: "What if the third-party library has no async version? (Make the route a normal 'def' function or use 'await asyncio.to_thread(fn)'.)"
    },
    {
      id: "iq-19",
      level: "Scenario",
      category: "ML Serving",
      question: "Scenario: A PyTorch FastAPI container crashes with CUDA Out-Of-Memory right on startup. Why?",
      shortAnswer: "Running 'uvicorn --workers 4' starts 4 separate Python processes, so 4 copies of your huge GPU model get loaded onto the GPU at once! Fix it by setting '--workers 1' per GPU container and loading the model once in lifespan.",
      example: `@asynccontextmanager\nasync def lifespan(app: FastAPI):\n    app.state.model = load_model_once()\n    yield`,
      followUp: "How can you serve many ML items faster? (Accept a list of items on /predict/batch and score them in one NumPy/PyTorch matrix pass.)"
    },
    {
      id: "iq-20",
      level: "Scenario",
      category: "WebSockets",
      question: "Scenario: Chat messages stop reaching other users after you increase Uvicorn from 1 worker to 4 workers. Why?",
      shortAnswer: "An in-memory Python list only sees browser tabs connected to that single worker process. Connect all 4 workers to Redis Pub/Sub so every worker shares chat messages with every user.",
      example: `await redis.publish(f"chat:{room}", json_msg)`,
      followUp: "What Nginx setting do WebSockets need? (proxy_http_version 1.1, Upgrade $http_upgrade, and Connection 'upgrade'.)"
    }
  ],

  mcqs: [
    {
      id: "fa-mcq-1",
      question: "Which HTTP status code does FastAPI return automatically when a JSON request body fails Pydantic checks?",
      options: ["400 Bad Request", "404 Not Found", "422 Unprocessable Content", "500 Internal Server Error"],
      answer: 2,
      explanation: "FastAPI returns 422 Unprocessable Content with a clear JSON list of which fields failed and why."
    },
    {
      id: "fa-mcq-2",
      question: "What does FastAPI do when you write a normal `def endpoint()` without `async`?",
      options: [
        "It freezes the Event Loop until the function finishes",
        "It automatically runs the function in a background Thread Pool so other users are not blocked",
        "It starts a brand-new Docker container per request",
        "FastAPI refuses to start unless every route has async"
      ],
      answer: 1,
      explanation: "FastAPI runs normal def functions inside an AnyIO worker thread pool safely."
    },
    {
      id: "fa-mcq-3",
      question: "In Pydantic v2, which method turns a BaseModel object into a Python dictionary?",
      options: ["model.to_dict()", "model.dict()", "model.model_dump()", "model.serialize()"],
      answer: 2,
      explanation: "Pydantic v2 uses .model_dump() (replacing old .dict() from Pydantic v1)."
    },
    {
      id: "fa-mcq-4",
      question: "Why do we register `CORSMiddleware` last among `app.add_middleware()` calls?",
      options: [
        "So it sits on the outside of the onion, handling browser OPTIONS checks first and adding CORS headers even to errors",
        "Because middlewares run from top to bottom (FIFO)",
        "Because CORSMiddleware crashes if registered first",
        "To disable HTTPS"
      ],
      answer: 0,
      explanation: "Middlewares wrap like an onion—the last one added runs first when a request arrives."
    },
    {
      id: "fa-mcq-5",
      question: "What is the modern replacement for `@app.on_event('startup')` in FastAPI?",
      options: [
        "@app.before_first_request",
        "An @asynccontextmanager `lifespan` function passed to FastAPI(lifespan=lifespan)",
        "A global BackgroundTasks list",
        "A middleware function"
      ],
      answer: 1,
      explanation: "Modern FastAPI uses an async context manager lifespan(app) so startup and shutdown live cleanly in one place."
    },
    {
      id: "fa-mcq-6",
      question: "In SQLAlchemy 2.0, how do you load `Author.books` efficiently without causing 50 extra N+1 queries?",
      options: [
        "lazy='dynamic'",
        "session.query(Author).join_all()",
        "select(Author).options(selectinload(Author.books))",
        "Base.metadata.create_all()"
      ],
      answer: 2,
      explanation: "selectinload() fetches all related books in one fast batched query and works cleanly with AsyncSession."
    }
  ]
};

MLForge.fastapi.data.exercises = [
  {
    id: "ex-1-endpoints",
    category: "Creating Endpoints",
    difficulty: "Easy",
    title: "Health & App Info Endpoint",
    prompt: "Create a FastAPI app with GET /health returning {'status': 'ok'} and GET /meta returning app_name and version from a Settings class.",
    starterCode: `from fastapi import FastAPI

app = FastAPI()

# TODO: Add GET /health and GET /meta endpoints`,
    hint: "Use @app.get('/health') and return a Python dictionary.",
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
    prompt: "Write GET /categories/{category}/products where category has min_length=2, Query min_price >= 0 (default 0), and optional Query sort ('asc' or 'desc').",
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
    title: "Check-In & Check-Out Date Validator",
    prompt: "Create a BookingCreate BaseModel with room_id (> 0), check_in (date), check_out (date), and a @model_validator making sure check_out is after check_in.",
    starterCode: `from datetime import date
from pydantic import BaseModel, Field, model_validator

class BookingCreate(BaseModel):
    room_id: int = Field(gt=0)
    check_in: date
    check_out: date
    # TODO: Add @model_validator(mode='after')`,
    hint: "If self.check_out <= self.check_in, raise ValueError('check_out must be after check_in').",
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
    expectedOutput: "Sending check_out <= check_in automatically returns HTTP 422."
  },
  {
    id: "ex-4-schemas",
    category: "Pydantic Schemas",
    difficulty: "Easy",
    title: "Hide Passwords with Separate Schemas",
    prompt: "Create UserSignup (email + password min 8 chars) and UserOut (id + email only) with ConfigDict(from_attributes=True) so passwords are never sent back.",
    starterCode: `from pydantic import BaseModel, ConfigDict, EmailStr, Field

# TODO: UserSignup and UserOut`,
    hint: "Leave password out of UserOut and pass response_model=UserOut to the route.",
    solution: `from pydantic import BaseModel, ConfigDict, EmailStr, Field

class UserSignup(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)

class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    email: EmailStr`,
    expectedOutput: "Returning a DB user with hashed_password outputs only {'id': 1, 'email': '...'}"
  },
  {
    id: "ex-5-crud",
    category: "CRUD Operations",
    difficulty: "Medium",
    title: "Partial PATCH Update",
    prompt: "Write a PATCH /tasks/{task_id} route using TaskUpdate where missing JSON fields do NOT erase existing fields.",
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
    title: "Async SQLAlchemy Filtered List",
    prompt: "Write an async route GET /articles using AsyncSession and select(Article) with optional tag filtering and page/size pagination.",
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
    expectedOutput: "Runs safe SQL SELECT ... ORDER BY id DESC LIMIT 10 OFFSET 0"
  },
  {
    id: "ex-7-auth",
    category: "Authentication",
    difficulty: "Medium",
    title: "Hash Password & Create JWT Token",
    prompt: "Set up Argon2 password hashing via pwdlib and write create_access_token(email) using PyJWT with sub and exp claims.",
    starterCode: `from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash

SECRET_KEY = "demo-dev-secret-key"
# TODO: create_access_token(user_email: str) -> str`,
    hint: "Put 'sub': user_email and 'exp': datetime.now(timezone.utc) + timedelta(minutes=15) inside payload.",
    solution: `from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash

SECRET_KEY = "demo-dev-secret-key"
password_hash = PasswordHash.recommended()

def create_access_token(user_email: str, minutes: int = 15) -> str:
    now = datetime.now(timezone.utc)
    payload = {"sub": user_email, "exp": now + timedelta(minutes=minutes), "iat": now}
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")`,
    expectedOutput: "Returns a signed JWT string eyJhbGciOiJIUzI1NiIs..."
  },
  {
    id: "ex-8-authz",
    category: "Authorization",
    difficulty: "Hard",
    title: "Role Permission Dependency",
    prompt: "Write a reusable require_roles(*allowed_roles) dependency that returns 403 Forbidden if the logged-in user's role is not in allowed_roles.",
    starterCode: `from typing import Annotated
from fastapi import Depends, HTTPException

# TODO: def require_roles(*allowed_roles: str):`,
    hint: "Return an inner function taking user: Annotated[dict, Depends(get_current_user)].",
    solution: `def require_roles(*allowed_roles: str):
    def _checker(user: Annotated[dict, Depends(get_current_user)]):
        if user.get("role") not in allowed_roles:
            raise HTTPException(status_code=403, detail="You do not have permission")
        return user
    return _checker`,
    expectedOutput: "Protected route returns 403 when a 'viewer' tries an ('admin', 'editor') route."
  },
  {
    id: "ex-9-middleware",
    category: "Middleware",
    difficulty: "Easy",
    title: "Response Timer Middleware",
    prompt: "Write an HTTP middleware that measures how long each request takes in milliseconds and adds header X-Process-Time-Ms.",
    starterCode: `import time
from fastapi import FastAPI, Request

app = FastAPI()

# TODO: @app.middleware("http")`,
    hint: "Save start = time.perf_counter(), run response = await call_next(request), then set response.headers[...].",
    solution: `@app.middleware("http")
async def timing_middleware(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)
    ms = (time.perf_counter() - start) * 1000
    response.headers["X-Process-Time-Ms"] = f"{ms:.2f}"
    return response`,
    expectedOutput: "Every response includes header X-Process-Time-Ms: 1.42"
  },
  {
    id: "ex-10-exceptions",
    category: "Exception Handling",
    difficulty: "Medium",
    title: "Custom Credits Error Handler",
    prompt: "Create InsufficientCreditsError(needed, available) and register a global exception handler returning HTTP 402 JSON.",
    starterCode: `from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

app = FastAPI()

# TODO: Exception class + handler`,
    hint: "Subclass Exception and return JSONResponse(status_code=402, content={...}).",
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
    expectedOutput: "Raising InsufficientCreditsError(10, 2) -> HTTP 402 JSON."
  },
  {
    id: "ex-11-uploads",
    category: "File Uploads",
    difficulty: "Medium",
    title: "Safe CSV Upload Check",
    prompt: "Accept UploadFile, reject non-CSV files (415) and files over 2 MB (413) while reading in chunks, and return the row count.",
    starterCode: `from fastapi import FastAPI, HTTPException, UploadFile

app = FastAPI()
MAX_BYTES = 2 * 1024 * 1024

# TODO: POST /upload-csv`,
    hint: "Read chunks with await file.read(65536) and add up len(chunk) to check MAX_BYTES.",
    solution: `@app.post("/upload-csv")
async def upload_csv(file: UploadFile):
    if file.content_type not in {"text/csv", "application/vnd.ms-excel"}:
        raise HTTPException(status_code=415, detail="Only CSV files allowed")
    chunks = []
    total = 0
    while chunk := await file.read(65536):
        total += len(chunk)
        if total > MAX_BYTES:
            raise HTTPException(status_code=413, detail="CSV is larger than 2 MB")
        chunks.append(chunk)
    lines = b"".join(chunks).decode("utf-8").splitlines()
    return {"filename": file.filename, "rows": max(0, len(lines) - 1)}`,
    expectedOutput: "Returns {'filename': 'data.csv', 'rows': 150} or 413/415 if invalid."
  },
  {
    id: "ex-12-background",
    category: "Background Tasks",
    difficulty: "Easy",
    title: "Background Invoice Notice",
    prompt: "Build POST /invoices/{invoice_id}/finalize that returns immediately and runs a background task to notify accounting.",
    starterCode: `from fastapi import BackgroundTasks, FastAPI

app = FastAPI()

# TODO: BackgroundTasks endpoint`,
    hint: "Take background_tasks: BackgroundTasks and call background_tasks.add_task(notify_fn, invoice_id).",
    solution: `def notify_accounting(invoice_id: int):
    print(f"Sent notice for invoice #{invoice_id}")

@app.post("/invoices/{invoice_id}/finalize")
async def finalize_invoice(invoice_id: int, background_tasks: BackgroundTasks):
    background_tasks.add_task(notify_accounting, invoice_id)
    return {"invoice_id": invoice_id, "status": "finalized"}`,
    expectedOutput: "Fast 200 JSON reply; notify_accounting runs right after."
  },
  {
    id: "ex-13-async",
    category: "Async Endpoints",
    difficulty: "Hard",
    title: "Call Two APIs in Parallel",
    prompt: "Write GET /user-overview/{uid} calling /users/{uid} and /orders?user={uid} at the same time using asyncio.gather and httpx.AsyncClient (2.5s timeout).",
    starterCode: `import asyncio
import httpx
from fastapi import FastAPI

app = FastAPI()

# TODO: async def user_overview(uid: int)`,
    hint: "Open httpx.AsyncClient(timeout=2.5) and pass both client.get(...) calls into asyncio.gather().",
    solution: `@app.get("/user-overview/{uid}")
async def user_overview(uid: int):
    async with httpx.AsyncClient(timeout=2.5) as client:
        u_resp, o_resp = await asyncio.gather(
            client.get(f"https://api.example.com/users/{uid}"),
            client.get(f"https://api.example.com/orders?user={uid}"),
        )
    return {"user": u_resp.json(), "orders": o_resp.json()}`,
    expectedOutput: "Both HTTP calls run at the same time instead of waiting one by one."
  },
  {
    id: "ex-14-testing",
    category: "Testing",
    difficulty: "Hard",
    title: "Test Admin Route with Override",
    prompt: "Write a pytest function that overrides get_current_user to return a fake admin user and tests that GET /admin/stats returns 200 OK.",
    starterCode: `from fastapi.testclient import TestClient

def test_admin_stats():
    # TODO: Override get_current_user, test GET /admin/stats, and clear overrides
    pass`,
    hint: "Wrap TestClient(app) in 'with' and clear app.dependency_overrides inside finally.",
    solution: `from fastapi.testclient import TestClient

def test_admin_stats():
    app.dependency_overrides[get_current_user] = lambda: {"email": "boss@mlforge.dev", "role": "admin"}
    try:
        with TestClient(app) as client:
            res = client.get("/admin/stats")
        assert res.status_code == 200
    finally:
        app.dependency_overrides.clear()`,
    expectedOutput: "pytest passes without needing a real login call."
  }
];
