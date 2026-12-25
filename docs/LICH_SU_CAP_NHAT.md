# Lịch Sử Cập Nhật Dự Án HOMEAI

Ngày cập nhật: 25/12/2026

## 1. Thêm phần Footer hoàn chỉnh cho website
- **Tạo mới**: `client/src/components/Footer.jsx`
- **Tạo mới**: `client/src/styles/footer.css`
- **Cập nhật**: `client/src/App.jsx` (hiển thị `<Footer />` ở tất cả các trang người dùng, tự động ẩn trên các trang quản trị `/admin/*` tương tự `<Header />`).
- **Nội dung & thiết kế Footer**:
  - Giữ dải CTA xanh ngọc phía trên (`Kiến tạo không gian sống mang dấu ấn riêng cùng AI` kèm 2 nút `Thiết kế AI ngay` và `Liên hệ tư vấn`) và tông màu xanh ngọc trầm (`#104850` – `#0b3339`) đồng bộ Header.
  - Căn chiều rộng tràn đều hai bên (`padding: 0 38px`) vừa viền với Header & nội dung trang, thu gọn khoảng đệm để Footer có kích thước cân đối, không bị quá to.
  - **Bố cục 4 cột gọn gàng (responsive)**:
    1. Thương hiệu HomeAI, mô tả ngắn và nhãn phương thức thanh toán (`VNPAY`, `MoMo`, `ZaloPay`, `VISA`, `COD`).
    2. Thông tin & Chính sách (mua hàng Online, giao hàng & lắp đặt, bảo hành 24 tháng, đổi trả, tra cứu đơn hàng).
    3. Không gian & Dịch vụ (Trợ lý thiết kế AI, phòng khách, phòng ngủ, phòng bếp & ăn, dự án nội thất mẫu).
    4. Liên hệ & Kết nối (Hotline `1900 0323`, Showroom Hà Nội, Email `support@homeai.vn`, form đăng ký nhận ưu đãi 10%).
  - **Thanh bản quyền gọn dưới cùng**: Thông tin bản quyền HomeAI, icon mạng xã hội và nút cuộn mượt "Lên đầu trang".
  - Đồng bộ font chữ Footer (`Arial, sans-serif`) giống hệt Header.
  - **Cập nhật lọc đúng phòng** (`client/src/pages/Home.jsx`, `client/src/pages/Products.jsx`, `client/src/components/Footer.jsx`): Khi bấm vào Phòng khách / Phòng ngủ / Phòng bếp ở Trang chủ hoặc Footer sẽ điều hướng kèm `?room=living_room|bedroom|kitchen` và lọc chính xác danh sách sản phẩm thuộc phòng đó.
  - **Thu gọn chiều cao banner trang chủ** (`client/src/styles/home.css`): Điều chỉnh `min-height` banner từ `620px` xuống `540px` và tinh chỉnh khoảng cách nhãn góc dưới phải để không bị đè số slide.
  - **Đồng đều thẻ sản phẩm** (`client/src/pages/Products.jsx`): Bỏ nhãn tên phòng (`product-room-label`) trên từng thẻ sản phẩm để tất cả các thẻ căn thẳng hàng đều nhau.
  - **Thiết kế lại trang Yêu thích (`/favorites`)** (`client/src/pages/Favorites.jsx`, `client/src/styles/favorites.css`): Giao diện thẻ mới đồng bộ tông xanh ngọc HomeAI, có nút bỏ tim nổi góc ảnh, chip chất liệu/màu sắc, nút **Thêm vào giỏ** trực tiếp (kèm phản hồi "Đã thêm"), nút **Xóa tất cả**, đồng bộ ngay số lượng tim trên Header và thẻ trạng thái trống đẹp mắt.
  - **Nâng cấp trang Giỏ hàng (`/cart`)** (`client/src/pages/Cart.jsx`, `client/src/styles/cart.css`): Nền sáng nổi khối thẻ trắng, thanh tiến trình 3 bước đặt hàng, hiển thị rõ đơn giá & thành tiền từng sản phẩm, nút xóa kèm icon, khung tóm tắt đơn hàng nhấn màu xanh ngọc `#159a8c` và thẻ giỏ hàng trống hiện đại.

## 4. Gửi Email Ưu đãi & Quên mật khẩu (OTP qua Email)
- **Tạo mới**: `server/utils/mailer.js` (sử dụng `nodemailer` gửi email HTML chuẩn thương hiệu HomeAI qua SMTP/Gmail).
- **Đăng ký nhận ưu đãi 10% qua Email**:
  - Thêm API `POST /api/newsletter/subscribe` trong `server/app.js` (tự động tạo bảng `homeai_newsletter_subscribers` trong MySQL, lưu email và gửi email HTML chứa mã ưu đãi `HOMEAI10`).
  - Kết nối form nhập email ở `client/src/components/Footer.jsx` với API backend.
- **Quên mật khẩu & Đặt lại mật khẩu**:
  - Thêm API `POST /api/auth/forgot-password` (tạo mã OTP 6 chữ số có hiệu lực 15 phút lưu trong bảng `homeai_password_resets` và gửi về email) và `POST /api/auth/reset-password` (xác thực OTP và cập nhật mật khẩu mới mã hóa `bcryptjs`) trong `server/routes/auth.js`.
  - Thêm liên kết **"Quên mật khẩu?"** tại `client/src/pages/Login.jsx` và trang mới `client/src/pages/ForgotPassword.jsx` (`/forgot-password`).
- **Cấu hình gửi Gmail thật (trong `server/.env`)**:
  ```env
  SMTP_HOST=smtp.gmail.com
  SMTP_PORT=587
  SMTP_USER=email_cua_ban@gmail.com
  SMTP_PASS=mat_khau_ung_dung_16_ky_tu_cua_google
  SMTP_FROM="HomeAI Smart Interior <email_cua_ban@gmail.com>"
  ```

## 2. Nâng cấp Trợ lý AI Chat (Backend & Frontend)
- **Cập nhật Backend**: `server/app.js`
  - Thiết lập chuỗi model **Gemini** ổn định kèm cơ chế **tự động chuyển dự phòng (auto-fallback)** và **timeout 12 giây/model**:
    1. Model chính: `gemini-3.5-flash-lite` (phản hồi nhanh ~1,5 giây, ổn định, hỗ trợ ngữ cảnh 1M token).
    2. Dự phòng 1: `gemini-3.1-flash-lite`.
    3. Dự phòng 2: `gemini-3.8-flash`.
    *(Có thể tùy chỉnh model ưu tiên qua biến môi trường `GEMINI_MODEL` trong `server/.env`.)*
  - Thêm cơ chế cooldown 60 giây khi một model bị quá tải (HTTP 503/429 hoặc timeout) để các tin nhắn kế tiếp luôn phản hồi nhanh.
  - Nâng cấp `systemInstruction` để AI tư vấn thiết kế nội thất tự nhiên, rõ ràng hơn (phong cách, màu sắc, bố trí, ngân sách) và gợi ý chính xác tối đa 3 sản phẩm có thật trong MySQL.
  - Hỗ trợ **nhớ ngữ cảnh hội thoại nhiều lượt** (nhận lịch sử tối đa 10 tin nhắn gần nhất từ frontend).
  - Trả thêm tên `model` đang phục vụ trong sự kiện SSE `done`.

- **Cập nhật Frontend**: `client/src/pages/AIDesign.jsx` & `client/src/styles/ai-design.css`
  - Sửa lỗi hiển thị trùng 2 bong bóng chat của AI trong lúc đang stream phản hồi.
  - Thêm hiệu ứng 3 chấm đang gõ (`.ai-typing-dots`) khi chờ AI phản hồi.
  - Tự động cuộn khung chat xuống tin nhắn mới nhất.
  - Gửi kèm lịch sử hội thoại để AI hiểu câu hỏi nối tiếp, kèm nút **"Tạo mới"** để bắt đầu phiên tư vấn mới.
  - Hiển thị tên model AI đang phản hồi trên thanh tiêu đề khung chat.
  - Tự động focus vào ô nhập liệu khi bấm thẻ gợi ý nhanh.
  - Hiển thị định dạng chữ **in đậm** (`**...**`) gọn gàng, sạch sẽ thay vì ký tự `**` thô.

## 3. Kiểm thử & Chạy ứng dụng
- Đã kiểm tra build production của frontend (`npm run build`) không có lỗi.
- Đã khởi chạy đồng thời Backend (`http://localhost:5001`) và Frontend (`http://localhost:5173/`).
- Đã kiểm thử thực tế trên trình duyệt:
  - Kết nối MySQL hoạt động bình thường, trang chủ tải đầy đủ sản phẩm nổi bật.
  - Footer hiển thị sắc nét, đúng dấu tiếng Việt, cân đối 4 cột.
  - AI Chat phản hồi nhanh bằng tiếng Việt và hiển thị đúng thẻ sản phẩm gợi ý từ cơ sở dữ liệu.
