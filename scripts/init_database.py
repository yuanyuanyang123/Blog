import argparse
import os
import sys
from pathlib import Path

from dotenv import load_dotenv

PROJECT_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_DIR))


def main() -> None:
    parser = argparse.ArgumentParser(description="初始化博客数据库表")
    parser.add_argument("--env-file", default=".env", help="环境变量文件路径")
    args = parser.parse_args()

    env_file = Path(args.env_file).resolve()
    if not env_file.exists():
        raise SystemExit(f"环境变量文件不存在：{env_file}")

    load_dotenv(env_file, override=True)
    database_url = os.getenv("DATABASE_URL", "").strip()
    if not database_url:
        raise SystemExit("DATABASE_URL 未配置")

    # 环境变量加载后再导入，确保数据库引擎使用目标环境配置。
    from backend.app.core.database import Base, engine
    from backend.app import models  # noqa: F401

    Base.metadata.create_all(bind=engine)
    print("数据库表初始化完成：posts、projects、skills、users、login_sessions")


if __name__ == "__main__":
    main()
