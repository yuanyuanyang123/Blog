"""交互创建管理员，不会把已注册普通用户自动升级。"""
import argparse
import getpass
import re
import sys
from pathlib import Path
from dotenv import load_dotenv

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
parser = argparse.ArgumentParser(description="初始化管理员")
parser.add_argument("--env-file", required=True)
args = parser.parse_args()
if not Path(args.env_file).is_file():
    raise SystemExit("配置文件不存在")
load_dotenv(args.env_file, override=True)
from backend.app.core.database import Base, engine, SessionLocal
from backend.app.core.auth import hash_password
from backend.app.models import User
from sqlalchemy import select

username = input("管理员用户名（3～32位英文、数字、下划线）：").strip().lower()
password = getpass.getpass("管理员密码（10～128个字符）：")
if not re.fullmatch(r"[a-z0-9_]{3,32}", username) or not 10 <= len(password) <= 128:
    raise SystemExit("用户名或密码格式不符合要求")
if password != getpass.getpass("再次输入密码："):
    raise SystemExit("两次密码不一致")
Base.metadata.create_all(engine)
with SessionLocal() as db:
    if db.scalar(select(User).where(User.username == username)):
        raise SystemExit("用户名已存在，请使用其他管理员用户名；不会修改现有账号")
    db.add(User(username=username, password_hash=hash_password(password), role="admin"))
    db.commit()
print("管理员创建成功")
