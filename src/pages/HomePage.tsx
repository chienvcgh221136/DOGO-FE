import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productApi, categoryApi } from '../services/api'
import type { Product, Category } from '../types'
import ProductCard from '../components/ProductCard'
import './HomePage.css'

const WOOD_MATERIALS = [
  { name: 'Gỗ Gụ', code: 'GU', color: '#211512', desc: 'Gỗ quý hiếm, vân gỗ tinh tế, bền đẹp theo thời gian' },
  { name: 'Gỗ Hương', code: 'HUONG', color: '#8F3114', desc: 'Hương thơm tự nhiên, màu sắc ấm áp, cao quý' },
  { name: 'Gỗ Gõ', code: 'GO', color: '#D29557', desc: 'Cứng chắc, chịu lực tốt, phù hợp đồ nội thất lớn' },
]

const HERO_IMAGES = [
  '/hero/hero-8.jpg',

  '/hero/hero-7.jpg',
  '/hero/hero-6.jpg',
  '/hero/hero-5.jpg',
  '/hero/hero-4.jpg',
  '/hero/hero-3.jpg',
  '/hero/hero-2.jpg',
  '/hero/hero-1.jpg'
]

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    Promise.all([
      productApi.getFeatured().then(r => setFeatured(r.data.data ?? [])),
      categoryApi.getTree().then(r => setCategories(r.data.data ?? [])),
    ]).finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_IMAGES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="home">

      {/* ══ HERO ══════════════════════════════════════ */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__slider" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {HERO_IMAGES.map((src, i) => (
              <div key={i} className="hero__img" style={{ backgroundImage: `url('${src}')` }} />
            ))}
          </div>
        </div>
        <div className="hero__overlay" />
        <div className="hero__content container">
          <p className="hero__eyebrow">Thương hiệu uy tín · Tinh hoa làng nghề</p>
          <h1 className="hero__title">Đồ Gỗ<br />Quốc Hiệu</h1>
          <p className="hero__sub">Tinh hoa gỗ Việt · Nét đẹp truyền thống</p>
          <div className="hero__actions">
            <Link to="/san-pham" className="btn btn-light btn-lg">Xem sản phẩm</Link>
            <a href="tel:0792704172" className="btn btn-outline-light btn-lg">Gọi tư vấn ngay</a>
          </div>
        </div>

        {/* Indicators */}
        <div className="hero__indicators">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              className={`hero__dot ${i === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ══ FEATURES ══════════════════════════════════ */}
      <section className="features">
        <div className="container features__grid">
          {[
            { icon: <img src="/icons/feature-wood.png" alt="Wood" style={{ width: 42, height: 42, objectFit: 'contain' }} />, title: 'Gỗ tự nhiên nguyên khối', sub: 'Gỗ Gụ, Hương, Gõ chính hãng' },
            { icon: <img src="/icons/feature-carved.png" alt="Carved" style={{ width: 42, height: 42, objectFit: 'contain' }} />, title: 'Chạm khắc thủ công', sub: 'Nghệ nhân dày dạn kinh nghiệm' },
            { icon: <img src="/icons/feature-delivery.png" alt="Delivery" style={{ width: 42, height: 42, objectFit: 'contain' }} />, title: 'Giao hàng toàn quốc', sub: 'Đóng gói cẩn thận, an toàn' },
            { icon: <img src="/icons/feature-custom.png" alt="Custom" style={{ width: 42, height: 42, objectFit: 'contain' }} />, title: 'Đặt theo yêu cầu', sub: 'Thiết kế riêng theo số đo' },
          ].map((f, i) => (
            <div key={i} className="features__item">
              <div className="features__icon">{f.icon}</div>
              <div className="features__title">{f.title}</div>
              <div className="features__sub">{f.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ FEATURED PRODUCTS ══════════════════════════ */}
      <section className="section-products">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Tuyển chọn</p>
              <h2>Sản phẩm nổi bật</h2>
            </div>
            <Link to="/san-pham" className="section-link">Xem tất cả →</Link>
          </div>
          {loading ? (
            <div className="spinner" />
          ) : (
            <div className="grid grid-4">
              {featured.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* ══ CATEGORIES ════════════════════════════════ */}
      <section className="section-categories">
        <div className="container">
          <div className="section-title text-center">
            <p className="section-label" style={{ textAlign: 'center' }}>Khám phá</p>
            <h2>Danh mục sản phẩm</h2>
          </div>
          <div className="cats-grid">
            {categories.slice(0, 3).map((cat, i) => (
              <Link
                key={cat._id}
                to={`/san-pham?parentCode=${cat.code}`}
                className="cat-card"
                style={{
                  backgroundImage: `url(${cat.code === 'TU_CHE' ? '/tu-che.jpg' :
                      cat.code === 'SAP' ? '/sap.jpg' :
                        cat.code === 'GIUONG' ? '/giuong.jpg' :
                          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600'
                    })`
                }}
              >
                <div className="cat-card__overlay" />
                <div className="cat-card__body">
                  <h3 className="cat-card__name">{cat.name}</h3>
                  {cat.children && cat.children.length > 0 && (
                    <p className="cat-card__count">{cat.children.length} kiểu dáng</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WOOD MATERIALS ════════════════════════════ */}
      <section className="section-wood">
        <div className="container">
          <div className="section-title text-center" style={{ color: 'var(--color-cream)' }}>
            <p className="section-label" style={{ textAlign: 'center', color: 'var(--color-accent)' }}>Nguyên liệu trân quý</p>
            <h2 style={{ color: 'var(--color-cream)' }}>Chất liệu gỗ tự nhiên nguyên khối</h2>
            <p style={{ color: 'rgba(245,239,230,.55)', maxWidth: 540, margin: '12px auto 0' }}>
              Chúng tôi chỉ sử dụng những loại gỗ quý hiếm, được khai thác và chế tác theo quy trình nghiêm ngặt
            </p>
          </div>
          <div className="wood-grid">
            {WOOD_MATERIALS.map((w, i) => (
              <Link to={`/san-pham?woodCode=${w.code}`} key={i} className="wood-card">
                <div className="wood-card__swatch" style={{ background: w.color }} />
                <div className="wood-card__info">
                  <div className="wood-card__name">{w.name}</div>
                  <div className="wood-card__desc">{w.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ═══════════════════════════════════════ */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2>Bạn cần tư vấn sản phẩm?</h2>
            <p>Đội ngũ nghệ nhân giàu kinh nghiệm sẵn sàng hỗ trợ bạn chọn lựa và thiết kế sản phẩm phù hợp nhất.</p>
          </div>
          <div className="cta-actions">
            <a href="tel:0792704172" className="btn btn-dark btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.83 19.79 19.79 0 01.07 1.18 2 2 0 012.07 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
              </svg>
              0792.704.172
            </a>
            <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer" className="btn btn-outline btn-lg">
              Chat Zalo
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}

const CAT_IMAGES = [
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
  'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600',
  'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600',
]
