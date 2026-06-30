# MiniCMS 开发文档

> 本文档用于追踪开发进度，记录已完成和待完成的任务。随着开发推进持续更新。
> agent在每一次开发后需更新该文档

---

## 一、项目当前进度

**整体状态**：🟢 基本完成，进入收尾阶段

| 任务 | 状态 | 备注 |
|------|------|------|
| 项目脚手架搭建 | ✅ 已完成 | Vite + React + TS + Tailwind + Router + 依赖 |
| 类型定义 | ✅ 已完成 | `src/types/index.ts` |
| 种子数据 | ✅ 已完成 | `src/data/seed.ts`（4分类+8文章，覆盖全部分类） |
| Zustand Store | ✅ 已完成 | articleStore + categoryStore + toastStore |
| Layout + Sidebar | ✅ 已完成 | 含可折叠侧边栏 + NavLink 高亮 |
| Dashboard 页面 | ✅ 已完成 | 统计卡片 + 最近文章 + 分类分布条形图 |
| 文章列表页 | ✅ 已完成 | 表格 + 搜索 + 筛选 + 分页 + 批量删除 |
| 文章表单页 | ✅ 已完成 | TipTap 富文本编辑器 + 表单校验 + 新建/编辑双模式 |
| 文章预览页 | ✅ 已完成 | 只读渲染：封面图 + 标题 + 元数据 + 摘要 + 正文 |
| 分类管理页 | ✅ 已完成 | 表格 + 新建/编辑 Modal + 删除（含关联文章提示） |
| 通用组件 | ✅ 已完成 | Toast、ConfirmDialog、EmptyState、Modal、StatCard |
| 整体打磨 | ⬜ 待开始 | |

---

## 二、开发步骤

### 第一阶段：基础设施

- [x] 1.1 初始化 Vite + React + TypeScript 项目
- [x] 1.2 安装并配置 Tailwind CSS
- [x] 1.3 安装 React Router、Zustand、TipTap、Lucide React
- [x] 1.4 定义 `src/types/index.ts` 全部类型
- [x] 1.5 创建 `src/data/seed.ts` 种子数据

### 第二阶段：状态与布局

- [x] 2.1 实现 `articleStore`（含 persist + CRUD + 筛选）
- [x] 2.2 实现 `categoryStore`（含 persist + CRUD）
- [x] 2.3 搭建 `Layout` + `Sidebar` 组件
- [x] 2.4 搭建 `App.tsx` 路由骨架（占位页面）
- [x] 2.5 实现 Toast 通用组件

### 第三阶段：文章管理（核心闭环）

- [x] 3.1 文章列表页：表格 + 搜索 + 筛选 + 分页
- [x] 3.2 文章表单页：新建/编辑（含 TipTap 富文本）
- [x] 3.3 文章预览页：只读渲染
- [x] 3.4 删除功能：ConfirmDialog + 批量删除
- [x] 3.5 EmptyState、LoadingSkeleton 通用组件（EmptyState 已完成，LoadingSkeleton 待开始）

### 第四阶段：其余页面

- [x] 4.1 Dashboard 页面：StatCard + 最近文章 + 分类分布
- [x] 4.2 分类管理页：表格 + Modal 表单 + 删除

### 第五阶段：收尾

- [ ] 5.1 响应式适配（移动端侧边栏折叠）
- [ ] 5.2 交互细节打磨（hover、过渡动画、焦点态）
- [ ] 5.3 种子数据润色（正文内容充实）
- [x] 5.4 删除 src/index.ts 旧文件
- [ ] 5.5 整体测试走查，修复 Bug

---

## 三、开发日志

| 日期 | 完成内容 | 备注 |
|------|----------|------|
| 2026-06-30 | 第一阶段基础设施全部完成：Vite + React + TS 脚手架搭建、Tailwind CSS 配置、全部依赖安装、类型定义（`src/types/index.ts`）、种子数据（`src/data/seed.ts`）；部分第二阶段：Layout + Sidebar 组件（含可折叠 + NavLink 高亮）、App.tsx 路由骨架（6条路由 + 占位页面） | tsc 零错误，vite build 构建成功 |
| 2026-06-30 | 创建三个 Zustand Store（articleStore/categoryStore/toastStore 含 persist）；实现 Toast 通知组件（3秒自动消失）；实现 ConfirmDialog 删除确认组件；实现 EmptyState 空状态组件；实现 ArticleTable 文章表格组件（复选框/状态标签/操作按钮）；完成 ArticleList 文章列表页（搜索+状态筛选+分类筛选+分页+批量删除+单个删除）；App.tsx 集成 Toast 容器 | tsc 零错误，vite build 构建成功 |
| 2026-06-30 | 创建 Modal 通用组件（ESC 关闭、背景遮罩、body 滚动锁定）；完成 CategoryList 分类管理页（表格展示：名称/描述/关联文章数/创建时间/操作；新建/编辑 Modal 表单含名称必填校验；删除 ConfirmDialog 含关联文章数警告；空状态 EmptyState；Toast 操作反馈） | tsc 零错误，vite build 构建成功 |
| 2026-06-30 | 完成 ArticleForm 文章表单页：TipTap 富文本编辑器集成（工具栏：加粗/斜体/H2/H3/引用/无序列表/有序列表/链接）；左右双栏布局（主内容区 + 侧边元数据）；新建/编辑双模式（通过 /articles/new 和 /articles/:id 路由区分）；表单校验（标题/分类/正文必填）；封面图 URL 预览；保存后跳转回文章列表 | tsc 零错误，vite build 构建成功 |
| 2026-06-30 | 完成 ArticlePreview 文章预览页：封面大图展示、标题渲染、分类/状态标签/创建时间等元数据展示、摘要引文区、正文富文本渲染（prose 排版 + dangerouslySetInnerHTML）、文章不存在时自动跳转列表页、编辑文章快捷入口 | tsc 零错误，vite build 构建成功 |
| 2026-06-30 | 完成 Dashboard 仪表盘页面：StatCard 通用组件（文章总数/已发布/草稿/分类数 4 卡片）、最近发布文章列表（前 5 条，按时间倒序，含分类/状态/日期）、分类分布条形图（纯 CSS 实现，按文章数排序），整体采用网格响应式布局 | tsc 零错误，vite build 构建成功 |

---

## 四、遗留问题

无

---
