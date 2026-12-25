# Lịch Sử Cập Nhật Dự Án HOMEAI

Ngày cập nhật: 25/12/2026

## 1. Thêm phần Footer hoàn chỉnh cho website
- **Tạo mới**: `client/src/components/Footer.jsx`
- **Tạo mới**: `client/src/styles/footer.css`
- **Cập nhật**: `client/src/App.jsx` (hiển thị `<Footer />` ở tất cả các trang người dùng, tự động ẩn trên các trang quản trị `/admin/*` tương tự `<Header />`).
- **Nội dung & thiết kế Footer**:
  - Đồng bộ tông màu xanh ngọc trầm (`#104850` – `#155f69`) và điểm nhấn xanh ngọc sáng (`#159a8c`, `#8edbd3`) theo nhận diện của Header HomeAI.
  - **Dải CTA phía trên**: Kêu gọi trải nghiệm Trợ lý thiết kế AI (`/ai-design`) và Liên hệ tư vấn (`/contact`).
  - **Bố cục 4 cột chính (responsive)**:
    1. Thương hiệu HomeAI, mô tả ngắn và cam kết dịch vụ (miễn phí giao hàng, bảo hành 24 tháng, tư vấn AI 24/7).
    2. Liên kết khám phá nhanh (Trang chủ, Sản phẩm, Thiết kế AI, Dự án mẫu, Liên hệ).
    3. Danh mục không gian sống (Phòng khách, Phòng ngủ, Phòng bếp & ăn, Yêu thích, Giỏ hàng).
    4. Thông tin liên hệ (Showroom Hà Nội, Hotline `1900 0323`, Email `support@homeai.vn`, giờ làm việc) kèm form đăng ký nhận bản tin ưu đãi.
  - **Thanh bản quyền bên dưới**: Thông tin bản quyền, liên kết chính sách và nút cuộn mượt "Lên đầu trang".
  - Đã tinh chỉnh lại chiều cao, khoảng đệm (padding/gap) và cỡ chữ của Footer cho gọn gàng, cân đối hơn trên tất cả các trang.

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
