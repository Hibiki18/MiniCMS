import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Article, ArticleFilter } from '../types'
import { seedArticles } from '../data/seed'

interface ArticleState {
  articles: Article[]
  filter: ArticleFilter
  getFilteredArticles: () => Article[]
  getArticleById: (id: string) => Article | undefined
  createArticle: (article: Article) => void
  updateArticle: (id: string, data: Partial<Article>) => void
  deleteArticle: (id: string) => void
  deleteArticles: (ids: string[]) => void
  setFilter: (partial: Partial<ArticleFilter>) => void
  resetFilter: () => void
}

const defaultFilter: ArticleFilter = {
  keyword: '',
  status: 'all',
  categoryId: '',
  page: 1,
  pageSize: 10,
}

export const useArticleStore = create<ArticleState>()(
  persist(
    (set, get) => ({
      articles: seedArticles,
      filter: { ...defaultFilter },

      getFilteredArticles: () => {
        const { articles, filter } = get()
        const { keyword, status, categoryId } = filter

        return articles.filter((article) => {
          if (keyword && !article.title.toLowerCase().includes(keyword.toLowerCase())) {
            return false
          }
          if (status !== 'all' && article.status !== status) {
            return false
          }
          if (categoryId && article.categoryId !== categoryId) {
            return false
          }
          return true
        })
      },

      getArticleById: (id) => {
        return get().articles.find((a) => a.id === id)
      },

      createArticle: (article) => {
        set((state) => ({ articles: [...state.articles, article] }))
      },

      updateArticle: (id, data) => {
        set((state) => ({
          articles: state.articles.map((a) =>
            a.id === id ? { ...a, ...data, updatedAt: new Date().toISOString() } : a
          ),
        }))
      },

      deleteArticle: (id) => {
        set((state) => ({
          articles: state.articles.filter((a) => a.id !== id),
        }))
      },

      deleteArticles: (ids) => {
        set((state) => ({
          articles: state.articles.filter((a) => !ids.includes(a.id)),
        }))
      },

      setFilter: (partial) => {
        set((state) => ({
          filter: { ...state.filter, ...partial, page: partial.page ?? 1 },
        }))
      },

      resetFilter: () => {
        set({ filter: { ...defaultFilter } })
      },
    }),
    {
      name: 'minicms-articles',
      partialize: (state) => ({ articles: state.articles }),
    }
  )
)
