# FastAPI 开发环境与 Vercel 线上部署

项目以 `vue` 目录作为部署根目录，Vue 前端与 FastAPI 后端部署在同一个 Vercel 项目中：

- 浏览器页面：`/`
- FastAPI 接口：`/api/v1/*`
- 健康检查：`/api/health`
- 本地接口文档：`http://127.0.0.1:8000/docs`

原 Spring Boot 后端仍保留在项目外层的 `backend` 目录中，FastAPI 代码位于 `vue/backend`。

## 一、开发环境

### 1. 数据库方案

可以继续使用电脑上已有的 MySQL 8：

```env
DATABASE_URL=mysql+pymysql://root:你的密码@127.0.0.1:3308/biog
ENVIRONMENT=development
AUTO_CREATE_TABLES=true
CORS_ORIGINS=http://localhost:4173,http://127.0.0.1:4173
```

配置保存在 `.env` 中。该文件已被 Git 忽略，不能提交密码。

也可以使用 Docker 创建独立开发数据库：

```powershell
docker compose -f docker-compose.dev.yml up -d
```

Docker 数据库端口为 `3309`，账号为 `root`，默认开发密码为 `dev_password`。使用 Docker 时将连接地址改为：

```env
DATABASE_URL=mysql+pymysql://root:dev_password@127.0.0.1:3309/biog
```

Docker 数据存放在 `biog_mysql_dev` 数据卷中。执行 `docker compose down -v` 会删除全部开发数据。

### 2. Python 环境

推荐 Python 3.12。在 IntelliJ IDEA 中选择已有解释器：

```text
D:\AI\biog\vue\.venv\Scripts\python.exe
```

首次安装依赖：

```powershell
cd D:\AI\biog\vue
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 3. 启动开发服务

后端终端：

```powershell
cd D:\AI\biog\vue
.\scripts\start_development.ps1
```

或者直接运行：

```powershell
npm run dev:api
```

前端终端：

```powershell
cd D:\AI\biog\vue
npm run dev
```

开发地址：

```text
前端：http://127.0.0.1:4173
后端：http://127.0.0.1:8000
文档：http://127.0.0.1:8000/docs
```

开发模式下 `AUTO_CREATE_TABLES=true`，服务启动时会自动补齐 `posts`、`projects`、`skills` 表，不会删除已有数据。

## 二、线上数据库

Vercel 无法访问电脑上的 `127.0.0.1`，必须准备公网 MySQL。可使用 Aiven、Railway、云厂商 RDS 或自己的云服务器 MySQL。

建议使用 MySQL 8.0、`utf8mb4` 字符集，并让数据库区域尽量靠近 Vercel 函数区域。线上应创建单独业务账号，不使用 root：

```sql
CREATE DATABASE biog CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE USER 'biog_app'@'%' IDENTIFIED BY '替换为高强度密码';
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX
ON biog.* TO 'biog_app'@'%';
FLUSH PRIVILEGES;
```

生产环境变量：

```env
DATABASE_URL=mysql+pymysql://biog_app:密码@数据库域名:3306/biog
DB_SSL_CA_PATH=backend/certs/ca.pem
ENVIRONMENT=production
AUTO_CREATE_TABLES=false
CORS_ORIGINS=https://你的域名
```

若密码包含 `@`、`#`、`:`、`/` 等字符，必须进行网址编码后再写入连接地址。

## 三、迁移本地数据

先导出开发数据库：

```powershell
& "D:\Mysql8\mysql-8.0.37-winx64\bin\mysqldump.exe" `
  -uroot -p -h127.0.0.1 -P3308 `
  --default-character-set=utf8mb4 `
  --single-transaction --routines --triggers `
  biog > biog-backup.sql
```

再导入线上数据库：

```powershell
Get-Content -Raw .\biog-backup.sql | mysql `
  -u线上账号 -p -h线上数据库域名 -P线上端口 `
  --default-character-set=utf8mb4 biog
```

如果线上只需要空表，创建 `.env.production.local` 后执行：

```powershell
.\.venv\Scripts\python.exe scripts\init_database.py `
  --env-file .env.production.local
```

生产环境禁止冷启动时自动建表，数据库结构由部署前脚本显式初始化。

## 四、配置 Vercel

安装并登录：

```powershell
npm install -g vercel
vercel login
cd D:\AI\biog\vue
vercel link
```

也可以通过 Vercel 控制台导入 Git 仓库。若仓库根目录是 `D:\AI\biog`，Root Directory 必须设置为：

```text
vue
```

在项目的 `Settings → Environment Variables` 添加：

| 变量 | 生产值 | 环境 |
| --- | --- | --- |
| `DATABASE_URL` | 公网 MySQL 连接地址 | Production、Preview |
| `DB_SSL_CA_PATH` | CA 证书相对路径，没有则留空 | Production、Preview |
| `ENVIRONMENT` | `production` | Production、Preview |
| `AUTO_CREATE_TABLES` | `false` | Production、Preview |
| `CORS_ORIGINS` | 正式域名 | Production |

不要把 `VITE_API_BASE_URL` 设置为本机地址。前后端同域部署时，前端默认请求 `/api/v1`。

拉取线上变量并执行部署前检查：

```powershell
vercel env pull .env.production.local --environment=production
.\scripts\prepare_production.ps1
```

脚本会检查线上数据库地址、自动建表开关、数据库连接、三张业务表和 Vue 生产构建。

## 五、发布

先发布预览环境：

```powershell
vercel
```

验证：

```text
https://预览域名/api/health
https://预览域名/api/v1/posts
https://预览域名/blog
https://预览域名/admin
```

确认正常后发布生产环境：

```powershell
vercel --prod
```

也可以推送到 Git 平台，由 Vercel 自动构建和发布。

## 六、日常更新流程

1. 使用本地 `.env` 和开发数据库调试。
2. 执行 `npm run build`。
3. 提交代码，不提交环境文件和数据库备份。
4. 推送分支生成 Vercel Preview。
5. Preview 验证通过后合并并发布 Production。

数据库字段变更时，先备份线上数据库，在开发库验证 SQL，再执行线上 SQL，最后发布依赖新字段的代码。

## 七、当前上线限制

当前 `/api/v1/admin/*` 管理接口与原项目保持兼容，尚未加入登录鉴权。正式公开网站前必须增加管理员登录和令牌校验，否则访客可以直接调用管理接口修改数据。
