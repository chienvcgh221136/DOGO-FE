import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { postApi } from '../services/api'
import Pagination from '../components/Pagination'
import type { Post } from '../types'
import './PostListPage.css'

export default function PostListPage() {
  const [featuredPosts, setFeaturedPosts] = useState<Post[]>([])
  const [regularPosts, setRegularPosts] = useState<Post[]>([])
  const [total, setTotal]       = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading]   = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get('page') ?? '1')
  const LIMIT = 12

  useEffect(() => {
    document.title = 'Tin tức - Đồ Gỗ Quốc Hiệu'
    setLoading(true)
    
    if (page === 1) {
      Promise.all([
        postApi.getAll({ limit: 4, isFeatured: true } as any),
        postApi.getAll({ limit: LIMIT, page, isFeatured: false } as any)
      ]).then(([featRes, regRes]) => {
        setFeaturedPosts(featRes.data.data ?? [])
        setRegularPosts(regRes.data.data ?? [])
        setTotal(regRes.data.pagination?.total ?? 0)
        setTotalPages(regRes.data.pagination?.pages ?? 1)
      }).finally(() => setLoading(false))
    } else {
      postApi.getAll({ limit: LIMIT, page, isFeatured: false } as any)
        .then(regRes => {
          setFeaturedPosts([])
          setRegularPosts(regRes.data.data ?? [])
          setTotal(regRes.data.pagination?.total ?? 0)
          setTotalPages(regRes.data.pagination?.pages ?? 1)
        })
        .finally(() => setLoading(false))
    }
  }, [page])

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
        ) : (featuredPosts.length === 0 && regularPosts.length === 0) ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>Chưa có bài viết</h3>
          </div>
        ) : (
          <>
            {/* Featured posts — only page 1 */}
            {featuredPosts.length > 0 && (
              <div style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: 24, borderBottom: '2px solid var(--color-primary)', paddingBottom: 8, display: 'inline-block' }}>Bài viết nổi bật</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                  {featuredPosts.map(featured => (
                    <Link key={featured._id} to={`/tin-tuc/${featured.slug}`} className="post-card" style={{ display: 'flex', flexDirection: 'column', borderRadius: 8, overflow: 'hidden', border: '1px solid #eee' }}>
                      <div style={{ height: 240, overflow: 'hidden' }}>
                        {featured.thumbnailUrl
                          ? <img src={featured.thumbnailUrl} alt={featured.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          : <div className="post-img-placeholder" style={{ width: '100%', height: '100%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>📰</div>
                        }
                      </div>
                      <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: 8 }}>
                          {featured.publishedAt && fmtDate(featured.publishedAt)}
                          <span style={{ color: '#f5a623', marginLeft: 8 }}>⭐ Nổi bật</span>
                        </div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: 12, flex: 1 }}>{featured.title}</h3>
                        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{featured.excerpt}</p>
                        <span style={{ color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.9rem' }}>Đọc thêm →</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Grid */}
            {regularPosts.length > 0 && (
              <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: 24, borderBottom: '2px solid var(--color-primary)', paddingBottom: 8, display: 'inline-block' }}>Tin tức mới nhất</h2>
                <div className="post-grid">
                  {regularPosts.map(p => (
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
