from typing import Any


def ok(data: Any = None, message: str = "success") -> dict:
    return {"code": "OK", "message": message, "data": data}


def error(code: str, message: str) -> dict:
    return {"code": code, "message": message, "data": None}
