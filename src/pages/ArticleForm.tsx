import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Save,
  Bold,
  Italic,
  Heading2,
  Heading3,
  Quote,
  List,
  ListOrdered,
  Link as LinkIcon,
  Unlink,
} from 'lucide-react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TipTapLink from '@tiptap/extension-link'
import { useArticleStore } from '../stores/articleStore'
import { useCategoryStore } from '../stores/categoryStore'
import { useToastStore } from '../stores/toastStore'
import { Article, ArticleFormData, ArticleStatus } from '../types'

const initialFormData: ArticleFormData = {
  title: '',
  categoryId: '',
  summary: '',
  content: '',
  coverUrl: '',
  status: 'draft',
}

function ToolbarButton({
  onClick,
  active,
  title,
  children,
}: {
  onClick: () => void
  active: boolean
  title: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`p-1.5 rounded transition-colors ${
        active
          ? 'bg-indigo-100 text-indigo-700'
          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
      }`}
    >
      {children}
    </button>
  )
}

export default function ArticleForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = !!id

  const getArticleById = useArticleStore((s) => s.getArticleById)
  const createArticle = useArticleStore((s) => s.createArticle)
  const updateArticle = useArticleStore((s) => s.updateArticle)
  const categories = useCategoryStore((s) => s.categories)
  const addToast = useToastStore((s) => s.addToast)

  const [formData, setFormData] = useState<ArticleFormData>(initialFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isDirty, setIsDirty] = useState(false)

  useEffect(() => {
    if (!id) return
    const target = getArticleById(id)
    if (!target) {
      addToast('error', '文章不存在')
      navigate('/articles', { replace: true })
      return
    }
    setFormData({
      title: target.title,
      categoryId: target.categoryId,
      summary: target.summary,
      content: target.content,
      coverUrl: target.coverUrl,
      status: target.status,
    })
  }, [id])

  const editor = useEditor({
    extensions: [StarterKit, TipTapLink.configure({ openOnClick: false })],
    content: '',
    onUpdate: ({ editor: ed }) => {
      const html = ed.getHTML()
      setFormData((prev) => ({ ...prev, content: html }))
      setIsDirty(true)
      if (errors.content && html !== '<p></p>') {
        setErrors((prev) => {
          const next = { ...prev }
          delete next.content
          return next
        })
      }
    },
    editorProps: {
      attributes: {
        class:
          'prose prose-sm max-w-none min-h-[300px] px-5 py-4 focus:outline-none',
      },
    },
  })

  useEffect(() => {
    if (!editor || !id) return
    const target = getArticleById(id)
    if (target) {
      editor.commands.setContent(target.content)
    }
  }, [editor, id])

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault()
      }
    }
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [isDirty])

  const handleBack = () => {
    if (isDirty && !window.confirm('有未保存的更改，确定要离开吗？')) {
      return
    }
    navigate('/articles')
  }

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}
    if (!formData.title.trim()) {
      newErrors.title = '请输入文章标题'
    }
    if (!formData.categoryId) {
      newErrors.categoryId = '请选择分类'
    }
    if (!formData.content || formData.content === '<p></p>') {
      newErrors.content = '请输入文章正文'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    if (isEdit) {
      updateArticle(id!, {
        ...formData,
        title: formData.title.trim(),
      })
      addToast('success', '文章已更新')
    } else {
      const now = new Date().toISOString()
      const newArticle: Article = {
        id: `art-${Date.now()}`,
        ...formData,
        title: formData.title.trim(),
        createdAt: now,
        updatedAt: now,
      }
      createArticle(newArticle)
      addToast('success', '文章已创建')
    }
    setIsDirty(false)
    navigate('/articles')
  }

  const updateField = <K extends keyof ArticleFormData>(
    field: K,
    value: ArticleFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setIsDirty(true)
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  if (!editor) return null

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={handleBack}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? '编辑文章' : '新建文章'}
          </h1>
        </div>
        <button
          type="submit"
          form="article-form"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:scale-[0.97] transition-all"
        >
          <Save size={18} />
          {isEdit ? '保存修改' : '保存'}
        </button>
      </div>

      <form id="article-form" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                文章标题 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="请输入文章标题"
                autoFocus
                className={`w-full px-3 py-2 text-sm border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                  errors.title ? 'border-red-300' : 'border-gray-200'
                }`}
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-500">{errors.title}</p>
              )}
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-5 pt-5 pb-2">
                <label className="block text-sm font-medium text-gray-700">
                  文章正文 <span className="text-red-500">*</span>
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-0.5 px-4 py-2 mx-4 mb-1 border border-gray-200 rounded-lg bg-gray-50/80">
                <ToolbarButton
                  onClick={() => editor.chain().focus().toggleBold().run()}
                  active={editor.isActive('bold')}
                  title="加粗"
                >
                  <Bold size={16} />
                </ToolbarButton>
                <ToolbarButton
                  onClick={() => editor.chain().focus().toggleItalic().run()}
                  active={editor.isActive('italic')}
                  title="斜体"
                >
                  <Italic size={16} />
                </ToolbarButton>

                <span className="w-px h-5 bg-gray-300 mx-1" />

                <ToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleHeading({ level: 2 }).run()
                  }
                  active={editor.isActive('heading', { level: 2 })}
                  title="二级标题"
                >
                  <Heading2 size={16} />
                </ToolbarButton>
                <ToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleHeading({ level: 3 }).run()
                  }
                  active={editor.isActive('heading', { level: 3 })}
                  title="三级标题"
                >
                  <Heading3 size={16} />
                </ToolbarButton>

                <span className="w-px h-5 bg-gray-300 mx-1" />

                <ToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleBlockquote().run()
                  }
                  active={editor.isActive('blockquote')}
                  title="引用"
                >
                  <Quote size={16} />
                </ToolbarButton>

                <span className="w-px h-5 bg-gray-300 mx-1" />

                <ToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleBulletList().run()
                  }
                  active={editor.isActive('bulletList')}
                  title="无序列表"
                >
                  <List size={16} />
                </ToolbarButton>
                <ToolbarButton
                  onClick={() =>
                    editor.chain().focus().toggleOrderedList().run()
                  }
                  active={editor.isActive('orderedList')}
                  title="有序列表"
                >
                  <ListOrdered size={16} />
                </ToolbarButton>

                <span className="w-px h-5 bg-gray-300 mx-1" />

                <ToolbarButton
                  onClick={() => {
                    const url = window.prompt('输入链接地址:')
                    if (url) {
                      editor.chain().focus().setLink({ href: url }).run()
                    }
                  }}
                  active={editor.isActive('link')}
                  title="插入链接"
                >
                  <LinkIcon size={16} />
                </ToolbarButton>
                <ToolbarButton
                  onClick={() => editor.chain().focus().unsetLink().run()}
                  active={false}
                  title="取消链接"
                >
                  <Unlink size={16} />
                </ToolbarButton>
              </div>

              <EditorContent editor={editor} />
              {errors.content && (
                <p className="px-5 pb-3 text-xs text-red-500">
                  {errors.content}
                </p>
              )}
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                文章摘要
              </label>
              <textarea
                value={formData.summary}
                onChange={(e) => updateField('summary', e.target.value)}
                placeholder="请输入文章摘要，用于列表展示（可选）"
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    所属分类 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => updateField('categoryId', e.target.value)}
                    className={`w-full px-3 py-2 text-sm border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                      errors.categoryId ? 'border-red-300' : 'border-gray-200'
                    }`}
                  >
                    <option value="">请选择分类</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {errors.categoryId && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.categoryId}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    发布状态
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      updateField('status', e.target.value as ArticleStatus)
                    }
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="draft">草稿</option>
                    <option value="published">已发布</option>
                  </select>
                  <p className="mt-1 text-xs text-gray-400">
                    草稿状态的文章不会在前台展示
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                封面图 URL
              </label>
              <input
                type="url"
                value={formData.coverUrl}
                onChange={(e) => updateField('coverUrl', e.target.value)}
                placeholder="输入图片链接（可选）"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              {formData.coverUrl && (
                <img
                  src={formData.coverUrl}
                  alt="封面预览"
                  className="mt-3 w-full h-32 object-cover rounded-lg border border-gray-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
