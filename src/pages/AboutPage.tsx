import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './AboutPage.css'

const TIMELINE = [
  { year: '1', label: 'Khởi đầu', desc: 'Những sản phẩm gỗ đầu tiên ra đời từ đôi bàn tay của người thợ làng nghề truyền thống' },
  { year: '2', label: 'Vươn tầm',  desc: 'Mở rộng quy mô xưởng sản xuất, đầu tư máy móc hiện đại phục vụ đơn hàng trên toàn quốc' },
  { year: '3', label: 'Đẳng cấp',  desc: 'Hàng trăm mẫu thiết kế cao cấp được sản xuất với tiêu chuẩn khắt khe nhất' },
  { year: '4', label: 'Nối tiếp', desc: 'Đầu tư thế hệ nghệ nhân trẻ, kết hợp truyền thống và công nghệ hiện đại tạo ra sản phẩm đỉnh cao' },
]

const TEAM = [
  {
    name: 'Nghệ nhân Quốc Hiệu',
    role: 'Nhà sáng lập',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',
    desc: 'Đam mê bất tận và dạn dày kinh nghiệm về nghề chạm khắc gỗ truyền thống',
  },
  {
    name: 'Nghệ nhân Minh Tâm',
    role: 'Trưởng xưởng sản xuất',
    img: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80',
    desc: 'Chuyên gia về kỹ thuật chạm trổ tinh xảo, đào tạo hơn 50 thợ thủ công lành nghề',
  },
  {
    name: 'NTK Phan Anh',
    role: 'Nhà thiết kế nội thất',
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
    desc: 'Kết hợp thẩm mỹ hiện đại với hồn gỗ truyền thống, mang lại trải nghiệm sống độc đáo',
  },
]

export default function AboutPage() {
  useEffect(() => { document.title = 'Giới thiệu - Đồ Gỗ Quốc Hiệu' }, [])

  return (
    <div className="about">

      {/* ══ HERO ══ */}
      <section className="about__hero">
        <div className="container about__hero-inner">
          <div className="breadcrumb">
            <a href="/">Trang chủ</a>
            <span className="sep">/</span>
            <span>Giới thiệu</span>
          </div>
          <h1 className="about__hero-h1">Về chúng tôi</h1>
          <p className="about__hero-sub">
            Gìn giữ và phát huy nghề chạm khắc gỗ truyền thống<br/>
            đặc trưng thuần Việt Nam.
          </p>
        </div>
      </section>

      {/* ══ STORY ══ */}
      <section className="about__story">
        <div className="container about__story-grid">
          <div className="about__story-text">
            <h2>Câu chuyện thương hiệu</h2>
            <div className="section-divider" />
            <p>
              Mỗi người lớn lên trong một môi trường nhất định, và câu chuyện của Đồ Gỗ Quốc Hiệu
              bắt đầu từ một làng nghề gỗ truyền thống. Từ đây, từng thớ gỗ từng đường dao
              khắc đều trở thành một phần không thể thiếu của cuộc hành trình ấy và mang tới những
              sản phẩm thấm đậm công sức nghệ nhân yêu nghề.
            </p>
            <p>
              Chúng tôi xây dựng thương hiệu không chỉ là chế tác đồ gỗ đơn thuần. Sứ mệnh của
              chúng tôi là gìn giữ nghề chạm khắc thủ công truyền thống của Việt Nam và phát huy nó
              hiệu quả hơn trong đời sống hiện đại ngày nay và mang lại những sản phẩm ấn tượng cho
              những gia đình Việt.
            </p>
          </div>
          <div className="about__story-img">
            <img
              src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=700&q=80"
              alt="Nghệ nhân chạm khắc gỗ"
            />
          </div>
        </div>
      </section>

      {/* ══ VALUES STRIP ══ */}
      <section className="about__values">
        <div className="container">
          <div className="about__values-grid">
            {[
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 14s2-2 4-2 4 2 4 2 2-2 4-2 4 2 4 2M3 21h18M5 14v7M19 14v7M10 3a2 2 0 1 0 4 0a2 2 0 1 0-4 0z"></path><path d="m11 5 1 2 1-2"></path></svg>, 
                title: 'Uy Tín', 
                desc: 'Xây dựng thương hiệu uy tín vững chắc trong ngành gỗ nghệ thuật' 
              },
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>, 
                title: 'Chất Lượng', 
                desc: 'Mỗi sản phẩm được kiểm tra kỹ lưỡng trước khi đến tay khách hàng' 
              },
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>, 
                title: 'Giao Nhanh', 
                desc: 'Đảm bảo thời gian giao hàng và đóng gói an toàn đến tận nơi' 
              },
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>, 
                title: 'Bảo Hành', 
                desc: 'Bảo hành sản phẩm 5 năm, hỗ trợ bảo dưỡng trọn đời' 
              },
            ].map((v, i) => (
              <div key={i} className="about__value-item">
                <div className="about__value-icon" style={{ color: '#c59d5f' }}>{v.icon}</div>
                <div className="about__value-title">{v.title}</div>
                <div className="about__value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section className="about__stats">
        <div className="container">
          <div className="about__stats-grid">
            {[
              { num: '100%', label: 'Gỗ tự nhiên' },
              { num: '1000+', label: 'Sản phẩm' },
              { num: '500+', label: 'Khách hàng' },
              { num: '5', label: 'Nghệ nhân chính' },
            ].map((s, i) => (
              <div key={i} className="about__stat">
                <div className="about__stat-num">{s.num}</div>
                <div className="about__stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TIMELINE ══ */}
      <section className="about__timeline">
        <div className="container">
          <div className="section-title text-center">
            <h2>Hành Trình Của Chúng Tôi</h2>
          </div>
          <div className="about__timeline-grid">
            {TIMELINE.map((t, i) => (
              <div key={i} className="about__timeline-item">
                <div className="about__timeline-year">{t.year}</div>
                <div className="about__timeline-label">{t.label}</div>
                <div className="about__timeline-desc">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TEAM ══ */}
      <section className="about__team">
        <div className="container">
          <div className="section-title text-center">
            <h2>Đội Ngũ Nghệ Nhân</h2>
            <p>Những con người tâm huyết đứng sau từng sản phẩm</p>
          </div>
          <div className="about__team-grid">
            {TEAM.map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-card__img">
                  <img src={m.img} alt={m.name} />
                </div>
                <div className="team-card__body">
                  <h3 className="team-card__name">{m.name}</h3>
                  <p className="team-card__role">{m.role}</p>
                  <p className="team-card__desc">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="about__cta">
        <div className="container about__cta-inner">
          <h2>Bạn muốn đặt hàng?</h2>
          <p>Liên hệ với chúng tôi để được tư vấn miễn phí và nhận báo giá tốt nhất</p>
          <div className="about__cta-btns">
            <Link to="/lien-he" className="btn btn-accent btn-lg">Đặt ngay</Link>
            <Link to="/san-pham" className="btn btn-outline-light btn-lg">Xem sản phẩm</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
