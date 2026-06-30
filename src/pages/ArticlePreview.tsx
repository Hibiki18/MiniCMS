import { useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Eye,
  Pencil,
  Calendar,
  FolderOpen,
} from 'lucide-react'
import { useArticleStore } from '../stores/articleStore'
import { useCategoryStore } from '../stores/categoryStore'
import { useToastStore } from '../stores/toastStore'

export default function ArticlePreview() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const getArticleById = useArticleStore((s) => s.getArticleById)
  const categories = useCategoryStore((s) => s.categories)
  const addToast = useToastStore((s) => s.addToast)

  const article = getArticleById(id!)
  const category = categories.find((c) => c.id === article?.categoryId)

  useEffect(() => {
    if (!article) {
      addToast('error', '文章不存在')
      navigate('/articles', { replace: true })
    }
  }, [article, addToast, navigate])

  if (!article) {
    return null
  }

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const statusLabel = article.status === 'published' ? '已发布' : '草稿'

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/articles')}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft size={18} />
          返回文章列表
        </button>
        <Link
          to={`/articles/${article.id}`}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:scale-[0.97] transition-all"
        >
          <Pencil size={16} />
          编辑文章
        </Link>
      </div>

      <article className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {article.coverUrl && (
          <div className="relative w-full h-64 bg-gray-100">
            <img
              src={article.coverUrl}
              alt={article.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }}
            />
          </div>
        )}

        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-gray-100">
            <div className="inline-flex items-center gap-1.5 text-sm text-gray-500">
              <FolderOpen size={16} />
              <span>{category?.name || '未分类'}</span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border"
              style={
                article.status === 'published'
                  ? {
                      color: '#059669',
                      background: '#ecfdf5',
                      borderColor: '#a7f3d0',
                    }
                  : {
                      color: '#d97706',
                      background: '#fffbeb',
                      borderColor: '#fde68a',
                    }
              }
            >
              <Eye size={12} />
              {statusLabel}
            </span>

            <div className="inline-flex items-center gap-1.5 text-sm text-gray-400">
              <Calendar size={16} />
              <span>
                创建于 {formatDate(article.createdAt)}
              </span>
            </div>

            {article.updatedAt !== article.createdAt && (
              <span className="text-sm text-gray-400">
                · 更新于 {formatDate(article.updatedAt)}
              </span>
            )}
          </div>

          {article.summary && (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-gray-600 leading-relaxed">{article.summary}</p>
            </div>
          )}

          <div
            className="prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>
      </article>
    </div>
  )
}
