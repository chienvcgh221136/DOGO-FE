import { useEffect, useState } from 'react'
import { adminApi } from '../../services/api'
import type { Product } from '../../types'
import './AdminProductsPage.css'

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

const STOCK_LABELS: Record<string, { label: string; cls: string }> = {
  in_stock:     { label: 'Còn hàng', cls: 'stock--in' },
  low_stock:    { label: 'Sắp về',   cls: 'stock--low' },
  out_of_stock: { label: 'Hết hàng', cls: 'stock--out' },
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal]       = useState(0)
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')
  const [status, setStatus]     = useState('')
  const [page, setPage]         = useState(1)
  const LIMIT = 10

  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData]   = useState<any>({ variants: [{ dimensions: {} }], images: [] })
  const [saving, setSaving]       = useState(false)
  const [uploading, setUploading] = useState(false)

  const fetchProducts = () => {
    setLoading(true)
    const params: Record<string, string | number> = { limit: LIMIT, page }
    if (search) params.search = search
    if (status) params.status = status
    adminApi.products.getAll(params)
      .then(r => { setProducts(r.data.data ?? []); setTotal(r.data.pagination?.total ?? 0) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchProducts() }, [search, status, page])

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published'
    await adminApi.products.update(id, { status: newStatus as any })
    fetchProducts()
  }

  const updateStockStatus = async (id: string, product: Product, newStockStatus: string) => {
    const updatedVariants = product.variants.map(v => ({ ...v, stockStatus: newStockStatus }))
    await adminApi.products.update(id, { variants: updatedVariants as any })
    fetchProducts()
  }

  const deleteProduct = async (id: string, name: string) => {
    if (!confirm(`Xóa sản phẩm "${name}"?`)) return
    await adminApi.products.delete(id)
    fetchProducts()
  }

  const openAdd = () => {
    setFormData({
      name: '', slug: '', shortDescription: '', description: '', status: 'draft', images: [],
      variants: [{ sku: `SP-${Date.now()}`, title: 'Mặc định', price: 0, stockStatus: 'in_stock', dimensions: { length: '', width: '', height: '', depth: '' } }]
    })
    setShowModal(true)
  }

  const openEdit = (product: Product) => {
    const clone = JSON.parse(JSON.stringify(product))
    if (!clone.variants || clone.variants.length === 0) {
      clone.variants = [{ sku: `SP-${Date.now()}`, title: 'Mặc định', price: 0, stockStatus: 'in_stock', dimensions: {} }]
    }
    setFormData(clone)
    setShowModal(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (formData._id) {
        await adminApi.products.update(formData._id, formData)
      } else {
        await adminApi.products.create(formData)
      }
      setShowModal(false)
      fetchProducts()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra khi lưu')
    } finally {
      setSaving(false)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('image', e.target.files[0])
      const res = await adminApi.media.upload(fd, 'product')
      const uploadedMedia = res.data.data as any
      setFormData((prev: any) => ({
        ...prev,
        images: [{ url: uploadedMedia.url, publicId: uploadedMedia.publicId, alt: prev.name || '', isPrimary: true }]
      }))
    } catch {
      alert('Upload ảnh thất bại!')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const totalPages = Math.ceil(total / LIMIT)

  return (
    <div className="ap">
      {/* Page header */}
      <div className="ap__header">
        <div>
          <h1 className="ap__title">Sản phẩm</h1>
          <p className="ap__sub">Quản lý kho sản phẩm và trưng bày trực tuyến của bạn.</p>
        </div>
        <button className="ap__add-btn" onClick={openAdd}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Thêm sản phẩm mới
        </button>
      </div>

      {/* Filter bar */}
      <div className="ap__card">
        <div className="ap__filter-bar">
          <div className="ap__search-wrap">
            <svg className="ap__search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="search"
              className="ap__search"
              placeholder="Tìm kiếm tên sản phẩm, mã SKU..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
            />
          </div>
          <select className="ap__select" value="" onChange={() => {}}>
            <option value="">Tất cả danh mục</option>
          </select>
          <select className="ap__select" value={status} onChange={e => { setStatus(e.target.value); setPage(1) }}>
            <option value="">Trạng thái: Tất cả</option>
            <option value="published">Đã đăng</option>
            <option value="draft">Nháp</option>
          </select>
          <button className="ap__filter-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
            </svg>
          </button>
        </div>

        {/* Table */}
        {loading ? (
          <div style={{ padding: '48px', textAlign: 'center' }}><div className="spinner" /></div>
        ) : (
          <div className="ap__table-wrap">
            <table className="ap__table">
              <thead>
                <tr>
                  <th>Sản phẩm</th>
                  <th>Loại gỗ</th>
                  <th>Biến thể</th>
                  <th>Giá từ</th>
                  <th>Tình trạng</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => {
                  const minPrice = p.variants.length ? Math.min(...p.variants.map(v => v.price)) : 0
                  const stockStatus = p.variants[0]?.stockStatus || 'in_stock'
                  const stock = STOCK_LABELS[stockStatus]
                  return (
                    <tr key={p._id}>
                      {/* Product cell */}
                      <td>
                        <div className="ap__product-cell">
                          <div className="ap__thumb">
                            {p.images[0]
                              ? <img src={p.images[0].url} alt={p.name} />
                              : <span>🪵</span>
                            }
                          </div>
                          <div>
                            <div className="ap__product-name">{p.name}</div>
                            <div className="ap__product-sku">SKU: {p.variants[0]?.sku || '—'}</div>
                          </div>
                        </div>
                      </td>

                      {/* Wood type */}
                      <td>
                        {p.categoryInfo ? (
                          <div className="ap__wood-cell">
                            <span className="ap__wood-dot" style={{ background: p.categoryInfo.woodColorHex }} />
                            {p.categoryInfo.woodName}
                          </div>
                        ) : '—'}
                      </td>

                      {/* Variants */}
                      <td className="ap__variants-cell">
                        {p.variants.length} kích thước
                      </td>

                      {/* Price */}
                      <td className="ap__price-cell">
                        {minPrice > 0 ? fmt(minPrice) : '—'}
                      </td>

                      {/* Stock */}
                      <td>
                        <select
                          className={`ap__stock-select ap__stock-select--${stockStatus}`}
                          value={stockStatus}
                          onChange={e => updateStockStatus(p._id, p, e.target.value)}
                        >
                          <option value="in_stock">Còn hàng</option>
                          <option value="low_stock">Sắp về</option>
                          <option value="out_of_stock">Hết hàng</option>
                        </select>
                      </td>

                      {/* Status */}
                      <td>
                        <button
                          className={`ap__status-btn${p.status === 'published' ? ' ap__status-btn--pub' : ''}`}
                          onClick={() => toggleStatus(p._id, p.status)}
                          title="Nhấn để đổi trạng thái"
                        >
                          {p.status === 'published' ? 'Đã đăng' : 'Nháp'}
                        </button>
                      </td>

                      {/* Actions */}
                      <td>
                        <div className="ap__actions">
                          <button className="ap__action-btn" onClick={() => openEdit(p)} title="Sửa">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                          </button>
                          <a className="ap__action-btn" href={`/san-pham/${p.slug}`} target="_blank" rel="noreferrer" title="Xem">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                            </svg>
                          </a>
                          <button className="ap__action-btn ap__action-btn--del" onClick={() => deleteProduct(p._id, p.name)} title="Xóa">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6l-1 14H6L5 6"/>
                              <path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            {products.length === 0 && (
              <div className="empty-state"><div className="empty-icon">📦</div><h3>Không có sản phẩm</h3></div>
            )}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="ap__pagination">
            <span className="ap__pagination-info">
              Hiển thị {(page-1)*LIMIT+1} - {Math.min(page*LIMIT, total)} của {total} sản phẩm
            </span>
            <div className="ap__pages">
              <button className="ap__page-btn" onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}>‹</button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pg = totalPages <= 5 ? i+1 : (page <= 3 ? i+1 : page-2+i)
                if (pg < 1 || pg > totalPages) return null
                return (
                  <button key={pg} className={`ap__page-btn${page === pg ? ' active' : ''}`} onClick={() => setPage(pg)}>{pg}</button>
                )
              })}
              {totalPages > 5 && page < totalPages - 2 && <span className="ap__page-dots">...</span>}
              {totalPages > 5 && page < totalPages - 1 && (
                <button className={`ap__page-btn${page === totalPages ? ' active' : ''}`} onClick={() => setPage(totalPages)}>{totalPages}</button>
              )}
              <button className="ap__page-btn" onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}>›</button>
            </div>
          </div>
        )}
      </div>

      {/* ── Add/Edit Modal ── */}
      {showModal && (
        <div className="ap__modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ap__modal" onClick={e => e.stopPropagation()}>
            <div className="ap__modal-header">
              <h2>{formData._id ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
              <button className="ap__modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSave} className="ap__modal-body">
              <div className="ap__form-grid">
                {/* Left column */}
                <div>
                  <div className="ap__form-group">
                    <label>Tên sản phẩm *</label>
                    <input required value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  <div className="ap__form-group">
                    <label>Giá bán (VND) *</label>
                    <input type="number" required value={formData.variants?.[0]?.price || ''} onChange={e => {
                      const v = [...(formData.variants || [])]
                      if (v[0]) v[0].price = Number(e.target.value)
                      setFormData({ ...formData, variants: v })
                    }} />
                  </div>
                  <div className="ap__form-group">
                    <label>Trạng thái</label>
                    <select value={formData.status || 'draft'} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                      <option value="draft">Bản nháp</option>
                      <option value="published">Đã đăng</option>
                    </select>
                  </div>
                </div>

                {/* Right column */}
                <div>
                  <div className="ap__form-group">
                    <label>Ảnh đại diện</label>
                    <div className="ap__upload-row">
                      <div className="ap__img-preview">
                        {formData.images?.[0]?.url
                          ? <img src={formData.images[0].url} alt="" />
                          : <span>🪵</span>
                        }
                      </div>
                      <div>
                        <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} className="ap__file-input" />
                        {uploading && <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: 4 }}>Đang tải ảnh...</p>}
                      </div>
                    </div>
                  </div>
                  <div className="ap__form-group">
                    <label>Kích thước (Dài × Rộng × Cao)</label>
                    <div className="ap__dims-row">
                      {['length', 'width', 'height'].map(dim => (
                        <input
                          key={dim}
                          type="number"
                          placeholder={dim === 'length' ? 'Dài' : dim === 'width' ? 'Rộng' : 'Cao'}
                          value={formData.variants?.[0]?.dimensions?.[dim] || ''}
                          onChange={e => {
                            const v = [...(formData.variants || [])]
                            if (v[0]) v[0].dimensions = { ...v[0].dimensions, [dim]: Number(e.target.value) }
                            setFormData({ ...formData, variants: v })
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="ap__form-group">
                <label>Mô tả ngắn</label>
                <textarea rows={2} value={formData.shortDescription || ''} onChange={e => setFormData({ ...formData, shortDescription: e.target.value })} />
              </div>
              <div className="ap__form-group">
                <label>Mô tả chi tiết</label>
                <textarea rows={5} value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} />
              </div>

              <div className="ap__modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Hủy</button>
                <button type="submit" className="btn btn-primary" disabled={saving || uploading}>
                  {saving ? 'Đang lưu...' : 'Lưu sản phẩm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
