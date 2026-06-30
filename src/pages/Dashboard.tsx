import { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FileText, CheckCircle2, Edit3, FolderOpen, ArrowUpRight } from 'lucide-react'
import { useArticleStore } from '../stores/articleStore'
import { useCategoryStore } from '../stores/categoryStore'
import StatCard from '../components/common/StatCard'
import LoadingSkeleton from '../components/common/LoadingSkeleton'

const statusLabels: Record<string, { label: string; className: string }> = {
  published: { label: '已发布', className: 'bg-emerald-100 text-emerald-700' },
  draft: { label: '草稿', className: 'bg-amber-100 text-amber-700' },
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

export default function Dashboard() {
  const articles = useArticleStore((s) => s.articles)
  const categories = useCategoryStore((s) => s.categories)

  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300)
    return () => clearTimeout(timer)
  }, [])

  const stats = useMemo(() => {
    const total = articles.length
    const published = articles.filter((a) => a.status === 'published').length
    const drafts = articles.filter((a) => a.status === 'draft').length
    return { total, published, drafts }
  }, [articles])

  const recentArticles = useMemo(() => {
    return [...articles]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
  }, [articles])

  const categoryDistribution = useMemo(() => {
    return categories
      .map((cat) => ({
        ...cat,
        count: articles.filter((a) => a.categoryId === cat.id).length,
      }))
      .sort((a, b) => b.count - a.count)
  }, [categories, articles])

  const maxCategoryCount = Math.max(...categoryDistribution.map((c) => c.count), 1)

  const getCategoryName = (categoryId: string) => {
    return categories.find((c) => c.id === categoryId)?.name ?? '未分类'
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">仪表盘</h1>

      {loading ? (
        <>
          <div className="mb-8">
            <LoadingSkeleton type="card" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <LoadingSkeleton type="text" rows={5} />
              </div>
            </div>
            <div>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <LoadingSkeleton type="text" rows={4} />
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="文章总数"
          value={stats.total}
          icon={FileText}
          accent="bg-indigo-500"
        />
        <StatCard
          title="已发布"
          value={stats.published}
          icon={CheckCircle2}
          accent="bg-emerald-500"
        />
        <StatCard
          title="草稿"
          value={stats.drafts}
          icon={Edit3}
          accent="bg-amber-500"
        />
        <StatCard
          title="分类数量"
          value={categories.length}
          icon={FolderOpen}
          accent="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900">最近发布</h2>
              <Link
                to="/articles"
                className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                查看全部
                <ArrowUpRight size={14} />
              </Link>
            </div>
            {recentArticles.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-gray-400">
                暂无文章，快去创建第一篇吧
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {recentArticles.map((article) => {
                  const status = statusLabels[article.status]
                  return (
                    <Link
                      key={article.id}
                      to={`/articles/${article.id}/preview`}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {article.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-400">
                            {getCategoryName(article.categoryId)}
                          </span>
                          <span className="text-xs text-gray-300">·</span>
                          <span className="text-xs text-gray-400">
                            {formatDate(article.createdAt)}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full shrink-0 ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900">分类分布</h2>
            </div>
            <div className="px-6 py-4 space-y-4">
              {categoryDistribution.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">暂无分类</p>
              ) : (
                categoryDistribution.map((cat) => (
                  <div key={cat.id}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                      <span className="text-sm text-gray-500">{cat.count}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.max((cat.count / maxCategoryCount) * 100, 8)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  )
}
