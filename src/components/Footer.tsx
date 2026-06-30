import { Link } from 'react-router-dom'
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
              Hơn 30 năm gìn giữ tinh hoa làng nghề đồ gỗ mỹ nghệ truyền thống.
              Mỗi sản phẩm là một câu chuyện về tâm huyết và sự hoàn mỹ.
            </p>
            <div className="footer__socials">
              <a href="https://www.facebook.com/nguyen.huy.hieu.300072" target="_blank" rel="noreferrer" className="footer__social" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer" className="footer__social" aria-label="Zalo">
                <svg width="18" height="18" viewBox="0 0 32 32" fill="currentColor">
                  <rect width="32" height="32" rx="6" fill="none" />
                  <text x="4" y="24" fontSize="18" fontWeight="bold">Z</text>
                </svg>
              </a>
              <a href="mailto:mocdonggiao@gmail.com" className="footer__social" aria-label="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.83 19.79 19.79 0 01.07 1.18 2 2 0 012.07 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
                </svg>
                <a href="tel:0792704172">0792.704.172</a>
              </div>
              <div className="footer__contact-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
                <span>Làng nghề Đồng Giao, Hải Dương</span>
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
        <a href="tel:0792704172" className="float-btn float-btn--phone" title="Gọi ngay">
          <svg viewBox="0 0 512 512" fill="currentColor">
            <path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/>
          </svg>
        </a>
        <a href="https://www.facebook.com/nguyen.huy.hieu.300072" target="_blank" rel="noreferrer" className="float-btn float-btn--fb" title="Facebook">
          f
        </a>
        <a href="https://zalo.me/0792704172" target="_blank" rel="noreferrer" className="float-btn float-btn--zalo" title="Chat Zalo">
          <svg viewBox="-2 -2 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21.5 11.2c0-5.3-4.9-9.6-11-9.6S-.5 5.9-.5 11.2c0 3.1 1.7 5.9 4.3 7.7-.2 1.9-1.5 4.3-1.6 4.4-.1.3.1.5.3.6.1.1.3.1.5 0 2.6-1.5 4.8-2.3 5.4-2.5 1 .3 2.1.4 3.2.4 6 0 11-4.3 11-9.6z" fill="currentColor"/>
            <path d="M7.7 13.5v-1c0-.4-.3-.6-.6-.6H5.4v-1.1h2v-.7H4.7v4h3v-.6zM11.6 10.1v3.4h-.7v-3.4h.7zm-1 3.5c0 .3-.3.6-.6.6h-.8c-.4 0-.6-.3-.6-.6v-3.4h-.7v3.4c0 .8.6 1.3 1.3 1.3h.8c.8 0 1.3-.6 1.3-1.3v-3.4h-.7v3.4zm2.8 0c0 .3-.3.6-.6.6h-.8c-.4 0-.6-.3-.6-.6v-3.4h-.7v3.4c0 .8.6 1.3 1.3 1.3h.8c.8 0 1.3-.6 1.3-1.3v-3.4h-.7v3.4zm3.1-2h-.8c-.3 0-.5.2-.5.5v1.4c0 .3.2.5.5.5h.8c.3 0 .5-.2.5-.5v-1.4c0-.3-.2-.5-.5-.5zm.5 1.9c0 .7-.6 1.2-1.3 1.2h-.8c-.7 0-1.3-.6-1.3-1.2v-1.4c0-.7.6-1.2 1.3-1.2h.8c.7 0 1.3.6 1.3 1.2v1.4z" fill="#0068ff"/>
          </svg>
        </a>
      </div>
    </footer>
  )
}
