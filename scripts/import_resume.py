"""按项目标识及技能名称导入简历，可重复执行，不删除已有记录。"""
import json
import sys
from pathlib import Path
from datetime import date
from dotenv import load_dotenv
from sqlalchemy import select, or_

root = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root))
load_dotenv(root / '.env.production.local', override=True)
from backend.app.core.database import SessionLocal
from backend.app.models import Project, Skill

data = json.loads((root / 'src/data/resume.json').read_text(encoding='utf-8'))
with SessionLocal() as db:
    for item in data['projects']:
        row = db.scalar(select(Project).where(or_(Project.slug == item['slug'], Project.name == item['name'])))
        if row is None:
            row = Project()
            db.add(row)
        for key in ('name', 'slug', 'summary', 'content'):
            setattr(row, key, item[key])
        row.tech_stack = item['techStack']
        row.start_date = date.fromisoformat(item['startDate']) if item.get('startDate') else None
        row.end_date = date.fromisoformat(item['endDate']) if item.get('endDate') else None
        row.published = True
        row.featured = True
    for index, item in enumerate(data['skills']):
        row = db.scalar(select(Skill).where(Skill.name == item['name']))
        if row is None:
            row = Skill()
            db.add(row)
        for key in ('name', 'category', 'description'):
            setattr(row, key, item[key])
        row.sort_no = index
        row.published = True
    db.commit()
    print(f"已同步简历项目 {len(data['projects'])} 项、专业技能 {len(data['skills'])} 项。")
