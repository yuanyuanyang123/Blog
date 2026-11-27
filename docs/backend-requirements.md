# 个人品牌内容与项目管理平台后端需求文档

## 1. 文档说明

本文档基于现有 `D:\AI\biog` 前端项目编写。现有前端技术为 Vue 3、Vite、Pinia、Element Plus 和 Axios，页面包含首页、个人简历、技能、项目、博客、AI 助手等模块。

后端采用 Python 3.12 + FastAPI 3.4，目标是把当前静态展示站升级为可登录、可管理、可检索、可互动、可观测的个人品牌内容平台，作为简历中可完整展示的全栈项目。

## 2. 项目定位

项目名称暂定为：**Biog Personal Brand Platform**。

平台面向个人开发者、求职者和技术创作者，统一管理个人资料、技能、项目、博客文章、评论、收藏和 AI 内容处理任务，并对外提供响应式个人主页。

核心业务闭环：

1. 管理员维护简历、技能、项目和文章。
2. 访客浏览、搜索、点赞、收藏和评论公开内容。
3. AI 助手异步完成文章摘要、标签推荐、内容润色和文章来源文档导入。
4. 管理员通过仪表盘查看访问、内容和互动数据。

## 3. 现有前端分析

### 3.1 已有页面

| 前端页面 | 当前能力 | 后端化方向 |
| --- | --- | --- |
| HomeView | 展示个人介绍和入口 | 返回站点配置、精选项目、热门文章和统计摘要 |
| ResumeView | 展示个人信息 | 简历模块化管理、版本发布、公开/草稿状态 |
| SkillsView | 展示技能标签 | 技能分类、熟练度、排序和关联项目 |
| ProjectsView | 硬编码项目卡片 | 项目 CRUD、技术栈、截图、链接、项目状态 |
| BlogView | 种子文章、筛选和分页样式 | 文章管理、分类标签、搜索、评论、点赞、收藏 |
| AIAssistantView | 直接调用第三方 AI 和文章来源接口 | 后端代理、密钥保护、任务队列、历史记录和配额 |

### 3.2 当前主要问题

- `src/stores/post.js` 使用本地种子文章，刷新和部署后无法持久化。
- `src/utils/request.js` 仍指向 JSONPlaceholder，缺少真实业务 API。
- AI 和文章来源密钥由前端环境变量间接使用，存在泄露和滥用风险。
- 没有用户身份、权限、草稿、审核、评论和审计能力。
- 项目和简历数据写在 Vue 组件中，无法在线维护。

## 4. 用户角色与权限

### 4.1 访客

- 浏览公开首页、简历、技能、项目和文章。
- 按关键词、分类、标签和技术栈搜索。
- 查看文章详情、目录、相关文章和阅读统计。
- 登录后点赞、收藏、评论和订阅文章。

### 4.2 注册用户

- 邮箱或用户名登录。
- 编辑个人昵称、头像和简介。
- 管理自己的评论、收藏和点赞记录。
- 举报不当内容。

### 4.3 管理员

- 管理站点配置、简历、技能、项目、文章、分类和标签。
- 发布、下线、归档和恢复内容。
- 审核、隐藏、删除评论。
- 查看访问、搜索、互动和 AI 任务统计。
- 配置 AI 服务、文章来源同步和限流策略。

权限实现采用 Spring Security + JWT。管理员接口统一要求 `ROLE_ADMIN`，普通用户接口要求登录，公开内容接口允许匿名访问。

## 5. 功能需求

### 5.1 认证与账号

- 用户注册、登录、退出、刷新令牌。
- 密码使用 BCrypt 加密，禁止明文存储。
- 登录失败次数限制和短期锁定。
- 邮箱唯一、用户名唯一校验。
- JWT Access Token 15 分钟有效，Refresh Token 7 天有效并支持撤销。
- 管理员可禁用用户、重置密码、查看登录记录。
- 登录接口和评论接口增加 IP 与账号维度限流。

### 5.2 站点配置与首页

- 管理站点标题、副标题、头像、社交链接、联系方式和首页公告。
- 配置精选项目、精选文章和首页展示顺序。
- 返回首页统计：文章数、项目数、技能数、累计阅读数。
- 支持配置是否公开邮箱、是否允许评论、是否开启注册。

### 5.3 简历与技能

- 简历分为基本信息、教育经历、工作经历、荣誉证书、联系方式五类。
- 支持简历草稿、预览、发布和历史版本回滚。
- 技能支持分类、熟练度、图标、描述、排序和公开状态。
- 技能可以关联多个项目和文章，形成能力证明链路。
- 管理员可生成公开简历 JSON，后续可扩展 PDF 导出。

### 5.4 项目管理

- 项目字段包括名称、简介、详细描述、项目状态、开始/结束时间、仓库地址、演示地址、封面、技术栈和职责。
- 支持项目草稿、发布、下线、归档。
- 支持项目亮点、难点、解决方案、指标结果和截图列表。
- 项目可以关联文章、技能和 Git 仓库。
- 可选 GitHub 同步任务：定时拉取仓库 star、fork、issue 和最近提交信息。

### 5.5 博客内容

- 文章支持 Markdown，服务端保存原文并生成 HTML 摘要。
- 文章状态：草稿、待审核、已发布、已下线、回收站。
- 支持分类、标签、封面、摘要、目录、阅读时长、置顶和推荐。
- 支持文章预览、定时发布、版本历史和历史版本恢复。
- 支持文章 slug 唯一校验和 SEO 元数据。
- 列表接口支持分页、关键词、分类、标签、状态、排序和时间范围筛选。
- 详情接口记录阅读事件，使用 Redis 去重，避免刷新刷阅读量。

### 5.6 搜索

- 第一阶段使用 MySQL 全文索引或数据库 LIKE 实现标题、摘要、正文搜索。
- 返回文章、项目、技能的统一搜索结果。
- 支持标签和技术栈过滤、高亮关键词和相关度排序。
- 预留 Elasticsearch 适配层，数据量增大后可无侵入切换。

### 5.7 评论、点赞与收藏

- 登录用户可以发表评论、回复评论和删除自己的评论。
- 评论支持待审核、已通过、已隐藏、已删除状态。
- 管理员可按关键词、文章、用户和状态审核评论。
- 点赞采用用户与内容唯一约束，重复点赞返回幂等结果。
- 收藏夹支持创建、重命名、删除和批量取消收藏。
- 评论内容进行长度限制、敏感词过滤和 XSS 清洗。

### 5.8 AI 助手与外部内容导入

- 后端代理 AI 服务，前端不接触 API 密钥。
- 支持文章摘要、标签生成、标题改写、技术面试题生成和内容润色。
- AI 请求采用异步任务模式，状态包括排队中、执行中、成功、失败、取消。
- 保存任务输入、模型、耗时、token 用量、结果和错误信息。
- 支持从文章来源文档 URL 导入文章，先进入草稿，管理员确认后发布。
- AI 结果必须经过管理员确认，不允许直接覆盖已发布文章。
- 按用户和 IP 限制每日调用次数，并记录成本估算。

### 5.9 数据统计与审计

- 统计页面访问、文章阅读、搜索词、点赞、收藏、评论和 AI 调用。
- 仪表盘提供今日、近 7 天、近 30 天趋势图。
- 统计热门文章、热门标签、来源页面和访问设备类型。
- 管理员操作记录包括操作者、动作、资源、资源 ID、IP、User-Agent、前后值摘要和时间。
- 审计日志只允许管理员查看，不允许普通用户访问。

## 6. 非功能需求

### 6.1 性能

- 公开文章列表接口 P95 小于 300 ms，缓存命中时小于 100 ms。
- 首页聚合接口支持 Redis 缓存，缓存时间 60 秒。
- 单实例支持至少 100 个并发请求，分页接口禁止返回全量数据。
- AI 和导入任务不能阻塞 HTTP 请求线程。

### 6.2 安全

- 全站 HTTPS，生产环境禁止明文传输 Token。
- 统一参数校验、异常处理和错误码，不向前端返回堆栈。
- Markdown 渲染结果进行 HTML 白名单过滤，防止 XSS。
- CORS 仅允许配置的前端域名。
- 上传文件限制扩展名、MIME、大小和存储路径，禁止直接执行。
- 敏感配置通过环境变量或配置中心管理，禁止提交 Git。

### 6.3 可维护性

- 按领域拆分模块：auth、profile、project、content、interaction、ai、analytics、admin。
- Controller 只负责协议适配，业务逻辑放在 Service，持久化使用 Repository。
- 使用 DTO 与实体分离，禁止直接暴露数据库实体。
- 统一响应结构、分页结构、错误码和日志格式。
- 核心业务方法有单元测试，接口有集成测试。

## 7. 推荐技术栈

### 7.1 后端

- Python 3.12
- FastAPI 3.4
- Spring MVC
- Spring Security 6 + JWT
- SQLAlchemy + QueryDSL
- Bean Validation
- MyBatis 可作为复杂报表查询补充
- Spring Cache + Redis
- Spring Scheduler + RabbitMQ（AI 和同步任务）
- Flyway 数据库迁移
- OpenAPI 3 / springdoc
- MapStruct
- Lombok（仅用于减少样板代码）

### 7.2 基础设施

- MySQL 8.0：业务主库
- Redis 7：缓存、限流、阅读去重和任务状态
- RabbitMQ：异步任务与失败重试
- MinIO：图片、附件和文章封面
- Docker Compose：本地一键启动
- Nginx：反向代理和静态资源服务

### 7.3 可观测性

- Micrometer + Prometheus：指标采集
- Grafana：仪表盘
- FastAPI Actuator：健康检查
- Logback JSON：结构化日志
- SkyWalking 或 Zipkin：链路追踪（第二阶段）

## 8. 系统模块与包结构

```text
com.biog
├── common          # 统一响应、异常、分页、枚举、工具类
├── config          # Security、Redis、CORS、OpenAPI、线程池
├── auth            # 用户、登录、Token、权限
├── profile         # 站点配置、简历、技能
├── project         # 项目、技术栈、项目关联
├── content         # 文章、分类、标签、版本、发布
├── interaction     # 评论、点赞、收藏、举报
├── ai              # AI 任务、文章来源导入、模型适配
├── analytics       # 访问事件、报表、统计聚合
└── admin           # 审计、配置和后台仪表盘
```

## 9. 核心数据表

| 表名 | 关键字段 |
| --- | --- |
| sys_user | id、username、email、password_hash、nickname、avatar、status |
| sys_role | id、code、name |
| sys_user_role | user_id、role_id |
| site_config | id、config_key、config_value、is_public |
| resume_version | id、version_no、content_json、status、published_at |
| skill | id、name、category、level、description、sort_no、status |
| project | id、name、slug、summary、content、status、featured、sort_no |
| project_tech | project_id、tech_name |
| post | id、title、slug、summary、content_md、content_html、status、published_at |
| post_version | id、post_id、content_md、change_note、created_by |
| category | id、name、slug |
| tag | id、name、slug |
| post_tag | post_id、tag_id |
| comment | id、post_id、user_id、parent_id、content、status |
| post_like | post_id、user_id、created_at |
| post_favorite | post_id、user_id、folder_id |
| ai_task | id、type、provider、model、input_json、result_json、status、error_message |
| import_task | id、source_url、source_type、raw_content、post_id、status |
| visit_event | id、resource_type、resource_id、visitor_hash、referer、device、created_at |
| audit_log | id、operator_id、action、resource_type、resource_id、detail_json、created_at |

## 10. 核心 API 设计

### 10.1 公开接口

```text
GET  /api/v1/site/home
GET  /api/v1/site/config
GET  /api/v1/resume/public
GET  /api/v1/skills
GET  /api/v1/projects
GET  /api/v1/projects/{slug}
GET  /api/v1/posts
GET  /api/v1/posts/{slug}
GET  /api/v1/search?q=&type=&tag=&page=&size=
POST /api/v1/posts/{id}/view
```

### 10.2 用户接口

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
GET  /api/v1/me
PUT  /api/v1/me
GET  /api/v1/me/favorites
```

### 10.3 互动接口

```text
GET    /api/v1/posts/{id}/comments
POST   /api/v1/posts/{id}/comments
DELETE /api/v1/comments/{id}
PUT    /api/v1/posts/{id}/like
DELETE /api/v1/posts/{id}/like
PUT    /api/v1/posts/{id}/favorite
DELETE /api/v1/posts/{id}/favorite
```

### 10.4 管理接口

```text
GET/POST/PUT/DELETE /api/v1/admin/posts
POST /api/v1/admin/posts/{id}/publish
POST /api/v1/admin/posts/{id}/offline
GET/POST/PUT/DELETE /api/v1/admin/projects
GET/POST/PUT/DELETE /api/v1/admin/skills
GET/PUT /api/v1/admin/resume
GET/PUT /api/v1/admin/site-config
GET/PUT /api/v1/admin/comments/{id}/status
GET /api/v1/admin/analytics/overview
GET /api/v1/admin/audit-logs
```

### 10.5 AI 接口

```text
POST /api/v1/ai/tasks/summary
POST /api/v1/ai/tasks/tags
POST /api/v1/ai/tasks/polish
POST /api/v1/ai/tasks/interview
GET  /api/v1/ai/tasks/{id}
POST /api/v1/ai/import/article-source
GET  /api/v1/ai/import/{id}
```

统一响应示例：

```json
{
  "code": "OK",
  "message": "success",
  "data": {},
  "traceId": "a1b2c3d4",
  "timestamp": "2026-11-22T10:00:00+08:00"
}
```

## 11. 前后端改造要求

1. 将 `src/utils/request.js` 的 baseURL 改为 `VITE_API_BASE_URL`，统一注入 JWT 和处理 401。
2. 将 `src/stores/post.js` 的种子数据替换为 `/api/v1/posts` 分页请求，保留请求失败时的空状态页。
3. 将 `ProjectsView.vue` 的硬编码项目迁移到项目接口，并增加加载、空数据和错误状态。
4. 将 ResumeView、SkillsView 的展示数据改为接口驱动。
5. AIAssistantView 不再直接调用第三方密钥，只调用 `/api/v1/ai/tasks/*`。
6. BlogView 增加文章详情路由、评论区、点赞和收藏按钮。
7. 增加管理员路由 `/admin`，包含文章、项目、技能、简历、评论和统计页面。

## 12. 里程碑

### M1：基础后端骨架

- 初始化 FastAPI、MySQL、Flyway、统一异常和 OpenAPI。
- 完成用户、角色、JWT 登录。
- 完成站点配置、技能、项目、简历的公开查询接口。

### M2：博客内容平台

- 完成文章 CRUD、Markdown 渲染、分类标签、草稿发布和版本历史。
- 前端首页、博客、项目、简历改为真实接口。

### M3：互动与后台

- 完成评论、点赞、收藏、内容审核和管理员后台。
- 增加 Redis 缓存、限流和阅读去重。

### M4：AI 与数据能力

- 完成 AI 异步任务、文章来源导入、任务重试和调用记录。
- 完成访问统计、操作审计和管理仪表盘。

### M5：工程化交付

- Docker Compose 一键启动。
- 接口、服务、Repository 测试覆盖。
- GitHub Actions 执行构建、测试和镜像发布。
- 编写部署文档、接口文档和演示数据脚本。

## 13. 验收标准

- 管理员登录后可以在线创建、编辑、预览、发布和下线文章。
- 前端刷新后文章、项目、技能和简历数据仍然存在。
- 游客可以搜索文章，登录用户可以评论、点赞和收藏。
- AI 调用密钥只存在后端，前端 Network 面板不可见。
- AI 任务支持成功、失败、超时和重试状态。
- 管理员可看到文章阅读、互动和 AI 调用统计。
- 未授权用户访问管理接口返回 401/403，不泄露数据。
- `docker compose up` 后可以启动 MySQL、Redis、RabbitMQ、MinIO 和后端。
- README 包含环境变量、数据库初始化、启动命令、接口文档和测试账号说明。

## 14. 简历项目描述建议

> 基于 Python 3.12、FastAPI 3、Spring Security、MySQL、Redis、RabbitMQ 构建个人品牌内容管理平台，负责设计用户认证、文章发布、版本管理、评论审核、内容搜索、AI 异步任务和访问统计模块；通过 Redis 缓存与幂等约束提升公开内容接口性能和一致性，使用 JWT 权限模型、接口限流、Markdown XSS 过滤及审计日志保障系统安全，配套 Docker Compose 和 GitHub Actions 完成部署与持续集成。


