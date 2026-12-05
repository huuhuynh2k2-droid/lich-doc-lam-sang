// Nội dung app Kế hoạch RHM. Claude cập nhật file này khi Minh gửi danh sách vấn đề, chuyên đề hoặc PDF bài báo.
// items  = mục cần đọc theo ngày (date YYYY-MM-DD; bm = mã bộ môn)
// topics = kho chuyên đề (status: "xong" | "dang"; link: https://…)
// cards  = flashcard (cat: "chan-doan" | "ky-thuat" | "dieu-tri"); tiến độ ôn lưu trong trình duyệt
// papers = bài báo lưu trong thư mục papers/ (url: "papers/ten-tep.pdf"), có tóm tắt tiếng Việt
// Mã bộ môn: nha-chu, noi-nha, phuc-hinh, chinh-hinh, rang-tre-em, phau-thuat, implant,
//            benh-hoc-mieng, x-quang, nha-cong-dong, khop-can, vat-lieu, co-so, khac
// Giữ nguyên id cũ khi sửa nội dung để không mất tiến độ ôn.
window.DATA = {
  updated: "2026-12-05",
  items: [],
  topics: [
    {"id": "bang-tram-xoang-ii", "title": "Băng trám xoang II – đặt băng tại ghế từng bước", "bm": "noi-nha", "status": "xong", "link": "chuyen-de/bang-tram-xoang-ii.html", "summary": "Lộ trình 9 bước tại ghế: đánh giá trước điều trị, cách ly và tiền chêm, đọc xoang để chọn hệ thống, chọn cỡ và đặt băng, chêm, vòng tách, kiểm tra, dán và đắp thành bên, tháo băng và đánh giá.", "tags": ["xoang II", "băng trám", "chêm", "vòng tách"], "date": "2026-12-05", "createdAt": "2026-12-05T15:00:00Z"},
    {"id": "chon-chem-xoang-ii", "title": "Chọn chêm xoang II trên phim cánh cắn – phân tích bài báo (J Clin Med 2024)", "bm": "noi-nha", "status": "xong", "link": "chuyen-de/chon-chem-xoang-ii.html", "summary": "Đọc bài Gancedo-Gancedo 2024: chọn chêm trước thủ thuật bằng đo khoảng hở kẽ cổ răng trên phim cánh cắn (mốc 2 mm trên mào xương). Pilot 60 BN: ít chêm hơn, ít rách mô, tiếp xúc và khít sát bờ 100%. Có công cụ tra chêm.", "tags": ["xoang II", "chêm", "phân tích bài báo", "phim cánh cắn"], "date": "2026-12-05", "createdAt": "2026-12-05T15:00:00Z"},
    {"id": "bom-rua-noi-nha", "title": "Quy trình bơm rửa trong nội nha", "bm": "noi-nha", "status": "xong", "link": "chuyen-de/bom-rua-noi-nha.html", "summary": "NaOCl, EDTA/HEDP, CHX và tương tác hóa học; kim lỗ bên, các phương pháp kích hoạt (PUI, sonic, ANP, laser); phác đồ nền và theo tình huống; tai biến hypoclorit và xử trí. Theo ESE S3 2023.", "tags": ["nội nha", "bơm rửa", "NaOCl", "EDTA"], "date": "2026-12-05", "createdAt": "2026-12-05T15:00:00Z"},
    {"id": "phim-phan-giac", "title": "Kỹ thuật chụp phim quanh chóp phân giác", "bm": "x-quang", "status": "xong", "link": "chuyen-de/phim-phan-giac.html", "summary": "Tư thế đầu, các bước chụp, bảng góc đứng tham chiếu, cách nhớ điểm đặt côn, cách hiểu góc đứng (+/−), tiêu chuẩn phim đạt. Có sơ đồ Cieszynski tương tác.", "tags": ["phân giác", "phim quanh chóp", "góc đứng"], "date": "2026-12-05", "createdAt": "2026-12-05T15:00:00Z"},
    {"id": "tram-bit-ong-tuy", "title": "Quy trình trám bít ống tủy trong nội nha", "bm": "noi-nha", "status": "xong", "link": "chuyen-de/tram-bit-ong-tuy.html", "summary": "Mục tiêu sinh học và tiêu chuẩn trước trám bít, vật liệu đang dùng, so sánh các kỹ thuật và chọn kỹ thuật, quy trình từng bước, đánh giá chất lượng và xử trí tai biến. Theo ESE S3 2023.", "tags": ["nội nha", "trám bít", "gutta-percha", "sealer"], "date": "2026-12-05", "createdAt": "2026-12-05T15:00:00Z"},
    {"id": "viem-nha-chu-aap-efp-2017", "title": "Viêm nha chu – Định nghĩa ca bệnh, Giai đoạn & Độ tiến triển (AAP/EFP 2017)", "bm": "nha-chu", "status": "xong", "link": "chuyen-de/viem-nha-chu-aap-efp-2017.html", "summary": "Định nghĩa ca bệnh, dữ liệu thăm khám, phân loại Giai đoạn (Staging) và Độ tiến triển (Grading), công thức chẩn đoán, cạm bẫy lâm sàng; có câu nhớ.", "tags": ["nha chu", "AAP/EFP 2017", "staging", "grading"], "date": "2026-12-05", "createdAt": "2026-12-05T15:00:00Z"},
    {"id": "thuoc-la-tuong-quan-tam", "title": "Ghi tương quan tâm bằng thước lá để làm máng nhai ổn định", "bm": "khop-can", "status": "xong", "link": "chuyen-de/thuoc-la-tuong-quan-tam.html", "summary": "Định nghĩa CR theo GPT-10 (vị trí trước–trên), cơ chế giải lập trình của thước lá, lực cắn và vị trí lồi cầu, so sánh 6 kỹ thuật định vị CR, kỹ thuật của Long (1973) và Campbell (2013) áp dụng khi làm máng.", "tags": ["khớp cắn", "tương quan tâm", "thước lá", "máng nhai"], "date": "2026-12-05", "createdAt": "2026-12-05T15:10:00Z"}
  ],
  cards: [],
  papers: []
};
