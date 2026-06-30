import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Plus, ChevronLeft, ChevronRight } from 'lucide-react'
import { useArticleStore } from '../stores/articleStore'
import { useCategoryStore } from '../stores/categoryStore'
import { useToastStore } from '../stores/toastStore'
import ArticleTable from '../components/article/ArticleTable'
import ConfirmDialog from '../components/common/ConfirmDialog'
import LoadingSkeleton from '../components/common/LoadingSkeleton'

export default function ArticleList() {
  const filter = useArticleStore((s) => s.filter)
  const setFilter = useArticleStore((s) => s.setFilter)
  const resetFilter = useArticleStore((s) => s.resetFilter)
  const getFilteredArticles = useArticleStore((s) => s.getFilteredArticles)
  const deleteArticle = useArticleStore((s) => s.deleteArticle)
  const deleteArticles = useArticleStore((s) => s.deleteArticles)
  const categories = useCategoryStore((s) => s.categories)
  const addToast = useToastStore((s) => s.addToast)

  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null)
  const [showBatchDelete, setShowBatchDelete] = useState(false)

  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300)
    return () => clearTimeout(timer)
  }, [])

  const filteredArticles = getFilteredArticles()

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / filter.pageSize))
  const pagedArticles = useMemo(() => {
    const start = (filter.page - 1) * filter.pageSize
    return filteredArticles.slice(start, start + filter.pageSize)
  }, [filteredArticles, filter.page, filter.pageSize])

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? pagedArticles.map((a) => a.id) : [])
  }

  const handleSelectOne = (id: string, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((sid) => sid !== id)
    )
  }

  const handleDeleteSingle = (id: string) => {
    deleteArticle(id)
    setSelectedIds((prev) => prev.filter((sid) => sid !== id))
    addToast('success', '文章已删除')
    setDeleteTargetId(null)
  }

  const handleBatchDelete = () => {
    deleteArticles(selectedIds)
    addToast('success', `已删除 ${selectedIds.length} 篇文章`)
    setSelectedIds([])
    setShowBatchDelete(false)
  }

  const goToPage = (page: number) => {
    setFilter({ page })
    setSelectedIds([])
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">文章管理</h1>
        <Link
          to="/articles/new"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:scale-[0.97] transition-all"
        >
          <Plus size={18} />
          新建文章
        </Link>
      </div>

      {loading ? (
        <>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="h-9 flex-1 min-w-[200px] max-w-sm rounded-lg bg-gray-200 shimmer-bg" />
            <div className="h-9 w-28 rounded-lg bg-gray-200 shimmer-bg" />
            <div className="h-9 w-28 rounded-lg bg-gray-200 shimmer-bg" />
          </div>
          <LoadingSkeleton type="table" rows={10} />
        </>
      ) : (
        <>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="搜索文章标题..."
            value={filter.keyword}
            onChange={(e) => setFilter({ keyword: e.target.value })}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <select
          value={filter.status}
          onChange={(e) => setFilter({ status: e.target.value as typeof filter.status })}
          className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="all">全部状态</option>
          <option value="published">已发布</option>
          <option value="draft">草稿</option>
        </select>

        <select
          value={filter.categoryId}
          onChange={(e) => setFilter({ categoryId: e.target.value })}
          className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="">全部分类</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        {(filter.keyword || filter.status !== 'all' || filter.categoryId) && (
          <button
            onClick={resetFilter}
            className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
          >
            重置筛选
          </button>
        )}

        {selectedIds.length > 0 && (
          <button
            onClick={() => setShowBatchDelete(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
          >
            批量删除 ({selectedIds.length})
          </button>
        )}
      </div>

      <ArticleTable
        articles={pagedArticles}
        categories={categories}
        selectedIds={selectedIds}
        onSelectAll={handleSelectAll}
        onSelectOne={handleSelectOne}
        onDelete={(id) => setDeleteTargetId(id)}
      />

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-gray-500">
            共 {filteredArticles.length} 篇文章，第 {filter.page} / {totalPages} 页
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => goToPage(filter.page - 1)}
              disabled={filter.page <= 1}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => goToPage(p)}
                className={`w-9 h-9 text-sm font-medium rounded-lg transition-colors ${
                  p === filter.page
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => goToPage(filter.page + 1)}
              disabled={filter.page >= totalPages}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={deleteTargetId !== null}
        title="确认删除"
        message="确定要删除这篇文章吗？此操作不可撤销。"
        onConfirm={() => handleDeleteSingle(deleteTargetId!)}
        onCancel={() => setDeleteTargetId(null)}
      />

      <ConfirmDialog
        open={showBatchDelete}
        title="批量删除确认"
        message={`确定要删除选中的 ${selectedIds.length} 篇文章吗？此操作不可撤销。`}
        onConfirm={handleBatchDelete}
        onCancel={() => setShowBatchDelete(false)}
      />
        </>
      )}
    </div>
  )
}
