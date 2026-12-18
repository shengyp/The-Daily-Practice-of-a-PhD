# PhD · 博士修行 资源站 — 前端 MVP

把盛老师（shengyp）在 GitHub 上维护的 [`doing_the_PhD`](https://github.com/shengyp/doing_the_PhD) 文章清单，做成一个可浏览、检索、收藏、投稿、订阅的中文 Web 资源站。

当前仓库只包含**纯前端 MVP**：Vue 3 + Vite + Vue Router，所有数据通过 `src/api/` 的 mock 层模拟（静态 JSON + localStorage），方便后续把同一组函数替换成 Spring Boot 接口。

- 视觉方向：参考 [CodeWisdom](https://codewisdom.io/) 的浅色简洁风格，白底、细边框、大留白、圆角卡片、sticky 头部、无重阴影。
- 默认语言：简体中文。
- 不引入 TypeScript、UI 组件库、外部字体、CDN、远程图片或图标库；图标使用 emoji 与内联 SVG。

## 技术栈与环境

- Vue 3（Composition API，`<script setup>`）
- Vite 6 + `@vitejs/plugin-vue`
- Vue Router 4（History 模式）
- 状态：composables + localStorage
- 样式：原生 CSS + CSS 变量 tokens
- 验证环境：Windows、Node v24.14.1、npm 11.11.0；Vite 实际安装版本 6.4.6

## 快速开始

```bash
cd frontend

# 1. 安装依赖
npm install
# 默认 registry 网络不可用时：
npm install --registry=https://registry.npmmirror.com

# 2. 从 README 重新生成数据（可选，生成结果已保留在仓库中）
npm run generate:data

# 3. 开发
npm run dev          # http://127.0.0.1:5173

# 4. 生产构建与本地预览
npm run build
npm run preview      # http://127.0.0.1:4173
```

`generate:data` 需要同级目录 `../doing_the_PhD-master/README.md` 存在；仓库中已保留解析后的 `src/data/*.json`，没有 README 源文件也能直接启动应用。

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | Vite 开发服务器 |
| `npm run build` | 输出生产包到 `dist/` |
| `npm run preview` | 预览 `dist/` |
| `npm run generate:data` | 解析 `doing_the_PhD-master/README.md`，生成分类树、文章数据与解析报告，可重复执行 |

> 脚本中的 `--configLoader native`、`vite.config.js` 中的 `esbuild: false` 与 `build.minify: false` 是为适配当前受限 Windows 沙箱（禁止子进程管道，esbuild 服务无法启动）而做的环境兼容。普通开发机可去掉这些配置以恢复默认的 esbuild 转换与压缩；详见「已知限制」。

## 目录结构

```text
frontend/
├─ index.html
├─ package.json
├─ package-lock.json
├─ vite.config.js
├─ README.md
├─ scripts/
│  └─ parse-readme.mjs          # README → taxonomy/articles/parse-report
└─ src/
   ├─ main.js
   ├─ App.vue                   # 全局布局：Header + RouterView + Footer + 全局浮层
   ├─ api/                      # 页面唯一取数入口（替换为 Spring Boot 接口时只动这里）
   │  ├─ index.js               # 聚合并导出页面使用的 API
   │  ├─ taxonomy.js            # 分类树/分类 slug 工具
   │  ├─ articles.js            # 文章列表、搜索、最新收录、投稿合并层
   │  ├─ auth.js                # 用户、会话、验证码、个人资料
   │  ├─ users.js               # 投稿者动态显示身份解析与公开资料
   │  ├─ favorites.js
   │  ├─ submissions.js
   │  ├─ subscriptions.js
   │  └─ mockStore.js           # localStorage 封装
   ├─ components/
   │  ├─ AppHeader.vue          # sticky 头部、三级 hover 检索（第三级按需显示）、用户菜单
   │  ├─ HeaderDrawer.vue       # 移动端汉堡抽屉 + 三级手风琴
   │  ├─ AppFooter.vue
   │  ├─ ArticleRow.vue         # 资源行（序号/类型标签/标题/封面/日期/分类路径/附件/星标）
   │  ├─ CategoryBreadcrumb.vue # 可点击分类路径面包屑（每一级跳转 /category/:slug）
   │  ├─ AuthModal.vue          # 可复用登录浮层容器
   │  ├─ AuthPanel.vue          # 登录/注册表单、邮箱/手机切换、60s 倒计时
   │  ├─ BaseModal.vue          # 通用 Modal / 抽屉壳
   │  ├─ ConfirmDialog.vue      # 确认框
   │  ├─ EmptyState.vue         # 空状态
   │  ├─ HighlightText.vue      # 搜索关键词高亮
   │  ├─ Pagination.vue         # 分页器
   │  ├─ SkeletonList.vue       # 骨架屏
   │  ├─ StarButton.vue         # 收藏星标 + 登录门禁续操作
   │  ├─ SubmitterTag.vue       # 投稿者标签（可点击主页 / 匿名不可点击）
   │  ├─ SubscriptionManager.vue# 树形订阅勾选（三态）
   │  └─ ToastContainer.vue
   ├─ composables/
   │  ├─ useAuth.js             # currentUser、isAdmin、initAuth、logout
   │  ├─ useAuthModal.js        # 全局登录浮层 openAuthModal/ensureAuth
   │  ├─ useFavorites.js        # 收藏状态缓存与 toggle
   │  ├─ useToast.js
   │  └─ useBodyLock.js
   ├─ router/index.js
   ├─ styles/
   │  ├─ tokens.css             # 设计 tokens（颜色/圆角/宽度/字体栈）
   │  └─ base.css
   ├─ views/
   │  ├─ HomeView.vue
   │  ├─ CategoryView.vue
   │  ├─ SearchView.vue
   │  ├─ LoginView.vue
   │  ├─ SubmitView.vue
   │  ├─ MeView.vue
   │  ├─ UserProfileView.vue    # 投稿者公开主页
   │  ├─ AdminSubmissionsView.vue
   │  ├─ ForbiddenView.vue
   │  └─ NotFoundView.vue
   └─ data/                     # generate:data 生成，运行时直接读取
      ├─ taxonomy.json
      ├─ articles.json
      └─ parse-report.json
```

## 路由

| 路径 | 页面 | 访问控制 | 说明 |
| --- | --- | --- | --- |
| `/` | 首页 | 公开 | Hero、大搜索框、4 个专题卡片、最新收录 |
| `/category/:slug` | 栏目页 | 公开 | 任意层级节点；父级展示其全部后代的文章 |
| `/topic/:slug` | 专题页 | 公开 | 展示专题聚合文章；空专题显示「内容整理中」 |
| `/search` | 搜索页 | 公开 | 本地 mock 过滤、筛选项、排序占位、最近搜索 |
| `/login` | 登录/注册 | 公开 | 独立登录页；与全局 AuthModal 共用表单逻辑 |
| `/user/:id` | 投稿者主页 | 公开 | 展示投稿者昵称与其公开（非匿名）的已通过投稿 |
| `/submit` | 投稿 | 需登录 | 未登录时重定向 `/login?redirect=/submit` |
| `/me` | 个人主页 | 需登录 | 资料 / 我的收藏 / 我的投稿 / 我的订阅 |
| `/admin/submissions` | 投稿审核 | 需登录且管理员 | 非管理员跳 `/403`；独立管理员布局 |
| `/403` | 无权限 | 公开 | 展示 403 提示与返回入口 |
| `/:pathMatch(.*)*` | 404 | 公开 | 不存在的路由 |

- 未登录可以浏览所有公开页面。
- 触发收藏、订阅、投稿等会员动作时，如果未登录会弹出全局登录浮层；登录成功后自动继续原操作（例如完成收藏、继续保存订阅）。
- 路由为 HTML5 History 模式。部署到静态服务器 / 网关时需要 SPA fallback（`try_files $uri $uri/ /index.html` 或等价配置），否则直接刷新深链会 404。

## 功能清单

### 全局布局

- sticky Header：站点名「PhD · 博士修行」、8 个大类导航（纯名称，无编号）、搜索入口、登录/注册按钮或用户菜单。
- 用户菜单：头像 + 昵称下拉，含个人主页、我的收藏、我的投稿、我的订阅；管理员额外显示「后台管理」；支持退出登录。
- 三级栏目 hover 检索：
  - hover 大类展开该大类的小类面板；右侧第三级区域**默认不显示**，不会预选任何小类；
  - 只有 hover / focus 到**有第三级（children 非空）的小类**时，右侧才展开对应第三级栏目框；移到没有孙栏目的小类、或移出面板时隐藏/收起，面板布局自然收缩；
  - 鼠标从该小类移入右侧第三级框内保持显示；
  - 任意层级节点都可点击进入 `/category/:slug`，没有孙栏目的小类点击直接进入；
  - 约 150–200ms 延时关闭，避免鼠标移动抖动；
  - 支持键盘 focus 打开/显示第三级、Esc 关闭；
  - 鼠标在展开面板内移动不会关闭；点击外部关闭；
  - `<768px` 等移动端折叠为汉堡抽屉 + 三级手风琴（保持原有交互）。
- Footer：站点说明、数据来源（doing_the_PhD）、GitHub 链接、更新日期 2024.01.03、版权。
- 全局 Toast、Modal / 抽屉、确认框、骨架屏、空状态、Badge、分页器等共享组件。

### 首页 `/`

- Hero：站点名 + 一句话定位 + 居中大搜索框；提交后跳 `/search?q=`。
- 「专题」区（替换原 8 大类卡片）：4 个专题卡片按固定顺序展示——顶会那些事儿、硕博招贤榜、学术大咖故事汇、科研吃瓜社；点击进入 `/topic/:slug`。专题 1、2 暂为空，显示「内容整理中」；专题 3 聚合原「科研故事」87 篇；专题 4 聚合原「海里游荡」+「叫兽」7 篇。原 8 大分类树、顶部导航、栏目页与搜索保持不变。
- 「最新收录」文章列表，带收藏星标。
- 整体采用 CodeWisdom 式清爽布局（白底、细边框、圆角卡片、大留白）。

### 专题页 `/topic/:slug`

- 面包屑 + 专题图标/名称/简介/文章数；空专题显示「内容整理中」。
- 文章列表复用 `ArticleRow`，按日期倒序分页（20 条/页），保留原栏目归属与搜索不变。

### 栏目页 `/category/:slug`

- 面包屑：首页 / 大类 / 小类 / 第三级。
- 标题 + 文章数 +「🔔 订阅本栏目」按钮。
- 有子级时显示子栏目 chips（带文章数）。
- 资源行：序号、类型标签（「文章」/「视频」）、封面缩略图（有封面时显示，16:9 小图、无封面不占位）、标题（新窗口打开外链）、日期、可点击分类路径面包屑（按文章 `nodeId` 的完整根→当前节点路径，每一级跳转 `/category/:slug`）、「投稿收录」标记（若有）、附件链接（Report / PPT / Video / 下载）、收藏星标 ☆/★。不再显示 `originalCategory` 标签、单独的 `nodeName` 标签或重复路径文本。
- 分页 20 条/页；空分类（如「名校光环」）显示「暂无内容」友好提示。
- 父级栏目展示其所有后代叶子节点的文章，包含审核通过并入的投稿；标题计数同样是动态总数。

### 搜索页 `/search`

- 搜索框、筛选项：大类、年份、来源域名；排序占位（默认相关度演示不可用，可切换最新）。
- 结果关键词高亮；结果行显示类型标签、封面缩略图、可点击分类路径面包屑（每级跳转栏目页）与星标。
- 加载骨架、空结果、分页、最近搜索（localStorage，最多 8 条）。
- 数据由本地 mock 过滤模拟（仅标题 / 分类路径 / 投稿者显示名；支持词内最多跨 2 个字符的模糊匹配，如 `你的` 命中 `你是我的…`），页面明确标注「演示检索，后端接入后替换」。
- 支持将搜索条件同步到 URL query（`q`、`rootId`、`year`、`source`、`page`、`sort`）。

### 登录 / 注册

- 可复用的全局登录浮层（`AuthModal`）和独立 `/login` 页面。
- Tab：登录 / 注册；方式切换：邮箱 / 手机号。
- 验证码：60s 倒计时；mock 规则为任意 6 位数字通过。
- 注册：昵称 + 同意协议勾选；邮箱/手机格式校验；账号已存在提示。
- 预置管理员账号 `admin@example.com`；普通账号必须先注册才能登录，未注册时提示去注册。
- 登录成功回 `redirect` 参数地址；支持路由守卫的登录回跳。
- 登录态刷新后保持；Header 显示头像/昵称。

### 投稿 `/submit`

- 需登录；未登录时经全局登录浮层登录后自动继续进入投稿页。
- 表单（标题/文案按「资源」兼容文章与视频）：
  - 资源类型：文章 / 视频 单选，必填，默认「文章」；
  - 资源标题（必填）；
  - 资源链接（必填，校验 http/https URL）；
  - 封面图片上传：`<input type="file" accept="image/*">`，选择后在本地压缩（canvas 缩放到最大宽/高 640px，JPEG 质量 0.8）并以 data URL 存储；支持缩略图预览、替换、移除；支持 PNG / JPG / WebP / GIF，单文件 ≤5MB；**视频封面必填**（未选前端报错「视频投稿必须上传封面图片」），文章封面选填；
  - 期望投稿分类：三级级联（大类 → 小类 → 第三级；无第三级的小类选中即止）；
  - 来源 / 作者（选填）；
  - 推荐理由（选填，≤200 字）；
  - 匿名投稿勾选项：普通用户勾选后资源显示「匿名」标签且不可点击主页；管理员恒为非匿名，显示「管理员」标签且可点击。
- 同一链接重复投稿（待审核 / 已通过）给出提示；已撤回 / 已驳回的链接可重新投稿。
- 提交成功 Toast + 跳转「我的投稿」。
- 状态：待审核 / 已通过 / 已驳回（显示原因）/ 已撤回；待审核可撤回。

### 订阅

- 栏目页「订阅本栏目」按钮；个人中心「我的订阅」树形勾选。
- 订阅单位 = 叶子节点：有第三级则第三级，否则小类。
- 勾选 / 点击父级 = 该父级下全部叶子；父级正确展示半选 / 全选状态。
- 通知方式：邮箱 / 手机号（使用注册联系方式），保存并显示当前联系方式。
- 页面注明「后台接入后生效」。
- 栏目页订阅按钮校验：当前栏目下所有叶子均已订阅时才显示为已订阅；点击可整组订阅 / 取消订阅（登录门禁后自动继续）。
- 未登录时按钮点击弹出登录浮层；登录后刷新订阅状态。

### 收藏

- 全站文章行标题旁有收藏星标 ☆/★，点击切换。
- 未登录先弹登录浮层，登录成功后自动完成收藏。
- 个人中心「我的收藏」：标题外链、类型标签、封面缩略图（若有）、可点击分类路径、收藏时间、取消收藏、空状态。
- 收藏按用户隔离并持久化到 localStorage。

### 个人主页 `/me`

- Tab：资料 / 我的收藏 / 我的投稿 / 我的订阅。
- 资料：昵称、联系方式（邮箱 / 手机）、更新资料、退出登录。
- 我的收藏、我的投稿、我的订阅复用对应功能组件。

### 管理后台 `/admin/submissions`

- 仅管理员可访问；独立管理员布局（侧栏或顶栏 + 返回站点）。
- 列表字段：投稿人、标题、链接、期望分类、提交时间、状态；卡片/审核弹窗中显示资源类型标签（「文章」/「视频」）与封面缩略图，便于管理员审核确认。
- 按状态筛选；支持单条审核：通过（可选最终分类，默认期望分类）/ 驳回（必填原因）；支持批量通过 / 驳回。
- **通过后把文章并入对应分类文章列表**：通过 localStorage 叠加层实现，刷新仍在；列表里标注「投稿收录」，并计入栏目计数。
- 非管理员 / 未登录访问给出 403 页或跳转登录 / 403 的提示。

## 数据与 API 层

> 完整的后端接口契约已独立维护在 [`docs/API.md`](../docs/API.md)（含数据模型、字段校验、鉴权、错误码、模糊搜索规则与后端实现要点）。以下为摘要。

### 分层

```text
页面 / 组件
   ↓ （只通过 src/api/index.js）
src/api/*.js
   ├─ src/data/taxonomy.json / articles.json（静态基础数据）
   └─ localStorage（用户、会话、收藏、投稿、订阅、最近搜索）
```

页面不直接 import 大段文章数据；所有取数走 `src/api/`，页面统一处理加载中 / 错误 / 空状态。所有 API 当前返回 Promise（`async`），数据库和认证后续可以在 `src/api/*.js` 内替换为 HTTP 请求，组件层不需要改。

### 对外 API

`src/api/index.js` 导出：

| 函数 | 参数 | 返回（概要） |
| --- | --- | --- |
| `getTaxonomy()` | — | 完整分类树 + 统计（`stats.articles` 含已通过投稿） |
| `getCategoryTree()` | — | 根节点数组（每个节点含动态 `articleCount`） |
| `getCategoryInfo(slug)` | slug | `{ node, path, isLeaf, leafIds }`，不存在时 `null` |
| `getArticles(params)` | `{ nodeId, page=1, pageSize=20, sort='default' }` | `{ items, page, pageSize, total, totalPages }`；`nodeId` 可以是父级或叶子 |
| `getLatestArticles(params)` | `{ limit=8 }` | 最新文章数组（按日期倒序） |
| `getTopics()` | — | `TopicSummary[]`：`{ id, slug, name, description, icon, articleCount, empty }`（按首页固定顺序） |
| `getTopicInfo(slug)` | slug | 单个 `TopicSummary`，不存在返回 `null` |
| `getTopicArticles(params)` | `{ slug, page=1, pageSize=20 }` | `{ items, page, pageSize, total, totalPages }`，按日期倒序；专题来源配置见 `src/data/topics.js` |
| `getUserProfile(userId)` | `userId` | `{ user: { id, nickname, role, createdAt }, resources: Article[] }` |
| `getSearchFacets()` | — | `{ years:[{value,count}], sources:[{value,count}], roots:[{id,name,count}] }` |
| `searchArticles(params)` | `{ q, rootId, year, source, page=1, pageSize=20, sort='relevance' }` | `{ items, page, pageSize, total, totalPages, query }`；`q` 仅匹配标题、分类路径、投稿者显示名，支持词内最多跨 2 字的模糊匹配（如 `你的` 命中 `你是我的…`） |
| `getRecentSearches()` / `addRecentSearch(keyword)` / `clearRecentSearches()` | — | 最近搜索（同步，localStorage，最多 8 条） |
| `auth.sendCode({ account, type })` | type=`email` \| `phone` | `{ ok, expiresIn: 60 }` mock 不真正发送 |
| `auth.login({ account, type, code })` | 6 位验证码 | UserPublic（直接返回用户对象）；未注册 / 验证码错误抛 `ApiError` |
| `auth.register({ nickname, account, type, code, agree })` | — | UserPublic（直接返回用户对象） |
| `auth.logout()` | — | 清当前会话 |
| `auth.me()` | — | 当前用户或 `null` |
| `profile.update({ nickname, email, phone })` | — | 更新后的用户 |
| `favorites.list()` | — | 收藏的文章视图数组（含 `addedAt`、`categoryPath`、`categoryNodes`、`resourceType`、`cover`、`isSubmission`、`submitterId/submitterName/submitterAnonymous/submitterClickable`） |
| `favorites.ids()` | — | 当前用户收藏的文章 id 数组 |
| `favorites.toggle(articleId)` | — | `{ favorited, articleId }` |
| `submissions.create({ title, url, nodeId, source, reason, resourceType, cover, anonymous })` | `nodeId` 必须是叶子；`resourceType` 默认 `'article'`，可为 `'article' \| 'video'`；`cover` 为 data URL（`video` 必填；格式 `data:image/(png\|jpeg\|webp\|gif);base64,...`，长度上限 2,000,000 字符）；`anonymous` 默认 `false`，仅普通用户生效，管理员恒为非匿名 | decorated 投稿（含 `resourceType`、`cover`、动态投稿者字段） |
| `submissions.listMine()` | — | 当前用户的投稿数组 |
| `submissions.listAll({ status })` | 可选 `pending` / `approved` / `rejected` / `withdrawn` | 全部投稿（管理员视图；mock 已做 `requireAdmin` 校验） |
| `submissions.review({ id, action, nodeId, reason })` | action=`approve` \| `reject` | 审核结果；通过可传最终分类 `nodeId`（需管理员） |
| `submissions.reviewBatch({ ids, action, nodeId, reason })` | — | `{ reviewed, failed }`（需管理员） |
| `submissions.withdraw(id)` | — | 撤回自己的待审核投稿 |
| `submissions.STATUS` | — | 状态中文文案映射 |
| `subscriptions.get()` | — | `{ authenticated, leafIds, channel, email, phone, contact, updatedAt }`；未登录返回空快照 |
| `subscriptions.save({ leafIds, channel })` | `channel='email'\|'phone'` | 保存后的订阅快照 |
| `dev.resetMockData()` | — | 清空全部 `phd.*` localStorage（开发 / 自测用，未暴露 UI） |
| `search` | 别名对象 | `{ searchArticles, getFacets, recent, addRecent, clearRecent }` |

投稿者显示字段（文章视图、收藏、投稿、搜索、个人主页共用）：

- `submitterId` / `submitterName` / `submitterAnonymous` / `submitterClickable`
- 非匿名标签可点击进入 `/user/:id` 投稿者主页；匿名标签显示「匿名」且不可点击
- 昵称从用户表动态解析，用户或管理员改名后历史资源标签同步更新
- 管理员投稿忽略 `anonymous`，显示「管理员」标签且可点击

文章视图对象的字段：

```js
{
  id, title, url, date, extras: [{ label, type, url }],
  originalCategory, nodeId,
  // 查询时补齐的展示字段：
  isSubmission, rootId, nodeName, categoryPath: [大类, 小类, 第三级],
  categoryNodes: [{ id, slug, name, level }], // 根→当前节点，用于可点击分类路径面包屑
  resourceType: 'article' | 'video',           // 缺省按 'article' 处理
  cover: '' | 'data:image/...;base64,...',     // 无封面为空字符串
  source,
  // 审核通过的投稿额外带：
  submissionId, submitter, submitterId, submitterName,
  submitterAnonymous, submitterClickable, createdAt, reviewedAt
}
```

- `extras`：解析 README 中的 `[[Report]]` / `[[PPT]]` / `[[Video]]` / `[[下载]]` 等附加链接；`label` 为展示文案，`type` 为归一化类型，`url` 为目标地址。
- `source`：URL 的域名，用于搜索来源筛选。
- `resourceType`：资源类型，静态文章与旧投稿记录缺省视为 `'article'`，仅审核通过的视频投稿（投稿记录 `resourceType === 'video'`）为 `'video'`；前端展示为「文章」/「视频」标签。
- `cover`：封面图片 data URL；由投稿记录透传，静态文章无封面。
- `submitter*`：投稿者动态显示字段；`submitterName` 优先取用户表当前昵称（匿名则固定「匿名」），改名后旧资源同步变化；`submitterClickable` 仅在非匿名且用户存在时为 true。
- `categoryNodes`：`enrich()` 通过 `getNodePath(nodeId)` 生成的节点数组（`{ id, slug, name, level }`）；`CategoryBreadcrumb.vue` 用它渲染可点击分类路径，点击任意一级跳转 `/category/<slug>`；`categoryPath` 名称数组保留兼容。
- 错误统一由 `ApiError` 抛出，带 `code`（`VALIDATION` / `UNAUTHORIZED` / `FORBIDDEN` / `NOT_FOUND` / `DUPLICATE_SUBMISSION` / `ACCOUNT_NOT_FOUND` / `ACCOUNT_EXISTS` / `INVALID_STATE` / `NO_CONTACT` 等）、HTTP 语义的 `status` 与中文 `message`；页面按 `error.message` 展示。

### 后端替换建议（Spring Boot）

以下端点仅为对接建议，**当前前端不会真正发起请求**；完整字段、校验、状态码与实现要点见 [`docs/API.md`](../docs/API.md)。

| 前端函数 | 建议接口 |
| --- | --- |
| `getTaxonomy()` | `GET /api/taxonomy` |
| `getCategoryTree()` | `GET /api/categories/tree`（或复用 taxonomy） |
| `getCategoryInfo(slug)` | `GET /api/categories/{slug}` |
| `getArticles(...)` | `GET /api/articles?nodeId=&page=&pageSize=&sort=` |
| `getLatestArticles(...)` | `GET /api/articles/latest?limit=` |
| `getUserProfile(userId)` | `GET /api/users/{id}` |
| `getSearchFacets()` | `GET /api/search/facets` |
| `searchArticles(...)` | `GET /api/search?q=&rootId=&year=&source=&page=&pageSize=&sort=` |
| `auth.sendCode/login/register/logout/me` | `POST /api/auth/code`、`POST /api/auth/login`、`POST /api/auth/register`、`POST /api/auth/logout`、`GET /api/auth/me` |
| `profile.update(...)` | `PATCH /api/me` |
| `favorites.list/ids/toggle` | `GET /api/favorites`、`GET /api/favorites/ids`、`POST /api/favorites/{articleId}/toggle`（或 `PUT/DELETE` 由适配器封装） |
| `submissions.create/listMine` | `POST /api/submissions`、`GET /api/submissions/mine` |
| `submissions.listAll/review/reviewBatch/withdraw` | `GET /api/admin/submissions`、`POST /api/admin/submissions/{id}/review`、`POST /api/admin/submissions/batch-review`、`POST /api/submissions/{id}/withdraw` |
| `subscriptions.get/save` | `GET /api/subscriptions`、`PUT /api/subscriptions` |

前端对后端的假设：

1. **分类树 id 稳定**：当前 `id === slug`，分类节点、文章 `nodeId`、投稿选择、订阅集合、URL 参数都依赖它；后端应直接使用相同 slug 或提供映射，不要改名。
2. **文章 `nodeId` 必须指向叶子节点**；父级文章数为后代叶子文章总数，统计包含已通过投稿。
3. **认证边界**：页面把 `auth.me()` 作为唯一登录态来源。可以用 HttpOnly Cookie 或 Bearer Token 实现，只要 `auth.login/register/logout/me` 返回相同用户对象（含 `role: 'admin' | 'user'`），并在 fetch 封装中带上凭证；前端路由守卫与用户菜单无需改动。注意当前 mock 的 `login/register/me/profile.update` 直接返回用户对象，不是 `{ user }` 包装。
4. **搜索由服务端执行**：保留 `q/rootId/year/source/page/pageSize/sort` 参数和当前分页响应字段；`q` 仅匹配标题、分类路径、投稿者显示名，并支持当前词内最多跨 2 字符的模糊匹配；前端继续做关键词高亮（若后端返回高亮 HTML，可替换 `HighlightText`）。
5. **投稿审核与文章合并**：当前 mock 在读取文章时把 approved 投稿动态叠加（`submitted-<id>`、`isSubmission: true`、`originalCategory: '投稿收录'`），并透传 `resourceType` / `cover`；前端 `enrich()` 为所有文章补齐 `categoryNodes` 并在缺省时回退 `resourceType: 'article'`。后端应在审核通过时真正写入文章表 / 索引，并返回带 `isSubmission`、`resourceType`、`cover` 标记的文章，保持 `getArticles/getLatestArticles/searchArticles` 的字段兼容；投稿创建接口需接收并持久化 `resourceType`、封面与 `anonymous`（建议后续用独立上传接口 / 对象存储返回 URL，替代当前 data URL）。
6. **管理员接口必须鉴权**：mock 的 `submissions.listAll/review/reviewBatch` 已通过 `requireAdmin` 校验；后端同样必须校验管理员角色并返回 403。
7. **订阅通知**：当前只保存订阅偏好，不发送邮件或短信；后端接入后按叶子节点订阅集合与联系方式发送。
8. **投稿人信息**：`listAll` / 文章视图 / 收藏 / 投稿记录需返回 `submitterId`、`submitterName`、`submitterAnonymous`、`submitterClickable`；昵称按用户表当前值动态解析，匿名投稿对外不暴露 `submitterId`，且 `anonymous` 管理员恒为 false；用户/管理员改名后历史资源标签、投稿者主页和搜索匹配均同步更新。

## Mock 规则

- 验证码：任意 6 位数字（`/^\d{6}$/`）通过；`sendCode` 只是启动前端倒计时，不发送真实邮件/短信。
- 普通账号：必须先通过「注册」创建，再登录；未注册登录会提示「该账号尚未注册，请先注册后再登录」并引导切换 Tab。
- 预置管理员：`admin@example.com` 可直接登录（任意 6 位验证码；无需注册），角色为 `admin`。管理员账号不会因为邮箱/手机是否已验证而改变。
- 注册需要昵称（2–20 字符）、合法邮箱或手机号、任意 6 位验证码，并勾选同意协议；邮箱 / 手机号与已有账号重复时拒绝。
- 手机号规则：`^1[3-9]\d{9}$`；邮箱使用通用格式校验。
- 个人资料：邮箱 / 手机至少填一项，且不能与其他账号冲突。
- 订阅：单位是叶子节点；保存时校验通知方式对应的联系方式已填写；`leafIds` 会去重并过滤非法 id。
- 投稿：标题必填 ≤160 字；链接必须是 `http://` 或 `https://`；分类必须选到叶子；来源 ≤100 字；推荐理由 ≤200 字；`resourceType` 仅接受 `article` / `video`（缺省 `article`）；封面必须是 `data:image/(png|jpeg|webp|gif);base64,...` 格式且长度 ≤2,000,000 字符，视频投稿封面必填（缺省报「视频投稿必须上传封面图片」）；同链接在待审核 / 已通过状态下重复提交会被拦截。
- 管理审核：通过可选择最终叶子分类（默认使用期望分类）；驳回必须填写原因（≤200 字）；批量审核逐条处理，返回成功和失败明细。
- 数据隔离：收藏、订阅、用户信息按用户 id 分开存储；投稿列表是所有用户共享的全局列表；管理员能看到所有人的投稿。
- 刷新后保持：登录态（session）、收藏、投稿、订阅、最近搜索都在 localStorage。

### localStorage 结构

| Key | 内容 | 作用域 |
| --- | --- | --- |
| `phd.users.v1` | `User[]`：`{ id, nickname, email, phone, role, createdAt }`，`role = 'admin' \| 'user'` | 全局 |
| `phd.session.v1` | 当前登录用户的 `userId`（JSON 字符串） | 当前浏览器 |
| `phd.favorites.v1:<userId>` | `[{ articleId, addedAt }]` | 按用户隔离 |
| `phd.submissions.v1` | 全局投稿数组：`{ id, userId, submitterName, anonymous, title, url, source, reason, expectedNodeId, finalNodeId, resourceType, cover, status, rejectReason, createdAt, updatedAt, reviewedAt, reviewerId }`；旧记录缺少 `resourceType` / `cover` / `anonymous` 时按文章、无封面、非匿名兼容处理 | 全局（管理员可见） |
| `phd.subscriptions.v1:<userId>` | `{ leafIds: string[], channel: 'email' \| 'phone', updatedAt }` | 按用户隔离 |
| `phd.recentSearches.v1` | 搜索关键词字符串数组（最多 8 条） | 当前浏览器 |

- 首次访问 / 没有管理员时，`ensureAdmin()` 会自动补上 `admin@example.com`（昵称「管理员」，`u_admin`）。
- 「投稿通过后并入分类」不写入 `articles.json`，而是在 `api/articles.js` 里通过 `getAllMergedArticles()` / `getApprovedIncrements()` 基于 `phd.submissions.v1` 中 `status === 'approved'` 的记录派生：
  - 文章 id 为 `submitted-<submissionId>`；
  - `finalNodeId || expectedNodeId` 决定归属分类；
  - `originalCategory` 为「投稿收录」；
  - 日期取审核通过时间的前 10 位；
  - `resourceType`、`cover` 取自投稿记录（旧记录缺省为 `article`、空封面），派生文章在 `enrich()` 中补齐 `categoryNodes`；
  - 分类树计数、栏目文章数、搜索和最新收录都会包含这些叠加文章；
  - 因此刷新后仍然存在，但删除对应投稿记录后会一起消失。

### 数据重置

方式 A：浏览器控制台清空全部 mock 数据（推荐）：

```js
Object.keys(localStorage)
  .filter((key) => key.startsWith('phd.'))
  .forEach((key) => localStorage.removeItem(key))
location.reload()
```

方式 B：代码 / 测试中使用开发 API：

```js
import { dev } from '@/api'
dev.resetMockData()
```

- `resetMockData()` 会清空所有 `phd.*` key，然后刷新页面即回到初始 mock 状态。
- 只清某个用户：删除 `phd.favorites.v1:<userId>`、`phd.subscriptions.v1:<userId>`，并从 `phd.users.v1`、`phd.submissions.v1` 中移除对应记录。
- 页面 UI 不提供「清空全部数据」入口，避免误操作。

## 数据解析

`scripts/parse-readme.mjs` 读取 `../doing_the_PhD-master/README.md`，生成：

- `src/data/taxonomy.json`：3 级分类树 + 节点元数据 + 分类统计；
- `src/data/articles.json`：文章数组；
- `src/data/parse-report.json`：解析统计、每个原分类计数、每个节点计数、异常清单（便于人工复核）。

脚本可重复执行且输出稳定；分类映射自检失败或解析结果为空时会以非零状态退出。

### 解析规则与兼容处理

- 以 `## 原分类名` 为原分类边界；条目兼容 `1. [标题](URL). 日期.` 形式，以及其他列表 / 跨行链接格式。
- 支持条目后的附加链接 `[[Report]](url)`、`[[PPT]](url)`、`[[Video]](url)`、`[[下载]](url)` 等；归一化为 `extras`。
- 跳过 HTML 注释 `<!-- ... -->`，**被注释的条目不会收录**。
- 修正 `hhttps://` 为 `https://`，相对路径链接转为 GitHub blob 地址。
- 合并重复标题「博士婚姻研究」；「名校光环」即使为空分类也保留在分类树中。
- 开头游离链接（不在分类内的前几条）忽略并在报告中列出；`这些事不干` 等无编号 / 重排列表尽力兼容收录。
- 大类名称不包含「一、」「二、」编号；导航、面包屑、卡片全部使用纯名称。
- 有第三级的小类只作为父节点展示，文章最终必须落到叶子节点；无第三级的小类本身即叶子，同一小类下多个原分类的文章仍保留各自 `originalCategory` 数据字段，但列表 UI 不再展示原分类标签，统一展示可点击分类路径；当前未修改 `parse-readme.mjs` 的生成字段，914 篇静态文章均由 `enrich()` 兜底标记 `resourceType: 'article'`、`cover: ''`。

### 解析统计（基线数据）

| 指标 | 数值 |
| --- | ---: |
| 大类 / 小类 / 第三级 | 8 / 29 / 56 |
| 分类节点总数 / 叶子节点数 | 93 / 74 |
| README 二级标题数 | 97 |
| 去重后的原分类名 | 96 |
| 成功映射的原分类名 | 96（missingInMapping / missingInReadme 均为 0） |
| 识别到的条目数 | 914 |
| 收录文章数 | 914 |
| 未解析条目数 | 0 |
| 缺失日期条目数 | 31 |
| 相对路径 / URL 归一化数 | 15 |
| 重复链接组数 | 8 |
| 空分类数 | 1（名校光环） |
| 开头游离链接（忽略） | 3 |

> 914 是静态基础文章数。审核通过并入的投稿是动态叠加层，在应用内会体现在栏目 / 搜索计数中，不写回 `articles.json`。

### 各节点文章数

以下为静态基础数据（不含运行时通过投稿）的计数，父级计数为后代总和：

- 科研方法与学术训练 — 179 篇
  - 选题与创新 — 64 篇
  - 文献阅读 — 22 篇
    - 如何读论文 — 14 篇
    - ArXiv — 1 篇
    - AI论文调研 — 4 篇
    - 中文期刊 — 1 篇
    - 期刊评价 — 2 篇
  - 实验与论文写作 — 61 篇
  - 投稿与审稿 — 23 篇
    - 如何投论文 — 9 篇
    - 如何做Rebuttal — 2 篇
    - 如何审论文 — 5 篇
    - 同行评审 — 6 篇
    - 审稿状态 — 1 篇
  - 会议与学术生态 — 9 篇
- 读博历程与心态 — 98 篇
  - 读博选择 — 42 篇
  - 读博过程 — 13 篇
    - 读博期间 — 2 篇
    - 延期毕业问题 — 9 篇
    - 自救指南 — 1 篇
    - 铮铮信条 — 1 篇
  - 毕业与学位 — 36 篇
    - 博士学位论文 — 2 篇
    - 学位论文答辩 — 19 篇
    - 学位论文致谢 — 9 篇
    - 校长演讲 — 5 篇
    - 毕业典礼 — 1 篇
  - 生活与健康 — 7 篇
- 师生与团队 — 75 篇
  - 导师 — 15 篇
  - 学生培养 — 13 篇
  - 青年教师 — 34 篇
  - 博士后 — 13 篇
- 就业与职业发展 — 21 篇
  - 毕业去向 — 7 篇
  - 学界与业界 — 12 篇
  - 人才计划 — 2 篇
- 人物与学界生态 — 263 篇
  - 榜样人物 — 100 篇
    - 牛人牛事 — 1 篇
    - 科研故事 — 87 篇
    - 女性科学家 — 5 篇
    - 洋博士们 — 7 篇
  - 警示事件 — 123 篇
    - 英才陨落 — 28 篇
    - 高校中的大老虎 — 1 篇
    - 涉嫌抄袭 — 1 篇
    - 这些事不干 — 92 篇
    - 叫兽 — 1 篇
  - 观点与见闻 — 40 篇
    - 灵魂拷问 — 27 篇
    - 谁说科学没有国界 — 4 篇
    - 毛主席话语 — 1 篇
    - 新华社来了 — 1 篇
    - 严正声明 — 1 篇
    - 海里游荡 — 6 篇
- 教育与招生 — 45 篇
  - 硕博招生 — 30 篇
  - 教育生态 — 14 篇
    - 高考模式 — 2 篇
    - 中美教育 — 1 篇
    - CS专业 — 1 篇
    - 名校光环 — 0 篇
    - 高校排行榜 — 1 篇
    - 考研热潮 — 3 篇
    - 有多“内卷” — 6 篇
  - 教学改革 — 1 篇
- 学术制度与科研政策 — 214 篇
  - 评价与考核 — 44 篇
    - 学术型岗位设置与评价体制 — 31 篇
    - 应用型岗位设置与评价体制 — 1 篇
    - 科技成果评价 — 3 篇
    - 谨慎破除“唯论文”现象 — 7 篇
    - 把论文写在祖国大地上 — 2 篇
  - 科技政策与法规 — 27 篇
    - 科技制度对比 — 1 篇
    - 国家科技部政策 — 16 篇
    - 国外科技部政策 — 1 篇
    - 教师法 — 2 篇
    - 教师待遇 — 7 篇
  - 基金与项目 — 134 篇
    - 国家自然科学基金 — 124 篇
    - 国家重点研发计划 — 2 篇
    - 重大研究计划 — 1 篇
    - 课题申报 — 1 篇
    - 科研经费管理 — 6 篇
  - 人才与机构 — 9 篇
- 地方政策与活动 — 19 篇
  - 重庆科技发展 — 16 篇
  - 农业政策 — 2 篇
  - 大型活动 — 1 篇

### 异常与兼容清单

| 类型 | 数量 | 说明 |
| --- | ---: | --- |
| 分类标题重复 | 1 | 「博士婚姻研究」，已合并 |
| 未映射 / README 中缺失的分类 | 0 / 0 | 96 个原分类全部对上 |
| 条目解析失败 | 0 | — |
| 缺失日期 | 31 | 保留文章，日期为空，前端显示为空或不展示 |
| URL 归一化 | 15 条相对路径转绝对 | 另有 12 条具体修正记录在 `parse-report.json` |
| 重复链接 | 8 组 | 默认保留，不自动去重；报告中记录 firstId / duplicateId |
| 开头游离链接 | 3 条 | 未纳入分类（微信文章、ReadPaper 等） |
| 空分类 | 1 | 名校光环，保留并在页面显示空状态 |

完整逐条内容（包括每组的标题 / URL / 行号、每个原分类计数、节点计数）见 `src/data/parse-report.json`。

## 验证情况

- `npm run generate:data`：解析 97 个二级标题、96 个映射原分类、914 篇文章，自检通过，可重复执行。
- `npm run build`：Vite 6.4.6 构建成功，75 个模块，产物在 `dist/`。
- `npm run preview`：`http://127.0.0.1:4173` 返回 200；首页、栏目、搜索、登录、个人中心、管理后台等路由在集成测试中通过。
- 提交冒烟测试（jsdom，临时脚本，不随仓库保留，使用构建产物 + 临时 local mock 数据）：35 / 35 个场景通过，覆盖：头部三级面板初始不显示右侧框、hover/focus 有孙栏目显示、无孙栏目隐藏、移出关闭；分类页静态+投稿列表；视频/文章类型标签与封面缩略图（有/无）；「投稿收录」标记保留；分类路径面包屑完整路径与父级点击跳转；搜索/个人中心收藏与投稿（含旧记录无 resourceType/cover 兼容）；投稿页默认类型、视频无封面拦截、非图片文件拦截、文章无封面可提交并成功写入 `phd.submissions.v1`（pending，resourceType=article、cover=''、expectedNodeId 正确）；管理后台列表资源类型标签与封面缩略图。真实图片压缩（canvas）与视频带封面上传流程未在 jsdom 中覆盖，需在浏览器中人工验证。
- 历史验证（上一版）：`npm run generate:data` 解析 914 篇文章自检通过；更早一轮 27 个场景的冒烟测试通过。本次 4 项需求未改动 `scripts/parse-readme.mjs` 与 `src/data/*.json`，静态数据仍为 914 篇。
- 当前受限沙箱中真实浏览器（Chrome / Edge）无法启动，未能做人工浏览器截图式验收；构建、preview HTTP 与 DOM 集成测试已通过。

## 已知限制

1. **纯前端 mock**：没有后端、数据库和真实鉴权；验证码、邮箱/手机号验证、权限控制都只是演示规则。localStorage 数据仅在当前浏览器有效，无法跨设备同步。
2. **真实搜索未接入**：搜索目前只对本地基础文章 + 已通过投稿的标题 / 分类路径 / 投稿者显示名做匹配，支持连续子串与词内最多跨 2 字符的顺序模糊匹配；不支持拼音、语义检索或真实相关度打分；搜索页仍标注「演示检索，后端接入后替换」。
3. **通知未生效**：订阅只落到 localStorage；「后台接入后生效」的提示是有意保留的。邮箱 / 手机号不会发送任何通知。
4. **投稿合并为叠加层**：管理员审核通过的文章不写入静态 `articles.json`，而是运行时从投稿记录派生；适合演示，不适合真实多用户并发。删除投稿记录会同时移除叠加文章。
5. **管理员权限仅在 mock 层**：`submissions.listAll/review/reviewBatch` 已通过 `requireAdmin` 校验当前用户角色，但仍是前端 mock 层校验；真实后端必须做服务端鉴权。
6. **数据脏点**：31 条文章缺日期；8 组重复 URL 未自动去重；开头 3 条游离链接不收录；完整清单在 `parse-report.json`。如需清洗策略（去重、补日期、显示顺序），需要在产品层拍板。
7. **部署 SPA fallback**：History 路由刷新深链需要服务器配合，否则会出现 404。
8. **构建环境兼容**：为避开当前受限 Windows 沙箱的子进程 EPERM，`vite.config.js` 关闭了 esbuild 与压缩，`scripts` 使用 `--configLoader native`；本地 `node_modules/vite` 还打了仅在本机生效的 net use 跳过补丁（未入库，重新安装依赖会丢失）。这会使当前产物未压缩、略大；普通开发机可按需移除 `esbuild:false` / `minify:false` 与 native loader 后重新构建。
9. **未做完整键盘可达性与屏幕阅读器审计**：主要菜单、Modal、分页已支持键盘操作与焦点样式，但无障碍细节仍需后续打磨。
10. **无端到端截图产物**：受沙箱浏览器启动限制，本次验证以构建、preview 与 jsdom 集成测试为主；临时验证脚本和日志未纳入仓库。
11. **封面的 localStorage 体积限制**：封面以 data URL 保存在 `phd.submissions.v1`；前端已用 canvas 缩放到最大宽/高 640px、JPEG 0.8 并限制单张 ≤2,000,000 字符，但多条带封面的投稿仍可能逼近浏览器 localStorage 配额（通常约 5MB）；真实后端应改为文件上传并保存 URL。静态文章与旧投稿无封面，按无封面展示；旧记录缺省 `resourceType` 按「文章」处理。
12. **资源类型仅「文章 / 视频」**：数据模型 `resourceType` 目前只区分 `article` / `video`，如需「图片」等更多类型需扩展选项、校验与展示标签。
