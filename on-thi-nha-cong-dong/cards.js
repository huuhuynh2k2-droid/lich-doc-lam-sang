/* Bộ thẻ ôn thi Nha cộng đồng. Mỗi thẻ: [id, câu hỏi, đáp án]. KHÔNG đổi id của thẻ đã có (tiến độ lưu theo id). */
window.DECK = [
{id:'s',tag:'Bài 5',title:'Dự phòng sâu răng',secs:[
{t:'Ba cấp dự phòng',c:[
['s01',`Dự phòng sâu răng cấp 1, cấp 2, cấp 3: mỗi cấp nhằm làm gì?`,`• Cấp 1: ngăn chặn sự xuất hiện của bệnh, duy trì sự cân bằng sinh lý.
• Cấp 2: phát hiện sớm và ngăn chặn sự phát triển của bệnh.
• Cấp 3: giảm thiểu mất chức năng, khôi phục chức năng hiệu quả.`],
['s02',`Mỗi cấp dự phòng ứng với giai đoạn nào trong tiến trình của sang thương sâu răng?`,`• Cấp 1 (sơ cấp): tiền lâm sàng, chưa có sang thương (răng lành mạnh).
• Cấp 2 (thứ cấp): chẩn đoán sớm, sang thương chưa tạo lỗ (đốm trắng).
• Cấp 3 (tam cấp): chẩn đoán muộn, sang thương đã tạo lỗ sâu rõ.`],
['s03',`Mục tiêu điều trị chính của từng cấp dự phòng sâu răng?`,`• Cấp 1: duy trì cân bằng sinh lý, ngăn bệnh khởi phát.
• Cấp 2: điều trị không phẫu thuật (tái khoáng hóa, ngừng tiến triển).
• Cấp 3: điều trị phẫu thuật, phục hồi hình thể và chức năng.`],
['s04',`Các biện pháp thuộc dự phòng sâu răng cấp 1 (tại nhà/cộng đồng và tại phòng khám)?`,`Tại nhà / cộng đồng: kem đánh răng Fluor, nước uống Fluor hóa, kiểm soát chế độ ăn (VSRM, giảm đường).
Tại phòng khám: tư vấn VSRM và dinh dưỡng; Sealant dự phòng (R6, R7).
Ý chung: thay đổi tính nhạy cảm với bệnh ở người dễ mắc, giảm nguy cơ phơi nhiễm.`],
['s05',`Các biện pháp thuộc dự phòng sâu răng cấp 2 (tại nhà/cộng đồng và tại phòng khám)?`,`Tại nhà / cộng đồng: súc miệng NaF 0,05%; kem Fluor 5.000 ppm; nhai gum Xylitol.
Tại phòng khám: bôi Vec-ni Fluor / Gel APF; Sealant điều trị trên sâu men.
Ý chung: khám sàng lọc, khám định kỳ, điều trị không thủ thuật.`],
['s06',`Các biện pháp thuộc dự phòng sâu răng cấp 3 (tại nhà/cộng đồng và tại phòng khám)?`,`Tại nhà / cộng đồng: VSRM quanh miếng trám; Gel Fluor 0,5% tại nhà; súc miệng kháng khuẩn.
Tại phòng khám: trám bảo tồn PRR, RMGI, Composite, Sandwich, Amalgam; phục hình.`],
['s07',`Sơ đồ ba cấp dự phòng theo tiến triển sâu răng (Fejerskov & Nyvad, Hình 15-1) sắp xếp các mốc theo trình tự nào?`,`Tiếp xúc nguy cơ (pha tiền lâm sàng) → khởi phát bệnh → chưa tạo lỗ (chẩn đoán sớm) → đã tạo lỗ (chẩn đoán muộn) → điều trị.
• Dự phòng cấp 1: duy trì cân bằng sinh lý.
• Dự phòng cấp 2: điều trị không phẫu thuật.
• Dự phòng cấp 3: điều trị phẫu thuật phục hồi.
Toàn bộ chuỗi = kiểm soát bệnh.`],
['s08',`Dự phòng sâu răng trên lâm sàng bắt đầu bằng những bước nào?`,`Bắt đầu bằng:
• Khám phát hiện tổn thương sâu răng.
• Đánh giá nguy cơ.
→ Đưa ra kế hoạch dự phòng cấp 1, 2 hay 3.
→ Tích hợp vào kế hoạch điều trị.`]
]},
{t:'Bốn lưu đồ sang thương sớm',c:[
['s10',`Bốn lưu đồ ngăn ngừa và điều trị sớm tổn thương sâu răng áp dụng cho bốn vị trí nào? Thời gian tái đánh giá của từng lưu đồ?`,`• Hố rãnh (Hình 15-2): mỗi 6–12 tháng.
• Mặt tiếp cận (Hình 15-3): X-quang sau 12 tháng.
• Bề mặt láng (Hình 15-4): mỗi 3, 6 hoặc 12 tháng.
• Chân răng (Hình 15-5): mỗi 3–6 tháng.`],
['s11',`Lưu đồ hố rãnh: răng KHÔNG có sang thương sâu nhưng hình thái hố rãnh nhạy cảm. Xử trí theo mức nguy cơ?`,`• Nguy cơ thấp: không điều trị.
• Nguy cơ trung bình / cao: trám bít hố rãnh (Sealant).
Tái đánh giá sau 6–12 tháng.`],
['s12',`Lưu đồ hố rãnh: tổn thương khu trú ở men; nghi ngờ sâu ngà; tạo lỗ rõ. Xử trí từng trường hợp?`,`• Tổn thương khu trú ở men: trám bít hố rãnh (Sealant).
• Nghi ngờ sâu ngà: nguy cơ thấp / trung bình → Sealant; nguy cơ cao → phục hồi nhựa phòng ngừa (PRR) hoặc Amalgam.
• Tạo lỗ sâu rõ rệt hoặc có bằng chứng sâu ngà rõ: PRR hoặc phục hồi Amalgam.
Tái đánh giá nguy cơ và sang thương / Sealant / phục hồi sau mỗi 6–12 tháng.`],
['s13',`Tổn thương hố rãnh được phát hiện dựa trên ba tiêu chuẩn nào?`,`• Màu sắc: đốm trắng đục hoặc đổi màu nâu/đen ở đáy rãnh.
• Hình thái: độ sâu, khe trũng hẹp của hệ thống hố rãnh.
• X-quang: phim cánh cắn phát hiện thấu quang dưới mặt nhai.`],
['s14',`Ba dấu hiệu được xem là "bằng chứng sâu ngà rõ" ở hố rãnh?`,`• Nhìn thấy ngà sâu: đáy rãnh đã sụp đổ lộ ngà.
• Đổi màu / ánh đục xuyên qua men: bóng đục nhìn xuyên qua men răng (không phải vết dính ngoại lai).
• Thấu quang ngà trên X-quang: vùng thấu quang vượt quá ranh giới men–ngà (DEJ).`],
['s15',`Ở lưu đồ hố rãnh, can thiệp theo nguy cơ gồm ba nhóm nào?`,`• Tư vấn: thay đổi chế độ ăn và kiểm soát mảng bám.
• Thủ thuật dự phòng: trám bít hố rãnh (Sealant) và bôi Fluor tại chỗ.
• Dự phòng hóa học: sản phẩm Fluor, kháng khuẩn, kích thích nước bọt.
→ Vòng lặp: đánh giá lại sang thương và nguy cơ.`],
['s16',`Phân độ chiều sâu sang thương mặt tiếp cận trên phim X-quang cánh cắn: C1 đến C5 là gì?`,`• C1: < 1/2 chiều dày men răng mặt bên.
• C2: > 1/2 men răng, chưa vượt qua DEJ.
• C3: vượt nhẹ qua ranh giới men–ngà (DEJ).
• C4: < 1/2 chiều dày ngà răng về phía tủy.
• C5: ≥ 1/2 chiều dày ngà răng về phía tủy.
Phương tiện phát hiện: phim cánh cắn, truyền quang sợi quang (FOTI).`],
['s17',`Lưu đồ mặt tiếp cận: xử trí tổn thương C1/C2, C3, C4/C5 theo mức nguy cơ?`,`• C1 hoặc C2: nguy cơ thấp → không điều trị; trung bình / cao → liệu pháp tái khoáng hóa.
• C3: nguy cơ thấp / trung bình → tái khoáng hóa; nguy cơ cao → phục hồi.
• C4 hoặc C5: phục hồi (Amalgam, Composite, hoặc Sandwich với RMGI ở bờ nướu).
Tái đánh giá nguy cơ, tiến triển sang thương và sâu thứ phát bằng phim X-quang sau 12 tháng.`],
['s18',`Ý nghĩa lâm sàng của sang thương mức C3 trên X-quang mặt tiếp cận?`,`Khoảng 60–80% sang thương C3 trên X-quang chưa tạo lỗ trên lâm sàng.
→ Nếu nguy cơ thấp / trung bình: ưu tiên TÁI KHOÁNG HÓA, không khoan trám.`],
['s19',`AM, RC, RMGI là gì? Kỹ thuật Sandwich ở mặt tiếp cận đặt vật liệu thế nào?`,`• AM: phục hồi Amalgam.
• RC: phục hồi nhựa Composite.
• RMGI: xi măng GIC tăng cường nhựa (phóng thích Fluor).
Sandwich mặt tiếp cận: đặt RMGI ở bờ nướu, phủ Composite (RC) ở mặt nhai.`],
['s20',`Lưu đồ bề mặt láng: xử trí sang thương chưa tạo lỗ và đã tạo lỗ?`,`• Chưa tạo lỗ (đốm trắng / đốm nâu): nguy cơ thấp → không điều trị; trung bình / cao → liệu pháp tái khoáng hóa.
• Đã tạo lỗ: phục hồi bằng Composite (RC), Sandwich RMGI hoặc Amalgam (AM).
Tái đánh giá sau mỗi 3, 6 hoặc 12 tháng.`],
['s21',`Trên bề mặt láng, phân biệt đốm đang hoạt động và đốm ngừng tiến triển bằng gì? Còn phương tiện nào hỗ trợ?`,`• Đốm trắng phấn khi thổi khô: đang hoạt động.
• Đốm nâu cứng bóng: ngừng tiến triển.
• Hình thái: đánh giá sự toàn vẹn hay sụp đổ bề mặt men.
• Huỳnh quang ánh sáng định lượng (QLF): định lượng sớm mức độ mất khoáng men.`],
['s22',`Khi sang thương mặt láng đã tạo lỗ: lúc nào trám Composite đơn thuần, lúc nào làm Sandwich RMGI và làm ra sao?`,`• RC: trám Composite đơn thuần khi bờ xoang hoàn toàn nằm trong men răng.
• RMGI Sandwich: đặt RMGI ở phía trong và tại tất cả các bờ ngà; phủ lớp Composite (RC veneer) ở mặt ngoài để đạt thẩm mỹ tối ưu.`],
['s23',`Dự phòng theo nguy cơ ở sang thương bề mặt láng gồm những gì?`,`• Tư vấn: thay đổi chế độ ăn; VSRM kiểm soát mảng bám cổ răng (nhất là khi mang mắc cài chỉnh nha).
• Thủ thuật dự phòng: bôi Fluoride tại chỗ (Vec-ni Fluor 2,26%).
• Dự phòng hóa học: kem Fluor, nước súc miệng Fluor, kháng khuẩn, kích thích nước bọt.`],
['s24',`Lưu đồ chân răng: quyết định dựa trên hai đặc điểm nào của sang thương, và xử trí từng tình huống?`,`Dựa trên độ cứng khi thăm khám nhẹ và độ sâu (< 0,5 mm so với > 0,5 mm).
• Cứng (có hoặc không đổi màu): nguy cơ thấp → không điều trị; trung bình / cao → tái khoáng hóa.
• Mềm và nông (< 0,5 mm): nguy cơ thấp / trung bình → tái khoáng hóa; nguy cơ cao → phục hồi.
• Mềm và sâu hơn (> 0,5 mm): phục hồi chân răng (RMGI, Sandwich RMGI + RC, hoặc Amalgam).
Tái đánh giá sau mỗi 3–6 tháng.`],
['s25',`Tiêu chí số 1 để phát hiện và theo dõi sâu chân răng là gì?`,`Độ cứng: sâu hoạt động có bề mặt mềm / dai như da; khi tái khoáng hóa sẽ trở nên cứng và bóng.
Thêm: hình thái (ước tính độ sâu khuyết hổng < 0,5 mm hay > 0,5 mm); X-quang phát hiện sâu chân răng vùng kẽ.`],
['s26',`Vì sao sang thương chân răng cần tái khám sớm (3–6 tháng)?`,`Ngưỡng pH tới hạn cao: ngà và xê măng chân răng khử khoáng ở pH khoảng 6,2–6,7 (so với 5,5 của men răng) → tiến triển nhanh hơn.`],
['s27',`Dự phòng hóa học chuyên biệt cho sâu chân răng? Vật liệu phục hồi chân răng được chọn thế nào?`,`Dự phòng hóa học: chải Gel Fluor trên bàn chải tại cổ răng / kem Fluor 5.000 ppm; bôi Vec-ni Fluor và kích thích nước bọt.
Vật liệu:
• RMGI (lựa chọn số 1): liên kết hóa học với ngà / xê măng, phóng thích Fluor mạnh ngăn sâu thứ phát.
• Sandwich: RMGI bên trong và tại các bờ ngà, phủ RC veneer mặt ngoài nếu cần thẩm mỹ.
• Amalgam: vùng răng sau khó cô lập ẩm.`]
]},
{t:'Fluoride tại chỗ',c:[
['s30',`Ba nhóm biện pháp dự phòng sâu răng chủ đạo trên lâm sàng?`,`• Sử dụng Fluoride tại chỗ (bảo vệ hóa học).
• Trám bít hố rãnh (che phủ cơ học).
• Kiểm soát chế độ ăn (kiểm soát nguyên nhân).`],
['s31',`Bôi Fluoride tại chỗ làm giảm tỉ lệ sâu răng bao nhiêu? ADA xác định những sản phẩm nào đủ bằng chứng cho người nguy cơ cao?`,`Giảm tỉ lệ sâu răng từ 20% đến 40%.
4 sản phẩm:
• Fluoride varnish 2,26% (= Vec-ni NaF 5%, 22.600 ppm F): bám dính lâu, an toàn cho cả trẻ < 6 tuổi.
• Gel APF 1,23% (12.300 ppm F): đặt máng tại phòng khám trong 4 phút.
• Gel / paste Fluoride 0,5% (= 1,1% NaF, 5.000 ppm F): kê đơn dùng tại nhà cho nhóm nguy cơ cao.
• Nước súc miệng Fluoride 0,09% (= 0,2% NaF, ~900 ppm F): cho người trên 6 tuổi.`],
['s32',`Vec-ni Fluor: đối tượng thích hợp nhất, cơ chế tác dụng và lịch bôi duy trì?`,`• Đối tượng: trẻ em nguy cơ sâu răng cao; đặc biệt thích hợp với trẻ dưới 6 tuổi (đông cứng nhanh, tránh nuốt phải Fluor).
• Cơ chế: kết dính cao vào bề mặt men ngay khi gặp nước bọt → tối đa hóa sự tiếp xúc của bề mặt răng với ion Fluor trong nhiều giờ.
• Bôi định kỳ: 2 lần/năm (mỗi 6 tháng) ở nhóm nguy cơ trung bình; 4 lần/năm (mỗi 3 tháng) ở nhóm nguy cơ cao.`],
['s33',`So sánh hai phác đồ nước súc miệng Fluor: nồng độ, tần suất, nơi áp dụng.`,`• NaF 0,2% (~900 ppm F): 1 lần/tuần, 10 mL trong 1 phút → chương trình Nha học đường tại trường học.
• NaF 0,05% (~230 ppm F): hàng ngày, 10 mL trong 1 phút → cá nhân dùng tại nhà (nguy cơ trung bình – cao).
Hiệu quả của súc miệng hàng ngày chỉ cao hơn một ít so với hàng tuần, nhưng chi phí cao hơn và khó duy trì trên thực tế hơn.`],
['s34',`Kem đánh răng có Fluor: nồng độ đã chứng minh hiệu quả, mức giảm sâu răng, các hoạt chất?`,`• Nồng độ 1.000–1.500 ppm đã được chứng minh hiệu quả ngăn ngừa sâu răng.
• Nghiên cứu: giảm sâu răng 24% ở trẻ em khi theo dõi ít nhất 1 năm.
• Hoạt chất: SnF₂, NaF, sodium monofluorophosphate (MFP), amine fluoride.`],
['s35',`Nồng độ (ppm) và lượng Fluor của các chế phẩm bôi tại chỗ chuyên nghiệp (Bảng 25.4, phần 1)?`,`• Vec-ni NaF 5% (2,26% F): 22.600 ppm; 9 mg F trong liều đơn 0,4 mL.
• Gel / bọt / bột đánh bóng APF 1,23%: 12.300 ppm; 62 mg F trong 5 g.
• Dung dịch SnF₂ 8%: 19.363 ppm; 97 mg F trong 5 mL.
• Gel / dung dịch NaF 2%: 9.050 ppm; 44 mg F trong 5 mL.
• Bạc diamine fluoride (SDF) 38% (5% F): 44.800 ppm; 1,3 mg F trong 0,03 mL (1 giọt).`],
['s36',`Nồng độ (ppm) và lượng Fluor của nước súc miệng và kem đánh răng (Bảng 25.4, phần 2)?`,`Nước súc miệng (trong 10 mL):
• NaF 0,2% hàng tuần: 905 ppm; 9 mg F.
• NaF 0,05% hàng ngày: 226 ppm; 2 mg F (2,26 mg).
• SnF₂ 0,1% hàng ngày: 242 ppm; 2 mg F.
• APF 0,1% F (tuần) / 0,022% F (ngày): 1.000 / 200 ppm; 10 mg / 2 mg F.
Kem đánh răng:
• MFP 0,76%: 1.000 ppm; 1,0 mg/g.
• NaF 0,243% / SnF₂ 0,454%: 1.105 / 1.100 ppm; 1,1 mg/g.
• NaF 1,1% (kê đơn): 5.000 ppm; 5,0 mg/g.
Lượng kem trung bình trên bàn chải khoảng 1 g.`],
['s37',`Các thông số quy đổi để ước tính lượng Fluor trong sản phẩm nha khoa?`,`• 1 ppm = 1 phần triệu; 0,1% = 1.000 ppm = 1 mg/mL hoặc 1 mg/g.
• Trọng lượng nguyên tử: Na = 23, F = 19, Sn = 119, P = 31, O = 16.
• Hợp chất thường gặp: NaF (M = 42), SnF₂ (M = 157), Na₂PO₃F (M = 144).`],
['s38',`Bài tập: 10 mL nước súc miệng NaF 0,05% chứa bao nhiêu mg Fluor?`,`0,05% = 0,5 mg NaF/mL → 10 mL chứa 5 mg NaF.
Tỉ lệ khối lượng F trong NaF = 19/42.
→ 5 × 19/42 ≈ 2,26 mg F (khớp bảng 25.4: 226 ppm, 2 mg F trong 10 mL).`],
['s39',`Bài tập: 1 tuýp kem Colgate MFP 181,8 g (chứa 0,76% Na₂PO₃F) chứa bao nhiêu mg Fluor?`,`Lượng MFP = 181,8 g × 0,76% ≈ 1,382 g.
Tỉ lệ khối lượng F trong Na₂PO₃F = 19/144.
→ 1,382 × 19/144 ≈ 0,182 g ≈ 182 mg F.
(Tương ứng khoảng 1.000 ppm = 1 mg F/g kem. Kết quả tính theo công thức của bài, slide chỉ nêu đề.)`],
['s40',`Hướng dẫn dùng Fluor cho phụ nữ mang thai, trẻ 0–6 tháng và trẻ 6–12 tháng?`,`• Phụ nữ mang thai: không chỉ định bổ sung Fluor đường uống; dùng kem đánh răng Fluor và uống nước có Fluor; khám răng định kỳ trong thai kỳ.
• Trẻ 0–6 tháng: không khuyến cáo bổ sung Fluor đường uống; uống nước có Fluor; theo dõi lịch bổ sung Fluor (sau 6 tháng tuổi).
• Trẻ 6–12 tháng: bổ sung đường uống nếu được nhân viên y tế kê đơn; chải răng với lượng nhỏ kem Fluor, uống nước Fluor; bắt đầu chải khi mọc chiếc răng sữa đầu tiên.`],
['s41',`Hướng dẫn dùng Fluor cho trẻ 1–24 tháng và trẻ 2–3 tuổi?`,`• Trẻ 1–24 tháng: bổ sung đường uống nếu được kê đơn; chải răng lượng nhỏ kem Fluor, uống nước Fluor. Lượng kem bằng hạt đậu nhỏ / vệt mờ (smear); người chăm sóc trực tiếp chải răng.
• Trẻ 2–3 tuổi: bổ sung đường uống theo chỉ dẫn; bôi Fluor chuyên nghiệp khi cần; chải răng kem Fluor, uống nước Fluor. Lượng kem hạt đậu nhỏ, cha mẹ chải răng; hướng dẫn trẻ không nuốt kem và nước súc miệng.`],
['s42',`Hướng dẫn dùng Fluor cho trẻ 3–12 tuổi và cho thanh thiếu niên, người lớn, người cao tuổi? Nguy cơ nhiễm Fluor răng ở từng nhóm?`,`• Trẻ 3–12 tuổi: uống nước có Fluor; kem đánh răng có Fluor; viên bổ sung theo chỉ dẫn; bôi Fluor chuyên nghiệp nếu nguy cơ trung bình hoặc cao; nước súc miệng Fluor tại nhà cho trẻ nguy cơ cao nếu trẻ > 5 tuổi. Nguy cơ nhiễm Fluor răng rất thấp (chỉ còn nguy cơ tối thiểu cho đến 8 tuổi).
• Thanh thiếu niên, người lớn, người cao tuổi: nước có Fluor; kem có Fluor; bôi Fluor chuyên nghiệp khi cần; nước súc miệng hoặc Gel Fluor tại nhà cho người nguy cơ sâu răng cao. Không có nguy cơ nhiễm Fluor răng.`],
['s43',`Hai điểm nhớ cốt lõi về Fluor theo tuổi: mốc 6 tuổi và mốc 8 tuổi nói lên điều gì?`,`• Trẻ dưới 6 tuổi: không chỉ định nước súc miệng chứa Fluor (phản xạ nuốt chưa hoàn thiện) → ưu tiên Vec-ni Fluor 2,26%.
• Mốc 8 tuổi: sau 8 tuổi, thân răng của các răng vĩnh viễn (trừ răng khôn) đã khoáng hóa xong nên không còn nguy cơ nhiễm Fluor men răng.`],
['s44',`Ghi chú trên lớp: nồng độ Fluor trong kem đánh răng theo tuổi?`,`• Fluor ảnh hưởng ở giai đoạn hình thành men răng.
• Trẻ < 6 tuổi: tối đa 1.000 ppm.
• Trẻ > 8 tuổi: gần như không ảnh hưởng, nên có thể dùng như người lớn.
• Người lớn: 1.450 ppm.
(Ghi chú viết tay trên lớp, không nằm trên slide.)`],
['s45',`Ghi chú trên lớp về SDF (bạc diamine fluoride): dùng khi nào và lưu ý gì?`,`• Không sử dụng để dự phòng sâu răng.
• Chỉ sử dụng điều trị khi không thể trám răng.
• Vùng sâu và răng mới mọc bắt màu đen dần do độ khoáng hóa men thấp.
(Ghi chú viết tay trên lớp, không nằm trên slide.)`]
]},
{t:'Trám bít hố rãnh',c:[
['s50',`Miếng trám bít hố rãnh nguyên vẹn giúp giảm sâu răng tới bao nhiêu? Điều gì xảy ra khi trám kín một sang thương sâu sớm đang hoạt động?`,`• Miếng trám bít hố rãnh nguyên vẹn giúp giảm sâu răng tới 99%.
• Sang thương sâu răng sớm được trám bít hố rãnh kín, ngay cả khi đang hoạt động: số lượng vi khuẩn bên dưới giảm nhiều, sâu răng ngừng tiến triển.`],
['s51',`Vì sao nói Sealant có "vai trò kép" trong dự phòng?`,`• Dự phòng cấp 1: áp dụng cho răng lành mạnh có hố rãnh sâu nhạy cảm → ngăn khởi phát sâu răng.
• Dự phòng cấp 2: áp dụng cho sâu răng sớm ở mặt nhai (chưa tạo lỗ) → ngừng tiến triển sâu răng.`],
['s52',`Chỉ định trám bít hố rãnh theo răng và mốc tuổi?`,`• Răng số 6 (R6): 6–7 tuổi.
• Răng số 7 (R7): 12–13 tuổi.
• Răng tiền cối (R4, R5): chỉ định cho bệnh nhân có nguy cơ sâu răng cao và hay bị sâu ở mặt nhai.
Ghi chú trên lớp: răng mới mọc, răng trũng rãnh, răng cối, răng tiền cối, răng cối sữa giai đoạn 3–4 tuổi → nguy cơ cao sâu răng → trám bít hố rãnh.`],
['s53',`Tỉ lệ thành công của Sealant phụ thuộc vào gì? Con số thành công ban đầu, thời điểm mất miếng trám nhiều nhất, lịch tái khám?`,`• Phụ thuộc kỹ thuật của người trám (khả năng cô lập răng).
• Tỉ lệ thành công ban đầu > 90%; tỉ lệ mất miếng trám cao nhất là ngay sau khi trám.
• Cần tái khám trong vòng 1 năm để đánh giá chất lượng miếng trám.
• Ngay cả khi miếng trám bị mất, tác dụng bảo vệ khỏi sâu răng của nó vẫn đạt được.`]
]},
{t:'Kiểm soát chế độ ăn',c:[
['s60',`Mục đích của phòng ngừa sâu răng liên quan đến chế độ ăn là kiểm soát năm yếu tố nào?`,`1. Tần suất tiêu thụ đường: giảm số lần ăn/uống đồ ngọt giữa các bữa chính.
2. Tổng lượng đường tiêu thụ: hạn chế tổng lượng đường tự do nạp vào hàng ngày.
3. Số lượng bữa ăn: tổng số bữa (chính + ăn vặt) không quá 6 bữa/ngày.
4. Chất lượng chế độ ăn uống: khẩu phần đa dạng và cân bằng dưỡng chất.
5. Thực phẩm bảo vệ răng: tăng thực phẩm chống sâu răng (anticariogenic) và kìm hãm sâu răng (cariostatic).`],
['s61',`Sơ đồ phân loại đường: tổng lượng đường chia thành những nhóm nào, nhóm nào gây sâu răng chủ yếu?`,`Tổng lượng đường (đường đơn giản): tất cả monosaccharide và disaccharide, gồm:
• Đường nội sinh (intrinsic): nằm trong cấu trúc tế bào nguyên vẹn của trái cây và rau củ.
• Đường sữa (lactose): có tự nhiên trong sữa và sản phẩm sữa.
• Đường ngoại sinh không từ sữa / đường tự do (free sugar): NHÓM GÂY SÂU RĂNG CHỦ YẾU, gồm:
  – Đường thêm vào (added): đường đơn hoặc đôi do nhà sản xuất, người nấu hoặc người tiêu dùng thêm vào.
  – Đường tự nhiên tự do: mật ong, si-rô, nước ép trái cây/rau củ 100%, nước ép cô đặc.
Xylitol, chất xơ thuộc nhóm carbohydrate nhưng không gây sâu răng.`],
['s62',`Thực phẩm sinh acid (acidogenic) và thực phẩm gây sâu răng (cariogenic) khác nhau thế nào? Ví dụ?`,`• Acidogenic: nhanh chóng làm giảm pH mảng bám xuống < 5,5 trong vòng 30 phút. Ví dụ: bánh ngọt nướng, ngũ cốc ăn sáng tẩm đường.
• Cariogenic: chứa carbohydrate lên men làm giảm pH mảng bám < 5,5 VÀ gây khử khoáng men răng. Ví dụ: nước ngọt nhâm nhi kéo dài; thực phẩm nhiều đường, dính bết; tinh bột chế biến tinh chế cao.`],
['s63',`Thực phẩm chống sâu răng (anticariogenic) và thực phẩm không gây sâu răng (cariostatic): định nghĩa và ví dụ?`,`• Anticariogenic: ngăn chặn hoạt động gây sâu răng khi ăn cùng hoặc ăn trước sản phẩm sinh acid. Ví dụ: kẹo cao su và kẹo ngậm Xylitol; đồ uống dùng chất thay thế đường; phô mai cứng, các loại hạt.
• Cariostatic: không bị vi khuẩn mảng bám chuyển hóa, không làm giảm đáng kể pH nước bọt. Ví dụ: protein chất lượng cao (thịt, cá, trứng); các sản phẩm từ sữa.`]
]},
{t:'Tiến bộ khoa học công nghệ',c:[
['s70',`Bốn hướng tiếp cận công nghệ sinh học hiện đại trong dự phòng sâu răng cấp 1?`,`1. Miễn dịch (vaccine).
2. Vai trò của di truyền học.
3. Sử dụng tế bào gốc.
4. Men vi sinh đường uống (probiotics).`],
['s71',`Miễn dịch phòng ngừa sâu răng (vaccine): các bằng chứng và thời điểm tiêm chủng?`,`Mục đích: ngăn chặn sự bám dính và định cư của Streptococcus mutans.
• Thử nghiệm trên khỉ và chuột: chủng ngừa kháng nguyên S. mutans giúp ít phát triển sâu răng rõ rệt.
• Thử nghiệm lâm sàng: uống kháng nguyên GTF (enzyme glucosyltransferase) → giảm tích tụ vi khuẩn trong 42 ngày.
• Miễn dịch thụ động: kháng thể truyền từ sữa mẹ sang con có tác dụng bảo vệ chống sâu răng.
• Tiêm chủng khi trẻ khoảng 1 tuổi → thiết lập miễn dịch chống sự xâm nhập của S. mutans.`],
['s72',`Vai trò của di truyền học trong sâu răng và ứng dụng trong thực hành?`,`• Yếu tố di truyền góp phần vào tính nhạy cảm và khả năng kháng sâu răng của mỗi cá thể.
• Sâu răng là bệnh liên quan cả yếu tố môi trường và di truyền.
• Thực hành: cần khai thác tình trạng sâu răng của gia đình (anh/chị/em hoặc bố mẹ) bên cạnh thông tin về chế độ ăn và vệ sinh răng miệng → can thiệp phòng ngừa chuyên sâu và càng sớm càng tốt.`],
['s73',`Sử dụng tế bào gốc trong nha khoa dự phòng: đã làm được gì, còn thách thức gì?`,`• Tiến bộ công nghệ sinh học tế bào gốc và tái tạo răng qua trung gian tế bào của chuột → tiềm năng tái tạo răng sống.
• Mô ngà, tủy, phức hợp cement–nha chu đã được tái tạo từ tế bào gốc tủy răng, dây chằng nha chu.
• Tái tạo toàn bộ cấu trúc răng như một thực thể chức năng còn là thách thức.
• Ứng dụng lâm sàng: tái tạo chân răng sinh học.`],
['s74',`Men vi sinh đường uống: định nghĩa (ISAPP), cơ chế phòng sâu răng theo Hillman và câu hỏi còn đặt ra?`,`• Định nghĩa: "các sinh vật sống, được sử dụng với lượng vừa đủ, mang lại lợi ích sức khỏe cho vật chủ" (ISAPP).
• Cơ chế (Hillman và cs.): loại bỏ yếu tố vi khuẩn gây bệnh bằng chủng S. mutans đột biến (không sinh acid lactic) → ngăn chặn quá trình phát bệnh và sự tái xuất hiện của vi khuẩn gây bệnh → ngăn ngừa tái nhiễm lâu dài.
• Câu hỏi: tính an toàn của chế phẩm sinh học? Làm thế nào để tăng cường bổ sung lợi khuẩn bền vững cho vật chủ?`],
['s75',`Đo độ dẫn điện trong phát hiện sâu răng: nguyên tắc, ứng dụng và đánh giá của Huysmans?`,`• Nguyên tắc: răng có mức khử khoáng khác nhau thì có độ dẫn điện khác nhau.
• Ứng dụng: phát hiện sớm sâu răng ở mặt nhai (dự phòng cấp 2).
• Huysmans: kết quả khác nhau khi sử dụng phương pháp này; độ nhạy cao hơn nhưng độ đặc hiệu thấp hơn so với kiểm tra bằng mắt.`],
['s76',`Laser huỳnh quang trong phát hiện sâu răng: nguyên tắc, bằng chứng và hạn chế?`,`• Nguyên tắc: dựa trên sự khác biệt về huỳnh quang quan sát được giữa men răng lành mạnh và men răng khử khoáng.
• Đã được chứng minh phát hiện sâu răng mặt nhai ở cả nghiên cứu in vivo và in vitro.
• Hạn chế: không xác định được giữa tổn thương đang hoạt động và tổn thương ngừng tiến triển.`],
['s77',`Truyền quang bằng sợi quang (FOTI): nguyên tắc và dấu hiệu tổn thương ở men, ở ngà?`,`• Nguyên tắc: xác định sự thay đổi trong tán xạ và hấp thụ photon ánh sáng khi chiếu ánh sáng cường độ cao xuyên qua răng; tổn thương được phát hiện khi có hiện tượng giảm truyền quang cục bộ.
• Tổn thương ở men: bóng xám.
• Tổn thương ở ngà: bóng màu cam–nâu hoặc hơi xanh.`],
['s78',`Kết luận lâm sàng về các công nghệ mới phát hiện sâu răng sớm (đo độ dẫn điện, laser huỳnh quang, FOTI)?`,`Dù rất hứa hẹn, hiện chưa có công nghệ mới nổi nào có đủ bằng chứng để thay thế hoàn toàn các kỹ thuật chẩn đoán truyền thống (khám lâm sàng + X-quang); chúng đóng vai trò phương tiện hỗ trợ bổ sung.`]
]},
{t:'Chiến lược theo nguy cơ',c:[
['s80',`Phác đồ phòng ngừa cho nhóm NGUY CƠ THẤP?`,`• Tăng cường vệ sinh răng miệng.
• Thực hành chế độ ăn uống hợp lý.
• Sử dụng kem đánh răng có Fluor ít nhất 2 lần/ngày.
• Khuyến khích sử dụng nước có Fluor.
• Tái đánh giá nguy cơ định kỳ hàng năm (1 năm/lần).`],
['s81',`Phác đồ phòng ngừa cho nhóm NGUY CƠ TRUNG BÌNH?`,`• Ở mặt láng, mặt tiếp cận, chân răng: chỉ định súc miệng NaF 0,05% hàng ngày.
• Ở mặt nhai: chỉ định trám bít hố rãnh.
• Tái khám đánh giá mỗi 6 tháng/lần để: (1) củng cố giáo dục SKRM, chế độ ăn, kem đánh răng Fluor; (2) áp dụng Fluor tại chỗ ít nhất 2 lần/năm; (3) kiểm soát mảng bám (đánh răng và chỉ nha khoa).
• Kiểm tra chức năng tuyến nước bọt.`],
['s82',`Chiến lược phòng ngừa chuyên sâu cho nhóm NGUY CƠ CAO?`,`• Tư vấn chế độ ăn uống, hướng dẫn và củng cố vệ sinh răng miệng.
• Tăng cường chải răng với kem đánh răng có Fluor (hoặc Gel Fluor 5.000 ppm).
• Áp dụng Fluor tại chỗ chuyên nghiệp mỗi 3 tháng/lần (4 lần/năm).
• Cân nhắc kháng khuẩn / kháng sinh nếu lượng vi khuẩn S. mutans không giảm sau tư vấn ăn uống và VSRM.
• Tái khám đánh giá mỗi 3 tháng.
• Nếu nguy cơ giảm → mức độ phòng ngừa được hạ xuống tương ứng.`],
['s83',`Bảng tổng hợp dự phòng lâm sàng ở NGƯỜI TRƯỞNG THÀNH: tư vấn, dự phòng hóa học, thủ thuật theo ba mức nguy cơ?`,`• Thấp: thực hành các thói quen dự phòng; chải răng bằng kem có Fluor; tái khám định kỳ 1 năm.
• Trung bình: thực hành dự phòng, chế độ ăn, kích thích tiết nước bọt; chải răng kem Fluor + nước súc miệng Fluor hoặc Gel Fluor thay thế; bôi Fluor chuyên nghiệp, trám bít hố rãnh, tái khoáng hóa; tái khám 6 tháng.
• Cao: như trung bình, thêm TÁC NHÂN KHÁNG KHUẨN (nếu mức vi khuẩn chỉ điểm S. mutans / Lactobacilli vẫn cao); tái khám 3 tháng.
Chú thích: kích thích nước bọt nếu có chỉ định (kẹo cao su hoặc viên ngậm xylitol/sorbitol); Gel Fluor trên bàn chải cho vùng nhạy cảm cổ răng hoặc sâu chân răng.`]
]}
]},

{id:'n',tag:'Bài 6–7',title:'Dịch tễ và dự phòng bệnh nha chu',secs:[
{t:'Định nghĩa và phân loại',c:[
['n01',`Thuật ngữ "bệnh nha chu" bao gồm những bệnh chính nào? Đồng thuận phân loại gần đây nhất là gì?`,`• Gồm 2 bệnh chính: viêm nướu và viêm nha chu.
• Định nghĩa bệnh nha chu thay đổi liên tục, đến nay chưa thống nhất (Scherp, 1964 nhận xét về vô số kiểu phân loại).
• Đồng thuận gần nhất: Hội thảo Thế giới 2017 về phân loại bệnh và tình trạng nha chu – quanh implant (công bố 6/2018).`],
['n02',`Phân loại tình trạng nha chu và nướu (Hội thảo Thế giới 2017) gồm ba nhóm lớn nào?`,`1. Sức khỏe nha chu và sức khỏe nướu:
   a. Nướu lành mạnh trên mô nha chu nguyên vẹn.
   b. Nướu lành mạnh trên mô nha chu bị suy giảm: (i) BN viêm nha chu ổn định; (ii) BN không mắc viêm nha chu.
2. Viêm nướu do mảng bám răng:
   a. Chỉ liên quan đến mảng bám.
   b. Qua trung gian yếu tố nguy cơ toàn thân hoặc tại chỗ.
   c. Phì đại nướu do thuốc.
3. Bệnh nướu không do mảng bám.`],
['n03',`Bệnh nướu không do mảng bám (phân loại 2017) gồm tám nhóm nào?`,`a. Rối loạn di truyền / phát triển.
b. Nhiễm trùng đặc hiệu.
c. Tình trạng viêm và miễn dịch.
d. Quá trình phản ứng.
e. U tân sinh.
f. Bệnh nội tiết, dinh dưỡng, chuyển hóa.
g. Tổn thương do chấn thương.
h. Sắc tố nướu.`],
['n04',`Phân loại viêm nha chu 2018 (Papapanou và cs.) gồm những thể nào?`,`• Viêm nha chu: phân theo Giai đoạn (Stage) và Mức độ (Grade).
• Bệnh nha chu hoại tử: BN suy giảm nghiêm trọng / BN suy giảm tạm thời hoặc trung bình.
• Tổn thương nội nha – nha chu: có tổn thương chân răng / không tổn thương chân răng.
• Áp-xe nha chu: tình trạng cấp tính cần được nhận diện riêng.`],
['n05',`Viêm nướu do mảng bám và viêm nha chu khác nhau ở những điểm then chốt nào?`,`Viêm nướu do mảng bám:
• Không có dấu hiệu mất bám dính trên lâm sàng; giới hạn ở mô nướu.
• Loại bỏ mảng bám → mô trở về bình thường → CÓ THỂ HỒI PHỤC.
Viêm nha chu:
• Có mất bám dính, tiêu xương ổ răng; lan đến mô nâng đỡ.
• Không điều trị → lung lay răng, cuối cùng mất răng → KHÔNG HỒI PHỤC.
Chỉ một số ít vị trí viêm nướu tiến triển thành viêm nha chu; kiểm soát sớm ở giai đoạn viêm nướu là chìa khóa dự phòng.`]
]},
{t:'Đo lường',c:[
['n10',`Ba chỉ số đo tình trạng nướu: GI, BOP, PMA đo cái gì?`,`• GI – Gingival Index (Löe & Silness, 1963): chỉ số nướu kinh điển, đánh giá mức độ viêm nướu dựa trên màu sắc, cấu trúc và chảy máu.
• BOP – chảy máu khi thăm dò: thông số cơ bản để đặt ngưỡng xác định viêm nướu (Trombelli và cs., 2018).
• PMA (Papillary – Marginal – Attached): đánh giá viêm theo vùng nướu: gai nướu, nướu viền, nướu dính.`],
['n11',`PPD và CAL: đo từ đâu đến đâu, mỗi chỉ số phản ánh điều gì?`,`• PPD (độ sâu thăm dò túi nha chu): từ bờ nướu đến đáy túi. Phản ánh tình trạng viêm HIỆN TẠI.
• CAL (mất bám dính lâm sàng): từ đường nối men – xê măng (CEJ) đến đáy túi. Phản ánh tổn thương TÍCH LŨY theo thời gian.`],
['n12',`Chỉ số Russell PI: thang điểm và cách ghi nhận?`,`Điểm: 0 âm tính; 1 viêm nướu nhẹ; 2 viêm nướu; 6 viêm nướu kèm hình thành túi; 8 phá hủy tiến triển, mất chức năng nhai.
• Không sử dụng thăm dò.
• Ghi nhận tất cả răng hiện diện.
• Điểm trung bình của miệng → điểm trung bình của nhóm.`],
['n13',`Chỉ số CPITN: ý nghĩa các mã, răng chỉ điểm và cách ghi?`,`Mã: 0 không có dấu hiệu bệnh; 1 chảy máu nướu sau thăm dò nhẹ; 2 cao răng trên hoặc dưới nướu; 3 túi bệnh lý 4–5 mm; 4 túi bệnh lý ≥ 6 mm.
• 10 răng chỉ điểm: 17/16, 11, 26/27, 47/46, 31, 36/37.
• Ghi điểm cao nhất cho mỗi sextant và điểm cao nhất cho mỗi người.`],
['n14',`Khi ghi nhận bệnh nha chu trên một CÁ NHÂN, cần đánh giá ba khía cạnh nào?`,`1. Sự hiện diện (Presence): có BOP / CAL / PPD / REC ở một hoặc nhiều vị trí hay không.
2. Độ lan rộng (Extent): số lượng / tỉ lệ vị trí bị ảnh hưởng.
3. Độ nặng (Severity): độ trầm trọng / độ sâu của CAL / PPD / REC.
(REC: tụt nướu.)`],
['n15',`Khi đánh giá bệnh nha chu ở QUẦN THỂ, cần báo cáo ba thông số nào?`,`1. Tỉ lệ (Prevalence): tỉ lệ người có BOP / CAL / PPD / REC.
2. Phân bố theo mức độ lan rộng: phân bố người theo số lượng tuyệt đối hoặc tỉ lệ các vị trí bị ảnh hưởng.
3. Phân bố theo độ trầm trọng: phân bố người theo mức độ nghiêm trọng của CAL / PPD / REC.`],
['n16',`Định nghĩa ca bệnh viêm nha chu trong khảo sát cộng đồng: tiêu chuẩn cho mức trầm trọng, trung bình, nhẹ?`,`Dựa trên vị trí lân cận (interproximal), không trên cùng một răng:
• Trầm trọng: ≥ 2 vị trí lân cận có CAL ≥ 6 mm (không cùng 1 răng) VÀ ≥ 1 vị trí lân cận có PPD ≥ 5 mm.
• Trung bình: ≥ 2 vị trí lân cận có CAL ≥ 4 mm (không cùng 1 răng) HOẶC ≥ 2 vị trí lân cận có PPD ≥ 5 mm.
• Nhẹ: ≥ 2 vị trí lân cận có CAL ≥ 3 mm (không cùng 1 răng) VÀ ≥ 2 vị trí lân cận có PPD ≥ 4 mm hoặc ≥ 1 vị trí có PPD ≥ 5 mm.
• Không VNC: không có bằng chứng của ba mức trên.`],
['n17',`Hai định nghĩa viêm nha chu "nghiêm trọng" đã dùng trong các nghiên cứu trước đây (định nghĩa A và B)?`,`• Định nghĩa A: ≥ 4 vị trí có CAL ≥ 5 mm, trong đó ít nhất 1 vị trí có PPD ≥ 4 mm.
• Định nghĩa B: ≥ 2 răng có CAL ≥ 6 mm, cộng với ≥ 1 vị trí có PPD ≥ 5 mm.`]
]},
{t:'Dịch tễ học',c:[
['n20',`Dịch tễ học bệnh nha chu trả lời hai câu hỏi nào? Các yếu tố quyết định sự phân bố?`,`• Bệnh nha chu phân bố như thế nào trong cộng đồng?
• Yếu tố nào quyết định sự phân bố đó?
Yếu tố quyết định: tuổi, giới, chủng tộc, địa lý, thời gian, kinh tế – xã hội, hành vi…`],
['n21',`Diễn tiến tự nhiên của bệnh nha chu đi qua các chặng nào?`,`Mảng bám (hệ vi khuẩn phức tạp tích tụ) → viêm nướu (hồi phục được) → viêm nha chu (mất bám dính, tiêu xương) → lung lay răng (không điều trị) → mất răng (hậu quả cuối cùng).`],
['n22',`Mô hình bệnh nha chu hiện nay gồm bốn nhận định nào?`,`• Viêm nha chu nhẹ phổ biến / chiếm ưu thế.
• Viêm nướu xuất hiện trước viêm nha chu, nhưng chỉ một số ít vị trí viêm nướu phát triển thành VNC.
• Một tỉ lệ nhỏ người có biểu hiện VNC trầm trọng.
• Hầu hết viêm nướu và VNC có liên quan đến mảng bám răng có hệ vi khuẩn phức tạp.`],
['n23',`Năm đặc điểm dịch tễ của bệnh nha chu?`,`1. Tại chỗ và toàn thân: viêm nướu và VNC đều chịu tác động của yếu tố nguy cơ tại chỗ và bệnh toàn thân tiềm ẩn.
2. Không phải do lão hóa: liên quan đến tuổi do bản chất mãn tính, tích lũy, không hồi phục; tỉ lệ bệnh hệ thống cao hơn ở người lớn tuổi.
3. Không đối xứng: không phân bố đối xứng trong miệng.
4. Tiến triển gián đoạn: những đợt hoạt động xen kẽ giai đoạn không hoạt động.
5. Liên quan đường huyết: sự hiện diện và mức độ trầm trọng liên quan với kiểm soát đường huyết kém.`],
['n24',`Xu hướng bệnh nha chu theo thời gian theo Burt, Hugoson & Norderyd, Cobb, Kassebaum?`,`• Burt: cải thiện tình trạng nướu từ giữa những năm 1960 đến 1990.
• Hugoson & Norderyd: tỉ lệ viêm nướu và VNC giảm; phổ biến là VNC nhẹ – trung bình.
• Cobb và cs. (dữ liệu Mỹ): giảm dần tỉ lệ VNC trung bình – tiến triển.
• Kassebaum và cs.: tỉ lệ VNC nặng chuẩn hóa theo tuổi toàn cầu không đổi giai đoạn 1990–2010: 10,8%.`],
['n25',`Khi đọc số liệu tỉ lệ viêm nướu và viêm nha chu giữa các nghiên cứu, cần lưu ý điều gì?`,`• Viêm nướu: tham khảo Trombelli và cs. (2018) về định nghĩa ca bệnh.
• Viêm nha chu: tỉ lệ thay đổi lớn theo định nghĩa ca bệnh.
• Nhiều tổng quan lo ngại sai số do khác biệt đáng kể trong phương pháp và chất lượng của các nghiên cứu gốc.`]
]},
{t:'Yếu tố nguy cơ',c:[
['n30',`Mảng bám răng là gì? Diễn tiến hình thành theo thời gian?`,`• Chủ yếu là hệ vi khuẩn đa dạng nằm trên bề mặt răng, được bao bọc trong một ma trận các polymer từ enzym vi khuẩn và nước bọt.
• 0 giờ: răng vừa được làm sạch.
• 6–8 giờ: bắt đầu hình thành mảng bám.
• 7–14 ngày: hệ vi sinh vật phát triển thành một hệ phức tạp hơn.`],
['n31',`Yếu tố nguy cơ bệnh nha chu được chia thành những nhóm nào?`,`Không thể thay đổi: tuổi, giới, chủng tộc, địa lý, kinh tế – xã hội.
Có thể điều chỉnh:
• Hành vi: thuốc lá, vệ sinh răng miệng, rượu, đường, dinh dưỡng.
• Sức khỏe răng miệng: khô miệng, khí cụ chỉnh nha, hàm giả.
• Yếu tố khác: béo phì, thai kỳ, giấc ngủ, tâm lý, hiểu biết sức khỏe, đái tháo đường.
(Slide xếp kinh tế – xã hội vào nhóm không thể thay đổi.)`],
['n32',`Tuổi liên quan thế nào với viêm nướu và viêm nha chu?`,`• Viêm nướu: xuất hiện từ trẻ nhỏ, phổ biến và nặng lên ở tuổi vị thành niên, có xu hướng chững lại ở nhóm tuổi lớn hơn.
• Viêm nha chu tùy chỉ số: theo CAL, tỉ lệ tăng theo tuổi; theo PPD, ít thay đổi theo tuổi.
• Bệnh nha chu phá hủy mạn tính và tỉ lệ mất răng tăng dần theo tuổi.`],
['n33',`Giới tính liên quan thế nào với viêm nướu và viêm nha chu?`,`• Viêm nướu: kết quả chưa thống nhất. Brazil: giới không ảnh hưởng độ lan rộng viêm nướu ở người trưởng thành; Albandar: nam cao hơn nữ; Trung Quốc: BOP không khác biệt giữa nam và nữ ở người cao tuổi.
• Viêm nha chu: Nam > Nữ về tỉ lệ, mức độ lan rộng và độ nặng.`],
['n34',`Chủng tộc và địa lý ảnh hưởng thế nào đến tỉ lệ viêm nha chu?`,`Chủng tộc (Susin và cs.): VNC tiến triển cao nhất ở người gốc châu Phi > gốc Tây Ban Nha > gốc châu Á > thấp nhất ở người da trắng.
Địa lý:
• Albandar: VNC mạn tính thấp ở người da trắng vùng Tây Âu và Bắc Mỹ; cao ở người châu Phi và Mỹ La Tinh. Ở người Mỹ La Tinh trưởng thành, mất bám dính trung bình–nặng khá cao nhưng độ lan rộng thấp hơn người châu Á và châu Phi.
• Thomson: VNC tiến triển ở người lớn tuổi tại các nước đang phát triển cao hơn các nước phát triển.`],
['n35',`Kinh tế – xã hội liên quan thế nào với bệnh nha chu (Burt, Borrell & Papapanou, Albandar, Schuch)?`,`• Burt: viêm nướu liên quan rõ với KTXH thấp; liên quan giữa VNC và KTXH ít trực tiếp hơn.
• Borrell & Papapanou: thu nhập và trình độ học vấn là dấu hiệu mạnh cho sự xuất hiện viêm nướu.
• Albandar: nhóm KTXH thấp → tỉ lệ mất bám dính và túi nha chu cao.
• Schuch và cs.: KTXH thấp trước đó (học vấn, nghề nghiệp, thu nhập) liên quan sức khỏe nha chu kém hơn sau này.`],
['n36',`Hút thuốc lá ảnh hưởng thế nào đến bệnh nha chu và đến việc đánh giá bệnh?`,`Burt: là yếu tố nguy cơ rõ ràng của viêm nha chu; nhưng lại CHE DẤU các dấu hiệu của viêm nướu, bao gồm chỉ số chảy máu nướu → dễ đánh giá thấp mức bệnh ở người hút thuốc.`],
['n37',`Rượu, đường và dinh dưỡng: bằng chứng liên quan với bệnh nha chu?`,`• Rượu: phân tích tổng hợp 18 nghiên cứu (2016): uống rượu làm tăng nguy cơ VNC; ở nữ tăng cao hơn nam.
• Đường: do tác dụng gây viêm, là yếu tố nguy cơ bệnh nha chu. NHANES III (18–25 tuổi): tiêu thụ đường bổ sung tần suất cao liên quan độc lập với BOP và PPD ≥ 3 mm.
• Dinh dưỡng: chưa đủ bằng chứng; canxi và khoáng chất có thể quan trọng (vai trò chống oxy hóa trong phản ứng miễn dịch). Chế độ ăn giàu chất béo bão hòa và nhiều thịt liên quan mất nhiều răng hơn.`],
['n38',`Khô miệng, khí cụ chỉnh nha và hàm giả ảnh hưởng đến mô nha chu thế nào?`,`• Khô miệng: giảm hiệu quả loại bỏ mảng bám → tích lũy mảng bám → viêm.
• Chỉnh nha cố định: thay đổi thành phần vi khuẩn mảng bám → có thể viêm nướu. Giữ khoảng cố định / tháo lắp: tăng vi khuẩn và nấm men (Candida); thường trở lại bình thường vài tháng sau tháo, không tiến triển thành VNC.
• Hàm giả: tích tụ vi khuẩn và nấm; cần vệ sinh hàm giả đúng cách và định kỳ.`],
['n39',`Béo phì có phải yếu tố nguy cơ của viêm nha chu không? Bằng chứng nói gì?`,`• Người béo phì có nguy cơ VNC cao hơn 35% so với người cân nặng bình thường.
• Tuy nhiên, một nghiên cứu gần đây với dữ liệu NHANES cho thấy béo phì KHÔNG phải là yếu tố nguy cơ đối với VNC sau khi kiểm soát tất cả các yếu tố xã hội học và các yếu tố nguy cơ đã biết.`],
['n40',`Thai kỳ ảnh hưởng đến nướu thế nào, theo từng tam cá nguyệt?`,`• Là tình trạng thoáng qua làm tăng đáng kể viêm nướu mà KHÔNG kèm tăng mức độ mảng bám.
• Tam cá nguyệt I: viêm nướu bắt đầu tăng.
• Tam cá nguyệt II và III: phản ứng viêm rõ rệt.
• Sau sinh: đảo ngược.`],
['n41',`Rối loạn giấc ngủ, yếu tố tâm lý và hiểu biết sức khỏe liên quan với bệnh nha chu ra sao?`,`• Giấc ngủ: liên hệ chặt chẽ giữa ngưng thở khi ngủ do tắc nghẽn (OSA) và VNC, đặc biệt VNC trung bình/nặng. NHANES 2009–12 (N = 3.740): mối liên hệ chưa điều chỉnh giữa ngủ ít hơn 7 giờ/đêm và VNC.
• Tâm lý (Genco): căng thẳng, trầm cảm và hành vi đối phó không phù hợp là các chỉ số rủi ro; trầm cảm tự báo cáo liên quan mức độ nghiêm trọng của VNC.
• Hiểu biết sức khỏe (tổng quan hệ thống 2017): mất răng và CAL cao hơn liên quan mức hiểu biết sức khỏe răng miệng thấp.
• Đái tháo đường: kiểm soát đường huyết kém liên quan sự hiện diện và mức độ trầm trọng của bệnh.`],
['n42',`Bốn kết luận của phần dịch tễ học và yếu tố nguy cơ bệnh nha chu?`,`1. Thiếu định nghĩa thống nhất: chưa có định nghĩa bệnh nha chu có tính ứng dụng lâm sàng và được chấp nhận rộng rãi.
2. Phương pháp khác biệt lớn giữa các nghiên cứu dịch tễ học.
3. Chủ yếu nhẹ và cục bộ; chỉ một tỉ lệ nhỏ có phá hủy mức độ nặng.
4. Bốn yếu tố then chốt: tuổi cao, nam giới, vị trí kinh tế – xã hội thấp và hút thuốc lá tỉ lệ thuận với tỉ lệ, phạm vi, độ nghiêm trọng của bệnh nha chu.`]
]},
{t:'Nguyên tắc dự phòng và chải răng',c:[
['n50',`Mục tiêu của kiểm soát mảng bám là gì?`,`Kiểm soát mảng bám ở trên nướu (supragingival) và ngăn cản sự hình thành mảng bám dưới nướu (subgingival). Đây là mục tiêu phòng ngừa ban đầu.`],
['n51',`Hai nguyên tắc dự phòng bệnh nha chu?`,`A. Ngăn cản sự hình thành mảng bám:
• Loại bỏ mảng bám bằng phương pháp cơ học do cá nhân thực hiện.
• Loại bỏ mảng bám bằng phương pháp cơ học do chuyên gia nha khoa thực hiện.
• Kiểm soát mảng bám bằng hóa trị liệu.
B. Loại bỏ các yếu tố nguy cơ:
• Trong miệng: hàm giả / miếng trám chưa đúng, núm phụ, khớp cắn…
• Ngoài miệng: thói quen sống (thuốc lá, bia rượu…), stress…`],
['n52',`Loại bỏ mảng bám cơ học do cá nhân thực hiện: biện pháp chính và biện pháp hỗ trợ?`,`• Biện pháp chính: chải răng + làm sạch kẽ răng + biện pháp hỗ trợ.
• Biện pháp hỗ trợ: súc miệng, ăn chất xơ, massage nướu, nhai kẹo cao su, chế độ ăn lành mạnh, chải lưỡi.
Chải răng là biện pháp phổ biến nhất để loại bỏ mảng bám; đặt ra 4 câu hỏi: phương pháp chải, loại bàn chải, tần suất chải, bàn chải tay hay điện.`],
['n53',`Kể tên tám phương pháp chải răng.`,`1. Chải dọc (Leonard).
2. Chải ngang.
3. Chải cuộn (roll technique).
4. Rung (Charters, Stillman, Bass).
5. Xoay tròn (Fones).
6. Sinh lý (Smith).
7. Chải rãnh nướu (Bass).
8. Chà mạnh (Scrub).`],
['n54',`So sánh các phương pháp chải răng: bằng chứng nói phương pháp nào tốt nhất?`,`• Bergenholtz so sánh Bass, chải cuộn, Fones, Scrub → Bass hiệu quả hơn trong làm sạch mặt trong (mặt lưỡi).
• Bass: loại bỏ mảng bám ở đường viền nướu, có thể tới 1 mm dưới nướu.
• Chải ngang: hiệu quả cho trẻ mẫu giáo.
• Không có phương pháp chải răng nào vượt trội.`],
['n55',`Chải răng bao nhiêu lần mỗi ngày và bao lâu mỗi lần: lý thuyết và thực tế?`,`• Tần suất: 1 lần/ngày là đủ để duy trì nha chu lành mạnh; nhưng ít người làm sạch đầy đủ → ADA khuyến cáo chải răng 2 lần/ngày.
• Thời gian: 2 phút = 120 giây, chia đều cho 4 phần hàm; thực tế thời gian chải trung bình chỉ 33 giây (slide ghi ≈ 1/6 của 2 phút).
→ Phương pháp đếm số lần chải hiệu quả hơn so với sử dụng thời gian. Ví dụ Bass cải tiến: rung tại 1 vị trí trong khi đếm đến 10, lặp lại khi di chuyển bàn chải một khoảng bằng chiều dài bàn chải.`],
['n56',`Đặc điểm thiết kế bàn chải và loại bàn chải được khuyến nghị?`,`• Đầu: lông mềm hay cứng; đường kính sợi 0,17–0,2 mm; chiều dài sợi; góc nghiêng so với cán.
• Mặt phẳng lông: phẳng, gợn sóng, hình vòm, 2 tầng, chữ V.
• Cổ: góc giữa mặt phẳng bàn chải và tay cầm.
• Tay cầm: kích thước, hình dạng, độ bám.
Khuyến nghị: bàn chải lông nylon mềm, đầu nhỏ, vì làm sạch được bên dưới viền nướu khi dùng với phương pháp chải rãnh (Bass) và giảm thiểu áp lực lên mô nướu.`],
['n57',`Bàn chải điện: phân loại theo chuyển động, ưu điểm và kết luận của tổng quan Cochrane?`,`• Phân loại: dao động xoay (được nghiên cứu nhiều nhất), qua lại, đối lập (các búi liền kề xoay ngược nhau), tròn, siêu âm.
• Ưu điểm: tay cầm lớn, đầu nhỏ (lợi cho người khó khăn vận động); tích hợp bộ đếm thời gian; tạo áp lực lên nướu ít hơn (lợi cho người tụt nướu).
• Cochrane: chỉ có DAO ĐỘNG XOAY mới tốt hơn bàn chải tay trong loại bỏ mảng bám và giảm viêm nướu, và không có khả năng gây tổn thương cho nướu.`],
['n58',`Ba loại bàn chải thiết kế đặc biệt và công dụng?`,`• Bàn chải 3 đầu: làm sạch cả ba bề mặt răng trong một lần chải → giảm thời gian đánh răng xuống 1/3. Nhóm mục tiêu: trẻ em, người cao tuổi, người mắc bệnh tâm lý hoặc người suy yếu.
• Bàn chải lông màu đỏ hoặc đen: che giấu máu khi chảy nướu → giảm lo lắng khi chải.
• Hydrabrush (2011): bàn chải điện làm sạch tất cả bề mặt răng, trên và dưới, cùng lúc.`],
['n59',`Hướng dẫn chải răng bằng hình thức nào cho kết quả tốt nhất? Phương pháp "tự phản hồi" là gì?`,`• Hình thức: hướng dẫn tại phòng khám (trình diễn trực tiếp), tờ rơi / bảng tin, video.
• BN tiếp cận video hướng dẫn SAU KHI được trình diễn trực tiếp thường đạt kết quả tốt nhất và ghi nhớ bài học lâu nhất.
• Tự phản hồi: dùng dung dịch phát hiện mảng bám; dùng dải thử pH (so sánh pH trong miệng trước và sau chải răng).`]
]},
{t:'Kẽ răng, chuyên gia, hóa trị liệu',c:[
['n60',`Vì sao cần làm sạch kẽ răng? So sánh các phương tiện.`,`• 40% bề mặt răng không bao giờ được làm sạch khi chỉ đánh răng.
• Chỉ nha khoa: được khuyến cáo; chỉ 31% người trưởng thành sử dụng; đòi hỏi kỹ năng khéo léo; bằng chứng khoa học yếu.
• Bàn chải kẽ răng / tăm gỗ: chọn theo kích thước kẽ răng; bàn chải kẽ hiệu quả hơn chỉ nha khoa và tăm gỗ.`],
['n61',`Chải lưỡi và tăm nước: bằng chứng về hiệu quả?`,`• Chải lưỡi: mặt lưng lưỡi là nơi chứa vi khuẩn → tổn thương men răng, nha chu và chứng hôi miệng (Van der Velden, 1986). Làm sạch lưỡi có thể giảm tích tụ mảng bám trên răng (Gross, 1975).
• Tăm nước: kết quả nghiên cứu gây thất vọng: giảm mảnh vụn thức ăn, giảm vi khuẩn nhưng KHÔNG giảm mảng bám (nhuộm vẫn còn); có tác dụng giảm viêm nướu.`],
['n62',`Vai trò của chuyên gia nha khoa trong loại bỏ mảng bám? Khuyến cáo của AAP?`,`• Mảng bám dưới nướu tạo điều kiện thuận lợi cho viêm nha chu và chỉ có thể được loại bỏ bởi chuyên gia nha khoa.
• AAP (Hiệp hội Nha chu Hoa Kỳ): làm sạch phòng ngừa thường xuyên bởi chuyên gia có thể ngăn ngừa bệnh viêm nha chu.`],
['n63',`Bảy đặc điểm của một nước súc miệng lý tưởng?`,`1. Không độc hại.
2. Dễ chịu khi sử dụng.
3. Hấp thụ giới hạn.
4. Có tính lưu giữ (substantive).
5. Diệt khuẩn và đặc hiệu đối với vi khuẩn.
6. Thẩm thấu vào mảng bám sinh học (biofilm).
7. Gây kháng thuốc ở mức thấp.`],
['n64',`Các nhóm nước súc miệng kháng khuẩn?`,`• Chlorhexidine (CHX).
• Hợp chất phenolic.
• Halogen (iodine và natri hypochlorite); NaOCl 0,2–0,3% có hiệu quả giảm mảng bám trên nướu.
• Chất oxy hóa.
• Amoni bậc bốn (cetylpyridinium chloride – CPC).`],
['n65',`Nước súc miệng tinh dầu và CPC: cơ chế, đặc điểm, lưu ý khi dùng?`,`Tinh dầu:
• Dễ được chấp nhận → phổ biến.
• Tác động lên thành tế bào vi khuẩn → ức chế hoạt động enzyme; ngăn kết tụ vi khuẩn trên biofilm.
• Cảm giác nóng rát miệng là do tinh dầu, không phải do cồn.
CPC:
• Giảm mảng bám khi kết hợp chải răng; hiệu quả tương đương tinh dầu; an toàn cho vật liệu phục hình.
• Thiếu tương thích với thành phần kem chải răng → súc miệng sau khi chải hoặc cách xa 60 phút.`],
['n66',`Triclosan và chlorhexidine dạng nước súc miệng: so sánh, cơ chế của CHX và "tiêu chuẩn vàng"?`,`• Triclosan: an toàn và hiệu quả chống các yếu tố gây bệnh trong miệng, nhưng không hiệu quả bằng chlorhexidine.
• Chlorhexidine: liên kết với tế bào vi khuẩn và phá vỡ chúng; giảm bám dính của vi khuẩn trên biofilm; tiêu diệt vi khuẩn và nấm men → lựa chọn hàng đầu.
• CHX 0,12%, pH 5,5: "gold standard" của nước súc miệng.`],
['n67',`Kem đánh răng nào có bằng chứng giảm mảng bám / viêm nướu tốt hơn kem fluor thường?`,`• Kem triclosan/copolymer (pH 7,5): giảm trung bình 30% mảng bám trên nướu so với kem đánh răng có fluor.
• Kem chứa fluor thiếc (stannous fluoride): giảm viêm nướu so với kem chứa natri fluorid.`],
['n68',`Chương trình cộng đồng kiểm soát bệnh nha chu: vì sao cần tiếp cận toàn dân và gồm năm thành tố nào?`,`Giáo dục sức khỏe răng miệng còn nhiều khó khăn → cần cách tiếp cận toàn dân:
1. Tăng vai trò chuyên viên vệ sinh răng miệng.
2. Chuyên gia ngoài nha khoa (giáo viên và các chuyên gia khác).
3. Giáo dục phối hợp liên ngành.
4. Truyền tải thông điệp đến cộng đồng.
5. Tăng hiểu biết về sức khỏe (health literacy).`]
]}
]},

{id:'f',tag:'Bài 14',title:'Fluor trong phòng ngừa sâu răng',secs:[
{t:'Lịch sử, hóa học, phân bố',c:[
['f01',`Các mốc lịch sử của fluor trong nha khoa: 1901, 1931, 1945 và vai trò của Dean?`,`• 1901: Frederick McKay quan sát "vết màu Colorado": răng nhiễm màu nhưng ít sâu răng.
• 1931: Churchill xác định fluoride là nguyên nhân gây nhiễm màu.
• 1945: Grand Rapids (Michigan), thành phố đầu tiên trên thế giới fluor hóa nước uống.
• H. Trendley Dean: xác định nồng độ tối ưu 1 ppm, ngừa sâu răng mà không gây fluorosis nặng.`],
['f02',`Đặc điểm hóa học của fluor theo bài giảng?`,`• "Nguyên tố thứ 17", điện tích âm mạnh, đóng vai trò quan trọng trong cấu trúc khoáng vật.
• Không tồn tại tự do, luôn liên kết chặt chẽ thành hợp chất.
• Chiếm khoảng 0,06–0,09% khối lượng bụi đất, phân bố rộng khắp các tầng địa chất.`],
['f03',`Fluor phân bố trong tự nhiên thế nào (địa chất, địa lý)? Loài cây nào tích lũy fluor đặc biệt?`,`• Tồn tại trong đá và đất dưới dạng kết hợp với khoáng chất.
• Nồng độ trong đất tăng dần theo độ sâu.
• Vùng núi cao tích lũy F cao hơn vùng đồng bằng.
• F nồng độ cao: khu vực nguồn gốc trầm tích biển; Trung Đông và Bắc Phi; Nam Á, Đông Nam Á và Trung Quốc.
• Cây chè: một trong những loài siêu tích lũy fluor mạnh nhất; lá chè khô chứa trung bình 3,2–400 mg F/kg.`]
]},
{t:'Biến dưỡng và cơ chế',c:[
['f10',`Biến dưỡng fluoride trong cơ thể: hấp thu, phân bố, bài tiết?`,`• Hấp thu: nhanh qua dạ dày (75–90%) và ruột non; đỉnh máu sau 30–60 phút.
• Phân bố: 99% F trong cơ thể nằm ở mô cứng (xương, răng).
• Bài tiết: chủ yếu qua thận (nước tiểu); một lượng nhỏ qua mồ hôi, phân.`],
['f11',`Ba "nguyên tắc vàng" về tác dụng phòng sâu răng của fluor (nồng độ, thời điểm, vị trí)?`,`• Nồng độ: hiệu quả nhất khi duy trì nồng độ thấp và hằng định trong khoang miệng.
• Thời điểm: tác dụng chủ yếu xảy ra sau khi răng đã mọc.
• Vị trí: tác động chính tại giao diện mảng bám – bề mặt men.`],
['f12',`Cơ chế tăng bền men của fluor: phương trình và pH tới hạn?`,`F thay thế nhóm OH trong hydroxyapatit:
Ca₁₀(PO₄)₆(OH)₂ + 2F⁻ → Ca₁₀(PO₄)₆F₂ + 2OH⁻
• Fluoroapatit có độ hòa tan thấp nhất, kháng acid cao nhất.
• pH tới hạn: hydroxyapatit tan ở 5,5; fluoroapatit chỉ tan ở 4,5.`],
['f13',`Cơ chế tái khoáng hóa của fluor diễn ra thế nào và hiệu quả nhất ở đâu?`,`• F là chất xúc tác, lôi kéo Ca²⁺ và phosphate trong nước bọt lắng đọng vào vùng men bị khử khoáng.
• Giúp ngưng tiến triển đốm trắng, tăng độ cứng bề mặt men.
• Hiệu quả cực cao trên các bề mặt nhẵn (mặt láng).`],
['f14',`Fluor ức chế vi khuẩn bằng cơ chế nào?`,`• Ức chế enzyme enolase → chặn đường phân (tạo acid từ đường).
• Trong môi trường acid, F xâm nhập tế bào vi khuẩn → toan hóa nội bào, rối loạn enzyme, giảm sống còn và chuyển hóa.`],
['f15',`Fluor tác động lên hình thể răng thế nào (ở vùng fluor hóa nước)?`,`Một số nghiên cứu thực nghiệm: múi răng tròn hơn, hố rãnh mặt nhai nông hơn → giảm nơi trú ngụ mảng bám → góp phần giảm sâu hố rãnh.`],
['f16',`Fluoride trong mảng bám: dạng tồn tại, nồng độ và điều gì xảy ra khi pH giảm?`,`• Khoảng 95% F trong mảng bám ở dạng kết hợp (phức hợp), không phải ion tự do.
• Nồng độ trung bình: vùng không fluor hóa 5–10 mg F/kg; vùng fluor hóa 10–20 mg F/kg.
• Khi vi khuẩn chuyển hóa đường tạo acid → pH mảng bám giảm → F dạng kết hợp được phóng thích, dễ xâm nhập vào vùng men đã khử khoáng.`],
['f17',`Động học fluoride trong nước bọt: lúc nghỉ, sau chải răng, vai trò?`,`• Lúc nghỉ: nồng độ rất thấp (cao hơn 3 lần ở vùng fluor hóa).
• Sau chải răng: tăng vọt tức thì (đỉnh tăng 100–1000 lần) rồi giảm nhanh về mức bình thường.
• Vai trò: nguồn cung cấp F quan trọng cho mảng bám.`],
['f18',`Nghiên cứu Tiel–Culemborg (Hà Lan) cho kết quả gì và kết luận quan trọng là gì?`,`Ở vùng fluor hóa:
• Tổn thương ngà răng: giảm đáng kể (ngăn tiến triển sâu vào bên trong).
• Tổn thương men ban đầu: không giảm (số lượng tổn thương bề mặt vẫn tương đương).
Kết luận: fluor không ngăn chặn tổn thương sâu răng ban đầu, nhưng làm chậm tiến triển từ men vào ngà.`]
]},
{t:'Fluor toàn thân',c:[
['f20',`Fluor dạng toàn thân và dạng tại chỗ: đường tác động và các hình thức?`,`Toàn thân: qua đường tiêu hóa, tác động lên quá trình hình thành răng từ bên trong.
• Fluor hóa nước máy và nước uống; muối fluoride, sữa có fluor; viên fluor (NaF, APF).
Tại chỗ: tác động trực tiếp lên bề mặt men sau khi răng mọc, tăng tái khoáng.
• Kem đánh răng có F; nước súc miệng F; vecni (varnish) / gel F.`],
['f21',`Fluor hóa nước máy: nồng độ tiêu chuẩn, ưu điểm, nhược điểm?`,`• Nồng độ tiêu chuẩn: 0,7–1 ppm.
• Là biện pháp y tế công cộng hiệu quả nhất để dự phòng sâu răng trên diện rộng; bảo vệ liên tục, không đòi hỏi thay đổi hành vi chủ động.
• Ưu: kinh tế (chi phí rất thấp so với hiệu quả); an toàn (cơ quan y tế kiểm soát chặt, công bằng cho mọi đối tượng).
• Nhược: người dân không có quyền lựa chọn nếu dùng nước máy chung.`],
['f22',`Nước uống trường học, muối fluor, sữa fluor: thông số và nơi áp dụng?`,`• Nước uống trường học: nồng độ gấp 4 lần nước máy thông thường.
• Muối fluor: 250 mg F/kg muối.
• Sữa fluor: bổ sung F vào khẩu phần dinh dưỡng hằng ngày.
• Muối và sữa fluor: dùng cho chương trình y tế vùng sâu, vùng xa.`],
['f23',`Viên fluor: điều kiện chỉ định, liều theo tuổi, cách dùng?`,`• Điều kiện bắt buộc: nước tự nhiên < 0,3 ppm; trẻ 6 tháng – 16 tuổi (giai đoạn quan trọng của sự hình thành răng). Dạng NaF, APF.
• Liều: 6 tháng – 3 tuổi 0,25 mg/ngày; 3–6 tuổi 0,5 mg/ngày; 6–16 tuổi 1 mg/ngày.
• Cách dùng: nhai kỹ khoảng 30 giây rồi nuốt hoặc ngậm tan; dùng buổi tối sau khi vệ sinh răng miệng.`]
]},
{t:'Fluor tại chỗ',c:[
['f30',`Bốn loại hợp chất fluor tại chỗ (tên viết tắt và tên đầy đủ)?`,`• APF – Acidulated Phosphate Fluoride: fluor phosphat hóa acid.
• NaF – Sodium Fluoride: fluorua natri.
• SnF₂ – Stannous Fluoride: fluorua thiếc.
• MFP – Monofluorophosphate: monofluorophosphat.`],
['f31',`Chỉ định fluor tại chỗ gồm ba nhóm nào?`,`• Nhóm nguy cơ cao: suy giảm miễn dịch; xạ trị vùng đầu mặt cổ; tụt nướu bộc lộ chân răng.
• Giai đoạn phát triển: răng mới mọc; đang chỉnh nha; sử dụng hàm giả.
• Điều trị: sâu răng giai đoạn sớm (vết trắng); giảm nhạy cảm ngà.`],
['f32',`Fluor tại chỗ: sản phẩm nào do nhân viên nha khoa thực hiện, sản phẩm nào bệnh nhân tự dùng?`,`Nhân viên nha khoa: dung dịch NaF 2%, SnF₂ 8%; gel APF 1,23%; vecni (Duraphat, Fluorprotector); vật liệu trám, paste đánh bóng chứa F. Có nồng độ cao hơn và khả năng bám dính tốt.
Bệnh nhân tự dùng: kem chải răng hằng ngày (phổ biến nhất, nồng độ phù hợp theo lứa tuổi); nước súc miệng chứa F (bảo vệ kẽ răng khó tiếp cận); khí cụ giải phóng F tại nhà.`],
['f33',`So sánh dung dịch NaF 2% và SnF₂ 8%: pha chế, thời gian bôi, liệu trình, vị, đổi màu, kích ứng nướu.`,`NaF 2%:
• Pha 0,2 g bột / 10 ml nước; bôi 3 phút; 1 tuần/lần × 4 lần.
• Vị dễ chịu; không đổi màu răng; không kích ứng nướu.
SnF₂ 8%:
• Pha 0,8 g bột + 10 ml nước, pha dùng ngay; bôi 4 phút; 6 tháng/lần.
• Vị kim loại khó chịu; có đổi màu răng (nâu); có thể kích ứng nướu.
Lưu ý chung: không súc miệng, ăn, uống trong nửa giờ sau khi thực hiện.`],
['f34',`Vì sao không đựng dung dịch NaF 2% trong chai thủy tinh?`,`Do phản ứng với silica của thủy tinh: F⁻ + Silica → SiF₂ (theo cách ghi của bài giảng).`],
['f35',`Vecni fluor Duraphat: thành phần, đặc điểm lớp màng, chống chỉ định?`,`• Thành phần ghi trong bài: NaF 2,26%.
• Tiếp xúc nước bọt tạo lớp màng nâu vàng bảo vệ răng lâu dài; nhìn thấy rõ khi đang bôi, gần như không thấy trên răng sau đó.
• Chống chỉ định: viêm nướu lở loét; tiền sử dị ứng thành phần thuốc.`],
['f36',`Kỹ thuật và liều lượng bôi vecni fluor?`,`• Liều chuẩn: 0,3–0,5 ml cho toàn bộ hàm răng sữa.
• Không cần thổi khô sau khi bôi (vecni tự đông cứng trong nước bọt).
• Há miệng 4 phút sau khi bôi để lớp màng cố định.`],
['f37',`Dặn dò sau khi bôi vecni fluor (theo bài giảng)?`,`• 1 giờ đầu: không súc miệng, không uống, không ăn (lỏng / rắn).
• Chế độ ăn: thức ăn mềm, lỏng; tránh cứng, dai làm bong màng.
• Không chải răng đến sáng hôm sau, để duy trì tiếp xúc vecni – răng 18 giờ.`],
['f38',`Tờ hướng dẫn V-varnish Premium: thành phần và các mốc thời gian sau bôi?`,`• Vecni chứa 5% NaF, kèm TCP và xylitol, nền nhựa thông; bít ống ngà hở → dùng điều trị nhạy cảm ngà.
• Nên lưu trên răng ít nhất 4 giờ.
• Sau 1 giờ: được uống nước, ăn mềm.
• Sau 3 giờ: ăn bữa bình thường; tránh đồ nóng.
• Sau 4–6 giờ: có thể chải / súc; khuyến khích chải sau 24 giờ.
• Sau 24 giờ: được uống soda, cà phê, đồ có cồn.`],
['f39',`Vật liệu phục hồi chứa fluoride: lợi ích và so sánh lượng F giải phóng?`,`• GIC, compomer, composite cải tiến giải phóng F → tái khoáng hóa, bảo vệ mô răng, giảm vi kẽ của miếng trám → giảm nguy cơ sâu răng thứ phát.
• GIC giải phóng F cao gấp khoảng 5 lần compomer và khoảng 21 lần resin cải tiến.
• Lượng F giải phóng của GIC khoảng 480 µg/cm².`],
['f40',`Nồng độ fluor trong kem đánh răng cho người lớn và trẻ dưới 6 tuổi (tối thiểu, khuyến cáo chuẩn)?`,`• Người lớn: tối thiểu 1000 ppm; khuyến cáo chuẩn 1350–1500 ppm.
• Trẻ em < 6 tuổi: tối thiểu 500 ppm; khuyến cáo chuẩn 500–1000 ppm.
(Nguồn ghi trong bài: AAPD.)`],
['f41',`Đặc tính của bốn thành phần fluor trong kem đánh răng: NaF, MFP, SnF₂, AmF?`,`• NaF: giải phóng F nhanh, hiệu quả tức thì nhưng tác dụng ngắn.
• MFP: giải phóng F chậm thông qua thủy phân enzyme, duy trì hiệu quả lâu dài.
• SnF₂: vừa kháng khuẩn vừa cung cấp F.
• AmF (amine fluoride): bám dính tốt, tác dụng nhanh.`],
['f42',`Kem đánh răng fluor nồng độ cao kê đơn: nồng độ và ba nhóm đối tượng?`,`Nồng độ 5000 ppm (ví dụ PreviDent 5000, NaF 1,1%), dành cho:
• Nguy cơ sâu răng rất cao.
• Khô miệng mạn tính.
• Đang mang khí cụ chỉnh nha.`],
['f43',`Ba khuyến cáo sử dụng kem đánh răng fluor an toàn cho trẻ nhỏ?`,`• Lượng kem tối đa cho trẻ nhỏ: 1 hạt đậu.
• Trẻ < 6 tuổi cần người lớn giám sát khi chải để tránh nuốt kem gây nhiễm fluor.
• Bắt đầu dùng ngay khi răng sữa đầu tiên mọc để bảo vệ men sớm.`]
]},
{t:'Răng nhiễm fluor',c:[
['f50',`Răng nhiễm fluor (dental fluorosis) là gì? Biểu hiện mức nhẹ và mức nặng?`,`• Bệnh lý do dư thừa fluor trong giai đoạn hình thành men răng.
• Mức nhẹ: mảng trắng đục, răng không đều màu.
• Mức nặng: tổn thương ăn sâu vào cấu trúc, ảnh hưởng đến lớp ngà.`],
['f51',`Nguy cơ nhiễm fluor răng phụ thuộc gì? Tuổi nguy hiểm nhất và tuổi hết nguy cơ?`,`• Phụ thuộc tổng liều F từ tất cả các nguồn (nước, kem đánh răng, thuốc).
• Tuổi nguy hiểm nhất: 1–4 tuổi.
• Nguy cơ kết thúc khoảng 8 tuổi.
• Ở liều khuyến cáo, tác dụng bất lợi rõ ràng nhất của F chính là fluorosis.`],
['f52',`Cơ chế bệnh sinh và ba nhóm nguyên nhân chính của nhiễm fluor răng?`,`Cơ chế: nồng độ F cao làm rối loạn quá trình tạo men, gây bất toàn men răng do tiếp xúc hằng định với F huyết tương cao.
Nguyên nhân (dùng quá nhiều F kéo dài ở trẻ nhỏ):
• Sản phẩm vệ sinh: kem đánh răng, nước súc miệng chứa F (trẻ nuốt).
• Nguồn nước: nước uống có F tự nhiên cao.
• Y tế: lạm dụng thuốc bổ trợ chứa F.`],
['f53',`Hai biện pháp dự phòng nhiễm fluor răng?`,`1. Khử fluor ở nguồn nước có F tự nhiên cao để bảo vệ sức khỏe cộng đồng.
2. Tính toán và kiểm soát nghiêm ngặt tổng liều F hằng ngày của trẻ.`],
['f54',`Đặc điểm lâm sàng và thứ tự các răng bị ảnh hưởng trong nhiễm fluor răng?`,`• Tổn thương đối xứng hai bên; dạng vân ngang trên bề mặt răng.
• Thứ tự: răng tiền cối và răng cối lớn thứ hai (hay gặp nhất) → răng cửa hàm trên → răng cửa hàm dưới (ít nhất).
• Hình thái: mảng trắng mịn, mờ dần vào men xung quanh; gần bờ cắn răng cửa hoặc đỉnh múi; có thể lan rộng khi nặng (đặc biệt răng cối); đặc trưng đường mảnh, mờ sương (misty appearance).`],
['f55',`Phân biệt tổn thương do fluor với đục men không do fluor về hình thái, vị trí và ranh giới?`,`Do fluor:
• Đường mảnh, mờ sương; chạy theo đường tăng trưởng của men.
• Ở đỉnh múi, rìa cắn.
• Ranh giới mờ dần, hòa lẫn với men bình thường xung quanh.
Không do fluor:
• Hình tròn hoặc bầu dục.
• Khu trú trung tâm mặt láng, có thể ảnh hưởng toàn bộ thân răng.
• Ranh giới rõ ràng, dễ phân biệt với men lành.`],
['f56',`Phân biệt tổn thương do fluor với đục men không do fluor về màu sắc, răng thường gặp, thiểu sản men và hướng chiếu sáng?`,`Do fluor:
• "Trắng giấy", đục nhẹ hơn men bình thường; bờ cắn, đỉnh múi mờ như sương; không nhiễm màu lúc mới mọc.
• Răng khoáng hóa chậm (R3, 4, 5, 7, 8); hiếm ở răng cửa dưới; đối xứng 6–8 răng tương đồng; rất hiếm ở răng sữa.
• Không thiểu sản men thô; bề mặt bóng, nhẵn khi thăm dò.
• Dễ phát hiện bằng ánh sáng TIẾP TUYẾN với thân răng.
Không do fluor:
• Vàng kem, cam, đỏ đậm khi mới mọc.
• Bất kỳ răng nào, thường mặt môi răng cửa dưới; đơn lẻ 1–3 răng; hay gặp ở răng sữa.
• Thiểu sản từ không có đến nặng; bề mặt có thể ăn mòn, thô.
• Ánh sáng VUÔNG GÓC.`],
['f57',`Ba nguyên tắc chấm chỉ số Dean?`,`1. Chấm dựa trên 2 răng bị ảnh hưởng nặng nhất.
2. Nếu 2 răng có mức độ khác nhau → lấy mức độ của răng nhẹ hơn.
3. Khi nghi ngờ giữa các mức độ → luôn chọn mức độ thấp hơn.`],
['f58',`Chỉ số Dean: mô tả các mã 2, 3, 4, 5, 8, 9?`,`• Mã 2 (rất nhẹ): vùng nhỏ đục, trắng như giấy, rải rác không đều, không quá 25% mặt ngoài.
• Mã 3 (nhẹ): đục trắng 25–50% bề mặt.
• Mã 4 (trung bình): mòn men rõ rệt, nhiễm màu nâu rõ rệt.
• Mã 5 (nặng): thiểu sản nặng làm thay đổi hình dạng chung của răng; nhiều vùng mòn, lõm trũng; nhiễm màu nâu lan rộng.
• Mã 8: loại trừ.
• Mã 9: không ghi nhận.`]
]},
{t:'Ngộ độc fluor cấp',c:[
['f60',`Triệu chứng ngộ độc fluor cấp và liều có thể gây độc (PTD)?`,`• Thường gặp: buồn nôn, nôn mửa, đau bụng, tiêu chảy, tăng tiết nước bọt.
• Nặng: rung cơ, co giật, hôn mê.
• PTD (Probably Toxic Dose) = 5 mg F/kg cân nặng.`],
['f61',`Ba nguyên tắc xử trí ngộ độc fluor cấp?`,`1. Uống sữa / calci: sữa, nước vôi hoặc viên calci để kết tủa F trong dạ dày.
2. Gây nôn nếu nạn nhân còn tỉnh táo, để loại F chưa hấp thu.
3. Cấp cứu: chuyển ngay bệnh viện để rửa dạ dày, theo dõi điện giải (calci máu).`],
['f62',`Xử trí ngộ độc fluor theo liều: dưới 5 mg/kg, trên 5 mg/kg, trên 15 mg/kg?`,`• < 5 mg/kg: cho uống sữa; theo dõi vài giờ; KHÔNG cần gây nôn.
• > 5 mg/kg: gây nôn (trẻ < 6 tháng, hội chứng Down, suy giảm trí tuệ → đặt ống nội khí quản); cho uống sữa / calcium gluconate 5% / calcium lactate 5%; chuyển đến bệnh viện.
• > 15 mg/kg: chuyển bệnh viện tức thì; gây nôn; theo dõi ECG; calcium gluconate 10% IV chậm, nhắc lại khi có tetany, QT kéo dài; theo dõi điện giải đồ (Ca²⁺, K⁺); lợi niệu khi cần thiết.`]
]}
]},

{id:'h',tag:'Bài hôi miệng',title:'Dự phòng hôi miệng',secs:[
{t:'Định nghĩa và dịch tễ',c:[
['h01',`Định nghĩa chứng hôi miệng (halitosis)?`,`Mùi khó chịu phát ra từ khoang miệng hoặc mũi, có thể bắt nguồn từ các yếu tố tại chỗ trong khoang miệng hoặc từ các cơ quan ngoài miệng.`],
['h02',`Phân biệt hôi miệng sinh lý (thoáng qua) và hôi miệng bệnh lý (kéo dài)?`,`Sinh lý:
• Gặp ở hầu hết người khỏe mạnh, nhất là buổi sáng khi thức dậy.
• Tạm thời sau ăn thực phẩm nặng mùi (hành, tỏi…), nhịn đói, mất nước.
• Cải thiện nhanh sau ăn sáng, uống nước, vệ sinh răng miệng.
Bệnh lý:
• Tồn tại dai dẳng, không hết sau vệ sinh răng miệng thông thường.
• 80–90% liên quan bệnh lý tại khoang miệng và TMH; 10–20% liên quan bệnh lý toàn thân, chuyển hóa, tiêu hóa hoặc thuốc.`],
['h03',`Vì sao ai cũng hôi miệng buổi sáng? Ý nghĩa dự phòng?`,`• Mùi trong miệng không bao giờ trở về 0: luôn có ngưỡng mùi nền sinh lý.
• Buổi sáng: giảm tiết nước bọt khi ngủ → tăng hoạt động phân giải protein của vi khuẩn kỵ khí.
• Dự phòng: chải răng, làm sạch lưỡi ngay sau thức dậy và duy trì bữa ăn sáng giúp giảm nhanh nồng độ mùi.`],
['h04',`Dịch tễ hôi miệng: tỉ lệ chung, sinh viên nha khoa, người cao tuổi, giới tính?`,`• Tỉ lệ báo cáo dao động nhiều do bản chất chủ quan của phương pháp đo lường và tự đánh giá.
• Tỉ lệ chung: cứ 4 người thì ít nhất 1 người mắc (~25% trở lên).
• Sinh viên nha khoa: thấp hơn mặt bằng chung nhờ nhận thức và thực hành vệ sinh tốt.
• Người cao tuổi: phổ biến hơn do giảm lưu lượng nước bọt, bệnh nha chu và dùng nhiều thuốc.
• Giới: nữ đi khám về hôi miệng nhiều hơn, nhưng thực tế nữ thường vệ sinh răng miệng tốt hơn.`],
['h05',`Tỉ lệ hôi miệng thực tế trong cộng đồng so với số liệu ghi nhận thế nào, vì sao?`,`Thực tế CAO HƠN số liệu ghi nhận, vì nhiều người không tự nhận thức được tình trạng của mình hoặc ngại / xấu hổ khi đi khám.`]
]},
{t:'Cơ chế sinh mùi',c:[
['h10',`Thủ phạm hóa học chính của hôi miệng là gì, chiếm bao nhiêu phần trăm?`,`VSCs (Volatile Sulfur Compounds – hợp chất lưu huỳnh dễ bay hơi) chiếm tới 90% khí gây mùi; là sản phẩm phân giải protein do vi khuẩn trong khoang miệng.`],
['h11',`Ba khí VSCs chính: mùi, acid amin nguồn gốc và nguồn gốc chủ yếu của từng khí?`,`• Methyl mercaptan (CH₃SH): khó chịu nhất, có thể so với mùi phân, ngưỡng nhận biết cực thấp; từ Methionine; trong miệng, đặc biệt liên quan bệnh nha chu và mảng bám lưỡi.
• Hydrogen sulfide (H₂S): mùi trứng thối; chủ yếu từ Cysteine; trong miệng (mảng bám lưỡi, viêm nướu / nha chu).
• Dimethyl sulfide ((CH₃)₂S): mùi bắp cải thối; từ CH₃SH bổ sung nhóm methyl; thường liên quan nguyên nhân NGOÀI MIỆNG (hấp thu qua máu, thải qua phổi).`],
['h12',`Dây chuyền hình thành VSCs đi từ nguyên liệu nào đến sản phẩm nào? Yếu tố nào thúc đẩy?`,`Nguyên liệu (thức ăn thừa, tế bào biểu mô bong, bạch cầu chết, tế bào vi khuẩn, mảng bám lưỡi) → protease của vi khuẩn cắt nhỏ protein chứa lưu huỳnh → acid amin chứa S (Cysteine, Methionine) → khí H₂S, CH₃SH → (+ methyl) → (CH₃)₂S.
Yếu tố ảnh hưởng: viêm nhiễm niêm mạc miệng và giảm tiết nước bọt.`],
['h13',`Vi khuẩn gây hôi miệng: đặc điểm, vị trí tập trung, các chi thường gặp?`,`• Chủ yếu là vi khuẩn kỵ khí Gram âm có khả năng phân giải protein.
• Vị trí tập trung chính: gốc lưỡi.
• Veillonella, Prevotella, Actinomyces, Fusobacterium, Peptostreptococcus (cùng vi khuẩn nha chu như Porphyromonas gingivalis, Treponema denticola).
• Helicobacter pylori tại dạ dày và mảng bám răng có liên quan đến tăng hôi miệng ở bệnh nhân tiêu hóa.`],
['h14',`Người bình thường cũng có vi khuẩn sinh mùi. Vậy điều gì quyết định có hôi miệng hay không?`,`Cả người bình thường và người hôi miệng đều có các chủng vi khuẩn này → bệnh sinh phụ thuộc vào SỐ LƯỢNG (tải lượng vi khuẩn) và điều kiện MÔI TRƯỜNG thuận lợi, không phải chỉ do sự hiện diện đơn thuần.`]
]},
{t:'Phân loại và nguyên nhân',c:[
['h20',`Phân loại hôi miệng theo Quirynen và cs. gồm ba nhóm nào?`,`1. Hôi miệng thật:
   • Sinh lý: thoáng qua, tự hết khi vệ sinh.
   • Trong miệng (80–90%): gồm cả nguyên nhân TMH (5–8%).
   • Ngoài miệng (10–20%): tiêu hóa, chuyển hóa, thuốc, nội tiết, ăn uống.
2. Hôi miệng giả.
3. Ám ảnh hôi miệng (halitophobia).`],
['h21',`Phân biệt hôi miệng giả và ám ảnh hôi miệng (halitophobia)?`,`Hôi miệng giả:
• BN than phiền có mùi nhưng người xung quanh và bác sĩ không phát hiện.
• Không có bằng chứng khách quan khi đo VSCs hay đánh giá cảm quan.
• Cải thiện tốt khi được giải thích, tư vấn, hướng dẫn vệ sinh đúng.
Ám ảnh hôi miệng:
• SAU KHI đã điều trị hôi miệng thật hoặc giải thích cặn kẽ hôi miệng giả, BN vẫn tin chắc mình bị hôi.
• Lo âu, né tránh giao tiếp xã hội, lạm dụng nước súc miệng.
• Cần phối hợp chuyên khoa Tâm lý / Tâm thần.`],
['h22',`Sáu nguyên nhân hôi miệng tại khoang miệng?`,`• Mảng bám lưỡi: nguồn gốc hàng đầu, đặc biệt vùng 1/3 sau lưng lưỡi.
• Viêm nướu: chảy máu nướu, VSRM kém.
• Viêm nha chu: túi nha chu sâu chứa nhiều vi khuẩn kỵ khí và mô hoại tử.
• Khô miệng: giảm tiết nước bọt → giảm khả năng tự làm sạch.
• Bệnh về răng và phục hình: sâu răng, bựa thức ăn dưới miếng trám / mão hở bờ, hàm giả bẩn.
• Nhiễm nấm Candida: thường ở người đeo hàm giả hoặc suy giảm miễn dịch.`],
['h23',`Nguyên nhân Tai Mũi Họng của hôi miệng: tỉ lệ và ba nhóm bệnh?`,`Chiếm 5–8%:
• Viêm amidan: hốc amidan tích tụ vụn tế bào, thức ăn tạo sỏi amidan (tonsil stones) có mùi rất hôi.
• Viêm mũi xoang: dịch tiết chảy xuống thành sau họng (post-nasal drip) là cơ chất cho vi khuẩn phân giải.
• Tắc mũi / nghẹt mũi: buộc thở bằng miệng → khô niêm mạc miệng, tăng sinh VSCs.`],
['h24',`Các nhóm nguyên nhân hôi miệng ngoài miệng (10–20%)?`,`• Bệnh đường tiêu hóa: GERD, nhiễm H. pylori, hẹp môn vị, túi thừa thực quản…
• Hội chứng mùi cá (TMAU): rối loạn chuyển hóa di truyền, cơ thể không phân giải được trimethylamine, thải qua hơi thở và mồ hôi → mùi cá ươn.
• Chuyển hóa và toàn thân khác: đái tháo đường nhiễm toan ceton (mùi táo / aceton), suy thận mạn (mùi urê / amoniac), xơ gan, bệnh hô hấp (giãn phế quản, áp xe phổi), viêm mũi teo (Ozena).
• Thuốc men: gây khô miệng hoặc chuyển hóa tạo chất bay hơi qua phổi.
• Rối loạn nội tiết tố: chu kỳ kinh nguyệt, thai kỳ.
• Chế độ ăn uống và thói quen: thực phẩm nặng mùi (hành, tỏi), rượu bia, thuốc lá, cà phê.`],
['h25',`Chế độ ăn và lối sống gây hôi miệng ngoại sinh bằng cơ chế nào (thực phẩm mùi nồng, chất béo, béo phì, cồn, thuốc lá, cà phê)?`,`• Thực phẩm mùi nồng (hành, tỏi, tiêu…): chứa hợp chất lưu huỳnh bay hơi, hấp thu vào máu và thải qua hơi thở.
• Chế độ ăn giàu chất béo: tăng tần suất giãn / co thắt cơ thắt thực quản dưới → tăng nguy cơ trào ngược và mức độ trầm trọng của hôi miệng.
• Béo phì: là một yếu tố nguy cơ quan trọng.
• Thức uống có cồn: mất nước, khô miệng, thay đổi hệ vi sinh vật khoang miệng.
• Thuốc lá và cà phê: để lại cặn mùi, giảm tiết nước bọt, thúc đẩy bệnh lý nha chu.`],
['h26',`Các nhóm thuốc thường gây hôi miệng và yếu tố nội tiết liên quan?`,`Thuốc (do gây khô miệng):
• Kháng histamine.
• Chống trầm cảm, lợi tiểu.
• Chống Parkinson, chống co giật.
• Chống loạn thần, an thần (benzodiazepin, phenothiazin, thuốc ức chế MAO…).
• Thuốc làm giảm thèm ăn và thuốc ngăn ngừa nôn.
Nội tiết:
• Kinh nguyệt: biến động hormone sinh dục nữ làm tăng đáp ứng viêm tại nướu và tăng nồng độ VSCs trong hơi thở.
• Thai kỳ và mãn kinh: có thể làm nặng thêm viêm nướu hoặc khô miệng.`],
['h27',`Mùi đặc trưng gợi ý nguồn gốc TRONG MIỆNG: mỗi mùi ứng với hợp chất nào và tình trạng nào?`,`• Mùi phân: methyl mercaptan (CH₃SH) → bệnh nha chu, khô miệng; skatole → bệnh nha chu, mảng bám lưỡi, chế độ ăn.
• Trứng thối: hydrogen sulfide (H₂S) → bệnh nha chu, khô miệng.
• Xác chết: cadaverine → bệnh nha chu, chế độ ăn, khô miệng.
• Chân hôi: isovaleric acid → mảng bám lưỡi, chế độ ăn.
• Thịt thối rữa: putrescine (trong và ngoài miệng) → chế độ ăn, khô miệng.`],
['h28',`Mùi đặc trưng gợi ý nguồn gốc NGOÀI MIỆNG: mỗi mùi ứng với hợp chất nào và bệnh nào?`,`• Bắp cải thối: dimethyl sulphide ((CH₃)₂S) → giang mai thời kỳ III.
• Cá ươn: trimethylamine (TMA) → hội chứng mùi cá (TMAU).
• Nước tiểu: hợp chất chứa nitơ (urea, ammonia) → suy thận, xơ gan.
• Táo ngọt tươi: ketones (acetone) → đái tháo đường, nhiễm toan ceton.
• Rệp nghiền: chưa rõ hợp chất → viêm mũi teo (Ozena).`]
]},
{t:'Phát hiện và chẩn đoán',c:[
['h30',`Bốn phương pháp phát hiện hôi miệng?`,`1. Đánh giá cảm quan (organoleptic): bởi người thân; bởi chuyên gia ngửi hơi thở trực tiếp (tiêu chuẩn vàng).
2. Đo VSCs: sắc ký khí (GC) phân biệt chính xác từng loại khí; thiết bị di động (Halimeter, Breathtron) ít tốn kém hơn, đo tổng nồng độ VSCs, không phân biệt từng khí.
3. Xét nghiệm BANA (benzoyl-DL-arginine-naphthylamide): phát hiện enzyme đặc hiệu của vi khuẩn kỵ khí gây hôi miệng, độc lập với đo VSCs.
4. Mũi điện tử và AI nose: đang trong giai đoạn nghiên cứu và thử nghiệm lâm sàng.`],
['h31',`Đánh giá cảm quan hôi miệng được tiến hành thế nào?`,`Bệnh nhân ngậm miệng 1–2 phút, sau đó thở nhẹ bằng miệng qua một ống cách mũi người đánh giá khoảng 10 cm (nên có vách ngăn che chắn để đảm bảo khách quan).`],
['h32',`Thang điểm Rosenberg: số mức và mô tả từng điểm?`,`Thang 6 điểm (0–5):
• 0: không có mùi.
• 1: mùi rất nhẹ, khó nhận thấy.
• 2: mùi nhẹ nhưng khá rõ.
• 3: mùi vừa phải.
• 4: mùi nặng.
• 5: mùi cực kỳ hôi.`],
['h33',`Bệnh nhân cần chuẩn bị gì trước khi đánh giá cảm quan (các mốc thời gian)?`,`• ≥ 21 ngày: không dùng kháng sinh.
• 48 giờ: tránh tỏi, hành, thức ăn cay nồng.
• 24 giờ: tránh nước hoa, chất khử mùi.
• 12 giờ: không đánh răng, ăn uống, súc miệng, nhai kẹo cao su.
• Vài giờ: không hút thuốc, uống trà, cà phê.`],
['h34',`Lưu ý cho người đánh giá cảm quan hôi miệng?`,`• Khám tốt nhất vào buổi sáng sớm.
• Người đánh giá không dùng nước hoa, không hút thuốc và không đang bị cảm cúm / nghẹt mũi.`],
['h35',`Test hơi thở miệng so với mũi giúp phân biệt nguồn gốc mùi thế nào?`,`• Thở qua miệng (bịt mũi) có mùi rõ → gợi ý nguồn gốc khoang miệng (lưỡi, nướu, nha chu, răng sâu).
• Thở qua mũi (ngậm miệng) có mùi rõ → gợi ý nguồn gốc mũi xoang, đường hô hấp hoặc bệnh lý toàn thân.`],
['h36',`Khám khu trú và cận lâm sàng để tìm nguồn gốc mùi gồm những gì? Vì sao cần chẩn đoán đúng nguồn gốc?`,`• Test cạo nhẹ mảng bám 1/3 sau lưỡi để đánh giá mùi tại chỗ.
• Kiểm tra mùi chỉ nha khoa vùng kẽ răng và đánh giá túi nha chu.
• Đo lưu lượng nước bọt; khám TMH hoặc chuyển chuyên khoa Nội nếu nghi ngờ ngoài miệng.
Chẩn đoán đúng nguồn gốc giúp tránh lạm dụng nước súc miệng che mùi và định hướng dự phòng – điều trị chính xác ngay từ đầu.`]
]},
{t:'Điều trị và dự phòng',c:[
['h40',`Nguyên tắc chung: điều trị nguyên nhân và điều trị triệu chứng khác nhau thế nào?`,`• Điều trị và dự phòng nguyên nhân: giải quyết tận gốc (tại miệng 80–90% hoặc ngoài miệng 10–20%); hiệu quả bền vững, lâu dài.
• Điều trị triệu chứng: nước súc miệng, kẹo ngậm không đường, xịt thơm miệng; kiểm soát mùi tức thời, đóng vai trò hỗ trợ.`],
['h41',`Phác đồ tiếp cận hôi miệng theo phân loại (trong miệng, ngoài miệng, giả / ám ảnh)?`,`• Trong miệng: làm sạch cơ học + hóa học + kích thích nước bọt + điều trị nha khoa / TMH.
• Ngoài miệng: phối hợp điều trị chuyên khoa (Tiêu hóa, Nội tiết, Thận, Gan mật…).
• Giả / ám ảnh: cung cấp kết quả đo khách quan, giải thích rõ ràng và tư vấn tâm lý.`],
['h42',`Ba mũi nhọn can thiệp cho hôi miệng nguyên nhân trong miệng? Biện pháp nào là nền tảng?`,`1. Làm sạch cơ học: loại bỏ cơ chất / mảng bám.
2. Biện pháp hóa học: ức chế vi khuẩn và protease.
3. Kích thích nước bọt và trị viêm niêm mạc.
Nền tảng, quan trọng nhất: làm sạch cơ học (chải lưỡi kết hợp chải răng và làm sạch kẽ răng). Nước súc miệng chỉ đóng vai trò hỗ trợ, không thể thay thế loại bỏ mảng bám cơ học. Xác định và xử lý đúng nguyên nhân vẫn quyết định thành công lâu dài.`],
['h43',`Dự phòng tại nhà: chải răng, kem đánh răng, làm sạch kẽ răng, vệ sinh hàm giả cần làm thế nào?`,`• Chải răng ít nhất 2 lần/ngày (đặc biệt buổi tối trước khi ngủ và sau bữa sáng); bàn chải lông mềm, làm sạch kỹ vùng viền nướu.
• Kem chứa Fluoride (có thể phối hợp stannous fluoride hoặc muối kẽm giúp giảm VSCs).
• Làm sạch kẽ răng hằng ngày: chỉ nha khoa, bàn chải kẽ hoặc máy tăm nước.
• Hàm giả và khí cụ chỉnh nha: tháo rửa sạch sau ăn và ngâm dung dịch làm sạch chuyên dụng mỗi đêm để phòng tích tụ mảng bám và nhiễm nấm Candida.`],
['h44',`Vì sao phải làm sạch lưỡi? Mức giảm VSCs đạt được?`,`• Vùng 1/3 sau lưng lưỡi có nhiều nhú lưỡi và khe rãnh sâu.
• Là nơi cư trú lớn nhất của vi khuẩn kỵ khí Gram âm sinh VSCs.
• Làm sạch lưỡi giúp giảm tới 40–75% nồng độ VSCs (cao hơn đáng kể so với chỉ chải răng đơn thuần).`],
['h45',`Kỹ thuật làm sạch lưỡi đúng: dụng cụ, cách làm, tần suất?`,`• Dụng cụ: cây cạo lưỡi chuyên dụng (hiệu quả hơn và ít gây phản xạ nôn hơn bàn chải).
• Cách làm: đưa nhẹ nhàng về phía 1/3 sau lưng lưỡi, kéo một chiều từ trong ra ngoài (3–5 lần).
• Rửa sạch dụng cụ sau mỗi lần kéo; thực hiện 1–2 lần/ngày; tránh cạo quá mạnh gây tổn thương niêm mạc.`],
['h46',`Chlorhexidine trong kiểm soát hôi miệng: nồng độ, ưu điểm, tác dụng phụ, thời gian dùng?`,`• CHX 0,12–0,2%: kháng khuẩn mạnh nhất.
• Tác dụng phụ: ố vàng răng / lưỡi, rối loạn vị giác, tăng cao răng.
• Chỉ dùng ngắn hạn (1–2 tuần).`],
['h47',`CPC, muối kẽm, chlorine dioxide, tinh dầu: cơ chế và vị trí của từng hoạt chất trong kiểm soát hôi miệng?`,`• CPC (cetylpyridinium chloride): giảm mảng bám và VSCs tốt, ít tác dụng phụ hơn CHX → phù hợp dùng hằng ngày.
• Muối kẽm (ZnCl₂, zinc lactate / acetate): ion Zn²⁺ gắn với lưu huỳnh tạo muối không bay hơi → trung hòa trực tiếp VSCs.
• Chlorine dioxide (ClO₂): oxy hóa trực tiếp VSCs và ức chế vi khuẩn kỵ khí.
• Tinh dầu (thymol, menthol, eucalyptol): kháng khuẩn nhẹ, tạo cảm giác thơm mát.
Lưu ý: tránh lạm dụng nước súc miệng chứa cồn nồng độ cao vì gây khô niêm mạc, làm nặng thêm hôi miệng về lâu dài.`],
['h48',`Vai trò của nước bọt và các biện pháp KHÔNG dùng thuốc để dự phòng khô miệng?`,`Vai trò: rửa trôi thức ăn thừa, tế bào bong tróc, đệm pH và chứa yếu tố kháng khuẩn tự nhiên (Lysozyme, IgA…).
Không dùng thuốc:
• Uống đủ nước, rải rác trong ngày.
• Nhai kẹo cao su không đường (chứa Xylitol) hoặc ngậm viên ngậm không đường.
• Massage tuyến nước bọt: xoa nhẹ vùng tuyến mang tai và tuyến dưới hàm trước bữa ăn.
• Tránh thở miệng: điều trị dứt điểm nghẹt mũi, tắc mũi.`],
['h49',`Biện pháp dùng thuốc cho khô miệng (theo chỉ định)?`,`• Nước bọt nhân tạo / gel giữ ẩm: hỗ trợ bôi trơn niêm mạc ở bệnh nhân khô miệng mạn tính.
• Thuốc kích thích tiết nước bọt: Pilocarpine, Cevimeline… do bác sĩ chỉ định cho trường hợp nặng (hội chứng Sjögren, sau xạ trị vùng đầu cổ).`],
['h50',`Dự phòng và điều trị tại phòng khám nha khoa và phối hợp Tai Mũi Họng gồm những gì?`,`Nha khoa:
• Khám định kỳ 6 tháng/lần.
• Cạo vôi răng và xử lý mặt gốc răng: điều trị triệt để viêm nướu, viêm nha chu.
• Phục hồi răng: trám kín lỗ sâu, thay miếng trám hoặc mão hở bờ.
• Điều trị nấm Candida khi có chỉ định.
Tai Mũi Họng:
• Viêm amidan mạn: điều trị nội khoa, lấy sỏi amidan hoặc cắt amidan nếu có chỉ định.
• Viêm mũi xoang: kiểm soát chảy dịch mũi sau.
• Thông thoáng đường thở: xử lý polyp mũi, vẹo vách ngăn, phì đại cuốn mũi.`],
['h51',`Dự phòng hôi miệng qua chế độ ăn uống và lối sống?`,`Ăn uống:
• Ăn sáng đầy đủ: kích thích nước bọt, làm sạch cơ học tự nhiên.
• Tăng rau xanh, trái cây giòn (giàu chất xơ và nước).
• Hạn chế thực phẩm nặng mùi (hành, tỏi, tiêu) trước khi giao tiếp.
• Giảm chất béo và tránh ăn khuya: hạn chế GERD.
Lối sống:
• Ngừng hút thuốc lá: cải thiện tưới máu nướu, giảm khô miệng.
• Hạn chế rượu bia, cà phê: tránh mất nước và khô niêm mạc.
• Kiểm soát cân nặng: giảm nguy cơ béo phì.`],
['h52',`Quản lý hôi miệng do thuốc và bệnh lý toàn thân: bốn nội dung chính?`,`• BN dùng thuốc gây khô miệng: tuyệt đối không tự ý ngưng thuốc; trao đổi với bác sĩ điều trị, kết hợp uống nước thường xuyên và nước bọt nhân tạo.
• Kiểm soát bệnh toàn thân: ổn định đái tháo đường, GERD, diệt trừ H. pylori, theo dõi và điều trị bệnh gan, thận mạn.
• TMAU: chế độ ăn hạn chế thực phẩm giàu choline (trứng, gan, các loại đậu, cá biển…) theo tư vấn dinh dưỡng.
• Hôi miệng giả / ám ảnh: không lạm dụng sản phẩm che mùi; dùng kết quả đo khách quan để trấn an và phối hợp hỗ trợ tâm lý kịp thời.`],
['h53',`Bốn thông điệp chính (take-home messages) của bài dự phòng hôi miệng?`,`1. Nguồn gốc chủ yếu: 80–90% từ khoang miệng (hàng đầu là mảng bám 1/3 sau lưỡi và bệnh nha chu) qua cơ chế sinh VSCs.
2. Dự phòng cốt lõi: chải răng đúng cách + làm sạch kẽ răng + làm sạch 1/3 sau lưỡi hằng ngày bằng dụng cụ chuyên dụng.
3. Duy trì môi trường miệng khỏe mạnh: uống đủ nước, kích thích nước bọt, ăn uống cân đối, hạn chế thuốc lá / cồn, khám nha khoa định kỳ 6 tháng/lần.
4. Tầm soát chuyên sâu: đã vệ sinh đúng mà mùi vẫn kéo dài → đánh giá cảm quan / đo VSCs để tìm nguyên nhân TMH hoặc bệnh lý ngoài miệng.`]
]}
]},
{id:'d',tag:'Bài 17',title:'Chương trình nha học đường',doc:'bai-17-nha-hoc-duong.html',secs:[
{t:"Khái niệm, lý do, mục tiêu",c:[
["d01","Nha học đường được định nghĩa thế nào? Gồm những hoạt động gì, ai cùng tham gia?","Là hệ thống hoạt động nâng cao sức khỏe, dự phòng và chăm sóc sức khỏe răng miệng được tổ chức trong hoặc liên kết với nhà trường.\n• Bao gồm: giáo dục, môi trường hỗ trợ, dự phòng, phát hiện vấn đề và kết nối điều trị.\n• Học sinh, gia đình, nhà trường và ngành y tế cùng phối hợp."],
["d02","Một trường nói: \"Năm nào cũng khám răng định kỳ, có buổi truyền thông, vậy là đã có nha học đường.\" Sai ở đâu?","Không đồng nhất nha học đường với khám răng định kỳ hoặc truyền thông một lần.\nNha học đường là cả một hệ thống: giáo dục, môi trường hỗ trợ, dự phòng, phát hiện vấn đề và kết nối điều trị."],
["d03","Vì sao lựa chọn trường học để triển khai chăm sóc sức khỏe răng miệng? (4 lý do)","• Tiếp cận tập trung: trường học giúp tiếp cận trẻ theo nhóm tuổi và duy trì hoạt động lặp lại.\n• Vai trò giáo viên: giáo viên có thể hỗ trợ hình thành kỹ năng và thói quen chăm sóc răng miệng.\n• Môi trường hỗ trợ: trường học tác động đến lựa chọn thực phẩm, đồ uống và thực hành vệ sinh.\n• Công bằng tiếp cận: dịch vụ tại trường hoặc liên kết với trường giúp tiếp cận trẻ ít có cơ hội sử dụng dịch vụ nha khoa."],
["d04","5 mục tiêu của chương trình nha học đường?","1. Giảm gánh nặng bệnh răng miệng và nhu cầu điều trị chưa được đáp ứng.\n2. Hình thành hành vi chăm sóc răng miệng phù hợp.\n3. Tăng tiếp cận biện pháp dự phòng và điều trị cần thiết.\n4. Xây dựng môi trường học đường hỗ trợ sức khỏe.\n5. Giảm bất bình đẳng giữa các nhóm học sinh."]
]},
{t:"Mô hình và thành phần",c:[
["d05","Mô hình 3 thành phần \"chiếc ghế ba chân\": ba chân là gì, mỗi chân làm gì?","• Giáo dục sức khỏe: trang bị kiến thức, thái độ và kỹ năng chăm sóc răng miệng.\n• Dịch vụ sức khỏe: dự phòng, phát hiện nhu cầu và kết nối trẻ với điều trị.\n• Môi trường học đường lành mạnh: tạo điều kiện vật chất và tâm lý để trẻ thực hành.\n(Học sinh ở trung tâm.)"],
["d06","Câu tóm tắt ý nghĩa của mô hình chiếc ghế ba chân?","Trẻ cần biết cách chăm sóc, có điều kiện thực hành và được chăm sóc khi cần.\n(Biết cách ↔ giáo dục; điều kiện thực hành ↔ môi trường; được chăm sóc ↔ dịch vụ.)"],
["d07","Mô hình 8 thành phần do ai giới thiệu, năm nào? Hiểu đúng bản chất của \"8 thành phần\" thế nào?","• Mô hình mở rộng được Allensworth và Kolbe giới thiệu năm 1987.\n• Tám thành phần phối hợp trong một chương trình chung, không phải tám chương trình độc lập bắt buộc.\n• Phối hợp nhà trường, y tế, gia đình và cộng đồng giúp kết nối giáo dục, dự phòng, hỗ trợ và chăm sóc."],
["d08","Kể tên 8 thành phần của mô hình phối hợp toàn diện.","1. Giáo dục sức khỏe\n2. Giáo dục thể chất\n3. Dịch vụ sức khỏe\n4. Dịch vụ dinh dưỡng\n5. Tư vấn, tâm lý và xã hội\n6. Môi trường học đường lành mạnh và an toàn\n7. Nâng cao sức khỏe cho cán bộ, nhân viên\n8. Gia đình và cộng đồng"],
["d09","Trong mô hình 8 thành phần, mỗi thành phần ứng với hoạt động nha học đường cụ thể nào?","• Giáo dục sức khỏe → tích hợp giáo dục răng miệng vào bài học.\n• Giáo dục thể chất → phòng ngừa chấn thương miệng khi chơi thể thao.\n• Dịch vụ sức khỏe → khám và kết nối điều trị.\n• Dịch vụ dinh dưỡng → phối hợp bếp ăn, căn-tin và giáo dục dinh dưỡng.\n• Tư vấn, tâm lý, xã hội → hỗ trợ trẻ lo âu khi khám hoặc trở ngại tâm lý – xã hội trong tiếp cận chăm sóc.\n• Môi trường lành mạnh, an toàn → tạo nơi vệ sinh và tránh kỳ thị.\n• Nâng cao sức khỏe cán bộ, nhân viên → giáo viên làm gương.\n• Gia đình và cộng đồng → gia đình hỗ trợ chăm sóc tại nhà và đưa trẻ đi điều trị.\n(Slide xếp 8 ví dụ quanh 8 vòng tròn; ghép theo nghĩa.)"],
["d10","6 yếu tố của một chương trình nha học đường toàn diện?","• Chính sách & môi trường: hỗ trợ sức khỏe trong trường học.\n• Giáo dục & kỹ năng: giáo dục sức khỏe và rèn luyện kỹ năng.\n• Hoạt động dự phòng: chải răng, fluoride và trám bít hố rãnh phù hợp.\n• Khám & kết nối điều trị: đánh giá nhu cầu và kết nối điều trị.\n• Gia đình & cộng đồng: khuyến khích sự tham gia.\n• Theo dõi & cải tiến: đánh giá và cải tiến chương trình."],
["d11","So sánh tiếp cận đơn lẻ với tiếp cận toàn diện (trường học nâng cao sức khỏe).","Tiếp cận đơn lẻ: truyền đạt kiến thức · khám hoặc truyền thông theo đợt · tập trung vào từng học sinh · số lượng hoạt động.\nTiếp cận toàn diện: kết hợp kiến thức, kỹ năng và điều kiện thực hành · duy trì hoạt động thường xuyên · tác động thêm đến gia đình và môi trường · theo dõi độ bao phủ, chất lượng và kết quả."],
["d12","WHO nhấn mạnh sự kết hợp giữa những yếu tố nào trong trường học nâng cao sức khỏe?","Giáo dục, môi trường, chính sách, dịch vụ và quan hệ cộng đồng."],
["d13","5 định hướng của WHO cho sức khỏe răng miệng học đường?","• Lồng ghép sức khỏe răng miệng vào hoạt động nâng cao sức khỏe trường học.\n• Kết hợp giáo dục với thực hành kỹ năng và môi trường hỗ trợ.\n• Xây dựng quan hệ giữa trường học, gia đình và dịch vụ y tế.\n• Chú ý nhóm học sinh có nhu cầu cao.\n• Thiết lập cơ chế theo dõi và sự tham gia của các bên liên quan."],
["d14","3 hình thức tổ chức dịch vụ nha học đường? Phạm vi dịch vụ phụ thuộc vào gì?","• Tại trường: nhân viên nha khoa cung cấp dịch vụ bằng cơ sở cố định hoặc trang thiết bị lưu động.\n• Liên kết với trường: trường phát hiện nhu cầu và kết nối học sinh đến cơ sở nha khoa.\n• Kết hợp: dự phòng tại trường, điều trị tại cơ sở liên kết.\nPhạm vi phụ thuộc vào nguồn lực, nhu cầu thực tế và quy định chuyên môn."]
]},
{t:"Mô hình trên thế giới",c:[
["d15","Childsmile (Scotland) triển khai những hoạt động gì?","• Kết hợp dự phòng ở cộng đồng, nhà trường và cơ sở nha khoa.\n• Chải răng hằng ngày có giám sát tại cơ sở mầm non và một số trường tiểu học.\n• Bôi véc-ni fluoride hai lần mỗi năm tại cơ sở mầm non và trường học ưu tiên.\n• Cung cấp bàn chải, kem đánh răng và hỗ trợ gia đình."],
["d16","Childsmile bảo đảm công bằng và chất lượng bằng cách nào?","• Kết hợp can thiệp phổ cập với hỗ trợ tăng cường cho nhóm có nhu cầu cao.\n• Lựa chọn trường ưu tiên dựa trên mức độ bất lợi kinh tế – xã hội.\n• Có tiêu chuẩn quốc gia về chải răng có giám sát.\n• Theo dõi tuân thủ tiêu chuẩn ít nhất hai lần mỗi năm học.\n→ Đánh giá quá trình triển khai là một phần của chương trình, không chỉ là hoạt động cuối kỳ."],
["d17","Fit for School (Philippines) tích hợp chăm sóc răng miệng với gì? Gồm hoạt động nào, tổ chức ra sao?","Tích hợp chăm sóc răng miệng với nước sạch, vệ sinh và sức khỏe học đường.\n• Rửa tay hằng ngày bằng xà phòng.\n• Chải răng hằng ngày với kem chứa fluoride.\n• Tẩy giun định kỳ theo chương trình y tế.\nTổ chức hoạt động theo nhóm và lồng ghép vào sinh hoạt thường ngày của trường."],
["d18","Đồng nghiệp đề xuất: \"Chỉ cần cho cả trường chải răng như Fit for School là đủ phòng sâu răng.\" Bằng chứng của Fit for School nói gì?","• Nghiên cứu ban đầu sau một năm: xu hướng giảm sâu răng nhưng chưa có ý nghĩa thống kê.\n• Thử nghiệm theo cụm sau đó: kết quả thuận lợi hơn ở nhóm bổ sung fluoride chuyên biệt hoặc điều trị cấp thiết.\n• Thử nghiệm này không ghi nhận lợi ích dự phòng sâu răng rõ rệt ở nhóm chỉ chải răng học đường.\n• Khó khăn triển khai có thể góp phần giải thích kết quả."],
["d19","Bài học rút ra từ kết quả của Fit for School?","Hiệu quả phụ thuộc triển khai: có chương trình trên kế hoạch không đồng nghĩa can thiệp được thực hiện đủ, đúng và liên tục."],
["d20","Mô hình dịch vụ dự phòng gắn với trường học ở Hoa Kỳ gồm những gì? Vai trò của trường học?","• Sàng lọc và đánh giá nguy cơ.\n• Trám bít hố rãnh.\n• Bôi véc-ni fluoride.\n• Giáo dục, tư vấn và quản lý trường hợp.\n• Kết nối hoặc cung cấp điều trị.\nTrường học có thể giúp trẻ thu nhập thấp hoặc thiếu dịch vụ nha khoa tiếp cận chăm sóc."],
["d21","Healthy Tooth School (Vanuatu): đối tượng, hoạt động và mức tiếp cận?","• Gudfala Tut Skul hướng đến trẻ 5–7 tuổi.\n• Cung cấp bộ dụng cụ chải răng sử dụng tại trường và tại nhà.\n• Kết hợp chải răng với giáo dục về ăn uống lành mạnh.\n• Báo cáo WHO năm 2021 ghi nhận hơn 3.000 trẻ tại 30 trường mầm non và tiểu học (mức tiếp cận năm 2021)."],
["d22","Bài học cốt lõi của từng mô hình: Childsmile, Fit for School, Hoa Kỳ, Vanuatu? Cách dùng bài học quốc tế?","• Childsmile – Scotland: phổ cập kết hợp ưu tiên nhóm bất lợi → phân bổ nguồn lực theo nhu cầu.\n• Fit for School – Philippines: tích hợp vệ sinh và sức khỏe học đường → lồng ghép vào hoạt động thường ngày.\n• Dịch vụ gắn với trường – Hoa Kỳ: dự phòng và kết nối chăm sóc → thiết kế con đường từ phát hiện đến điều trị.\n• Healthy Tooth School – Vanuatu: kỹ năng và dụng cụ tại trường, tại nhà → tăng liên kết trường – gia đình.\nBài học là gợi ý vận dụng, không phải bắt chước công thức."]
]},
{t:"Nha học đường tại Việt Nam",c:[
["d23","Các mốc nha học đường Việt Nam năm 1967, 1971, 1973, 1975?","• 1967: tại Sài Gòn có 8 phòng nha tại 4 trường tiểu học và 4 trường trung học.\n• 1971: thành lập trường đào tạo nữ cán sự nha khoa.\n• 1973: phòng Nha học đường thành lập ở 2 trường tiểu học.\n• 1975: thành lập ngành Nha học đường."],
["d24","Các mốc nha học đường Việt Nam năm 1979–1980, 1981, 1983, 3/1984?","• 1979–1980: phòng Nha học đường chuyên về giáo dục nha khoa, súc miệng với fluor, khám và điều trị sớm.\n• 1981: mở ngành Nha học đường tại THKTYTW 1 Hải Dương.\n• 1983: mở ngành Nha học đường tại THKTYTW 2 Đà Nẵng.\n• 3/1984: sơ kết nha học đường; điều chỉnh đối tượng, nội dung và hoạt động."],
["d25","Mốc 10/1987 và 14/12/2012 của nha học đường Việt Nam? Tóm tắt cả chặng phát triển?","• 10/1987: Thông tư liên bộ quy định nhiệm vụ, tổ chức và thực hiện nha học đường.\n• 14/12/2012: đưa Nha học đường vào Chương trình mục tiêu y tế quốc gia.\nTóm tắt: từ những phòng nha ban đầu đến tổ chức, đào tạo và đưa chương trình vào chính sách quốc gia."],
["d26","3 văn bản chính sách về nha học đường (1987, 2021, 2024)?","• 1987 – Thông tư liên bộ 23/TT-LB: quy định nhiệm vụ và tổ chức công tác nha học đường; mốc lịch sử, văn bản đã hết hiệu lực.\n• 2021 – Quyết định 5628/QĐ-BYT: phê duyệt đề án nâng cao năng lực Răng Hàm Mặt và dự phòng cộng đồng giai đoạn 2021–2030.\n• 2024 – Quyết định 2616/QĐ-BYT: ban hành kế hoạch sức khỏe học đường gắn với y tế cơ sở đến năm 2026, gồm chăm sóc răng miệng học sinh."],
["d27","Khi viết đề xuất, trích Thông tư liên bộ 23/TT-LB làm căn cứ pháp lý hiện hành có được không?","Không. Thông tư liên bộ 23/TT-LB (1987) chỉ là mốc lịch sử, văn bản đã hết hiệu lực.\nVăn bản gần đây: QĐ 5628/QĐ-BYT (2021) và QĐ 2616/QĐ-BYT (2024)."],
["d28","Các hoạt động nha học đường gần đây tại Việt Nam (2024, 2025, 2026)? Hạn chế?","• 2024: nghiệm thu tài liệu hướng dẫn chăm sóc sức khỏe răng miệng cho chương trình nha học đường.\n• 2025: tập huấn kiến thức Răng Hàm Mặt cơ bản và nghiệp vụ nha học đường cho nhân viên y tế trường học, giáo viên.\n• 2026: triển khai mô hình Trường – Trạm tại Đồng Nai.\nHạn chế: những hoạt động này còn đơn lẻ, chưa thể hiện độ bao phủ toàn quốc."]
]},
{t:"Bốn nhóm hoạt động chuyên môn",c:[
["d29","4 nhóm hoạt động chuyên môn của nha học đường? Trường nào cũng phải làm đủ 4 nhóm?","• Nhóm 1: giáo dục sức khỏe và hướng dẫn vệ sinh răng miệng.\n• Nhóm 2: dự phòng bằng fluoride phù hợp với đối tượng và điều kiện.\n• Nhóm 3: khám, phát hiện vấn đề, quản lý và kết nối điều trị.\n• Nhóm 4: trám bít hố rãnh cho răng có chỉ định.\nKhông nhất thiết mọi trường học đều phải triển khai đầy đủ cả bốn nhóm."],
["d30","Nhóm 1 – giáo dục sức khỏe và hướng dẫn vệ sinh răng miệng: dạy gì, rèn gì, lồng ghép thế nào?","• Dạy kiến thức về sâu răng, bệnh nha chu, tác dụng của fluoride, chế độ dinh dưỡng tốt và khám răng định kỳ.\n• Hướng dẫn thực hành chải răng đúng cách, đủ thời gian và làm sạch các mặt răng.\n• Lồng ghép bài học qua sinh hoạt lớp, thực hành trực quan và nhắc lại định kỳ."],
["d31","Nhóm 2 – dự phòng bằng fluoride phù hợp gồm những biện pháp nào? Căn cứ chọn biện pháp?","• Tổ chức chải răng có giám sát với kem đánh răng chứa fluoride theo hướng dẫn chuyên môn.\n• Nhai viên Fluor tại trường học.\n• Súc miệng với Fluor tại trường học 1 tuần 1 lần.\n• Cân nhắc bôi véc-ni fluoride cho nhóm nguy cơ cao theo chỉ định và quy trình phù hợp.\nBảo đảm lựa chọn biện pháp, tần suất và đối tượng dựa trên nhu cầu, nguồn lực và hướng dẫn hiện hành."],
["d32","Quy trình súc miệng với Fluor tại trường học (pha, liều, thời gian, lưu ý)?","1. Pha 2 g NaF trong 1 lít nước.\n2. Hướng dẫn mỗi học sinh súc miệng 7–10 ml trong 2 phút.\n3. Súc kỹ để dung dịch tiếp xúc với các mặt răng.\n4. Tuyệt đối không nuốt; không ăn uống hoặc súc lại trong vòng 30 phút.\n(Tần suất ở trường: 1 tuần 1 lần – slide Nhóm 2.)"],
["d33","Giáo viên hỏi: \"Súc miệng Fluor xong cho các em uống nước luôn được không?\"","Không. Tuyệt đối không nuốt; không ăn uống hoặc súc lại trong vòng 30 phút sau súc miệng."],
["d34","Nhóm 3 – khám, phát hiện và kết nối điều trị gồm những việc gì?","• Sàng lọc sức khỏe răng miệng để phát hiện dấu hiệu cần được đánh giá chuyên môn.\n• Ghi nhận kết quả, thông báo cho phụ huynh và hướng dẫn bước chăm sóc tiếp theo.\n• Kết nối trẻ có nhu cầu với cơ sở nha khoa, rồi theo dõi việc tiếp cận dịch vụ."],
["d35","Nhóm 4 – trám bít hố rãnh khi có chỉ định: trình tự đúng?","• Đánh giá răng có hố rãnh sâu để xác định trẻ phù hợp với can thiệp.\n• Giải thích mục đích, lợi ích và quy trình cho phụ huynh; xin đồng thuận trước khi thực hiện.\n• Thực hiện theo chỉ định, quy trình chuyên môn và điều kiện bảo đảm an toàn; ghi nhận kết quả."]
]},
{t:"Lập kế hoạch và triển khai",c:[
["d36","Quy trình lập kế hoạch nha học đường gồm 6 bước nào?","1. Khảo sát nhu cầu và nguồn lực.\n2. Xác định vấn đề ưu tiên.\n3. Xây dựng mục tiêu đo lường được.\n4. Lựa chọn gói can thiệp.\n5. Phân công và tổ chức thực hiện.\n6. Theo dõi, đánh giá và điều chỉnh."],
["d37","Kinh phí hạn chế, không thể làm mọi thứ cho mọi em: chọn gói can thiệp theo nhu cầu ra sao?","• Toàn trường: giáo dục kỹ năng, môi trường ăn uống hỗ trợ sức khỏe và phối hợp gia đình.\n• Nhóm hoặc lớp phù hợp: chải răng có giám sát và cung cấp dụng cụ.\n• Nhóm cần dự phòng cao: cân nhắc fluoride chuyên biệt hoặc trám bít hố rãnh theo chỉ định.\n• Trẻ cần điều trị: kết nối điều trị và theo dõi hoàn thành.\nLựa chọn theo nhu cầu, nguồn lực, đồng thuận và hướng dẫn chuyên môn."],
["d38","Phối hợp liên ngành: vai trò của giáo dục – nhà trường, y tế – đơn vị nha khoa, y tế cơ sở, phụ huynh, học sinh?","• Ngành giáo dục và nhà trường: bố trí thời gian, nhân sự và điều kiện tổ chức.\n• Ngành y tế và đơn vị nha khoa: hướng dẫn chuyên môn, đào tạo và hỗ trợ dịch vụ.\n• Y tế cơ sở: phối hợp theo dõi và kết nối chăm sóc.\n• Phụ huynh: đồng thuận, duy trì chăm sóc tại nhà và đưa trẻ đi điều trị.\n• Học sinh: tham gia thực hành và phản hồi.\nCụ thể hóa phân công theo cơ cấu tổ chức và quy định hiện hành của địa phương."],
["d39","5 việc khi tổ chức chải răng có giám sát? Ví dụ về kem ở Scotland?","• Tập huấn người phụ trách.\n• Sử dụng bàn chải cá nhân và nhận diện rõ từng trẻ.\n• Chọn kem đánh răng và lượng kem theo hướng dẫn phù hợp.\n• Cấp kem, bảo quản và vệ sinh dụng cụ để hạn chế lây nhiễm chéo.\n• Duy trì lịch thực hiện, kiểm tra và hỗ trợ định kỳ.\nVí dụ Scotland năm 2026: kem 1.450 ppm fluoride; cần đối chiếu hướng dẫn áp dụng tại Việt Nam."],
["d40","Trường khám xong chỉ gửi phiếu báo về nhà. Theo bài, khám răng phải gắn với chăm sóc tiếp nối qua 5 bước nào?","1. Khám và ghi nhận vấn đề.\n2. Thông báo cho phụ huynh.\n3. Hướng dẫn địa điểm và nhu cầu chăm sóc.\n4. Theo dõi việc tiếp cận dịch vụ.\n5. Ghi nhận kết quả xử trí.\n(Gửi phiếu báo mới dừng ở bước 2.)"],
["d41","3 nguyên tắc chăm sóc tiếp nối?","• Phân biệt sàng lọc tại trường với khám chẩn đoán và lập kế hoạch điều trị đầy đủ.\n• Hỗ trợ gia đình khó tiếp cận dịch vụ.\n• Đưa quản lý trường hợp vào chương trình."]
]},
{t:"Theo dõi và đánh giá",c:[
["d42","5 chỉ số theo dõi quá trình? Theo dõi những gì?","• Nguồn lực: số nhân sự được tập huấn và mức sẵn có của vật tư.\n• Độ bao phủ: tỷ lệ học sinh đủ điều kiện được tham gia.\n• Mức thực hiện: số ngày chải răng thực tế so với số ngày dự kiến.\n• Chất lượng: tỷ lệ lớp đạt tiêu chuẩn tổ chức.\n• Chăm sóc tiếp nối: tỷ lệ trẻ cần điều trị đã tiếp cận dịch vụ.\nTheo dõi cả sự tham gia và mức tuân thủ tiêu chuẩn."],
["d43","\"Tỷ lệ trẻ cần điều trị đã tiếp cận dịch vụ\" là chỉ số quá trình hay chỉ số kết quả? Tên chỉ số?","Chỉ số quá trình – chỉ số \"chăm sóc tiếp nối\".\n(Dễ nhầm sang chỉ số kết quả; chỉ số kết quả là thay đổi hành vi, vệ sinh răng miệng – viêm lợi, sâu răng mới, nhu cầu điều trị chưa được đáp ứng.)"],
["d44","4 chỉ số kết quả của chương trình nha học đường?","• Thay đổi hành vi chăm sóc răng miệng.\n• Tình trạng vệ sinh răng miệng và viêm lợi.\n• Sâu răng mới xuất hiện hoặc mức gia tăng sâu răng.\n• Nhu cầu điều trị chưa được đáp ứng và chênh lệch giữa các nhóm."],
["d45","Ban giám hiệu muốn báo cáo \"100% học sinh được khám răng – chương trình thành công\". Ba lưu ý khi đánh giá?","• Không chỉ đánh giá bằng kiến thức hoặc số lượt khám.\n• Phân biệt kết quả ngắn hạn với thay đổi bệnh sau thời gian theo dõi.\n• Xem xét nhóm so sánh, thời gian theo dõi và chất lượng triển khai."]
]},
{t:"Tình huống và tổng kết",c:[
["d46","Tình huống: trường khám răng hằng năm, gửi kết quả về phụ huynh, nhưng không theo dõi điều trị, không chải răng thường xuyên, không quản lý căn tin. Toàn diện chưa? Thiếu gì? Đánh giá bằng gì?","Chưa toàn diện – mới là hoạt động đơn lẻ (khám theo đợt).\nThiếu (đối chiếu 6 yếu tố toàn diện): theo dõi – kết nối điều trị (chăm sóc tiếp nối); hoạt động dự phòng thường xuyên (chải răng có giám sát, fluoride); chính sách & môi trường (căn tin); giáo dục & kỹ năng, gia đình & cộng đồng, theo dõi & cải tiến không thấy trong tình huống.\nĐánh giá: không chỉ bằng số học sinh được khám mà bằng chỉ số quá trình và chỉ số kết quả (thay đổi sức khỏe răng miệng).\n(Lời giải ghép từ các slide 9, 33, 34, 35.)"],
["d47","Bài tập: trường tiểu học 600 học sinh, 1 nhân viên y tế, kinh phí hạn chế, có khu rửa tay nhưng chưa chải răng, phụ huynh không đưa trẻ đi điều trị. Gợi ý lời giải?","• 2 vấn đề ưu tiên: chưa có thực hành dự phòng hằng ngày dù có khu rửa tay; trẻ không được điều trị sau phiếu báo.\n• 3 hoạt động: chải răng có giám sát với kem fluoride lồng vào sinh hoạt (tập huấn giáo viên phụ trách); giáo dục lồng ghép sinh hoạt lớp; khám sàng lọc + chăm sóc tiếp nối 5 bước.\n• Phân công: nhà trường bố trí thời gian, nhân sự; y tế hướng dẫn, đào tạo, sàng lọc, kết nối; phụ huynh đồng thuận, chăm sóc tại nhà, đưa trẻ đi điều trị.\n• Chỉ số quá trình: mức thực hiện; chăm sóc tiếp nối. Chỉ số kết quả: vệ sinh răng miệng và viêm lợi; nhu cầu điều trị chưa được đáp ứng.\n• Tăng tiếp cận cho trẻ khó khăn: hỗ trợ gia đình khó tiếp cận dịch vụ, dịch vụ tại trường hoặc kết hợp.\n(Một lời giải hợp lý ghép từ slide, không phải đáp án duy nhất.)"],
["d48","Thông điệp tổng kết của bài: nha học đường toàn diện kết nối những gì?","Nha học đường toàn diện kết nối dự phòng với chăm sóc và tiếp cận công bằng:\n• Kết hợp giáo dục, môi trường hỗ trợ, dự phòng và kết nối điều trị.\n• Vận dụng bài học quốc tế theo điều kiện thực tế tại Việt Nam.\n• Phối hợp nhà trường, ngành y tế và y tế cơ sở.\n• Đánh giá độ bao phủ, chất lượng thực hiện, kết quả sức khỏe và công bằng."]
]}
]}
];
