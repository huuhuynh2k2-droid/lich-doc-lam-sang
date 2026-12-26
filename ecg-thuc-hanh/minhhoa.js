/* Ví dụ ECG từ LITFL (CC BY-NC-SA 4.0) và phần bổ sung sau khi đối chiếu từng bài */
const VD={
 "cb-quy-trinh": [
  [
   "tl-song",
   "Tên các sóng, đoạn và khoảng. \"Khoảng\" (interval) có tính cả sóng, \"đoạn\" (segment) thì không"
  ],
  [
   "tl-nsr",
   "ECG bình thường, nam 18 tuổi: nhịp xoang 84/phút, P dương DI, DII, âm aVR, PR đều, QRS hẹp"
  ]
 ],
 "cb-giay-dien-cuc": [
  [
   "tl-v4r",
   "Chuyển đạo bên phải: V4R ở liên sườn 5, đường giữa đòn phải"
  ],
  [
   "tl-v789",
   "Chuyển đạo sau: V7, V8, V9 cùng mức ngang V6"
  ]
 ],
 "cb-dien-cuc": [
  [
   "tl-larad",
   "Nhầm tay phải và tay trái: tam giác Einthoven lật ngang quanh trục aVF"
  ],
  [
   "tl-lara",
   "Mắc nhầm hai tay: DI âm toàn bộ, DII thành DIII, aVR thành aVL; aVF giữ nguyên (chữ đỏ)"
  ],
  [
   "tl-larab",
   "Cùng bệnh nhân, đã mắc đúng: DI dương trở lại"
  ],
  [
   "t134",
   "Nhầm tay phải với chân trái: DI, DII, DIII đều âm, aVL giữ nguyên"
  ]
 ],
 "cb-song-p": [
  [
   "tl-pmit",
   "P hai lá ở DII: rộng, hai đỉnh cách nhau trên 40 ms"
  ],
  [
   "tl-pv1",
   "Lớn nhĩ trái ở V1: phần âm cuối của P sâu trên 1 mm"
  ],
  [
   "tl-ppul",
   "P phế: P nhọn, cao trên 2,5 mm ở DII, DIII, aVF"
  ]
 ],
 "cb-xoang": [
  [
   "tl-sarr12",
   "Loạn nhịp xoang: P cùng một dạng, PR không đổi, chỉ PP dài ngắn khác nhau"
  ],
  [
   "tl-stac",
   "Nhịp nhanh xoang 150/phút: P nấp trong sóng T của nhịp trước"
  ],
  [
   "tl-camel",
   "\"Bướu lạc đà\": P chồng lên T khi nhịp rất nhanh, dễ tưởng là không có P"
  ]
 ],
 "cb-tan-so": [
  [
   "tl-r300",
   "Cách 1, nhịp đều: 300 chia số ô lớn giữa hai R"
  ],
  [
   "tl-r1500",
   "Cách 2, nhịp nhanh và đều: 1500 chia số ô nhỏ"
  ],
  [
   "tl-r6",
   "Cách 3, chậm hoặc không đều: số R trong 10 giây nhân 6. Ba cách cho kết quả gần nhau"
  ]
 ],
 "cb-truc": [
  [
   "tl-hex",
   "Bánh xe trục: tím là bình thường (−30° đến +90°), xanh lá lệch trái, xanh dương lệch phải, vàng là vô định"
  ],
  [
   "tl-ax3",
   "Bảng tra DI, DII, aVF. \"Equiphasic\" là hai pha bằng nhau, \"LAD physiological\" là lệch trái còn sinh lý"
  ],
  [
   "tl-axr",
   "Trục phải +150° do phì đại thất phải: DI âm, aVF dương, DII hai pha"
  ],
  [
   "tl-axnw",
   "Trục vô định −120°: DI, DII, aVF đều âm, aVR dương. Đây là nhịp nhanh thất"
  ]
 ],
 "cb-pr": [
  [
   "tl-avb1",
   "PR dài đều ở mọi nhịp: block độ I"
  ]
 ],
 "cb-qrs-q": [
  [
   "tl-qsept",
   "Q vách bình thường ở V6: nhỏ và hẹp (mũi tên)"
  ],
  [
   "tl-qinf",
   "Q bệnh lý DII, DIII, aVF kèm T âm: nhồi máu dưới cũ"
  ],
  [
   "tl-qant",
   "Q sâu V1–V4 kèm T âm: nhồi máu trước mới qua giai đoạn cấp"
  ]
 ],
 "cb-r-cat-cut": [
  [
   "tl-lva",
   "R gần như không mọc từ V1 đến V3 (chỉ còn QS), V4 thấp: nhồi máu trước vách cũ"
  ]
 ],
 "cb-st-t": [
  [
   "tl-stmi",
   "ST chênh lên trong nhồi máu: có thể lõm, lồi hoặc thẳng dốc. Lõm không loại trừ được nhồi máu"
  ],
  [
   "tl-stother",
   "ST chênh lên không do nhồi máu: viêm màng ngoài tim, tái cực sớm (BER), LBBB"
  ],
  [
   "tl-stdep",
   "Ba kiểu ST chênh xuống: dốc lên (kém đặc hiệu), dốc xuống và nằm ngang (gợi ý thiếu máu)"
  ],
  [
   "tl-tpeak",
   "T tăng kali: cao, nhọn, đáy hẹp, đối xứng"
  ],
  [
   "tl-thyp",
   "T tối cấp ở V2–V3: to, đáy rộng, lấn át QRS. Nhồi máu trước rất sớm"
  ]
 ],
 "cb-qt": [
  [
   "tl-lqt",
   "QT dài bẩm sinh, QTc 550 ms: T kết thúc sau điểm giữa hai R"
  ],
  [
   "tl-uwn",
   "Sóng U bình thường (mũi tên): nhỏ, tách rời T, cùng chiều T"
  ],
  [
   "tl-uk",
   "Hạ kali 1,9 mmol/L: sóng U nổi rõ sau T, đừng tính cả U vào QT khi còn tách rời"
  ]
 ],
 "nc-tiep-can": [
  [
   "tl-sa2",
   "Thiếu P (mũi tên đen, không có P): hỏng ở nút xoang"
  ],
  [
   "tl-mob2",
   "Đủ P mà thiếu QRS (mũi tên): hỏng ở đường dẫn nhĩ thất"
  ]
 ],
 "nc-nut-xoang": [
  [
   "tl-sarrest",
   "Ngưng xoang: ba dải nối tiếp nhau, không còn P trong một khoảng rất dài (đường răng cưa là nhiễu)"
  ],
  [
   "tl-btb",
   "Nhịp nhanh – chậm: hết mỗi cơn nhanh là một khoảng ngưng dài, có lúc tới 6 giây"
  ]
 ],
 "nc-xoang-nhi": [
  [
   "tl-sa1",
   "Type 1: các nhịp đi thành nhóm, PP ngắn dần rồi mất trọn một P-QRS-T"
  ],
  [
   "tl-sa2",
   "Type 2: mũi tên xanh là xung ra được nhĩ, mũi tên đen là xung bị chặn. Khoảng ngưng 2,1 giây, đúng gấp đôi PP 1,05 giây"
  ]
 ],
 "nc-nhip-thoat": [
  [
   "tl-jesc",
   "Thoát bộ nối: QRS hẹp, chậm, đều, không có P đi trước. Nguyên nhân ở đây là nhồi máu dưới làm liệt nút xoang"
  ],
  [
   "tl-vesc",
   "Thoát thất: QRS rộng dạng LBBB, chỉ 25/phút"
  ]
 ],
 "nc-do-1": [
  [
   "tl-avb1",
   "PR dài nhưng hằng định, mỗi P vẫn dẫn một QRS"
  ],
  [
   "tl-avb1x",
   "PR trên 300 ms: P (mũi tên) chui vào sóng T của nhịp trước, rất dễ bỏ sót"
  ]
 ],
 "nc-mobitz-1": [
  [
   "tl-wen",
   "PR dài dần rồi một P không có QRS theo sau; PR ngắn lại ngay sau khoảng ngưng"
  ],
  [
   "tl-wen12",
   "Mobitz I tỉ lệ 5:4: QRS đi thành từng nhóm là manh mối đầu tiên"
  ]
 ],
 "nc-mobitz-2": [
  [
   "tl-mob2",
   "P đi đều, hai P không dẫn (mũi tên), PR các nhịp còn lại không đổi"
  ]
 ],
 "nc-2-1": [
  [
   "tl-b21",
   "Block 2:1: nhĩ 75, thất 38/phút. P không dẫn nằm sát cuối T"
  ],
  [
   "tl-b31",
   "Block 3:1: cứ ba P (mũi tên) mới có một QRS; một P nấp trong T"
  ],
  [
   "tl-b41",
   "Block độ cao 4:1: nhĩ khoảng 140, thất khoảng 35/phút, QRS rộng"
  ]
 ],
 "nc-do-3": [
  [
   "tl-chbs",
   "Dễ nhầm với 2:1: thất (42) gần bằng nửa nhĩ (85/phút), nhưng PR thay đổi và có P chui vào QRS. Đây là block hoàn toàn"
  ],
  [
   "tl-chbv",
   "Block hoàn toàn, thoát thất chỉ 15/phút, QRS rộng: phải tạo nhịp ngay"
  ]
 ],
 "nc-nhoi-mau": [
  [
   "tl-infchb",
   "Nhồi máu dưới kèm block hoàn toàn: ST chênh lên DII, DIII, aVF; nhĩ 85, thất 38/phút, thoát bộ nối"
  ],
  [
   "tl-jesc",
   "Nhồi máu dưới kèm liệt nút xoang: không thấy P, thoát bộ nối chậm"
  ]
 ],
 "bn-phai": [
  [
   "tl-rbs",
   "Mẹo nhớ: V1 hình chữ M (rSR′), V6 có S rộng, trát đậm"
  ],
  [
   "tl-rb5",
   "RBBB đơn thuần: rSR′ ở V1–V2, S rộng ở V4–V6, T âm ở V1–V2 là thứ phát"
  ]
 ],
 "bn-trai": [
  [
   "tl-lbs",
   "Mẹo nhớ: V1 âm sâu hình chữ W, V6 rộng có khấc hình chữ M"
  ],
  [
   "tl-lb12",
   "LBBB: R rộng có khấc rõ ở DI, aVL; S sâu V1–V3 kèm ST chênh lên thứ phát"
  ]
 ],
 "bn-phan-nhanh": [
  [
   "tl-lafb",
   "Phân nhánh trái trước: qR ở DI, aVL; rS ở DII, DIII, aVF; trục lệch trái"
  ],
  [
   "tl-lpfb",
   "Phân nhánh trái sau: rS ở DI, aVL; qR ở DII, DIII, aVF; trục lệch phải"
  ]
 ],
 "nh-tiep-can": [
  [
   "tl-flad",
   "Adenosin trong cuồng nhĩ: thất chậm lại, sóng F lộ ra, cơn không hết"
  ],
  [
   "tl-avad",
   "Adenosin trong AVNRT: vài nhịp rộng thoáng qua rồi trở về nhịp xoang"
  ]
 ],
 "nh-ngoai-tam-thu": [
  [
   "tl-pjc",
   "Ngoại tâm thu bộ nối (mũi tên): QRS đến sớm, hẹp, giống nhịp nền, không có P đi trước"
  ]
 ],
 "nh-don-o": [
  [
   "tl-fat",
   "Nhanh nhĩ đơn ổ 120/phút: trước mỗi QRS có P âm ở DII, DIII, aVF, dương ở V1, cùng một dạng"
  ]
 ],
 "nh-mat": [
  [
   "tl-mat",
   "Ba mũi tên chỉ ba dạng P khác nhau; nhịp nhanh và không đều"
  ]
 ],
 "nh-cuong-nhi": [
  [
   "tl-fl2b",
   "Cuồng nhĩ 2:1: đều đúng 150/phút, F lẫn trong QRS và T, tìm ở V1 dễ thấy nhất"
  ],
  [
   "tl-flv",
   "Dẫn thay đổi 2:1 đến 4:1: thất không đều nhưng F vẫn đều, âm ở DII, DIII, aVF"
  ]
 ],
 "nh-rung-nhi": [
  [
   "tl-afs",
   "RR không đều hoàn toàn, không có P"
  ],
  [
   "tl-afc",
   "Sóng f thô ở V1, dễ nhầm với cuồng nhĩ; RR không theo quy luật nào"
  ]
 ],
 "nh-af-dac-biet": [
  [
   "tl-afreg",
   "Rung nhĩ \"đều\": V1 vẫn có sóng f nhưng QRS đều 60/phút. Đó là block hoàn toàn với thoát bộ nối, nghĩ ngộ độc digoxin"
  ],
  [
   "tl-ash4",
   "Rung nhĩ có hai nhịp dẫn lệch hướng (rộng): mỗi nhịp đứng sau một RR dài rồi RR ngắn"
  ]
 ],
 "nh-svt": [
  [
   "tl-avn",
   "AVNRT điển hình khoảng 150/phút: không thấy P, có giả r′ ở V1–V2"
  ],
  [
   "tl-avnfs",
   "Thể hiếm (nhanh – chậm) 120/phút: P ngược nằm rõ sau mỗi QRS, nhìn ở V2–V3"
  ]
 ],
 "nh-wpw": [
  [
   "tl-wpwa",
   "Kiểu A, đường phụ trái: V1 dương. PR rất ngắn, đầu QRS trát đậm. T âm V1–V3 dễ tưởng phì đại thất phải"
  ],
  [
   "tl-wpwb",
   "Kiểu B, đường phụ phải: V1 âm. R cao, T âm ở thành dưới và V4–V6 dễ tưởng phì đại thất trái"
  ]
 ],
 "nh-avrt": [
  [
   "tl-avrtc",
   "Trái: chiều xuôi, xuống qua nút nên QRS hẹp. Phải: chiều ngược, xuống qua đường phụ nên QRS rộng"
  ],
  [
   "tl-avrto",
   "AVRT chiều xuôi: QRS hẹp, rất đều; ở V1 có khấc nhỏ đầu sóng T là P ngược"
  ],
  [
   "tl-avrta",
   "AVRT chiều ngược ở người 15 tuổi: QRS rộng, đều, gần như không phân biệt được với nhịp nhanh thất"
  ]
 ],
 "nh-bo-noi": [
  [
   "tl-ajr",
   "Nhịp bộ nối: P âm nằm sát ngay trước QRS hẹp"
  ],
  [
   "tl-jt",
   "Nhanh bộ nối 115/phút: P âm ở DII, DIII, aVF, dương ở V1, aVR; PR dưới 120 ms"
  ]
 ],
 "nh-xu-tri": [
  [
   "tl-ade",
   "Cắt AVNRT bằng adenosin: lúc vào viện, lúc tiêm 12 mg (vài nhịp rộng, khoảng ngưng là bình thường), rồi nhịp xoang"
  ]
 ],
 "qr-tiep-can": [
  [
   "tl-svl",
   "Không phải nhanh thất: AVNRT trên nền LBBB có sẵn. Dạng LBBB điển hình, V6 không có Q, giống hệt ECG cũ"
  ],
  [
   "tl-pmt",
   "Không phải nhanh thất: nhịp nhanh do máy tạo nhịp, có gai trước mỗi QRS"
  ]
 ],
 "qr-pvc": [
  [
   "tl-pvcm",
   "Đa dạng: hai ngoại tâm thu khác hình (mũi tên). Khoảng chứa nó bằng đúng hai lần RR"
  ],
  [
   "tl-pvcb",
   "Nhịp đôi: cứ một nhịp xoang là một ngoại tâm thu thất"
  ]
 ],
 "qr-vt-svt": [
  [
   "tl-vtavd",
   "Phân ly nhĩ thất: P (vòng tròn) rơi vào vị trí khác nhau so với QRS"
  ],
  [
   "tl-vtpos",
   "V1–V6 cùng dương, không có RS"
  ],
  [
   "tl-vtneg",
   "V1–V6 cùng âm, không có RS"
  ],
  [
   "tl-vtear",
   "V1: tai thỏ trái cao hơn. RBBB thật thì tai phải cao hơn"
  ],
  [
   "tl-vtjos",
   "Xanh dương: khấc gần đáy S (dấu Josephson). Xanh lá: từ đầu R đến đáy S trên 100 ms (dấu Brugada)"
  ]
 ],
 "qr-luu-do": [
  [
   "tl-v6rs",
   "V6 có S sâu hơn R (R/S dưới 1): ủng hộ nhanh thất khi V1 dương"
  ],
  [
   "tl-vavr",
   "aVR khởi đầu bằng R cao: nhanh thất theo Vereckei"
  ]
 ],
 "qr-vt": [
  [
   "tl-vt1",
   "Nhanh thất đơn dạng: đều, QRS khoảng 200 ms, mọi nhịp giống nhau"
  ],
  [
   "tl-aivr",
   "Nhịp tự thất gia tốc 90/phút ngay sau tái tưới máu nhồi máu trước: rộng nhưng không nhanh"
  ],
  [
   "tl-aivrf",
   "V là nhịp thất, C là nhịp xoang bắt được (hẹp), F là nhịp hỗn hợp (hình lai)"
  ]
 ],
 "qr-dinh-vi": [
  [
   "t119",
   "Nhanh thất buồng tống thất phải ở người 34 tuổi, tim lành: dạng LBBB, DII, DIII, aVF dương cao"
  ],
  [
   "tl-fvt1",
   "Nhanh thất bó nhánh trái sau: dạng RBBB, trục trái, QRS không quá rộng. Nhịp hẹp ở dải V1 là nhịp bắt được, chứng minh đây là nhanh thất"
  ]
 ],
 "qr-af-wpw": [
  [
   "tl-afw1",
   "Khoảng 200/phút, rộng, không đều, độ rộng QRS đổi từng nhịp"
  ],
  [
   "tl-afw2",
   "Có đoạn tới 300/phút; vài nhịp hẹp ở V1–V3 là xung đi qua nút nhĩ thất"
  ]
 ],
 "qr-tdp": [
  [
   "tl-tdps",
   "QRS xoắn quanh đường đẳng điện, biên độ to nhỏ luân phiên"
  ],
  [
   "tl-ront",
   "Trước cơn: QT ít nhất 600 ms, ngoại tâm thu rơi đúng vào T (R trên T). Bệnh nhân này ngừng tim ngay sau đó"
  ],
  [
   "tl-tdpk",
   "Hạ kali 1,7 mmol/L: một ngoại tâm thu nhĩ rơi vào cuối T là đủ khởi phát xoắn đỉnh"
  ]
 ],
 "qr-rung-that": [
  [
   "tl-vff",
   "Rung thất sóng nhỏ: dao động thấp, hỗn loạn, không có QRS"
  ],
  [
   "tl-vfst",
   "Nhồi máu dưới, một R trên T gây nhanh thất đa hình rồi thoái hóa thành rung thất"
  ]
 ],
 "tm-omi": [
  [
   "tl-omi1",
   "Nhồi máu dưới rất sớm: T thành dưới to so với QRS, ST mới lên nhẹ ở DIII, nhưng aVL đã chênh xuống rõ"
  ]
 ],
 "tm-vung": [
  [
   "tl-recinf",
   "Nhồi máu dưới: soi gương ở aVL"
  ],
  [
   "tl-reclat",
   "Nhồi máu bên cao: soi gương ở DIII, aVF"
  ]
 ],
 "tm-dien-tien": [
  [
   "tl-ev1",
   "Tối cấp: T cao rộng V2–V6 (rõ nhất V2–V3), R thấp đi, ST chưa lên nhiều"
  ],
  [
   "tl-ev2",
   "Cùng bệnh nhân, 40–50 phút sau: ST chênh lên rõ và Q bắt đầu hình thành V2–V5"
  ],
  [
   "tl-ev3",
   "Bán cấp: DIII, aVF đã có Q rõ, T bắt đầu đảo, ST còn chênh lên nhẹ"
  ]
 ],
 "tm-truoc": [
  [
   "tl-ant",
   "Trước bên rộng: ST lên V2–V6, DI, aVL; soi gương DIII, aVF"
  ],
  [
   "tl-tomb",
   "Dạng \"bia mộ\" V1–V6, DI, aVL: tắc LAD đoạn gần, nguy cơ sốc tim cao"
  ],
  [
   "tl-wrap",
   "ST lên cả trước lẫn dưới: LAD dài vòng qua mỏm"
  ]
 ],
 "tm-duoi": [
  [
   "tl-infr",
   "Nghi vành phải: DIII cao hơn DII, DI chênh xuống. V1–V2 cũng lên nên phải đo V4R"
  ],
  [
   "tl-infc",
   "Nghi động mạch mũ: DII bằng DIII, DI không chênh xuống"
  ],
  [
   "tl-avlf",
   "Lật ngược aVL là thấy ngay hình STEMI"
  ]
 ],
 "tm-that-phai": [
  [
   "tl-rv2",
   "Nhồi máu dưới, DIII cao hơn DII; V1 đẳng điện mà V2 chênh xuống. V4R chênh lên: xác nhận"
  ],
  [
   "tl-rv1b",
   "Ca khác: chuyển V4 sang phải (V4R, khoanh tròn), ST chênh lên"
  ]
 ],
 "tm-sau": [
  [
   "tl-pos1",
   "ST xuống nằm ngang V2–V3, R cao rộng, T dương"
  ],
  [
   "tl-pos1b",
   "Cùng bệnh nhân, đo V7–V9: ST chênh lên trên 0,5 mm, xác nhận"
  ],
  [
   "tl-posf",
   "Mẹo lật ngược V2: hiện ra ST chênh lên, Q sâu, T âm"
  ]
 ],
 "tm-ben-cao": [
  [
   "tl-hl",
   "ST lên DI, aVL, V2; soi gương rõ ở DIII, aVF"
  ],
  [
   "tl-hlf",
   "Cùng ECG, dấu \"cờ Nam Phi\": DI, aVL, V2 lên và DIII xuống"
  ],
  [
   "tl-hlq",
   "Ca khác: ST lên DI, aVL, soi gương DIII, aVF. QS ở V1–V4 là nhồi máu trước vách cũ"
  ]
 ],
 "tm-wellens": [
  [
   "tl-weA2",
   "Kiểu A ở V2–V3: T dương rồi âm ở cuối"
  ],
  [
   "tl-weB",
   "Kiểu B: T âm sâu, đối xứng, lan V1–V6, DI, aVL"
  ]
 ],
 "tm-de-winter": [
  [
   "tl-dw",
   "ST xuống dốc lên rồi nối thẳng vào T cao, đối xứng ở trước tim; aVR chênh lên nhẹ"
  ],
  [
   "t062b",
   "Phóng to V3 của một ca khác: điểm J thấp, ST đi lên, T cao"
  ],
  [
   "tl-dw1",
   "T rất cao, đối xứng ở V2–V4, ST xuống dốc lên ở V4–V6"
  ],
  [
   "tl-dw4",
   "Đang chuyển sang STEMI trước: ST bắt đầu chênh lên"
  ]
 ],
 "tm-avr": [
  [
   "tl-lm3",
   "ST xuống ở nhiều chuyển đạo kèm ST lên ở aVR: hẹp nặng thân chung hoặc ba nhánh, hoặc mất cân bằng cung cầu"
  ]
 ],
 "tm-sgarbossa": [
  [
   "tl-sg1",
   "aVL (vòng tròn): QRS dương mà ST lại chênh lên 1 mm, tức cùng chiều, 5 điểm. Các chuyển đạo dưới có ST xuống cùng chiều"
  ]
 ],
 "tm-phinh-that": [
  [
   "tl-lva",
   "V1–V3: Q sâu, ST còn lên nhẹ, T đảo và thấp so với QRS (tỉ lệ dưới 0,36)"
  ]
 ],
 "tm-man": [
  [
   "tl-nst1",
   "Lúc đau ngực: ST chênh xuống DI, DII, V5–V6"
  ],
  [
   "tl-nst2",
   "Cùng bệnh nhân sau điều trị: ST trở về. Thay đổi động học như vậy là thiếu máu thật; troponin tăng"
  ],
  [
   "tl-ltwi",
   "T âm do thiếu máu, rõ nhất ở chuyển đạo bên"
  ]
 ],
 "kh-ber": [
  [
   "tl-ber1",
   "ST lên lõm V2–V6 và chuyển đạo chi, khấc điểm J ở thành dưới, không có soi gương"
  ],
  [
   "tl-berf",
   "Khấc hình lưỡi câu tại điểm J, V4"
  ],
  [
   "tl-berr",
   "Đo ở V6: ST 1 mm (xanh), T 6 mm (đỏ), tỉ lệ 0,16 nên nghiêng về tái cực sớm"
  ]
 ],
 "kh-tai-cuc-ac": [
  [
   "tl-bers",
   "Tim chậm 54/phút: khấc điểm J và ST chênh lên rõ"
  ],
  [
   "tl-berq",
   "Cùng người, 76/phút: dấu hiệu mờ đi. Vì vậy một ECG không thấy chưa loại trừ được"
  ]
 ],
 "kh-vmnt": [
  [
   "tl-per1",
   "ST lên lõm lan tỏa V2–V6, DI, DII, aVL, aVF kèm PR xuống; aVR ngược lại"
  ],
  [
   "tl-perv",
   "V5: PR xuống, ST lên so với đường TP (xanh)"
  ],
  [
   "tl-pera",
   "aVR: PR lên, ST xuống"
  ],
  [
   "tl-perr",
   "Đo ở V6: ST 2 mm, T 4 mm, tỉ lệ 0,5 nên nghiêng về viêm màng ngoài tim"
  ]
 ],
 "kh-tran-dich": [
  [
   "tl-eff",
   "QRS cao thấp luân phiên, rõ nhất ở V4–V6; điện thế thấp ở chuyển đạo chi"
  ]
 ],
 "kh-lvh": [
  [
   "tl-lvd",
   "Sokolow–Lyon: S ở V1 cộng R ở V5 từ 35 mm. V5 có thêm ST xuống, T âm"
  ],
  [
   "tl-lvt",
   "Phì đại thất trái có tăng gánh: T âm ở DI, aVL, V5–V6, S rất sâu ở V1–V3"
  ],
  [
   "tl-lvst",
   "V6 phóng to: ST dốc xuống, T âm bất đối xứng"
  ]
 ],
 "kh-rvh": [
  [
   "tl-rvh1",
   "Trục +150°, R cao ở V1, S sâu ở V6, ST xuống và T âm V1–V4"
  ]
 ],
 "kh-lon-hai": [
  [
   "tl-pmit",
   "Nửa \"nhĩ trái\": P rộng, hai đỉnh ở DII"
  ],
  [
   "tl-ppul",
   "Nửa \"nhĩ phải\": P cao trên 2,5 mm ở DII. Lớn hai nhĩ là có cả hai"
  ],
  [
   "tl-bvc",
   "Dày hai thất ở trẻ thông liên thất: R và S đều rất lớn ở V2–V5 (Katz–Wachtel)"
  ]
 ],
 "kh-hcm": [
  [
   "tl-hcma",
   "Thể mỏm: điện thế cao, T âm sâu ở trước tim và bên cao, có cả P hai lá"
  ]
 ],
 "kh-brugada": [
  [
   "tl-bru1",
   "Kiểu 1: ST vòm ở V1–V2, chúc xuống T âm"
  ],
  [
   "tl-bruc",
   "Phóng to V1–V2 kiểu 1"
  ],
  [
   "tl-bru2",
   "Kiểu 2: ST hình yên ngựa, chỉ gợi ý, chưa đủ chẩn đoán"
  ]
 ],
 "kh-qt-dai": [
  [
   "tl-lqt",
   "QTc 550 ms: T kết thúc sau điểm giữa hai R"
  ]
 ],
 "kh-qt-ngan": [
  [
   "tl-sqt",
   "QTc 280 ms: T cao, nhọn, dính ngay sau QRS, gần như không có đoạn ST"
  ]
 ],
 "kh-pe": [
  [
   "tl-pe3",
   "Nhịp nhanh xoang, T âm đồng thời V1–V4 và DII, DIII, aVF: dấu đặc hiệu nhất cho thuyên tắc phổi"
  ],
  [
   "tl-pe2",
   "RBBB, trục phải nặng, S1Q3T3, T âm V1–V4 và DIII, S còn sâu tới V6"
  ]
 ],
 "kh-khi-phe-thung": [
  [
   "tl-vax",
   "Khí phế thũng: trục thẳng đứng +90° (DI gần như phẳng), P cao nhọn ở DII, DIII, aVF"
  ],
  [
   "t021",
   "Bệnh nhân 75 tuổi, COPD. V1–V3 không có R (dạng QS), chuyển tiếp ở V5. Đi kèm P cao nhọn ở DII, P âm ở aVL, điện thế thấp ở DI, aVL, V5–V6"
  ],
  [
   "copd2",
   "Bệnh nhân COPD khác. R ở V1–V3 gần như mất, S còn sâu tới V5. Đi kèm DI gần như phẳng, P nhọn ở DII, DIII, aVF"
  ]
 ],
 "dg-tang-kali": [
  [
   "tl-k7",
   "Kali 7,0 mmol/L: T cao, nhọn, đối xứng khắp nơi"
  ],
  [
   "tl-kjb",
   "Kali khoảng 8: nhịp bộ nối rất chậm, QRS rộng, T nhọn. Nhịp chậm lạ phải nghĩ tới kali"
  ],
  [
   "tl-kbq",
   "Mất P, QRS rộng dị dạng gần giống LBBB"
  ],
  [
   "tl-k99",
   "Kali 9,9 mmol/L: hình sin, sắp ngừng tim"
  ]
 ],
 "dg-ha-kali": [
  [
   "tl-k17",
   "Kali 1,7 mmol/L: ST xuống, T âm lan tỏa, sóng U rõ, QU dài"
  ],
  [
   "tl-kqu",
   "Tưởng QT dài, thật ra là QU: T đã mất, sóng thấy được là U"
  ]
 ],
 "dg-magie": [
  [
   "tl-mg3",
   "Hạ magie: QTc 510 ms, ngoài ra gần như bình thường"
  ]
 ],
 "dg-canxi": [
  [
   "tl-cad",
   "Từ trái sang: tăng canxi (ST ngắn), bình thường, hạ canxi (ST dài). Sóng T không đổi"
  ],
  [
   "tl-cal2",
   "Hạ canxi, QTc 510 ms: ST kéo dài và phẳng, T hình dạng bình thường"
  ]
 ],
 "dg-ha-than-nhiet": [
  [
   "tl-hy3",
   "Đủ bộ ba: nhịp chậm, sóng Osborn, đường nền rung do run cơ"
  ],
  [
   "tl-hyj",
   "30 °C: sóng J ngay sau QRS, V4–V6"
  ],
  [
   "tl-hyj2",
   "26 °C: sóng J khổng lồ, nhập với ST"
  ]
 ],
 "dg-digoxin": [
  [
   "tl-dge",
   "Tác dụng thuốc: ST võng hình đáy chén. Không phải ngộ độc"
  ],
  [
   "tl-dgp",
   "Ngộ độc: P đều và nhanh, phần lớn không dẫn, có ngoại tâm thu thất. Nhanh nhĩ kèm block"
  ]
 ],
 "dg-tca": [
  [
   "tl-tca1",
   "Ngộ độc thuốc ba vòng: nhịp nhanh xoang (P nấp trong T), QRS rộng, R′ cao ở aVR"
  ],
  [
   "tl-tcar",
   "aVR phóng to: R′ tận cùng cao trên 3 mm"
  ],
  [
   "tl-tca3",
   "Cùng bệnh nhân sau bicarbonat và tăng thông khí: QRS hẹp lại, R′ ở aVR biến mất"
  ]
 ],
 "dg-nao": [
  [
   "tl-sah",
   "Xuất huyết dưới nhện: T âm khổng lồ lan tỏa, QT 600 ms"
  ]
 ],
 "dg-may": [
  [
   "tl-pav",
   "Tạo nhịp nhĩ và thất nối tiếp: hai gai trước mỗi QRS, sau gai đầu có P nhỏ, sau gai hai là QRS rộng"
  ],
  [
   "tl-pv",
   "Tạo nhịp thất: một gai trước mỗi QRS rộng; ở V1 thấp thoáng rung nhĩ"
  ]
 ],
 "dg-may-che-do": [
  [
   "tl-pcap",
   "VVI hoạt động đúng: P là nhịp do máy, C là nhịp tự nhiên của bệnh nhân"
  ],
  [
   "tl-pfus",
   "F là nhịp hỗn hợp: xung của máy và xung tự nhiên gặp nhau, không phải máy hỏng"
  ],
  [
   "t035",
   "Mất dẫn: có gai mà không có QRS theo sau (rõ ở V4–V6), để lại khoảng ngưng dài"
  ],
  [
   "tl-prun",
   "Máy phát loạn (runaway): từng loạt gai cực nhanh, phần lớn không bắt được cơ tim"
  ]
 ],
 "kh-arvc": [
  [
   "tl-eps",
   "Sóng epsilon thật ở V1 (mũi tên): gợn dương ngay sau QRS, trước T âm"
  ],
  [
   "tl-arvs",
   "V2: sườn lên của S thoải, kéo dài từ 55 ms (mũi tên)"
  ]
 ],
 "cb-tim-phai": [
  [
   "t024",
   "Tim sang phải: DI âm toàn bộ, aVR dương, R nhỏ dần từ V1 đến V6"
  ],
  [
   "tl-lara",
   "So sánh, chỉ nhầm hai tay: chuyển đạo chi giống hệt, nhưng trước tim R vẫn tăng dần"
  ]
 ],
 "cb-nhieu": [
  [
   "t137",
   "Monitor báo nhịp nhanh cực độ, nhưng bệnh nhân tỉnh: đây là nhiễu"
  ],
  [
   "t137b",
   "Giải thích: bắt đầu quá đột ngột (vàng), gần 600/phút (xanh), QRS thật vẫn đi đều 60/phút xuyên qua (đỏ)"
  ]
 ],
 "kh-takotsubo": [
  [
   "tl-tako",
   "Takotsubo: ST chênh lên trước tim, nhìn ECG không tách được với STEMI"
  ],
  [
   "t083",
   "Ca khác: ST lên nhẹ V2–V5, T âm lan tỏa trước tim và thành dưới, không có soi gương. Mạch vành không hẹp"
  ]
 ],
 "kh-viem-co-tim": [
  [
   "tl-myo",
   "Viêm cơ tim – màng ngoài tim ở trẻ 6 tuổi: nhịp rất nhanh, ST lên lõm lan tỏa"
  ]
 ],
 "kh-dien-the-thap": [
  [
   "t063",
   "Hôn mê phù niêm: QRS cực thấp ở mọi chuyển đạo chi"
  ],
  [
   "tl-eff",
   "Tràn dịch màng ngoài tim lượng nhiều: điện thế thấp, nhịp nhanh, QRS cao thấp luân phiên"
  ],
  [
   "tl-lva",
   "Mất cơ tim sau nhồi máu trước: R biến mất ở V1–V3"
  ]
 ],
 "kh-dcm": [
  [
   "t041",
   "Bệnh cơ tim giãn, lớn cả bốn buồng: S rất sâu V2–V4, trục phải, lớn nhĩ trái ở V1, P nhọn ở DII"
  ]
 ],
 "qr-vt-hai-chieu": [
  [
   "tl-bvt4",
   "Ngộ độc digoxin: QRS rộng, cứ mỗi nhịp lại đổi chiều một lần ở nhiều chuyển đạo"
  ]
 ],
 "dg-tuyen-giap": [
  [
   "t063",
   "Suy giáp nặng (hôn mê phù niêm): điện thế rất thấp, T dẹt"
  ],
  [
   "tl-afs",
   "Cường giáp hay gây rung nhĩ nhanh: gặp rung nhĩ mới phải làm TSH"
  ]
 ],
 "dg-chen-beta": [
  [
   "tl-bbj",
   "Ngộ độc chẹn beta: nhịp bộ nối đều 30/phút, không thấy P"
  ],
  [
   "t023",
   "Ngộ độc sotalol: chậm xoang 42/phút và QT khoảng 600 ms, nguy cơ xoắn đỉnh cao"
  ]
 ],
 "nc-xu-tri": [
  [
   "tl-chbv",
   "Không chờ atropin: block hoàn toàn, thoát thất 15/phút, gọi tạo nhịp ngay"
  ],
  [
   "tl-bbj",
   "Nhịp bộ nối 30/phút, QRS hẹp: thử atropin được, đồng thời tìm thuốc và kali"
  ]
 ],
 "qr-xu-tri": [
  [
   "tl-vt1",
   "Đều, đơn dạng: có mạch mà không ổn thì sốc điện đồng bộ; ổn thì sốc dưới an thần hoặc dùng thuốc"
  ],
  [
   "tl-afw1",
   "Không đều, độ rộng thay đổi: nghi đường phụ, cấm thuốc chẹn nút"
  ],
  [
   "tl-ront",
   "QT dài, R trên T: magie, kali, tăng tần số tim"
  ],
  [
   "tl-vff",
   "Mất mạch: sốc điện không đồng bộ, ép tim"
  ]
 ]
};
for(const [k,u] of Object.entries({
"tl-song":"pr-interval-ecg-library",
"tl-nsr":"normal-sinus-rhythm-ecg-library",
"tl-v4r":"right-ventricular-infarction-ecg-library",
"tl-v789":"posterior-myocardial-infarction-ecg-library",
"tl-larad":"lead-reversal-left-arm-right-arm-ecg-library",
"tl-lara":"lead-reversal-left-arm-right-arm-ecg-library",
"tl-larab":"lead-reversal-left-arm-right-arm-ecg-library",
"tl-pmit":"left-atrial-enlargement-ecg-library",
"tl-pv1":"left-atrial-enlargement-ecg-library",
"tl-ppul":"right-atrial-enlargement-ecg-library",
"tl-sarr12":"sinus-arrhythmia-ecg-library",
"tl-stac":"sinus-tachycardia-ecg-library",
"tl-camel":"sinus-tachycardia-ecg-library",
"tl-r300":"ecg-rate-interpretation",
"tl-r1500":"ecg-rate-interpretation",
"tl-r6":"ecg-rate-interpretation",
"tl-hex":"ecg-axis-interpretation",
"tl-ax3":"ecg-axis-interpretation",
"tl-axr":"ecg-axis-interpretation",
"tl-axnw":"ecg-axis-interpretation",
"tl-avb1":"first-degree-heart-block-ecg-library",
"tl-qsept":"q-wave-ecg-library",
"tl-qinf":"q-wave-ecg-library",
"tl-qant":"q-wave-ecg-library",
"tl-lva":"left-ventricular-aneursym-ecg-library",
"tl-stmi":"st-segment-ecg-library",
"tl-stother":"st-segment-ecg-library",
"tl-stdep":"st-segment-ecg-library",
"tl-tpeak":"t-wave-ecg-library",
"tl-thyp":"t-wave-ecg-library",
"tl-lqt":"qt-interval-ecg-library",
"tl-uwn":"u-wave-ecg-library",
"tl-uk":"u-wave-ecg-library",
"tl-sa2":"sinoatrial-exit-block-ecg-library",
"tl-mob2":"av-block-2nd-degree-mobitz-ii-hay-block",
"tl-sarrest":"sinus-node-dysfunction-sick-sinus-syndrome",
"tl-btb":"sinus-node-dysfunction-sick-sinus-syndrome",
"tl-sa1":"sinoatrial-exit-block-ecg-library",
"tl-jesc":"inferior-stemi-ecg-library",
"tl-vesc":"ventricular-escape-rhythm-ecg-library",
"tl-avb1x":"first-degree-heart-block-ecg-library",
"tl-wen":"av-block-2nd-degree-mobitz-i-wenckebach-phenomenon",
"tl-wen12":"av-block-2nd-degree-mobitz-i-wenckebach-phenomenon",
"tl-b21":"av-block-2nd-degree-fixed-ratio-blocks",
"tl-b31":"av-block-2nd-degree-fixed-ratio-blocks",
"tl-b41":"av-block-2nd-degree-high-grade-av-block",
"tl-chbs":"av-block-3rd-degree-complete-heart-block",
"tl-chbv":"av-block-3rd-degree-complete-heart-block",
"tl-infchb":"av-block-3rd-degree-complete-heart-block",
"tl-rbs":"right-bundle-branch-block-rbbb-ecg-library",
"tl-rb5":"right-bundle-branch-block-rbbb-ecg-library",
"tl-lbs":"left-bundle-branch-block-lbbb-ecg-library",
"tl-lb12":"left-bundle-branch-block-lbbb-ecg-library",
"tl-lafb":"left-anterior-fascicular-block-lafb-ecg-library",
"tl-lpfb":"left-posterior-fascicular-block-lpfb-ecg-library",
"tl-flad":"atrial-flutter-ecg-library",
"tl-avad":"atrial-flutter-ecg-library",
"tl-pjc":"premature-junctional-complex-pjc",
"tl-fat":"atrial-tachycardia-ecg-library",
"tl-mat":"multifocal-atrial-tachycardia-mat-ecg-library",
"tl-fl2b":"atrial-flutter-ecg-library",
"tl-flv":"atrial-flutter-ecg-library",
"tl-afs":"atrial-fibrillation-ecg-library",
"tl-afc":"atrial-fibrillation-ecg-library",
"tl-afreg":"junctional-escape-rhythm-ecg-library",
"tl-ash4":"ashman-phenomenon",
"tl-avn":"supraventricular-tachycardia-svt-ecg-library",
"tl-avnfs":"supraventricular-tachycardia-svt-ecg-library",
"tl-wpwa":"pre-excitation-syndromes-ecg-library",
"tl-wpwb":"pre-excitation-syndromes-ecg-library",
"tl-avrtc":"atrioventricular-re-entry-tachycardia-avrt",
"tl-avrto":"atrioventricular-re-entry-tachycardia-avrt",
"tl-avrta":"atrioventricular-re-entry-tachycardia-avrt",
"tl-ajr":"accelerated-junctional-rhythm-ajr",
"tl-jt":"accelerated-junctional-rhythm-ajr",
"tl-ade":"supraventricular-tachycardia-svt-ecg-library",
"tl-svl":"vt-versus-svt-ecg-library",
"tl-pmt":"vt-versus-svt-ecg-library",
"tl-pvcm":"premature-ventricular-complex-pvc-ecg-library",
"tl-pvcb":"premature-ventricular-complex-pvc-ecg-library",
"tl-vtavd":"vt-versus-svt-ecg-library",
"tl-vtpos":"vt-versus-svt-ecg-library",
"tl-vtneg":"vt-versus-svt-ecg-library",
"tl-vtear":"vt-versus-svt-ecg-library",
"tl-vtjos":"vt-versus-svt-ecg-library",
"tl-v6rs":"vt-versus-svt-ecg-library",
"tl-vavr":"vt-versus-svt-ecg-library",
"tl-vt1":"ventricular-tachycardia-monomorphic-ecg-library",
"tl-aivr":"accelerated-idioventricular-rhythm-aivr",
"tl-aivrf":"accelerated-idioventricular-rhythm-aivr",
"tl-fvt1":"idiopathic-fascicular-left-ventricular-tachycardia",
"tl-afw1":"atrial-fibrillation-in-pre-excitation",
"tl-afw2":"atrial-fibrillation-in-pre-excitation",
"tl-tdps":"polymorphic-vt-and-torsades-de-pointes-tdp",
"tl-ront":"polymorphic-vt-and-torsades-de-pointes-tdp",
"tl-tdpk":"polymorphic-vt-and-torsades-de-pointes-tdp",
"tl-vff":"ventricular-fibrillation-vf-ecg-library",
"tl-vfst":"ventricular-fibrillation-vf-ecg-library",
"tl-omi1":"inferior-stemi-ecg-library",
"tl-recinf":"st-segment-ecg-library",
"tl-reclat":"st-segment-ecg-library",
"tl-ev1":"anterior-myocardial-infarction-ecg-library",
"tl-ev2":"anterior-myocardial-infarction-ecg-library",
"tl-ev3":"inferior-stemi-ecg-library",
"tl-ant":"anterior-myocardial-infarction-ecg-library",
"tl-tomb":"anterior-myocardial-infarction-ecg-library",
"tl-wrap":"anterior-myocardial-infarction-ecg-library",
"tl-infr":"inferior-stemi-ecg-library",
"tl-infc":"inferior-stemi-ecg-library",
"tl-avlf":"inferior-stemi-ecg-library",
"tl-rv2":"right-ventricular-infarction-ecg-library",
"tl-rv1b":"right-ventricular-infarction-ecg-library",
"tl-pos1":"posterior-myocardial-infarction-ecg-library",
"tl-pos1b":"posterior-myocardial-infarction-ecg-library",
"tl-posf":"posterior-myocardial-infarction-ecg-library",
"tl-hl":"high-lateral-stemi-ecg-library",
"tl-hlf":"high-lateral-stemi-ecg-library",
"tl-hlq":"lateral-stemi-ecg-library",
"tl-weA2":"wellens-syndrome-ecg-library",
"tl-weB":"wellens-syndrome-ecg-library",
"tl-dw":"st-segment-ecg-library",
"tl-dw1":"de-winter-t-wave-ecg-library",
"tl-dw4":"de-winter-t-wave-ecg-library",
"tl-lm3":"st-segment-ecg-library",
"tl-sg1":"sgarbossa-criteria-ecg-library",
"tl-nst1":"myocardial-ischaemia-ecg-library",
"tl-nst2":"myocardial-ischaemia-ecg-library",
"tl-ltwi":"myocardial-ischaemia-ecg-library",
"tl-ber1":"benign-early-repolarisation-ecg-library",
"tl-berf":"benign-early-repolarisation-ecg-library",
"tl-berr":"benign-early-repolarisation-ecg-library",
"tl-bers":"benign-early-repolarisation-ecg-library",
"tl-berq":"benign-early-repolarisation-ecg-library",
"tl-per1":"pericarditis-ecg-library",
"tl-perv":"pericarditis-ecg-library",
"tl-pera":"pericarditis-ecg-library",
"tl-perr":"pericarditis-ecg-library",
"tl-eff":"ecg-findings-in-massive-pericardial-effusion",
"tl-lvd":"left-ventricular-hypertrophy-lvh-ecg-library",
"tl-lvt":"t-wave-ecg-library",
"tl-lvst":"left-ventricular-hypertrophy-lvh-ecg-library",
"tl-rvh1":"right-ventricular-hypertrophy-rvh-ecg-library",
"tl-bvc":"biventricular-hypertrophy-ecg-library",
"tl-hcma":"hypertrophic-cardiomyopathy-hcm-ecg-library",
"tl-bru1":"brugada-syndrome-ecg-library",
"tl-bruc":"brugada-syndrome-ecg-library",
"tl-bru2":"brugada-syndrome-ecg-library",
"tl-sqt":"qt-interval-ecg-library",
"tl-pe3":"ecg-changes-in-pulmonary-embolism",
"tl-pe2":"ecg-changes-in-pulmonary-embolism",
"tl-vax":"ecg-axis-interpretation",
"tl-k7":"hyperkalaemia-ecg-library",
"tl-kjb":"hyperkalaemia-ecg-library",
"tl-kbq":"hyperkalaemia-ecg-library",
"tl-k99":"hyperkalaemia-ecg-library",
"tl-k17":"hypokalaemia-ecg-library",
"tl-kqu":"hypokalaemia-ecg-library",
"tl-mg3":"qt-interval-ecg-library",
"tl-cad":"hypocalcaemia-ecg-library",
"tl-cal2":"qt-interval-ecg-library",
"tl-hy3":"hypothermia-ecg-library",
"tl-hyj":"hypothermia-ecg-library",
"tl-hyj2":"hypothermia-ecg-library",
"tl-dge":"digoxin-effect-ecg-library",
"tl-dgp":"digoxin-toxicity-ecg-library",
"tl-tca1":"tricyclic-overdose-sodium-channel-blocker-toxicity",
"tl-tcar":"tricyclic-overdose-sodium-channel-blocker-toxicity",
"tl-tca3":"tricyclic-overdose-sodium-channel-blocker-toxicity",
"tl-sah":"raised-intracranial-pressure-ecg-library",
"tl-pav":"pacemaker-rhythms-normal-patterns",
"tl-pv":"pacemaker-rhythms-normal-patterns",
"tl-pcap":"pacemaker-rhythms-normal-patterns",
"tl-pfus":"pacemaker-rhythms-normal-patterns",
"tl-prun":"pacemaker-malfunction-ecg-library",
"tl-eps":"arrhythmogenic-right-ventricular-cardiomyopathy-arvc",
"tl-arvs":"arrhythmogenic-right-ventricular-cardiomyopathy-arvc",
"tl-tako":"tako-tsubo-cardiomyopathy-ecg-library",
"tl-myo":"myocarditis-ecg-library",
"tl-bvt4":"bidirectional-ventricular-tachycardia-bvt-ecg-library",
"tl-bbj":"beta-blocker-and-calcium-channel-blocker-toxicity"
}))CREDITS[k]=["LITFL, Burns và Buttner","CC BY-NC-SA 4.0","https://litfl.com/"+u+"/"];
const MOI=[
{ch:0,sau:'cb-dien-cuc',id:'cb-tim-phai',t:'Tim sang phải (dextrocardia)',e:'Dextrocardia',u:'dextrocardia-ecg-library',s:'Hiếm, nhưng phải tách khỏi nhầm hai dây tay vì hai tình huống cho chuyển đạo chi giống hệt nhau.',
k:['DI âm toàn bộ: P, QRS, T.','aVR dương toàn bộ. Trục lệch phải.','Trước tim: R không tăng, S ưu thế từ V1 đến V6.'],
tb:[['Tách hai tình huống',[['Nhầm hai tay','R trước tim vẫn tăng dần bình thường'],['Tim sang phải','R nhỏ dần về phía V6'],['Xác nhận','Mỏm tim đập bên phải, X-quang ngực']]]],
b:['Muốn đọc ST-T đúng: đổi dây tay trái với tay phải và đặt điện cực ngực đối xứng sang bên phải (V1R–V6R), rồi đo lại.','Khử rung, sốc điện: đặt bản điện cực theo vị trí tim thật (kiến thức chung).'],x:[]},
{ch:0,sau:'cb-tim-phai',id:'cb-nhieu',t:'Nhiễu và lỗi đo',e:'Artefact',u:'ecg-motion-artefacts-ecg-library',s:'Nhiễu từng bị đọc thành rung nhĩ, nhanh thất, rung thất. Nhìn bệnh nhân trước, nhìn giấy sau.',
k:['Tìm QRS thật: vẫn đi đều xuyên qua vùng nhiễu thì đó không phải loạn nhịp.','Khởi đầu quá đột ngột, tần số vô lý (gần 600/phút): nghĩ nhiễu.','Có một chuyển đạo vẫn sạch: đọc nhịp ở đó.','Bệnh nhân tỉnh, mạch và sóng SpO₂ đều đặn: không phải rung thất.'],
tb:[['Nguồn nhiễu hay gặp',[['Cử động, nói chuyện','Hay gặp nhất; đường nền trôi hoặc rung'],['Run Parkinson','Giả rung nhĩ hoặc cuồng nhĩ: tìm P ở V3'],['Rét run, hạ thân nhiệt','Đường nền rung nhỏ, đều khắp'],['Ép tim','Sóng to, đều theo nhịp ép: ngưng ép mới đọc'],['Run do cường giáp, cai rượu, thuốc kích thích beta','Đường nền rung nhanh']]]],
b:['Chỗ đo ít nhiễu hơn: dán điện cực chi lên gốc chi, ủ ấm, bảo bệnh nhân thả lỏng, không nói (kiến thức chung).','Đường thẳng trên monitor cũng có thể chỉ là tuột dây: bắt mạch trước (kiến thức chung).'],x:[]},
{ch:5,sau:'tm-duoi',id:'tm-aslanger',t:'Dạng Aslanger',e:'Aslanger pattern',u:'aslanger-pattern',s:'Tắc mạch thành dưới trên nền bệnh nhiều nhánh. Chỉ một mình DIII chênh lên nên không đủ tiêu chuẩn STEMI và dễ bị xếp nhầm NSTEMI.',
k:['ST chênh lên ở DIII, không lên ở DII, aVF.','ST chênh xuống ở bất kỳ chuyển đạo nào từ V4 đến V6, nhưng không ở V2; T dương hoặc dương ở cuối.','ST ở V1 cao hơn ST ở V2.'],
g:[['ste','DIII: ST chênh lên'],['std','V4–V6: ST chênh xuống, T vẫn dương']],
tb:[['Vì sao chỉ DIII lên',[['Vectơ tổn thương thành dưới','Hướng xuống dưới, sang phải'],['Vectơ thiếu máu dưới nội mạc','Hướng về aVR'],['Cộng lại','Hướng sang phải: chỉ DIII và aVR chênh lên']]]],
b:['Khoảng 13% nhồi máu dưới có dạng này trong nghiên cứu gốc năm 2020.','Chưa phải tiêu chuẩn chính thức: dữ liệu hồi cứu, và khoảng 0,5% người không nhồi máu cũng có. Nhồi máu cũ có thể tạo hình tương tự.'],
x:[['Đau ngực kèm dạng này: đo lặp lại, siêu âm tim, hội chẩn can thiệp sớm thay vì chờ troponin.','KT']]},
{ch:6,sau:'kh-vmnt',id:'kh-viem-co-tim',t:'Viêm cơ tim',e:'Myocarditis',u:'myocarditis-ecg-library',s:'ECG rất đa dạng và không đặc hiệu. Nghĩ tới khi người trẻ sau nhiễm virus có đau ngực, suy tim hoặc loạn nhịp mới.',
k:['Hay gặp nhất: nhịp nhanh xoang, ST-T thay đổi không đặc hiệu.','QRS rộng, QT dài, T âm lan tỏa.','Block nhĩ thất, ngoại tâm thu, nhanh thất.','Lan ra màng ngoài tim: thêm ST lõm lan tỏa, PR xuống.'],
b:['ST có thể khu trú, giống hệt nhồi máu: chưa loại trừ mạch vành thì chưa kết luận viêm cơ tim (kiến thức chung).','QRS rộng dần, block mới, điện thế giảm dần: báo hiệu thể tối cấp (kiến thức chung).','Nguyên nhân: virus, bệnh miễn dịch, thuốc (clozapin, amphetamin).'],
x:[['Nhập viện theo dõi monitor, troponin, siêu âm tim; cộng hưởng từ tim khi ổn định.','KT'],['Block độ cao, nhanh thất hoặc sốc: chuyển nơi có hỗ trợ tuần hoàn cơ học.','KT']]},
{ch:6,sau:'kh-viem-co-tim',id:'kh-takotsubo',t:'Takotsubo',e:'Takotsubo (stress) cardiomyopathy',u:'tako-tsubo-cardiomyopathy-ecg-library',s:'Rối loạn vận động mỏm tim thoáng qua sau stress nặng. Khoảng 90% là phụ nữ mãn kinh.',
k:['ST chênh lên hoặc T âm mới, thường ở trước tim.','Troponin tăng vừa phải.','Rối loạn vận động vùng vượt quá vùng của một mạch vành.','Mạch vành không có chỗ hẹp trên 50% giải thích được.'],
b:['Không có tiêu chuẩn ECG nào tách được an toàn với STEMI trước. Phải chụp mạch vành.','Loại trừ u tủy thượng thận và viêm cơ tim.','Không hẳn lành tính: có thể sốc tim, loạn nhịp, huyết khối mỏm.'],
x:[['Còn nghi ngờ: kích hoạt quy trình STEMI.','L','Takotsubo Cardiomyopathy'],['Điều trị nâng đỡ; chức năng thất trái thường hồi phục trong khoảng 21 ngày.','L','Takotsubo Cardiomyopathy'],['Vùng giảm động rộng: chống đông để ngừa huyết khối.','L','Takotsubo Cardiomyopathy']]},
{ch:6,sau:'kh-tran-dich',id:'kh-dien-the-thap',t:'Điện thế thấp',e:'Low QRS voltage',u:'low-qrs-voltage-ecg-library',s:'Mới xuất hiện thì phải loại trừ tràn dịch màng ngoài tim trước tiên.',
k:['Mọi QRS ở chuyển đạo chi dưới 5 mm, hoặc','Mọi QRS ở trước tim dưới 10 mm.','Tam chứng cần siêu âm ngay: điện thế thấp, nhịp nhanh, QRS cao thấp luân phiên.'],
tb:[['Nguyên nhân',[['Dịch','Tràn dịch màng ngoài tim, màng phổi'],['Khí','Khí phế thũng, tràn khí màng phổi'],['Mỡ','Béo phì'],['Thâm nhiễm','Amyloid, sarcoid, nhiễm sắt, phù niêm, xơ cứng bì'],['Mất cơ tim','Nhồi máu rộng cũ, bệnh cơ tim giãn giai đoạn cuối'],['Khác','Viêm màng ngoài tim co thắt']]]],
b:['Thành tim dày trên siêu âm mà ECG điện thế thấp: nghĩ amyloid. Phì đại thật thì điện thế phải cao (kiến thức chung).','Kiểm tra test milivolt trước: máy để 5 mm/mV cũng làm mọi thứ thấp một nửa.'],
x:[['Nhịp nhanh kèm điện thế thấp: siêu âm tìm chèn ép tim ngay.','L','Low QRS Voltage']]},
{ch:6,sau:'kh-hcm',id:'kh-dcm',t:'Bệnh cơ tim giãn và hạn chế',e:'Dilated and restrictive cardiomyopathy',u:'dilated-cardiomyopathy-dcm-ecg-library',s:'Không có dấu ECG riêng, nhưng ECG hiếm khi bình thường.',
k:['Giãn: lớn nhĩ trái hoặc hai nhĩ, phì đại thất trái hoặc hai thất.','Giãn: LBBB, trục trái, R tăng chậm.','Giãn: QS ở V1–V4 giả nhồi máu cũ; ngoại tâm thu thất dày, nhanh thất.','Hạn chế: điện thế thấp, Q giả nhồi máu, block nhánh, block nhĩ thất.'],
tb:[['Gợi ý nguyên nhân',[['Sarcoid','Block nhĩ thất, có thể độ III ở người còn trẻ'],['Amyloid','Điện thế thấp, giả nhồi máu trước vách'],['Nhồi máu cũ','Q theo đúng vùng một mạch vành']]]],
b:['Trước tim điện thế cao mà chuyển đạo chi lại thấp: gợi ý bệnh cơ tim giãn.','LBBB mà V6 vẫn có Q nhỏ: không phải LBBB thật, là chậm dẫn truyền trong thất.'],
x:[['Siêu âm tim, tìm nguyên nhân; điều trị suy tim theo guideline.','KT']]},
{ch:4,sau:'qr-tdp',id:'qr-vt-hai-chieu',t:'Nhanh thất hai chiều',e:'Bidirectional VT',u:'bidirectional-ventricular-tachycardia-bvt-ecg-library',s:'Hiếm, nhưng nhìn thấy là phải nghĩ ngay tới ngộ độc digoxin nặng.',
k:['QRS rộng, trục đảo 180° sau mỗi nhịp.','Biến thể: xen kẽ dạng LBBB và RBBB.'],
b:['Nguyên nhân: digoxin; nhanh thất đa hình do catecholamin (CPVT) ở người trẻ ngất khi gắng sức; ngộ độc củ ấu tàu (aconitin).','Ngoại tâm thu thất nhịp đôi cũng xen kẽ từng nhịp, nhưng có một nhịp là nhịp xoang.'],
x:[['Digoxin, loạn nhịp đe dọa tính mạng: kháng thể kháng digoxin.','SP','mức 1'],['Hỏi thuốc nam, rượu ngâm củ ấu tàu.','KT'],['CPVT: chẹn beta, tránh gắng sức, chuyển nhịp học.','KT']]},
{ch:7,sau:'dg-tca',id:'dg-chen-beta',t:'Ngộ độc chẹn beta và chẹn canxi',e:'Beta-blocker and calcium-channel blocker toxicity',u:'beta-blocker-and-calcium-channel-blocker-toxicity',s:'Nhịp chậm kèm tụt huyết áp. PR dài có thể là dấu sớm nhất, khi tần số tim còn chưa chậm.',
k:['Chậm xoang, block nhĩ thất độ I đến độ III.','Nhịp thoát bộ nối hoặc thất rất chậm.'],
tb:[['Thuốc có dấu riêng',[['Propranolol','QRS rộng, R′ cao ở aVR như ngộ độc thuốc ba vòng','dg-tca'],['Sotalol','QT dài, nguy cơ xoắn đỉnh','qr-tdp'],['Gợi ý lâm sàng (kiến thức chung)','Glucose cao: chẹn canxi. Glucose thấp: chẹn beta']]],
['Thuốc giải và liều',[['Canxi, glucagon, insulin liều cao','Xem bảng liều trong bài xử trí nhịp chậm','nc-xu-tri']]]],
b:['Nhịp chậm kèm T nhọn hoặc QRS rộng: làm kali trước khi đổ cho thuốc. Suy thận, tăng kali và thuốc chẹn nút hay đi cùng nhau, làm nặng lẫn nhau (kiến thức chung).','Viên phóng thích chậm: ECG đầu bình thường chưa loại trừ (kiến thức chung).'],
x:[['Atropin thường không đủ. Chuẩn bị sớm canxi, vận mạch, insulin liều cao, tạo nhịp; liên hệ chống độc.','KT']]},
{ch:7,sau:'dg-ha-than-nhiet',id:'dg-tuyen-giap',t:'Cường giáp và suy giáp',e:'Thyroid disease',u:'hypothyroidism-ecg-library',s:'Hai đầu đối lập: cường giáp làm nhĩ kích thích, suy giáp làm mọi thứ chậm và thấp.',
k:['Cường giáp: nhịp nhanh xoang, rung nhĩ nhanh (tới 20% bệnh nhân), điện thế thất trái cao mà không có tăng gánh.','Suy giáp nặng: nhịp chậm, điện thế thấp, T âm lan tỏa.','Suy giáp còn có QT dài, block độ I, chậm dẫn truyền trong thất.'],
b:['Nhịp nhanh xoang hoặc rung nhĩ không rõ nguyên nhân: làm TSH và T4.','Bão giáp có thể gây nhanh nhĩ trên 200/phút.','Suy giáp nặng hay kèm hạ thân nhiệt và tràn dịch màng ngoài tim: siêu âm khi điện thế thấp.'],
x:[['Loạn nhịp nhĩ do cường giáp: chẹn beta tĩnh mạch (propranolol chia liều nhỏ hoặc esmolol truyền). Thận trọng khi suy tim.','L','Hyperthyroidism']]}
];
for(const n of MOI){const c=CHAPTERS[n.ch].l,i=c.findIndex(x=>x.id==n.sau);if(i<0)throw Error(n.id);c.splice(i+1,0,n)}
{const L={};for(const c of CHAPTERS)for(const l of c.l)L[l.id]=l;
for(const k in VD)L[k].vd=VD[k];
const A=(id,o)=>{for(const f in o)L[id][f]=[...(L[id][f]||[]),...o[f]]},H=(id,f,i,t)=>{if(L[id][f]?.[i]===undefined)throw Error(id+f+i);L[id][f][i]=t};
A('cb-dien-cuc',{tb:[['Nhầm các dây chi khác',[['Tay trái ↔ chân trái','DIII đảo ngược; DI đổi chỗ DII, aVL đổi chỗ aVF; aVR giữ nguyên'],['Tay phải ↔ chân trái','DI, DII, DIII đều đảo ngược; aVR đổi chỗ aVF; aVL giữ nguyên'],['Tay phải ↔ chân phải','DII gần như đường thẳng'],['Tay trái ↔ chân phải','DIII gần như đường thẳng'],['Cả hai tay ↔ hai chân','DI gần như đường thẳng']]]],
 b:['Một chuyển đạo chi phẳng lì mà các chuyển đạo khác vẫn có sóng: nghĩ nhầm dây với chân phải.']});
{const i=L['cb-song-p'].d.findIndex(t=>t.startsWith('Mốc P rộng'));H('cb-song-p','d',i,'Mốc P rộng: P bình thường dưới 120 ms ở cả hai nguồn. Riêng để gọi lớn nhĩ trái, sách (tr. 13) và trang Left Atrial Enlargement của LITFL lấy mốc thấp hơn, trên 110 ms.')}
A('cb-xoang',{k:['Loạn nhịp xoang: PP chênh nhau trên 120 ms (3 ô nhỏ), dài ngắn từ từ theo nhịp thở.']});
A('cb-tan-so',{d:['Nhịp bình thường ở người lớn: đa số tài liệu lấy 60–100/phút; trang tính tần số của LITFL lấy 50–100/phút.']});
A('cb-truc',{tb:[['Tìm góc chính xác: chuyển đạo hai pha',[['Bước 1','Tìm chuyển đạo chi có R bằng S (hai pha)'],['Bước 2','Trục vuông góc với chuyển đạo đó'],['Bước 3','Chọn hướng về phía chuyển đạo có R cao nhất'],['Ví dụ','aVL hai pha, DII dương nhất: trục +60°']]],
 ['Trục lệch thì nghĩ gì',[['Lệch phải','Phì đại thất phải, thuyên tắc phổi, COPD, nhồi máu bên, tăng kali, ngộ độc chẹn kênh natri, WPW, block phân nhánh trái sau; bình thường ở trẻ em, người cao gầy'],['Lệch trái','Phì đại thất trái, LBBB, nhồi máu dưới, tạo nhịp thất, WPW, block phân nhánh trái trước; người thấp, mập'],['Vô định','Nhịp từ thất, tăng kali, phì đại thất phải nặng']]]]});
A('cb-r-cat-cut',{b:['Mắc nhầm V1 với V3 cũng làm R trông như không mọc. Đo lại trước khi ghi "nhồi máu cũ".']});
A('cb-st-t',{k:['T ở V1 bình thường thì âm hoặc thấp. T dương ở V1 mà cao hơn T ở V6, nhất là mới xuất hiện: nghĩ thiếu máu cơ tim.','T âm chỉ đáng ngại ở chuyển đạo có R ưu thế. T âm đơn độc ở DIII, aVR, V1 là bình thường.'],
 b:['Trẻ em bình thường có T âm V1–V3. Một số người lớn trẻ còn giữ dạng này: T nông dưới 3 mm, bất đối xứng, chỉ ở V1–V3.','ST chênh lên còn gặp trong Takotsubo, xuất huyết não, tăng kali, sau sốc điện: đọc cùng bệnh cảnh.']});
A('cb-qt',{k:['Công thức (RR tính bằng giây): Bazett = QT/√RR; Fridericia = QT/∛RR.','Sóng U bình thường: cùng chiều T, cao dưới 1–2 mm và dưới 25% chiều cao T, thấy khi nhịp dưới 65/phút.','Sóng U âm ở chỗ T dương: rất đặc hiệu cho bệnh tim, có khi là dấu duy nhất của nhồi máu không ST chênh lên.'],
 b:['Ngộ độc thuốc kéo dài QT: nguy cơ xoắn đỉnh đánh giá bằng QT thật và tần số tim trên toán đồ QT, không dựa vào QTc.']});
A('bn-phai',{k:['V1 cũng có thể là một R rộng duy nhất hoặc dạng qR, không bắt buộc rSR′.']});
A('bn-phan-nhanh',{b:['Block phân nhánh trái trước làm R ở aVL cao trên 11 mm, dễ gọi nhầm phì đại thất trái: tìm ST xuống, T âm. Không có thì chưa kết luận.','Trước khi gọi block phân nhánh trái sau, loại trừ thuyên tắc phổi, nhồi máu bên, ngộ độc thuốc ba vòng, phì đại thất phải.']});
A('nh-avrt',{d:['Mốc RP để nghĩ AVRT: BS Quỳnh lấy trên 90 ms, LITFL lấy trên 70 ms. Trong khoảng 70–90 ms chưa phân biệt được chắc.']});
A('nh-bo-noi',{tb:[['Gọi tên theo tần số',[['Dưới 40/phút','Nhịp chậm bộ nối'],['40–60/phút','Nhịp thoát bộ nối'],['60–100/phút','Nhịp bộ nối gia tốc'],['Trên 100/phút','Nhịp nhanh bộ nối']]]],
 b:['Nghiệm pháp phế vị chỉ làm chậm thoáng qua, không cắt cơn. AVNRT thì cắt được hoặc không đổi.']});
A('qr-vt',{k:['Nhịp tự thất gia tốc: QRS rộng, đều, 50–110/phút. Chậm hơn là nhịp thoát thất, nhanh hơn là nhịp nhanh thất.'],
 b:['Nhịp tự thất gia tốc hay gặp nhất ngay sau tái tưới máu, thường tự hết. Đừng cho thuốc chống loạn nhịp vì tưởng là nhanh thất.']});
A('qr-rung-that',{b:['Rung thất nhận ra trên monitor, không ai chờ đo 12 chuyển đạo. Sóng nhỏ dần theo thời gian: rung thất sóng nhỏ dễ nhầm vô tâm thu.']});
A('tm-man',{k:['ST xuống từ 2 mm ở ít nhất 3 chuyển đạo: khả năng nhồi máu không ST chênh lên rất cao, tử vong 30 ngày khoảng 35%.','Thiếu máu dưới nội mạc không khu trú. ST xuống chỉ ở thành dưới hoặc bên cao: tìm ST chênh lên ở phía đối diện.']});
A('kh-vmnt',{k:['Dấu Spodick: đoạn TP dốc xuống, rõ ở DII.'],
 d:['Thời gian ST trở về: sách ghi sau vài ngày; LITFL ghi giai đoạn 1 trong hai tuần đầu, giai đoạn 2 từ tuần 1 đến tuần 3. Nhiều bệnh nhân không đi đủ bốn giai đoạn.']});
A('kh-lvh',{k:['Peguero–Lo Presti: S sâu nhất ở bất kỳ chuyển đạo nào + S ở V4, từ 28 mm (nam), 23 mm (nữ).']});
A('kh-pe',{k:['T âm đồng thời V1–V4 và thành dưới: dấu đặc hiệu nhất.'],b:['T âm ở cả DIII và V1: gặp ở 88% thuyên tắc phổi nhưng chỉ 1% hội chứng vành cấp trong nghiên cứu của Kosuge 2007.','Khoảng 18% bệnh nhân thuyên tắc phổi có ECG hoàn toàn bình thường.']});
A('dg-tang-kali',{k:['ECG thường chỉ bắt đầu đổi khi kali từ khoảng 6,0 mmol/L; dấu sớm nhất là T cao lên.']});
A('dg-ha-kali',{k:['ECG thường chỉ đổi khi kali dưới khoảng 2,7 mmol/L; dấu sớm nhất là T thấp xuống.']});
A('dg-magie',{k:['Bình thường 0,8–1,0 mmol/L; hạ khi dưới 0,8.'],b:['Bằng chứng về ECG trong hạ magie đơn thuần rất yếu vì hầu hết bệnh nhân hạ cả kali, canxi. ECG bình thường không loại trừ.'],
 x:[['Loạn nhịp do hạ magie: đưa magie trên 1,0 và kali trên 4,0 mmol/L.','L','Hypomagnesaemia'],['Xoắn đỉnh: magie 2 g tĩnh mạch.','L','Hypomagnesaemia']]});
A('dg-ha-than-nhiet',{k:['Phân độ: nhẹ 32–35 °C, vừa 29–32 °C, nặng dưới 29 °C.']});
A('dg-nao',{k:['ST chênh lên hoặc xuống, có khi giống hệt viêm màng ngoài tim hoặc nhồi máu.','T âm khổng lồ kèm QT dài gặp ở 72% xuất huyết dưới nhện và 57% xuất huyết trong nhu mô trong một loạt ca.'],b:['Có thể kèm rối loạn vận động vùng trên siêu âm tim (choáng cơ tim do thần kinh), nên siêu âm bất thường chưa chắc là bệnh vành.']});
A('nh-lgl-mahaim',{g:[['lgl','PR ngắn, QRS hẹp, đầu QRS dốc đứng nên không có delta']]});
A('nh-af-dac-biet',{g:[['ash','Hiện tượng Ashman: RR dài, rồi RR ngắn, nhịp kết thúc RR ngắn dẫn lệch nên rộng']]});
A('kh-arvc',{k:['Tần suất: T âm V1–V3 khoảng 85%, epsilon khoảng 50% (theo LITFL). Epsilon đặc hiệu nhất.','QRS rộng khu trú trên 110 ms ở V1–V3.'],
 d:['Số ngoại tâm thu thất để nghĩ ARVC: tiêu chuẩn Task Force lấy trên 500/24 giờ, LITFL ghi trên 1000/24 giờ.'],
 x:[['Nghi ngờ: ngừng thể thao gắng sức, Holter, siêu âm và cộng hưởng từ tim, chuyển nhịp học.','KT'],['Có yếu tố nguy cơ cao: cấy ICD.','L','ARVC']]});
A('cb-giay-dien-cuc',{b:['Dấu V1–V2 đặt quá cao: P ở V1 âm hoàn toàn, hoặc P ở V2 hai pha hay âm. Có dấu này thì đặt lại liên sườn 4 rồi mới đọc rSr′, Q vách, T âm hay ST yên ngựa.']});
A('bn-phai',{b:['RBBB không hoàn toàn kèm R có khấc ở cả DII, DIII, aVF (dấu Crochetage): nghĩ thông liên nhĩ, đặc hiệu 92–100%.']});
A('nh-af-dac-biet',{k:['Vì sao có Ashman: RR dài làm thời kỳ trơ dài ra. Nhịp sau đến sớm gặp nhánh phải còn trơ nên có dạng RBBB.'],b:['Ashman hay bị đọc thành ngoại tâm thu thất. Ủng hộ Ashman: dạng RBBB, đầu QRS giống nhịp nền, không có nghỉ bù đủ. Tự nó không cần điều trị.']});
A('qr-dinh-vi',{k:['Bó nhánh trái: QRS chỉ 100–140 ms, RS 60–80 ms. Nhánh sau (90–95%): RBBB kèm trục trái. Nhánh trước: RBBB kèm trục phải.','Buồng tống thất phải: dạng LBBB, trục hướng xuống khoảng +90°, chuyển tiếp thường từ V3 trở đi.'],
 b:['Dạng LBBB mà trục hướng xuống: LBBB thật thường có trục trái, nên nghĩ nhanh thất buồng tống.','Nhanh thất buồng tống vô căn có thể hết với phế vị hoặc adenosin; do ARVC thì không. Hết với adenosin không chứng minh là trên thất.']});
A('qr-rung-that',{k:['Cuồng thất: hình sin đơn dạng, lật ngược giấy vẫn thấy y hệt. Thường chuyển nhanh sang rung thất.']});
A('tm-ben-cao',{b:['Soi gương thành dưới chỉ thấy khi DI, aVL chênh lên. Nếu thành dưới cũng nhồi máu thì soi gương bị triệt tiêu.']});
A('tm-de-winter',{b:['Có thể chuyển qua lại với STEMI trước điển hình: đo lặp lại, nhưng không chờ ST chênh lên mới gọi can thiệp.']});
A('tm-avr',{k:['aVR không chênh lên: gần như loại trừ hẹp nặng thân chung (giá trị tiên đoán âm 98% trong một nghiên cứu ở hội chứng vành cấp không ST chênh lên).'],b:['Chỉ khoảng 10% bệnh nhân có dạng này thật sự tắc cấp mạch vành (nghiên cứu 2019). Cuồng nhĩ, AVNRT nhanh cũng gây được: cắt cơn rồi đo lại.']});
A('kh-lon-hai',{b:['Nguyên nhân dày hai thất: thông liên thất và tim bẩm sinh khác, bệnh cơ tim giãn.']});
A('kh-qt-ngan',{k:['Viskin: QTc dưới 330 ms (nam), 340 ms (nữ) là đủ chẩn đoán. Dưới 360 ms (nam), 370 ms (nữ) thì cần thêm triệu chứng hoặc gia đình.'],
 b:['QT không đổi theo tần số: tim nhanh thì QTc trông như bình thường. Đo lại khi tim 60–80/phút.'],x:[['Cấy ICD là điều trị chính; quinidin là thuốc được chọn. Sotalol không hiệu quả.','L','Short QT Syndrome']]});
A('kh-khi-phe-thung',{k:['PR và ST võng xuống dưới đường TP: do sóng tái cực nhĩ lớn, đừng gọi là thiếu máu.','P dẹt hoặc âm ở DI, aVL.'],b:['Nhanh nhĩ đa ổ ở bệnh nhân COPD là dấu tiên lượng xấu.']});
A('nh-lgl-mahaim',{d:['LITFL: sự tồn tại của hội chứng LGL còn tranh cãi; không dùng tên này khi không có cơn nhịp nhanh.']});
A('dg-may-che-do',{tb:[['Nhịp nhanh do máy',[['Vòng vào lại qua máy (PMT)','Dẫn ngược qua nút, máy nhận P ngược rồi phát tiếp. Hết khi đặt nam châm hoặc làm chậm nút (adenosin)'],['Do cảm biến','Rung, sốt, cử động, dao điện làm máy tăng tần số tới giới hạn trên. Đặt nam châm'],['Máy phát loạn','Máy đời cũ hết pin; có thể gây rung thất. Nam châm tạm thời, thay máy khẩn']]],
 ['Vấn đề khác',[['Dây di lệch','Ngoại tâm thu, nhanh thất xen kẽ mất dẫn. QRS đổi từ LBBB sang RBBB: nghĩ dây xuyên vách'],['Hội chứng máy tạo nhịp','Mất đồng bộ nhĩ thất: mệt, choáng; tâm thu giảm trên 20 mmHg khi máy phát'],['Hội chứng Twiddler','Bệnh nhân xoay máy dưới da làm rút dây; giật cơ hoành hoặc cánh tay']]]]});
A('nc-xu-tri',{g:[['tcp','Tạo nhịp qua da. Nửa đầu: có gai mà không có QRS, chưa bắt được, phải tăng dòng. Nửa sau: mỗi gai có QRS rộng và T, đã bắt được']]});
}
