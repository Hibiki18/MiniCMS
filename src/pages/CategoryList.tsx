import { useState, useMemo, useEffect } from 'react'
import { Plus, Pencil, Trash2, FolderOpen } from 'lucide-react'
import { useCategoryStore } from '../stores/categoryStore'
import { useArticleStore } from '../stores/articleStore'
import { useToastStore } from '../stores/toastStore'
import { Category } from '../types'
import Modal from '../components/common/Modal'
import ConfirmDialog from '../components/common/ConfirmDialog'
import EmptyState from '../components/common/EmptyState'
import LoadingSkeleton from '../components/common/LoadingSkeleton'

const initialFormData = { name: '', description: '' }

export default function CategoryList() {
  const categories = useCategoryStore((s) => s.categories)
  const createCategory = useCategoryStore((s) => s.createCategory)
  const updateCategory = useCategoryStore((s) => s.updateCategory)
  const deleteCategory = useCategoryStore((s) => s.deleteCategory)
  const articles = useArticleStore((s) => s.articles)
  const addToast = useToastStore((s) => s.addToast)

  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState(initialFormData)
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null)

  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300)
    return () => clearTimeout(timer)
  }, [])

  const articleCountMap = useMemo(() => {
    const map: Record<string, number> = {}
    articles.forEach((a) => {
      map[a.categoryId] = (map[a.categoryId] || 0) + 1
    })
    return map
  }, [articles])

  const openCreateModal = () => {
    setEditingCategory(null)
    setFormData(initialFormData)
    setShowModal(true)
  }

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat)
    setFormData({ name: cat.name, description: cat.description })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingCategory(null)
    setFormData(initialFormData)
  }

  const handleSave = () => {
    if (!formData.name.trim()) {
      addToast('error', '分类名称不能为空')
      return
    }

    if (editingCategory) {
      updateCategory(editingCategory.id, {
        name: formData.name.trim(),
        description: formData.description.trim(),
      })
      addToast('success', '分类已更新')
    } else {
      const newCategory: Category = {
        id: `cat-${Date.now()}`,
        name: formData.name.trim(),
        description: formData.description.trim(),
        createdAt: new Date().toISOString(),
      }
      createCategory(newCategory)
      addToast('success', '分类已创建')
    }
    closeModal()
  }

  const handleDelete = (id: string) => {
    deleteCategory(id)
    addToast('success', '分类已删除')
    setDeleteTargetId(null)
  }

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
  }

  const associatedCount = deleteTargetId ? (articleCountMap[deleteTargetId] || 0) : 0

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">分类管理</h1>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:scale-[0.97] transition-all"
        >
          <Plus size={18} />
          新建分类
        </button>
      </div>

      {loading ? (
        <LoadingSkeleton type="table" rows={4} />
      ) : (
        <>

      {categories.length === 0 ? (
        <EmptyState
          icon={<FolderOpen size={28} className="text-gray-400" />}
          title="暂无分类"
          description="还没有创建任何分类，点击上方按钮新建。"
          action={
            <button
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:scale-[0.97] transition-all"
            >
              <Plus size={16} />
              新建分类
            </button>
          }
        />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    分类名称
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    描述
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    关联文章
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    创建时间
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-gray-900">
                        {cat.name}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-500">
                        {cat.description || '-'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-500">
                        {articleCountMap[cat.id] || 0}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {formatDate(cat.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEditModal(cat)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                          title="编辑"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteTargetId(cat.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="删除"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        open={showModal}
        title={editingCategory ? '编辑分类' : '新建分类'}
        onClose={closeModal}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSave()
          }}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                分类名称
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="请输入分类名称"
                autoFocus
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                描述
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="请输入分类描述（可选）"
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                {editingCategory ? '保存' : '创建'}
              </button>
            </div>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={deleteTargetId !== null}
        title="确认删除"
        message={
          associatedCount > 0
            ? `该分类下有 ${associatedCount} 篇文章。删除后文章将不再关联此分类，确定要删除吗？`
            : '确定要删除该分类吗？此操作不可撤销。'
        }
        onConfirm={() => handleDelete(deleteTargetId!)}
        onCancel={() => setDeleteTargetId(null)}
      />
        </>
      )}
    </div>
  )
}
