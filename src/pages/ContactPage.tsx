import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { orderApi } from '../services/api'
import { IconCheckCircle } from '../components/SvgIcon'
import './ContactPage.css'

export default function ContactPage() {
  useEffect(() => { document.title = 'Liên hệ – Đồ Gỗ Quốc Hiệu' }, [])

  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors]   = useState<Record<string,string>>({})

  const validate = () => {
    const e: Record<string,string> = {}
    if (!form.name.trim())  e.name  = 'Vui lòng nhập họ tên'
    if (!form.phone.trim()) e.phone = 'Vui lòng nhập số điện thoại'
    return e
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const noteParts = []
      if (form.email) noteParts.push(`[Email: ${form.email}]`)
      if (form.message) noteParts.push(form.message)
      
      await orderApi.create({
        name: form.name,
        phone: form.phone,
        address: '',
        note: noteParts.join('\n') || 'Yêu cầu tư vấn chung',
      })
      setSent(true)
    } catch (err) {
      console.error(err)
      alert('Có lỗi xảy ra, vui lòng thử lại sau!')
    } finally {
      setLoading(false)
    }
  }

  const setField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    setErrors(er => { const n = { ...er }; delete n[k]; return n })
  }

  return (
    <div className="cp">

      {/* ── Hero ── */}
      <section className="cp__hero">
        <div className="container cp__hero-inner">
          <p className="cp__eyebrow">Hỗ trợ · Tư vấn · Đặt hàng</p>
          <h1>Liên hệ với chúng tôi</h1>
          <p className="cp__hero-sub">
            Chúng tôi luôn sẵn sàng lắng nghe và chế tác những tác phẩm nghệ thuật từ gỗ<br/>
            dành riêng cho không gian của bạn.
          </p>
        </div>
      </section>

      {/* ── Info strip ── */}
      <div className="cp__strip-wrap">
        <div className="container">
          <div className="cp__strip">
            {[
              {
                icon: <img src="/icons/contact-phone.png" alt="Phone" style={{ width: 26, height: 26, objectFit: 'contain' }} />,
                bg: 'rgba(60, 42, 33, 0.04)', color: 'var(--color-primary)',
                label: 'ĐIỆN THOẠI', value: '0792.704.172', sub: 'Hotline 24/7',
                href: 'tel:0792704172',
              },
              {
                icon: <img src="/icons/contact-location.png" alt="Location" style={{ width: 26, height: 26, objectFit: 'contain' }} />,
                bg: 'rgba(60, 42, 33, 0.04)', color: 'var(--color-primary)',
                label: 'ĐỊA CHỈ', value: 'Đội 6, Xóm 32, Hải Anh, Ninh Bình', sub: 'Vietnam',
                href: 'https://www.google.com/maps/place/%C4%91%E1%BB%93+g%E1%BB%97+qu%E1%BB%91c+hi%E1%BB%87u/@20.2384488,106.2539941,17z/data=!3m1!4b1!4m6!3m5!1s0x313609f5045cf297:0xa39c5c6e7ae8fff7!8m2!3d20.2384488!4d106.2539941!16s%2Fg%2F11kskytt7v!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D',
              },
              {
                icon: <img src="/icons/contact-email.png" alt="Email" style={{ width: 26, height: 26, objectFit: 'contain' }} />,
                bg: 'rgba(60, 42, 33, 0.04)', color: 'var(--color-primary)',
                label: 'EMAIL', value: 'Dogoxuanay4920@gmail.com', sub: 'Phản hồi trong 24h',
                href: 'mailto:Dogoxuanay4920@gmail.com',
              },
              {
                icon: <img src="/icons/contact-clock.png" alt="Clock" style={{ width: 26, height: 26, objectFit: 'contain' }} />,
                bg: 'rgba(60, 42, 33, 0.04)', color: 'var(--color-primary)',
                label: 'GIỜ LÀM VIỆC', value: '24/24h', sub: 'Hàng ngày',
                href: undefined,
              },
            ].map((item, i) => (
              <a
                key={i}
                className="cp__strip-item"
                href={item.href}
                target={item.href?.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{ cursor: item.href ? 'pointer' : 'default' }}
              >
                <span className="cp__strip-icon" style={{ background: item.bg, color: item.color }}>
                  {item.icon}
                </span>
                <div className="cp__strip-label">{item.label}</div>
                <div className="cp__strip-value">{item.value}</div>
                <div className="cp__strip-sub">{item.sub}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Body: form + map ── */}
      <div className="cp__body">
        <div className="container cp__body-grid">

          {/* Form card */}
          <div className="cp__form-card">
            {sent ? (
              <div className="cp__success">
                <div className="cp__success-icon" style={{ display: 'flex', justifyContent: 'center', color: '#2E7D32', marginBottom: 16 }}>
                  <IconCheckCircle size={64} />
                </div>
                <h3>Gửi thành công!</h3>
                <p>Chúng tôi sẽ liên hệ lại trong vòng <strong>24 giờ</strong> làm việc.</p>
                <div className="cp__success-actions">
                  <button className="btn btn-outline" onClick={() => { setSent(false); setForm({ name: '', phone: '', email: '', message: '' }) }}>
                    Gửi thêm
                  </button>
                  <a href="tel:0987654321" className="btn btn-primary">📞 Gọi ngay</a>
                </div>
              </div>
            ) : (
              <>
                <h2 className="cp__form-title">Gửi yêu cầu tư vấn</h2>
                <p className="cp__form-sub">
                  Hãy để lại thông tin, đội ngũ kiến trúc sư của chúng tôi sẽ liên hệ lại ngay để tư vấn cho bạn.
                </p>

                <form onSubmit={handleSubmit} noValidate className="cp__form">
                  <div className="cp__row">
                    <div className={`cp__field${errors.name ? ' cp__field--err' : ''}`}>
                      <label>Họ và tên <span className="cp__req">*</span></label>
                      <input placeholder="Nguyễn Văn A" value={form.name} onChange={setField('name')} />
                      {errors.name && <span className="cp__err-msg">{errors.name}</span>}
                    </div>
                    <div className={`cp__field${errors.phone ? ' cp__field--err' : ''}`}>
                      <label>Số điện thoại <span className="cp__req">*</span></label>
                      <input placeholder="09xx xxx xxx" value={form.phone} onChange={setField('phone')} />
                      {errors.phone && <span className="cp__err-msg">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="cp__field">
                    <label>Email</label>
                    <input type="email" placeholder="email@example.com" value={form.email} onChange={setField('email')} />
                  </div>

                  <div className="cp__field">
                    <label>Nội dung yêu cầu</label>
                    <textarea
                      rows={4}
                      placeholder="Hãy mô tả mong muốn của bạn về sản phẩm..."
                      value={form.message}
                      onChange={setField('message')}
                    />
                  </div>

                  <button type="submit" className="cp__submit" disabled={loading}>
                    {loading ? 'Đang gửi...' : 'Gửi yêu cầu ngay'}
                  </button>
                </form>

                <div className="cp__divider"><span>Hoặc liên hệ trực tiếp</span></div>

                <div className="cp__quick">
                  <a href="tel:0987654321" className="cp__quick-btn cp__quick-btn--call">
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.83 19.79 19.79 0 01.07 1.18 2 2 0 012.07 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                    </svg>
                    Gọi điện thoại
                  </a>
                  <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer" className="cp__quick-btn cp__quick-btn--zalo">
                    <svg width="16" height="16" viewBox="0 0 32 32" fill="currentColor"><text x="3" y="24" fontSize="22" fontWeight="bold">Z</text></svg>
                    Nhắn Zalo
                  </a>
                  <a href="mailto:Dogoxuanay4920@gmail.com" className="cp__quick-btn cp__quick-btn--mail">
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                    Gửi Email
                  </a>
                  <a href="https://www.google.com/maps/place/%C4%91%E1%BB%93+g%E1%BB%97+qu%E1%BB%91c+hi%E1%BB%87u/@20.2384488,106.2539941,17z/data=!3m1!4b1!4m6!3m5!1s0x313609f5045cf297:0xa39c5c6e7ae8fff7!8m2!3d20.2384488!4d106.2539941!16s%2Fg%2F11kskytt7v!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer" className="cp__quick-btn cp__quick-btn--map">
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    Google Maps
                  </a>
                </div>
              </>
            )}
          </div>

          {/* Map */}
          <div className="cp__map-col">
            <div className="cp__map-wrap">
              <iframe
                title="Bản đồ Đồ Gỗ Quốc Hiệu"
                src="https://maps.google.com/maps?q=20.2384488,106.2539941&hl=vi&z=17&output=embed"
                width="100%" height="100%"
                style={{ border: 0 }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}
