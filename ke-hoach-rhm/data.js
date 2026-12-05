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
  topics: [],
  cards: [],
  papers: []
};
