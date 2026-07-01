# MiniCMS

一个现代化、轻量级的内容管理后台，基于 React + TypeScript + Tailwind CSS 构建。纯前端方案，使用 localStorage 模拟数据持久化。

## 技术栈

| 类别 | 选型 |
|------|------|
| 构建工具 | Vite |
| 框架 | React 18 + TypeScript |
| 路由 | React Router v6 |
| 样式 | Tailwind CSS |
| 状态管理 | Zustand（含 persist 中间件） |
| 富文本编辑器 | TipTap |
| 图标 | Lucide React |
| Mock 数据 | localStorage |

## 功能特性

- **仪表盘** — 统计卡片（文章总数、已发布、草稿、分类数）、最近文章、分类分布条形图
- **文章管理** — 完整增删改查，支持富文本编辑器、关键词搜索、状态/分类筛选、分页、批量删除
- **分类管理** — 完整增删改查，删除时自动检测关联文章并提示
- **文章预览** — 只读模式渲染文章，展示封面图、标题、元数据和正文
- **响应式布局** — 桌面端侧边栏可折叠，移动端抽屉模式
- **种子数据** — 首次访问自动填充 12 篇文章 + 4 个分类，开箱即用

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 类型检查
npm run typecheck

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── main.tsx              # 应用入口
├── App.tsx               # 路由配置
├── index.css             # Tailwind 指令 + 全局样式
├── types/
│   └── index.ts          # TypeScript 类型定义
├── data/
│   └── seed.ts           # 种子数据初始化
├── stores/
│   ├── articleStore.ts   # 文章 Zustand store
│   └── categoryStore.ts  # 分类 Zustand store
├── components/
│   ├── layout/           # Layout + Sidebar 布局组件
│   ├── common/           # Toast、Modal、ConfirmDialog、EmptyState、StatCard、LoadingSkeleton
│   └── article/          # ArticleTable 文章表格
└── pages/
    ├── Dashboard.tsx      # 仪表盘
    ├── ArticleList.tsx    # 文章列表
    ├── ArticleForm.tsx    # 新建/编辑文章
    ├── ArticlePreview.tsx # 文章预览
    └── CategoryList.tsx   # 分类管理
```

## 路由

| 路径 | 页面 |
|------|------|
| `/` | 重定向至 `/dashboard` |
| `/dashboard` | 仪表盘 |
| `/articles` | 文章列表 |
| `/articles/new` | 新建文章 |
| `/articles/:id` | 编辑文章 |
| `/articles/:id/preview` | 文章预览 |
| `/categories` | 分类管理 |
