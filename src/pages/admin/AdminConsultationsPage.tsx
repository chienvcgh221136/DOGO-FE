import { useEffect, useState } from 'react'
import { getConsultations, updateConsultationStatus, deleteConsultation } from '../../services/api'
import Pagination from '../../components/Pagination'
import './AdminConsultationsPage.css'

export default function AdminConsultationsPage() {
  const [consultations, setConsultations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState<string>('')
  
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const LIMIT = 10

  const fetchConsultations = async () => {
    setLoading(true)
    try {
      const params: Record<string, string | number> = { page, limit: LIMIT }
      if (filterStatus) params.status = filterStatus
      
      const res = await getConsultations(params)
      setConsultations(res.data || [])
      setTotal(res.pagination?.total || 0)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchConsultations()
  }, [page, filterStatus])

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await updateConsultationStatus(id, newStatus)
      setConsultations(prev => prev.map(c => c._id === id ? { ...c, status: newStatus } : c))
    } catch (err) {
      alert('Lỗi cập nhật trạng thái')
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Xóa yêu cầu tư vấn này?')) return
    try {
      await deleteConsultation(id)
      setConsultations(prev => prev.filter(c => c._id !== id))
    } catch (err) {
      alert('Lỗi xóa yêu cầu')
    }
  }

  const statusMap: any = {
    'pending': { label: 'Chờ tư vấn', class: 'status-pending' },
    'contacted': { label: 'Đã liên hệ', class: 'status-contacted' },
    'completed': { label: 'Hoàn thành', class: 'status-completed' }
  }

  if (loading) return <div className="spinner" />

  return (
    <div className="admin-consultations">
      <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Yêu cầu tư vấn</h1>
        <select 
          style={{ padding: '8px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', outline: 'none' }}
          value={filterStatus}
          onChange={e => { setFilterStatus(e.target.value); setPage(1) }}
        >
          <option value="">Tất cả trạng thái</option>
          <option value="pending">Chờ tư vấn</option>
          <option value="contacted">Đã liên hệ</option>
          <option value="completed">Hoàn thành</option>
        </select>
      </div>

      <div className="table-responsive">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Khách hàng</th>
              <th>Sản phẩm quan tâm</th>
              <th>Lời nhắn</th>
              <th>Ngày gửi</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {consultations.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '30px' }}>Chưa có yêu cầu tư vấn nào</td>
              </tr>
            ) : (
              consultations.map(c => (
                <tr key={c._id}>
                  <td>
                    <div style={{ fontWeight: 'bold' }}>{c.name}</div>
                    <div style={{ color: 'var(--color-text-muted)' }}>{c.phone}</div>
                  </td>
                  <td>{c.productName || <span style={{ color: '#999' }}>Không rõ</span>}</td>
                  <td style={{ maxWidth: 300, whiteSpace: 'normal' }}>{c.message}</td>
                  <td>{new Date(c.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td>
                    <select
                      className={`status-select ${statusMap[c.status].class}`}
                      value={c.status}
                      onChange={e => handleStatusChange(c._id, e.target.value)}
                    >
                      <option value="pending">Chờ tư vấn</option>
                      <option value="contacted">Đã liên hệ</option>
                      <option value="completed">Hoàn thành</option>
                    </select>
                  </td>
                  <td>
                    <button className="btn btn-outline" style={{ padding: '4px 8px', fontSize: '0.8rem', color: 'red', borderColor: 'red' }} onClick={() => handleDelete(c._id)}>Xóa</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {total > LIMIT && (
        <div style={{ marginTop: 24 }}>
          <Pagination
            page={page}
            pages={Math.ceil(total / LIMIT)}
            total={total}
            onPage={p => setPage(p)}
          />
        </div>
      )}
    </div>
  )
}
