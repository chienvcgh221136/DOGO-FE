import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { productApi, submitConsultation } from '../services/api'
import { useCart } from '../store/CartContext'
import { IconPhone, IconChat, IconMessenger } from '../components/SvgIcon'
import type { Product, ProductVariant } from '../types'
import './ProductDetailPage.css'

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct]         = useState<Product | null>(null)
  const [loading, setLoading]         = useState(true)
  const [selected, setSelected]       = useState<ProductVariant | null>(null)
  const [activeImg, setActiveImg]     = useState(0)
  const [adding, setAdding]           = useState(false)
  const [added, setAdded]             = useState(false)
  const [showContact, setShowContact] = useState(false)
  const [showDimensions, setShowDimensions] = useState(false)
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next')
  const [lightboxOpen, setLightboxOpen] = useState(false)

  // Consultation form state
  const [consultForm, setConsultForm] = useState({ name: '', phone: '', message: '' })
  const [submittingConsult, setSubmittingConsult] = useState(false)
  const [consultSuccess, setConsultSuccess] = useState(false)
  const [consultError, setConsultError] = useState('')

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    productApi.getBySlug(slug)
      .then(r => {
        const p = r.data.data
        setProduct(p)
        setSelected(p.variants[0] ?? null)
        document.title = `${p.name} - Đồ Gỗ Quốc Hiệu`
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [slug])

  const handleAddToCart = async () => {
    if (!product || !selected) return
    setAdding(true)
    try {
      await addToCart(product._id, selected.sku, 1)
      setAdded(true)
      setTimeout(() => setAdded(false), 2500)
    } finally {
      setAdding(false)
    }
  }

  const handleBuyNow = async () => {
    if (!product || !selected) return
    setAdding(true)
    try {
      await addToCart(product._id, selected.sku, 1)
      navigate('/gio-hang')
    } finally {
      setAdding(false)
    }
  }

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!consultForm.name || !consultForm.phone) return
    setSubmittingConsult(true)
    setConsultError('')
    try {
      await submitConsultation({
        ...consultForm,
        productName: product?.name
      })
      setConsultSuccess(true)
      setConsultForm({ name: '', phone: '', message: '' })
      setTimeout(() => {
        setConsultSuccess(false)
        setShowContact(false)
      }, 3000)
    } catch (err: any) {
      setConsultError(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại sau.')
    } finally {
      setSubmittingConsult(false)
    }
  }

  if (loading) return <div className="page-wrapper"><div className="spinner"/></div>
  if (!product) return (
    <div className="page-wrapper container text-center" style={{paddingTop:80}}>
      <h2>Không tìm thấy sản phẩm</h2>
      <Link to="/san-pham" className="btn btn-outline mt-3">← Quay lại</Link>
    </div>
  )

  const stockClass: Record<string,string> = {
    in_stock: 'stock--in', low_stock: 'stock--low', out_of_stock: 'stock--out'
  }
  const stockLabel: Record<string,string> = {
    in_stock: 'Còn hàng', low_stock: 'Sắp hết', out_of_stock: 'Hết hàng'
  }

  const hasDimensions = product.variants.some(v =>
    v.dimensions && (v.dimensions.length || v.dimensions.width || v.dimensions.height)
  )

  return (
    <div className="pdp page-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Trang chủ</Link>
          <span className="sep">/</span>
          {product.categoryInfo?.parentName && (
            <>
              <Link to={`/san-pham`}>
                {product.categoryInfo.parentName}
              </Link>
              <span className="sep">/</span>
            </>
          )}
          {product.categoryInfo?.name && (
            <>
              <Link to={`/san-pham`}>
                {product.categoryInfo.name.startsWith((product.categoryInfo.parentName || '') + ' - ') 
                  ? product.categoryInfo.name.replace((product.categoryInfo.parentName || '') + ' - ', '') 
                  : product.categoryInfo.name}
              </Link>
              <span className="sep">/</span>
            </>
          )}
          <span>{product.name}</span>
        </nav>

        <div className="pdp__grid">
          {/* ── Gallery ── */}
          <div className="pdp__gallery">
            <div className="pdp__gallery-main">
              {product.images.length > 0 ? (
                <>
                  <img
                    key={activeImg}
                    src={product.images[activeImg]?.url}
                    alt={product.name}
                    className={`slide-${slideDirection}`}
                    onClick={() => setLightboxOpen(true)}
                    style={{ cursor: 'zoom-in' }}
                  />
                  {product.images.length > 1 && (
                    <>
                      <button className="pdp__gallery-nav prev" onClick={() => {
                        setSlideDirection('prev')
                        setActiveImg(p => p === 0 ? product.images.length - 1 : p - 1)
                      }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                      </button>
                      <button className="pdp__gallery-nav next" onClick={() => {
                        setSlideDirection('next')
                        setActiveImg(p => p === product.images.length - 1 ? 0 : p + 1)
                      }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                      </button>
                    </>
                  )}
                </>
              ) : (
                <div className="pdp__gallery-placeholder">🪵</div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="pdp__gallery-thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    className={`pdp__thumb ${i === activeImg ? 'active' : ''}`}
                    onClick={() => {
                      setSlideDirection(i > activeImg ? 'next' : 'prev')
                      setActiveImg(i)
                    }}
                  >
                    <img src={img.url} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ── */}
          <div className="pdp__info">
            {/* Category tag */}
            {product.categoryInfo && (
              <div className="pdp__cat-tag">
                <span
                  className="pdp__wood-dot"
                  style={{ background: product.categoryInfo.woodColorHex }}
                />
                <span>{product.categoryInfo.woodName}</span>
                {product.categoryInfo.parentName && (
                  <span className="pdp__cat-sep">• {product.categoryInfo.parentName}</span>
                )}
                {product.categoryInfo.name && (
                  <span className="pdp__cat-sep">• {product.categoryInfo.name.startsWith(product.categoryInfo.parentName + ' - ') ? product.categoryInfo.name.replace(product.categoryInfo.parentName + ' - ', '') : product.categoryInfo.name}</span>
                )}
              </div>
            )}

            <h1 className="pdp__name">{product.name}</h1>
            {product.shortDescription && (
              <p className="pdp__short">{product.shortDescription}</p>
            )}

            {/* Variant selector — CARDS style */}
            {product.variants.length > 0 && (
              <div className="pdp__variants">
                <p className="pdp__variants-label">Chọn kích thước</p>
                <div className="variant-cards">
                  {product.variants.map(v => (
                    <button
                      key={v.sku}
                      className={`vcard${selected?.sku === v.sku ? ' active' : ''}${!v.isAvailable ? ' disabled' : ''}`}
                      onClick={() => v.isAvailable && setSelected(v)}
                      disabled={!v.isAvailable}
                    >
                      {selected?.sku === v.sku && (
                        <span className="vcard__check">✓</span>
                      )}
                      <div className="vcard__label">{v.sizeLabel || v.title}</div>
                      {v.dimensions && (v.dimensions.length || v.dimensions.width) && (
                        <div className="vcard__dims">
                          {v.dimensions.length}×{v.dimensions.width}
                          {v.dimensions.height ? `×${v.dimensions.height}` : ''} cm
                        </div>
                      )}
                      <div className="vcard__price">{fmt(v.price)}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Dimensions accordion */}
            {hasDimensions && (
              <div className="pdp__accordion">
                <button
                  className="pdp__accordion-btn"
                  onClick={() => setShowDimensions(p => !p)}
                >
                  <span>Thông số kỹ thuật chi tiết</span>
                  <svg className={`pdp__accordion-icon${showDimensions ? ' open' : ''}`}
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                {showDimensions && (
                  <div className="pdp__dims-table">
                    <table>
                      <thead>
                        <tr>
                          <th>Biến thể</th>
                          <th>Dài (cm)</th>
                          <th>Rộng (cm)</th>
                          <th>Cao (cm)</th>
                          <th>Sâu (cm)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {product.variants.map(v => (
                          <tr key={v.sku} className={selected?.sku === v.sku ? 'active-row' : ''}>
                            <td><strong>{v.sizeLabel || v.title}</strong></td>
                            <td>{v.dimensions?.length || '—'}</td>
                            <td>{v.dimensions?.width || '—'}</td>
                            <td>{v.dimensions?.height || '—'}</td>
                            <td>{v.dimensions?.depth || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Price row */}
            {selected && (
              <div className="pdp__price-row">
                <div className="pdp__price">{fmt(selected.price)}</div>
                {selected.compareAtPrice && selected.compareAtPrice > selected.price && (
                  <div className="pdp__price-compare">{fmt(selected.compareAtPrice)}</div>
                )}
                <span className={`pdp__stock ${stockClass[selected.stockStatus]}`}>
                  {stockLabel[selected.stockStatus]}
                </span>
              </div>
            )}

            {/* Actions */}
            <div className="pdp__actions">
              <button
                className={`btn btn-outline btn-lg${added ? ' btn--added' : ''}`}
                onClick={handleAddToCart}
                disabled={adding || !selected}
                style={{flex:1}}
              >
                {added ? '✓ Đã thêm' : adding ? 'Đang thêm...' : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 001.95 1.61h9.72a2 2 0 001.95-1.61L23 6H6"/>
                    </svg>
                    Thêm vào giỏ
                  </>
                )}
              </button>
              <button
                className="btn btn-primary btn-lg"
                onClick={handleBuyNow}
                disabled={adding || !selected}
                style={{flex:1}}
              >
                Mua ngay
              </button>
            </div>
            
            <button
              className="btn btn-outline btn-lg"
              onClick={() => setShowContact(true)}
              style={{ width: '100%', marginTop: '12px', borderStyle: 'dashed' }}
            >
              Cần tư vấn thêm? Nhấn vào đây
            </button>

            {/* Custom order note */}
            {product.isCustomOrder && (
              <div className="pdp__custom-note">
                <div className="pdp__custom-note__header">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <strong>Thiết kế riêng theo yêu cầu</strong>
                </div>
                <p>Quý khách có thể yêu cầu thay đổi kích thước, loại gỗ (Gỗ Gụ, Mun, Gỗ Trắc) hoặc hoa văn điêu khắc khác nào.</p>
                <button className="pdp__custom-note__link" onClick={() => setShowContact(true)}>
                  Liên hệ tư vấn nghệ nhân →
                </button>
              </div>
            )}

            {/* Product description */}
            {product.description && (
              <div className="pdp__desc" style={{ whiteSpace: 'pre-wrap' }}>
                <div dangerouslySetInnerHTML={{ __html: product.description }} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContact && (
        <div className="contact-modal-overlay" onClick={() => setShowContact(false)}>
          <div className="contact-modal" onClick={e => e.stopPropagation()}>
            <button className="contact-modal__close" onClick={() => setShowContact(false)}>✕</button>
            <h3>Yêu cầu tư vấn</h3>
            
            {consultSuccess ? (
              <div className="contact-modal__success">
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>✅</div>
                <h4>Gửi yêu cầu thành công!</h4>
                <p>Cảm ơn quý khách. Đồ Gỗ Quốc Hiệu sẽ liên hệ lại trong thời gian sớm nhất.</p>
              </div>
            ) : (
              <>
                <p>Vui lòng để lại thông tin, nghệ nhân sẽ gọi lại tư vấn chi tiết cho quý khách:</p>
                {consultError && <div className="alert alert-error" style={{ marginBottom: 15, padding: 10, fontSize: '0.85rem' }}>{consultError}</div>}
                
                <form className="contact-modal__form" onSubmit={handleConsultSubmit}>
                  <div className="form-group">
                    <input type="text" placeholder="Họ và tên của quý khách *" required value={consultForm.name} onChange={e => setConsultForm({...consultForm, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <input type="tel" placeholder="Số điện thoại *" required value={consultForm.phone} onChange={e => setConsultForm({...consultForm, phone: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <textarea rows={3} placeholder="Lời nhắn (Yêu cầu kích thước, màu sắc...)" value={consultForm.message} onChange={e => setConsultForm({...consultForm, message: e.target.value})}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submittingConsult}>
                    {submittingConsult ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'}
                  </button>
                </form>

                <div className="contact-modal__divider"><span>HOẶC LIÊN HỆ TRỰC TIẾP</span></div>

                <div className="contact-modal__options" style={{ marginTop: 0 }}>
                  <a href="tel:0792704172" className="contact-option">
                    <span><IconPhone size={22}/></span>
                    <div><strong>Gọi điện</strong><small>0792.704.172</small></div>
                  </a>
                  <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer" className="contact-option">
                    <span><IconChat size={22}/></span>
                    <div><strong>Zalo</strong><small>0792.704.172</small></div>
                  </a>
                  <a href="https://m.me/dogoquochieu" target="_blank" rel="noreferrer" className="contact-option">
                    <span><IconMessenger size={22}/></span>
                    <div><strong>Messenger</strong><small>Nhắn tin Facebook</small></div>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      {/* Lightbox Modal */}
      {lightboxOpen && product.images.length > 0 && (
        <div className="pdp__lightbox" onClick={() => setLightboxOpen(false)}>
          <button className="pdp__lightbox-close" onClick={() => setLightboxOpen(false)}>×</button>
          <img
            key={activeImg}
            src={product.images[activeImg]?.url}
            alt={product.name}
            className={`slide-${slideDirection}`}
            onClick={(e) => e.stopPropagation()}
          />
          
          {product.images.length > 1 && (
            <>
              <button className="pdp__lightbox-nav prev" onClick={(e) => {
                e.stopPropagation()
                setSlideDirection('prev')
                setActiveImg(p => p === 0 ? product.images.length - 1 : p - 1)
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button className="pdp__lightbox-nav next" onClick={(e) => {
                e.stopPropagation()
                setSlideDirection('next')
                setActiveImg(p => p === product.images.length - 1 ? 0 : p + 1)
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </>
          )}
        </div>
      )}

    </div>
  )
}
