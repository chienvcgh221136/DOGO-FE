import React, { useEffect, useState } from 'react'
import { adminApi } from '../../services/api'
import type { Order, OrderStatus } from '../../types'
import Pagination from '../../components/Pagination'

import { IconClock, IconPhone, IconCheck, IconAlertTriangle, IconCheckCircle } from '../../components/SvgIcon'

const IconX = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const STATUS_DEF: Record<OrderStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending:   { label: 'Chờ xử lý', color: '#fff3cd', icon: <IconClock size={14} /> },
  contacted: { label: 'Đã liên hệ', color: '#cce5ff', icon: <IconPhone size={14} /> },
  confirmed: { label: 'Xác nhận',   color: '#d4edda', icon: <IconCheck size={14} /> },
  cancelled: { label: 'Huỷ',        color: '#f8d7da', icon: <IconX size={14} /> },
}

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

const StatusDropdown = ({ value, onChange }: { value: OrderStatus, onChange: (v: OrderStatus) => void }) => {
  const [open, setOpen] = useState(false)
  const current = STATUS_DEF[value]
  
  return (
    <div style={{ position: 'relative', display: 'inline-block', textAlign: 'left' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '4px 12px', borderRadius: 100, border: '1px solid rgba(0,0,0,0.05)',
          background: current.color, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer'
        }}
      >
        <span style={{ display: 'flex' }}>{current.icon}</span> {current.label}
      </button>
      {open && (
        <>
          <div style={{ position: 'fixed', inset: 0, zIndex: 10 }} onClick={() => setOpen(false)} />
          <div style={{
            position: 'absolute', top: '100%', right: 0, marginTop: 4,
            background: 'white', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 11, minWidth: 150, overflow: 'hidden', border: '1px solid var(--color-border)'
          }}>
            {(Object.keys(STATUS_DEF) as OrderStatus[]).map(s => {
              const def = STATUS_DEF[s]
              return (
                <div
                  key={s}
                  onClick={() => { onChange(s); setOpen(false) }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px',
                    fontSize: '0.85rem', cursor: 'pointer', background: s === value ? 'var(--color-cream-xs)' : 'transparent',
                    color: 'var(--color-primary)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--color-cream-xs)'}
                  onMouseLeave={e => e.currentTarget.style.background = s === value ? 'var(--color-cream-xs)' : 'transparent'}
                >
                  <span style={{ display: 'flex', color: 'var(--color-accent)' }}>{def.icon}</span>
                  <span style={{ fontWeight: 500 }}>{def.label}</span>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [total, setTotal]   = useState(0)
  const [page, setPage]     = useState(1)
  const [loading, setLoading] = useState(true)
  const [status, setStatus]   = useState<OrderStatus | ''>('')
  const LIMIT = 10
  
  // Custom confirm modal state
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteSuccess, setDeleteSuccess] = useState(false)

  const fetchOrders = () => {
    setLoading(true)
    const params: Record<string, string | number> = { page, limit: LIMIT }
    if (status) params.status = status
    adminApi.orders.getAll(params as Record<string, string>)
      .then(r => { setOrders(r.data.data ?? []); setTotal(r.data.pagination?.total ?? 0) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchOrders() }, [status, page])

  const updateStatus = async (id: string, newStatus: OrderStatus) => {
    await adminApi.orders.update(id, { status: newStatus })
    fetchOrders()
  }

  const confirmDelete = async () => {
    if (!orderToDelete) return
    setDeleting(true)
    try {
      await adminApi.orders.delete(orderToDelete)
      setOrders(prev => prev.filter(o => o._id !== orderToDelete))
      setTotal(t => t - 1)
      setDeleteSuccess(true)
      setTimeout(() => {
        setDeleteSuccess(false)
        setOrderToDelete(null)
      }, 2000)
    } catch (err: any) {
      alert(err.response?.data?.message || 'Lỗi xóa đơn hàng. Vui lòng khởi động lại server backend để nhận API mới.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div>
      {/* Delete Confirmation Modal */}
      {orderToDelete && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div style={{ background: 'white', padding: 30, borderRadius: 12, width: '100%', maxWidth: 400, textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
            {deleteSuccess ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16, color: '#2E7D32' }}><IconCheckCircle size={64} /></div>
                <h3 style={{ marginBottom: 8, color: '#2E7D32' }}>Xóa thành công!</h3>
                <p style={{ color: 'var(--color-text-muted)' }}>Đơn hàng đã được gỡ khỏi hệ thống.</p>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16, color: '#f59e0b' }}><IconAlertTriangle size={64} /></div>
                <h3 style={{ marginBottom: 12 }}>Xác nhận xóa đơn hàng</h3>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: 24, fontSize: '0.95rem' }}>
                  Bạn có chắc chắn muốn xóa đơn hàng này? Thao tác này không thể hoàn tác.
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                  <button 
                    className="btn btn-outline" 
                    onClick={() => setOrderToDelete(null)}
                    disabled={deleting}
                  >
                    Hủy bỏ
                  </button>
                  <button 
                    className="btn btn-primary" 
                    style={{ background: '#dc3545', borderColor: '#dc3545' }}
                    onClick={confirmDelete}
                    disabled={deleting}
                  >
                    {deleting ? 'Đang xóa...' : 'Xóa đơn hàng'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem' }}>Đơn hàng</h1>
          <p className="text-muted">{total} đơn hàng</p>
        </div>
        <select
          className="form-control"
          value={status}
          onChange={e => { setStatus(e.target.value as OrderStatus | ''); setPage(1); }}
          style={{ maxWidth: 180 }}
        >
          <option value="">Tất cả</option>
          {(Object.keys(STATUS_DEF) as OrderStatus[]).map(s => (
            <option key={s} value={s}>{STATUS_DEF[s].label}</option>
          ))}
        </select>
      </div>

      {loading ? <div className="spinner" /> : orders.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">📋</div><h3>Không có đơn hàng</h3></div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {orders.map(order => (
            <div key={order._id} style={{ background: 'white', border: '1px solid var(--color-border)', borderRadius: 8, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 6 }}>
                    {order.contactInfo.name}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <img src="/icons/contact-phone.png" alt="Phone" style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <a href={`tel:${order.contactInfo.phone}`}>{order.contactInfo.phone}</a>
                    {order.contactInfo.address && (
                      <>
                        <span style={{ margin: '0 2px' }}>·</span>
                        <img src="/icons/contact-location.png" alt="Location" style={{ width: 14, height: 14, objectFit: 'contain' }} />
                        <span>{order.contactInfo.address}</span>
                      </>
                    )}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <img src="/icons/contact-clock.png" alt="Time" style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    <span>{new Date(order.createdAt).toLocaleString('vi-VN')}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                    <StatusDropdown
                      value={order.status}
                      onChange={v => updateStatus(order._id, v)}
                    />
                    {(order.status === 'confirmed' || order.status === 'cancelled') && (
                      <button
                        onClick={() => setOrderToDelete(order._id)}
                        style={{
                          background: 'none', border: 'none', color: '#dc3545', fontSize: '0.78rem',
                          cursor: 'pointer', textDecoration: 'underline', padding: 0, fontWeight: 600
                        }}
                      >
                        Xóa đơn hàng
                      </button>
                    )}
                  </div>
                  <div style={{ marginTop: 8, fontSize: '0.85rem', fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {fmt(order.totalAmount)}
                  </div>
                </div>
              </div>

              {order.items.length > 0 && (
                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 12, marginTop: 12 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: 8, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <img src="/icons/contact-grid.png" alt="Cart" style={{ width: 14, height: 14, objectFit: 'contain' }} />
                    Giỏ hàng ({order.items.length} sản phẩm):
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {order.items.map((item, i) => {
                      let dimText = item.variantTitle
                      const parts = dimText.split(/ x | × /i).map(s => s.trim())
                      if (parts.length === 3) dimText = `Dài ${parts[0]} × Rộng ${parts[1]} × Cao ${parts[2]}`
                      else if (parts.length === 2) dimText = `Dài ${parts[0]} × Rộng ${parts[1]}`

                      return (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                          <span>- {item.productName} — Kích Thước: {dimText} — Số lượng: {item.quantity}</span>
                          <span style={{ fontWeight: 600 }}>{fmt(item.price * item.quantity)}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {order.contactInfo.note && (
                <div style={{ marginTop: 12, background: '#fdf8f5', padding: '12px', borderRadius: 6, border: '1px dashed #e65100' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: 4, color: '#e65100' }}>💬 Ghi chú / Yêu cầu tư vấn:</div>
                  <div style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                    {order.contactInfo.note}
                  </div>
                </div>
              )}
            </div>
          ))}
          {total > LIMIT && (
            <div style={{ marginTop: 16 }}>
              <Pagination
                page={page}
                pages={Math.ceil(total / LIMIT)}
                total={total}
                onPage={(p: number) => setPage(p)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
