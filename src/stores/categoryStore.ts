import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Category } from '../types'
import { seedCategories } from '../data/seed'

interface CategoryState {
  categories: Category[]
  getCategoryById: (id: string) => Category | undefined
  createCategory: (category: Category) => void
  updateCategory: (id: string, data: Partial<Category>) => void
  deleteCategory: (id: string) => void
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set, get) => ({
      categories: seedCategories,

      getCategoryById: (id) => {
        return get().categories.find((c) => c.id === id)
      },

      createCategory: (category) => {
        set((state) => ({ categories: [...state.categories, category] }))
      },

      updateCategory: (id, data) => {
        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === id ? { ...c, ...data } : c
          ),
        }))
      },

      deleteCategory: (id) => {
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        }))
      },
    }),
    {
      name: 'minicms-categories',
      partialize: (state) => ({ categories: state.categories }),
    }
  )
)
