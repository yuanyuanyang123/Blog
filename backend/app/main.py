from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .core.config import get_settings
from .core.database import Base, engine
from .core.responses import error, ok
from .routers import admin, public, auth, site, ai


@asynccontextmanager
async def lifespan(_: FastAPI):
    # 开发环境自动补齐表；线上环境通过 scripts/init_database.py 显式初始化。
    if settings.auto_create_tables and not settings.is_production:
        Base.metadata.create_all(bind=engine)
    yield


settings = get_settings()
app = FastAPI(title=settings.app_name, version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)


@app.exception_handler(LookupError)
async def handle_not_found(_: Request, exc: LookupError):
    return JSONResponse(status_code=404, content=error("NOT_FOUND", str(exc)))


@app.exception_handler(ValueError)
async def handle_bad_request(_: Request, exc: ValueError):
    return JSONResponse(status_code=400, content=error("BAD_REQUEST", str(exc)))


@app.exception_handler(RequestValidationError)
async def handle_validation(_: Request, exc: RequestValidationError):
    first = exc.errors()[0] if exc.errors() else {}
    message = first.get("msg", "参数校验失败")
    return JSONResponse(status_code=422, content=error("VALIDATION_ERROR", message))


app.include_router(public.router)
app.include_router(admin.router)
app.include_router(auth.router)
app.include_router(site.router)
app.include_router(ai.router)


@app.get("/api/health")
def health():
    return ok({"status": "up", "service": "fastapi"})
