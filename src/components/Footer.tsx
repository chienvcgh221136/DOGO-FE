import { Link } from 'react-router-dom'
import ChatWidget from './ChatWidget'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container footer__grid">

          {/* Col 1 — Brand */}
          <div className="footer__brand">
            <div className="footer__logo">Đồ Gỗ Quốc Hiệu</div>
            <p className="footer__desc">
              Gìn giữ tinh hoa làng nghề đồ gỗ mỹ nghệ truyền thống. Mỗi sản phẩm là một câu chuyện về tâm huyết và sự hoàn mỹ.
            </p>
            <div className="footer__socials">
              <a href="https://www.facebook.com/nguyen.huy.hieu.300072" target="_blank" rel="noreferrer" className="footer__social" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer" className="footer__social" aria-label="Zalo">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontSize="18" fontWeight="bold" fontFamily="sans-serif" fill="currentColor">Z</text>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 — Liên kết nhanh */}
          <div className="footer__col">
            <h4 className="footer__col-title">Liên kết nhanh</h4>
            <ul className="footer__links">
              <li><Link to="/">Trang chủ</Link></li>
              <li><Link to="/san-pham">Sản phẩm</Link></li>
              <li><Link to="/tin-tuc">Tin tức</Link></li>
              <li><Link to="/gioi-thieu">Giới thiệu</Link></li>
              <li><Link to="/lien-he">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Col 3 — Hỗ trợ */}
          <div className="footer__col">
            <h4 className="footer__col-title">Hỗ trợ</h4>
            <ul className="footer__links">
              <li><Link to="/lien-he">Custom Order</Link></li>
              <li><a href="#">Bảo hành trọn đời</a></li>
              <li><a href="#">Vận chuyển toàn quốc</a></li>
              <li><Link to="/lien-he">Tư vấn thiết kế</Link></li>
            </ul>
          </div>

          {/* Col 4 — Newsletter */}
          <div className="footer__col">
            <h4 className="footer__col-title">Đăng ký nhận tin</h4>
            <p className="footer__newsletter-desc">
              Nhận thông tin về các mẫu thiết kế mới và chương trình ưu đãi.
            </p>
            <div className="footer__newsletter">
              <input type="email" placeholder="Email của bạn" className="footer__newsletter-input" />
              <button className="footer__newsletter-btn" aria-label="Đăng ký">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
            <div className="footer__contact-info">
              <div className="footer__contact-item">
                <img src="/icons/contact-phone.png" alt="Phone" className="footer__icon" />
                <a href="tel:0792704172">0792.704.172</a>
              </div>
              <div className="footer__contact-item">
                <img src="/icons/contact-email.png" alt="Email" className="footer__icon" />
                <a href="mailto:Dogoxuanay4920@gmail.com">Dogoxuanay4920@gmail.com</a>
              </div>
              <div className="footer__contact-item">
                <img src="/icons/contact-location.png" alt="Location" className="footer__icon" />
                <a href="https://www.google.com/maps/place/%C4%91%E1%BB%93+g%E1%BB%97+qu%E1%BB%91c+hi%E1%BB%87u/@20.2384488,106.2539941,17z/data=!3m1!4b1!4m6!3m5!1s0x313609f5045cf297:0xa39c5c6e7ae8fff7!8m2!3d20.2384488!4d106.2539941!16s%2Fg%2F11kskytt7v!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer">Đội 6, Xóm 32, Hải Anh, Ninh Bình, Vietnam</a>
              </div>
              <div className="footer__contact-item">
                <img src="/icons/contact-clock.png" alt="Time" className="footer__icon" />
                <span>Phục vụ 24/24h (Hàng ngày)</span>
              </div>
              <div className="footer__contact-item">
                <img src="/icons/contact-grid.png" alt="Grid" className="footer__icon" />
                <Link to="/san-pham">Khám phá sản phẩm</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} Đồ Gỗ Quốc Hiệu. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <span>·</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Floating contact */}
      <div className="float-stack">
        <a href="tel:0792704172" className="float-btn float-btn--phone pulse-animation" title="Gọi ngay">
          <span className="float-btn__tooltip">0792.704.172</span>
          <svg viewBox="0 0 512 512" fill="currentColor">
            <path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/>
          </svg>
        </a>
        <a href="https://www.facebook.com/nguyen.huy.hieu.300072" target="_blank" rel="noreferrer" className="float-btn float-btn--fb" title="Facebook">
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg" alt="Facebook" />
        </a>
        <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer" className="float-btn float-btn--zalo" title="Chat Zalo">
          <img src="https://page.widget.zalo.me/static/images/2.0/Logo.svg" alt="Zalo" />
        </a>
        <ChatWidget />
      </div>
    </footer>
  )
}
