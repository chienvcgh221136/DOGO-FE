import { useEffect, useState } from 'react'
import { adminApi } from '../../services/api'
import type { Order, OrderStatus } from '../../types'

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending:   '⏳ Chờ xử lý',
  contacted: '📞 Đã liên hệ',
  confirmed: '✅ Xác nhận',
  cancelled: '❌ Huỷ',
}
const STATUS_COLORS: Record<OrderStatus, string> = {
  pending:   '#fff3cd',
  contacted: '#cce5ff',
  confirmed: '#d4edda',
  cancelled: '#f8d7da',
}

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [total, setTotal]   = useState(0)
  const [loading, setLoading] = useState(true)
  const [status, setStatus]   = useState<OrderStatus | ''>('')

  const fetchOrders = () => {
    setLoading(true)
    const params: Record<string, string> = status ? { status } : {}
    adminApi.orders.getAll(params)
      .then(r => { setOrders(r.data.data ?? []); setTotal(r.data.pagination?.total ?? 0) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchOrders() }, [status])

  const updateStatus = async (id: string, newStatus: OrderStatus) => {
    await adminApi.orders.update(id, { status: newStatus })
    fetchOrders()
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem' }}>Đơn hàng</h1>
          <p className="text-muted">{total} đơn hàng</p>
        </div>
        <select
          className="form-control"
          value={status}
          onChange={e => setStatus(e.target.value as OrderStatus | '')}
          style={{ maxWidth: 180 }}
        >
          <option value="">Tất cả</option>
          {(Object.keys(STATUS_LABELS) as OrderStatus[]).map(s => (
            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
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
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 2 }}>
                    {order.contactInfo.name}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    📞 <a href={`tel:${order.contactInfo.phone}`}>{order.contactInfo.phone}</a>
                    {order.contactInfo.address && ` · ${order.contactInfo.address}`}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: 4 }}>
                    {new Date(order.createdAt).toLocaleString('vi-VN')}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <select
                    value={order.status}
                    onChange={e => updateStatus(order._id, e.target.value as OrderStatus)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 100,
                      border: 'none',
                      background: STATUS_COLORS[order.status],
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {(Object.keys(STATUS_LABELS) as OrderStatus[]).map(s => (
                      <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                    ))}
                  </select>
                  <div style={{ marginTop: 8, fontSize: '0.85rem', fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {fmt(order.totalAmount)}
                  </div>
                </div>
              </div>

              {order.items.length > 0 && (
                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 12, marginTop: 12 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: 8, color: 'var(--color-primary)' }}>🛒 Giỏ hàng ({order.items.length} sản phẩm):</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {order.items.map((item, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                        <span>- {item.productName} — {item.variantTitle} × {item.quantity}</span>
                        <span style={{ fontWeight: 600 }}>{fmt(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {order.contactInfo.note && (
                <div style={{ marginTop: 12, background: '#fdf8f5', padding: '12px', borderRadius: 6, border: '1px dashed #e65100' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: 4, color: '#e65100' }}>💬 Ghi chú / Yêu cầu tư vấn:</div>
                  <div style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.5 }}>
                    {order.contactInfo.note}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
