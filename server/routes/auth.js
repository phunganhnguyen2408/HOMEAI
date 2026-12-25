const express = require("express");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const { sendPasswordResetEmail } = require("../utils/mailer");
const router = express.Router();
const {
    authenticateToken
} = require("../middleware/authMiddleware");

const isActive = (status) => String(status || "").trim().toUpperCase() === "ACTIVE";
const normalizeRole = (role) => String(role || "").trim().toUpperCase();

// API đăng ký tài khoản khách hàng
router.post("/register", async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        // Kiểm tra thông tin bắt buộc
        if (
            !full_name?.trim() ||
            !email?.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng nhập đầy đủ họ tên, email và mật khẩu."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Kiểm tra định dạng email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Email không hợp lệ."
            });
        }

        // Kiểm tra độ dài mật khẩu
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Mật khẩu phải có ít nhất 8 ký tự."
            });
        }

        // Kiểm tra email đã được đăng ký chưa
        const [existingUsers] = await pool.query(
            "SELECT user_id FROM homeai_users WHERE email = ?",
            [normalizedEmail]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email này đã được đăng ký."
            });
        }

        // Mã hóa mật khẩu trước khi lưu
        const passwordHash = await bcrypt.hash(password, 12);

        // Tạo tài khoản khách hàng, không nhận role từ người dùng
        const [result] = await pool.query(
            `INSERT INTO homeai_users
                (full_name, email, password_hash, role)
             VALUES (?, ?, ?, 'CUSTOMER')`,
            [
                full_name.trim(),
                normalizedEmail,
                passwordHash
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Đăng ký tài khoản HOMEAI thành công!",
            data: {
                user_id: result.insertId,
                full_name: full_name.trim(),
                email: normalizedEmail,
                role: "CUSTOMER"
            }
        });
    } catch (error) {
        console.error("Lỗi đăng ký:", error.message);

        return res.status(500).json({
            success: false,
            message: "Đăng ký thất bại. Vui lòng thử lại."
        });
    }
});
router.get("/me", authenticateToken, (req, res) => {
    return res.json({
        success: true,
        data: {
            user_id: req.user.user_id,
            full_name: req.user.full_name,
            email: req.user.email,
            role: normalizeRole(req.user.role)
        }
    });
});

 // API đăng nhập tài khoản
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email?.trim() || !password) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng nhập email và mật khẩu."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Tìm tài khoản theo email
        const [users] = await pool.query(
            `SELECT user_id, full_name, email, password_hash, role, status
             FROM homeai_users
             WHERE email = ?`,
            [normalizedEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Email hoặc mật khẩu không chính xác."
            });
        }

        const user = users[0];

        // Kiểm tra tài khoản có bị khóa không
        if (!isActive(user.status)) {
            return res.status(403).json({
                success: false,
                message: "Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên."
            });
        }

        // So sánh mật khẩu nhập vào với mật khẩu đã mã hóa
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Email hoặc mật khẩu không chính xác."
            });
        }

        // Lấy khóa bí mật từ file .env
        const jwtSecret = process.env.JWT_SECRET;

        if (!jwtSecret) {
            console.error("Thiếu JWT_SECRET trong file .env");

            return res.status(500).json({
                success: false,
                message: "Máy chủ chưa được cấu hình xác thực."
            });
        }

        // Tạo token đăng nhập có thời hạn
        const token = jwt.sign(
            {
                user_id: user.user_id,
                role: normalizeRole(user.role)
            },
            jwtSecret,
            { expiresIn: "1d" }
        );

        return res.json({
            success: true,
            message: "Đăng nhập thành công!",
            token,
            data: {
                user_id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Lỗi đăng nhập:", error.message);

        return res.status(500).json({
            success: false,
            message: "Đăng nhập thất bại. Vui lòng thử lại."
        });
    }
});

// Tự động tạo bảng lưu mã OTP quên mật khẩu nếu chưa có
async function ensurePasswordResetTable() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS homeai_password_resets (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            email VARCHAR(190) NOT NULL,
            otp_code VARCHAR(10) NOT NULL,
            expires_at DATETIME NOT NULL,
            used TINYINT(1) NOT NULL DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_reset_email (email)
        )
    `);
}

// API yêu cầu gửi mã OTP quên mật khẩu về email
router.post("/forgot-password", async (req, res) => {
    try {
        const email = req.body?.email;

        if (typeof email !== "string" || !email.trim()) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng nhập địa chỉ email đã đăng ký."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Địa chỉ email không hợp lệ."
            });
        }

        const [users] = await pool.query(
            `SELECT user_id, full_name, email, status
             FROM homeai_users
             WHERE email = ?`,
            [normalizedEmail]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy tài khoản nào sử dụng email này."
            });
        }

        const user = users[0];

        if (!isActive(user.status)) {
            return res.status(403).json({
                success: false,
                message: "Tài khoản đang bị khóa. Vui lòng liên hệ quản trị viên."
            });
        }

        await ensurePasswordResetTable();

        // Vô hiệu hóa các mã OTP cũ chưa dùng của email này
        await pool.query(
            "UPDATE homeai_password_resets SET used = 1 WHERE email = ? AND used = 0",
            [normalizedEmail]
        );

        const otpCode = String(crypto.randomInt(100000, 999999));

        await pool.query(
            `INSERT INTO homeai_password_resets (user_id, email, otp_code, expires_at)
             VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL 15 MINUTE))`,
            [user.user_id, normalizedEmail, otpCode]
        );

        const mailResult = await sendPasswordResetEmail(
            normalizedEmail,
            user.full_name,
            otpCode
        );

        if (mailResult.sent) {
            return res.json({
                success: true,
                emailSent: true,
                message: `Mã xác nhận 6 số đã được gửi tới email ${normalizedEmail}. Vui lòng kiểm tra hộp thư (kể cả mục Spam).`
            });
        }

        console.log(`[HOMEAI DEV OTP] Email: ${normalizedEmail} | OTP: ${otpCode}`);

        return res.json({
            success: true,
            emailSent: false,
            devOtp: otpCode,
            message: `Máy chủ chưa cấu hình SMTP gửi mail thật. Bạn có thể dùng mã OTP tạm (${otpCode}) để test đặt lại mật khẩu ngay, hoặc cấu hình SMTP_USER & SMTP_PASS trong server/.env để gửi về Gmail.`
        });
    } catch (error) {
        console.error("Lỗi quên mật khẩu:", error);
        return res.status(500).json({
            success: false,
            message: "Không thể gửi mã xác nhận lúc này. Vui lòng thử lại sau."
        });
    }
});

// API xác nhận OTP và đặt lại mật khẩu mới
router.post("/reset-password", async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body || {};

        if (!email?.trim() || !otp?.trim() || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Vui lòng nhập đầy đủ email, mã OTP và mật khẩu mới."
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Mật khẩu mới phải có ít nhất 8 ký tự."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const normalizedOtp = otp.trim();

        await ensurePasswordResetTable();

        const [records] = await pool.query(
            `SELECT id, user_id
             FROM homeai_password_resets
             WHERE email = ?
               AND otp_code = ?
               AND used = 0
               AND expires_at >= NOW()
             ORDER BY id DESC
             LIMIT 1`,
            [normalizedEmail, normalizedOtp]
        );

        if (records.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Mã OTP không đúng hoặc đã hết hạn. Vui lòng yêu cầu mã mới."
            });
        }

        const resetRecord = records[0];
        const passwordHash = await bcrypt.hash(newPassword, 12);

        await pool.query(
            "UPDATE homeai_users SET password_hash = ? WHERE user_id = ?",
            [passwordHash, resetRecord.user_id]
        );

        await pool.query(
            "UPDATE homeai_password_resets SET used = 1 WHERE id = ?",
            [resetRecord.id]
        );

        return res.json({
            success: true,
            message: "Đặt lại mật khẩu thành công! Bạn có thể đăng nhập bằng mật khẩu mới."
        });
    } catch (error) {
        console.error("Lỗi đặt lại mật khẩu:", error);
        return res.status(500).json({
            success: false,
            message: "Không thể đặt lại mật khẩu lúc này. Vui lòng thử lại."
        });
    }
});

module.exports = router;
