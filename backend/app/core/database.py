import os
import ssl
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from .config import ROOT_DIR, get_settings


class Base(DeclarativeBase):
    pass


settings = get_settings()
connect_args: dict = {}
engine_options: dict = {}

if settings.database_url.startswith("mysql"):
    engine_options.update(
        pool_size=2,
        max_overflow=1,
        pool_recycle=280,
        pool_pre_ping=bool(os.environ.get("VERCEL")),
    )
    if settings.db_ssl_ca_path:
        ca_path = Path(settings.db_ssl_ca_path)
        if not ca_path.is_absolute():
            ca_path = ROOT_DIR / ca_path
        context = ssl.create_default_context(cafile=str(ca_path)) if ca_path.exists() else ssl.create_default_context()
        connect_args["ssl"] = context

engine = create_engine(settings.database_url, connect_args=connect_args, **engine_options)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


def get_db():
    session = SessionLocal()
    try:
        yield session
    finally:
        session.close()
