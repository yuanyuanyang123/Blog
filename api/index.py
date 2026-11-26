import sys
from pathlib import Path

# Vercel 以项目根目录运行 Python 函数，显式加入导入路径。
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from backend.app.main import app  # noqa: E402,F401
