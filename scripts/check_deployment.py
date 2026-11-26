import os
import sys
from urllib.parse import urlparse

from dotenv import load_dotenv
from sqlalchemy import create_engine, text


def main() -> None:
    env_file = sys.argv[1] if len(sys.argv) > 1 else ".env"
    load_dotenv(env_file, override=True)

    database_url = os.getenv("DATABASE_URL", "").strip()
    environment = os.getenv("ENVIRONMENT", "development").strip().lower()
    auto_create = os.getenv("AUTO_CREATE_TABLES", "true").strip().lower() == "true"

    if not database_url:
        raise SystemExit("检查失败：DATABASE_URL 未配置")

    parsed = urlparse(database_url.replace("mysql+pymysql", "mysql", 1))
    if environment in {"production", "prod"} and parsed.hostname in {"127.0.0.1", "localhost"}:
        raise SystemExit("检查失败：线上数据库不能使用本机地址")
    if environment in {"production", "prod"} and auto_create:
        raise SystemExit("检查失败：线上 AUTO_CREATE_TABLES 必须设为 false")

    engine = create_engine(database_url, pool_pre_ping=True)
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

    print(f"部署配置检查通过：环境={environment}，数据库主机={parsed.hostname}")


if __name__ == "__main__":
    main()
