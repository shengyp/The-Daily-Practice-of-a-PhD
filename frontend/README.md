# PhD · 博士修行 资源站 — 前端 MVP

把盛老师（shengyp）在 GitHub 上维护的 [`doing_the_PhD`](https://github.com/shengyp/doing_the_PhD) 文章清单，做成一个可浏览、检索、收藏、投稿、订阅的中文 Web 资源站。

前端使用 Vue 3 + Vite + Vue Router；默认通过 `src/api/http.js` 调用同源 `/api` 的 Spring Boot 后端（`backend/`，Spring Boot 3.3.5 + MySQL 8.3）。设置 `VITE_USE_MOCK=true` 可切换回静态 JSON + localStorage 的纯前端演示模式。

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

## 后端联调（默认）

后端位于 `../backend`（Spring Boot 3.3.5 + MySQL 8.3）。默认情况下前端通过 `http.js` 请求同源 `/api`，Vite 将 `/api` 代理到 `http://127.0.0.1:8081`（可用环境变量 `PHD_API_TARGET` 覆盖）：

```bash
# 先启动 MySQL 8.3，再启动后端
cd ../backend
mvn -DskipTests package
java -jar target/phd-backend-0.0.1-SNAPSHOT.jar
# 另开终端启动前端
cd ../frontend
npm run dev          # http://127.0.0.1:5173
```

- 切回纯前端演示：`VITE_USE_MOCK=true npm run dev`（或构建前设置同名环境变量）。
- 数据库连接通过 `DB_USERNAME` / `DB_PASSWORD` 覆盖；详细接口契约见 [`../docs/API.md`](../docs/API.md)。
- 当前验证码为开发占位规则（任意 6 位数字），真实邮件/短信发送尚未接入。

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
   ├─ api/                      # 页面唯一取数入口（按 VITE_USE_MOCK 选择 HTTP / mock）
   │  ├─ index.js               # 聚合并导出页面使用的 API
   │  ├─ http.js                # Spring Boot HTTP 适配器（默认）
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
   │  ├─ SiteTextOverlay.vue    # 管理员文字编辑工具栏 + 单处文字编辑面板
   │  └─ ToastContainer.vue
   ├─ composables/
   │  ├─ useAuth.js             # currentUser、isAdmin、initAuth、logout
   │  ├─ useAuthModal.js        # 全局登录浮层 openAuthModal/ensureAuth
   │  ├─ useFavorites.js        # 收藏状态缓存与 toggle
   │  ├─ useToast.js
   │  ├─ useBodyLock.js
   │  └─ siteTexts.js           # 站点文字覆盖运行时：扫描/应用/编辑/保存/日志跳转
   ├─ router/index.js
   ├─ styles/
   │  ├─ tokens.css             # 设计 tokens（颜色/圆角/宽度/字体栈）
   │  ├─ base.css
   │  └─ site-edit.css          # 编辑/高亮/工具栏/面板（含移动端）
   ├─ views/
   │  ├─ HomeView.vue
   │  ├─ CategoryView.vue
   │  ├─ SearchView.vue
   │  ├─ LoginView.vue
   │  ├─ SubmitView.vue
   │  ├─ MeView.vue
   │  ├─ UserProfileView.vue    # 投稿者公开主页
   │  ├─ SettingsView.vue       # 账号设置 + 管理员「进入文字编辑模式」入口
   │  ├─ AdminSubmissionsView.vue
   │  ├─ AdminCategoriesView.vue # 管理员栏目树：增删改三级栏目、移动（≤3级）
   │  ├─ AdminEditLogsView.vue  # 管理员文字/资源操作日志（文字跳转高亮，资源删除可还原）
   │  ├─ ForbiddenView.vue
   │  └─ NotFoundView.vue
   └─ data/                     # generate:data 生成，运行时直接读取
      ├─ taxonomy.json
      ├─ articles.json
      ├─ topics.js
      └─ parse-report.json
```

## 路由

| 路径 | 页面 | 访问控制 | 说明 |
| --- | --- | --- | --- |
| `/` | 首页 | 公开 | Hero、大搜索框、4 个专题卡片、最新收录 |
| `/category/:slug` | 栏目页 | 公开 | 任意层级节点；父级展示其全部后代的文章 |
| `/topic/:slug` | 专题页 | 公开 | 展示专题归属资源（不聚合栏目）；空专题显示「内容整理中」；旧专题 slug 404 |
| `/search` | 搜索页 | 公开 | 本地 mock 过滤、筛选项、排序占位、最近搜索 |
| `/login` | 登录/注册 | 公开 | 独立登录页；与全局 AuthModal 共用表单逻辑 |
| `/user/:id` | 投稿者主页 | 公开 | 展示投稿者昵称与其公开（非匿名）的已通过投稿 |
| `/submit` | 投稿 | 需登录 | 未登录时重定向 `/login?redirect=/submit` |
| `/me` | 个人主页 | 需登录 | 资料 / 我的收藏 / 我的投稿 / 我的订阅 |
| `/settings` | 设置 | 需登录 | 账号资料；管理员额外显示「进入文字编辑模式」按钮与确认框 |
| `/admin/submissions` | 投稿审核 | 需登录且管理员 | 非管理员跳 `/403`；独立管理员布局 |
| `/admin/categories` | 栏目管理 | 需登录且管理员 | 非管理员跳 `/403`；独立管理员布局；三级栏目树增删改与移动 |
| `/admin/edit-logs` | 编辑日志 | 需登录且管理员 | 非管理员跳 `/403`；独立管理员布局；文字日志跳转高亮，资源删除日志可还原 |
| `/403` | 无权限 | 公开 | 展示 403 提示与返回入口 |
| `/:pathMatch(.*)*` | 404 | 公开 | 不存在的路由 |

- 未登录可以浏览所有公开页面。
- 触发收藏、订阅、投稿等会员动作时，如果未登录会弹出全局登录浮层；登录成功后自动继续原操作（例如完成收藏、继续保存订阅）。
- 路由为 HTML5 History 模式。部署到静态服务器 / 网关时需要 SPA fallback（`try_files $uri $uri/ /index.html` 或等价配置），否则直接刷新深链会 404。

## 功能清单

### 全局布局

- sticky Header：站点名「PhD · 博士修行」、8 个大类导航（纯名称，无编号）、搜索入口、登录/注册按钮或用户菜单。
- 用户菜单：头像 + 昵称下拉，含个人主页、我的收藏、我的投稿、我的订阅、设置；管理员额外显示后台管理、栏目管理；支持退出登录。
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
- 「专题」区：固定 4 个专题卡片按顺序展示——我的学业引路人（🧭，`academic-guide`）、赛场同行（🏁，`arena-companion`）、情感专区（💌，`emotion-zone`）、宠物奇缘（🐾，`pet-stories`）；点击进入 `/topic/:slug`。4 个专题初始内容全部为空，均显示「内容整理中」和投稿入口。专题与栏目独立，不聚合任何栏目文章；原 8 大分类树、顶部导航、栏目页与搜索保持不变。
- 「最新收录」文章列表，带收藏星标。
- 整体采用 CodeWisdom 式清爽布局（白底、细边框、圆角卡片、大留白）。

### 专题页 `/topic/:slug`

- 面包屑 + 专题图标/名称/简介/文章数；空专题显示「内容整理中」。
- 文章列表复用 `ArticleRow`，按日期倒序分页（20 条/页）；只展示 `scope=topic` 且 `topicSlug` 匹配本专题的资源，资源显示专题标签而非栏目路径。旧的 `top-conferences` / `recruitment` / `scholar-stories` / `research-gossip` slug 访问显示 404。
- 专题页不提供订阅按钮，也没有子专题；页面提供「投稿到本专题」入口（`/submit?scope=topic&topicSlug=<slug>`）。

### 栏目页 `/category/:slug`

- 面包屑：首页 / 大类 / 小类 / 第三级。
- 标题 + 文章数 +「🔔 订阅本栏目」按钮；管理员额外在按钮旁看到「批量管理」按钮。
- 有子级时显示子栏目 chips（带文章数）。
- 管理员批量管理：点击后每篇资源出现复选框，工具栏显示已选数量、全选本页、删除所选；删除前弹出确认框，删除后资源从公开列表/搜索/统计中隐藏，并记录可还原路径（7 天内可在编辑日志中还原）。
- 资源行：序号、类型标签（「文章」/「视频」）、封面缩略图（有封面时显示，16:9 小图、无封面不占位）、标题（新窗口打开外链）、日期、可点击分类路径面包屑（按文章 `nodeId` 的完整根→当前节点路径，每一级跳转 `/category/:slug`）、「投稿收录」标记（若有）、附件链接（Report / PPT / Video / 下载）、收藏星标 ☆/★。不再显示 `originalCategory` 标签、单独的 `nodeName` 标签或重复路径文本。
- 分页 20 条/页；空分类（如「名校光环」）显示「暂无内容」友好提示。
- 父级栏目展示其所有后代叶子节点的文章，包含审核通过并入的投稿；标题计数同样是动态总数。

### 搜索页 `/search`

- 搜索框、筛选项：大类、年份、来源域名；排序占位（默认相关度演示不可用，可切换最新）。
- 结果关键词高亮；结果行显示类型标签、封面缩略图、归属标签与星标：栏目资源显示可点击分类路径面包屑（每级跳转栏目页），专题资源显示「专题」徽章与专题名称链接（`/topic/:slug`），不显示栏目路径。
- 加载骨架、空结果、分页、最近搜索（localStorage，最多 8 条）。
- 检索由 Spring Boot 后端执行（匹配标题 / 栏目路径或专题名称 / 投稿者显示名；支持词内最多跨 2 个字符的模糊匹配，如 `你的` 命中 `你是我的…`）；专题资源按专题名称命中，`rootId` 筛选只匹配栏目资源。mock 模式下由本地数据模拟。
- 支持将搜索条件同步到 URL query（`q`、`rootId`、`year`、`source`、`page`、`sort`）。

### 登录 / 注册

- 可复用的全局登录浮层（`AuthModal`）和独立 `/login` 页面。
- Tab：登录 / 注册；方式切换：邮箱 / 手机号。
- 验证码：60s 倒计时；mock 规则为任意 6 位数字通过。
- 自动登录：登录 Tab 验证码下方提供「自动登录」复选框；勾选后登录会话与 Cookie 有效期 7 天（自本次登录起，关闭浏览器后仍有效）；不勾选时为浏览器会话 Cookie（关闭浏览器失效），后端会话保留 1 天。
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
  - 投放位置：栏目 / 专题二选一（`scope=category` 或 `scope=topic`）；从专题页进入时自动预填对应专题（`?scope=topic&topicSlug=<slug>`）；
  - 选择栏目时：三级级联（大类 → 小类 → 第三级；无第三级的小类选中即止）；
  - 选择专题时：专题下拉（我的学业引路人 / 赛场同行 / 情感专区 / 宠物奇缘），不选栏目；提交时只传 `scope` 与对应目标（`nodeId` 或 `topicSlug`）；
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
- 个人中心「我的收藏」：标题外链、类型标签、封面缩略图（若有）、归属标签（栏目资源显示可点击分类路径，专题资源显示「专题 / 名称」并跳转 `/topic/:slug`）、收藏时间、取消收藏、空状态。
- 收藏按用户隔离并持久化到 localStorage。

### 个人主页 `/me`

- Tab：资料 / 我的收藏 / 我的投稿 / 我的订阅。
- 资料：昵称、联系方式（邮箱 / 手机）、更新资料、退出登录。
- 我的收藏、我的投稿、我的订阅复用对应功能组件。

### 管理后台 `/admin/submissions`

- 仅管理员可访问；独立管理员布局（侧栏或顶栏 + 返回站点）。
- 列表字段：投稿人、标题、链接、期望目标、提交时间、状态；期望/最终目标按投稿维度显示「期望分类 / 最终分类」或「期望专题 / 最终专题」，卡片/审核弹窗中显示资源类型标签（「文章」/「视频」）与封面缩略图，便于管理员审核确认。
- 按状态筛选；支持单条审核：通过（栏目投稿可选最终栏目叶子，默认期望栏目；专题投稿只可选最终专题，默认期望专题，不允许跨栏目/专题维度移动）/ 驳回（必填原因）；支持批量通过 / 驳回（批量通过按每条投稿自身维度应用同维度目标或回退期望目标）。
- **通过后把文章并入对应列表**：栏目投稿合并到对应栏目文章列表并标注「投稿收录」、计入栏目计数；专题投稿合并到对应专题页并标注「投稿收录」、计入专题计数，不进入栏目树/栏目页/栏目计数；approved 资源的查看链接按维度为 `/category/<slug>` 或 `/topic/<slug>`。
- 名称文案：运营也通过专题页与该后台进行投稿审核，期望/最终目标展示来源于 `expectedLabel`/`finalLabel`（专题为 `专题 / 名称`）。
- 非管理员 / 未登录访问给出 403 页或跳转登录 / 403 的提示。

### 栏目管理 `/admin/categories`

- 仅管理员可访问；独立管理员布局，顶栏含投稿审核 / 栏目管理 / 编辑日志 / 设置 / 返回站点。
- 页面以树状分支展示本项目全部栏目（最多三级），可新增一级或某节点下级栏目、修改名称/路径标识（slug）/图标/简介、移动到其他上级或一级、删除空栏目。
- 新增/修改校验：名称 1–60 字；slug 仅字母/数字/连字符/下划线且≤64，留空自动生成；图标≤16 字；简介≤500 字；站点最多三级，不能移动到自身或子栏目下；重复 slug 拒绝。
- 删除前后端校验：有子栏目、仍有资源（含待还原资源）或关联待审/已通过投稿时禁止删除；删除成功后订阅中失效的栏目自动移除。所有改动立即反映到首页导航、栏目页与文章统计。

### 资源批量删除与还原（管理员）

- 入口：栏目页「订阅本栏目」旁的「批量管理」按钮（仅管理员可见）。
- 支持跨页勾选；提交删除时弹出确认框并逐个处理，部分失败会在提示中说明。
- 删除后资源在所有公开页面隐藏（栏目列表、搜索、最新、专题、统计、投稿者主页、收藏）；编辑日志中保留资源标题、原位置（栏目路径或「专题 / 专题名」）、删除时间与还原路径，7 天内可在 `/admin/edit-logs` 点击「还原资源」恢复；超过 7 天由后端定时任务（每小时）或手动清理端点彻底删除，日志状态变为「已彻底删除」，不可再还原。
- 已通过投稿资源（`submitted-<id>`）与非投稿文章走同一套软删除/还原逻辑；彻底删除投稿资源时对应投稿记录一并清除。专题资源的删除日志 `route=/topic/<topicSlug>`、`location=专题 / <专题名> · <标题>`，`restorePath` 仍为 `/api/admin/articles/{articleId}/restore`。
- 注：批量管理入口目前在各栏目页；专题页不提供订阅/批量管理按钮，管理员可通过编辑日志还原专题资源。

### 站点文字编辑（管理员）

- 入口：`/settings` 页面（或用户菜单 → 设置）中的「进入文字编辑模式」按钮；点击后弹出确认框，确认后进入编辑模式，并自动写入一条「进入编辑模式」日志。仅管理员显示入口，后端接口同样强制管理员鉴权。
- 编辑对象：全站任意固定文案（标题、按钮、提示语、导航文字、空状态文案等）以及搜索框等输入框的 placeholder；不修改代码结构与布局，刷新后仍生效。
- 修改流程：编辑模式下，普通文字单击即可打开；按钮 / 链接等交互控件**单击正常交互（跳转页面、触发操作）**，**双击**其文字才打开编辑面板；输入框 placeholder 同样单击正常聚焦、双击编辑。面板显示位置与原文、输入新文字 → 保存后立即覆盖并记录日志；面板中可「恢复原文」，也可以清空文字来隐藏该处文字（保留零宽占位，可再次点击恢复）。
- 删除/恢复：清空保存会记录「删除文字」日志，页面文字视觉消失；再次点击该位置或从日志跳转可恢复。
- 日志：每次修改/删除/恢复以及每次进入编辑模式都会记录操作人、时间、页面路径、位置描述、原文与新文；`/admin/edit-logs` 分页展示，点击带文字位置的日志会跳转到对应页面并高亮该文字。
- 稳定性设计：按「页面路径 + DOM 元素路径 + 文本序号」生成稳定 key，并在应用覆盖前校验当前节点原文匹配；页面结构变化时旧覆盖不生效而不会误改文字；监听 DOM 变化以适配 SPA 路由切换与新内容。编辑工具栏/面板本身与 Toast 瞬时提示不纳入扫描，其余页面固定文案（包括按钮、导航、标题、提示语、设置页操作按钮）均可编辑。
- 限制：单处文字最长 2000 字符；文字会按原容器自动换行，可能使局部布局增高但不改变页面结构；编辑模式刷新页面后会退出（文字覆盖保留）；交互控件的单击操作延时约 280ms 执行，用于给双击编辑留出判定窗口；输入框只支持双击编辑 placeholder，编辑模式内正常输入查询内容不受影响（编辑完成后需退出编辑模式再搜索）。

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

页面不直接 import 大段文章数据；所有取数走 `src/api/`，页面统一处理加载中 / 错误 / 空状态。所有 API 返回 Promise（`async`）；默认由 `src/api/http.js` 请求 Spring Boot 后端，mock 模式仅作为无后端演示保留，组件层不需要改动。

### 对外 API

`src/api/index.js` 导出：

| 函数 | 参数 | 返回（概要） |
| --- | --- | --- |
| `getTaxonomy()` | — | 完整分类树 + 统计（`stats.articles` 为栏目维度资源总数：未删除的基础文章（初始 914 篇）+ 已通过栏目投稿，不含专题资源与软删除资源；节点/级别统计由数据库动态计算） |
| `getCategoryTree()` | — | 根节点数组（每个节点含动态 `articleCount`，仅统计栏目资源） |
| `getCategoryInfo(slug)` | slug | `{ node, path, isLeaf, leafIds }`，不存在时 `null` |
| `getArticles(params)` | `{ nodeId, page=1, pageSize=20, sort='default' }` | `{ items, page, pageSize, total, totalPages }`；`nodeId` 可以是父级或叶子；只返回栏目维度资源（`scope=category`） |
| `getLatestArticles(params)` | `{ limit=8 }` | 最新文章数组（按日期倒序）；同时包含栏目与专题资源 |
| `getTopics()` | — | `TopicSummary[]`：`{ id, slug, name, description, icon, articleCount, empty }`；固定 4 个专题（我的学业引路人 / 赛场同行 / 情感专区 / 宠物奇缘），初始均为空 |
| `getTopicInfo(slug)` | slug | 单个 `TopicSummary`，不存在返回 `null`；旧专题 slug 返回 404/null |
| `getTopicArticles(params)` | `{ slug, page=1, pageSize=20 }` | `{ items, page, pageSize, total, totalPages }`，按日期倒序；只返回 `scope=topic` 且 `topicSlug` 匹配本专题的未删除资源，不进入栏目计数 |
| `getUserProfile(userId)` | `userId` | `{ user: { id, nickname, role, createdAt }, resources: Article[] }` |
| `getSearchFacets()` | — | `{ years:[{value,count}], sources:[{value,count}], roots:[{id,name,count}] }` |
| `searchArticles(params)` | `{ q, rootId, year, source, page=1, pageSize=20, sort='relevance' }` | `{ items, page, pageSize, total, totalPages, query }`；`q` 仅匹配标题、栏目路径（专题资源按专题名称匹配）、投稿者显示名，支持词内最多跨 2 字的模糊匹配（如 `你的` 命中 `你是我的…`）；传入 `rootId` 时排除专题资源 |
| `getRecentSearches()` / `addRecentSearch(keyword)` / `clearRecentSearches()` | — | 最近搜索（同步，localStorage，最多 8 条） |
| `auth.sendCode({ account, type })` | type=`email` \| `phone` | `{ ok, expiresIn: 60 }` mock 不真正发送 |
| `auth.login({ account, type, code, autoLogin })` | 6 位验证码，`autoLogin=true` 持久登录 7 天 | UserPublic（直接返回用户对象）；未注册 / 验证码错误抛 `ApiError` |
| `auth.register({ nickname, account, type, code, agree })` | — | UserPublic（直接返回用户对象） |
| `auth.logout()` | — | 清当前会话 |
| `auth.me()` | — | 当前用户或 `null` |
| `profile.update({ nickname, email, phone })` | — | 更新后的用户 |
| `favorites.list()` | — | 收藏的文章视图数组（含 `addedAt`、`scope`、`topicSlug`、`topicName`、`categoryPath`、`categoryNodes`、`categoryLabel`、`resourceType`、`cover`、`isSubmission`、`submitterId/submitterName/submitterAnonymous/submitterClickable`）；专题收藏的栏目字段为空、`categoryLabel` 为 `专题 / 名称` |
| `favorites.ids()` | — | 当前用户收藏的文章 id 数组 |
| `favorites.toggle(articleId)` | — | `{ favorited, articleId }` |
| `submissions.create({ title, url, scope='category', nodeId, topicSlug, source, reason, resourceType, cover, anonymous })` | `scope=category` 时 `nodeId` 必须是叶子；`scope=topic` 时 `topicSlug` 必须是 4 个固定专题之一；二选一，另一维度忽略；`resourceType` 默认 `'article'`，可为 `'article' \| 'video'`；`cover` 为 data URL（`video` 必填；格式 `data:image/(png\|jpeg\|webp\|gif);base64,...`，长度上限 2,000,000 字符）；`anonymous` 默认 `false`，仅普通用户生效，管理员恒为非匿名；同链接在待审核/已通过状态跨栏目与专题全局拦截 | decorated 投稿（含 `scope`、`expectedNodeId`/`finalNodeId` 或 `expectedTopicSlug`/`finalTopicSlug`、`expectedLabel`/`finalLabel`、`resourceType`、`cover`、动态投稿者字段） |
| `submissions.listMine()` | — | 当前用户的投稿数组 |
| `submissions.listAll({ status })` | 可选 `pending` / `approved` / `rejected` / `withdrawn` | 全部投稿（管理员视图；mock 已做 `requireAdmin` 校验） |
| `submissions.review({ id, action, nodeId, topicSlug, reason })` | action=`approve` \| `reject` | 审核结果；通过只可传同维度的最终目标：栏目投稿传最终 `nodeId`（默认期望栏目），专题投稿传最终 `topicSlug`（默认期望专题），不允许跨维度修改（需管理员） |
| `submissions.reviewBatch({ ids, action, nodeId, topicSlug, reason })` | — | `{ reviewed, failed }`；每条投稿按自身 scope 独立应用同维度目标或回退期望目标（需管理员） |
| `submissions.withdraw(id)` | — | 撤回自己的待审核投稿 |
| `submissions.STATUS` | — | 状态中文文案映射 |
| `subscriptions.get()` | — | `{ authenticated, leafIds, channel, email, phone, contact, updatedAt }`；未登录返回空快照 |
| `subscriptions.save({ leafIds, channel })` | `channel='email'\|'phone'` | 保存后的订阅快照 |
| `siteTexts.list()` | — | `{ items: SiteText[], total }` 当前生效的文字覆盖（公开） |
| `siteTexts.save({ key, route, location, originalText, text })` | 管理员 | `{ item: { key, text, originalText, route, location, active }, log }` |
| `siteTexts.recordEnter({ route, location })` | 管理员 | 进入编辑模式日志对象 |
| `siteTexts.logs({ page, pageSize })` | 管理员 | `{ items: EditLog[], page, pageSize, total, totalPages }` |
| `adminCategories.list()` | 管理员 | 完整三级栏目树数组（节点含动态计数） |
| `adminCategories.create(payload)` | 管理员；`{ name, slug, icon, description, parentId }` | `{ node, tree }`；slug 为空自动生成；父级为空新增一级栏目 |
| `adminCategories.update(id, payload)` | 管理员；可只传修改字段（含 `parentId` 移动） | `{ node, tree }`；校验深度≤3、禁止移动到自身子树、slug 唯一 |
| `adminCategories.remove(id)` | 管理员 | `{ deletedId, tree }`；仅空栏目可删（无子栏目/资源/关联投稿） |
| `adminArticles.batchDelete(ids)` | 管理员；`ids` 最多 500 个 | `{ deletedIds, deletedCount, failed, failedCount }`；软删除并写日志 |
| `adminArticles.restore(articleId)` | 管理员 | `{ articleId, restored, restoreDeadline }`；7 天内可还原 |
| `adminArticles.purgeExpired()` | 管理员 | `{ purgedIds, purgedCount }`；立即清理超过 7 天的已删除资源 |
| `adminArticles.listDeleted()` | 管理员 | 待还原资源数组（含 `articleId/title/scope/topicSlug/topicName/nodeId/deletedAt/restoreDeadline/restorePath`） |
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
  scope: 'category' | 'topic',                 // 资源归属维度；旧记录缺省按 category
  topicSlug, topicName,                        // 专题资源所属专题；栏目资源为空字符串
  // 查询时补齐的展示字段：
  isSubmission, rootId, nodeName, categoryPath: [大类, 小类, 第三级],
  categoryNodes: [{ id, slug, name, level }], // 根→当前节点，用于可点击分类路径面包屑；专题资源为空数组
  resourceType: 'article' | 'video',           // 缺省按 'article' 处理
  cover: '' | 'data:image/...;base64,...',     // 无封面为空字符串
  source,
  // 审核通过的投稿额外带：
  submissionId, submitter, submitterId, submitterName,
  submitterAnonymous, submitterClickable, createdAt, reviewedAt
}
```

- `scope` / `topicSlug` / `topicName`：资源归属维度。`scope='topic'` 时 `nodeId`、`rootId`、`nodeName` 为空，`categoryPath=[]`、`categoryNodes=[]`，`originalCategory='专题投稿'`，`isSubmission=true`；资源只属于 `topicSlug` 指定的专题，不进入栏目树/栏目页/栏目计数。栏目资源 `scope='category'`、`topicSlug=''`、`topicName=''`。
- `extras`：解析 README 中的 `[[Report]]` / `[[PPT]]` / `[[Video]]` / `[[下载]]` 等附加链接；`label` 为展示文案，`type` 为归一化类型，`url` 为目标地址。
- `source`：URL 的域名，用于搜索来源筛选。
- `resourceType`：资源类型，静态文章与旧投稿记录缺省视为 `'article'`，仅审核通过的视频投稿（投稿记录 `resourceType === 'video'`）为 `'video'`；前端展示为「文章」/「视频」标签。
- `cover`：封面图片 data URL；由投稿记录透传，静态文章无封面。
- `submitter*`：投稿者动态显示字段；`submitterName` 优先取用户表当前昵称（匿名则固定「匿名」），改名后旧资源同步变化；`submitterClickable` 仅在非匿名且用户存在时为 true。
- `categoryNodes`：`enrich()` 通过 `getNodePath(nodeId)` 生成的节点数组（`{ id, slug, name, level }`）；`ArticleScope.vue` 统一按 `scope` 渲染：栏目资源用 `CategoryBreadcrumb.vue` 显示可点击分类路径（任意一级跳转 `/category/<slug>`），专题资源显示「专题」徽章与专题名称链接（`/topic/<slug>`），不显示栏目路径；`categoryPath` 名称数组保留兼容。
- 错误统一由 `ApiError` 抛出，带 `code`（`VALIDATION` / `UNAUTHORIZED` / `FORBIDDEN` / `NOT_FOUND` / `DUPLICATE_SUBMISSION` / `ACCOUNT_NOT_FOUND` / `ACCOUNT_EXISTS` / `INVALID_STATE` / `NO_CONTACT` 等）、HTTP 语义的 `status` 与中文 `message`；页面按 `error.message` 展示。

### 后端联调端点（Spring Boot，已接入）

以下端点为当前 `frontend/src/api/http.js` 实际调用的接口；完整字段、校验、状态码与实现要点见 [`docs/API.md`](../docs/API.md)。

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
| `siteTexts.list/save/recordEnter/logs` | `GET /api/content/texts`、`POST /api/admin/site-texts`、`POST /api/admin/edit-mode/enter`、`GET /api/admin/edit-logs` |
| `adminCategories.list/create/update/remove` | `GET /api/admin/categories`、`POST /api/admin/categories`、`PATCH /api/admin/categories/{id}`、`DELETE /api/admin/categories/{id}` |
| `adminArticles.batchDelete/restore/purgeExpired/listDeleted` | `POST /api/admin/articles/batch-delete`、`POST /api/admin/articles/{articleId}/restore`、`POST /api/admin/articles/purge-expired`、`GET /api/admin/articles/deleted` |

前端对后端的假设：

1. **分类树 id 稳定**：当前 `id === slug`，分类节点、文章 `nodeId`、投稿选择、订阅集合、URL 参数都依赖它；后端应直接使用相同 slug 或提供映射，不要改名。
2. **文章 `nodeId` 必须指向叶子节点**；父级文章数为后代叶子文章总数，统计包含已通过投稿且只统计 `scope=category` 的资源。
3. **认证边界**：页面把 `auth.me()` 作为唯一登录态来源。可以用 HttpOnly Cookie 或 Bearer Token 实现，只要 `auth.login/register/logout/me` 返回相同用户对象（含 `role: 'admin' | 'user'`），并在 fetch 封装中带上凭证；前端路由守卫与用户菜单无需改动。注意当前 mock 的 `login/register/me/profile.update` 直接返回用户对象，不是 `{ user }` 包装。
4. **搜索由服务端执行**：保留 `q/rootId/year/source/page/pageSize/sort` 参数和当前分页响应字段；`q` 仅匹配标题、栏目路径或专题名称、投稿者显示名，并支持当前词内最多跨 2 字符的模糊匹配；专题资源按专题名称匹配，`rootId` 筛选排除专题资源；前端继续做关键词高亮（若后端返回高亮 HTML，可替换 `HighlightText`）。
5. **投稿审核与文章合并**：当前 mock 在读取文章时按 `scope` 动态叠加 approved 投稿（`submitted-<id>`、`isSubmission: true`）：栏目投稿 `originalCategory: '投稿收录'`、分类取 `finalNodeId || expectedNodeId`；专题投稿 `scope: 'topic'`、`topicSlug: finalTopicSlug || expectedTopicSlug`、`nodeId=""`、`originalCategory: '专题投稿'`、栏目路径字段为空。并透传 `resourceType` / `cover`；前端 `enrich()` 为栏目文章补齐 `categoryNodes`、为专题资源清空栏目字段并补 `topicName`，缺省时回退 `resourceType: 'article'`、`scope: 'category'`。后端审核通过时应写入/索引对应归属，返回带 `scope`、`topicSlug`、`topicName`、`isSubmission`、`resourceType`、`cover` 标记的文章，保持 `getArticles/getLatestArticles/searchArticles` 的字段兼容；投稿创建接口需接收并持久化 `scope`、`nodeId`/`topicSlug`、`resourceType`、封面、`anonymous`（建议后续用独立上传接口 / 对象存储返回 URL，替代当前 data URL）。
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
- 投稿：标题必填 ≤160 字；链接必须是 `http://` 或 `https://`；`scope` 缺省 `category`，仅接受 `category` / `topic`；栏目投稿分类必须选到叶子，专题投稿 `topicSlug` 必须是 4 个固定专题之一；来源 ≤100 字；推荐理由 ≤200 字；`resourceType` 仅接受 `article` / `video`（缺省 `article`）；封面必须是 `data:image/(png|jpeg|webp|gif);base64,...` 格式且长度 ≤2,000,000 字符，视频投稿封面必填（缺省报「视频投稿必须上传封面图片」）；同链接在待审核 / 已通过状态下重复提交会被拦截（跨栏目与专题全局生效）；旧投稿缺省按 `scope=category` 兼容。
- 管理审核：通过只可选择同维度的最终目标：栏目投稿可改最终叶子分类（默认使用期望分类），专题投稿可改最终专题（默认使用期望专题），不允许跨维度移动；驳回必须填写原因（≤200 字）；批量审核逐条处理，返回成功和失败明细，每条按自身 scope 应用同维度目标或回退期望目标。
- 数据隔离：收藏、订阅、用户信息按用户 id 分开存储；投稿列表是所有用户共享的全局列表；管理员能看到所有人的投稿。
- 刷新后保持：登录态（session）、收藏、投稿、订阅、最近搜索都在 localStorage。

### localStorage 结构

| Key | 内容 | 作用域 |
| --- | --- | --- |
| `phd.users.v1` | `User[]`：`{ id, nickname, email, phone, role, createdAt }`，`role = 'admin' \| 'user'` | 全局 |
| `phd.session.v1` | 当前登录用户的 `userId`（JSON 字符串） | 当前浏览器 |
| `phd.favorites.v1:<userId>` | `[{ articleId, addedAt }]` | 按用户隔离 |
| `phd.submissions.v1` | 全局投稿数组：`{ id, userId, submitterName, anonymous, title, url, source, reason, scope, expectedNodeId, finalNodeId, expectedTopicSlug, finalTopicSlug, resourceType, cover, status, rejectReason, createdAt, updatedAt, reviewedAt, reviewerId }`；旧记录缺少 `scope` / `expectedTopicSlug` / `finalTopicSlug` / `resourceType` / `cover` / `anonymous` 时按栏目投稿、空专题目标、文章、无封面、非匿名兼容处理 | 全局（管理员可见） |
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
- 后端联调（2026-12-23）：Spring Boot 3.3.5 + MySQL 8.3 构建通过；`backend-smoke.mjs` 45 项接口测试全部通过；Chrome CDP 验证经 Vite 代理的登录、HttpOnly Cookie、个人中心、投稿页栏目树、管理后台、首页专题与搜索页渲染；公共页 `--dump-dom` 无网络错误。
- 站点文字编辑验证（2026-12-23）：`site-text-smoke.mjs` 12 项接口测试通过（权限、保存/恢复、公开覆盖、日志）；Chrome CDP 27 项验证通过（设置入口→确认→编辑模式、工具栏 SPA 跳转、标题修改与整页刷新持久化、placeholder 修改、删除与恢复、日志列表与点击跳转高亮）；仅 `favicon.ico` 404 为历史静态资源提示。
- 栏目管理与资源删除验证（2026-12-23）：后端 `admin-feature-smoke.mjs` 全部通过（栏目新增/编辑/移动/删除/层级与 slug 校验/公开可见性/统计计数、资源批量软删除/隐藏/日志还原路径/7 天期限/还原/重复还原拒绝）；`admin-purge-smoke.mjs` 全部通过（有资源栏目禁删、已通过投稿资源删除与隐藏、超过 7 天彻底清理、投稿行清除且日志保留还原路径与 purged 状态）；Chrome CDP 23 项 UI 验证通过（栏目管理树 93 节点、新增/编辑/删除、栏目页批量选择删除、编辑日志还原按钮与状态、后台导航、无运行时错误）。
- 专题重设计验证（2026-12-24）：后端构建通过；`topic-redesign-smoke.mjs` 31/31 接口测试通过（4 个新专题且旧 slug 404、栏目树/计数不含专题、专题资源不入栏目树、投稿只能在栏目或专题二选一、跨维度审核拒绝、同维度审核通过、专题资源进入最新收录/全局搜索/收藏/用户主页、搜索按专题名称命中且不显示栏目路径、`rootId` 排除专题、专题资源软删除/还原/7 天彻底清理与日志状态）；Chrome CDP `topic-redesign-browser.mjs` 22/22 通过（首页 4 个专题与空态、投稿页栏目/专题切换与专题投稿、个人中心专题标签、管理后台专题审核（仅专题下拉）、专题页资源与专题徽章、搜索命中和专题标签、首页最新收录专题资源、无运行时错误；仅历史 `favicon.ico` 404）。
- 历史验证：早期受限沙箱中曾无法启动真实浏览器，因此保留了构建 / preview / jsdom 冒烟测试记录；本轮已通过 Chrome 无头模式完成浏览器级验证。

## 已知限制

1. **验证码为开发占位**：默认已接入 Spring Boot 后端，但 `/api/auth/code` 尚未发送真实邮件/短信，任意 6 位数字验证码均可登录；真实发送、校验、限流需配置通道后补齐。纯前端 mock 仅在显式 `VITE_USE_MOCK=true` 时启用。
2. **搜索能力范围**：后端实现标题 / 栏目路径或专题名称 / 投稿者显示名的连续子串与词内最多跨 2 字符的顺序模糊匹配，不支持拼音、语义检索或真实相关度排序；排序切换仍为占位；专题资源在传入 `rootId` 时被排除。
3. **通知未生效**：订阅偏好已保存到后端数据库，但邮件 / 短信通知发送尚未启用；页面保留「通知发送尚未启用」提示。
4. **投稿合并为动态叠加**：审核通过的文章不复制到静态 `articles.json`，而是在读取文章时从投稿记录动态合并；适合当前本地小规模站点，删除投稿记录会同时移除叠加文章。
5. **管理员权限已服务端校验**：`submissions.listAll/review/reviewBatch` 由后端校验管理员角色并返回 403，前端路由守卫仅作界面提示。
6. **数据脏点**：31 条文章缺日期；8 组重复 URL 未自动去重；开头 3 条游离链接不收录；完整清单在 `parse-report.json`。如需清洗策略（去重、补日期、显示顺序），需要在产品层拍板。
7. **部署 SPA fallback**：History 路由刷新深链需要服务器配合，否则会出现 404。
8. **构建环境兼容**：为避开当前受限 Windows 沙箱的子进程 EPERM，`vite.config.js` 关闭了 esbuild 与压缩，`scripts` 使用 `--configLoader native`；本地 `node_modules/vite` 还打了仅在本机生效的 net use 跳过补丁（未入库，重新安装依赖会丢失）。这会使当前产物未压缩、略大；普通开发机可按需移除 `esbuild:false` / `minify:false` 与 native loader 后重新构建。
9. **未做完整键盘可达性与屏幕阅读器审计**：主要菜单、Modal、分页已支持键盘操作与焦点样式，但无障碍细节仍需后续打磨。
10. **无端到端截图产物**：受沙箱浏览器启动限制，本次验证以构建、preview 与 jsdom 集成测试为主；临时验证脚本和日志未纳入仓库。
11. **封面仍以 data URL 入库**：封面沿用前端 canvas 缩放（最大宽/高 640px、JPEG 0.8、≤2,000,000 字符）并以 data URL 存入后端数据库的文本列；后续建议改为文件上传并保存本地/对象存储 URL。mock 模式下仍存 localStorage，受浏览器配额限制。
12. **资源类型仅「文章 / 视频」**：数据模型 `resourceType` 目前只区分 `article` / `video`，如需「图片」等更多类型需扩展选项、校验与展示标签。
13. **文字编辑的边界**：运行时覆盖按 DOM 路径定位，组件重构或页面结构大改后旧覆盖键会失效（不会误改，但需重新编辑）；编辑模式不支持同时新增文字节点或修改图片；封面/图片 alt 等非文本属性不在编辑范围内；编辑模式刷新后退出，但已保存覆盖继续生效；未配置站点 favicon，浏览器控制台可能有一条 `favicon.ico` 404。
14. **栏目管理与资源删除**：栏目最多三级，删除只允许空栏目（无子栏目/资源/关联投稿）；修改 slug 会改变对外 `/category/{slug}` 链接，但文章 `nodeId` 保持原 id、路径展示使用新 slug；资源删除为软删除并保留 7 天，彻底删除由后端定时任务（每小时）或 `/api/admin/articles/purge-expired` 执行；已通过投稿资源被彻底删除后其投稿记录也一并消失；删除资源目前不更新用户收藏（读取时按文章不存在自动隐藏）；栏目管理仅管理员可见，后端所有 `/api/admin/**` 接口均做角色校验。
15. **专题独立归属**：站点固定 4 个专题（我的学业引路人 / 赛场同行 / 情感专区 / 宠物奇缘），初始全部为空，不支持新增/删除/重命名专题；旧 4 个专题已移除且旧 `/topic/<slug>` 返回 404。资源只能属于栏目叶子或专题之一，不支持同时归属两者或跨维度审核移动；专题没有子分类和订阅入口；专题资源不进入栏目树、栏目页、栏目计数与栏目批量管理页。需要迁移场景时可先删除为软删除再重新投稿，或由后续管理端扩展支持跨维度调整。
16. **专题投稿与统计**：专题投稿在管理员审核通过后才进入专题页/最新/搜索/收藏/用户主页，计数和搜索动态合并；专题日志通过 `/topic/<slug>` 定位，资源批量管理入口目前只在栏目页提供。
