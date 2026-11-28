from datetime import datetime

from fastapi import APIRouter, Depends
from sqlalchemy import select, func
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..core.database import get_db
from ..core.responses import ok
from ..models import Post, PostStatus, Project, Skill
from ..schemas import PostOutput, PostPayload, ProjectOutput, ProjectPayload, ProjectOrder, SkillOutput, SkillPayload

from ..core.auth import require_admin

router = APIRouter(prefix="/api/v1/admin", dependencies=[Depends(require_admin)])


def save(db: Session, entity):
    try:
        db.add(entity)
        db.commit()
        db.refresh(entity)
        return entity
    except IntegrityError as exc:
        db.rollback()
        raise ValueError("数据与现有记录冲突，请检查文章标识等唯一字段") from exc


def find_or_fail(db: Session, model, entity_id: int, label: str):
    entity = db.get(model, entity_id)
    if not entity:
        raise LookupError(f"{label}不存在")
    return entity


def apply_payload(entity, payload):
    for key, value in payload.model_dump().items():
        setattr(entity, key, value)
    return entity


@router.get("/posts")
def list_posts(db: Session = Depends(get_db)):
    rows = db.scalars(select(Post).order_by(Post.id.desc())).all()
    return ok([PostOutput.model_validate(row).model_dump(by_alias=True, mode="json") for row in rows])


@router.post("/posts")
def create_post(payload: PostPayload, db: Session = Depends(get_db)):
    now = datetime.now()
    post = Post(**payload.model_dump(), status=PostStatus.DRAFT, view_count=0, created_at=now, updated_at=now)
    save(db, post)
    return ok(PostOutput.model_validate(post).model_dump(by_alias=True, mode="json"))


@router.put("/posts/{post_id}")
def update_post(post_id: int, payload: PostPayload, db: Session = Depends(get_db)):
    post = apply_payload(find_or_fail(db, Post, post_id, "文章"), payload)
    post.updated_at = datetime.now()
    save(db, post)
    return ok(PostOutput.model_validate(post).model_dump(by_alias=True, mode="json"))


@router.post("/posts/{post_id}/publish")
def publish_post(post_id: int, db: Session = Depends(get_db)):
    post = find_or_fail(db, Post, post_id, "文章")
    post.status = PostStatus.PUBLISHED
    post.published_at = datetime.now()
    post.updated_at = datetime.now()
    save(db, post)
    return ok(PostOutput.model_validate(post).model_dump(by_alias=True, mode="json"))


@router.post("/posts/{post_id}/offline")
def offline_post(post_id: int, db: Session = Depends(get_db)):
    post = find_or_fail(db, Post, post_id, "文章")
    post.status = PostStatus.OFFLINE
    post.updated_at = datetime.now()
    save(db, post)
    return ok(PostOutput.model_validate(post).model_dump(by_alias=True, mode="json"))


@router.delete("/posts/{post_id}")
def delete_post(post_id: int, db: Session = Depends(get_db)):
    db.delete(find_or_fail(db, Post, post_id, "文章"))
    db.commit()
    return ok()


@router.get("/projects")
def list_projects(db: Session = Depends(get_db)):
    rows = db.scalars(select(Project).order_by(Project.sort_no.asc(), Project.id.desc())).all()
    return ok([ProjectOutput.model_validate(row).model_dump(by_alias=True, mode="json") for row in rows])


@router.post("/projects")
def create_project(payload: ProjectPayload, db: Session = Depends(get_db)):
    last = db.scalar(select(func.max(Project.sort_no)))
    project = save(db, Project(**payload.model_dump(), sort_no=(last or 0) + 1))
    return ok(ProjectOutput.model_validate(project).model_dump(by_alias=True, mode="json"))


@router.put("/projects/order")
def reorder_projects(payload: ProjectOrder, db: Session = Depends(get_db)):
    rows = db.scalars(select(Project).with_for_update()).all()
    if len(payload.ids) != len(set(payload.ids)) or set(payload.ids) != {row.id for row in rows}:
        db.rollback()
        raise ValueError("项目列表已变化，请刷新后重新排序")
    positions = {item_id: index for index, item_id in enumerate(payload.ids)}
    for row in rows:
        row.sort_no = positions[row.id]
    db.commit()
    return ok(message="项目顺序已保存")


@router.put("/projects/{project_id}")
def update_project(project_id: int, payload: ProjectPayload, db: Session = Depends(get_db)):
    project = save(db, apply_payload(find_or_fail(db, Project, project_id, "项目"), payload))
    return ok(ProjectOutput.model_validate(project).model_dump(by_alias=True, mode="json"))


@router.delete("/projects/{project_id}")
def delete_project(project_id: int, db: Session = Depends(get_db)):
    db.delete(find_or_fail(db, Project, project_id, "项目"))
    db.commit()
    return ok()


@router.get("/skills")
def list_skills(db: Session = Depends(get_db)):
    rows = db.scalars(select(Skill).order_by(Skill.sort_no.asc(), Skill.id.asc())).all()
    return ok([SkillOutput.model_validate(row).model_dump(by_alias=True, mode="json") for row in rows])


@router.post("/skills")
def create_skill(payload: SkillPayload, db: Session = Depends(get_db)):
    skill = save(db, Skill(**payload.model_dump()))
    return ok(SkillOutput.model_validate(skill).model_dump(by_alias=True, mode="json"))


@router.put("/skills/{skill_id}")
def update_skill(skill_id: int, payload: SkillPayload, db: Session = Depends(get_db)):
    skill = save(db, apply_payload(find_or_fail(db, Skill, skill_id, "技能"), payload))
    return ok(SkillOutput.model_validate(skill).model_dump(by_alias=True, mode="json"))


@router.delete("/skills/{skill_id}")
def delete_skill(skill_id: int, db: Session = Depends(get_db)):
    db.delete(find_or_fail(db, Skill, skill_id, "技能"))
    db.commit()
    return ok()
