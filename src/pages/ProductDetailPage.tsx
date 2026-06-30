import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { productApi } from '../services/api'
import { useCart } from '../store/CartContext'
import { IconPhone, IconChat, IconMessenger } from '../components/SvgIcon'
import type { Product, ProductVariant } from '../types'
import './ProductDetailPage.css'

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { addToCart } = useCart()

  const [product, setProduct]         = useState<Product | null>(null)
  const [loading, setLoading]         = useState(true)
  const [selected, setSelected]       = useState<ProductVariant | null>(null)
  const [activeImg, setActiveImg]     = useState(0)
  const [adding, setAdding]           = useState(false)
  const [added, setAdded]             = useState(false)
  const [showContact, setShowContact] = useState(false)
  const [showDimensions, setShowDimensions] = useState(false)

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
          <span>{product.name}</span>
        </nav>

        <div className="pdp__grid">
          {/* ── Gallery ── */}
          <div className="pdp__gallery">
            <div className="pdp__gallery-main">
              {product.images.length > 0 ? (
                <img src={product.images[activeImg]?.url} alt={product.name} />
              ) : (
                <div className="pdp__gallery-placeholder">🪵</div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="pdp__thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    className={`pdp__thumb${i === activeImg ? ' active' : ''}`}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img.url} alt={img.alt || `Ảnh ${i+1}`} />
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
                  <span className="pdp__cat-sep">— {product.categoryInfo.parentName}</span>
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
                {added ? '✓ Đã thêm!' : adding ? 'Đang thêm...' : (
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
                onClick={() => setShowContact(true)}
                style={{flex:1}}
              >
                Đặt hàng ngay
              </button>
            </div>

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
              <div className="pdp__desc">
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
            <h3>Đặt hàng / Tư vấn</h3>
            <p>Liên hệ với chúng tôi để đặt hàng và nhận báo giá tốt nhất:</p>
            <div className="contact-modal__options">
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
          </div>
        </div>
      )}
    </div>
  )
}
