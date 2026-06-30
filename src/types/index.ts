export type ArticleStatus = 'draft' | 'published';

export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  summary: string;
  coverUrl: string;
  categoryId: string;
  status: ArticleStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ArticleFormData {
  title: string;
  content: string;
  summary: string;
  coverUrl: string;
  categoryId: string;
  status: ArticleStatus;
}

export interface ArticleFilter {
  keyword: string;
  status: ArticleStatus | 'all';
  categoryId: string;
  page: number;
  pageSize: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}
