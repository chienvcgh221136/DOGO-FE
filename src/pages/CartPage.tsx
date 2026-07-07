import { useState, FormEvent, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../store/CartContext'
import { orderApi } from '../services/api'
import { IconCart } from '../components/SvgIcon'
import type { ContactInfo } from '../types'
import './CartPage.css'

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

export default function CartPage() {
  const navigate = useNavigate()
  const { cart, updateItem, removeItem, clearCart, loading } = useCart()
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState<ContactInfo>({ name: '', phone: '', address: '', note: '' })
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const displayItems = selectedIds.length > 0 
    ? cart?.items.filter(i => selectedIds.includes(i._id)) || []
    : cart?.items || []

  const total = displayItems.reduce((s, i) => s + i.snapshot.price * i.quantity, 0)

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => {
        setSuccess(false)
        navigate('/san-pham')
      }, 4000)
      return () => clearTimeout(t)
    }
  }, [success, navigate])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await orderApi.create(form)
      await clearCart()
      setSuccess(true)
    } catch {
      alert('Có lỗi xảy ra, vui lòng thử lại!')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="page-wrapper"><div className="spinner"/></div>

  const renderSuccessPopup = () => (
    <div className="cart-popup-overlay">
      <div className="cart-success-popup">
        <div className="cart-success__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2>Đặt hàng thành công!</h2>
        <p>Chúng tôi đã nhận được yêu cầu và sẽ liên hệ với bạn sớm nhất có thể.</p>
        <div className="cart-success__contacts">
          <a href="tel:0792704172" className="btn btn-primary btn-lg">
            📞 0792.704.172
          </a>
          <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer" className="btn btn-outline btn-lg">
            Nhắn Zalo
          </a>
        </div>
        <Link to="/san-pham" className="btn btn-outline mt-2" onClick={() => setSuccess(false)}>← Tiếp tục mua sắm</Link>
      </div>
    </div>
  )

  /* EMPTY */
  if (!cart || cart.items.length === 0) return (
    <div className="cart-page page-wrapper">
      {success && renderSuccessPopup()}
      <div className="container">
        <div className="empty-state">
          <div className="empty-icon" style={{ display: 'flex', justifyContent: 'center' }}>
            <IconCart size={56} />
          </div>
          <h3>Giỏ hàng của bạn đang trống</h3>
          <p>Hãy thêm sản phẩm vào giỏ hàng để tiếp tục</p>
          <Link to="/san-pham" className="btn btn-primary mt-3">Khám phá sản phẩm</Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="cart-page page-wrapper">
      {success && renderSuccessPopup()}
      <div className="container">

        <h1 className="cart-page__title">Giỏ hàng của bạn</h1>
        <p className="cart-page__sub">Hoàn thiện không gian sống với những tuyệt tác gỗ tự nhiên.</p>

        <div className="cart-layout">
          {/* ── Items table ── */}
          <div className="cart-items">
            <div className="cart-table">
              <div className="cart-table__head">
                <span>Sản phẩm</span>
                <span>Số lượng</span>
                <span>Thành tiền</span>
              </div>

              {cart.items.map(item => {
                const isSelected = selectedIds.includes(item._id)
                return (
                  <div 
                    key={item._id} 
                    className={`cart-row ${isSelected ? 'cart-row--selected' : ''}`}
                    onClick={() => toggleSelect(item._id)}
                  >
                    <div className="cart-row__product">
                      <div className={`cart-row__checkbox ${isSelected ? 'checked' : ''}`}>
                        {isSelected && <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
                      </div>
                      <div className="cart-row__img">
                        {item.snapshot.imageUrl
                          ? <img src={item.snapshot.imageUrl} alt={item.snapshot.name} />
                          : <span>🪵</span>
                        }
                      </div>
                      <div className="cart-row__info">
                        <Link 
                          to={`/san-pham/${item.snapshot.slug}`} 
                          className="cart-row__name"
                          onClick={e => e.stopPropagation()}
                        >
                          {item.snapshot.name}
                        </Link>
                      {item.snapshot.woodName && (
                        <p className="cart-row__wood">Gỗ: {item.snapshot.woodName}</p>
                      )}
                      <p className="cart-row__variant">Phân loại: {item.snapshot.variantTitle}</p>
                    </div>
                  </div>

                  <div className="cart-row__qty" onClick={e => e.stopPropagation()}>
                    <button
                      className="qty-btn"
                      onClick={() => updateItem(item._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >−</button>
                    <span className="qty-val">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateItem(item._id, item.quantity + 1)}
                    >+</button>
                  </div>

                  <div className="cart-row__price">
                    <div className="cart-row__total">{fmt(item.snapshot.price * item.quantity)}</div>
                    <div className="cart-row__unit">{fmt(item.snapshot.price)} / sản phẩm</div>
                    <button
                      className="cart-row__remove"
                      onClick={(e) => { e.stopPropagation(); removeItem(item._id); }}
                      title="Xóa"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14H6L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4h6v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              )})}
            </div>
          </div>

          {/* ── Summary card ── */}
          <div className="cart-summary">
            <div className="cart-summary__title">Tổng đơn hàng</div>

            <div className="cart-summary__row">
              <span>Tạm tính</span>
              <span>{fmt(total)}</span>
            </div>
            <div className="cart-summary__row">
              <span>Vận chuyển</span>
              <span className="cart-summary__ship">Liên hệ báo giá sau</span>
            </div>
            <div className="cart-summary__divider" />
            <div className="cart-summary__total">
              <span>Tổng thanh toán</span>
              <span>{fmt(total)}</span>
            </div>

            <form onSubmit={handleSubmit} className="cart-form">
              <div className="cart-form__group">
                <input
                  required
                  placeholder="Họ và tên *"
                  className="cart-form__input"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div className="cart-form__group">
                <input
                  required
                  placeholder="Số điện thoại *"
                  className="cart-form__input"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                />
              </div>
              <div className="cart-form__group">
                <input
                  placeholder="Địa chỉ nhận hàng"
                  className="cart-form__input"
                  value={form.address}
                  onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                />
              </div>
              <div className="cart-form__group">
                <textarea
                  placeholder="Ghi chú cho đơn hàng..."
                  className="cart-form__input cart-form__textarea"
                  rows={2}
                  value={form.note}
                  onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                />
              </div>
              <button type="submit" className="cart-summary__cta" disabled={submitting}>
                {submitting ? 'Đang gửi...' : 'Tiến hành đặt hàng →'}
              </button>
            </form>

            <p className="cart-summary__note">
              * Sau khi đặt hàng, nhân viên tư vấn của Quốc Hiệu sẽ liên hệ trực tiếp trong vòng 24h để xác nhận thông tin, phối hợp giao gỗ và báo phí vận chuyển chính xác tới địa chỉ của quý khách.
            </p>

            <div className="cart-summary__quick">
              <a href="tel:0792704172">📞 0792.704.172</a>
              <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer">💬 Zalo</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
