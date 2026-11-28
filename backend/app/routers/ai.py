import json
from typing import Literal
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from ..core.auth import current_user
from ..core.config import get_settings
from ..core.responses import ok

router = APIRouter(prefix="/api/v1/ai", tags=["文章总结"])


class SummaryInput(BaseModel):
    title: str = Field(min_length=1, max_length=300)
    content: str = Field(min_length=1, max_length=30000)
    style: Literal["concise", "deep", "share"] = "concise"


@router.post("/summarize")
def summarize(payload: SummaryInput, user=Depends(current_user)):
    key = get_settings().groq_api_key.get_secret_value().strip()
    if not key:
        raise HTTPException(503, "文章总结服务尚未配置")
    if not payload.title.strip() or not payload.content.strip():
        raise HTTPException(422, "请填写文章标题和正文")
    style = {"concise": "简洁版", "deep": "深入版", "share": "分享版"}[payload.style]
    body = {
        "model": get_settings().groq_model,
        "messages": [
            {"role": "system", "content": "你是中文文章总结助手。请给出一句话总结、三条要点和一段推荐语，不编造原文没有的事实。"},
            {"role": "user", "content": f"总结风格：{style}\n标题：{payload.title}\n正文：{payload.content}"},
        ],
        "stream": False,
        "max_tokens": 1200,
        "temperature": 0.7,
    }
    request = Request(
        "https://api.groq.com/openai/v1/chat/completions",
        data=json.dumps(body).encode("utf-8"),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json", "User-Agent": "PersonalBlog/1.0"},
        method="POST",
    )
    try:
        with urlopen(request, timeout=40) as response:
            result = json.load(response)
        summary = result["choices"][0]["message"]["content"]
        if not isinstance(summary, str) or not summary.strip():
            raise ValueError("总结为空")
    except HTTPError as exc:
        message = {402: "模型额度已用完，请管理员在 Groq 平台检查额度", 429: "模型服务繁忙，请稍后重试"}.get(exc.code, "模型服务调用失败，请联系管理员检查密钥及额度")
        raise HTTPException(502, message) from None
    except (URLError, TimeoutError, ValueError, KeyError, IndexError, TypeError):
        raise HTTPException(502, "模型服务暂时不可用，请稍后重试") from None
    return ok({"summary": summary.strip(), "fallback": False})
