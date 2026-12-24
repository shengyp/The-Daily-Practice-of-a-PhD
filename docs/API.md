# PhD · 博士修行 — 后端接口文档

本文档是前端当前实际行为的接口契约，也是 Spring Boot 后端开发与联调的依据。

- 当前实现状态（2026-12-23）：前端默认通过 `frontend/src/api/http.js` 调用同源 `/api` 的 Spring Boot 后端（`backend/`，Spring Boot 3.3.5 + MySQL 8.3）；设置 `VITE_USE_MOCK=true` 可切回静态 JSON + localStorage mock。
- 页面组件只通过 `frontend/src/api/index.js` 取数；后端实现保持本文档中的函数返回结构与错误格式。
- 静态基础数据：`frontend/src/data/taxonomy.json`、`frontend/src/data/articles.json`（914 篇基础文章），后端由 `DataSeeder` 初始化到数据库。

## 1. 通用约定

### 1.1 协议

- Base URL：`/api`
- 请求 / 响应均为 `application/json; charset=utf-8`
- 成功响应直接返回业务数据，不使用统一的 `{ code, data }` 包装
- 时间：文章日期为 `YYYY-MM-DD`；用户/投稿/审核时间为 ISO 8601 字符串
- 分页请求：`page`（从 1 开始），`pageSize`（前端会 clamp 到 1–100，默认 20）
- 分页响应：`{ items, page, pageSize, total, totalPages }`；`page` 超过末页时返回末页
- ID 约定：
  - 分类节点：`id === slug`，后端必须保持 id/slug 稳定
  - 静态文章：`art-0001` 等
  - 用户：`u_` 前缀；预置管理员 `u_admin`
  - 投稿：`sub_` 前缀
  - 审核通过的投稿文章：`submitted-<submissionId>`

### 1.2 登录态与权限

- 前端把 `GET /api/auth/me` 作为唯一登录态来源。
- 当前后端：登录成功后设置 HttpOnly Cookie `PHD_TOKEN`（`SameSite=Lax`、`Path=/`）；前端 fetch 使用 `credentials: 'same-origin'`，开发环境经 Vite 的 `/api` 代理同源访问。后端同时兼容 `Authorization: Bearer <token>`。
- 自动登录由 `POST /api/auth/login` 的 `autoLogin` 字段控制：`autoLogin: true` 时会话与 Cookie 有效期为 7 天（自本次登录起，Cookie 带 `Max-Age`，关闭浏览器后仍有效）；不传或 `false` 时 Cookie 为浏览器会话 Cookie（无 `Max-Age`，关闭浏览器即失效），服务端会话有效期 1 天。
- `POST /api/auth/register` 只创建账号并返回 UserPublic，**不建立登录态**；注册后需再用验证码调用 `POST /api/auth/login`。
- 需要登录的接口未登录返回 `401 UNAUTHORIZED`；需要管理员的接口非管理员返回 `403 FORBIDDEN`。
- 预置管理员：邮箱 `admin@example.com`，昵称 `管理员`，角色 `admin`，id `u_admin`；由 `DataSeeder` 初始化，任意 6 位数字验证码可登录（开发占位规则）。
- 生产部署建议同源（后端提供 SPA 静态资源，或反向代理 `/api` 与管理端页面）；当前 CORS 配置 `allowCredentials=false`，不适合跨域携带 Cookie，本地开发请使用 Vite 代理。

### 1.3 错误格式

所有业务错误返回对应 HTTP 状态码和 JSON：

```json
{
  "code": "VALIDATION",
  "message": "昵称长度需为 2–20 个字符"
}
```

前端展示 `message`，页面按 `code` / HTTP 状态做分支。当前 mock 使用的错误码：

| code | 建议 HTTP 状态 | 含义示例 |
| --- | ---: | --- |
| `VALIDATION` | 400 | 参数校验失败 |
| `UNAUTHORIZED` | 401 | 未登录或登录失效 |
| `FORBIDDEN` | 403 | 非管理员 / 非本人操作 |
| `NOT_FOUND` | 404 | 文章、栏目、用户、投稿不存在 |
| `ACCOUNT_NOT_FOUND` | 404 | 登录账号尚未注册 |
| `ACCOUNT_EXISTS` | 400 | 邮箱/手机号已注册或冲突 |
| `DUPLICATE_SUBMISSION` | 409 | 相同链接已在待审核或已通过 |
| `INVALID_STATE` | 400 | 投稿已处理、状态不允许该操作 |
| `NO_CONTACT` | 400 | 选择的订阅通知方式未绑定对应联系方式 |
| `STORAGE_ERROR` | 500 | 仅 mock 存储写入失败，后端可忽略 |

### 1.4 权限矩阵

| 接口组 | 公开 | 登录用户 | 管理员 |
| --- | --- | --- | --- |
| 分类、文章、专题、搜索、投稿者主页 | 是 | 是 | 是 |
| 认证、个人资料、收藏、我的投稿、订阅 | 登录/注册、me 公开；其余需登录 | 是 | 是 |
| 投稿创建、撤回 | — | 是 | 是（管理员投稿匿名参数会被忽略） |
| 后台投稿列表、审核、批量审核 | — | — | 是 |
| 站点文字生效内容 `GET /api/content/texts` | 是 | 是 | 是 |
| 保存文字、进入编辑模式、编辑日志 | — | — | 是 |
| 栏目管理 `GET/POST/PATCH/DELETE /api/admin/categories*` | — | — | 是 |
| 资源批量删除、还原、彻底清理、已删除列表 `/api/admin/articles/*` | — | — | 是 |

---

## 2. 数据模型

### 2.1 UserPublic

`auth.login` / `auth.register` / `auth.me` / `profile.update` 返回：

```json
{
  "id": "u_xxx",
  "nickname": "张三",
  "email": "a@b.com",
  "phone": "",
  "role": "user",
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

- `role`: `'admin' | 'user'`
- `email` / `phone` 至少一项，另一项可为空字符串
- 未登录时 `GET /api/auth/me` 返回 `null`

公开投稿者主页中的 `user` 只返回：`{ id, nickname, role, createdAt }`。

### 2.2 Taxonomy（分类树）

`GET /api/taxonomy` 返回：

```json
{
  "version": "1.0",
  "source": "doing_the_PhD",
  "sourceUrl": "https://github.com/shengyp/doing_the_PhD",
  "updatedAt": "2024-01-03",
  "stats": {
    "roots": 8,
    "smallCategories": 29,
    "thirdLevelCategories": 56,
    "totalNodes": 93,
    "leafNodes": 74,
    "readmeHeadings": 97,
    "uniqueOriginalCategories": 96,
    "mappedOriginalCategories": 96,
    "recordsFound": 914,
    "articles": 914,
    "unparsedRecords": 0,
    "missingDates": 31,
    "relativeLinksNormalized": 15,
    "duplicateLinks": 8,
    "emptyCategories": 1,
    "strayIntroLinks": 3
  },
  "roots": ["<TreeNode>"]
}
```

TreeNode 字段：

```json
{
  "id": "research-methods",
  "slug": "research-methods",
  "name": "科研方法与学术训练",
  "level": 1,
  "icon": "🔬",
  "description": "从选题、读文献到做实验、写论文、投稿审稿，搭建完整科研能力。",
  "rootId": "",
  "parentId": null,
  "originalCategories": [],
  "directArticleCount": 0,
  "articleCount": 179,
  "children": []
}
```

- `level`: 1 大类 / 2 小类 / 3 第三级
- `children` 为空数组表示叶子节点
- `articleCount` 必须包含审核通过的投稿；父节点计数为后代叶子文章总数
- `stats.articles` 也应包含已通过投稿
- 当前基线：8 大类、29 小类、56 个第三级；93 个节点、74 个叶子；静态文章 914 篇
- 栏目树只统计 `scope=category` 的资源（含软删除过滤）：`originalCategories` 仅是种子数据中的原始分类名列表，不参与专题归属；`stats` 中的 `roots`、`smallCategories`、`thirdLevelCategories`、`totalNodes`、`leafNodes` 与 `articles` 由数据库当前分类和未删除栏目资源动态计算；专题资源（`scope=topic`）不计入任何栏目节点或 `stats.articles`。

### 2.3 Article（统一文章 / 资源视图）

```json
{
  "id": "art-0001",
  "title": "文章标题",
  "url": "https://example.com/article",
  "date": "2024-01-10",
  "extras": [
    { "label": "Report", "type": "report", "url": "https://..." }
  ],
  "originalCategory": "牛人牛事",
  "nodeId": "notable-people",
  "scope": "category",
  "topicSlug": "",
  "topicName": "",
  "isSubmission": false,
  "rootId": "people-community",
  "nodeName": "牛人牛事",
  "categoryPath": ["人物与学界生态", "榜样人物", "牛人牛事"],
  "categoryNodes": [
    { "id": "people-community", "slug": "people-community", "name": "人物与学界生态", "level": 1 }
  ],
  "resourceType": "article",
  "cover": "",
  "source": "toutiao.com"
}
```

字段说明：

- `scope`: 资源归属维度，`'category'`（栏目）或 `'topic'`（专题）；旧记录/缺省按 `category` 处理
- `topicSlug` / `topicName`: 专题资源所属专题的 slug 与展示名；栏目资源分别为空字符串
- 栏目资源（`scope=category`）：`nodeId` 必须指向叶子节点，`rootId`/`nodeName`/`categoryPath`/`categoryNodes` 完整；`originalCategory` 为原始 README 分类名，投稿文章固定为 `投稿收录`
- 专题资源（`scope=topic`）：`nodeId`、`rootId`、`nodeName` 均为空字符串，`categoryPath`、`categoryNodes` 均为空数组，`originalCategory` 固定为 `专题投稿`；资源只属于 `topicSlug` 指定的专题，不进入栏目树、栏目页或栏目计数
- `extras`: 附加链接（Report / PPT / Video / 下载 等），无附加链接为空数组
- `isSubmission`: 是否为审核通过的投稿
- `resourceType`: `'article' | 'video'`，缺省按 `article`
- `cover`: 封面字符串；静态文章和旧投稿为空字符串
- `source`: 由 `url` 的 hostname 小写化并去掉开头 `www.` 得来
- `categoryPath`: 从大类到当前节点的名称数组（专题资源为空数组）
- `categoryNodes`: 从大类到当前节点的节点数组，前端用于可点击面包屑（专题资源为空数组，前端显示专题标签）

审核通过的投稿文章额外带有：

```json
{
  "isSubmission": true,
  "submissionId": "sub_xxx",
  "submitter": "张三",
  "submitterId": "u_xxx",
  "submitterName": "张三",
  "submitterAnonymous": false,
  "submitterClickable": true,
  "createdAt": "2026-01-01T00:00:00.000Z",
  "reviewedAt": "2026-01-02T00:00:00.000Z"
}
```

- `submitterName` 必须是**当前用户昵称**的动态解析结果，不能只依赖投稿时快照；用户改名后旧文章标签自动变化
- 普通用户匿名投稿：`submitterId` 为空、`submitterName` 为 `匿名`、`submitterAnonymous` 为 `true`、`submitterClickable` 为 `false`
- 管理员投稿即使传入匿名也按非匿名处理；标签显示管理员当前昵称（初始为「管理员」），可点击
- 公开文章接口中，匿名投稿不得暴露真实 `userId` / `submitterId`

### 2.4 Submission（投稿记录）

数据库/后台字段建议：

```json
{
  "id": "sub_xxx",
  "userId": "u_xxx",
  "submitterName": "张三",
  "anonymous": false,
  "title": "资源标题",
  "url": "https://example.com/resource",
  "source": "来源 / 作者（用户填写）",
  "reason": "推荐理由",
  "scope": "category",
  "expectedNodeId": "leaf-node",
  "finalNodeId": "",
  "expectedTopicSlug": "",
  "finalTopicSlug": "",
  "resourceType": "article",
  "cover": "",
  "status": "pending",
  "rejectReason": "",
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z",
  "reviewedAt": "",
  "reviewerId": ""
}
```

状态枚举：`pending`（待审核）/ `approved`（已通过）/ `rejected`（已驳回）/ `withdrawn`（已撤回）。

接口返回的 decorated submission 还会附加：

- `resourceType`（旧记录回退 `article`）、`cover`
- `scope`: `'category' | 'topic'`（旧记录缺省按 `category`）
- 栏目投稿：`expectedNodeId`、`finalNodeId`、`expectedPath: string[]`、`finalPath: string[]`、`expectedNodeName`、`finalNodeName`；专题字段为空
- 专题投稿：`expectedTopicSlug`、`finalTopicSlug`、`expectedTopicName`、`finalTopicName`；`expectedNodeId`、`finalNodeId` 为空，`expectedPath`/`finalPath` 为空数组，`expectedNodeName`/`finalNodeName` 为空
- `expectedLabel` / `finalLabel`: 通用展示标签；栏目为分类路径拼接或节点名，专题为 `专题 / <专题名>`；未选择最终目标时为空字符串
- `submitterId`、`submitterName`、`submitterAnonymous`、`submitterClickable`（公共解析规则见 2.3）
- `submitterName` 的存储值仅作展示兜底；联调时后端应优先通过 `userId` 读取当前用户昵称

匿名规则：

- 普通用户 `anonymous=true` → 标签「匿名」，无 `submitterId`，不可点击，不出现在投稿者主页
- 管理员 `anonymous=true` 被忽略 → 非匿名，标签为管理员当前昵称，可点击
- 用户/管理员改名后，所有历史投稿的投稿者标签和搜索匹配结果都应更新

### 2.5 封面图片规则（当前前端契约）

当前前端以 data URL 提交和展示封面：

- 格式：`^data:image/(png|jpe?g|webp|gif);base64,`
- 长度上限：2,000,000 字符
- 视频投稿必填；文章投稿选填（可为空字符串）
- 前端选择图片后会用 canvas 缩放到最大宽/高 640px、JPEG 质量 0.8 再提交

后端有两个选择：

1. **兼容当前前端**：`POST /api/submissions` 直接接收 data URL 字符串并存储/返回（最省事，但数据库体积较大）；或
2. **改为对象存储**：增加文件上传接口返回 URL，同时需要同步修改前端 `normalizeCover` 校验逻辑；在此之前后端仍应按当前 data URL 契约兼容。

### 2.6 搜索语义

`GET /api/search` 的 `q` 按以下规则匹配（大小写不敏感）：

1. `q` trim 后按空白字符切分 token；多个 token 之间是 AND 关系
2. 每篇文章的匹配文本（haystack）只包含：
   - 标题 `title`
   - 栏目资源的分类路径 `categoryPath.join(' ')`；专题资源替换为专题名称 `topicName`（不含任何栏目路径）
   - 投稿者显示名 `submitterName`
3. **不匹配** URL、`originalCategory`、`source`、`reason` 等字段
4. 单个 token 的匹配：
   - 先做连续子串匹配；
   - 若未命中且 token 长度 ≥ 2，则按顺序匹配各字符，相邻命中字符之间最多跳过 2 个字符；例如 `你的` 可以匹配 `你是我的…`（你→的之间跳过 是、我）
5. 返回结果中的 `items` 仍需包含完整 Article 视图字段；前端会对标题/文本按同一规则高亮命中的字符（例如搜索 `自科` 命中 `自然科学基金` 时，「自」「科」分别高亮）
6. 搜索涵盖栏目资源与专题资源；`rootId` 筛选只匹配 `scope=category` 且位于该大类下的资源，专题资源在传入 `rootId` 时被排除；专题页专属列表接口不参与该筛选。

### 2.7 站点可编辑文字（SiteText / EditLog）

前端使用「运行时文字覆盖」实现站点任意固定文案编辑：不改写 Vue 组件结构，而是在 DOM 文本节点/输入框 placeholder 上按稳定 key 应用覆盖。后端只持久化 key 与文字，不需要理解页面结构。

**位置标识 key** 由前端生成，格式：

- 文本节点：`v2|<页面 pathname>|t|<元素路径>|<文本序号>`
- 输入框 placeholder：`v2|<页面 pathname>|a|<元素路径>|placeholder`

`元素路径` 由祖先链（`tag+nth-of-type`）组成；key 会随页面结构变化而变化，因此页面改版后旧 key 不会误应用到新元素；同时前端会用 `originalText` 校验当前节点原文后再应用。空字符串表示「删除」该文字（展示层以零宽字符占位，保持可再次点击恢复）。

站点文字公开视图（`GET /api/content/texts` 的 `items[]`）：

```json
{
  "key": "v2|/|t|html(1)>body(1)>div#app(1)>...|0",
  "text": "修改后的文字",
  "originalText": "原文字",
  "route": "/",
  "location": "页面主标题",
  "updatedAt": "2026-12-23T14:00:00Z"
}
```

编辑日志视图（`GET /api/admin/edit-logs` 的 `items[]`）：

```json
{
  "id": "0f9d...",
  "textKey": "v2|/|t|...|0",
  "route": "/",
  "location": "页面主标题",
  "oldText": "原文字",
  "newText": "修改后的文字",
  "action": "edit",
  "operatorId": "u_admin",
  "operatorName": "管理员",
  "createdAt": "2026-12-23T14:00:00Z"
}
```

`action` 枚举：`enter`（进入编辑模式，`textKey` 为空）、`edit`（修改文字）、`delete`（清空文字）、`restore`（恢复原文；此时生效覆盖被删除）。保存时未发生文字变化不写日志。

校验限制：`key`/`route`/`location` 各 ≤ 512 字符；`text`/`originalText` 各 ≤ 2000 字符；`key` 必填，`route`/`location` 可为空。

修改 `edit_logs` 表新增资源日志字段（可空，旧文字日志不受影响）：

| 字段 | 含义 |
| --- | --- |
| `targetType` | `article`（基础文章）或 `submission`（已通过投稿资源） |
| `targetId` | 基础文章 id 或投稿 id |
| `articleId` | 统一资源 id，投稿资源为 `submitted-<submissionId>` |
| `resourceUrl` | 资源原始链接 |
| `restorePath` | 还原接口路径，如 `/api/admin/articles/art-0008/restore` |
| `restoreDeadline` | 删除时间 + 7 天，ISO Instant |
| `resourceState` | `deleted`（可还原）/ `restored`（已还原）/ `purged`（已彻底删除） |

资源删除在 `edit_logs` 中新增 `action` 枚举：`article-delete`（删除资源，`resourceState=deleted`）、`article-restore`（还原资源，`resourceState=restored`）、`article-purge`（7 天后彻底删除，`resourceState=purged`）；原 `article-delete` 日志会在还原/彻底删除时同步更新 `resourceState`，并保留 `restorePath` 作为还原路径。

### 2.8 栏目管理与资源批量删除规则

- 栏目树最多三级（站点导航固定三级）；`level` 由上级自动计算。新增栏目可传 `name`、可选 `slug`（为空自动生成 `cat-xxxxxxxx`）、`icon`（≤16）、`description`（≤500）、`parentId`；名称 1–60 字符，slug 仅 `[A-Za-z0-9_-]` 且 ≤64，slug 与 id 全局唯一。
- 修改可传 `name`/`slug`/`icon`/`description`/`parentId` 任意子集；移动栏目会校验不能移动到自身或自身子树、移动后整棵子树不能超过三级，并同步更新子树的 `level`/`rootId`。
- 删除栏目只允许无子栏目、无任何资源（含已删除待还原资源）、无 `pending` 或 `approved` 关联投稿的节点；删除成功后从所有订阅的 `leafIds` 中移除该栏目 id（`subscriptions.leaf_ids_json`）。
- 资源删除为**软删除**：基础文章在 `articles` 表设置 `deleted_at`/`deleted_by`；已通过投稿资源在 `submissions` 表设置 `deleted_at`/`deleted_by`（`status` 保持 `approved`，统一资源 id 为 `submitted-<submissionId>`）。删除后所有公开接口（栏目文章、搜索、最新、专题、统计计数、用户主页、分面）都不再包含，收藏因找不到文章自动隐藏。
- 单次批量删除最多 500 个 id；对不存在/已删除/非已通过投稿等 id 逐个记录到 `failed[]`，其余继续执行，返回 `{ deletedIds, deletedCount, failed:[{id,message}], failedCount }`。
- 还原：仅 `deleted` 且当前时间早于删除 + 7 天可还原，否则返回 `EXPIRED`（400）；恢复后清除 `deletedAt/deletedBy` 并回到原栏目；原始删除日志的 `resourceState` 更新为 `restored`，同时追加一条 `article-restore` 日志。
- 彻底删除：删除时间不晚于 `now - 7 天` 的资源，由定时任务（启动 60 秒后每 1 小时）及 `POST /api/admin/articles/purge-expired` 立即触发；基础文章直接删除行，投稿资源连同投稿行删除（因此已通过投稿 id 不再出现在任何接口）。彻底删除追加 `article-purge` 日志，`oldText` 保留原资源标题、`restorePath` 保留原还原路径，`resourceState=purged`，前端显示“已彻底删除、不可还原”。
- 资源日志按资源维度生成页面位置：栏目资源 `route=/category/<末级栏目slug>`、`location=<分类路径> · <标题>`；专题资源 `route=/topic/<topicSlug>`、`location=专题 / <专题名> · <标题>`；`restorePath` 统一保持 `/api/admin/articles/{articleId}/restore`。

### 2.9 栏目与专题的独立归属规则

- 站点只保留 4 个固定专题（按顺序）：`academic-guide`（我的学业引路人，🧭）、`arena-companion`（赛场同行，🏁）、`emotion-zone`（情感专区，💌）、`pet-stories`（宠物奇缘，🐾）；原 `top-conferences`、`recruitment`、`scholar-stories`、`research-gossip` 已移除，旧 `/topic/<slug>` 返回 404。
- 栏目与专题是两套独立分类体系：每篇资源只能属于一个末级栏目 **或** 一个专题，不能同时属于两者；`scope` 字段决定归属维度。专题没有子分类，专题页不提供订阅按钮。
- 投稿时可选择 `scope=category`（并传 `nodeId`）或 `scope=topic`（并传 `topicSlug`）；重复链接仍按全局（跨维度）拦截：同一 URL 处于 `pending` 或 `approved` 时拒绝。
- 管理员审核只允许同一维度内调整目标：栏目投稿只能改最终末级栏目（`nodeId`），专题投稿只能改最终专题（`topicSlug`）；不能把栏目投稿改投专题，反之亦然。审核不传目标时使用期望目标（`expectedNodeId` 或 `expectedTopicSlug`）。
- 专题资源会出现在：对应专题页、首页最新收录、全局搜索、投稿者主页、收藏、批量管理/编辑日志；不会出现在栏目树、栏目页、栏目文章计数、taxonomy `stats.articles`、订阅/栏目批量管理页。
- 搜索时专题资源按标题、专题名、投稿者显示名匹配，结果展示专题标签（`专题` 徽章 + 专题名），不展示栏目路径；`rootId` 栏目筛选排除专题资源。
- 数据初始化会为旧文章回填 `scope=category`、`topicSlug=''`，为旧投稿回填 `scope=category` 与空的专题目标字段；旧专题不再作为任何资源的归属。

---

## 3. 接口清单

### 3.1 分类与文章

#### `GET /api/taxonomy`

- 对应前端：`getTaxonomy()`
- 认证：公开
- 返回：完整 Taxonomy 对象（见 2.2）

#### `GET /api/categories/tree`

- 对应前端：`getCategoryTree()`
- 认证：公开
- 返回：`TreeNode[]`（根节点数组，计数含已通过投稿）

#### `GET /api/categories/{slug}`

- 对应前端：`getCategoryInfo(slug)`
- 认证：公开
- 返回：

```json
{
  "node": { "id": "...", "slug": "...", "name": "...", "level": 1, "children": [] },
  "path": [
    { "id": "...", "slug": "...", "name": "...", "level": 1 }
  ],
  "isLeaf": false,
  "leafIds": ["leaf-a", "leaf-b"]
}
```

- 不存在时建议返回 `404 NOT_FOUND`（mock 当前返回 `null`，前端适配器可统一为 `null`）

#### `GET /api/articles`

- 对应前端：`getArticles({ nodeId, page, pageSize, sort })`
- 认证：公开
- Query：

| 参数 | 必填 | 说明 |
| --- | --- | --- |
| `nodeId` | 是 | 任意层级节点 id；父节点返回其所有后代叶子文章 |
| `page` | 否 | 默认 1 |
| `pageSize` | 否 | 默认 20，服务端建议限制 1–100 |
| `sort` | 否 | `default` \| `latest`；`latest` 按日期倒序，缺日期排最后 |

- 返回：`{ items: Article[], page, pageSize, total, totalPages }`
- 返回栏目维度资源：914 篇基础文章 + 已通过栏目投稿（`scope=category`），不含专题资源；软删除资源不返回

#### `GET /api/articles/latest`

- 对应前端：`getLatestArticles({ limit })`
- 认证：公开
- Query：`limit` 默认 8，最小 1
- 返回：`Article[]`，按日期倒序，缺日期排最后；同时包含栏目资源与专题资源（专题资源带 `scope:"topic"`、`topicSlug`、`topicName`），前端按 `article.scope` 展示专题标签或栏目路径

#### `GET /api/topics`

- 对应前端：`getTopics()`
- 认证：公开
- 返回：`TopicSummary[]`，按首页固定顺序：

```json
{
  "id": "emotion-zone",
  "slug": "emotion-zone",
  "name": "情感专区",
  "description": "读博科研生活的情感体验与陪伴。",
  "icon": "💌",
  "articleCount": 0,
  "empty": true
}
```

- 当前固定 4 个专题（按返回顺序）：`academic-guide` 我的学业引路人 🧭、`arena-companion` 赛场同行 🏁、`emotion-zone` 情感专区 💌、`pet-stories` 宠物奇缘 🐾；初始均无资源（`articleCount=0`、`empty=true`）。
- 专题与栏目独立：`articleCount` 只统计 `scope=topic` 且 `topicSlug` 等于该专题、未删除的已通过投稿/资源；不从栏目聚合，也不读取 `originalCategories`。旧 4 个专题已移除。

#### `GET /api/topics/{slug}`

- 对应前端：`getTopicInfo(slug)`
- 认证：公开
- 返回单个 `TopicSummary`；不存在返回 `404 NOT_FOUND`（mock 当前返回 `null`）

#### `GET /api/topics/{slug}/articles`

- 对应前端：`getTopicArticles({ slug, page, pageSize })`
- 认证：公开
- Query：`page` 默认 1；`pageSize` 默认 20，服务端建议限制 1–100
- 返回：`{ items: Article[], page, pageSize, total, totalPages }`，按日期倒序、缺日期排最后；只返回 `scope=topic` 且 `topicSlug` 等于该专题的未删除资源（`originalCategory=专题投稿`，栏目路径字段为空）
- 不存在专题（含旧 slug）返回 `404 NOT_FOUND`

#### `GET /api/search/facets`

- 对应前端：`getSearchFacets()`
- 认证：公开
- 返回：

```json
{
  "years": [{ "value": "2024", "count": 120 }],
  "sources": [{ "value": "mp.weixin.qq.com", "count": 500 }],
  "roots": [{ "id": "research-methods", "name": "科研方法与学术训练", "count": 179 }]
}
```

- `years` 按年份倒序；`sources` 按数量倒序；`roots` 为 8 个大类动态计数

#### `GET /api/search`

- 对应前端：`searchArticles(params)`
- 认证：公开
- Query：

| 参数 | 必填 | 说明 |
| --- | --- | --- |
| `q` | 否 | 关键词；按 2.6 规则分词并模糊匹配 |
| `rootId` | 否 | 大类 id；只匹配该大类下的栏目资源，排除专题资源 |
| `year` | 否 | 四位年份，匹配 `date` 前 4 位 |
| `source` | 否 | 来源域名（小写） |
| `page` | 否 | 默认 1 |
| `pageSize` | 否 | 默认 20 |
| `sort` | 否 | `relevance`（默认）\| `latest` |

- 返回：

```json
{
  "query": "你的",
  "items": [ "<Article>" ],
  "page": 1,
  "pageSize": 20,
  "total": 10,
  "totalPages": 1
}
```

- 筛选条件之间 AND；`q` 为空字符串时只应用筛选条件

### 3.2 投稿者主页

#### `GET /api/users/{id}`

- 对应前端：`getUserProfile(userId)`
- 认证：公开
- 返回：

```json
{
  "user": {
    "id": "u_xxx",
    "nickname": "张三",
    "role": "user",
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  "resources": ["<Article>"]
}
```

- 用户不存在：`404 NOT_FOUND`，message `投稿者不存在`
- `resources` 仅包含该用户审核通过的投稿，且**排除匿名投稿**；按 `reviewedAt`（无则 `createdAt`）倒序；每项按 Article 视图补齐字段
- 改名后此接口返回最新昵称

### 3.3 认证与个人资料

#### `POST /api/auth/code`

- 对应前端：`auth.sendCode({ account, type })`
- 认证：公开
- Body：

```json
{ "account": "a@b.com", "type": "email" }
```

- `type`: `'email' | 'phone'`，默认 `email`
- 校验：邮箱格式 / `^1[3-9]\d{9}$`
- 响应：`{ "ok": true, "expiresIn": 60 }`（mock 额外返回 `mock: true`，真实后端不需要）
- 当前后端与 mock 行为一致：`/api/auth/code` 仅校验账号格式并返回 `{ ok: true, expiresIn: 60 }`，登录/注册只校验 6 位数字格式（任意 6 位数字通过），**尚未接入真实邮件/短信发送、验证码存储与限流**；这是后续需要配置通知通道后补齐的集成项

#### `POST /api/auth/login`

- 对应前端：`auth.login({ account, type, code, autoLogin })`
- 认证：公开
- Body：`{ account, type, code, autoLogin }`；`autoLogin` 可选布尔值，默认 `false`
- 成功返回：UserPublic（注意当前 mock 直接返回用户对象，不是 `{ user }` 包装）
- 失败：
  - 账号未注册：`ACCOUNT_NOT_FOUND` / 404
  - 验证码格式错误或校验失败：`VALIDATION` / 400
- 成功后建立登录态：`autoLogin: true` 时服务端会话过期时间为当前时间 + 7 天，并设置带 `Max-Age=604800` 的 HttpOnly Cookie；`false` 时服务端会话过期时间为当前时间 + 1 天，Cookie 为浏览器会话 Cookie（关闭浏览器失效）；前端启动时通过 `GET /api/auth/me` 自动恢复登录态

#### `POST /api/auth/register`

- 对应前端：`auth.register({ nickname, account, type, code, agree })`
- 认证：公开
- Body：

```json
{
  "nickname": "张三",
  "account": "a@b.com",
  "type": "email",
  "code": "123456",
  "agree": true
}
```

- 校验：昵称 2–20 字符；邮箱/手机格式；验证码 6 位数字；`agree` 必须为 true
- 已存在：`ACCOUNT_EXISTS`，message `该联系方式已注册，可直接登录`
- 成功返回：UserPublic（直接对象）

#### `POST /api/auth/logout`

- 对应前端：`auth.logout()`
- 认证：公开 / 可重复调用
- 清除登录态；返回 `{ "ok": true }`

#### `GET /api/auth/me`

- 对应前端：`auth.me()`
- 认证：可匿名
- 未登录返回 `null`；已登录返回 UserPublic
- 前端页面初始化、路由守卫后通过它判断登录态与角色

#### `PATCH /api/me`

- 对应前端：`profile.update({ nickname, email, phone })`
- 认证：必须登录（401）
- Body 三个字段均可选；未传字段保持原值
- 校验：
  - 昵称 2–20 字符
  - 邮箱格式 / 手机号 `^1[3-9]\d{9}$`
  - 邮箱和手机不能同时为空
  - 不能与其他账号冲突：`ACCOUNT_EXISTS`
- 返回：更新后的 UserPublic
- 改名后，所有历史投稿的投稿者标签通过用户表动态解析更新

### 3.4 收藏

> 以下接口均需登录（未登录 401）。

#### `GET /api/favorites`

- 对应前端：`favorites.list()`
- 返回收藏视图数组，按 `addedAt` 倒序；对应文章已删除的记录应过滤；字段如下：

```json
{
  "articleId": "art-0001",
  "addedAt": "2026-01-01T00:00:00.000Z",
  "title": "...",
  "url": "...",
  "date": "2024-01-10",
  "originalCategory": "牛人牛事",
  "nodeId": "notable-people",
  "nodeName": "牛人牛事",
  "scope": "category",
  "topicSlug": "",
  "topicName": "",
  "categoryPath": ["..."],
  "categoryNodes": [{ "id": "...", "slug": "...", "name": "...", "level": 1 }],
  "categoryLabel": "人物与学界生态 / 榜样人物 / 牛人牛事",
  "isSubmission": false,
  "resourceType": "article",
  "cover": "",
  "submitterId": "",
  "submitterName": "",
  "submitterAnonymous": false,
  "submitterClickable": false
}
```

- `scope`/`topicSlug`/`topicName` 仅专题收藏有值；专题收藏的 `nodeId`、`nodeName`、`categoryPath`、`categoryNodes` 为空，`categoryLabel` 为 `专题 / <专题名>`，`originalCategory` 为 `专题投稿`。

#### `GET /api/favorites/ids`

- 对应前端：`favorites.ids()`
- 返回：`string[]`（当前用户收藏的文章 id）

#### `POST /api/favorites/{articleId}/toggle`

- 对应前端：`favorites.toggle(articleId)`
- 文章不存在：`404 NOT_FOUND`
- 返回：`{ "favorited": true, "articleId": "art-0001" }`（取消收藏时 `favorited: false`）
- 也可以用 `PUT /api/favorites/{articleId}` / `DELETE /api/favorites/{articleId}` 实现，前端适配器保持 `toggle` 返回结构即可

### 3.5 投稿与审核

#### `POST /api/submissions`

- 对应前端：`submissions.create(payload)`
- 认证：必须登录（401）
- Body：

```json
{
  "title": "资源标题",
  "url": "https://example.com/resource",
  "scope": "category",
  "nodeId": "leaf-node-id",
  "topicSlug": "",
  "source": "来源 / 作者（选填）",
  "reason": "推荐理由（选填）",
  "resourceType": "article",
  "cover": "",
  "anonymous": false
}
```

- 校验：
  - `title` trim 后必填，≤160 字符
  - `url` 必须是 `http://` 或 `https://`，非法返回 `VALIDATION`
  - `scope`: `'category' | 'topic'`，缺省按 `category` 处理，其他值返回 `VALIDATION`
  - `scope=category`：`nodeId` 必填且必须存在并为叶子节点；`topicSlug` 忽略
  - `scope=topic`：`topicSlug` 必填且必须是 4 个固定专题之一（`academic-guide`/`arena-companion`/`emotion-zone`/`pet-stories`）；`nodeId` 忽略
  - `resourceType`: `'article' | 'video'`（缺省 `article`，非法值拒绝）
  - `cover`: 符合 2.5；`video` 必填，`article` 选填
  - `source` ≤100 字符；`reason` ≤200 字符
  - 同一链接处于 `pending` 或 `approved` 状态时：`409 DUPLICATE_SUBMISSION`；`withdrawn` / `rejected` 可重新提交；重复检查跨栏目/专题全局生效
- `anonymous`: 仅普通用户生效；管理员恒为非匿名
- 记录写入：`scope`、`expectedNodeId`（栏目）或 `expectedTopicSlug`（专题），另一维度为空；`finalNodeId`、`finalTopicSlug` 初始为空
- 成功返回 decorated Submission，初始 `status: "pending"`，`submitterName` 按 2.3/2.4 规则解析（匿名用户返回 `匿名`）
- 注意：mock 未校验 `source` 字段是否必填（选填）；后端不要自行改为必填

#### `GET /api/submissions/mine`

- 对应前端：`submissions.listMine()`
- 认证：必须登录
- 返回：当前用户的投稿数组（decorated），按 `createdAt` 倒序

#### `POST /api/submissions/{id}/withdraw`

- 对应前端：`submissions.withdraw(id)`
- 认证：必须登录
- 仅允许撤回自己的、状态为 `pending` 的投稿
- 错误：不存在 `NOT_FOUND`；非本人 `FORBIDDEN`；非 pending `INVALID_STATE`
- 成功返回 decorated Submission（`status: "withdrawn"`）

#### `GET /api/admin/submissions`

- 对应前端：`submissions.listAll({ status })`
- 认证：管理员（非管理员 403）
- Query：`status` 可选 `pending` / `approved` / `rejected` / `withdrawn`，为空返回全部
- 返回：全部投稿（decorated），按 `createdAt` 倒序
- 返回项可保留 `userId` 供管理员排查，但公开文章接口不得泄露匿名投稿 userId

#### `POST /api/admin/submissions/{id}/review`

- 对应前端：`submissions.review({ id, action, nodeId, topicSlug, reason })`
- 认证：管理员
- Body：

```json
{
  "action": "approve",
  "nodeId": "leaf-node-id",
  "topicSlug": "",
  "reason": ""
}
```

- `action`: `'approve' | 'reject'`
- approve：只允许在同一维度内调整目标：
  - 投稿 `scope=category`：使用 `nodeId`；省略时回退 `expectedNodeId`；若传则必须是叶子节点；`topicSlug` 忽略（不允许通过审核把栏目投稿改为专题）
  - 投稿 `scope=topic`：使用 `topicSlug`；省略时回退 `expectedTopicSlug`；若传则必须是合法专题；`nodeId` 忽略（不允许跨维度改为栏目）
- reject：`reason` 必填且 ≤200 字
- 只有 `pending` 可审核，否则 `400 INVALID_STATE`；已软删除的资源返回 `400`（需先还原）
- 成功后更新 `status`、`scope=category` 时 `finalNodeId` 且清空 `finalTopicSlug`、`scope=topic` 时 `finalTopicSlug` 且清空 `finalNodeId`、`rejectReason`（reject）、`reviewedAt`、`updatedAt`、`reviewerId`；返回 decorated Submission（`expectedLabel`/`finalLabel` 按维度生成）
- 成功后专题投稿生成资源 id `submitted-<submissionId>`，归属 `finalTopicSlug || expectedTopicSlug`

#### `POST /api/admin/submissions/batch-review`

- 对应前端：`submissions.reviewBatch({ ids, action, nodeId, topicSlug, reason })`
- 认证：管理员
- Body：`{ ids: string[], action: 'approve' | 'reject', nodeId?: string, topicSlug?: string, reason?: string }`
- `ids` 必须为非空数组
- approve 时每条投稿按自己的 `scope` 独立处理：栏目投稿用 `nodeId`（可省略回退期望栏目），专题投稿用 `topicSlug`（可省略回退期望专题），不会跨维度；reject 时忽略目标字段
- 逐条独立处理，允许部分成功；返回结构同单条审核：`{ reviewed: string[], failed: [{ id, message }] }`
- 逐条独立处理，允许部分成功；返回：

```json
{
  "reviewed": ["sub_1", "sub_2"],
  "failed": [{ "id": "sub_3", "message": "该投稿已处理，不能重复审核" }]
}
```

### 3.6 订阅

#### `GET /api/subscriptions`

- 对应前端：`subscriptions.get()`
- 认证：可匿名
- 未登录返回：

```json
{
  "authenticated": false,
  "leafIds": [],
  "channel": "email",
  "email": "",
  "phone": "",
  "contact": "",
  "updatedAt": ""
}
```

- 已登录返回 `authenticated: true` + 该用户保存的订阅（`leafIds` 仅返回仍存在的叶子节点）；`contact` 为当前 `channel` 对应的邮箱或手机号

#### `PUT /api/subscriptions`

- 对应前端：`subscriptions.save({ leafIds, channel })`
- 认证：必须登录（401）
- Body：

```json
{
  "leafIds": ["leaf-node-1", "leaf-node-2"],
  "channel": "email"
}
```

- 校验：
  - `channel`: `'email' | 'phone'`
  - `leafIds` 自动去重；每个 id 必须存在且为叶子节点
  - 当前用户所选 `channel` 必须已绑定联系方式，否则 `NO_CONTACT`
- 返回与 `GET /api/subscriptions` 同结构的已登录快照
- 当前只保存偏好，**不发送通知**；后端后续可增加邮件/短信任务

### 3.7 站点文字编辑与日志

#### `GET /api/content/texts`

- 公开（无需登录）。
- 返回当前所有生效的文字覆盖：`{ "items": [SiteText...], "total": 2 }`，按 `updatedAt` 倒序。
- 前端启动时加载并在页面渲染后按 key+originalText 匹配应用；接口失败时降级为显示原文，不阻断页面。

#### `POST /api/admin/site-texts`

- 管理员。
- 请求体：
  ```json
  {
    "key": "v2|/|t|...|0",
    "route": "/",
    "location": "页面主标题",
    "originalText": "原文字",
    "text": "修改后的文字"
  }
  ```
- 行为：
  - 无已有覆盖时，以当前 `text` 与 `originalText` 比较决定是否新建；已有覆盖时 `originalText` 保留首次记录值。
  - `text === originalText`：删除生效覆盖（恢复原文），返回 `active: false`；若此前确有覆盖且文字不同，写 `restore` 日志。
  - `text.trim().isEmpty()`：保存覆盖用于隐藏文字，写 `delete` 日志。
  - 其他文字变化：保存覆盖，写 `edit` 日志。
  - 文字未变化：仍返回当前状态，`log: null`。
- 返回：`{ "item": { key, text, originalText, route, location, active }, "log": EditLog|null }`。
- 校验失败返回 400 `VALIDATION`（缺少 key、超长等）。

#### `POST /api/admin/edit-mode/enter`

- 管理员。
- 请求体可选：`{ "route": "/", "location": "开启编辑模式 · 页面 /" }`；`route`/`location` 为空时后端补默认 `location`。
- 写入一条 `action: "enter"` 日志并返回该日志对象。

#### `GET /api/admin/edit-logs`

- 管理员。
- 参数：`page`（默认 1）、`pageSize`（默认 20，范围 1–100）。
- 返回 `{ "items": [EditLog...], "page": 1, "pageSize": 20, "total": 12, "totalPages": 1 }`，按 `createdAt` 倒序。
- 位置/时间/操作人用于审核与溯源；前端日志页点击含 `textKey` 的日志会跳转到 `route` 并高亮对应文字位置。

### 3.8 栏目管理与资源批量删除（管理员）

所有接口都需要管理员登录（`role=admin`），否则返回 `401 UNAUTHORIZED` / `403 FORBIDDEN`。

#### `GET /api/admin/categories`

- 返回当前完整三级树的数组（同 `getCountedTree()` 节点结构，含 `children`、`directArticleCount`、`articleCount` 及动态统计）。
- 前端 `adminCategories.list()` 用于栏目管理页显示，同时可用于移动栏目时的上级选择。

#### `POST /api/admin/categories`

- 请求体：
  ```json
  { "name": "新栏目", "slug": "", "icon": "🧪", "description": "简介", "parentId": "" }
  ```
  `slug` 为空时自动生成 `cat-<8位hex>`；`parentId` 为空表示新增一级栏目。
- 返回：`{ "node": {...}, "tree": [...] }`（`node` 为新栏目在树中的节点，`tree` 为最新完整树）。
- 校验失败返回 400 `VALIDATION`，上级不存在返回 404 `NOT_FOUND`，超过三级/重复 slug 返回 400。

#### `PATCH /api/admin/categories/{id}`

- 请求体可只包含要修改的字段：`name`、`slug`、`icon`、`description`、`parentId`（空字符串表示移到一级）。
- 行为：校验存在性（404）、重复 slug、不可移动到自身或自身子树、整棵子树高度不超过三级；移动时递归同步子树的 `level`/`rootId`。
- 返回：`{ "node": {...}, "tree": [...] }`。

#### `DELETE /api/admin/categories/{id}`

- 行为：有子栏目、有资源（含待还原资源）或存在关联 `pending`/`approved` 投稿时返回 400 `VALIDATION` 并说明原因；成功后删除栏目并从订阅 `leafIds` 中移除该栏目 id。
- 返回：`{ "deletedId": "...", "tree": [...] }`。

#### `POST /api/admin/articles/batch-delete`

- 请求体：`{ "ids": ["art-0008", "submitted-xxxx"] }`，最多 500 个。
- 行为：逐个软删除并写 `article-delete` 日志；部分失败不中断，失败项在 `failed` 中返回。
- 返回：
  ```json
  {
    "deletedIds": ["art-0008"],
    "deletedCount": 1,
    "failed": [{ "id": "bad-id", "message": "资源不存在" }],
    "failedCount": 1
  }
  ```

#### `POST /api/admin/articles/{articleId}/restore`

- 行为：还原已软删除且未超过 7 天期限的资源；`articleId` 可为基础文章 id 或 `submitted-<submissionId>`。
- 返回：`{ "articleId": "...", "restored": true, "restoreDeadline": "2026-..." }`。
- 已还原、未删除、已过期或不存在返回 400 `INVALID_STATE` / `EXPIRED` 或 404 `NOT_FOUND`。

#### `POST /api/admin/articles/purge-expired`

- 立即执行一次 7 天过期清理（与定时任务同一逻辑），供运维/测试手动触发。
- 返回：`{ "purgedIds": ["..."], "purgedCount": 1 }`。

#### `GET /api/admin/articles/deleted`

- 返回当前软删除待还原列表（数组），字段包括 `articleId`、`targetType`、`targetId`、`title`、`url`、`scope`、`topicSlug`、`topicName`、`nodeId`、`nodeName`、`categoryPath`、`resourceType`、`cover`、`deletedAt`、`restoreDeadline`、`restorePath`，按 `deletedAt` 倒序；专题资源的 `nodeId`/`nodeName`/`categoryPath` 为空，`scope=topic` 且 `topicSlug` 有值。

---

## 4. 前端函数与接口映射

| 前端调用（`frontend/src/api/index.js`） | 建议接口 |
| --- | --- |
| `getTaxonomy()` | `GET /api/taxonomy` |
| `getCategoryTree()` | `GET /api/categories/tree` |
| `getCategoryInfo(slug)` | `GET /api/categories/{slug}` |
| `getArticles({ nodeId, page, pageSize, sort })` | `GET /api/articles` |
| `getLatestArticles({ limit })` | `GET /api/articles/latest` |
| `getTopics()` | `GET /api/topics` |
| `getTopicInfo(slug)` | `GET /api/topics/{slug}` |
| `getTopicArticles({ slug, page, pageSize })` | `GET /api/topics/{slug}/articles` |
| `getUserProfile(userId)` | `GET /api/users/{id}` |
| `getSearchFacets()` | `GET /api/search/facets` |
| `searchArticles(params)` | `GET /api/search` |
| `auth.sendCode({ account, type })` | `POST /api/auth/code` |
| `auth.login({ account, type, code, autoLogin })` | `POST /api/auth/login` |
| `auth.register({ nickname, account, type, code, agree })` | `POST /api/auth/register` |
| `auth.logout()` | `POST /api/auth/logout` |
| `auth.me()` | `GET /api/auth/me` |
| `profile.update({ nickname, email, phone })` | `PATCH /api/me` |
| `favorites.list()` | `GET /api/favorites` |
| `favorites.ids()` | `GET /api/favorites/ids` |
| `favorites.toggle(articleId)` | `POST /api/favorites/{articleId}/toggle` |
| `submissions.create({ title, url, scope, nodeId, topicSlug, source, reason, resourceType, cover, anonymous })` | `POST /api/submissions` |
| `submissions.listMine()` | `GET /api/submissions/mine` |
| `submissions.withdraw(id)` | `POST /api/submissions/{id}/withdraw` |
| `submissions.listAll({ status })` | `GET /api/admin/submissions` |
| `submissions.review({ id, action, nodeId, topicSlug, reason })` | `POST /api/admin/submissions/{id}/review` |
| `submissions.reviewBatch({ ids, action, nodeId, topicSlug, reason })` | `POST /api/admin/submissions/batch-review` |
| `subscriptions.get()` | `GET /api/subscriptions` |
| `subscriptions.save({ leafIds, channel })` | `PUT /api/subscriptions` |
| `siteTexts.list()` | `GET /api/content/texts` |
| `siteTexts.save({ key, route, location, originalText, text })` | `POST /api/admin/site-texts` |
| `siteTexts.recordEnter({ route, location })` | `POST /api/admin/edit-mode/enter` |
| `siteTexts.logs({ page, pageSize })` | `GET /api/admin/edit-logs` |
| `adminCategories.list()` | `GET /api/admin/categories` |
| `adminCategories.create(payload)` | `POST /api/admin/categories` |
| `adminCategories.update(id, payload)` | `PATCH /api/admin/categories/{id}` |
| `adminCategories.remove(id)` | `DELETE /api/admin/categories/{id}` |
| `adminArticles.batchDelete(ids)` | `POST /api/admin/articles/batch-delete` |
| `adminArticles.restore(articleId)` | `POST /api/admin/articles/{articleId}/restore` |
| `adminArticles.purgeExpired()` | `POST /api/admin/articles/purge-expired` |
| `adminArticles.listDeleted()` | `GET /api/admin/articles/deleted` |

前端本地功能（不需要后端）：

- `getRecentSearches / addRecentSearch / clearRecentSearches`：浏览器 `localStorage` 的 `phd.recentSearches.v1`，最多 8 条
- `dev.resetMockData()`：仅 mock 调试使用

---

## 5. 后端实现要点

1. **初始化数据**：从 `frontend/src/data/taxonomy.json`（8/29/56，共 93 节点）和 `articles.json`（914 篇）导入分类和基础文章；文章 `nodeId` 必须指向叶子节点。
2. **已通过投稿的合并**：
   - 文章 id：`submitted-<submissionId>`
   - `scope`：投稿自身维度（旧记录回退 `category`）
   - 栏目投稿：分类取 `finalNodeId || expectedNodeId`，`originalCategory` 为 `投稿收录`；需计入分类树、栏目文章数、栏目搜索、最新收录、搜索分面计数
   - 专题投稿：`scope=topic`、`topicSlug=finalTopicSlug || expectedTopicSlug`、`nodeId=""`、`originalCategory` 为 `专题投稿`、栏目路径相关字段为空；计入对应专题、全局搜索、最新收录、搜索分面计数，不计入栏目树/栏目计数
   - 日期：`reviewedAt || createdAt` 的日期部分（前 10 位）
   - `isSubmission: true`，透传 `resourceType`、`cover`
3. **投稿者信息动态解析**：以用户表当前 `nickname` 为准；匿名投稿对外不暴露 `userId` / `submitterId`；管理员匿名标记无效；改名后所有旧资源标签、投稿者主页、搜索匹配同步更新。
4. **管理员鉴权**：`/api/admin/**` 必须服务端校验 `role === 'admin'`；不要依赖前端路由守卫。
5. **真实认证**：当前 mock 与后端占位规则一致（任意 6 位数字通过），真实邮件/短信发送、验证码校验、限流仍待接入；会话过期与退出失效已由 `PHD_TOKEN` Cookie + `auth_sessions` 表实现，仍然通过 `auth.me` 返回当前用户。
6. **搜索实现**：按 2.6 的字段与模糊规则实现；文章量不大时可在服务端内存中实现，但建议保持返回字段与分页结构不变。前端高亮由 `HighlightText.vue` 根据 `q` 自行完成，后端无需返回 HTML 高亮。专题资源匹配 `topicName` 而非栏目路径，`rootId` 筛选排除专题资源。
7. **封面**：当前接口约定为 data URL（≤2,000,000 字符，视频必填）。如改用对象存储 URL，请同时调整前端 `normalizeCover` 与存储方式。
8. **跨域与部署**：前端开发服务器与后端不同端口时配置 CORS（允许凭证/相应 header）与 Cookie SameSite；生产环境 SPA 路由需配置 History fallback 与 `/api` 反向代理。
9. **错误响应**：保持 `{ code, message }` 与对应 HTTP 状态，前端直接展示 `message`。
10. **专题归属**：专题是独立分类体系（见 2.9），不写入栏目树；固定 4 个专题定义在 `backend/src/main/resources/data/topics.json`（与 `frontend/src/data/topics.js` 一致）。每个资源只能属于栏目叶子（`scope=category`）或专题（`scope=topic`+`topicSlug`）之一；空专题返回 `empty: true` 与空文章分页。专题不提供订阅入口。
11. **站点文字编辑**：后端通过 `site_texts` 保存 key 级文字覆盖、`edit_logs` 保存审计日志；仅管理员可写/查日志，公开读覆盖。前端以 `frontend/src/composables/siteTexts.js` 运行时扫描 DOM 文本节点与 placeholder 应用覆盖，不改组件源码结构；`SiteTextOverlay.vue` 提供编辑面板与工具栏，`/settings` 提供进入入口与确认框，`/admin/edit-logs` 展示日志并可点击跳转高亮。新增页面固定文案会自动纳入扫描，无需后台维护文案表。
12. **栏目管理与资源删除**：`categories` 表现存 93 个初始节点，管理端直接读写该表并复用 `TaxonomyService` 的计数/路径逻辑，改动立刻反映到所有公开接口；删除栏目需保证无子栏目、无资源、无关联待审/已通过投稿。资源删除统一采用 `deleted_at`/`deleted_by` 软删除（基础文章和已通过投稿各一张表），公开查询与计数必须过滤 `deleted_at IS NULL`；`ResourceAdminService` 负责 7 天窗口、恢复路径日志与到期清理（`@Scheduled` 每小时 + 手动端点），日志中的 `restorePath` 固定为 `/api/admin/articles/{articleId}/restore`；专题资源的日志 `route=/topic/<topicSlug>`、`location=专题 / <专题名> · <标题>`。前端 `/admin/categories` 为树形管理页，`/category/{slug}` 的“批量管理”按钮仅管理员可见，`/admin/edit-logs` 展示并提供恢复按钮。
13. **栏目/专题互斥与同维度审核**：`ArticleEntity`/`SubmissionEntity` 持久化 `scope`（以及 `topicSlug`/`expectedTopicSlug`/`finalTopicSlug`）；`DataSeeder` 启动时回填历史数据为 `scope=category`。`SubmissionService` 在提交和通过时分别校验栏目叶子或固定专题，审核只能沿原维度调整目标；`ArticleService.enrich` 对专题资源清空分类路径/节点字段并输出 `topicName`；`TaxonomyService` 的计数与 stats 只统计栏目资源；前端 `ArticleScope.vue` 统一按 `article.scope` 渲染专题徽章或栏目面包屑。

---

## 6. 当前前端 mock 与后端差异提醒

- `auth.logout`、`auth.me`、`profile.update` 等前端 mock 返回值为直接数据，不是 `{ code, data }` 或 `{ user }` 包装。
- `GET /api/categories/{slug}` mock 找不到返回 `null`；建议后端返回 404，前端适配器可保持对 null 的兼容。
- `favorites.toggle` mock 为一次调用完成切换；后端若用 PUT/DELETE，需要在前端适配器中封装为 toggle。
- 当前 mock 的 `submissions.listAll`/`review` 已经做 `requireAdmin` 校验；后端同样必须做服务端鉴权。
- 前端当前 `frontend/README.md` 的旧 API 表可能还有历史描述；以本文件与 `frontend/src/api/*.js` 最新代码为准。

---

## 7. 当前后端实现状态（2026-12-24）

- 代码目录：`backend/`，包名 `com.phd.backend`；技术栈 Spring Boot 3.3.5、Java 21、Maven、Spring Data JPA、MySQL 8.3。
- 数据库：MySQL 8.3.0，数据库 `phd`，连接参数可用环境变量 `DB_USERNAME` / `DB_PASSWORD` 覆盖；本地开发凭据保存在 `.local/mysql-app-credentials.txt`。
- 启动：
  ```bash
  cd backend
  # 需 Java 17+（本机可用 IntelliJ 自带 JBR 21）
  mvn -DskipTests package
  java -jar target/phd-backend-0.0.1-SNAPSHOT.jar   # http://127.0.0.1:8081
  ```
- 前端联调：`frontend` 默认 `VITE_USE_MOCK` 未设置时走 `frontend/src/api/http.js`；Vite 的 `/api` 代理默认指向 `http://127.0.0.1:8081`，可用 `PHD_API_TARGET` 覆盖。`VITE_USE_MOCK=true` 可回到 localStorage mock。
- 数据初始化：首次启动 `DataSeeder` 写入管理员 `u_admin`、93 个分类节点（8 大类/29 小类/56 三级节点）和 914 篇基础文章（`scope=category`、`topicSlug=""`）；启动时还会为旧文章/投稿回填 `scope=category` 及空专题目标字段。专题配置来自 `backend/src/main/resources/data/topics.json`（与 `frontend/src/data/topics.js` 一致，固定 4 个新专题，初始全部为空）。
- 已实现接口：本文档第 3 节全部接口（分类/文章/专题/搜索/用户主页/认证与个人资料/收藏/投稿与审核/批量审核/订阅），以及第 3.7 节站点文字编辑日志、第 3.8 节栏目管理与资源批量删除/还原/清理接口（`/api/admin/categories*`、`/api/admin/articles/batch-delete`、`/api/admin/articles/{id}/restore`、`/api/admin/articles/purge-expired`、`/api/admin/articles/deleted`）；错误格式、分页、模糊搜索（最多跨 2 字符）、匿名投稿脱敏、投稿通过后动态合并文章、改名后投稿者显示动态更新。
- 验证：后端构建通过；`backend-smoke.mjs` 45 项接口测试全部通过；`site-text-smoke.mjs` 12 项文字编辑接口测试通过；`admin-feature-smoke.mjs`（栏目增删改移、资源软删除/日志/还原）与 `admin-purge-smoke.mjs`（已通过投稿删除/过期彻底清理）全部通过；Chrome CDP 验证经 Vite 代理的登录、HttpOnly Cookie、个人中心、投稿页栏目树、管理后台、首页专题、搜索页、设置页进入编辑模式与文字编辑流程，以及栏目管理树新增/编辑/删除、栏目页批量选择删除、编辑日志展示与还原按钮（仅 `favicon.ico` 404 为历史静态资源提示，不影响功能）；专题重设计接口测试 `topic-redesign-smoke.mjs` 31/31 通过（4 个新专题/旧 slug 404、栏目与专题互斥投稿、跨维度拒绝、同维度审核、专题资源进入最新/搜索/收藏/用户主页且不进入栏目树与计数、专题搜索与 rootId 排除、专题资源批量删除/还原/7 天清理），Chrome CDP `topic-redesign-browser.mjs` 22/22 通过（首页 4 个新专题及空态、投稿页栏目/专题切换与投稿、个人中心专题标签、管理后台专题审核、专题页资源与徽章、搜索按专题名命中且不显示栏目路径、首页最新收录专题资源）。
- 已知待集成项：真实邮件/短信验证码发送与限流（当前任意 6 位数字通过）；封面仍按 data URL 存库，后续建议改为本地文件/对象存储 URL；订阅只保存偏好不实际发送通知；本地服务器部署的生产模式（同源静态资源/反向代理、MySQL 服务化开机自启）尚未打包配置。
