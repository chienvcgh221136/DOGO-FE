import { useEffect, useState } from 'react'
import { adminApi } from '../../services/api'
import type { Post, PostStatus } from '../../types'
import Pagination from '../../components/Pagination'

export default function AdminPostsPage() {
  const [posts, setPosts]     = useState<Post[]>([])
  const [total, setTotal]     = useState(0)
  const [page, setPage]       = useState(1)
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState<Partial<Post>>({})
  const [saving, setSaving] = useState(false)
  const LIMIT = 10

  const fetchPosts = () => {
    setLoading(true)
    adminApi.posts.getAll({ page, limit: LIMIT } as any)
      .then(r => { setPosts(r.data.data ?? []); setTotal(r.data.pagination?.total ?? 0) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchPosts() }, [page])

  const toggleStatus = async (id: string, current: PostStatus) => {
    const next: PostStatus = current === 'published' ? 'draft' : 'published'
    await adminApi.posts.update(id, { status: next })
    fetchPosts()
  }

  const deletePost = async (id: string, title: string) => {
    if (!confirm(`Xóa bài viết "${title}"?`)) return
    await adminApi.posts.delete(id)
    fetchPosts()
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (formData._id) {
        await adminApi.posts.update(formData._id, formData)
      } else {
        await adminApi.posts.create(formData)
      }
      setShowModal(false)
      fetchPosts()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra')
    } finally {
      setSaving(false)
    }
  }

  const openEdit = (post: Post) => {
    setFormData(post)
    setShowModal(true)
  }

  const openAdd = () => {
    setFormData({ title: '', excerpt: '', content: '', thumbnailUrl: '', categoryTag: 'kien-thuc' })
    setShowModal(true)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem' }}>Bài viết</h1>
          <p className="text-muted">{total} bài viết</p>
        </div>
        <button onClick={openAdd} style={{ padding: '8px 16px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: 6, fontWeight: 600, cursor: 'pointer' }}>
          + Thêm bài viết mới
        </button>
      </div>

      {loading ? <div className="spinner" /> : posts.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">📝</div><h3>Chưa có bài viết</h3></div>
      ) : (
        <div style={{ background: 'white', borderRadius: 8, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
          {posts.map(post => (
            <div key={post._id} style={{ display: 'flex', gap: 16, padding: 16, borderBottom: '1px solid var(--color-border)', alignItems: 'center' }}>
              <div style={{ width: 60, height: 60, borderRadius: 6, overflow: 'hidden', background: 'var(--color-cream-dk)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                {post.thumbnailUrl ? <img src={post.thumbnailUrl} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '📰'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{post.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                  {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('vi-VN') : 'Chưa đăng'}
                  {' · '}👁 {post.viewCount}
                </div>
              </div>
              <button
                onClick={() => toggleStatus(post._id, post.status)}
                style={{
                  padding: '4px 12px', borderRadius: 100, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.78rem',
                  background: post.status === 'published' ? '#d4edda' : '#e2e3e5',
                  color: post.status === 'published' ? '#155724' : '#6c757d',
                }}
              >
                {post.status === 'published' ? '✓ Đã đăng' : '◌ Nháp'}
              </button>
              <button onClick={() => openEdit(post)} style={{ padding: '6px 10px', background: 'var(--color-cream-dk)', borderRadius: 4, border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>✏️</button>
              <a href={`/tin-tuc/${post.slug}`} target="_blank" rel="noreferrer" style={{ padding: '6px 10px', background: 'var(--color-cream-dk)', borderRadius: 4, fontSize: '0.85rem' }}>👁</a>
              <button onClick={() => deletePost(post._id, post.title)} style={{ padding: '6px 10px', background: '#fde8e8', borderRadius: 4, border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>🗑</button>
            </div>
          ))}
          {total > LIMIT && (
            <div style={{ padding: '16px', borderTop: '1px solid var(--color-border)' }}>
              <Pagination
                page={page}
                pages={Math.ceil(total / LIMIT)}
                total={total}
                onPage={(p: number) => setPage(p)}
              />
            </div>
          )}
        </div>
      )}

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: 24, borderRadius: 8, width: '100%', maxWidth: 600, maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 style={{ marginBottom: 16 }}>{formData._id ? 'Sửa bài viết' : 'Thêm bài viết mới'}</h2>
            <form onSubmit={handleSave}>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label className="form-label">Tiêu đề</label>
                <input className="form-control" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: 4 }} />
              </div>
              {formData._id && (
                <div className="form-group" style={{ marginBottom: 12 }}>
                  <label className="form-label">Slug (ID bài viết)</label>
                  <input className="form-control" value={formData.slug || ''} onChange={e => setFormData({...formData, slug: e.target.value})} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: 4 }} />
                </div>
              )}
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label className="form-label">Ảnh đại diện (URL)</label>
                <input className="form-control" value={formData.thumbnailUrl || ''} onChange={e => setFormData({...formData, thumbnailUrl: e.target.value})} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: 4 }} />
              </div>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label className="form-label">Danh mục (Tag)</label>
                <input className="form-control" value={formData.categoryTag || ''} onChange={e => setFormData({...formData, categoryTag: e.target.value})} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: 4 }} />
              </div>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label className="form-label">Mô tả ngắn</label>
                <textarea className="form-control" rows={3} value={formData.excerpt || ''} onChange={e => setFormData({...formData, excerpt: e.target.value})} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: 4 }} />
              </div>
              <div className="form-group" style={{ marginBottom: 20 }}>
                <label className="form-label">Nội dung chi tiết (HTML)</label>
                <textarea className="form-control" rows={8} value={formData.content || ''} onChange={e => setFormData({...formData, content: e.target.value})} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: 4 }} />
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{ padding: '8px 16px', border: '1px solid #ccc', background: 'white', borderRadius: 4, cursor: 'pointer' }}>Hủy</button>
                <button type="submit" disabled={saving} style={{ padding: '8px 16px', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
                  {saving ? 'Đang lưu...' : 'Lưu bài viết'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
