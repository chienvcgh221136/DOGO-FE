import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { postApi } from '../services/api'
import Pagination from '../components/Pagination'
import type { Post } from '../types'
import './PostListPage.css'

export default function PostListPage() {
  const [posts, setPosts]       = useState<Post[]>([])
  const [total, setTotal]       = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading]   = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get('page') ?? '1')
  const LIMIT = 10 // 1 featured + 9 grid

  useEffect(() => {
    document.title = 'Tin tức - Đồ Gỗ Quốc Hiệu'
    setLoading(true)
    postApi.getAll({ limit: LIMIT, page })
      .then(r => {
        setPosts(r.data.data ?? [])
        if (r.data.pagination) {
          setTotal(r.data.pagination.total)
          setTotalPages(r.data.pagination.pages)
        }
      })
      .finally(() => setLoading(false))
  }, [page])

  const featured = page === 1 ? posts[0] : null
  const grid = page === 1 ? posts.slice(1) : posts

  const fmtDate = (d: string | null) =>
    d ? new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''

  return (
    <div className="post-list page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Trang chủ</a>
            <span className="sep">/</span>
            <span>Tin tức</span>
          </div>
          <h1>Tin tức &amp; Kiến thức</h1>
          <p>Chia sẻ kiến thức về gỗ, chăm sóc đồ gỗ và xu hướng nội thất truyền thống kết hợp hiện đại.</p>
        </div>
      </div>

      <div className="container post-list__body">
        {loading ? (
          <div className="spinner" />
        ) : posts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>Chưa có bài viết</h3>
          </div>
        ) : (
          <>
            {/* Featured post — only page 1 */}
            {featured && (
              <Link to={`/tin-tuc/${featured.slug}`} className="post-featured">
                <div className="post-featured__img">
                  {featured.thumbnailUrl
                    ? <img src={featured.thumbnailUrl} alt={featured.title} />
                    : <div className="post-img-placeholder">📰</div>
                  }
                </div>
                <div className="post-featured__body">
                  {featured.publishedAt && (
                    <div className="post-featured__date-badge">{fmtDate(featured.publishedAt)}</div>
                  )}
                  <h2 className="post-featured__title">{featured.title}</h2>
                  <p className="post-featured__excerpt">{featured.excerpt}</p>
                  <div className="post-featured__meta">
                    {featured.viewCount !== undefined && (
                      <span className="post-meta-views">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                        </svg>
                        {featured.viewCount.toLocaleString()}
                      </span>
                    )}
                    {featured.adminName && <span>· {featured.adminName}</span>}
                  </div>
                  <span className="post-featured__read">Đọc thêm →</span>
                </div>
              </Link>
            )}

            {/* Grid */}
            {grid.length > 0 && (
              <div className="post-grid">
                {grid.map(p => (
                  <Link key={p._id} to={`/tin-tuc/${p.slug}`} className="post-card">
                    <div className="post-card__img">
                      {p.thumbnailUrl
                        ? <img src={p.thumbnailUrl} alt={p.title} loading="lazy" />
                        : <div className="post-img-placeholder">📰</div>
                      }
                    </div>
                    <div className="post-card__body">
                      <div className="post-card__meta-row">
                        <p className="post-card__date">{fmtDate(p.publishedAt)}</p>
                        {p.viewCount !== undefined && (
                          <span className="post-card__views">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                            </svg>
                            {p.viewCount?.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <h3 className="post-card__title">{p.title}</h3>
                      <p className="post-card__excerpt">{p.excerpt}</p>
                      <span className="post-card__read">Đọc tiếp →</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                page={page}
                pages={totalPages}
                total={total}
                onPage={p => {
                  const next = new URLSearchParams()
                  next.set('page', String(p))
                  setSearchParams(next)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
