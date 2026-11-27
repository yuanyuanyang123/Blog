"""公开注册只能创建普通用户，管理员由命令行初始化。"""
import secrets
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select, delete
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..core.auth import bearer, current_user, require_admin, hash_password, verify_password, token_hash
from ..core.responses import ok
from ..models import User, LoginSession

router = APIRouter(prefix="/api/v1/auth")

class Credentials(BaseModel):
    model_config = ConfigDict(extra="forbid")
    username: str = Field(pattern=r"^[a-zA-Z0-9_]{3,32}$")
    password: str = Field(min_length=10, max_length=128)

def profile(user):
    return {"id": user.id, "username": user.username, "role": user.role}


class AccountUpdate(BaseModel):
    model_config = ConfigDict(extra='forbid')
    username: str = Field(pattern=r'^[a-zA-Z0-9_]{3,32}$')
    current_password: str = Field(min_length=1, max_length=128)
    new_password: str | None = Field(default=None, min_length=10, max_length=128)


@router.put('/account')
def update_account(body: AccountUpdate, user: User = Depends(require_admin), db: Session = Depends(get_db)):
    if not verify_password(body.current_password, user.password_hash):
        raise HTTPException(400, '当前密码不正确')
    user.username = body.username.lower()
    if body.new_password:
        user.password_hash = hash_password(body.new_password)
    # 修改账号信息后撤销所有旧会话，要求重新登录。
    db.execute(delete(LoginSession).where(LoginSession.user_id == user.id))
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, '用户名已存在')
    return ok(message='账号已更新，请重新登录')

@router.post("/register", status_code=201)
def register(body: Credentials, db: Session = Depends(get_db)):
    user = User(username=body.username.lower(), password_hash=hash_password(body.password), role="user")
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "用户名已存在")
    return ok(profile(user), "注册成功，请登录")

@router.post("/login")
def login(body: Credentials, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.username == body.username.lower()))
    if not user:
        hash_password(body.password)
        raise HTTPException(401, "用户名或密码错误")
    if not verify_password(body.password, user.password_hash):
        raise HTTPException(401, "用户名或密码错误")
    token = secrets.token_urlsafe(32)
    db.execute(delete(LoginSession).where(LoginSession.expires_at <= datetime.utcnow()))
    db.add(LoginSession(token_hash=token_hash(token), user_id=user.id, expires_at=datetime.utcnow() + timedelta(hours=12)))
    db.commit()
    return ok({"token": token, "user": profile(user)})

@router.get("/me")
def me(user: User = Depends(current_user)):
    return ok(profile(user))

@router.post("/logout")
def logout(credentials=Depends(bearer), db: Session = Depends(get_db)):
    if credentials:
        db.execute(delete(LoginSession).where(LoginSession.token_hash == token_hash(credentials.credentials)))
        db.commit()
    return ok(message="已退出登录")
