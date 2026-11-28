"""为项目增加排序字段；已有顺序不重复初始化。"""
import argparse
import sys
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import inspect, text

root = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root))
parser = argparse.ArgumentParser(description="初始化项目排序")
parser.add_argument("--env-file", default=".env")
args = parser.parse_args()
load_dotenv(root / args.env_file, override=True)
from backend.app.core.database import engine

with engine.begin() as conn:
    columns = {column["name"] for column in inspect(conn).get_columns("projects")}
    if "sort_no" not in columns:
        conn.execute(text("ALTER TABLE projects ADD COLUMN sort_no INTEGER NOT NULL DEFAULT 0"))
        ids = conn.execute(text("SELECT id FROM projects ORDER BY featured DESC, id DESC")).scalars().all()
        for index, item_id in enumerate(ids):
            conn.execute(text("UPDATE projects SET sort_no=:position WHERE id=:id"), {"position": index, "id": item_id})
        print("项目排序字段已添加，保留原有展示顺序")
    else:
        print("项目排序字段已存在，无需修改")
