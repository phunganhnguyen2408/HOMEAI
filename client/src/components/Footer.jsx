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
    Sparkles,
} from "lucide-react";
import { API_URL } from "../config/api";
import "../styles/footer.css";

const PAYMENT_METHODS = ["VNPAY", "MoMo", "ZaloPay", "VISA", "COD"];

function Footer() {
    const [newsletterEmail, setNewsletterEmail] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [newsletterFeedback, setNewsletterFeedback] = useState({
        type: "",
        message: ""
    });

    const handleSubscribe = async (event) => {
        event.preventDefault();
        const trimmed = newsletterEmail.trim();
        if (!trimmed || submitting) return;

        setSubmitting(true);
        setNewsletterFeedback({ type: "", message: "" });

        try {
            const response = await fetch(`${API_URL}/api/newsletter/subscribe`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: trimmed })
            });
            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Không thể đăng ký nhận tin lúc này.");
            }

            setNewsletterFeedback({
                type: "success",
                message: data.message
            });
            setNewsletterEmail("");
        } catch (err) {
            setNewsletterFeedback({
                type: "error",
                message: err.message || "Không thể kết nối máy chủ."
            });
        } finally {
            setSubmitting(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="homeai-footer">
            {/* Dải CTA xanh ngọc */}
            <div className="footer-cta-strip">
                <div className="footer-container footer-cta-inner">
                    <div className="footer-cta-text">
                        <span className="footer-cta-eyebrow">
                            <Sparkles size={13} /> HOMEAI SMART INTERIOR
                        </span>
                        <h2>Kiến tạo không gian sống mang dấu ấn riêng cùng AI</h2>
                    </div>

                    <div className="footer-cta-actions">
                        <Link to="/ai-design" className="footer-btn-primary">
                            Thiết kế AI ngay <ArrowUpRight size={15} />
                        </Link>
                        <Link to="/contact" className="footer-btn-outline">
                            Liên hệ tư vấn
                        </Link>
                    </div>
                </div>
            </div>

            {/* Nội dung chính 4 cột gọn gàng, căn vừa viền */}
            <div className="footer-main">
                <div className="footer-container footer-grid">
                    {/* Cột 1: Thương hiệu & Thanh toán */}
                    <div className="footer-col">
                        <Link to="/" className="footer-logo">
                            <span className="footer-logo-box">
                                <House size={20} />
                            </span>
                            <span className="footer-logo-text">
                                <strong>HomeAI</strong>
                                <span>SMART INTERIOR</span>
                            </span>
                        </Link>

                        <p className="footer-brand-desc">
                            Nội thất thông minh kết hợp tư vấn AI cá nhân hóa, giúp hoàn
                            thiện tổ ấm hiện đại và tối ưu ngân sách.
                        </p>

                        <div className="footer-payments" aria-label="Phương thức thanh toán">
                            {PAYMENT_METHODS.map((item) => (
                                <span key={item} className="footer-pay-badge">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Cột 2: Thông tin & Chính sách */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Thông tin &amp; Chính sách</h3>
                        <ul className="footer-links">
                            <li>
                                <Link to="/products">Mua hàng &amp; thanh toán Online</Link>
                            </li>
                            <li>
                                <Link to="/contact">Chính sách giao hàng &amp; lắp đặt</Link>
                            </li>
                            <li>
                                <Link to="/contact">Chính sách bảo hành 24 tháng</Link>
                            </li>
                            <li>
                                <Link to="/contact">Chính sách đổi trả sản phẩm</Link>
                            </li>
                            <li>
                                <Link to="/account">Tra cứu đơn hàng &amp; tài khoản</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 3: Không gian & Dịch vụ */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Không gian &amp; Dịch vụ</h3>
                        <ul className="footer-links">
                            <li>
                                <Link to="/ai-design">Trợ lý thiết kế nội thất AI</Link>
                            </li>
                            <li>
                                <Link to="/products?room=living_room">
                                    Nội thất phòng khách
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?room=bedroom">
                                    Nội thất phòng ngủ
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?room=kitchen">
                                    Nội thất phòng bếp &amp; ăn
                                </Link>
                            </li>
                            <li>
                                <Link to="/projects">Dự án nội thất mẫu</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 4: Liên hệ & Bản tin */}
                    <div className="footer-col">
                        <h3 className="footer-col-title">Liên hệ &amp; Kết nối</h3>

                        <ul className="footer-contact-list">
                            <li>
                                <Phone size={14} />
                                <span>Hotline: <strong>1900 0323</strong> (8h00 - 21h00)</span>
                            </li>
                            <li>
                                <MapPin size={14} />
                                <span>Showroom HomeAI — Hà Nội, Việt Nam</span>
                            </li>
                            <li>
                                <Mail size={14} />
                                <span>support@homeai.vn</span>
                            </li>
                            <li>
                                <Clock size={14} />
                                <span>Miễn phí vận chuyển • Tư vấn AI 24/7</span>
                            </li>
                        </ul>

                        <form className="footer-newsletter" onSubmit={handleSubscribe}>
                            <div className="footer-newsletter-row">
                                <input
                                    type="email"
                                    placeholder="Nhập email nhận ưu đãi 10%..."
                                    value={newsletterEmail}
                                    onChange={(event) => {
                                        setNewsletterEmail(event.target.value);
                                        if (newsletterFeedback.message) {
                                            setNewsletterFeedback({ type: "", message: "" });
                                        }
                                    }}
                                    disabled={submitting}
                                    required
                                />
                                <button
                                    type="submit"
                                    aria-label="Đăng ký nhận tin"
                                    disabled={submitting}
                                >
                                    <Send size={14} />
                                </button>
                            </div>
                            {newsletterFeedback.message && (
                                <p
                                    className={
                                        newsletterFeedback.type === "error"
                                            ? "footer-newsletter-error"
                                            : "footer-newsletter-success"
                                    }
                                    role="status"
                                >
                                    {newsletterFeedback.message}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>

            {/* Thanh bản quyền gọn dưới cùng */}
            <div className="footer-bottom">
                <div className="footer-container footer-bottom-inner">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} <strong>HomeAI Smart Interior</strong>.
                        Tất cả quyền được bảo lưu.
                    </p>

                    <div className="footer-bottom-right">
                        <div className="footer-socials" aria-label="Mạng xã hội HomeAI">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook HomeAI"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
                                </svg>
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="YouTube HomeAI"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                                </svg>
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram HomeAI"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                                    <circle cx="12" cy="12" r="4.2" />
                                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                </svg>
                            </a>
                        </div>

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
            </div>
        </footer>
    );
}

export default Footer;
