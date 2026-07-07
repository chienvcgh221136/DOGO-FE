import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Pagination from '../components/Pagination'
import { productApi, categoryApi } from '../services/api'
import type { Product, Category } from '../types'
import './ProductListPage.css'

interface PaginationInfo { total: number; page: number; pages: number }

const WOOD_CHIPS = [
  { label: 'Gỗ Gụ',    code: 'GU',    color: '#211512' },
  { label: 'Gỗ Hương', code: 'HUONG', color: '#8F3114' },
  { label: 'Gỗ Gõ',    code: 'GO',    color: '#D29557' },
]

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts]     = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [pagination, setPagination] = useState<PaginationInfo>({ total: 0, page: 1, pages: 1 })
  const [loading, setLoading]       = useState(true)
  const [sort, setSort]             = useState('newest')
  const [expandedCats, setExpandedCats] = useState<Set<string>>(new Set())
  const [viewMode, setViewMode]     = useState<'grid' | 'list'>('grid')

  const categoryId = searchParams.get('categoryId') ?? ''
  const parentCode = searchParams.get('parentCode') ?? ''
  const woodCode   = searchParams.get('woodCode') ?? ''
  const page       = Number(searchParams.get('page') ?? '1')

  useEffect(() => {
    document.title = 'Sản phẩm - Đồ Gỗ Quốc Hiệu'
    categoryApi.getTree().then(r => {
      const cats = r.data.data ?? []
      setCategories(cats)
      // Only expand the active category if provided in URL, otherwise collapse all
      const toExpand = new Set<string>()
      const activeCat = cats.find((c: Category) => c.code === parentCode)
      if (activeCat) toExpand.add(activeCat._id)
      setExpandedCats(toExpand)
    }).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    const params: Record<string, string | number> = { page, limit: 10 }
    if (sort) params.sort = sort
    if (categoryId) params.categoryId = categoryId
    if (parentCode) params.categoryCode = parentCode
    if (woodCode) params.woodCode = woodCode
    productApi.getAll(params)
      .then(r => {
        setProducts(r.data.data ?? [])
        if (r.data.pagination) setPagination(r.data.pagination)
      })
      .finally(() => setLoading(false))
  }, [categoryId, parentCode, woodCode, page, sort])

  const setFilter = (key: string, val: string) => {
    const next = new URLSearchParams()
    if (val) next.set(key, val)
    next.set('page', '1')
    setSearchParams(next)
  }

  const toggleCat = (id: string) => {
    setExpandedCats(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="plp page-wrapper">
      {/* Page header */}
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Trang chủ</a>
            <span className="sep">/</span>
            <span>Sản phẩm</span>
          </div>
          <h1>Sản phẩm Đồ Gỗ</h1>
          <p>Khám phá bộ sưu tập nội thất cao cấp từ gỗ tự nhiên, được chế tác bởi bàn tay của những nghệ nhân dày dạn kinh nghiệm tại làng nghề truyền thống</p>
        </div>
      </div>

      <div className="container plp__body">
        {/* ── Sidebar ── */}
        <aside className="plp__sidebar">

          {/* Category filter */}
          <div className="sidebar-section">
            <div className="sidebar-section__title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
                <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
              </svg>
              Danh mục
            </div>

            <div className="sidebar-scrollable row-filters">
              <button
                className={`filter-pill ${!categoryId && !parentCode ? ' active' : ''}`}
                onClick={() => setSearchParams({ page: '1' })}
              >
                Tất cả sản phẩm
              </button>

              {categories.map(parent => (
                <div key={parent._id} className="sidebar-group filter-dropdown-wrapper">
                  <div className={`filter-pill sidebar-parent${parentCode === parent.code ? ' active' : ''}`}>
                    <button
                      className="sidebar-parent__text"
                      onClick={() => {
                        setFilter('parentCode', parent.code)
                        setExpandedCats(new Set())
                      }}
                    >
                      {parent.name}
                    </button>
                    <button
                      className="sidebar-parent__toggle"
                      onClick={() => toggleCat(parent._id)}
                    >
                      <svg
                        className={`sidebar-arrow${expandedCats.has(parent._id) ? ' open' : ''}`}
                        width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      >
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>
                  </div>
                  
                  {expandedCats.has(parent._id) && parent.children && parent.children.length > 0 && (
                    <div className="filter-dropdown-menu">
                      {parent.children.map(child => (
                        <button
                          key={child._id}
                          className={`filter-dropdown-item ${categoryId === child._id ? ' active' : ''}`}
                          onClick={() => {
                            setFilter('categoryId', child._id)
                            setExpandedCats(new Set())
                          }}
                        >
                          {child.name.startsWith(parent.name + ' - ') ? child.name.replace(parent.name + ' - ', '') : child.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Wood material chips */}
          <div className="sidebar-section">
            <div className="sidebar-section__title">Chất liệu gỗ</div>
            <div className="wood-chips">
              {WOOD_CHIPS.map(w => (
                <button
                  key={w.code}
                  className={`wood-chip${woodCode === w.code ? ' active' : ''}`}
                  onClick={() => {
                    const next = new URLSearchParams(searchParams)
                    if (woodCode === w.code) next.delete('woodCode')
                    else next.set('woodCode', w.code)
                    next.set('page', '1')
                    setSearchParams(next)
                  }}
                >
                  <span className="wood-chip__dot" style={{background: w.color}}/>
                  {w.label}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* ── Main ── */}
        <div className="plp__main">
          {/* Toolbar */}
          <div className="plp__toolbar">
            <span className="plp__count">
              Hiển thị <strong>{products.length}</strong> trên <strong>{pagination.total}</strong> sản phẩm
            </span>
            <div className="plp__toolbar-right">
              <div className="plp__sort">
                <span>Sắp xếp:</span>
                <select value={sort} onChange={e => setSort(e.target.value)} className="plp__sort-select">
                  <option value="newest">Mới nhất</option>
                  <option value="price_asc">Giá tăng dần</option>
                  <option value="price_desc">Giá giảm dần</option>
                </select>
              </div>
              <div className="plp__view-toggle">
                <button 
                  className={`plp__view-btn ${viewMode === 'grid' ? 'active' : ''}`} 
                  title="Dạng lưới"
                  onClick={() => setViewMode('grid')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
                  </svg>
                </button>
                <button 
                  className={`plp__view-btn ${viewMode === 'list' ? 'active' : ''}`} 
                  title="Dạng danh sách"
                  onClick={() => setViewMode('list')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
                    <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Product grid */}
          {loading ? (
            <div className="plp__loading">Đang tải sản phẩm...</div>
          ) : products.length === 0 ? (
            <div className="plp__empty">
              <h3>Không tìm thấy sản phẩm</h3>
              <p>Thử thay đổi bộ lọc hoặc xem tất cả sản phẩm</p>
              <button className="btn btn-outline mt-3" onClick={() => setSearchParams({ page: '1' })}>
                Xem tất cả
              </button>
            </div>
          ) : (
            <div className={`plp__grid ${viewMode === 'list' ? 'plp__grid--list' : ''}`}>
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <Pagination
              page={pagination.page}
              pages={pagination.pages}
              total={pagination.total}
              onPage={(p: number) => {
                const next = new URLSearchParams(searchParams)
                next.set('page', String(p))
                setSearchParams(next)
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
