import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { postApi } from '../services/api'
import type { Post } from '../types'
import './PostDetailPage.css'

export default function PostDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost]       = useState<Post | null>(null)
  const [related, setRelated] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    postApi.getBySlug(slug)
      .then(r => {
        const p = r.data.data
        setPost(p)
        document.title = `${p.title} - Đồ Gỗ Quốc Hiệu`
      })
      .catch(() => setPost(null))
      .finally(() => setLoading(false))

    // Load recent posts as "related"
    postApi.getAll({ limit: 3 })
      .then(r => setRelated(r.data.data ?? []))
      .catch(() => {})
  }, [slug])

  if (loading) return <div className="page-wrapper"><div className="spinner"/></div>
  if (!post) return (
    <div className="page-wrapper container text-center" style={{paddingTop:80}}>
      <h2>Không tìm thấy bài viết</h2>
      <Link to="/tin-tuc" className="btn btn-outline mt-3">← Quay lại</Link>
    </div>
  )

  const dateStr = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
    : ''

  const filteredRelated = related.filter(r => r.slug !== slug).slice(0, 3)

  return (
    <div className="post-detail page-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Trang chủ</Link>
          <span className="sep">/</span>
          <Link to="/tin-tuc">Tin tức</Link>
          <span className="sep">/</span>
          <span>{post.title}</span>
        </nav>

        <div className="post-detail__layout">
          {/* ── Article ── */}
          <article className="post-article">
            {/* Hero image */}
            {post.thumbnailUrl && (
              <div className="post-article__hero">
                <img src={post.thumbnailUrl} alt={post.title} />
              </div>
            )}

            {/* Title */}
            <h1 className="post-article__title">{post.title}</h1>

            {/* Meta */}
            <div className="post-article__meta">
              {dateStr && (
                <div className="post-meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {dateStr}
                </div>
              )}
              {post.adminName && (
                <div className="post-meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                  {post.adminName}
                </div>
              )}
              {post.viewCount !== undefined && (
                <div className="post-meta-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                  {post.viewCount} lượt xem
                </div>
              )}
              {/* Share */}
              <div className="post-share">
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noreferrer" className="post-share__btn" title="Chia sẻ Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="post-article__excerpt">{post.excerpt}</p>
            )}

            {/* Content */}
            <div
              className="post-article__content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Back button */}
            <div className="post-article__back">
              <Link to="/tin-tuc" className="btn btn-outline btn-sm">
                ← Quay lại TIN TỨC
              </Link>
            </div>
          </article>

          {/* ── Sidebar ── */}
          <aside className="post-sidebar">
            <div className="post-sidebar__section">
              <div className="post-sidebar__title">Bài viết mới nhất</div>
              <div className="post-sidebar__list">
                {filteredRelated.map(r => (
                  <Link key={r._id} to={`/tin-tuc/${r.slug}`} className="post-sidebar__item">
                    {r.thumbnailUrl && (
                      <div className="post-sidebar__img">
                        <img src={r.thumbnailUrl} alt={r.title} />
                      </div>
                    )}
                    <div>
                      <div className="post-sidebar__item-title">{r.title}</div>
                      <div className="post-sidebar__item-date">
                        {r.publishedAt
                          ? new Date(r.publishedAt).toLocaleDateString('vi-VN')
                          : ''}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related posts */}
      {filteredRelated.length > 0 && (
        <div className="post-related">
          <div className="container">
            <p className="section-label">Đọc thêm</p>
            <h2 className="post-related__title">Bài viết liên quan</h2>
            <div className="post-related__grid">
              {filteredRelated.map(r => (
                <Link key={r._id} to={`/tin-tuc/${r.slug}`} className="post-related-card">
                  {r.thumbnailUrl && (
                    <div className="post-related-card__img">
                      <img src={r.thumbnailUrl} alt={r.title} />
                    </div>
                  )}
                  <div className="post-related-card__body">
                    <p className="post-related-card__date">
                      {r.publishedAt ? new Date(r.publishedAt).toLocaleDateString('vi-VN') : ''}
                    </p>
                    <h3 className="post-related-card__title">{r.title}</h3>
                    <p className="post-related-card__excerpt">{r.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
