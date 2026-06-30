# MiniCMS 架构设计文档

## 一、项目目录结构

```
MiniCMS/
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── package.json
├── REQUIREMENTS.md          # 需求文档（已有）
├── DESIGN.md                # 本文件
├── DEVELOPMENT.md           # 开发文档，每次开发后更新
└── src/
    ├── main.tsx             # 入口：挂载 App，注入全局样式
    ├── App.tsx              # 路由顶层组件
    ├── index.css            # Tailwind 指令 + 全局样式覆盖
    │
    ├── types/
    │   └── index.ts         # 所有类型定义
    │
    ├── data/
    │   └── seed.ts          # 种子数据初始化
    │
    ├── stores/
    │   ├── articleStore.ts  # 文章 Zustand store
    │   └── categoryStore.ts # 分类 Zustand store
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.tsx        # 主布局：侧边栏 + 内容区
    │   │   └── Sidebar.tsx       # 侧边导航栏
    │   ├── common/
    │   │   ├── Toast.tsx         # Toast 通知容器
    │   │   ├── Modal.tsx         # 通用弹窗
    │   │   ├── ConfirmDialog.tsx # 删除二次确认
    │   │   ├── EmptyState.tsx    # 空状态占位
    │   │   └── StatCard.tsx      # 统计卡片（Dashboard 用）
    │   └── article/
    │       └── ArticleTable.tsx  # 文章列表表格
    │
    └── pages/
        ├── Dashboard.tsx         # 仪表盘
        ├── ArticleList.tsx       # 文章列表页
        ├── ArticleForm.tsx       # 新建/编辑文章页
        ├── ArticlePreview.tsx    # 文章预览页
        └── CategoryList.tsx      # 分类管理页
```

---

## 二、类型定义

```typescript
// src/types/index.ts

/** 文章状态 */
export type ArticleStatus = 'draft' | 'published';

/** 分类 */
export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: string; // ISO 8601
}

/** 文章 */
export interface Article {
  id: string;
  title: string;
  content: string;        // 富文本 HTML
  summary: string;
  coverUrl: string;
  categoryId: string;
  status: ArticleStatus;
  createdAt: string;      // ISO 8601
  updatedAt: string;
}

/** 文章表单数据（新建/编辑用，不含 id 和时间戳） */
export interface ArticleFormData {
  title: string;
  content: string;
  summary: string;
  coverUrl: string;
  categoryId: string;
  status: ArticleStatus;
}

/** 文章列表筛选条件 */
export interface ArticleFilter {
  keyword: string;
  status: ArticleStatus | 'all';
  categoryId: string;
  page: number;
  pageSize: number;
}

/** Toast 消息 */
export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}
```

---

## 三、路由设计

| 路径 | 页面组件 | 说明 |
|------|----------|------|
| `/` | — | 重定向到 `/dashboard` |
| `/dashboard` | `Dashboard` | 仪表盘 |
| `/articles` | `ArticleList` | 文章列表 |
| `/articles/new` | `ArticleForm` | 新建文章 |
| `/articles/:id` | `ArticleForm` | 编辑文章 |
| `/articles/:id/preview` | `ArticlePreview` | 预览文章 |
| `/categories` | `CategoryList` | 分类管理 |

路由包裹在 `<Layout>` 内，使用 `<Outlet />` 渲染子路由。

```
App
└── Layout
    ├── Sidebar
    └── <Outlet>
        ├── Dashboard
        ├── ArticleList
        ├── ArticleForm
        ├── ArticlePreview
        └── CategoryList
```

---

## 四、组件树

```
<App>
  <ToastContainer />                          // 全局 Toast，跨页面
  <Router>
    <Routes>
      <Route element={<Layout />}>            // 主布局
        {/* Sidebar 在 Layout 内部渲染 */}
        <Route path="/dashboard"   element={<Dashboard />} />
        <Route path="/articles"    element={<ArticleList />} />
        <Route path="/articles/new" element={<ArticleForm />} />
        <Route path="/articles/:id" element={<ArticleForm />} />
        <Route path="/articles/:id/preview" element={<ArticlePreview />} />
        <Route path="/categories"  element={<CategoryList />} />
      </Route>
    </Routes>
  </Router>
</App>
```

### 各页面内部组件拆解

**Dashboard**
```
<Dashboard>
  <StatCard /> ×4              // 总数/已发布/草稿/分类数
  <div>
    <RecentArticles />          // 最近 5 篇文章列表
    <CategoryDistribution />    // 各分类文章数量条形图
  </div>
</Dashboard>
```

**ArticleList**
```
<ArticleList>
  <div>                         // 工具栏
    <SearchInput />
    <StatusFilter />
    <CategoryFilter />
    <Button "新建文章" />
  </div>
  <ArticleTable />              // 无文章时显示 <EmptyState />
  <Pagination />
  <ConfirmDialog />             // 删除确认弹窗（条件渲染）
</ArticleList>
```

**ArticleForm**
```
<ArticleForm>
  <form>
    <input "标题" />
    <select "分类" />
    <textarea "摘要" />
    <RichTextEditor "正文" />
    <input "封面图URL" />
    <select "状态" />
    <Button "保存" />
  </form>
</ArticleForm>
```

**ArticlePreview**
```
<ArticlePreview>
  <article>
    <h1 "标题" />
    <img "封面" />
    <div "分类 + 时间 + 状态" />
    <div dangerouslySetInnerHTML "正文" />
  </article>
</ArticlePreview>
```

**CategoryList**
```
<CategoryList>
  <Button "新建分类" />
  <table>                       // 无分类时显示 <EmptyState />
    <tr>分类名</tr>
    <tr>描述</tr>
    <tr>文章数</tr>
    <tr>操作</tr>
  </table>
  <Modal>                       // 新建/编辑分类弹窗
    <form>
      <input "名称" />
      <textarea "描述" />
      <Button "保存" />
    </form>
  </Modal>
  <ConfirmDialog />
</CategoryList>
```

---

## 五、状态管理设计

### 5.1 Zustand Store 结构

**articleStore**
```
State:
  articles: Article[]               // 全部文章
  filter: ArticleFilter             // 当前筛选条件
  filteredArticles: Article[]       // 根据 filter 计算后的结果（getter）

Actions:
  loadArticles()                    // 从 localStorage 加载（初始化调用）
  getArticleById(id): Article       // 查单篇
  createArticle(data): void         // 新建
  updateArticle(id, data): void     // 编辑
  deleteArticle(id): void           // 删除单篇
  deleteArticles(ids): void         // 批量删除
  setFilter(partial): void          // 更新筛选条件
  resetFilter(): void               // 重置筛选
```

**categoryStore**
```
State:
  categories: Category[]

Actions:
  loadCategories()                  // 从 localStorage 加载
  getCategoryById(id): Category
  createCategory(data): void        // 新建
  updateCategory(id, data): void    // 编辑
  deleteCategory(id): void          // 删除（需检查关联文章）
```

### 5.2 localStorage 持久化策略

每个 Store 内部使用 Zustand 的 `persist` 中间件，自动同步到 localStorage：

- Key: `minicms-articles` → Article[]
- Key: `minicms-categories` → Category[]

初始化时检查 localStorage 是否为空，为空则灌入 `seed.ts` 中的预设数据。

### 5.3 数据流

```
[localStorage]
     ↕  (Zustand persist 自动同步)
[Zustand Store]
     ↕  (useStore hook 订阅)
[React Component]
     ↓  (用户操作触发 action)
[Store Action] → 更新 state → localStorage 自动同步 → 组件重渲染
```

### 5.4 Toast 通知

独立于业务 Store，通过 Context 或简单的全局事件实现：

```
interface ToastContext {
  toasts: ToastMessage[];
  addToast(msg): void;
  removeToast(id): void;
}
```

每次操作成功后调用 `addToast({ type: 'success', text: '文章保存成功' })`，Toast 3 秒后自动消失。

---

## 六、种子数据设计

系统首次加载时如果 localStorage 为空，自动创建以下预设数据：

**分类（4 个）**
| 名称 | 描述 |
|------|------|
| 技术前沿 | 最新技术趋势与深度解析 |
| 产品设计 | 用户体验与产品思维 |
| 团队文化 | 工程师文化与工作方式 |
| 行业资讯 | 科技行业动态与快讯 |

**文章（6 篇）**
- 覆盖 4 个分类
- 状态混合：4 篇已发布 + 2 篇草稿
- 不同时间跨度（模拟真实数据）
- 正文内容为 200~500 字的中文段落

---

## 七、UI 布局规范

### 7.1 整体布局
```
┌──────────┬─────────────────────────────┐
│          │                             │
│ Sidebar  │      Content Area           │
│ 240px    │      (flex-1)               │
│          │                             │
│  Logo    │   ┌─────────────────────┐   │
│  Nav     │   │  Page Header        │   │
│  Items   │   │  (title + actions)  │   │
│          │   ├─────────────────────┤   │
│          │   │                     │   │
│          │   │  Page Content       │   │
│          │   │                     │   │
│          │   └─────────────────────┘   │
│          │                             │
└──────────┴─────────────────────────────┘
```

### 7.2 配色定义 (Tailwind Config)
```
primary:    indigo-600 (#4F46E5)   → 主按钮、链接、选中态
success:    emerald-500             → 已发布状态
warning:    amber-500               → 草稿状态
danger:     red-500                 → 删除按钮
background: gray-50                 → 页面底色
surface:    white                   → 卡片/表格底色
text:       gray-900               → 主文字
text-secondary: gray-500            → 次级文字
border:     gray-200                → 边框
```

### 7.3 响应式断点
- `md` (768px)：侧边栏折叠为图标模式
- `lg` (1024px)：全展开侧边栏

---

## 八、富文本编辑器选型

选择 **TipTap**（基于 ProseMirror，包体积 ~100KB gzip 后约 30KB）：

- 工具栏功能：加粗、斜体、标题（H2/H3）、引用、无序列表、有序列表、链接
- 输出格式：HTML 字符串，存入 `article.content`
- 预览时直接 `dangerouslySetInnerHTML` 渲染

备选：若引入 TipTap 遇到问题，降级为纯 `<textarea>` + Markdown 渲染（使用 `marked` 库，~20KB）。

---

## 九、开发阶段规划（3 天）

| 阶段 | 内容 | 预估工时 |
|------|------|----------|
| **Day 1** | 项目脚手架搭建（Vite + React + TS + Tailwind + Router）<br>类型定义 + 种子数据<br>Layout + Sidebar 组件<br>Zustand Store 搭建（article + category + persist） | 4~6h |
| **Day 2** | Dashboard 页面（统计卡片 + 最近文章）<br>文章列表页（表格 + 搜索 + 筛选 + 分页 + 删除）<br>文章表单页（新建/编辑 + 富文本集成） | 6~8h |
| **Day 3** | 文章预览页<br>分类管理页（CRUD Modal）<br>通用组件（Toast、ConfirmDialog、EmptyState）<br>整体细节打磨 + 响应式适配 + 种子数据润色 | 6~8h |

---
