/* Mục lục. Bài đã soạn thì có dữ liệu trong BAI[id]. so: số chương trong sách */
const BAI={};
const NHOM=[
['Tuần hoàn',[['soc','Tiếp cận sốc','14'],['dich','Dịch truyền và đánh giá đáp ứng dịch','10–11'],['soc-nk','Sốc nhiễm khuẩn, phản vệ','17'],['tim','Suy tim cấp và sốc tim','16, 18'],['mat-mau','Mất máu, truyền máu, giảm tiểu cầu','12, 13, 15'],['duong-truyen','Đường truyền và catheter','1–3']]],
['Hô hấp',[['oxy','Oxy, SpO₂ và EtCO₂','7, 25'],['niv','Thở không xâm lấn','26'],['may-tho','Cài đặt máy thở','27'],['ards','ARDS','24'],['hen-copd','Hen và COPD nặng','23'],['cai-may','Biến cố khi thở máy và cai máy','28, 30']]],
['Chuyển hóa, thận',[['khi-mau','Khí máu và toan kiềm','31'],['lactat','Toan lactat, toan ceton','32'],['aki','Tổn thương thận cấp','34'],['natri','Rối loạn natri','35'],['kali','Kali, magie, canxi, phospho','36–38'],['moi-ngay','Việc cần rà mỗi ngày ở ICU','5, 6']]],
['Cấp cứu',[['ngung-tim','Ngừng tim và loạn nhịp','19, 21'],['vanh-pe','Vành cấp và thuyên tắc phổi','20, 22'],['hon-me','Hôn mê, co giật, đột quỵ','45–47'],['ngo-doc','Ngộ độc','52, 53'],['nk-icu','Nhiễm khuẩn ICU và sốt','29, 41, 42, 44']]],
['Tiêu hóa, dinh dưỡng',[['bung-cap','Bụng cấp ở ICU','34, 41, guideline'],['gan-tuy','Suy gan, viêm tụy cấp','39, 40'],['loet-ruot','Loét stress và hàng rào ruột','4'],['nuoi-an','Nuôi ăn đường ruột','48, 49'],['tpn','Nuôi ăn tĩnh mạch, nuôi ăn lại','50']]],
['Tra khi cần',[['pac','Catheter động mạch phổi','8'],['van-chuyen-o2','Vận chuyển oxy toàn thân','9'],['kiem-ch','Kiềm chuyển hóa','33'],['than-nhiet','Rối loạn thân nhiệt','43'],['noi-tiet','Thượng thận, tuyến giáp','51']]]];
