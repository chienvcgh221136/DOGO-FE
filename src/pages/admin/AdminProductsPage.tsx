import { useEffect, useState } from 'react'
import { adminApi, categoryApi } from '../../services/api'
import type { Product, Category } from '../../types'
import Pagination from '../../components/Pagination'
import './AdminProductsPage.css'

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

const STOCK_LABELS: Record<string, { label: string; cls: string }> = {
  in_stock:     { label: 'Còn hàng', cls: 'stock--in' },
  low_stock:    { label: 'Sắp về',   cls: 'stock--low' },
  out_of_stock: { label: 'Hết hàng', cls: 'stock--out' },
}

const WOOD_CHIPS = [
  { label: 'Gỗ Gụ',    code: 'GU',    color: '#211512' },
  { label: 'Gỗ Hương', code: 'HUONG', color: '#8F3114' },
  { label: 'Gỗ Gõ',    code: 'GO',    color: '#D29557' },
]

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [total, setTotal]       = useState(0)
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')
  const [status, setStatus]     = useState('')
  const [page, setPage]         = useState(1)
  const LIMIT = 10

  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData]   = useState<any>({ variants: [{ dimensions: {} }], images: [], tempParentId: '' })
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

  useEffect(() => {
    categoryApi.getTree().then(r => setCategories(r.data.data ?? []))
  }, [])

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published'
    await adminApi.products.update(id, { status: newStatus as any })
    fetchProducts()
  }

  const toggleFeatured = async (id: string, currentFeatured: boolean) => {
    await adminApi.products.update(id, { isFeatured: !currentFeatured } as any)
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
      name: '', slug: '', shortDescription: '', description: '', status: 'draft', images: [], categoryId: '', tempParentId: '',
      variants: [{ sku: `SP-${Date.now()}`, title: 'Mặc định', price: 0, stockStatus: 'in_stock', dimensions: { length: '', width: '', height: '', depth: '' } }]
    })
    setShowModal(true)
  }

  const openEdit = (product: Product) => {
    const clone = JSON.parse(JSON.stringify(product))
    if (!clone.variants || clone.variants.length === 0) {
      clone.variants = [{ sku: `SP-${Date.now()}`, title: 'Mặc định', price: 0, stockStatus: 'in_stock', dimensions: {} }]
    }
    
    // Strip HTML tags for the plain textarea
    if (clone.description) {
      clone.description = clone.description.replace(/<br\s*[\/]?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<[^>]+>/g, '').trim()
    }
    if (clone.shortDescription) {
      clone.shortDescription = clone.shortDescription.replace(/<br\s*[\/]?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<[^>]+>/g, '').trim()
    }
    
    // Find parent category ID
    let pId = ''
    if (clone.categoryId) {
      const pCat = categories.find(c => c._id === clone.categoryId || c.children?.some(ch => ch._id === clone.categoryId))
      if (pCat) pId = pCat._id
    }
    clone.tempParentId = pId
    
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
      const uploadPromises = Array.from(e.target.files).map(async (file) => {
        const fd = new FormData()
        fd.append('image', file)
        const res = await adminApi.media.upload(fd, 'product')
        return res.data.data as any
      });
      const uploadedMedias = await Promise.all(uploadPromises);

      setFormData((prev: any) => {
        const newImages = [...(prev.images || [])]
        uploadedMedias.forEach((uploadedMedia) => {
          newImages.push({ url: uploadedMedia.url, publicId: uploadedMedia.publicId, alt: prev.name || '', isPrimary: newImages.length === 0 })
        });
        return { ...prev, images: newImages }
      })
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
                  <th>Nổi bật</th>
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

                      {/* Nổi bật */}
                      <td>
                        <button
                          onClick={() => toggleFeatured(p._id, !!p.isFeatured)}
                          title={p.isFeatured ? 'Bỏ nổi bật' : 'Đánh dấu nổi bật'}
                          style={{
                            background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem',
                            color: p.isFeatured ? '#f5a623' : '#ccc', padding: 4
                          }}
                        >
                          {p.isFeatured ? '★' : '☆'}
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
          <div style={{ marginTop: 24 }}>
            <Pagination
              page={page}
              pages={totalPages}
              total={total}
              onPage={(p: number) => setPage(p)}
            />
          </div>
        )}
      </div>

      {/* ── Add/Edit Modal ── */}
      {showModal && (
        <div className="ap__modal-overlay" onClick={() => setShowModal(false)}>
          <div className="ap__modal" onClick={e => e.stopPropagation()}>
            <div className="ap__modal-header">
              <div>
                <h2>{formData._id ? 'Chi tiết sản phẩm' : 'Thêm sản phẩm mới'}</h2>
                <p className="ap__modal-sub">Chỉnh sửa thông tin nghệ tác thủ công</p>
              </div>
              <button className="ap__modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSave} className="ap__modal-body">
              <div className="ap__form-grid">
                {/* Left column */}
                <div className="ap__form-col">
                  <div className="ap__form-group">
                    <label>TÊN SẢN PHẨM</label>
                    <input required value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  
                  <div className="ap__form-row-2">
                    <div className="ap__form-group">
                      <label>NHÓM SẢN PHẨM</label>
                      <select required value={formData.tempParentId || ''} onChange={e => {
                        setFormData({ ...formData, tempParentId: e.target.value, categoryId: '', categoryInfo: { ...formData.categoryInfo, parentName: '' } as any })
                      }}>
                        <option value="">Chọn nhóm...</option>
                        {categories.map(cat => (
                          <option key={cat._id} value={cat._id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="ap__form-group">
                      <label>KIỂU DÁNG</label>
                      <select required disabled={!formData.tempParentId} value={formData.categoryId || ''} onChange={e => {
                        const catId = e.target.value
                        let selectedCat = undefined
                        let parentName = ''
                        const parentCat = categories.find(c => c._id === formData.tempParentId)
                        if (parentCat) {
                          selectedCat = parentCat.children?.find(ch => ch._id === catId)
                          parentName = parentCat.name
                        }
                        
                        setFormData({
                          ...formData,
                          categoryId: catId,
                          categoryInfo: {
                            ...(formData.categoryInfo || {}),
                            name: selectedCat?.name || '',
                            slug: selectedCat?.slug || '',
                            parentName
                          }
                        })
                      }}>
                        <option value="">Chọn kiểu dáng...</option>
                        {(() => {
                          const parentCat = categories.find(c => c._id === formData.tempParentId)
                          return parentCat?.children?.map(child => {
                            const displayName = child.name.startsWith(parentCat.name + ' - ')
                              ? child.name.replace(parentCat.name + ' - ', '')
                              : child.name
                            return (
                              <option key={child._id} value={child._id}>{displayName}</option>
                            )
                          })
                        })()}
                      </select>
                    </div>
                    <div className="ap__form-group">
                      <label>LOẠI GỖ</label>
                      <select required value={formData.categoryInfo?.woodCode || ''} onChange={e => {
                        const wood = WOOD_CHIPS.find(w => w.code === e.target.value)
                        if (wood) {
                          setFormData({
                            ...formData,
                            categoryInfo: {
                              ...(formData.categoryInfo || {}),
                              woodCode: wood.code,
                              woodName: wood.label,
                              woodColorHex: wood.color
                            }
                          })
                        }
                      }}>
                        <option value="">Chọn loại gỗ...</option>
                        {WOOD_CHIPS.map(w => (
                          <option key={w.code} value={w.code}>{w.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="ap__form-group" style={{ marginTop: 24 }}>
                    <label>TRẠNG THÁI HIỂN THỊ</label>
                    <select value={formData.status || 'draft'} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                      <option value="draft">Bản nháp (Chưa bán)</option>
                      <option value="published">Đã đăng (Đang bán)</option>
                    </select>
                  </div>
                </div>

                {/* Right column */}
                <div className="ap__form-col">
                  <div className="ap__variants-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <label style={{ margin: 0 }}>KÍCH THƯỚC & GIÁ (BIẾN THỂ)</label>
                    <button type="button" className="ap__btn-add-variant" onClick={() => {
                      const v = [...(formData.variants || [])]
                      v.push({ sku: 'VAR-' + Date.now().toString(), price: 0, stock: 99, sizeLabel: '', dimensions: { length: 0, width: 0, height: 0 }, isAvailable: true })
                      setFormData({ ...formData, variants: v })
                    }}>
                      + Thêm kích thước
                    </button>
                  </div>

                  <div className="ap__variants-list">
                    {(formData.variants || []).map((variant: any, index: number) => (
                      <div key={index} className="ap__variant-block">
                        <div className="ap__variant-block-header">
                          <span className="ap__variant-index">Kích thước {index + 1}</span>
                          {(formData.variants || []).length > 1 && (
                            <button type="button" className="ap__btn-remove-variant" onClick={() => {
                              const v = [...(formData.variants || [])]
                              v.splice(index, 1)
                              setFormData({ ...formData, variants: v })
                            }}>
                              Xóa
                            </button>
                          )}
                        </div>

                        <div className="ap__form-group">
                          <label>TÊN PHÂN LOẠI (VD: 1m4, Cỡ vừa)</label>
                          <input type="text" placeholder="Để trống nếu chỉ có 1 cỡ" value={variant.sizeLabel || ''} onChange={e => {
                            const v = [...(formData.variants || [])]
                            v[index].sizeLabel = e.target.value
                            setFormData({ ...formData, variants: v })
                          }} />
                        </div>

                        <div className="ap__form-group">
                          <label>KÍCH THƯỚC (DÀI X RỘNG X CAO - CM)</label>
                          <div className="ap__dims-row">
                            {['length', 'width', 'height'].map(dim => {
                              const labelMap = { length: 'Dài', width: 'Rộng', height: 'Cao' }
                              const key = dim as keyof typeof labelMap
                              return (
                                <div key={dim} className="ap__dim-item">
                                  <input
                                    type="number"
                                    placeholder={labelMap[key]}
                                    value={variant.dimensions?.[dim] || ''}
                                    onChange={e => {
                                      const v = [...(formData.variants || [])]
                                      v[index].dimensions = { ...v[index].dimensions, [dim]: Number(e.target.value) }
                                      setFormData({ ...formData, variants: v })
                                    }}
                                  />
                                  <span className="ap__dim-sublabel">{labelMap[key].toUpperCase()}</span>
                                </div>
                              )
                            })}
                          </div>
                        </div>

                        <div className="ap__form-group">
                          <label>GIÁ NIÊM YẾT (VNĐ)</label>
                          <input type="number" required value={variant.price || ''} onChange={e => {
                            const v = [...(formData.variants || [])]
                            v[index].price = Number(e.target.value)
                            setFormData({ ...formData, variants: v })
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="ap__form-group" style={{ marginTop: 24 }}>
                <label>HÌNH ẢNH ĐẠI DIỆN</label>
                {(!formData.images || formData.images.length === 0) ? (
                  <div className="ap__dropzone">
                    <input type="file" accept="image/*" multiple onChange={handleImageUpload} disabled={uploading} className="ap__dropzone-input" />
                    <div className="ap__dropzone-placeholder">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#c59d5f', marginBottom: 8 }}>
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="17 8 12 3 7 8"></polyline>
                        <line x1="12" y1="3" x2="12" y2="15"></line>
                      </svg>
                      <span>Kéo thả hoặc chọn ảnh nghệ thuật</span>
                    </div>
                    {uploading && <div className="ap__dropzone-overlay">Đang tải ảnh...</div>}
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8, flexWrap: 'wrap' }}>
                    {formData.images.map((img: any, idx: number) => (
                      <div key={idx} style={{ position: 'relative', width: 90, height: 90, flexShrink: 0, borderRadius: 6, border: '1px solid #e5dfd5', overflow: 'hidden' }}>
                        <img src={img.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <button
                          type="button"
                          onClick={() => {
                            const newImgs = [...formData.images]
                            newImgs.splice(idx, 1)
                            setFormData({ ...formData, images: newImgs })
                          }}
                          style={{
                            position: 'absolute', top: 4, right: 4, width: 22, height: 22,
                            borderRadius: '50%', background: 'rgba(0,0,0,0.6)', color: 'white',
                            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', fontSize: '0.7rem'
                          }}
                        >✕</button>
                      </div>
                    ))}
                    
                    <div className="ap__dropzone" style={{ width: 90, height: 90, minHeight: 90, flexShrink: 0 }}>
                      <input type="file" accept="image/*" multiple onChange={handleImageUpload} disabled={uploading} className="ap__dropzone-input" />
                      <div className="ap__dropzone-placeholder" style={{ gap: 4 }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#c59d5f' }}>
                          <line x1="12" y1="5" x2="12" y2="19"></line>
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        <span style={{ fontSize: '0.65rem' }}>Thêm ảnh</span>
                      </div>
                      {uploading && <div className="ap__dropzone-overlay" style={{ fontSize: '0.7rem' }}>...</div>}
                    </div>
                  </div>
                )}
              </div>

              <div className="ap__form-group" style={{ marginTop: 24 }}>
                <label>MÔ TẢ NGẮN</label>
                <textarea rows={2} placeholder="Tóm tắt đặc điểm nổi bật..." value={formData.shortDescription || ''} onChange={e => setFormData({ ...formData, shortDescription: e.target.value })} />
              </div>
              <div className="ap__form-group" style={{ marginTop: 24 }}>
                <label>MÔ TẢ CHI TIẾT</label>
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
