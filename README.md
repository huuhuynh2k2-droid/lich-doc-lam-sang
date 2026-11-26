# Lịch đọc lâm sàng

App điện thoại (GitHub Pages) để lên lịch đọc mỗi tuần khi đi lâm sàng, lưu chuyên đề và ôn flashcard kiểu Anki (chẩn đoán – biến chứng – xử trí).

## Cấu trúc

- `index.html`: app (4 tab: Lịch tuần, Ôn tập, Chuyên đề, Nhập nhanh).
- `data.js`: nội dung — Claude cập nhật file này khi Minh gửi danh sách vấn đề hoặc chuyên đề mới (mục lịch, chuyên đề, flashcard).
- `manifest.json`, `icon*.png`, `icon.svg`: để "Thêm vào màn hình chính" như một app.

## Dữ liệu cá nhân

Tiến độ ôn flashcard, dấu đã đọc và các mục tự thêm/sửa trong app được lưu trong trình duyệt của từng máy (localStorage). Dùng nút **Tải file sao lưu / Khôi phục từ file** ở tab Nhập nhanh khi đổi máy hoặc xoá dữ liệu trình duyệt.

Khi sửa nội dung trong `data.js`, giữ nguyên `id` cũ để không mất tiến độ ôn.

## Bật GitHub Pages (một lần)

Settings → Pages → Source: Deploy from a branch → Branch `main`, thư mục `/ (root)` → Save.
