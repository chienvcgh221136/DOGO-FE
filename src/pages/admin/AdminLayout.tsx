import { useState, useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { adminApi } from '../../services/api'
import type { Order } from '../../types'
import './AdminLayout.css'

export default function AdminLayout() {
  const navigate = useNavigate()
  const [pendingCount, setPendingCount] = useState(0)
  const [revenue, setRevenue] = useState<number | null>(null)
  const [showRevenue, setShowRevenue] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    adminApi.orders.getAll({ status: 'pending' })
      .then(r => setPendingCount(r.data.pagination?.total ?? 0))
      .catch(() => {})
    // Simulate today revenue from confirmed orders
    adminApi.orders.getAll({ status: 'confirmed', limit: 100 } as any)
      .then(r => {
        const orders: Order[] = r.data.data ?? []
        const total = orders.reduce((s, o) => s + (o.totalAmount ?? 0), 0)
        setRevenue(total)
      })
      .catch(() => {})
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    navigate('/admin/login')
  }

  const fmt = (n: number) =>
    new Intl.NumberFormat('vi-VN', { style: 'decimal', maximumFractionDigits: 1 }).format(n / 1_000_000) + 'M VND'

  return (
    <div className={`al${sidebarOpen ? ' al--open' : ''}`}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="al__overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside className="al__sidebar">
        {/* Logo */}
        <div className="al__logo">
          <div className="al__logo-badge">QH</div>
          <span className="al__logo-name">Quốc Hiệu</span>
        </div>

        {/* Primary nav */}
        <nav className="al__nav">
          <NavLink to="/admin/products" className={({ isActive }) => `al__nav-item${isActive ? ' active' : ''}`} onClick={() => setSidebarOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="7" height="7"/><rect x="15" y="3" width="7" height="7"/>
              <rect x="15" y="14" width="7" height="7"/><rect x="2" y="14" width="7" height="7"/>
            </svg>
            Sản phẩm
          </NavLink>

          <NavLink to="/admin/orders" className={({ isActive }) => `al__nav-item${isActive ? ' active' : ''}`} onClick={() => setSidebarOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
            </svg>
            Đơn hàng
            {pendingCount > 0 && (
              <span className="al__badge">{pendingCount}</span>
            )}
          </NavLink>

          <NavLink to="/admin/posts" className={({ isActive }) => `al__nav-item${isActive ? ' active' : ''}`} onClick={() => setSidebarOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
            </svg>
            Bài viết
          </NavLink>

          <NavLink to="/admin/consultations" className={({ isActive }) => `al__nav-item${isActive ? ' active' : ''}`} onClick={() => setSidebarOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
            Yêu cầu tư vấn
          </NavLink>
        </nav>

        {/* Divider + Store section */}
        <div className="al__section-label">Cửa hàng</div>
        <nav className="al__nav">
          <div className="al__nav-item al__nav-item--disabled">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Khách hàng
          </div>
          <div className="al__nav-item al__nav-item--disabled">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
            Báo cáo
          </div>
        </nav>

        {/* Footer links */}
        <div className="al__footer">
          <a href="/" target="_blank" rel="noreferrer" className="al__footer-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
              <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Xem website
          </a>
          <button className="al__footer-link al__footer-link--logout" onClick={handleLogout}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
              <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="al__main">
        {/* Mobile topbar */}
        <div className="al__topbar">
          <button className="al__hamburger" onClick={() => setSidebarOpen(true)}>
            <span/><span/><span/>
          </button>
          <span className="al__topbar-logo">Quốc Hiệu Admin</span>
        </div>

        <div className="al__content">
          <Outlet />
        </div>
      </main>

      {/* Revenue widget */}
      {revenue !== null && showRevenue && (
        <div className="al__revenue">
          <button className="al__revenue-close" onClick={() => setShowRevenue(false)}>✕</button>
          <div className="al__revenue-icon">📈</div>
          <div>
            <div className="al__revenue-label">Doanh thu hôm nay</div>
            <div className="al__revenue-val">{fmt(revenue)}</div>
          </div>
        </div>
      )}
    </div>
  )
}
