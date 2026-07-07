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

      {/* ══ INTRODUCTION ══ */}
      <section className="section-intro">
        <div className="container">
          
          {/* Block 1 */}
          <div className="intro-block">
            <div className="intro-content">
              <p className="intro-subtitle">ĐÔI NÉT VỀ CHÚNG TÔI</p>
              <h2 className="intro-title">Làng nghề mộc Hải Minh</h2>
              <div className="intro-text">
                <p>Nằm yên bình tại huyện Hải Hậu, tỉnh Nam Định, làng nghề Hải Minh từ lâu đã được mệnh danh là "chiếc nôi" của nghệ thuật chế tác đồ gỗ thủ công mỹ nghệ và đồ gỗ giả cổ. Không ồn ào như những khu công nghiệp hiện đại, nhịp sống ở Hải Minh gắn liền với tiếng đục, tiếng gõ, tiếng cưa và mùi thơm ngai ngái của các loại gỗ quý. Qua hàng trăm năm phát triển theo truyền thống "cha truyền con nối", những khối gỗ mộc mạc, vô tri qua đôi bàn tay tài hoa của người thợ Hải Minh đã được thổi hồn, trở thành những tác phẩm nghệ thuật tinh xảo, mang đậm dấu ấn văn hóa và lịch sử Việt Nam.</p>
                <a 
                  href="https://vietnam.vnanet.vn/vietnamese/tin-tuc/lang-do-go-hai-minh-221443.html" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn btn-outline" 
                  style={{ marginTop: '12px' }}
                >
                  Đọc thêm trên Báo ảnh Việt Nam →
                </a>
              </div>
            </div>
            <div className="intro-image">
              <img src="/intro1.jpg" alt="Làng nghề mộc Hải Minh" />
            </div>
          </div>

          {/* Block 2 */}
          <div className="intro-block reverse">
            <div className="intro-content">
              <p className="intro-subtitle">LÀNG NGHỀ HẢI MINH</p>
              <h2 className="intro-title">Có Những Thế Mạnh Gì?</h2>
              <div className="intro-text">
                <p><strong>- Kỹ thuật đục chạm và khảm trai ốc đỉnh cao:</strong> Điểm khác biệt lớn nhất làm nên thương hiệu Hải Minh chính là nghệ thuật đục chạm thủ công (đục kênh bong) vô cùng sắc nét và kỹ thuật khảm trai, khảm ốc tinh xảo. Những mảnh vỏ trai, vỏ ốc được cưa cắt mỏng như sợi tóc, ghép lại thành những bức tranh phong thủy, tích cổ sinh động trên mặt gỗ mà không để lại vết gợn.</p>
                <p><strong>- Chất lượng vật liệu trường tồn với thời gian:</strong> Làng nghề tuyệt đối khắt khe trong khâu tuyển chọn nguyên liệu. Các sản phẩm chủ yếu được chế tác từ các dòng gỗ quý, có độ bền cao, không mối mọt và vân gỗ đẹp như: gỗ gụ, gỗ hương, gỗ gõ đỏ, gỗ mun... Gỗ được xử lý kỹ lưỡng trước khi chế tác để đảm bảo độ ổn định khi sử dụng trong nhiều điều kiện thời tiết.</p>
                <p><strong>- Đa dạng phong cách, đáp ứng mọi không gian:</strong> Không chỉ giữ gìn những tinh hoa cổ truyền với các sản phẩm kinh điển như sập gụ, tủ chè, trường kỷ, án gian thờ..., thợ mộc Hải Minh còn không ngừng sáng tạo, cập nhật để chế tác ra những dòng sản phẩm nội thất tân cổ điển sang trọng, phù hợp với các không gian kiến trúc biệt thự, nhà phố hiện đại.</p>
                <p><strong>- Đội ngũ nghệ nhân tâm huyết:</strong> Thế mạnh cốt lõi của làng nghề là nguồn nhân lực chất lượng cao. Từ những nghệ nhân lão làng với hàng chục năm kinh nghiệm đến thế hệ thợ trẻ nhiệt huyết, tất cả đều làm việc với sự tỉ mỉ, kiên nhẫn và lòng tự hào sâu sắc về nghề truyền thống của quê hương.</p>
              </div>
            </div>
            <div className="intro-image">
              <img src="/intro-2.jpg" alt="Thế mạnh của Làng nghề" />
            </div>
          </div>

          {/* Block 3 */}
          <div className="intro-block">
            <div className="intro-content">
              <p className="intro-subtitle">THÔNG ĐIỆP TỪ CHÚNG TÔI!</p>
              <h2 className="intro-title">Giữ gìn tinh hoa văn hóa Việt – Kiến tạo không gian sống đẳng cấp</h2>
              <div className="intro-text">
                <p><strong>- Sự cam kết về chất lượng và cái Tâm làm nghề:</strong> Mỗi sản phẩm ra đời từ Hải Minh không chỉ là một món đồ nội thất vô tri, mà là một tác phẩm nghệ thuật chứa đựng mồ hôi, công sức và tâm huyết của người thợ. Làng nghề cam kết mang đến những sản phẩm thật, chất lượng thật, xứng đáng với giá trị mà khách hàng trao gửi.</p>
                <p><strong>- Mang hồn cốt truyền thống vào nhịp sống hiện đại:</strong> Làng nghề mong muốn làm cầu nối đưa những nét đẹp văn hóa, sự tinh tế của mỹ thuật cổ truyền vào không gian sống của mỗi gia đình Việt Nam và vươn tầm quốc tế. Dù bạn ở trong một ngôi nhà gỗ truyền thống hay một căn biệt thự hiện đại, đồ gỗ Hải Minh luôn biết cách tạo ra sự sang trọng, ấm cúng và khẳng định vị thế của gia chủ.</p>
                <p><strong>- Đồng hành cùng thời gian:</strong> Mua đồ gỗ Hải Minh là một sự đầu tư cho tương lai. Thông điệp mà làng nghề luôn tự hào khẳng định là: Giá trị của sản phẩm sẽ không bị bào mòn bởi thời gian, mà trái lại, đồ gỗ thủ công càng dùng lâu sẽ càng lên nước, càng bóng bẩy và càng gia tăng giá trị. Món đồ hôm nay bạn dùng sẽ là một kỷ vật quý giá truyền lại cho thế hệ mai sau.</p>
              </div>
            </div>
            <div className="intro-image">
              <img src="/intro3.jpg" alt="Thông điệp từ Làng nghề" />
            </div>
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
