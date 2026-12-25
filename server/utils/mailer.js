const nodemailer = require("nodemailer");

function getTransporter() {
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.trim();

    if (!user || !pass) {
        return null;
    }

    const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = port === 465;

    return nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass }
    });
}

async function sendEmail({ to, subject, html, text }) {
    const transporter = getTransporter();

    if (!transporter) {
        console.warn(
            `[HOMEAI MAILER] Chưa cấu hình SMTP_USER / SMTP_PASS trong server/.env. Không thể gửi mail thật tới ${to}.`
        );
        return { sent: false, reason: "SMTP_NOT_CONFIGURED" };
    }

    const fromAddress =
        process.env.SMTP_FROM?.trim() ||
        `HomeAI Smart Interior <${process.env.SMTP_USER.trim()}>`;

    await transporter.sendMail({
        from: fromAddress,
        to,
        subject,
        text,
        html
    });

    return { sent: true };
}

async function sendVoucherEmail(to, voucherCode = "HOMEAI10") {
    const subject = `🎁 Tặng bạn mã ưu đãi 10% (${voucherCode}) từ HomeAI Smart Interior`;
    const text =
        `Chào bạn,\n\n` +
        `Cảm ơn bạn đã đăng ký nhận tin từ HomeAI Smart Interior!\n` +
        `Mã ưu đãi giảm 10% cho đơn hàng nội thất đầu tiên của bạn là: ${voucherCode}\n\n` +
        `Hãy ghé thăm HomeAI để khám phá các mẫu nội thất hiện đại và trải nghiệm Trợ lý thiết kế AI miễn phí.\n` +
        `Hotline hỗ trợ: 1900 0323\n\n` +
        `Trân trọng,\nĐội ngũ HomeAI Smart Interior`;

    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #dcebe8; border-radius: 14px; overflow: hidden; color: #17313b;">
            <div style="background: linear-gradient(135deg, #155f69, #159a8c); padding: 26px 28px; color: #ffffff;">
                <div style="font-size: 11px; letter-spacing: 2px; font-weight: bold; opacity: 0.9;">HOMEAI SMART INTERIOR</div>
                <h1 style="margin: 8px 0 0; font-size: 22px;">Chào mừng bạn đến với HomeAI!</h1>
            </div>
            <div style="padding: 26px 28px; background: #ffffff; line-height: 1.65; font-size: 14.5px;">
                <p style="margin-top: 0;">Cảm ơn bạn đã đăng ký nhận xu hướng nội thất và ưu đãi độc quyền từ <strong>HomeAI</strong>.</p>
                <p>Như lời chào làm quen, HomeAI gửi tặng bạn mã giảm giá <strong>10%</strong> cho đơn hàng nội thất đầu tiên:</p>
                <div style="margin: 20px 0; padding: 16px; background: #eef8f6; border: 1px dashed #159a8c; border-radius: 10px; text-align: center;">
                    <div style="font-size: 12px; color: #4f6c6e; margin-bottom: 4px;">MÃ ƯU ĐÃI CỦA BẠN</div>
                    <div style="font-size: 26px; font-weight: bold; letter-spacing: 3px; color: #155f69;">${voucherCode}</div>
                </div>
                <p style="margin-bottom: 0; color: #5c7476; font-size: 13px;">Cần tư vấn thiết kế phòng khách, phòng ngủ hay phòng bếp? Đội ngũ HomeAI và Trợ lý AI luôn sẵn sàng hỗ trợ 24/7 qua Hotline <strong>1900 0323</strong>.</p>
            </div>
            <div style="padding: 14px 28px; background: #f4f8f7; color: #708688; font-size: 12px; text-align: center;">
                © ${new Date().getFullYear()} HomeAI Smart Interior — Hà Nội, Việt Nam
            </div>
        </div>
    `;

    return sendEmail({ to, subject, html, text });
}

async function sendPasswordResetEmail(to, fullName, otpCode) {
    const displayName = fullName?.trim() || "bạn";
    const subject = `🔐 Mã xác nhận đặt lại mật khẩu HomeAI: ${otpCode}`;
    const text =
        `Xin chào ${displayName},\n\n` +
        `Bạn vừa yêu cầu đặt lại mật khẩu tài khoản HomeAI Smart Interior.\n` +
        `Mã xác nhận (OTP) của bạn là: ${otpCode}\n` +
        `Mã có hiệu lực trong vòng 15 phút.\n\n` +
        `Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này.\n\n` +
        `Trân trọng,\nĐội ngũ HomeAI Smart Interior`;

    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #dcebe8; border-radius: 14px; overflow: hidden; color: #17313b;">
            <div style="background: linear-gradient(135deg, #155f69, #159a8c); padding: 24px 28px; color: #ffffff;">
                <div style="font-size: 11px; letter-spacing: 2px; font-weight: bold; opacity: 0.9;">HOMEAI SMART INTERIOR</div>
                <h1 style="margin: 8px 0 0; font-size: 21px;">Yêu cầu đặt lại mật khẩu</h1>
            </div>
            <div style="padding: 26px 28px; background: #ffffff; line-height: 1.65; font-size: 14.5px;">
                <p style="margin-top: 0;">Xin chào <strong>${displayName}</strong>,</p>
                <p>Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản HomeAI của bạn. Hãy nhập mã xác nhận 6 chữ số bên dưới để tạo mật khẩu mới:</p>
                <div style="margin: 20px 0; padding: 16px; background: #eef8f6; border: 1px dashed #159a8c; border-radius: 10px; text-align: center;">
                    <div style="font-size: 12px; color: #4f6c6e; margin-bottom: 4px;">MÃ XÁC NHẬN OTP (HIỆU LỰC 15 PHÚT)</div>
                    <div style="font-size: 30px; font-weight: bold; letter-spacing: 6px; color: #155f69;">${otpCode}</div>
                </div>
                <p style="margin-bottom: 0; color: #6c8183; font-size: 13px;">Nếu bạn không yêu cầu đổi mật khẩu, hãy bỏ qua email này — tài khoản của bạn vẫn hoàn toàn an toàn.</p>
            </div>
            <div style="padding: 14px 28px; background: #f4f8f7; color: #708688; font-size: 12px; text-align: center;">
                © ${new Date().getFullYear()} HomeAI Smart Interior — Hotline 1900 0323
            </div>
        </div>
    `;

    return sendEmail({ to, subject, html, text });
}

module.exports = {
    sendVoucherEmail,
    sendPasswordResetEmail
};
