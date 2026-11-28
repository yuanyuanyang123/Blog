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


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)


class ChatInput(BaseModel):
    messages: list[ChatMessage] = Field(min_length=1, max_length=21)


def complete(messages):
    key = get_settings().groq_api_key.get_secret_value().strip()
    if not key:
        raise HTTPException(503, "AI 服务尚未配置")
    body = {
        "model": get_settings().groq_model,
        "messages": messages,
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
    return summary.strip()


@router.post("/summarize")
def summarize(payload: SummaryInput, user=Depends(current_user)):
    if not payload.title.strip() or not payload.content.strip():
        raise HTTPException(422, "请填写文章标题和正文")
    style = {"concise": "简洁版", "deep": "深入版", "share": "分享版"}[payload.style]
    reply = complete([
        {"role": "system", "content": "你是中文文章总结助手。请给出一句话总结、三条要点和一段推荐语，不编造原文没有的事实。"},
        {"role": "user", "content": f"总结风格：{style}\n标题：{payload.title}\n正文：{payload.content}"},
    ])
    return ok({"summary": reply, "fallback": False})


@router.post("/chat")
def chat(payload: ChatInput, user=Depends(current_user)):
    messages = payload.messages
    if len(messages) % 2 == 0 or any(
        item.role != ("user" if index % 2 == 0 else "assistant") or not item.content.strip()
        for index, item in enumerate(messages)
    ):
        raise HTTPException(422, "对话须由用户提问开始，交替发送，并以用户问题结束")
    if sum(len(item.content) for item in messages) > 18000:
        raise HTTPException(422, "对话内容过长，请清空对话后重试")
    reply = complete([
        {"role": "system", "content": "你是缘缘小屋的中文 AI 助手。自然地回答用户问题，并结合对话上下文回应追问。回答准确、清晰，不确定时说明，不声称已经执行未实际执行的操作。"},
        *[item.model_dump() for item in messages],
    ])
    return ok({"reply": reply})
