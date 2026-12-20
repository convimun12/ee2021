
'use strict';
function inferTopic(t){
 const ws=norm(t).split(' '), words=[...ws,...ws.slice(1).map((v,i)=>ws[i]+' '+v)];
 const counts=new Map();words.forEach(w=>counts.set(w,1+(counts.get(w)||0)));
 const vs=[];
 counts.forEach((n,w)=>{if(Object.hasOwn(TOPICS.weights,w)){const [idf,...a]=TOPICS.weights[w];vs.push([n*idf,a])}});
 const norm2=Math.hypot(...vs.map(e=>e[0]))||1;
 const logits=TOPICS.bias.map((b,i)=>b+vs.reduce((s,[c,a])=>s+c*a[i]/norm2,0));
 const sum=logits.reduce((s,l)=>s+Math.exp(l),0);
 return Object.keys(TOPICS.m).map((k,i)=>[TOPICS.m[k],Math.exp(logits[i])/sum,k]).sort((a,b)=>b[1]-a[1]);
}
function dynamicCases(t,s){
 const n=norm(t),rows=[],add=(q,a)=>rows.push({s,q,a,score:1000-rows.length});
 const bag=a=>a[Math.floor(Math.random()*a.length)];
 const fmt=x=>Number(x.toFixed(2)).toLocaleString('vi-VN');
 const U=bag([12,18,24,36,48]),d=bag([.2,.25,.3,.4]),f=bag([40,50,60]),m=bag([16,24,30,36,42]),dcm=/dcm|gian doan|khoang thu ba/.test(n),uty=/ti so dong|duty|he so dong|tang d\b|giam d\b/.test(n), rev=/dien ap nguoc|ap nguoc|ung suat|ap chan|phan cuc nguoc/.test(n);
 if(dcm&&['1.6','1.7','1.8'].includes(s)){
 const name=sec(s).short,delta=bag([.2,.25,.3,.4]);
 const [M,fo,v]=s==='1.6'?[d/(d+delta),'D/(D + δ)','0 V']:s==='1.7'?[1+d/delta,'1 + D/δ','U']: [-d/delta,'−D/δ','0 V'];
 add(`${name} lý tưởng nhận ${U} V. Trong mỗi chu kỳ, S dẫn ${fmt(d)}T, diode dẫn ${fmt(delta)}T. Hãy giải thích vì sao quan hệ điện áp ở CCM không còn dùng được và dự đoán điện áp ra.`,`Tổng thời gian hai van dẫn chỉ là ${fmt(d+delta)}T. Trong ${fmt(1-d-delta)}T còn lại, dòng L đã về 0 và tụ cấp tải. Đó là DCM. Với δ là tỉ phần thời gian diode dẫn, cân bằng volt–giây trên L cho U[o]/U = ${fo}. Vì vậy U[o] ≈ ${fmt(U*M)} V. Biết riêng D sẽ thiếu thông tin về khoảng diode dẫn.`);
 add(`Ở ${name} chạy DCM, người đo thấy điện áp nút X thay đổi lần nữa sau khi S đã ngắt. Có cần kết luận khóa bị kích nhầm không?`,`Chưa đủ căn cứ. Sau khi S ngắt, diode dẫn và kẹp điện áp X. Đến khi i[L] về 0, diode cũng ngừng dẫn. Trong khoảng dòng bằng 0, u[L] lý tưởng bằng 0 nên X ở ${v} so với N. Đây là lần đổi mức do kết thúc dòng diode, dù xung S không đổi.`);
 }
 if(dcm&&s==='1.1')add(`Động cơ có E = ${U/2} V, nguồn U = ${U} V, D = ${fmt(d)}. Dòng về 0 từ 0,8T. Tại sao dùng DU để tính điện áp trung bình lại cho kết quả thấp?`,`Từ 0,8T đến T, cả S lẫn diode đều không dẫn. Khi đó áp tải bằng E. Ở chế độ DCM, khoảng này góp thêm 0,2E = ${fmt(.1*U)} V, nên U[t] = DU + 0,2E = ${fmt((d+.1)*U)} V.`);
 if(rev&&['1.6','1.7','1.8'].includes(s)){
 const val=s==='1.6'?U/2:s==='1.7'?U*2:-U/2;
 const [reason,r]=s==='1.6'?['Cathode diode nối P qua S, anode ở N.',U]:s==='1.7'?['Anode ở gần N khi S đóng, còn cathode nối với ngõ ra.',val]:['Cathode nối P qua S, còn anode nối ngõ ra âm.',U-val];
 add(`Nguồn ${sec(s).short} lý tưởng đổi ${U} V thành ${val} V. Khi S đóng, điện áp ngược trên diode là bao nhiêu? Hãy lập luận từ điện thế hai cực.`,`${reason} Vì điện áp ngược là điện thế cathode trừ anode nên diode phải chặn ${r} V. Khi chọn van thực còn phải xét xung quá áp và sai số nguồn.`);
 }
 if(!dcm&&uty&&['1.1','1.6','1.7','1.8','1.5','1.4'].includes(s)){
 const [ratio,formula,mode]=s==='1.7'?[1/(1-d),'U/(1 − D)','']:s==='1.8'?[-d/(1-d),'−DU/(1 − D)','']:s==='1.4'?[2*d-1,'(2D − 1)U',', hai khóa nhận xung đồng thời']:s==='1.5'?[2*d-1,'(2D − 1)U',', hai cặp chéo đóng luân phiên và D ứng với mức dương']:[d,'DU',''];
 add(`${sec(s).short} lý tưởng có U = ${U} V, D = ${fmt(d)}, dòng liên tục${mode}. Nếu tăng gấp đôi tần số đóng cắt và vẫn giữ D, điện áp trung bình có đổi không?`,`Trong chế độ đang xét, điện áp trung bình được xác định theo ${formula}, nên bằng ${fmt(ratio*U)} V. Khi tần số tăng gấp đôi, cả hai khoảng đều rút ngắn một nửa nhưng tỉ lệ thời gian vẫn giữ nguyên. Điện áp trung bình lý tưởng vì thế không đổi dù độ gợn dòng có thể thay đổi.`);
 }
 if(/hai|pho tan|tan so/.test(n)&&s==='2.4')add(`Cầu đơn cực có m[f] = ${m} và f[1] = ${f} Hz. Vì sao phải tìm hai dải biên quanh ${fmt(2*m*f)} Hz? Xác định hai bậc gần tâm nhất.`,`Với hai tham chiếu đối dấu và sóng mang chung, các thành phần đồng pha ở hai nhánh triệt khi lấy hiệu. Nhóm chính đầu tiên nằm quanh 2m[f]. Hai bậc 2m[f] ± 1 là ${2*m-1} và ${2*m+1}, tương ứng ${fmt((2*m-1)*f)} Hz và ${fmt((2*m+1)*f)} Hz.`);
 if(/hai|pho tan|tan so/.test(n)&&s==='2.3')add(`Cầu lưỡng cực có m[f] = ${m+1} và f[1] = ${f} Hz. Hãy lập luận để tìm ba bậc thường xét ở nhóm sóng mang đầu tiên.`,`Với j = 1, các chỉ số k chẵn. Lấy k = 0 và 2 cho các bậc ${m-1}, ${m+1}, ${m+3}. Nhân mỗi bậc với ${f} Hz lần lượt thu được ${fmt((m-1)*f)} Hz, ${fmt((m+1)*f)} Hz và ${fmt((m+3)*f)} Hz. Biên độ còn phụ thuộc tỉ số điều biên.`);
 if(/dien ap|trung tinh|trang thai|sau buoc/.test(n)&&['2.5','2.6','2.7'].includes(s)){
 const key=bag(['101','110','011','010','100','001']),[a,b,c]=[...key].map(Number),V=bag([180,240,300,420,600]);
 if(s==='2.6')add(`Cầu có U = ${V} V ở trạng thái ${key}. Hãy tính điện áp ba cạnh tam giác và giải thích tại sao có một cạnh điện áp bằng 0.`,`Các bit lần lượt cho biết pha A, B, C nối với thanh cái nào. Lấy điện áp cực đầu trừ cực cuối được u[AB] = ${(a-b)*V} V, u[BC] = ${(b-c)*V} V, u[CA] = ${(c-a)*V} V. Cạnh nối hai cực cùng mức không có chênh áp dù vẫn có thể mang dòng cảm.`);
 else add(`Ở trạng thái ${key} với U = ${V} V, hãy phân biệt điện áp cực A và điện áp pha A trên tải sao cân bằng có trung tính cô lập.`,`Bit đầu cho u[AN] = ${a*V} V. Điểm n ở trung bình ba điện áp cực, bằng ${(a+b+c)*V/3} V so với N. Do đó u[An] = u[AN] − u[nN] = ${(3*a-a-b-c)*V/3} V. Đo nhầm điểm tham chiếu sẽ cho kết quả khác.`);
 }
 return rows
}


function costCase(s){
 const row={
 '1.1':['quạt DC chạy một chiều','Một khóa và diode tự do đã đủ cấp mômen kéo, nên không phải mua thêm ba khóa và các kênh kích của cầu H. Khi D nhỏ, diode lại mang dòng lâu nên cần so cả nhiệt do sụt áp thuận và chi phí tản nhiệt.'],
 '1.2':['cơ cấu hạ tải thường xuyên','Tái sinh giảm điện năng tiêu tán ở điện trở hãm, nhưng cần có nơi nhận dòng và điều khiển giới hạn điện áp. Nếu chu kỳ hạ tải thưa, chi phí thiết bị tăng thêm có thể lớn hơn phần năng lượng tiết kiệm.'],
 '1.3':['xe điện thường xuyên phanh','Mạch hai khóa cho phép hãm tái sinh, nhờ đó giảm năng lượng lấy từ pin trong một chu kỳ chạy. Lợi ích này cần so với tổn hao van, cuộn cảm và chi phí mạch kích bổ sung.'],
 '1.4':['cuộn kích từ cần khử từ nhanh','Hai khóa và hai diode có thể đặt điện áp âm để giảm dòng nhanh mà không phải dùng cầu đủ bốn khóa. Khi dòng chỉ cần một chiều, việc mua thêm hai khóa không cải thiện chức năng khử từ đang xét.'],
 '1.5':['servo phải đảo chiều','Cầu bốn khóa có thêm chi phí kích và hai phần tử trên đường dẫn. Đổi lại, cầu thực hiện cả đảo chiều quay và hãm tái sinh. Chọn mạch ít khóa hơn có thể làm mất một chế độ bắt buộc của servo.'],
 '1.6':['nguồn nuôi vi xử lý','Ở điện áp thấp và dòng lớn, sụt áp thuận diode tạo tổn hao đáng kể. Chỉnh lưu đồng bộ cần thêm MOSFET và mạch kích, nhưng có thể giảm tổn hao dẫn và chi phí tản nhiệt khi tải lớn.'],
 '1.7':['nguồn PV phải tăng áp','Tỉ số tăng áp cao làm dòng đầu vào lớn so với dòng đầu ra. Bởi vậy cần tính chi phí cuộn cảm, khóa chịu dòng và tản nhiệt từ dòng hiệu dụng, không thể chỉ nhìn công suất tải.'],
 '1.8':['nguồn âm cho mạch đo','Khóa và diode chịu gần tổng hai độ lớn điện áp. Dòng xung ở hai cổng làm tăng yêu cầu lọc, nên linh kiện có thể đắt hơn một bộ Buck cùng công suất dù số linh kiện chính tương tự.']
 }[s];
 if(row)return {s,q:`Trong ${row[0]}, hãy đánh giá chi phí và tổn hao của mạch ${sec(s).short} dựa trên đường truyền công suất.`,a:row[1],score:930};
 const six=['2.5','2.6'].includes(s);
 const note=s==='2.1'?'Bán cầu giảm hai khóa so với cầu H, nhưng phải xét hai tụ và sự cân bằng điểm giữa. ':s==='2.4'?'Đơn cực có thể giảm yêu cầu lọc nhờ bước nhảy điện áp nhỏ hơn. ':s==='2.7'?'Ba pha cần sáu khóa và sáu kênh điều khiển. ':s==='2.2'?'Sóng vuông giảm số lần chuyển mạch nhưng nhiều hài thấp. ':six?'Sáu bước dùng cùng cầu sáu khóa như SinPWM nhưng ít lần chuyển mạch hơn. ':'Hai mức ±U làm điện áp nhảy 2U mỗi lần chuyển cặp, nên cần xét cả chi phí lọc. ';
 return {s,q:`Với ${sec(s).short}, vì sao chỉ so giá mua các khóa công suất có thể dẫn tới lựa chọn sai?`,a:note+'Tổng chi phí còn gồm mạch kích, lọc và tản nhiệt. Dòng hiệu dụng quyết định phần lớn tổn hao dẫn, còn số lần chuyển mạch quyết định tổng năng lượng mất khi bật tắt trong một giây. Phải so ở cùng công suất hữu ích và yêu cầu chất lượng dòng.',score:930};
}

