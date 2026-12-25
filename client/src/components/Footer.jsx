import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowUp,
    Clock,
    House,
    Mail,
    MapPin,
    Send,
    ShieldCheck,
    Sparkles,
    Truck,
} from "lucide-react";
import "../styles/footer.css";

const PAYMENT_METHODS = [
    { name: "VNPAY", className: "pay-vnpay" },
    { name: "MoMo", className: "pay-momo" },
    { name: "ZaloPay", className: "pay-zalopay" },
    { name: "VISA", className: "pay-visa" },
    { name: "COD", className: "pay-cod" },
];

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
            <div className="footer-main">
                <div className="footer-container footer-grid">
                    {/* Cột 1: Tổng đài, Thanh toán & Nhận ưu đãi */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Tổng đài hỗ trợ miễn phí</h3>
                        <ul className="footer-hotline-list">
                            <li>
                                Mua hàng - tư vấn: <strong>1900 0323</strong> - phím 1
                                <span> (8h00 - 21h00)</span>
                            </li>
                            <li>
                                Hỗ trợ lắp đặt: <strong>1900 0323</strong> - phím 2
                                <span> (8h00 - 21h00)</span>
                            </li>
                            <li>
                                Bảo hành &amp; khiếu nại: <strong>1900 0323</strong> - phím 3
                                <span> (8h00 - 20h30)</span>
                            </li>
                        </ul>

                        <h4 className="footer-sub-title">Phương thức thanh toán</h4>
                        <div className="footer-payments">
                            {PAYMENT_METHODS.map((item) => (
                                <span
                                    key={item.name}
                                    className={`footer-pay-badge ${item.className}`}
                                >
                                    {item.name}
                                </span>
                            ))}
                        </div>

                        <div className="footer-promo-box">
                            <div className="footer-promo-head">
                                <strong>ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI</strong>
                                <span className="footer-promo-highlight">
                                    Nhận ngay voucher 10% cho đơn nội thất đầu tiên
                                </span>
                            </div>
                            <form className="footer-newsletter-row" onSubmit={handleSubscribe}>
                                <input
                                    type="email"
                                    placeholder="Nhập email nhận ưu đãi..."
                                    value={newsletterEmail}
                                    onChange={(event) => {
                                        setNewsletterEmail(event.target.value);
                                        if (subscribed) setSubscribed(false);
                                    }}
                                    required
                                />
                                <button type="submit" aria-label="Đăng ký nhận tin">
                                    <Send size={14} />
                                </button>
                            </form>
                            {subscribed && (
                                <p className="footer-newsletter-success" role="status">
                                    Đăng ký thành công! HomeAI đã lưu email của bạn.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Cột 2: Thông tin và chính sách */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Thông tin về chính sách</h3>
                        <ul className="footer-links">
                            <li>
                                <Link to="/products">Mua hàng và thanh toán Online</Link>
                            </li>
                            <li>
                                <Link to="/contact">Chính sách giao hàng &amp; lắp đặt</Link>
                            </li>
                            <li>
                                <Link to="/contact">Chính sách đổi trả sản phẩm</Link>
                            </li>
                            <li>
                                <Link to="/contact">Chính sách bảo hành chính hãng</Link>
                            </li>
                            <li>
                                <Link to="/account">Tra cứu thông tin đơn hàng</Link>
                            </li>
                            <li>
                                <Link to="/favorites">Danh sách sản phẩm yêu thích</Link>
                            </li>
                            <li>
                                <Link to="/cart">Kiểm tra giỏ hàng của bạn</Link>
                            </li>
                            <li>
                                <Link to="/contact">Chính sách bảo mật thông tin</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 3: Dịch vụ và danh mục */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Dịch vụ và không gian sống</h3>
                        <ul className="footer-links">
                            <li>
                                <Link to="/ai-design">Trợ lý thiết kế nội thất AI</Link>
                            </li>
                            <li>
                                <Link to="/products?category=Ph%C3%B2ng%20kh%C3%A1ch">
                                    Nội thất phòng khách hiện đại
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=Ph%C3%B2ng%20ng%E1%BB%A7">
                                    Nội thất phòng ngủ thư giãn
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=Ph%C3%B2ng%20%C4%83n">
                                    Nội thất phòng bếp &amp; phòng ăn
                                </Link>
                            </li>
                            <li>
                                <Link to="/projects">Dự án thiết kế tiêu biểu</Link>
                            </li>
                            <li>
                                <Link to="/contact">Khách hàng doanh nghiệp (B2B)</Link>
                            </li>
                            <li>
                                <Link to="/contact">Liên hệ hợp tác &amp; kiến trúc sư</Link>
                            </li>
                            <li>
                                <Link to="/contact">Quy chế hoạt động HomeAI</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 4: Kết nối & Showroom HomeAI */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Kết nối với HomeAI</h3>

                        <div className="footer-brand-mini">
                            <Link to="/" className="footer-logo">
                                <span className="footer-logo-box">
                                    <House size={20} />
                                </span>
                                <span className="footer-logo-text">
                                    <strong>HomeAI</strong>
                                    <span>SMART INTERIOR</span>
                                </span>
                            </Link>

                            <div className="footer-socials" aria-label="Mạng xã hội HomeAI">
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-btn social-fb"
                                    aria-label="Facebook HomeAI"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
                                    </svg>
                                </a>
                                <a
                                    href="https://youtube.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-btn social-yt"
                                    aria-label="YouTube HomeAI"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                                    </svg>
                                </a>
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-btn social-ig"
                                    aria-label="Instagram HomeAI"
                                >
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                                        <circle cx="12" cy="12" r="4.2" />
                                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <ul className="footer-contact-list">
                            <li>
                                <MapPin size={15} />
                                <span>Showroom HomeAI — Hà Nội, Việt Nam</span>
                            </li>
                            <li>
                                <Mail size={15} />
                                <span>Email: support@homeai.vn</span>
                            </li>
                            <li>
                                <Clock size={15} />
                                <span>Mở cửa: 08:00 - 21:00 (Thứ 2 - Chủ nhật)</span>
                            </li>
                        </ul>

                        <div className="footer-badges">
                            <span>
                                <Truck size={14} /> Miễn phí giao hàng
                            </span>
                            <span>
                                <ShieldCheck size={14} /> Bảo hành 24 tháng
                            </span>
                            <span>
                                <Sparkles size={14} /> Tư vấn AI 24/7
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Thanh bản quyền gọn dưới cùng */}
            <div className="footer-bottom">
                <div className="footer-container footer-bottom-inner">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} <strong>HomeAI Smart Interior</strong> — Nền tảng nội thất thông minh. Bảo lưu mọi quyền.
                    </p>

                    <button
                        type="button"
                        className="footer-back-top"
                        onClick={scrollToTop}
                        aria-label="Lên đầu trang"
                    >
                        Lên đầu trang <ArrowUp size={13} />
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
