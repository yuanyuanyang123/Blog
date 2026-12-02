"""公开站点信息与管理员编辑接口。"""
import json
from fastapi import APIRouter, Depends
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator
from sqlalchemy.orm import Session
from ..core.auth import require_admin
from ..core.database import get_db
from ..core.responses import ok
from ..models import SiteSettings

router = APIRouter(prefix='/api/v1')

class SitePayload(BaseModel):
    model_config = ConfigDict(extra='forbid')

    @model_validator(mode='before')
    @classmethod
    def remove_retired_fields(cls, value):
        # 兼容数据库旧配置和旧版客户端，移除已下线的字段。
        if isinstance(value, dict):
            return {key: item for key, item in value.items() if key not in {'availability', 'direction'}}
        return value

    githubUrl: str = Field(default='https://github.com/yuanyuanyang123/Blog', max_length=500)
    otherProjectLabel: str = Field(default='其他项目', min_length=1, max_length=40)
    otherProjectUrl: str = Field(default='http://yuanyuan.sandbox.youyue.info', max_length=500)

    @field_validator('githubUrl', 'otherProjectUrl')
    @classmethod
    def validate_link(cls, value: str) -> str:
        from urllib.parse import urlsplit
        value = value.strip()
        if value:
            parsed = urlsplit(value)
            if parsed.scheme not in {'https', 'http'} or not parsed.netloc or parsed.username or parsed.password:
                raise ValueError('请填写有效的 http 或 https 网址')
        return value

    siteName: str = Field(default='缘缘小屋', min_length=1, max_length=60)
    subtitle: str = Field(default='个人作品、博客文章与 AI 助手展示站', max_length=160)
    heroTitle: str = Field(default='把想法做成真实可用的产品', max_length=100)
    introduction: str = Field(default='你好，我是缘缘。专注 Vue 生态、医疗信息化与 AI 应用开发。', max_length=2000)
    education: str = Field(default='桂林电子科技大学 · 网络工程（软件方向） · 全日制本科', max_length=1000)
    strengths: str = Field(default='具有医疗信息化与 AI 应用项目经验，注重组件复用、性能优化和协作。', max_length=2000)

@router.get('/site')
def get_site(db: Session = Depends(get_db)):
    row = db.get(SiteSettings, 1)
    return ok(SitePayload.model_validate(json.loads(row.content) if row else {}).model_dump())

@router.put('/admin/site', dependencies=[Depends(require_admin)])
def update_site(body: SitePayload, db: Session = Depends(get_db)):
    row = db.get(SiteSettings, 1)
    if row is None:
        row = SiteSettings(id=1)
        db.add(row)
    row.content = body.model_dump_json()
    db.commit()
    return ok(body.model_dump())
