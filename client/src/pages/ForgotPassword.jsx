import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, KeyRound, Lock, Mail } from "lucide-react";
import { API_URL } from "../config/api";
import "../styles/auth.css";

function ForgotPassword() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [info, setInfo] = useState("");

    const handleSendOtp = async (event) => {
        event?.preventDefault();
        setError("");
        setInfo("");
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Không thể gửi mã xác nhận.");
            }

            setInfo(data.message);
            setStep(2);
        } catch (err) {
            setError(err.message || "Không thể kết nối máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (event) => {
        event.preventDefault();
        setError("");

        if (newPassword.length < 8) {
            setError("Mật khẩu mới phải có ít nhất 8 ký tự.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/auth/reset-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email,
                    otp,
                    newPassword
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Đặt lại mật khẩu thất bại.");
            }

            navigate("/login", {
                replace: true,
                state: { message: data.message }
            });
        } catch (err) {
            setError(err.message || "Không thể kết nối máy chủ.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="auth-page">
            <section className="auth-card">
                <Link to="/" className="auth-brand">
                    HOME<span>AI</span>
                </Link>

                <p className="auth-eyebrow">HOMEAI SMART INTERIOR</p>
                <h1>{step === 1 ? "Quên mật khẩu" : "Đặt lại mật khẩu"}</h1>
                <p className="auth-subtitle">
                    {step === 1
                        ? "Nhập email bạn đã đăng ký để nhận mã xác nhận 6 chữ số."
                        : `Nhập mã OTP đã gửi về ${email} và tạo mật khẩu mới.`}
                </p>

                {info && (
                    <p className="auth-success" role="status">
                        {info}
                    </p>
                )}

                {step === 1 ? (
                    <form onSubmit={handleSendOtp}>
                        <label htmlFor="forgot-email">Email tài khoản</label>
                        <div className="auth-input">
                            <Mail size={18} />
                            <input
                                id="forgot-email"
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="Nhập email đã đăng ký"
                                autoComplete="email"
                                required
                            />
                        </div>

                        {error && (
                            <p className="auth-error" role="alert">
                                {error}
                            </p>
                        )}

                        <button className="auth-submit" disabled={loading}>
                            {loading ? "Đang gửi mã..." : "Gửi mã xác nhận"}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleResetPassword}>
                        <label htmlFor="reset-otp">Mã xác nhận (6 chữ số)</label>
                        <div className="auth-input">
                            <KeyRound size={18} />
                            <input
                                id="reset-otp"
                                type="text"
                                inputMode="numeric"
                                maxLength={6}
                                value={otp}
                                onChange={(event) => setOtp(event.target.value)}
                                placeholder="Ví dụ: 123456"
                                required
                            />
                        </div>

                        <label htmlFor="reset-password">Mật khẩu mới</label>
                        <div className="auth-input">
                            <Lock size={18} />
                            <input
                                id="reset-password"
                                type="password"
                                value={newPassword}
                                onChange={(event) => setNewPassword(event.target.value)}
                                placeholder="Ít nhất 8 ký tự"
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        <label htmlFor="reset-confirm">Xác nhận mật khẩu mới</label>
                        <div className="auth-input">
                            <Lock size={18} />
                            <input
                                id="reset-confirm"
                                type="password"
                                value={confirmPassword}
                                onChange={(event) => setConfirmPassword(event.target.value)}
                                placeholder="Nhập lại mật khẩu mới"
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        {error && (
                            <p className="auth-error" role="alert">
                                {error}
                            </p>
                        )}

                        <button className="auth-submit" disabled={loading}>
                            {loading ? "Đang cập nhật..." : "Đặt lại mật khẩu"}
                            {!loading && <ArrowRight size={18} />}
                        </button>

                        <button
                            type="button"
                            className="auth-inline-btn"
                            onClick={handleSendOtp}
                            disabled={loading}
                        >
                            Gửi lại mã xác nhận
                        </button>
                    </form>
                )}

                <p className="auth-switch">
                    Đã nhớ mật khẩu? <Link to="/login">Quay lại đăng nhập</Link>
                </p>

                <Link to="/" className="auth-back">← Quay lại trang chủ</Link>
            </section>
        </main>
    );
}

export default ForgotPassword;
