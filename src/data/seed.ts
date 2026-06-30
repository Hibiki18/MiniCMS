import { Category, Article } from '../types';

export const seedCategories: Category[] = [
  {
    id: 'cat-1',
    name: '技术前沿',
    description: '最新技术趋势与深度解析',
    createdAt: '2026-01-15T08:00:00.000Z',
  },
  {
    id: 'cat-2',
    name: '产品设计',
    description: '用户体验与产品思维',
    createdAt: '2026-01-15T08:00:00.000Z',
  },
  {
    id: 'cat-3',
    name: '团队文化',
    description: '工程师文化与工作方式',
    createdAt: '2026-01-15T08:00:00.000Z',
  },
  {
    id: 'cat-4',
    name: '行业资讯',
    description: '科技行业动态与快讯',
    createdAt: '2026-01-15T08:00:00.000Z',
  },
];

export const seedArticles: Article[] = [
  {
    id: 'art-1',
    title: 'React 19 新特性全面解析',
    content: '<h2>React 19 带来了什么？</h2><p>React 19 引入了多项令人兴奋的新特性，包括 <strong>Server Components</strong> 的稳定支持、全新的 <code>use()</code> Hook，以及改进的 Suspense 边界处理。</p><blockquote><p>React 团队一直在推动前端开发体验的边界，19 版本是一个里程碑式的更新。</p></blockquote><ul><li>Server Components 正式稳定</li><li>新增 use() Hook 支持 Promise 和 Context</li><li>Suspense 渲染优化</li></ul><p>这些改进让 React 应用在性能和开发体验上都得到了显著提升。开发者可以更自然地处理异步数据流，代码结构也更加清晰。</p>',
    summary: 'React 19 版本带来了 Server Components 稳定支持、use() Hook 等全新特性，本文逐一解析其使用方式与最佳实践。',
    coverUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
    categoryId: 'cat-1',
    status: 'published',
    createdAt: '2026-05-10T10:00:00.000Z',
    updatedAt: '2026-05-12T14:30:00.000Z',
  },
  {
    id: 'art-2',
    title: 'TypeScript 类型体操入门指南',
    content: '<h2>为什么需要类型体操？</h2><p>TypeScript 的类型系统非常强大，通过合理使用<strong>条件类型</strong>、<strong>映射类型</strong>和<strong>模板字面量类型</strong>，你可以构建出高度灵活且类型安全的 API。</p><h3>基础概念</h3><ol><li><strong>条件类型</strong>：<code>T extends U ? X : Y</code></li><li><strong>映射类型</strong>：<code>{ [K in keyof T]: ... }</code></li><li><strong>infer 关键字</strong>：在条件类型中推导类型变量</li></ol><p>掌握这些基本工具后，你就能应对大多数日常开发中的类型挑战了。</p>',
    summary: '从条件类型到模板字面量类型，带你逐步掌握 TypeScript 高级类型系统的核心用法。',
    coverUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop',
    categoryId: 'cat-1',
    status: 'published',
    createdAt: '2026-04-20T09:00:00.000Z',
    updatedAt: '2026-04-22T16:00:00.000Z',
  },
  {
    id: 'art-3',
    title: '设计系统从零搭建实践',
    content: '<h2>为什么要构建设计系统？</h2><p>设计系统是产品规模化设计的基石。一个优秀的设计系统包含<strong>设计规范</strong>、<strong>组件库</strong>和<strong>使用文档</strong>三大部分。</p><blockquote><p>设计系统不是一次性工程，而是一个持续演进的产品。</p></blockquote><h3>搭建步骤</h3><ul><li>第一步：定义设计 Token（颜色、间距、字体）</li><li>第二步：构建基础组件（Button、Input、Card）</li><li>第三步：编写交互规范和使用文档</li><li>第四步：在真实业务中验证和迭代</li></ul><p>通过系统化的设计语言，团队协作效率可以提升 40% 以上。</p>',
    summary: '如何从零开始搭建一套可维护的设计系统？本文分享完整实践流程与避坑经验。',
    coverUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
    categoryId: 'cat-2',
    status: 'published',
    createdAt: '2026-05-01T11:00:00.000Z',
    updatedAt: '2026-05-03T09:00:00.000Z',
  },
  {
    id: 'art-4',
    title: '远程办公的团队协作新范式',
    content: '<h2>异步沟通的力量</h2><p>在分布式团队中，<strong>异步沟通</strong>是提升效率的核心手段。它让每个成员都能在自己的节奏中产出最佳工作。</p><p>实践方面，我们推荐以下方式：</p><ul><li>使用 Notion 或飞书文档进行决策记录</li><li>每日 Standup 改为异步文字汇报</li><li>重要讨论使用 RFC 流程</li></ul><p>这些改变让我们的跨时区协作变得前所未有的顺畅。</p>',
    summary: '如何让分布式团队保持高效协作？异步沟通、文档驱动与透明文化是关键所在。',
    coverUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop',
    categoryId: 'cat-3',
    status: 'published',
    createdAt: '2026-03-15T08:30:00.000Z',
    updatedAt: '2026-03-15T08:30:00.000Z',
  },
  {
    id: 'art-5',
    title: 'AI 赋能代码审查的现状与展望',
    content: '<h2>AI 正在改变代码审查</h2><p>GitHub Copilot 和各类 AI Code Review 工具的兴起，正在重塑我们的开发流程。这些工具能自动检测<strong>代码风格问题</strong>、<strong>潜在 Bug</strong>和<strong>安全漏洞</strong>。</p><p>然而，目前的 AI 审查依然是辅助性的：</p><ul><li>它能捕捉机械性错误，但难以理解业务逻辑</li><li>它擅长模式匹配，但不具备架构审美</li><li>它提高了审查效率，但无法替代人工判断</li></ul><p>未来，AI 与人工审查的协同将成为主流模式。</p>',
    summary: 'GitHub Copilot 等 AI 工具如何辅助代码审查？本文分析当前能力边界与未来发展走向。',
    coverUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
    categoryId: 'cat-1',
    status: 'draft',
    createdAt: '2026-05-20T14:00:00.000Z',
    updatedAt: '2026-05-20T14:00:00.000Z',
  },
  {
    id: 'art-6',
    title: '2026 前端技术趋势前瞻',
    content: '<h2>新的一年，前端走向何方？</h2><p>2026 年，前端领域呈现几个明显趋势：<strong>边缘渲染</strong>、<strong>AI 驱动开发</strong>和<strong>跨平台统一</strong>。</p><h3>关键趋势</h3><ol><li><strong>边缘计算普及</strong>：Vercel Edge、Cloudflare Workers 让逻辑更靠近用户</li><li><strong>AI 辅助编码成熟</strong>：从代码补全到完整功能生成</li><li><strong>Signals 响应式原语</strong>：SolidJS、Preact Signals 推动细粒度更新</li></ol><p>保持学习的节奏，关注技术本质而非框架之争。</p>',
    summary: '边缘渲染、AI 编程助手、响应式原语……盘点 2026 年值得关注的前端技术方向。',
    coverUrl: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=400&fit=crop',
    categoryId: 'cat-1',
    status: 'draft',
    createdAt: '2026-06-01T10:00:00.000Z',
    updatedAt: '2026-06-10T16:00:00.000Z',
  },
];

export function initializeSeedData(): void {
  if (!localStorage.getItem('minicms-categories')) {
    localStorage.setItem('minicms-categories', JSON.stringify(seedCategories));
  }
  if (!localStorage.getItem('minicms-articles')) {
    localStorage.setItem('minicms-articles', JSON.stringify(seedArticles));
  }
}
