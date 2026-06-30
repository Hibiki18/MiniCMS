import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import ArticleList from './pages/ArticleList'
import ArticleForm from './pages/ArticleForm'
import ArticlePreview from './pages/ArticlePreview'
import CategoryList from './pages/CategoryList'
import ToastContainer from './components/common/Toast'

export default function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/articles" element={<ArticleList />} />
          <Route path="/articles/new" element={<ArticleForm />} />
          <Route path="/articles/:id" element={<ArticleForm />} />
          <Route path="/articles/:id/preview" element={<ArticlePreview />} />
          <Route path="/categories" element={<CategoryList />} />
        </Route>
      </Routes>
    </>
  )
}
