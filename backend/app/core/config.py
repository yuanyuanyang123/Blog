from functools import lru_cache
from pathlib import Path

from pydantic import SecretStr, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT_DIR = Path(__file__).resolve().parents[3]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=ROOT_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    longcat_model: str = "LongCat-2.5"
    longcat_api_key: SecretStr = SecretStr("")

    app_name: str = "个人博客 FastAPI 服务"
    environment: str = "development"
    auto_create_tables: bool = True
    database_url: str = "mysql+pymysql://root:root@127.0.0.1:3306/biog"
    db_ssl_ca_path: str = ""
    cors_origins: str = (
        "http://localhost:4173,http://127.0.0.1:4173,"
        "http://localhost:5173,http://127.0.0.1:5173"
    )

    @field_validator("database_url", "db_ssl_ca_path", "cors_origins", mode="after")
    @classmethod
    def clean_env_value(cls, value: str) -> str:
        return value.strip()

    @property
    def cors_origin_list(self) -> list[str]:
        return [item.strip() for item in self.cors_origins.split(",") if item.strip()]

    @property
    def is_production(self) -> bool:
        return self.environment.lower() in {"production", "prod"}


@lru_cache
def get_settings() -> Settings:
    return Settings()
