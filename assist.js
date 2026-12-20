
'use strict';
const variants=[
 [1,'Một ampe kế ở đầu vào chỉ 0 trong khoảng S ngắt. Hãy phản biện kết luận rằng dòng phần ứng cũng bằng 0.','Khi S ngắt, nguồn rời khỏi vòng dòng điện. Nếu i còn dương, năng lượng trong cuộn cảm duy trì dòng N → D[0] → phần ứng → N. Ampe kế đặt trước S không nằm trong vòng này. Cần đo trực tiếp dòng phần ứng để xác định lúc dòng tắt.'],
 [4,'Đồ thị điện áp đầu cực động cơ có ba mức U, 0 và E. Mức nào cho biết diode đã ngừng dẫn, vì sao?','Sau khi S ngắt, diode còn dẫn thì điện áp bị kẹp gần 0. Khi dòng về 0, diode khóa và không còn sụt áp trên R, L. Mức E kéo dài đến xung sau là dấu hiệu của DCM nếu 0 < E < U.'],
 [9,'Trong lúc hãm, đo thấy dòng máy phát tăng nhưng dòng nạp pin bằng 0. Hai kết quả này có mâu thuẫn không?','Khi S đóng, máy phát và L tạo vòng cục bộ qua S, còn diode trả dòng về pin bị khóa. Dòng trong L có thể tăng dù pin chưa nhận năng lượng. Đến khi S ngắt, diode mới dẫn và dòng đi vào cực dương pin.'],
 [13,'Xe xuống dốc với cùng tốc độ nhưng pin đã đầy. Vì sao phải thay đổi cách hãm?','Tốc độ không đổi không loại trừ công suất từ thế năng. Nếu pin không nhận thêm dòng, năng lượng tái sinh tích vào tụ và làm tăng điện áp thanh cái. Cần hạn chế công suất phát và chuyển phần năng lượng còn lại sang điện trở hãm hoặc phanh cơ.'],
 [15,'Trong bộ đảo dòng, kích S[4] nhưng dòng qua S[4] bằng 0 còn dòng phần ứng vẫn dương. Giải thích.','Dòng dương cần đi từ N lên A trong khoảng chọn nhánh dưới. Transistor S[4] chỉ dẫn theo chiều A về N nên diode D[4] đảm nhiệm chiều ngược lại. Xung kích xác định trạng thái của nhánh, còn dấu dòng quyết định van thực sự dẫn.'],
 [17,'Động cơ với U = 100 V, E = 60 V đang được điều khiển ở D = 0,5. Có thể kết luận đang kéo vì điện áp tải dương không?','Ở xác lập liên tục, U[t] = 50 V nhỏ hơn E. Do RI[t] = 50 − 60 < 0, dòng bị đảo dấu so với quy ước nhận điện. Động cơ có xu hướng phát điện và hãm dù điện áp đầu cực dương.'],
 [21,'Vì sao cùng ngắt hai khóa của bộ đảo áp lại có thể làm điện áp tải âm thay vì bằng 0?','Nếu dòng A đến B vẫn dương thì dòng phải khép qua D[4] và D[3]. Hai diode này nối A về N và B về P. Do đó u[AB] = −U đến khi dòng tắt hoặc trạng thái kích đổi.'],
 [23,'Cùng D = 0,4, giữ S[2] dẫn và kích đồng thời S[1], S[2] có cho điện áp cùng dấu không?','Trong CCM, giữ S[2] dẫn cho U[t] = 0,4U. Kích đồng thời hai khóa lại tạo mức âm trong 60% chu kỳ nên U[t] = −0,2U. Điểm khác là mức đặt lên tải khi S[1] ngắt.'],
 [26,'Khi chuyển từ cặp S[1], S[2] sang S[3], S[4], nguồn DC nhận hay phát công suất nếu i vẫn dương?','Cặp chéo mới áp −U vào tải. Dòng vẫn đi A đến B nên tích ui âm. Dòng đi từ N qua D[4], tải và D[3] về P, nạp năng lượng trở lại thanh cái.'],
 [28,'Hai phương pháp tạo điện áp trung bình bằng 0 có làm dòng tải nhấp nhô như nhau không?','Giữ hai đầu tải cùng thanh cái làm điện áp tức thời bằng 0. Luân phiên +U và −U trong thời gian bằng nhau cũng có trung bình 0, nhưng làm thay đổi điện áp trên L. Với tải RL thụ động, sau quá độ cách thứ hai vẫn tạo gợn dòng và tổn hao đồng.'],
 [31,'Một sinh viên nối tải vào nút X trước cuộn cảm Buck rồi đo thấy xung 0 và U. Có phải tụ lọc bị hỏng không?','Nút X đổi mức khi S hoặc diode dẫn. Tải đúng vị trí nằm ở phía sau L, song song C. Phải quan sát điện áp ở B so với N và dòng L trước khi kết luận về tình trạng của tụ.'],
 [35,'Buck có D = 0,3 và D = 0,7 lần lượt ở hai lần thử. Vì sao biên độ gợn dòng có thể bằng nhau?','Với cùng U, L, f[s] và CCM lý tưởng, Δi[L] tỉ lệ D(1 − D). Hai giá trị đều cho tích 0,21. Gợn dòng giống nhau dù điện áp trung bình tương ứng 0,3U và 0,7U.'],
 [36,'Một nguồn Buck có gợn dòng đỉnh–đỉnh 2 A và dòng tải 1 A. Đây là CCM hay DCM?','Dưới giả thiết dòng tam giác ở biên, đáy dòng bằng 1 − 2/2 = 0 A. Nếu dòng chỉ chạm 0 đúng cuối chu kỳ, đây là biên giữa hai chế độ. Phải thấy một khoảng dòng bằng 0 có độ dài hữu hạn mới kết luận DCM.'],
 [37,'Một Buck lý tưởng có D = 0,3 và diode chỉ dẫn 0,3T. Vì sao không thể dự đoán U[o] bằng 0,3U?','Hai van chỉ dẫn tổng cộng 0,6T nên 0,4T còn lại là khoảng dòng L bằng 0. Cân bằng volt–giây chỉ tính hai khoảng dẫn, cho U[o]/U = 0,3/(0,3 + 0,3) = 0,5. Mạch vẫn giảm áp nhưng hệ số truyền đã thay đổi.'],
 [39,'Thay tụ Buck bằng loại có điện dung gấp đôi mà bước nhảy điện áp lúc tăng tải gần như không đổi. Hãy giải thích.','Ngay khi tải tăng, dòng tụ thay đổi trong khi dòng L chưa đổi kịp. Bước nhảy ban đầu chủ yếu bằng tích biến thiên dòng tụ và ESR. Tăng C giảm độ dốc sụt áp sau đó, còn muốn giảm bước nhảy phải xem xét ESR và điện cảm ký sinh.'],
 [47,'Ở Boost đang chạy CCM, diode không dẫn trong toàn bộ thời gian S đóng. Tại sao tải vẫn có điện?','Trong khoảng này, tụ C phóng điện qua tải, còn dòng nguồn đi qua L và S để tích năng lượng. CCM mô tả dòng L liên tục, không đòi hỏi dòng diode luôn khác 0.'],
 [51,'Boost lý tưởng nâng 12 V lên 24 V. Diode chỉ cần chặn 12 V vì hiệu hai cổng là 12 V. Nhận định này sai ở đâu?','Khi S đóng, anode diode ở gần 0 V do S kéo xuống N, còn cathode vẫn ở 24 V. Do đó diode chịu ngược 24 V trong mô hình lý tưởng. Hiệu 12 V giữa hai cổng không phải điện áp trên diode.'],
 [53,'Cùng gợn dòng L bằng 2 A và D = 0,5, vì sao Buck và Boost có dòng tải tới hạn khác nhau?','Tại biên, cả hai có dòng L trung bình 1 A. Buck đưa dòng L ra tải suốt chu kỳ nên dòng tải tới hạn là 1 A. Boost chỉ chuyển dòng qua diode nửa chu kỳ nên dòng tải tới hạn bằng 0,5 A.'],
 [54,'Khi Boost chuyển sang DCM, có thể coi nút X luôn bằng U[o] trong toàn bộ thời gian ngắt S không?','Chỉ lúc diode dẫn, X mới được kẹp ở U[o]. Sau khi dòng L về 0 và diode khóa, sụt áp lý tưởng trên L bằng 0, kéo X về U. Việc gán X = U[o] suốt khoảng ngắt bỏ sót trạng thái thứ ba.'],
 [58,'Một mạch đảo cực có đầu B âm. Dòng điện quy ước có đi từ B qua điện trở tải về N không?','Vì điện thế N cao hơn B nên dòng qua điện trở đi từ N sang B. Khi diode dẫn, dòng trở về X rồi qua L xuống N. Dấu điện áp phụ thuộc mốc đo, còn dòng qua điện trở luôn theo chiều giảm điện thế.'],
 [62,'Buck–Boost có D = 0,4 nhưng độ lớn điện áp ra cao hơn áp vào. Có thể kết luận mạch sai không?','Ở CCM, D = 0,4 chỉ cho độ lớn tỉ số 2/3. Trong DCM, nếu diode dẫn 0,2T thì độ lớn tỉ số là 0,4/0,2 = 2. Phải kiểm tra khoảng dòng bằng 0 trước khi đánh giá kết quả.'],
 [73,'Tăng thời gian chết gấp đôi có luôn làm dạng dòng bán cầu tốt hơn không?','Thời gian chết đủ dài ngăn hai khóa cùng dẫn. Khi kéo dài thêm, điện áp nhánh phụ thuộc diode lâu hơn, làm tăng sai lệch so với độ rộng xung đặt. Vì chiều diode đổi khi dòng đổi dấu, sai lệch này dễ tạo méo gần điểm 0.'],
 [76,'Bán cầu có d = 0,5 ở một chu kỳ mang. Tại sao điện áp trung bình bằng 0 nhưng vẫn có điện áp trên tải?','Tải nhận +U/2 và −U/2 trong hai khoảng bằng nhau. Diện tích có dấu triệt nhau nên giá trị trung bình bằng 0. Giá trị tức thời vẫn có độ lớn U/2 và dòng cảm có thể tiếp tục biến thiên.'],
 [79,'Đang kích S[1], S[2] mà dòng tải âm. Hãy xác định hai linh kiện thực sự dẫn và chiều trao đổi công suất.','Dòng âm đi từ N qua D[2] đến B, qua tải về A rồi qua D[1] vào P. Điện áp dương nhưng dòng âm nên tải trả công suất về thanh cái trong khoảng này.'],
 [87,'Nếu tăng gấp đôi cả R và L mà giữ nguyên nguồn vuông, dạng dòng chuẩn hóa và THD dòng thay đổi ra sao?','Mọi tổng trở hài đều tăng gấp đôi, nhưng góc pha không đổi do L/R giữ nguyên. Dòng từng hài giảm một nửa nên tỉ lệ với cơ bản và THD dòng giữ nguyên trong mô hình tuyến tính.'],
 [93,'Cầu H lưỡng cực có m[a] = 0. Có thể kết luận điện trở tải nối trực tiếp không còn nóng không?','Hai mức ±U có thời lượng bằng nhau nên thành phần cơ bản đặt bằng 0. Trị hiệu dụng toàn sóng vẫn là U nếu bỏ qua thời gian chết. Tải thuần trở trực tiếp vẫn tiêu thụ U²/R do điện áp chuyển mạch.'],
 [95,'Giữ m[f] = 21 nhưng đổi tần số cơ bản từ 50 Hz lên 60 Hz. Vị trí các hài 19 và 23 thay đổi như thế nào?','Bậc hài vẫn là 21 ± 2 do tỉ số tần số không đổi. Tần số mới lần lượt bằng 19 × 60 = 1.140 Hz và 23 × 60 = 1.380 Hz. Cần phân biệt số thứ tự hài với tần số vật lý.'],
 [101,'Khi cả hai khóa trên được kích và dòng tải âm, vì sao không thể kết luận hai transistor đều dẫn?','Dòng đi P → S[3] → B → tải → A → D[1] → P. Khóa S[1] không mang dòng ngược trong mô hình transistor một chiều. Hiệu điện thế hai đầu tải gần bằng 0 do cả hai cùng được kẹp về P.'],
 [103,'Một bộ PWM đơn cực có f[s] = 10 kHz. Vì sao máy phân tích phổ báo nhóm gợn gần 20 kHz mà không phải 10 kHz?','Hai nhánh so sánh các tín hiệu đối dấu với cùng sóng mang. Điện áp dây là hiệu hai nhánh nên các thành phần chung gần sóng mang bị triệt, còn các xung điện áp vi sai thường xuất hiện hai lần trong mỗi chu kỳ mang. Mỗi khóa vẫn làm việc theo 10 kHz.'],
 [108,'Cho trạng thái 011 và U = 300 V, hãy giải thích vì sao áp pha A âm dù cực A ở 0 V so với N.','Với sao cân bằng, điểm n nằm ở (0 + 300 + 300)/3 = 200 V so với N. Vì vậy u[An] = 0 − 200 = −200 V. Cực âm nguồn và trung tính tải là hai điểm khác nhau.'],
 [112,'Ở trạng thái 110, hai nhánh trên cùng được chọn. Vì sao u[AB] bằng 0 nhưng u[An] khác 0?','A và B cùng ở U nên hiệu điện thế bằng 0. Với sao cân bằng n ở 2U/3, vì thế u[An] = U/3. Mỗi điện áp phụ thuộc điểm tham chiếu của nó.'],
 [120,'Ở trạng thái 100 của tải tam giác, dòng qua cạnh BC có chắc chắn bằng 0 ngay sau chuyển mạch không?','B và C cùng nối N nên điện áp cạnh BC bằng 0. Nếu tải có L, dòng trước đó có thể còn tồn tại và giảm theo hằng số L/R. Chỉ với R thuần, điện áp bằng 0 mới kéo theo dòng bằng 0 tức thời.'],
 [122,'Nếu đổi thứ tự đo từ AB sang BA, điện áp hiệu dụng có đổi không? Áp dụng cho tải tam giác.','Đổi que đo lý tưởng làm u[BA] = −u[AB]. Bình phương tức thời giữ nguyên nên trị hiệu dụng giữ nguyên. Cực tính đảo làm đổi pha 180° của thành phần cơ bản và đổi chiều tham chiếu điện áp trên cạnh tải.'],
 [126,'Hai trạng thái 000 và 111 có cùng điện áp dây. Vì sao diode dẫn lại khác nhau?','Ở 000, cả ba cực bị kẹp về N và diode dưới cấp các dòng pha dương. Ở 111, các cực bị kẹp về P và diode trên nhận các dòng pha âm. Đường khép dòng khác nhau dù điện áp dây đều bằng 0.'],
 [127,'Ở SinPWM ba pha, giảm m[a] còn một nửa trong vùng tuyến tính có làm tốc độ đồng bộ giảm một nửa không?','Điện áp dây cơ bản giảm một nửa, còn tốc độ đồng bộ do f[1] và số đôi cực quyết định. Nếu f[1] giữ nguyên, tốc độ đồng bộ không đổi, nhưng từ thông và khả năng tạo mômen có thể giảm.'],
 [128,'Chọn m[f] = 15 trong SinPWM ba pha. Vì sao hài 15 có thể mất trên điện áp dây nhưng bậc 13 và 17 vẫn cần xét?','Với ba pha đối xứng, hài 15 trùng pha giữa các cực do 15 chia hết cho 3. Hai dải biên 15 ± 2 không chia hết cho 3 nên phép trừ điện áp nhánh không buộc chúng triệt tiêu.']
];


let engine=null, busy=false, previousDrafts=[],seenPrompts=new Set(), latestRequest='',lastSection='';
const countRequested=(t)=>Math.max(1,Math.min(5,Number(norm(t).match(/\b(\d{1,2}) (?:cau|bai|tinh huong)\b/)?.[1]||1)));
function detectSection(text,s){
 const n=norm(text);
 const explicit=n.match(/\bcau (?:so )?(\d{1,3})\b/)?.[1];
 if(explicit&&BANK.items[explicit-1]&&!/\d+ cau /.test(n))return BANK.items[explicit-1].s;
 const matches=[[/buck boost|tang giam ap|dao cuc/,'1.8'],[/dao dong/,'1.3'],[/dao ap/,'1.4'],[/tai sinh|ham xe/,'1.2'],[/bon goc/,'1.5'],[/tam giac|dau tam giac/,'2.6'],[/don cuc|unipolar/,'2.4'],[/luong cuc|bipolar/,'2.3'],[/ban cau|nua cau/,'2.1'],[/sau buoc|six step|6 buoc|dau sao/,'2.5'],[/sinpwm ba pha|pwm ba pha|pwm 3 pha|3 pha pwm|ba pha pwm/,'2.7'],[/song vuong|cau h mot pha/,'2.2'],[/\bbuck\b/,'1.6'],[/\bboost\b/,'1.7']];
 if(n.includes('song mang tam giac'))return s;
 const found=matches.filter(([r])=>r.test(n));if(found[0]?.[1]==='1.8')return '1.8';
 if(found.length>1&&found.some(x=>x[1]===s))return s;
 return found[0]?.[1]||s
}
function toks(t){
 let a=norm(t).replace(/duty cycle|he so dong|do rong xung/g,'ti so dong').replace(/gian doan/g,'dcm').replace(/lien tuc/g,'ccm').replace(/song hai/g,'hai').replace(/duong di cua dong/g,'duong dong').split(' ').filter(s=>s.length>1&&!/^(hay|cau|mot|cho|tao|hoi|ve|toi|va|cua|moi|trong|the|khi|them|cach|mach|neu|cac|lap|voi|muc|cho|giai|thich|van|de|dang|xin|can|tu|luan|bo|theo|lam|phan|sao|nao|co|tai|nhan|dinh|tinh|huong)$/.test(s));
 return new Set([...a,...a.slice(1).map((w,i)=>a[i]+'_'+w)])
}
function rankQuestions(text,s){
 const intent=inferTopic(text),need=norm(text),boost=(id)=>intent.reduce((n,[ids,p])=>n+(ids.includes(id)?p*17:0),0);
 const terms=toks(text),docs=BANK.items.map(q=>({...q,words:toks(q.q+' '+q.a),front:toks(q.q)})),weights={};
 for(const w of terms)weights[w]=Math.log((docs.length+1)/(1+docs.filter(d=>d.words.has(w)).length));
 const score=(words)=>[...terms].reduce((n,w)=>n+(words.has(w)?weights[w]*(w.includes('_')?1.4:1):0),0);
 const explicit=norm(text).match(/\bcau (?:so )?(\d{1,3})\b/)?.[1];
 return docs.filter(q=>q.s===s).map(q=>({...q,score:boost(q.id)+score(q.words)+score(q.front)+(/dcm|gian doan/.test(need)&&q.words.has("dcm")?25:0)+(+explicit===q.id?100:0)})).sort((a,b)=>b.score-a.score)
}
function quickDraft(t,s,n){
 const ranked=rankQuestions(t,s),already=new Set(active().map(q=>q.q));const bucket=dynamicCases(t,s);if(inferTopic(t)[0][2]==="loss")bucket.push(costCase(s));
 for(const ref of ranked){
  const variant=variants.find(z=>z[0]===ref.id);
  if(variant)bucket.push({s,q:variant[1],a:variant[2],score:ref.score+3});
  if(!ref.table){
   const claim=ref.a.split(/\. (?!\d)/)[0].replace(/\.$/,'');
   if(claim.length>25&&claim.length<200&&!/^(Gọi|Chọn|Đặt|Dùng |Xét |So sánh |Lấy |Quy ước|Ở 101)/.test(claim)){
    const rest=ref.a.slice(claim.length+1).trim();
    if(rest.length>=80)bucket.push({s,q:`Xét mạch ${sec(s).short}. Nhận định “${claim}” có đúng trong điều kiện đang xét không? Giải thích bằng hiện tượng vật lý hoặc quan hệ điện áp, dòng điện.`,a:`Nhận định đúng trong mô hình trên. ${ref.a}`,score:ref.score});
   }
  }
 }
 const preferMode=/dcm|gian doan/.test(norm(t))?"dcm":/ccm|lien tuc/.test(norm(t))?"ccm":"";
 const modeMatch=x=>!preferMode||(preferMode==="dcm"?/dcm|gian doan/:/ccm|lien tuc/).test(norm(x.q+" "+x.a));
 return bucket.filter(x=>!already.has(x.q)&&modeMatch(x)).sort((a,b)=>Number(seenPrompts.has(a.q))-Number(seenPrompts.has(b.q))||b.score-a.score).slice(0,n);
}
function modelPrompt(t,s,n){
 const context=rankQuestions(t,s).slice(0,3).map(r=>r.q+' '+r.a+(r.table?' '+BANK.tables[r.table].rows.map(a=>a.join(' ')).join(' / '):'')).join('\n');
 return `Soạn ${n} câu hỏi tự luận mới và đáp án bằng tiếng Việt cho học phần EE2021, mạch ${sec(s).title}. Yêu cầu của sinh viên: ${t}\nBám sát kiến thức dưới đây. Phát biểu đủ giả thiết. Đáp án viết theo văn phong tự luận chuẩn bài thi: chia 4–6 đoạn văn xuôi mạch lạc (ngăn cách bằng dòng trống, không gạch đầu dòng), trình bày rõ công thức lý tưởng (dùng LaTeX \\[...\\] cho công thức tách dòng và \\(...\\) cho ký hiệu trong dòng), phân tích cơ chế vật lý (đường dòng, tích/nhả năng lượng, đúng số hiệu khóa/diode), liên hệ hệ quả thực tế/trường hợp biên và kết luận ngắn gọn. Không trích dẫn, không lặp lại câu mẫu. Chỉ trả về JSON hợp lệ dạng {"items":[{"q":"Câu hỏi","a":"Đáp án"}]}. Mẫu tham khảo:\n${context}`
}
function bubble(text,user=false){
 const el=document.createElement('div');el.className='bubble'+(user?' user':'');el.textContent=text;$('thread').appendChild(el);scrollChat();return el
}
function scrollChat(){$('thread').scrollTop=$('thread').scrollHeight}
function choices(rows,kind){
 if(!rows.length){bubble('Không tìm thấy câu mới phù hợp. Bạn có thể đổi chủ đề hoặc chuyển sang AI trên máy.');return}
 rows.forEach(x=>{
 const j=previousDrafts.push(x)-1;seenPrompts.add(x.q);
 const el=document.createElement('div');el.className='suggestion';
 el.innerHTML=`<div class="number">${esc(kind)} · ${esc(sec(x.s).short)}</div><p><strong>${rich(x.q)}</strong></p><div class="answer">${renderAnswer(x.a)}</div><div class="chatbuttons"><button data-action="preview" data-value="${j}" class="outline">${icon('edit')}Xem và thêm</button></div>`;
 $('thread').append(el)
 });scrollChat()
}
function statusMode(){
 const m=$('mode').value;
 $('modenote').textContent=m==='quick'?'Mô hình phân loại chủ đề chọn câu mẫu và tạo biến thể theo dữ kiện. Muốn soạn tự do, chọn AI trên máy hoặc Qua ChatGPT.':m==='model'?engine?'AI đã sẵn sàng. Kiểm tra lại lập luận và số liệu trước khi thêm.':'Khi bạn chọn tải, trình duyệt sẽ tải mô hình Qwen2.5 1.5B khoảng 1 GB. Cần WebGPU, mạng và đủ bộ nhớ. Câu hỏi được xử lý trên máy.':'Tạo lời nhắc theo mạch đang chọn, sao chép sang ChatGPT và dán kết quả vào đây để duyệt.';
 $('prompts').innerHTML=(m==='model'&&!engine?btn('loadmodel','Tải mô hình AI',''):'')+['Đường đi dòng điện','Hai chế độ CCM, DCM','Ứng dụng thực tế'].map(t=>`<button data-action="suggest" data-value="${t}">${t}</button>`).join('');
 if($('chatsec').value.startsWith('2'))$('prompts').innerHTML=$('prompts').innerHTML.replaceAll('Hai chế độ CCM, DCM','Sóng hài và tổn hao');
}
function openAssistant(){
 $('chatsec').innerHTML=sectionOptions(current);statusMode();chat.showModal();
 if(!$('thread').childElementCount)bubble('Bạn muốn ôn tình huống nào? Hãy ghi tên mạch và yêu cầu, chẳng hạn “Thêm 2 câu về dòng qua diode Boost”. Bạn có thể sửa từng bản nháp trước khi lưu.');
 $('prompt').focus();scrollChat()
}
function promptBridge(t,s,n){
 const el=document.createElement('div');el.className='suggestion';el.dataset.secid=s;
 el.innerHTML=`<strong>Lời nhắc cho ChatGPT</strong><textarea readonly rows="5" class="pad">${esc(modelPrompt(t,s,n))}</textarea><div class="chatbuttons">${btn('copyrequest','Sao chép','outline')}<a class="outline" target="_blank" rel="noopener noreferrer" href="https://chatgpt.com/">Mở ChatGPT</a></div><textarea rows="4" placeholder="Dán kết quả JSON từ ChatGPT..." class="pad"></textarea><div class="chatbuttons">${btn('pasteanswer','Đọc kết quả','outline')}</div>`;
 $('thread').append(el);scrollChat()
}
function lockChat(status){
 busy=status;$('send').querySelector('button').disabled=status;$('mode').disabled=status;$('chatsec').disabled=status;
}
async function loadModel(){
 if(engine)return true;if(busy)return false;
 if(!navigator.gpu){bubble('Trình duyệt chưa hỗ trợ WebGPU. Hãy chọn Gợi ý nhanh hoặc Qua ChatGPT.');return false}
 lockChat(true);const line=bubble('Đang kiểm tra WebGPU…');
 try{
 const a=await navigator.gpu.requestAdapter();if(!a)throw Error('gpu');line.textContent='Đang tải thư viện chạy mô hình…';
 const lib=await import('https://esm.run/@mlc-ai/web-llm@0.2.80');
 const preferred=a.features.has('shader-f16')?'q4f16_1':'q4f32_1';
 const selected=lib.prebuiltAppConfig.model_list.find(m=>m.model_id==='Qwen2.5-1.5B-Instruct-'+preferred+'-MLC')||lib.prebuiltAppConfig.model_list.find(m=>m.model_id==='Qwen2.5-1.5B-Instruct-q4f32_1-MLC');
 if(!selected)throw Error('missing');
 engine=await lib.CreateMLCEngine(selected.model_id,{initProgressCallback:p=>{line.textContent='Đang nạp mô hình AI · '+Math.round(p.progress*100)+'%';scrollChat()}});
 line.textContent='Mô hình đã sẵn sàng. Hãy gửi yêu cầu để tạo bản nháp.';statusMode();return true
 }catch(e){const msg=e.message==='gpu'?'Trình duyệt không cấp được thiết bị WebGPU.':e.message==='missing'?'Không có mô hình phù hợp với thiết bị.':/import|module|fetch/i.test(e.message)?'Không kết nối được tới máy chủ thư viện hoặc mô hình.':'Không nạp được AI. Kiểm tra bộ nhớ đồ họa và kết nối mạng.';line.textContent=msg+' Bạn vẫn có thể dùng Gợi ý nhanh hoặc Qua ChatGPT.';return false}
 finally{lockChat(false)}
}
async function assistAction(act,b){
 switch(act){
 case 'suggest':$('prompt').value='Tạo 1 câu về '+b.dataset.value.toLowerCase();$('prompt').focus();break;
 case 'preview':edit(previousDrafts[Number(b.dataset.value)]);break;
 case 'loadmodel':if(await loadModel()&&$('prompt').value.trim())$('send').requestSubmit();break;
 case 'copyrequest':{const field=b.closest('.suggestion').querySelector('textarea');try{await navigator.clipboard.writeText(field.value);b.textContent='Đã sao chép'}catch{field.select();b.textContent='Đã chọn lời nhắc'}break}
 case 'pasteanswer':{
 const cardEl=b.closest('.suggestion'),rs=parseList(cardEl.querySelectorAll('textarea')[1].value,cardEl.dataset.secid);
 if(rs.length)choices(rs.slice(0,8),'ChatGPT');else bubble('Chưa đọc được dữ liệu. Dán toàn bộ JSON gồm các trường q và a.');break
 }
 }
}
document.addEventListener('DOMContentLoaded',()=>{
 $('mode').onchange=statusMode;$('chatsec').onchange=statusMode;
 $('prompt').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('send').requestSubmit()}};
 $('send').onsubmit=async e=>{
  e.preventDefault();if(busy)return;
  const t=$('prompt').value.trim();if(!t)return;
  let s=detectSection(t,$('chatsec').value);$('chatsec').value=s;statusMode();
  const n=countRequested(t),m=$('mode').value;
  if(m==='model'&&!engine){bubble('Chọn “Tải mô hình AI” bên dưới để bắt đầu. Yêu cầu đang được giữ lại.');return}
  bubble(t,true);$('prompt').value='';
  const request=(lastSection===s&&/^(tiep|them nua|khac|kho hon|cau khac|them cau khac|lam lai|them \d+ cau nua)/.test(norm(t)))?latestRequest+' '+t:t;
  latestRequest=request.slice(-1000);lastSection=s;
  if(m==='quick'){choices(quickDraft(request,s,n),'Gợi ý nhanh');return}
  if(m==='gpt'){promptBridge(request,s,n);return}
  lockChat(true);const line=bubble('AI đang soạn câu hỏi…');
  try{
   const schema=JSON.stringify({type:'object',properties:{items:{type:'array',items:{type:'object',properties:{q:{type:'string'},a:{type:'string'}},required:['q','a']}}},required:['items']});
   const r=await engine.chat.completions.create({messages:[{role:'system',content:'Bạn là giảng viên điện tử công suất. Chỉ trả lời bằng JSON {"items":[{"q":"...","a":"..."}]}.'},{role:'user',content:modelPrompt(request,s,n)}],max_tokens:Math.min(1950,n*430+110),temperature:.44,response_format:{type:'json_object',schema}});
   const rs=parseList(r.choices[0].message.content,s);if(!rs.length)throw Error('content');line.remove();choices(rs.slice(0,n).map(z=>({...z,s})),'Bản nháp AI')
  }catch{line.textContent='AI chưa trả về đủ câu hỏi và đáp án hợp lệ. Thử yêu cầu ngắn hơn hoặc đổi cách tạo.';$('prompt').value=t}
  finally{lockChat(false)}
 };
});

