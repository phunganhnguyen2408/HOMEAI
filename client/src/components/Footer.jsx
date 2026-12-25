import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUp,
    ArrowUpRight,
    Clock,
    House,
    Mail,
    MapPin,
    Phone,
    Send,
    ShieldCheck,
    Sparkles,
    Truck,
} from "lucide-react";
import "../styles/footer.css";

function Footer() {
    const [newsletterEmail, setNewsletterEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (event) => {
        event.preventDefault();
        if (!newsletterEmail.trim()) return;
        setSubscribed(true);
        setNewsletterEmail("");
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="homeai-footer">
            {/* Dải lời kêu gọi hành động */}
            <div className="footer-cta-strip">
                <div className="footer-container footer-cta-inner">
                    <div className="footer-cta-text">
                        <span className="footer-cta-eyebrow">
                            <Sparkles size={14} /> HOMEAI SMART INTERIOR
                        </span>
                        <h2>Sẵn sàng kiến tạo không gian sống mang dấu ấn riêng?</h2>
                        <p>
                            Trải nghiệm trợ lý thiết kế AI miễn phí hoặc kết nối trực tiếp
                            với đội ngũ tư vấn nội thất của HomeAI.
                        </p>
                    </div>

                    <div className="footer-cta-actions">
                        <Link to="/ai-design" className="footer-btn-primary">
                            Trải nghiệm Thiết kế AI <ArrowUpRight size={17} />
                        </Link>
                        <Link to="/contact" className="footer-btn-outline">
                            Liên hệ tư vấn
                        </Link>
                    </div>
                </div>
            </div>

            {/* Nội dung chính của Footer */}
            <div className="footer-main">
                <div className="footer-container footer-grid">
                    {/* Cột 1: Thương hiệu */}
                    <div className="footer-col footer-brand-col">
                        <Link to="/" className="footer-logo">
                            <div className="footer-logo-box">
                                <House size={28} />
                            </div>
                            <div className="footer-logo-text">
                                <strong>HomeAI</strong>
                                <span>SMART INTERIOR</span>
                            </div>
                        </Link>

                        <p className="footer-brand-desc">
                            Nền tảng nội thất thông minh kết hợp giữa nghệ thuật bài trí
                            tinh tế và công nghệ AI cá nhân hóa, giúp bạn hoàn thiện tổ ấm
                            hiện đại, ấm cúng và tối ưu ngân sách.
                        </p>

                        <div className="footer-trust-list">
                            <span>
                                <Truck size={15} /> Miễn phí giao hàng toàn quốc
                            </span>
                            <span>
                                <ShieldCheck size={15} /> Bảo hành chính hãng 24 tháng
                            </span>
                            <span>
                                <Sparkles size={15} /> Tư vấn thiết kế AI 24/7
                            </span>
                        </div>
                    </div>

                    {/* Cột 2: Khám phá */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Khám phá</h3>
                        <ul className="footer-links">
                            <li>
                                <Link to="/">Trang chủ</Link>
                            </li>
                            <li>
                                <Link to="/products">Bộ sưu tập sản phẩm</Link>
                            </li>
                            <li>
                                <Link to="/ai-design">Trợ lý thiết kế AI</Link>
                            </li>
                            <li>
                                <Link to="/projects">Dự án nội thất mẫu</Link>
                            </li>
                            <li>
                                <Link to="/contact">Liên hệ &amp; Showroom</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 3: Không gian & Tiện ích */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Không gian sống</h3>
                        <ul className="footer-links">
                            <li>
                                <Link to="/products?category=Ph%C3%B2ng%20kh%C3%A1ch">
                                    Nội thất phòng khách
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=Ph%C3%B2ng%20ng%E1%BB%A7">
                                    Nội thất phòng ngủ
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=Ph%C3%B2ng%20%C4%83n">
                                    Nội thất phòng bếp &amp; ăn
                                </Link>
                            </li>
                            <li>
                                <Link to="/favorites">Sản phẩm yêu thích</Link>
                            </li>
                            <li>
                                <Link to="/cart">Giỏ hàng của bạn</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 4: Liên hệ & Nhận bản tin */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Liên hệ &amp; Bản tin</h3>

                        <ul className="footer-contact-list">
                            <li>
                                <MapPin size={16} />
                                <span>Hà Nội, Việt Nam — Showroom HomeAI</span>
                            </li>
                            <li>
                                <Phone size={16} />
                                <span>Hotline: <strong>1900 0323</strong> (Miễn phí tư vấn)</span>
                            </li>
                            <li>
                                <Mail size={16} />
                                <span>support@homeai.vn</span>
                            </li>
                            <li>
                                <Clock size={16} />
                                <span>08:00 – 21:00 (Thứ 2 – Chủ nhật)</span>
                            </li>
                        </ul>

                        <form className="footer-newsletter" onSubmit={handleSubscribe}>
                            <label htmlFor="footer-email">
                                Nhận xu hướng nội thất &amp; ưu đãi mới nhất
                            </label>
                            <div className="footer-newsletter-row">
                                <input
                                    id="footer-email"
                                    type="email"
                                    placeholder="Nhập email của bạn..."
                                    value={newsletterEmail}
                                    onChange={(event) => {
                                        setNewsletterEmail(event.target.value);
                                        if (subscribed) setSubscribed(false);
                                    }}
                                    required
                                />
                                <button type="submit" aria-label="Đăng ký nhận tin">
                                    <Send size={16} />
                                </button>
                            </div>
                            {subscribed && (
                                <p className="footer-newsletter-success" role="status">
                                    Cảm ơn bạn đã đăng ký nhận tin từ HomeAI!
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>

            {/* Thanh bản quyền bên dưới */}
            <div className="footer-bottom">
                <div className="footer-container footer-bottom-inner">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} <strong>HomeAI Smart Interior</strong>.
                        Tất cả quyền được bảo lưu.
                    </p>

                    <div className="footer-bottom-links">
                        <Link to="/contact">Chính sách bảo hành</Link>
                        <Link to="/contact">Vận chuyển &amp; Lắp đặt</Link>
                        <Link to="/contact">Bảo mật thông tin</Link>
                        <button
                            type="button"
                            className="footer-back-top"
                            onClick={scrollToTop}
                            aria-label="Lên đầu trang"
                        >
                            Lên đầu trang <ArrowUp size={14} />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
