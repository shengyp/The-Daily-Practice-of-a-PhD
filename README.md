# PhD · 博士修行

把 `doing_the_PhD` 的中文文章清单做成一个可浏览、检索、收藏、投稿、订阅的中文 Web 资源站。

## 项目结构

```text
PHD/
├─ frontend/                 # Vue 3 + Vite + Vue Router 前端
│  └─ src/api/http.js        # Spring Boot HTTP 适配器（默认）
├─ backend/                  # Spring Boot 3.3.5 + Java 21 + MySQL 8.3 后端
├─ docs/API.md               # 接口契约、数据模型与后端实现状态
├─ doing_the_PhD-master/     # 原始文章清单（README）
└─ outputs/                  # 分析报告、采集产物等
```

## 快速开始（本地开发）

环境要求：Node.js 18+、Java 17+（当前使用 IntelliJ 自带 JBR 21）、MySQL 8.x、Maven 3.9+。

```bash
# 1. 确保 MySQL 8.3 服务已启动，数据库 `phd` 可用
#    复制配置模板，并设置数据库密码（application.yml 已被 .gitignore 忽略，不会提交）
cp backend/src/main/resources/application.example.yml backend/src/main/resources/application.yml
# 启动前设置 DB_PASSWORD（也可直接写入本地 application.yml），DB_USERNAME 默认为 phd_app

# 2. 启动后端（http://127.0.0.1:8081）
cd backend
mvn -DskipTests package
java -jar target/phd-backend-0.0.1-SNAPSHOT.jar

# 3. 启动前端（http://127.0.0.1:5173，Vite 将 /api 代理到 8081）
cd ../frontend
npm install
npm run dev
```

前端默认调用真实后端；设置 `VITE_USE_MOCK=true` 可切回静态 JSON + localStorage 的纯前端演示模式：

```bash
cd frontend
VITE_USE_MOCK=true npm run dev
```

## 默认账号与数据

- 管理员：`admin@example.com`，昵称「管理员」，角色 admin，id `u_admin`。
- 普通账号需先注册，再使用任意 6 位数字验证码登录（当前为开发占位规则，真实邮件/短信验证码发送尚未接入）。
- 首次启动后端会由 `DataSeeder` 初始化 93 个分类节点、914 篇基础文章和预置管理员。
- 专题配置位于 `frontend/src/data/topics.js` 与 `backend/src/main/resources/data/topics.json`：固定 4 个专题「我的学业引路人」「赛场同行」「情感专区」「宠物奇缘」，初始内容全部为空（显示「内容整理中」）；专题与栏目独立，资源只能归属栏目或专题之一，旧 4 个专题已移除。

## 文档

- 接口契约与后端实现状态：[`docs/API.md`](docs/API.md)
- 前端说明：[`frontend/README.md`](frontend/README.md)
- 采集工具测试报告：[`outputs/微信采集工具可行性测试报告.md`](outputs/微信采集工具可行性测试报告.md)

## 当前实现状态

- 已完成前端 MVP 与 Spring Boot 后端主要接口：分类/文章/专题/搜索/用户主页、认证与个人资料、收藏、投稿与审核、订阅。
- 已完成前后端联调：Vite 代理、HttpOnly Cookie 会话、注册后登录、管理后台、匿名投稿与投稿者动态展示。
- 已完成：站点文字编辑（设置入口+确认、运行时覆盖、编辑日志与跳转）、管理员栏目管理（三级栏目树增删改移）、资源批量软删除/7 天内还原/到期彻底清理、专题重设计（4 个独立新专题、栏目/专题互斥资源模型、同维度投稿审核、搜索/最新/收藏/日志适配）。
- 验证：后端 `mvn package` 通过；`backend-smoke.mjs` 45 项、`site-text-smoke.mjs` 12 项、`admin-feature-smoke.mjs`/`admin-purge-smoke.mjs`、`topic-redesign-smoke.mjs` 31 项通过；Chrome CDP 覆盖主要页面、文字编辑、栏目/资源管理与专题重设计（22 项）。仅历史 `favicon.ico` 404 不影响功能。
- 待后续集成：真实邮件/短信验证码发送与限流；封面从 data URL 改为文件/对象存储 URL；订阅通知实际发送；本地服务器生产部署打包（开机自启、SPA fallback / 反向代理）。
