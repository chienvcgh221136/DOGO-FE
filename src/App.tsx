import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ProductListPage from './pages/ProductListPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import PostListPage from './pages/PostListPage'
import PostDetailPage from './pages/PostDetailPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminLayout from './pages/admin/AdminLayout'
import AdminProductsPage from './pages/admin/AdminProductsPage'
import AdminOrdersPage from './pages/admin/AdminOrdersPage'
import AdminPostsPage from './pages/admin/AdminPostsPage'
import AdminConsultationsPage from './pages/admin/AdminConsultationsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'dogo_last_update') {
        // Only auto-reload if the user is on a public page
        if (!window.location.pathname.startsWith('/admin')) {
          window.location.reload();
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <Routes>
      {/* ── Admin Routes ────────────────────────── */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminProductsPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="orders"   element={<AdminOrdersPage />} />
        <Route path="posts"    element={<AdminPostsPage />} />
        <Route path="consultations" element={<AdminConsultationsPage />} />
      </Route>

      {/* ── Public Routes ───────────────────────── */}
      <Route
        path="/*"
        element={
          <>
            <Navbar />
            <main>
              <Routes>
                <Route path="/"               element={<HomePage />} />
                <Route path="/san-pham"       element={<ProductListPage />} />
                <Route path="/san-pham/:slug" element={<ProductDetailPage />} />
                <Route path="/gio-hang"       element={<CartPage />} />
                <Route path="/tin-tuc"        element={<PostListPage />} />
                <Route path="/tin-tuc/:slug"  element={<PostDetailPage />} />
                <Route path="/gioi-thieu"     element={<AboutPage />} />
                <Route path="/lien-he"        element={<ContactPage />} />
              </Routes>
            </main>
            <Footer />
          </>
        }
      />
    </Routes>
  )
}

export default App
