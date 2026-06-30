import { Link } from 'react-router-dom'
import type { Product } from '../types'
import './ProductCard.css'

interface Props { product: Product }

const fmt = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

export default function ProductCard({ product }: Props) {
  const primaryImage = product.images.find(i => i.isPrimary) ?? product.images[0]
  const minPrice = product.variants.length
    ? Math.min(...product.variants.map(v => v.price))
    : 0

  return (
    <Link to={`/san-pham/${product.slug}`} className="pcard">
      <div className="pcard__img-wrap">
        {primaryImage ? (
          <img
            src={primaryImage.url}
            alt={primaryImage.alt || product.name}
            className="pcard__img"
            loading="lazy"
          />
        ) : (
          <div className="pcard__img-placeholder">🪵</div>
        )}
        <div className="pcard__badges">
          {product.isFeatured && (
            <span className="pcard__badge pcard__badge--featured">Nổi bật</span>
          )}
          {product.isCustomOrder && (
            <span className="pcard__badge pcard__badge--custom">Đặt theo yêu cầu</span>
          )}
        </div>
      </div>

      <div className="pcard__body">
        {product.categoryInfo && (
          <div className="pcard__wood">
            <span
              className="pcard__wood-dot"
              style={{ background: product.categoryInfo.woodColorHex }}
            />
            <span className="pcard__wood-name">{product.categoryInfo.woodName}</span>
          </div>
        )}
        <h3 className="pcard__name">{product.name}</h3>
        <p className="pcard__desc">{product.shortDescription}</p>
        <div className="pcard__footer">
          <div className="pcard__price">
            {product.variants.length > 1 ? 'Từ ' : ''}
            {fmt(minPrice)}
          </div>
        </div>
      </div>
    </Link>
  )
}
