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

## Kế hoạch RHM (thư mục `ke-hoach-rhm/`)

App riêng cho Răng Hàm Mặt: Lịch tuần, Ôn tập, Chuyên đề, **Bài báo**, Nhập — mở tại `/lich-doc-lam-sang/ke-hoach-rhm/`.

- `ke-hoach-rhm/data.js`: nội dung Claude soạn (mục lịch, chuyên đề, thẻ, bài báo kèm tóm tắt tiếng Việt và mã bộ môn).
- `ke-hoach-rhm/papers/`: PDF bài báo Claude đưa lên (mọi máy đều mở được).
- PDF tự tải lên trong app lưu ở IndexedDB của máy đó, được xếp bộ môn theo từ khoá.

## Lớp học (thư mục `lop-hoc/`)

Tab **Lớp học** trong app liệt kê các lớp khai báo ở `classes` trong `data.js`. Mỗi lớp là một thư mục, ví dụ `lop-hoc/sinh-ly/`:

- `files/`: các file ghi chép `.docx`.
- `files.js`: danh sách file (tên bài, ngày) — thêm một dòng cho mỗi file mới và tăng `count` của lớp trong `data.js`.
- `index.html`: trang danh sách, đọc `.docx` ngay trên trình duyệt hoặc tải về.
- Nút **+ Ghi chép mới** trên trang lớp: viết ghi chép ngay trong trang, lưu trong trình duyệt của máy đó (localStorage), tải về thành `.docx` (thư viện `lop-hoc/lib/docx.js`).

## Ôn thi Nha cộng đồng (thư mục `on-thi-nha-cong-dong/`)

App thẻ ghi nhớ ôn thi cuối kì Nha cộng đồng (244 thẻ, 5 bài; Bài 17 có trang học `bai-17-nha-hoc-duong.html`), lặp lại ngắt quãng, có % hoàn thành từng bài — mở tại `/lich-doc-lam-sang/on-thi-nha-cong-dong/`.

- `on-thi-nha-cong-dong/cards.js`: nội dung thẻ Claude soạn. Không đổi mã thẻ đã có vì tiến độ lưu theo mã.
- Tiến độ lưu ở localStorage của từng máy.

Hai bộ thẻ học thuộc từng slide, tiến độ lưu riêng trên từng máy (thẻ lưu theo số thứ tự: chỉ thêm thẻ mới ở cuối): `flashcard-dieu-tra-skrm/` (242 thẻ) và `flashcard-bai-4-sau-rang/` (140 thẻ).

## ECG thực hành (thư mục `ecg-thuc-hanh/`)

App học ECG: 103 bài lý thuyết (9 chương; LITFL, Sổ tay điện tâm đồ ĐHYD TP.HCM và Sổ tay ECG tập 1 của BS Đinh Tấn Quỳnh; 4 chương loạn nhịp nằm trong loannhip.js), mục Chuyên sâu 40 bài cơ chế (chuyensau.js, tham khảo Baltazar 2009), trang Cần nhớ 20/80, trang Mục tiêu (mục tiêu ngày, chuỗi ngày, mốc, tiến độ từng chương) và 174 ca lâm sàng kèm đáp án (139 ca giữ nguyên câu hỏi gốc của LITFL, Case 001–139). Mở tại `/lich-doc-lam-sang/ecg-thuc-hanh/`.

- `ecg-thuc-hanh/lythuyet.js`: nội dung bài học. Giữ nguyên `id` cũ để không mất dấu đã đọc.
- `ecg-thuc-hanh/bosung.js`: phần bổ sung, bài mới từ sách và bảng Cần nhớ (`CN`).
- `ecg-thuc-hanh/baitap.js`: các ca; đáp án đúng luôn là lựa chọn đầu, app tự xáo. Thêm ca mới ở cuối danh sách vì tiến độ lưu theo số thứ tự.
- `ecg-thuc-hanh/litfl100.js` (Case 001–020) và `litfl021.js` (021–139): ca gốc của LITFL theo số case (`LT[n]`), `baitap.js` gọi vào đúng vị trí. Giữ nguyên dạng câu hỏi và đáp án gốc.
- `ecg-thuc-hanh/img/` và `nguonanh.js`: ảnh ECG, tác giả, giấy phép từng ảnh.
- Tiến độ lưu ở localStorage của từng máy, có nút sao lưu và khôi phục ở cuối trang.
- Giấy phép: lý thuyết biên soạn từ LITFL ECG Library, CC BY-NC-SA 4.0, không thương mại. Ảnh giữ giấy phép riêng (CC BY-SA, CC BY-NC-SA hoặc phạm vi công cộng).

## ICU căn bản (thư mục `icu/`)

App tự học ICU, viết lại bằng lời từ Marino's The ICU Book, bản 5 (2025). Không đăng hình, bảng hay nguyên văn của sách. Mở tại `/lich-doc-lam-sang/icu/`.

- `icu/muc-luc.js`: mục lục 30 bài. Bài nào có dữ liệu trong `BAI[id]` thì tự mở, chưa có thì hiện "Chưa soạn".
- `icu/<mã bài>.js`: mỗi file một bài, 8 mục cố định. `[[số]]` là trang PDF, `[[KT]]` là ý ngoài sách, các mã khác là nguồn trong `SR` ở `index.html`. Khối `lc` cuối bài ghi phần đã lược và số trang.
- `icu/hinh.js`: hình tự vẽ. `icu/khimau-tinh.js`: phân tích khí máu.
