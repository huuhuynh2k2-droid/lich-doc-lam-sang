/* Phân tích khí máu theo 3 giai đoạn của chương 31. Dung sai 2 đơn vị là do Claude thêm. */
function phanTich({ph,co2,h,na,cl,alb}){const R=[],r=x=>Math.round(x*10)/10,v=x=>String(r(x)).replace('.',',');
const pc=9-Math.log10(24*co2/h);if(Math.abs(pc-ph)>.04)R.push(['!',`Ba số không khớp nhau: từ PaCO₂ và HCO₃ tính ra pH ${pc.toFixed(2).replace('.',',')}. Kiểm tra lại số nhập hoặc mẫu máu.`]);
const pb=ph<7.36?-1:ph>7.44?1:0,cb=co2<36?-1:co2>44?1:0,hb=h<22?-1:h>26?1:0;let mac=0;
const chuyen=t=>{const to=t<0,e=to?40-1.2*(24-h):40+.7*(h-24);R.push(['1',`Rối loạn chính: ${to?'toan':'kiềm'} chuyển hóa.`]);R.push(['2',`PaCO₂ mong đợi ${v(e)} mmHg, thực tế ${v(co2)}: ${co2>e+2?'kèm toan hô hấp.':co2<e-2?'kèm kiềm hô hấp.':'phổi bù đúng mức.'}`]);if(to)mac=1};
const hohap=t=>{const to=t>0,d=Math.abs(co2-40),a=to?24+.1*d:24-.2*d,m=to?24+.4*d:24-.4*d,lo=Math.min(a,m),hi=Math.max(a,m);R.push(['1',`Rối loạn chính: ${to?'toan':'kiềm'} hô hấp.`]);
let s;if(h<lo-2){s='kèm toan chuyển hóa.';mac=1}else if(h>hi+2)s='kèm kiềm chuyển hóa.';else if(Math.abs(h-a)<=1&&Math.abs(h-m)>1)s='hợp với rối loạn cấp.';else if(Math.abs(h-m)<=1&&Math.abs(h-a)>1)s='hợp với rối loạn mạn.';else s='nằm trong khoảng giữa cấp và mạn.';
R.push(['2',`HCO₃ mong đợi: cấp ${v(a)}, mạn ${v(m)}; thực tế ${v(h)}: ${s}`])};
if(!pb&&!cb){if(hb)R.push(['1','pH và PaCO₂ trong giới hạn, HCO₃ lệch nhẹ. Xem lại lâm sàng.']);else R.push(['1','pH, PaCO₂, HCO₃ trong giới hạn. Vẫn cần xem khoảng trống anion.'])}
else if(!pb){R.push(['1',cb>0?'pH bình thường, PaCO₂ cao: rối loạn hỗn hợp, toan hô hấp kèm kiềm chuyển hóa.':'pH bình thường, PaCO₂ thấp: rối loạn hỗn hợp, kiềm hô hấp kèm toan chuyển hóa.']);if(cb<0)mac=1}
else if(!cb)chuyen(pb);else if(pb==cb)chuyen(pb);else hohap(cb);
if(na&&cl){const ag=na-cl-h,g=alb?ag+.25*(45-alb):ag;R.push(['3',`AG = ${v(ag)}${alb?`, hiệu chỉnh theo albumin ${v(g)}`:' (chưa hiệu chỉnh albumin)'} mEq/L: ${g>12?'tăng, có axit lạ.':'không tăng.'}`]);
if(g>12&&h<24){const d=(g-12)/(24-h);R.push(['3',`Delta gap = ${v(d)}: ${d<.8?'dưới 1, kèm toan tăng clo.':d>2?'trên 2, nhiều khả năng kèm kiềm chuyển hóa.':d>1.2?'trên 1. Theo sách là có kiềm chuyển hóa kèm; nhiều nguồn chỉ kết luận khi trên 2.':'gần 1, toan AG cao đơn thuần.'}`])}
else if(g>12)R.push(['3','AG cao dù HCO₃ không thấp: có thể toan AG cao đang bị kiềm chuyển hóa che.']);
else if(mac)R.push(['3','Toan chuyển hóa với AG không tăng: nghĩ tiêu chảy, NaCl 0,9%, bệnh ống thận.'])}
else if(mac)R.push(['3','Nhập thêm Na, Cl, albumin để tính khoảng trống anion.']);
return R}
