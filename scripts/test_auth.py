"""使用独立临时数据库验证权限，不连接线上数据库。"""
import asyncio
import json
import os
import sys
import tempfile
from pathlib import Path
from datetime import datetime, timedelta

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
test_db = Path(__file__).resolve().parent / 'auth-test.sqlite'
os.environ['DATABASE_URL'] = 'sqlite:///' + test_db.as_posix()
os.environ['ENVIRONMENT'] = 'production'
from backend.app.main import app
from backend.app.core.database import Base, engine, SessionLocal
from backend.app.core.auth import hash_password
from backend.app.models import User, LoginSession, Skill

Base.metadata.create_all(engine)
with SessionLocal() as db:
    db.add(User(username='administrator', password_hash=hash_password('Admin-test-12345'), role='admin'))
    db.add(Skill(id=1, name='原技能'))
    db.commit()

async def request(method, path, body=None, token=None):
    headers = [(b'content-type', b'application/json')]
    if token:
        headers.append((b'authorization', ('Bearer ' + token).encode()))
    scope = {'type': 'http', 'asgi': {'version': '3.0'}, 'http_version': '1.1',
             'method': method, 'scheme': 'http', 'path': path, 'raw_path': path.encode(),
             'query_string': b'', 'headers': headers, 'client': ('127.0.0.1', 1234),
             'server': ('test', 80), 'root_path': ''}
    messages = []
    async def receive():
        return {'type': 'http.request', 'body': json.dumps(body or {}).encode(), 'more_body': False}
    async def send(message):
        messages.append(message)
    await app(scope, receive, send)
    status = next(m['status'] for m in messages if m['type'] == 'http.response.start')
    content = b''.join(m.get('body', b'') for m in messages if m['type'] == 'http.response.body')
    return status, json.loads(content)

async def main():
    creds = {'username': 'reader', 'password': 'Reader-test-12345'}
    assert (await request('POST', '/api/v1/auth/register', {**creds, 'role': 'admin'}))[0] == 422
    assert (await request('POST', '/api/v1/auth/register', creds))[0] == 201
    assert (await request('POST', '/api/v1/auth/register', creds))[0] == 409
    assert (await request('POST', '/api/v1/auth/login', {**creds, 'password': 'incorrect-password'}))[0] == 401
    status, result = await request('POST', '/api/v1/auth/login', creds)
    assert status == 200 and result['data']['user']['role'] == 'user'
    reader = result['data']['token']
    for path in ('posts', 'projects', 'skills'):
        assert (await request('GET', '/api/v1/' + path))[0] == 200
        for method in ('GET', 'POST'):
            assert (await request(method, '/api/v1/admin/' + path))[0] == 401
            assert (await request(method, '/api/v1/admin/' + path, token=reader))[0] == 403
        for method in ('PUT', 'DELETE'):
            assert (await request(method, '/api/v1/admin/' + path + '/1', token=reader))[0] == 403
    for action in ('publish', 'offline'):
        assert (await request('POST', '/api/v1/admin/posts/1/' + action, token=reader))[0] == 403
    _, result = await request('POST', '/api/v1/auth/login', {'username': 'administrator', 'password': 'Admin-test-12345'})
    admin = result['data']['token']
    assert (await request('GET', '/api/v1/admin/posts', token=admin))[0] == 200
    assert (await request('PUT', '/api/v1/admin/skills/1', {'name': '测试技能'}, admin))[0] == 200
    assert (await request('PUT', '/api/v1/admin/site', {'siteName': '测试站点'}, reader))[0] == 403
    assert (await request('PUT', '/api/v1/admin/site', {'siteName': '测试站点'}, admin))[0] == 200
    assert (await request('GET', '/api/v1/site'))[1]['data']['siteName'] == '测试站点'
    account = {'username': 'newadmin', 'current_password': 'Admin-test-12345', 'new_password': 'New-password-12345'}
    assert (await request('PUT', '/api/v1/auth/account', account, reader))[0] == 403
    assert (await request('PUT', '/api/v1/auth/account', {**account, 'current_password': 'wrong'}, admin))[0] == 400
    assert (await request('PUT', '/api/v1/auth/account', {**account, 'username': 'reader'}, admin))[0] == 409
    assert (await request('GET', '/api/v1/auth/me', token=admin))[0] == 200
    assert (await request('PUT', '/api/v1/auth/account', account, admin))[0] == 200
    assert (await request('GET', '/api/v1/auth/me', token=admin))[0] == 401
    assert (await request('POST', '/api/v1/auth/login', {'username': 'newadmin', 'password': 'Admin-test-12345'}))[0] == 401
    status, result = await request('POST', '/api/v1/auth/login', {'username': 'newadmin', 'password': 'New-password-12345'})
    assert status == 200
    admin = result['data']['token']
    assert (await request('POST', '/api/v1/auth/logout', token=admin))[0] == 200
    assert (await request('GET', '/api/v1/admin/posts', token=admin))[0] == 401
    assert (await request('GET', '/api/v1/auth/me', token='伪造'.encode().hex()))[0] == 401
    with SessionLocal() as db:
        for session in db.query(LoginSession).all():
            session.expires_at = datetime.utcnow() - timedelta(seconds=1)
        db.commit()
    assert (await request('GET', '/api/v1/auth/me', token=reader))[0] == 401
    print('通过：注册、重复注册、禁止提权、密码校验、全部后台权限、管理员写入、退出和过期会话')

try:
    asyncio.run(main())
finally:
    engine.dispose()
    test_db.unlink(missing_ok=True)
