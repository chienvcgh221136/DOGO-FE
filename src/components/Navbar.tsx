import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useCart } from '../store/CartContext'
import { categoryApi } from '../services/api'
import type { Category } from '../types'
import './Navbar.css'

export default function Navbar() {
  const navigate = useNavigate()
  const { itemCount } = useCart()
  const [categories, setCategories] = useState<Category[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)



  useEffect(() => {
    categoryApi.getTree()
      .then(res => setCategories(res.data.data ?? []))
      .catch(() => {})
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-text">Đồ Gỗ Quốc Hiệu</span>
        </Link>

        {/* Nav */}
        <nav className={`navbar__nav${menuOpen ? ' open' : ''}`}>
          <NavLink to="/" end className={({isActive}) => `navbar__link${isActive ? ' active' : ''}`} onClick={() => setMenuOpen(false)}>
            Trang chủ
          </NavLink>

          <div className="navbar__dropdown">
            <NavLink to="/san-pham" className={({isActive}) => `navbar__link${isActive ? ' active' : ''}`} onClick={() => setMenuOpen(false)}>
              Sản phẩm <span className="dropdown-arrow">▾</span>
            </NavLink>
            <div className="navbar__dropdown-menu">
              {categories.map(cat => (
                <div key={cat._id} className="dropdown-group">
                  <Link
                    to={`/san-pham?parentCode=${cat.code}`}
                    className="dropdown-parent"
                    onClick={() => setMenuOpen(false)}
                  >
                    {cat.name}
                  </Link>
                  {cat.children?.map(child => (
                    <Link
                      key={child._id}
                      to={`/san-pham?categoryId=${child._id}`}
                      className="dropdown-child"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span
                        className="dropdown-child__dot"
                        style={{ background: child.woodMaterialInfo?.colorHex || '#888' }}
                      />
                      {child.name}
                    </Link>
                  ))}
                </div>
              ))}
              <Link to="/san-pham" className="dropdown-all" onClick={() => setMenuOpen(false)}>
                Xem tất cả sản phẩm →
              </Link>
            </div>
          </div>

          <NavLink to="/tin-tuc" className={({isActive}) => `navbar__link${isActive ? ' active' : ''}`} onClick={() => setMenuOpen(false)}>
            Tin tức
          </NavLink>

          <NavLink to="/gioi-thieu" className={({isActive}) => `navbar__link${isActive ? ' active' : ''}`} onClick={() => setMenuOpen(false)}>
            Giới thiệu
          </NavLink>

          <NavLink to="/lien-he" className={({isActive}) => `navbar__link${isActive ? ' active' : ''}`} onClick={() => setMenuOpen(false)}>
            Liên hệ
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          {/* Search */}
          <button className="navbar__icon-btn" aria-label="Tìm kiếm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
          </button>

          {/* Admin user button */}
          <div className="navbar__user">
            <button
              className="navbar__icon-btn"
              aria-label="Tài khoản Admin"
              onClick={() => setUserMenuOpen(prev => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </button>

            {userMenuOpen && (
              <>
                {/* Backdrop */}
                <div
                  className="navbar__user-backdrop"
                  onClick={() => setUserMenuOpen(false)}
                />
                {/* Dropdown */}
                <div className="navbar__user-dropdown open">
                  <div className="navbar__user-label">Quản trị viên</div>
                  <Link
                    to="/admin/login"
                    className="navbar__login-btn"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/>
                      <polyline points="10 17 15 12 10 7"/>
                      <line x1="15" y1="12" x2="3" y2="12"/>
                    </svg>
                    Đăng nhập Admin
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Cart */}
          <Link to="/gio-hang" className="navbar__cart" aria-label="Giỏ hàng">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 001.95 1.61h9.72a2 2 0 001.95-1.61L23 6H6"/>
            </svg>
            {itemCount > 0 && <span className="navbar__cart-badge">{itemCount}</span>}
          </Link>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
