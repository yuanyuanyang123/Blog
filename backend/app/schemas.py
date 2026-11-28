from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator

from .models import PostStatus


def to_camel(value: str) -> str:
    head, *tail = value.split("_")
    return head + "".join(part.capitalize() for part in tail)


class ApiModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )


class PostPayload(ApiModel):
    title: str = Field(min_length=1, max_length=120)
    slug: str = Field(pattern=r"^[a-z0-9-]+$", max_length=255)
    summary: str | None = Field(default=None, max_length=500)
    content_md: str | None = None
    content_html: str | None = None
    cover_url: str | None = None
    category: str | None = None
    tags: str | None = None
    featured: bool = False


class PostOutput(PostPayload):
    id: int
    status: PostStatus | None = PostStatus.DRAFT
    view_count: int = 0
    published_at: datetime | None = None
    created_at: datetime | None = None
    updated_at: datetime | None = None


class ProjectPayload(ApiModel):
    name: str = Field(min_length=1, max_length=255)
    slug: str | None = None
    summary: str | None = Field(default=None, max_length=500)
    content: str | None = None
    cover_url: str | None = None
    tech_stack: str | None = None
    repo_url: str | None = None
    demo_url: str | None = None
    start_date: date | None = None
    end_date: date | None = None
    featured: bool = True
    published: bool = True


class ProjectOrder(ApiModel):
    ids: list[int] = Field(min_length=1, max_length=10000)


class ProjectOutput(ProjectPayload):
    sort_no: int = 0
    id: int


class SkillPayload(ApiModel):
    name: str = Field(min_length=1, max_length=255)
    category: str | None = None
    level: int | None = Field(default=None, ge=0, le=100)
    description: str | None = None
    sort_no: int | None = 0
    published: bool = True


class SkillOutput(SkillPayload):
    id: int


class PageOutput(ApiModel):
    content: list[PostOutput]
    total_elements: int
    total_pages: int
    size: int
    number: int
    first: bool
    last: bool
    empty: bool
