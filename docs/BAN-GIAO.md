# Bàn giao kỹ thuật và kinh nghiệm – Học làm ứng dụng cùng Claude & GitHub

Cập nhật: 23/11/2026 · Phiên bản 1.0.1 · Chủ dự án: Nguyễn Đức Dũng (nddzungx@gmail.com)

Tài liệu này để chủ dự án, hoặc Claude ở một cuộc trò chuyện mới, phát triển tiếp mà không phải hỏi lại từ đầu. Khi nhờ Claude, chỉ cần gửi link repo và câu: "Hãy đọc docs/BAN-GIAO.md rồi làm tiếp…".

## 1. Tóm tắt dự án
- **Người học:** người Việt **từ 18 tuổi** (Claude yêu cầu 18+), chưa biết lập trình, có thể chưa thạo tiếng Anh.
- **Mục tiêu:** truyền cảm hứng và dẫn từng bước để người học tự làm một ứng dụng, xuất bản miễn phí trên GitHub Pages, coi GitHub là một phần hồ sơ năng lực.
- **Quyết định đã chốt:**
  - chỉ dành cho người 18+;
  - người góp ý bài nộp là **Claude** (app tạo sẵn câu lệnh chấm bài lần 1 và lần 2); không có kênh gửi bài cho tác giả;
  - chỉ dạy cách **kéo thả trên web** để đưa lên GitHub (không dạy git, không dạy kết nối Claude với GitHub);
  - chạy ở GitHub Pages mặc định của tài khoản `nguyenducdungvn`;
  - tiếng Việt, xưng "mình – bạn", giọng người thầy khích lệ;
  - ví dụ minh hoạ là các ứng dụng thật của tác giả; ứng dụng an toàn bức xạ PHATECO chỉ mô tả, không để link vì dùng nội bộ;
  - ví dụ đặt tên dùng hai tài khoản thật của tác giả `nguyenducdungvn` và `nddzungx`;
  - Claude và GitHub chưa có giao diện tiếng Việt (kiểm tra 11/2026) → dạy dùng dịch trang của trình duyệt + bảng từ vựng;
  - lời mời chia sẻ cho một người bạn quan tâm giống các app khác (từ 22/12/2026 không mời cà phê, không để số tài khoản).

## 2. Địa chỉ
| Thành phần | Địa chỉ |
|---|---|
| Ứng dụng | https://nguyenducdungvn.github.io/hoc-lam-ung-dung-cung-claude-va-github-free/ |
| Repo | https://github.com/nguyenducdungvn/hoc-lam-ung-dung-cung-claude-va-github-free |

## 3. Cấu trúc mã
- `index.html`: CSS trong `<style>`; JS trong một `<script>`:
  - `APP`, `CHANGELOG`: thông tin phiên bản, tác giả, ngân hàng – **sửa ở đây khi phát hành**;
  - `GALLERY` (ứng dụng mẫu), `GLOSS` (từ vựng), `FIX` (gỡ rối), `T_*` (mẫu văn bản), `IDEAS`;
  - `CH`: mảng 11 chặng, mỗi chặng có `ic, t, time, goal, body(), checks[], quiz[]`, tuỳ chọn `skip`, `after`;
  - điều hướng bằng hash dạng `#chang-3`, `#cong-cu-ten`, `#cong-cu-lenh`, `#go-roi`, `#gioi-thieu`, `#chung-nhan` (không dùng `#/...`);
  - tiến độ lưu `localStorage` khoá `hoc-lam-app-v1` (bọc try/catch);
  - giấy chứng nhận vẽ bằng `<canvas>` trong `drawCert()`, mở khi xong chặng 10.
- `sw.js`: HTML ưu tiên mạng (tránh lỗi "vẫn thấy bản cũ"), tệp khác ưu tiên bộ nhớ đệm. Chỉ đăng ký khi chạy trên `*.github.io`.

## 4. Cách cập nhật
1. Sửa `index.html`; tăng `APP.version`, thêm mục vào `CHANGELOG` (trong index.html) và `CHANGELOG.md`.
2. Đổi `VERSION` trong `sw.js` cho khớp.
3. Tải lên repo (xem `docs/HUONG-DAN-CAP-NHAT.md`).

## 5. Bài học kinh nghiệm
- Nội dung hướng dẫn nút bấm của Claude/GitHub có thể lỗi thời khi họ đổi giao diện: kiểm tra lại mỗi vài tháng, đặc biệt các bước đăng ký và GitHub Pages.
- Không viết giá gói trả phí của Claude vào app vì hay thay đổi.

## 6. Việc tiếp theo
Xem `docs/TINH-NANG-CHO.md`.
