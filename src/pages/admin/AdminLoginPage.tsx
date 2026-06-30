import { useState, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { adminApi } from '../../services/api'
import './AdminLoginPage.css'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [form, setForm]         = useState({ username: '', password: '' })
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [showPwd, setShowPwd]   = useState(false)
  const [remember, setRemember] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await adminApi.login(form)
      localStorage.setItem('adminToken', res.data.token)
      navigate('/admin')
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'Tên đăng nhập hoặc mật khẩu không đúng')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="alp">
      {/* Wood texture background */}
      <div className="alp__bg" />

      {/* Card */}
      <div className="alp__card">

        {/* Brand */}
        <div className="alp__brand">
          <div className="alp__badge">A</div>
          <div className="alp__brand-name">Quốc Hiệu</div>
          <div className="alp__brand-role">Quản Trị Viên</div>
        </div>

        {/* Error */}
        {error && (
          <div className="alp__error">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="alp__form">
          {/* Username */}
          <div className="alp__field">
            <label className="alp__label">Tên đăng nhập</label>
            <div className="alp__input-wrap">
              <svg className="alp__input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
              <input
                id="username"
                type="text"
                className="alp__input"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                placeholder="Nhập tài khoản"
                required
                autoFocus
                autoComplete="username"
              />
            </div>
          </div>

          {/* Password */}
          <div className="alp__field">
            <label className="alp__label">Mật khẩu</label>
            <div className="alp__input-wrap">
              <svg className="alp__input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              <input
                id="password"
                type={showPwd ? 'text' : 'password'}
                className="alp__input alp__input--pwd"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="alp__eye-btn"
                onClick={() => setShowPwd(v => !v)}
                tabIndex={-1}
                aria-label={showPwd ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                {showPwd ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Options row */}
          <div className="alp__options">
            <label className="alp__remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
              />
              <span>Ghi nhớ</span>
            </label>
            <button type="button" className="alp__forgot">Quên mật khẩu?</button>
          </div>

          {/* Submit */}
          <button type="submit" className="alp__submit" disabled={loading}>
            {loading ? (
              <>
                <span className="alp__spinner" />
                Đang đăng nhập...
              </>
            ) : 'Đăng nhập'}
          </button>
        </form>

        {/* Back link */}
        <Link to="/" className="alp__back">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          Quay về website
        </Link>
      </div>

      {/* Footer */}
      <p className="alp__footer-text">
        Hệ thống quản trị Đồ Gỗ HT © {new Date().getFullYear()}
      </p>
    </div>
  )
}
