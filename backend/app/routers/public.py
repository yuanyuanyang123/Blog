import math

from fastapi import APIRouter, Depends, Query, Response
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from ..core.database import get_db
from ..core.responses import ok
from ..models import Post, PostStatus, Project, Skill
from ..schemas import PageOutput, PostOutput, ProjectOutput, SkillOutput

router = APIRouter(prefix="/api/v1")


@router.get("/statistics")
def statistics(db: Session = Depends(get_db)):
    # 只读取公开文章的统计字段，不加载正文或暴露草稿。
    rows = db.execute(select(Post.title, Post.category, Post.published_at, Post.view_count)
                      .where(Post.status == PostStatus.PUBLISHED)).all()
    categories, months = {}, {}
    for row in rows:
        category = (row.category or '').strip() or '未分类'
        categories[category] = categories.get(category, 0) + 1
        if row.published_at:
            month = row.published_at.strftime('%Y-%m')
            months[month] = months.get(month, 0) + 1
    return ok({
        'totalPosts': len(rows),
        'totalViews': sum(row.view_count or 0 for row in rows),
        'categories': [{'name': name, 'value': count} for name, count in sorted(categories.items())],
        'months': [{'name': name, 'value': count} for name, count in sorted(months.items())],
        'ranking': [{'name': row.title, 'value': row.view_count or 0}
                    for row in sorted(rows, key=lambda row: row.view_count or 0, reverse=True)[:10]],
    })


@router.get("/posts")
def list_posts(
    response: Response,
    keyword: str | None = None,
    page: int = Query(default=0, ge=0),
    size: int = Query(default=10, ge=1, le=50),
    db: Session = Depends(get_db),
):
    filters = [Post.status == PostStatus.PUBLISHED]
    if keyword and keyword.strip():
        term = f"%{keyword.strip()}%"
        filters.append(or_(Post.title.like(term), Post.summary.like(term)))

    total = db.scalar(select(func.count(Post.id)).where(*filters)) or 0
    rows = db.scalars(
        select(Post)
        .where(*filters)
        .order_by(Post.featured.desc(), Post.published_at.desc(), Post.id.desc())
        .offset(page * size)
        .limit(size)
    ).all()
    total_pages = math.ceil(total / size) if total else 0
    payload = PageOutput(
        content=[PostOutput.model_validate(row) for row in rows],
        total_elements=total,
        total_pages=total_pages,
        size=size,
        number=page,
        first=page == 0,
        last=total_pages == 0 or page >= total_pages - 1,
        empty=not rows,
    )
    response.headers["Cache-Control"] = "public, max-age=30"
    return ok(payload.model_dump(by_alias=True, mode="json"))


@router.get("/posts/{slug}")
def get_post(slug: str, db: Session = Depends(get_db)):
    post = db.scalar(select(Post).where(Post.slug == slug, Post.status == PostStatus.PUBLISHED))
    if not post:
        raise LookupError("文章不存在或尚未发布")
    return ok(PostOutput.model_validate(post).model_dump(by_alias=True, mode="json"))


@router.post("/posts/{slug}/view")
def add_post_view(slug: str, db: Session = Depends(get_db)):
    post = db.scalar(select(Post).where(Post.slug == slug, Post.status == PostStatus.PUBLISHED))
    if not post:
        raise LookupError("文章不存在或尚未发布")
    post.view_count = (post.view_count or 0) + 1
    db.commit()
    return ok()


@router.get("/projects")
def list_projects(response: Response, db: Session = Depends(get_db)):
    rows = db.scalars(
        select(Project).where(Project.published.is_(True)).order_by(Project.featured.desc(), Project.id.desc())
    ).all()
    response.headers["Cache-Control"] = "public, max-age=30"
    return ok([ProjectOutput.model_validate(row).model_dump(by_alias=True, mode="json") for row in rows])


@router.get("/projects/{project_id}")
def get_project(project_id: int, db: Session = Depends(get_db)):
    project = db.get(Project, project_id)
    if not project or not project.published:
        raise LookupError("项目不存在或尚未公开")
    return ok(ProjectOutput.model_validate(project).model_dump(by_alias=True, mode="json"))


@router.get("/skills")
def list_skills(response: Response, db: Session = Depends(get_db)):
    rows = db.scalars(
        select(Skill).where(Skill.published.is_(True)).order_by(Skill.sort_no.asc(), Skill.id.asc())
    ).all()
    response.headers["Cache-Control"] = "public, max-age=30"
    return ok([SkillOutput.model_validate(row).model_dump(by_alias=True, mode="json") for row in rows])
