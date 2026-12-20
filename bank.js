const BANK = {
 "sections": [
  {
   "id": "1.1",
   "title": "Bộ giảm áp cấp cho động cơ một chiều",
   "short": "Giảm áp động cơ",
   "fig": "motor",
   "part": 0,
   "first": 1,
   "last": 8
  },
  {
   "id": "1.2",
   "title": "Bộ tăng áp hãm tái sinh",
   "short": "Tăng áp tái sinh",
   "fig": "regen",
   "part": 0,
   "first": 9,
   "last": 14
  },
  {
   "id": "1.3",
   "title": "Bộ biến đổi kép đảo dòng",
   "short": "Kép đảo dòng",
   "fig": "reversible",
   "part": 0,
   "first": 15,
   "last": 20
  },
  {
   "id": "1.4",
   "title": "Bộ biến đổi kép đảo áp",
   "short": "Kép đảo áp",
   "fig": "voltage",
   "part": 0,
   "first": 21,
   "last": 25
  },
  {
   "id": "1.5",
   "title": "Cầu H một chiều làm việc ở bốn góc phần tư",
   "short": "Cầu H bốn góc",
   "fig": "bridge",
   "part": 0,
   "first": 26,
   "last": 30
  },
  {
   "id": "1.6",
   "title": "Bộ nguồn giảm áp Buck",
   "short": "Buck",
   "fig": "buck",
   "part": 0,
   "first": 31,
   "last": 46
  },
  {
   "id": "1.7",
   "title": "Bộ nguồn tăng áp Boost",
   "short": "Boost",
   "fig": "boost",
   "part": 0,
   "first": 47,
   "last": 57
  },
  {
   "id": "1.8",
   "title": "Bộ nguồn tăng giảm áp đảo cực Buck–Boost",
   "short": "Buck–Boost đảo cực",
   "fig": "inv",
   "part": 0,
   "first": 58,
   "last": 68
  },
  {
   "id": "2.1",
   "title": "Nghịch lưu áp một pha bán cầu",
   "short": "Bán cầu một pha",
   "fig": "half",
   "part": 1,
   "first": 69,
   "last": 78
  },
  {
   "id": "2.2",
   "title": "Cầu H một pha điều khiển sóng vuông",
   "short": "Cầu H sóng vuông",
   "fig": "bridge",
   "part": 1,
   "first": 79,
   "last": 90
  },
  {
   "id": "2.3",
   "title": "Cầu H điều chế SinPWM lưỡng cực",
   "short": "PWM lưỡng cực",
   "fig": "bridge",
   "part": 1,
   "first": 91,
   "last": 99
  },
  {
   "id": "2.4",
   "title": "Cầu H điều chế SinPWM đơn cực",
   "short": "PWM đơn cực",
   "fig": "bridge",
   "part": 1,
   "first": 100,
   "last": 107
  },
  {
   "id": "2.5",
   "title": "Nghịch lưu ba pha sáu bước, tải sao",
   "short": "Sáu bước nối sao",
   "fig": "three",
   "part": 1,
   "first": 108,
   "last": 117
  },
  {
   "id": "2.6",
   "title": "Nghịch lưu ba pha sáu bước, tải tam giác",
   "short": "Sáu bước tam giác",
   "fig": "delta",
   "part": 1,
   "first": 118,
   "last": 123
  },
  {
   "id": "2.7",
   "title": "Nghịch lưu áp ba pha điều chế SinPWM",
   "short": "SinPWM ba pha",
   "fig": "three",
   "part": 1,
   "first": 124,
   "last": 136
  }
 ],
 "items": [
  {
   "id": 1,
   "s": "1.1",
   "q": "Phân tích hoạt động của bộ giảm áp tải R–L–E trong một chu kỳ dòng liên tục. Vì sao dòng vẫn chạy khi ngắt S?",
   "a": "Khi S đóng, dòng đi từ cực dương P qua S, R, L, E rồi về cực âm N. Diode D[0] bị phân cực ngược, u[t] = U và dòng tăng nếu U > E + Ri[t].\nKhi S ngắt, L duy trì chiều dòng nên D[0] dẫn theo vòng N → D[0] → R → L → E → N. Điện áp hai đầu tải gần bằng 0, nhưng u[L] = −E − Ri[t] vẫn làm dòng giảm."
  },
  {
   "id": 2,
   "s": "1.1",
   "q": "Tỉ số đóng D quyết định điện áp trung bình và tốc độ động cơ như thế nào?",
   "a": "D = t[on]/T là phần chu kỳ S nhận lệnh đóng. Ở chế độ dòng liên tục, tải nhận U trong DT và 0 trong thời gian còn lại nên U[t] = DU. Với từ thông không đổi, E = KΦω = DU − RI[t]. Vì vậy, nếu mômen tải gần như giữ nguyên thì tăng D làm tốc độ xác lập tăng."
  },
  {
   "id": 3,
   "s": "1.1",
   "q": "Vì sao có thể coi sức điện động E không đổi trong một chu kỳ đóng cắt, dù dòng phần ứng vẫn nhấp nhô?",
   "a": "Quán tính cơ làm tốc độ thay đổi chậm hơn nhiều so với dòng điện. Khi từ thông được giữ cố định, E tỉ lệ với tốc độ nên gần như không đổi trong một chu kỳ. Trong khi đó, điện áp trên L đổi ngay khi chuyển mạch nên dòng và mômen điện từ vẫn có gợn."
  },
  {
   "id": 4,
   "s": "1.1",
   "q": "Khi dòng phần ứng gián đoạn, điện áp tải trong khoảng thứ ba bằng bao nhiêu? Vì sao công thức U[t] = DU mất chính xác?",
   "a": "Gọi t[2] là thời điểm dòng giảm về 0 sau khi S ngắt. Từ t[2] đến T, cả S và D[0] đều khóa, dòng và đạo hàm dòng đều bằng 0 nên R và L không còn sụt áp. Hai đầu tải vẫn có điện áp E của động cơ. Lấy trung bình ba khoảng cho U[t] = DU + E(1 − t[2]/T)."
  },
  {
   "id": 5,
   "s": "1.1",
   "q": "Vì sao giảm tải cơ dễ làm dòng phần ứng gián đoạn? Điều này ảnh hưởng thế nào đến truyền động tốc độ thấp?",
   "a": "Khi mômen cản giảm, dòng trung bình cần thiết cũng giảm. Nếu độ gợn còn lớn, dòng chạm 0 trước xung kế tiếp và diode ngăn dòng đảo chiều. Mômen điện từ khi ấy xuất hiện theo từng xung, dễ gây rung ở tốc độ thấp. Tăng điện cảm nối tiếp hoặc tăng tần số băm giúp thu hẹp khoảng dòng bằng 0. Gọi t[2] là thời điểm dòng về 0 trong DCM, ta có các trạng thái sau.",
   "table": "motor"
  },
  {
   "id": 6,
   "s": "1.1",
   "q": "Tại sao động cơ có thể nhận dòng gần liên tục trong khi dòng lấy từ nguồn lại có dạng xung? Bộ lọc vào có tác dụng gì?",
   "a": "Khi S dẫn, nguồn cấp toàn bộ dòng phần ứng. Khi S ngắt, dòng khép vòng qua D[0] nên dòng qua cổng vào của bộ băm bằng 0. Tụ lọc gần khóa cung cấp phần dòng xung, còn cuộn cảm đầu vào hạn chế biến thiên dòng trên đường cấp. Nhờ đó điện áp nguồn ít nhấp nhô hơn."
  },
  {
   "id": 7,
   "s": "1.1",
   "q": "Nếu bỏ diode tự do hoặc mắc ngược cực diode thì hậu quả khác nhau thế nào?",
   "a": "Nếu thiếu diode, khi S ngắt, dòng phần ứng chỉ còn đường qua các phần tử ký sinh. Điện áp có thể tăng mạnh và làm hỏng khóa. Nếu đảo cực D[0], diode lại dẫn khi S đóng, tạo đường ngắn mạch qua nguồn và S. Chiều mắc đúng phải cho dòng tự do đi từ N lên đầu dương tải."
  },
  {
   "id": 8,
   "s": "1.1",
   "q": "Khi nào chỉ cần bộ giảm áp một khóa để điều tốc? Nêu giới hạn khi cần dừng nhanh.",
   "a": "Quạt DC chỉ chạy một chiều và được phép giảm tốc tự nhiên có thể dùng bộ giảm áp. S và D[0] cho dòng phần ứng dương, điện áp trung bình không âm nên mạch làm việc ở góc phần tư I. Giảm D làm giảm mômen kéo, nhưng cấu trúc này không tạo được dòng âm để hãm tái sinh khi động cơ vẫn quay thuận."
  },
  {
   "id": 9,
   "s": "1.2",
   "q": "Trong chế độ hãm tái sinh, năng lượng từ đâu đến và dòng đi theo đường nào khi đóng, ngắt S?",
   "a": "Động cơ đang quay hoạt động như máy phát. Khi S đóng, dòng phát đi từ cực dương E qua L, R, S về cực âm E. Diode D[0] khóa, u[t] ≈ 0 và L tích năng lượng nếu E > Ri.\nKhi S ngắt, dòng đi từ E qua L, R, D[0] vào cực dương P của nguồn U rồi qua N về E. Cuộn cảm nhả năng lượng cùng với máy phát, đưa công suất về phía nguồn."
  },
  {
   "id": 10,
   "s": "1.2",
   "q": "Vì sao động cơ có E nhỏ hơn U vẫn đẩy được dòng về nguồn? D có ý nghĩa gì trong quá trình này?",
   "a": "Khi S ngắt, L tạo điện áp có chiều hỗ trợ E để duy trì dòng. Nếu dòng phát có giá trị trung bình I[g] và liên tục, cân bằng điện áp trên L cho E − RI[g] = (1 − D)U. Bỏ qua R, ta được U = E/(1 − D). Mạch tăng mức điện áp ở phía nhận nhờ tích và nhả năng lượng theo chu kỳ."
  },
  {
   "id": 11,
   "s": "1.2",
   "q": "Trên đồ thị có trục ngang U[t] và trục đứng I[t], hãm tái sinh khi quay thuận thuộc góc nào? Vì sao hình mạch có thể vẽ dòng dương?",
   "a": "Quy ước I[t] dương khi đi vào cực dương động cơ thì lúc hãm, U[t] > 0 và I[t] < 0. Điểm làm việc nằm ở góc IV trên hệ trục đã nêu, công suất tại cổng động cơ âm. Nếu mũi tên dòng phát hướng ra khỏi động cơ, số đo I[g] = −I[t] lại dương. Chiều năng lượng vẫn giữ nguyên."
  },
  {
   "id": 12,
   "s": "1.2",
   "q": "Điều gì xảy ra khi dòng phát về 0 trước lần đóng S kế tiếp? So sánh hãm ở CCM và DCM.",
   "a": "Sau khi dòng về 0, D[0] tự khóa, S chưa đóng nên máy phát tạm thời hở mạch và u[t] = E nếu 0 < E < U. Trong DCM, mômen hãm mất đi ở khoảng này, nên quan hệ giữa D và dòng hãm phụ thuộc tải. Trong CCM, dòng phát được duy trì, mômen hãm thường đều hơn."
  },
  {
   "id": 13,
   "s": "1.2",
   "q": "Tại sao không thể duy trì hãm tái sinh đến lúc xe đứng yên chỉ bằng cách tăng D?",
   "a": "Khi tốc độ giảm, E và công suất cơ có thể thu hồi đều giảm. Tăng D kéo dài thời gian tích năng lượng nhưng đồng thời rút ngắn thời gian trả dòng về nguồn. Ở tốc độ bằng 0, sức điện động do quay bằng 0. Vì vậy phải dùng cơ cấu hãm khác nếu cần giữ xe đứng yên."
  },
  {
   "id": 14,
   "s": "1.2",
   "q": "So sánh hãm tái sinh với hãm bằng điện trở khi hạ tải trên cơ cấu nâng.",
   "a": "Khi hạ tải, thế năng có thể biến thành điện năng. Nếu pin hoặc bộ biến đổi phía nguồn nhận được công suất, hãm tái sinh tiết kiệm năng lượng nhưng cần kiểm soát dòng nạp. Khi phía nguồn không nhận được, tụ DC tích điện và điện áp tăng. Bộ băm hãm với điện trở tiêu tán năng lượng thành nhiệt, đổi lại phải chọn đủ công suất nhiệt cho chu kỳ hạ tải."
  },
  {
   "id": 15,
   "s": "1.3",
   "q": "Phân tích phần tử thực sự dẫn ở hai trạng thái kích của bộ đảo dòng khi dòng tải dương và khi dòng tải âm.",
   "a": "Gọi A là điểm giữa S[1] và S[4], dòng dương đi từ A qua tải về N. Khi kích S[1], dòng dương đi P → S[1] → A → tải → N, còn dòng âm đi N → tải → A → D[1] → P. Cả hai trường hợp đều có u[t] = U.\nKhi kích S[4], dòng dương đi N → D[4] → A → tải → N, còn dòng âm đi N → tải → A → S[4] → N. Khi ấy u[t] = 0."
  },
  {
   "id": 16,
   "s": "1.3",
   "q": "Cả bộ giảm áp và bộ đảo dòng đều có U[t] = DU. Vì sao phải dùng thêm một khóa công suất?",
   "a": "Công thức điện áp chỉ cho biết hai mức 0 và U được duy trì bao lâu. Bộ giảm áp một khóa chặn dòng âm, trong khi S[4] và D[1] của bộ đảo dòng tạo đường tích năng lượng và trả năng lượng về nguồn. Nhờ đó cùng một chiều điện áp, động cơ có thể chuyển từ kéo sang hãm mà không cần đảo dây."
  },
  {
   "id": 17,
   "s": "1.3",
   "q": "Giữ tốc độ gần như không đổi, phải thay đổi D thế nào để chuyển từ kéo sang hãm?",
   "a": "Với D là tỉ lệ thời gian chọn nhánh trên, dòng trung bình xác lập thỏa RI[t] = DU − E. Khi DU > E, dòng dương tạo mômen kéo. Giảm D để DU < E làm dòng tiến về giá trị âm và tạo mômen hãm. Vì có L, dòng phải đi qua 0 trước khi đổi dấu."
  },
  {
   "id": 18,
   "s": "1.3",
   "q": "Dòng tải đi qua 0 trong chu kỳ có đồng nghĩa với DCM không?",
   "a": "DCM đòi hỏi có một khoảng thời gian hữu hạn mà dòng bằng 0. Ở bộ đảo dòng kích bổ sung lý tưởng, khi dòng đi qua 0, đường dẫn có thể chuyển ngay từ diode sang transistor hoặc ngược lại. Vì vậy việc cắt trục 0 tại một thời điểm vẫn phù hợp với chế độ dòng liên tục hai chiều."
  },
  {
   "id": 19,
   "s": "1.3",
   "q": "Nếu dòng trung bình bằng 0, có thể kết luận linh kiện không nóng và nguồn không cấp công suất không?",
   "a": "Dòng có thể dao động quanh 0 nên giá trị hiệu dụng vẫn khác 0. Điện trở phần ứng sinh nhiệt theo RI[rms]² và các van vẫn có tổn hao dẫn, đóng cắt. Khi E không đổi, phần công suất cơ trung bình EI[t] bằng 0, nhưng nguồn vẫn phải bù tổn hao ở trạng thái xác lập."
  },
  {
   "id": 20,
   "s": "1.3",
   "q": "Giải thích cách dùng một nhánh hai khóa nối pin điện áp thấp với thanh cái DC điện áp cao.",
   "a": "Đặt cuộn cảm giữa pin và điểm giữa nhánh. Khi sạc pin, điều chế khóa trên để hạ áp từ thanh cái, dòng đi qua cuộn cảm vào pin. Khi pin cấp điện, khóa dưới tạo khoảng tích năng lượng rồi dòng đi qua diode trên về thanh cái. Một mạch đảm nhiệm cả hai chiều nên giảm số tầng chuyển đổi, đổi lại cần kiểm soát dòng sạc và xả.",
   "table": "bid"
  },
  {
   "id": 21,
   "s": "1.4",
   "q": "Với dòng tải từ A sang B, giải thích cách bộ đảo áp tạo +U và −U khi S[1], S[2] được kích đồng thời.",
   "a": "Khi cả hai khóa dẫn, dòng đi P → S[1] → A → tải → B → S[2] → N, nên u[AB] = +U. Khi cả hai khóa ngắt, L duy trì dòng theo đường N → D[4] → A → tải → B → D[3] → P. Lúc này A nối với N, B nối với P nên u[AB] = −U và nguồn nhận năng lượng."
  },
  {
   "id": 22,
   "s": "1.4",
   "q": "Giữ S[2] dẫn và điều chế S[1] thì điện áp thay đổi ra sao? Nếu giữ S[2] tắt thì sao?",
   "a": "Khi S[2] dẫn, S[1] đóng tạo +U, còn khi S[1] ngắt dòng vòng qua D[4], tải và S[2] tạo 0. Do đó U[t] = DU.\nKhi S[2] tắt, S[1] đóng cho dòng vòng qua S[1], tải và D[3] tạo 0. S[1] ngắt thì D[4], D[3] trả dòng về nguồn ở mức −U. Với dòng liên tục, U[t] = −(1 − D)U."
  },
  {
   "id": 23,
   "s": "1.4",
   "q": "Tại sao cùng một D mà cách kích đồng thời hai khóa lại cho điện áp khác cách giữ một khóa dẫn?",
   "a": "Kích đồng thời tạo +U trong DT và −U trong (1 − D)T, do đó U[t] = (2D − 1)U khi dòng liên tục. Giữ S[2] dẫn thay mức −U bằng 0 nên U[t] = DU. Chẳng hạn D = 0,5 cho điện áp trung bình lần lượt bằng 0 và U/2 vì diện tích phần xung âm khác nhau."
  },
  {
   "id": 24,
   "s": "1.4",
   "q": "Dòng có thể giữ dương mãi khi điện áp trung bình âm và tải chỉ gồm R, L hay không? Liên hệ DCM.",
   "a": "Với tải RL thụ động ở xác lập tuần hoàn, U[t] = RI[t] nên không thể duy trì I[t] dương với U[t] âm. Năng lượng ban đầu của L chỉ duy trì dòng trong một thời gian. Khi dòng về 0, hai diode khóa và khoảng −U kết thúc. Muốn trả công suất lâu dài phải có nguồn năng lượng phía tải với cực tính thích hợp."
  },
  {
   "id": 25,
   "s": "1.4",
   "q": "Nêu ứng dụng của bộ đảo áp và so sánh với bộ đảo dòng theo hai trục U[t] ngang, I[t] đứng.",
   "a": "Bộ đảo áp làm việc ở góc I và II, phù hợp với cuộn kích từ cần dòng một chiều nhưng cần điện áp âm để khử từ nhanh. Bộ đảo dòng làm việc ở góc I và IV, phù hợp với động cơ quay thuận cần đảo chiều mômen. Hai mạch đều dùng hai khóa điều khiển, nhưng vị trí khóa và diode quyết định đại lượng được đổi dấu."
  },
  {
   "id": 26,
   "s": "1.5",
   "q": "Vì sao cầu H cho phép đổi dấu độc lập điện áp và dòng điện? Hãy xác định đường dòng ứng với từng cặp chéo.",
   "a": "Chọn S[1], S[2] tạo +U. Dòng dương đi P → S[1] → A → tải → B → S[2] → N, dòng âm đi N → D[2] → B → tải → A → D[1] → P.\nChọn S[3], S[4] tạo −U. Dòng âm đi P → S[3] → B → tải → A → S[4] → N, dòng dương đi N → D[4] → A → tải → B → D[3] → P. Cặp chéo đặt cực tính áp, còn dòng phụ thuộc năng lượng trong tải."
  },
  {
   "id": 27,
   "s": "1.5",
   "q": "Giải thích ý nghĩa vật lý của bốn góc phần tư đối với truyền động có từ thông không đổi.",
   "a": "Lấy U[t] làm trục ngang và I[t] làm trục đứng. Ở góc I và III, hai đại lượng cùng dấu nên tải nhận công suất DC. Ở góc II và IV, chúng trái dấu nên tải trả công suất DC. Với sụt áp phần ứng nhỏ, dấu áp phản ánh chiều quay và dấu dòng phản ánh chiều mômen. Khi đó I và III tương ứng kéo thuận và kéo ngược. Góc II ứng với hãm khi quay ngược, góc IV ứng với hãm khi quay thuận."
  },
  {
   "id": 28,
   "s": "1.5",
   "q": "So sánh điều khiển cầu H bằng hai cặp chéo luân phiên với điều khiển giữ cố định một nhánh.",
   "a": "Luân phiên hai cặp chéo tạo điện áp ±U, nên U[t] = (2D − 1)U. Giữ S[1] đóng rồi điều chế S[2] bổ sung với S[3] tạo +U và 0. Muốn tạo −U và 0, có thể giữ S[4] đóng rồi điều chế S[3] bổ sung với S[2]. Cách thứ hai giảm bước nhảy điện áp từ 2U xuống U và giảm số lần chuyển mạch của nhánh cố định."
  },
  {
   "id": 29,
   "s": "1.5",
   "q": "Tại sao ra lệnh đảo áp đột ngột không làm động cơ đảo chiều quay ngay?",
   "a": "Điện cảm giữ dòng theo chiều cũ ngay sau khi đổi điện áp. Trong khoảng này dòng đi qua diode và có thể trả năng lượng về thanh cái. Sau đó dòng đổi dấu, mômen đổi chiều, còn tốc độ giảm dần do quán tính. Đảo điện áp quá nhanh có thể làm dòng tăng mạnh vì điện áp đặt và sức điện động cùng tác dụng làm đổi dòng."
  },
  {
   "id": 30,
   "s": "1.5",
   "q": "Chọn bộ băm cho quạt, xe chỉ chạy tiến có phanh tái sinh và trục servo phải quay hai chiều. Căn cứ nào quyết định chi phí?",
   "a": "Quạt chỉ cần kéo thuận nên dùng một khóa và diode. Xe phải hãm khi chạy tiến cần nhánh đảo dòng hai khóa. Trục servo cần cả hai chiều quay và hai chiều mômen nên dùng cầu H bốn khóa. Khi cùng mức công suất và công nghệ, thêm khóa thường làm tăng chi phí mạch kích, bảo vệ và tản nhiệt. Đổi lại, cầu H đáp ứng đủ bốn chế độ."
  },
  {
   "id": 31,
   "s": "1.6",
   "q": "Phân tích hai khoảng dẫn của Buck có lọc LC ở CCM. Tại sao điện áp tải không nhảy giữa 0 và U như điện áp nút chuyển mạch?",
   "a": "Khi S đóng, dòng đi P → S → L → ngõ ra → N. Diode D[0] khóa, u[L] = U − U[o] nên dòng tăng. Khi S ngắt, dòng đi N → D[0] → L → ngõ ra → N, u[L] = −U[o] nên dòng giảm.\nNút trước L đổi mức giữa U và 0. Sau L, tụ C nhận hoặc cấp phần dòng chênh lệch với tải, vì vậy điện áp tải chỉ còn gợn nhỏ quanh U[o]."
  },
  {
   "id": 32,
   "s": "1.6",
   "q": "Chứng minh quan hệ U[o] = DU bằng ý nghĩa vật lý của cân bằng volt–giây.",
   "a": "Ở xác lập tuần hoàn, i[L] cuối chu kỳ bằng i[L] đầu chu kỳ. Vì u[L] = L di[L]/dt, tổng diện tích có dấu dưới đường u[L] phải bằng 0. Với Buck lý tưởng ở CCM, (U − U[o])DT = U[o](1 − D)T, suy ra U[o] = DU. Nếu hai diện tích chưa cân bằng, dòng sẽ trôi qua từng chu kỳ."
  },
  {
   "id": 33,
   "s": "1.6",
   "q": "Vì sao dòng trung bình qua L bằng dòng tải nhưng dòng trung bình qua S lại nhỏ hơn?",
   "a": "Tại ngõ ra, i[C] = i[L] − i[o]. Tụ trở về cùng điện áp sau mỗi chu kỳ nên tổng điện tích nạp và xả bằng nhau, suy ra I[L] = I[o]. Khóa chỉ mang i[L] trong DT. Với dòng tam giác ở CCM, trung bình dòng qua khóa trên cả chu kỳ bằng DI[o], phần còn lại do diode đảm nhiệm."
  },
  {
   "id": 34,
   "s": "1.6",
   "q": "Tụ Buck có luôn nạp khi S đóng và xả khi S ngắt không? Xác định lúc điện áp tụ đạt cực trị.",
   "a": "Tụ nạp khi i[L] > i[o] và xả khi i[L] < i[o]. Đầu khoảng S đóng, i[L] có thể vẫn nhỏ hơn dòng tải nên tụ còn xả. Bỏ qua điện trở nối tiếp của tụ, điện áp đạt cực tiểu khi i[L] cắt i[o] theo chiều tăng và đạt cực đại khi cắt theo chiều giảm."
  },
  {
   "id": 35,
   "s": "1.6",
   "q": "Giải thích ảnh hưởng của D, L và tần số đóng cắt đến gợn dòng. Vì sao D = 0,5 là trường hợp đáng chú ý?",
   "a": "Trong DT, dòng tăng một lượng Δi[L] = (U − U[o])D/(Lf[s]). Thay U[o] = DU được Δi[L] = UD(1 − D)/(Lf[s]). Với U, L và f[s] cố định, tích D(1 − D) lớn nhất tại D = 0,5. Tăng L hoặc f[s] làm gợn giảm, nhưng tăng L cũng làm dòng thay đổi chậm hơn khi tải tăng đột ngột."
  },
  {
   "id": 36,
   "s": "1.6",
   "q": "Nhận biết CCM, biên dẫn và DCM trên dạng sóng Buck dùng diode. Suy ra dòng tải tới hạn.",
   "a": "Trong CCM, đáy dòng I[L,min] = I[o] − Δi[L]/2 lớn hơn 0. Tại biên, dòng vừa về 0 đúng lúc chu kỳ mới bắt đầu, nên I[o,gh] = Δi[L]/2. Nếu dòng về 0 sớm hơn, diode tự khóa và có một khoảng cả S lẫn diode đều ngắt. Khi đó dòng qua L bằng 0 suốt một đoạn, đặc trưng của DCM."
  },
  {
   "id": 37,
   "s": "1.6",
   "q": "Tại sao Buck chạy DCM có thể cho U[o] lớn hơn DU dù vẫn là mạch giảm áp?",
   "a": "Gọi δT là thời gian diode dẫn. Trong khoảng trống, L không có dòng, u[L] = 0 và C một mình cấp tải. Cân bằng volt–giây cho U[o]/U = D/(D + δ). Vì D + δ < 1 nên U[o] > DU, nhưng δ > 0 vẫn bảo đảm U[o] < U. Tải thay đổi làm δ thay đổi nên D không còn quyết định duy nhất điện áp ra."
  },
  {
   "id": 38,
   "s": "1.6",
   "q": "Tải thuần trở thay đổi thế nào sẽ đưa Buck từ CCM sang DCM? Liên hệ với nguồn nuôi vi xử lý.",
   "a": "Khi R tăng, I[o] = U[o]/R giảm. Ở biên, thay I[o] = Δi[L]/2 cho L[gh] = (1 − D)R/(2f[s]). Với L cố định, tải càng nhẹ càng dễ vào DCM. Nguồn vi xử lý thường ưu tiên CCM khi xử lý nặng để hạn chế dòng đỉnh, còn khi nghỉ có thể dùng DCM kết hợp bỏ xung để giảm số lần đóng cắt."
  },
  {
   "id": 39,
   "s": "1.6",
   "q": "Tại sao tăng điện dung chưa chắc giảm đáng kể độ gợn điện áp? Nêu cách chọn tụ có xét ESR.",
   "a": "Gợn do thay đổi điện tích xấp xỉ Δi[L]/(8f[s]C) khi dòng tam giác ở CCM và dòng tải gần như không đổi. Điện trở nối tiếp tương đương ESR còn tạo một thành phần cỡ ESR × Δi[L]. Nếu thành phần này chi phối, tăng C ít cải thiện gợn. Khi chọn tụ cần xét cả ESR, dòng gợn hiệu dụng và điện áp định mức."
  },
  {
   "id": 40,
   "s": "1.6",
   "q": "Giải thích diễn biến điện áp ra ngay sau khi tải tăng đột ngột. Hồi tiếp khôi phục điện áp bằng cách nào?",
   "a": "Dòng L chưa thể tăng ngay nên C cấp phần thiếu, làm điện áp ra sụt. ESR gây bước sụt ban đầu, còn điện dung quyết định tốc độ sụt tiếp theo. Bộ điều khiển nhận sai lệch, tăng D để dòng L tăng, cấp tải và nạp bù tụ. Thời gian phục hồi phụ thuộc L, C, giới hạn dòng và tốc độ đáp ứng của vòng điều khiển."
  },
  {
   "id": 41,
   "s": "1.6",
   "q": "So sánh điều khiển vòng hở, vòng kín và giải thích vì sao tăng độ lợi quá mức có thể gây dao động.",
   "a": "Vòng hở cố định D nên điện áp ra biến thiên theo nguồn và sụt áp linh kiện. Vòng kín so sánh điện áp đo với giá trị đặt rồi điều chỉnh D để giảm sai lệch. Tuy nhiên, bộ lọc LC và quá trình cập nhật PWM gây trễ pha. Nếu độ lợi còn lớn tại tần số có trễ pha quá nhiều, hiệu chỉnh đến muộn có thể làm dao động tăng lên."
  },
  {
   "id": 42,
   "s": "1.6",
   "q": "Lập mô hình từng khoảng của Buck và giải thích khi nào có thể thay bằng mô hình trung bình.",
   "a": "Chọn i[L] và u[C] làm biến trạng thái. Khi S đóng, L di[L]/dt = U − u[C]. Khi S ngắt và diode dẫn, L di[L]/dt = −u[C]. Cả hai khoảng đều có C du[C]/dt = i[L] − u[C]/R. Lấy trung bình theo D và 1 − D cho mô hình mô tả biến thiên chậm ở CCM. Muốn xét gợn hoặc ứng suất tại cạnh xung phải trở lại từng trạng thái."
  },
  {
   "id": 43,
   "s": "1.6",
   "q": "Vì sao ở cùng D, điện áp ra thực tế thường thấp hơn DU? Khi nào chỉnh lưu đồng bộ có lợi?",
   "a": "Trong CCM, nếu sụt áp dẫn trên khóa và diode là V[S], V[F], điện trở dây quấn là r[L] thì U[o] ≈ D(U − V[S]) − (1 − D)V[F] − I[o]r[L]. Với ngõ ra điện áp thấp, dòng lớn, phần mất trên diode có thể chiếm tỉ lệ đáng kể. Thay diode bằng MOSFET điều khiển đúng lúc giảm tổn hao nếu I[rms]²R[DS(on)] và công suất kích nhỏ hơn tổn hao diode."
  },
  {
   "id": 44,
   "s": "1.6",
   "q": "Giảm từ 12 V xuống 5 V cho tải dòng lớn, tại sao thường chọn Buck thay cho ổn áp tuyến tính?",
   "a": "Ổn áp tuyến tính phải tiêu tán gần (12 − 5)I[o] thành nhiệt. Buck chủ yếu cho khóa làm việc ở trạng thái dẫn có sụt áp nhỏ hoặc trạng thái khóa có dòng rất nhỏ, nên thường cần ít tản nhiệt hơn khi tải lớn. Đổi lại, Buck cần L, C, mạch điều khiển và biện pháp hạn chế nhiễu đóng cắt."
  },
  {
   "id": 45,
   "s": "1.6",
   "q": "So sánh PWM tần số cố định với điều khiển thay đổi tần số khi nguồn có cả chế độ làm việc và chờ.",
   "a": "PWM tần số cố định thay đổi độ rộng xung, giúp dự đoán vị trí phổ nhiễu và chọn bộ lọc. Khi tải rất nhẹ, năng lượng mất cho mỗi lần kích có thể chiếm phần lớn công suất vào. Giảm tần số hoặc bỏ xung giúp tiết kiệm điện chờ, nhưng làm phổ nhiễu thay đổi và gợn điện áp có thể tăng."
  },
  {
   "id": 46,
   "s": "1.6",
   "q": "Muốn kiểm chứng một nguồn Buck hoạt động đúng, cần đối chiếu những dạng sóng và công suất nào?",
   "a": "So sánh xung điều khiển, điện áp nút chuyển mạch, dòng L và điện áp ra để kiểm tra D, độ dốc dòng, chế độ dẫn và độ gợn. Ở xác lập, lấy trung bình tích u(t)i(t) tại mỗi cổng trên cùng khoảng đo. Hiệu suất η = P[ra]/P[vào], còn hiệu số P[vào] − P[ra] là công suất tổn hao. Chỉ so tỉ số điện áp sẽ bỏ qua sự thay đổi dòng."
  },
  {
   "id": 47,
   "s": "1.7",
   "q": "Phân tích các đường dòng của Boost trong CCM. Khoảng nào nguồn và cuộn cảm cùng cấp điện cho tải?",
   "a": "Trong chế độ dòng liên tục CCM, dòng điện qua cuộn cảm luôn dương (\\(i_L(t) > 0\\)) suốt chu kỳ đóng cắt \\(T\\), và bộ nguồn tăng áp Boost làm việc luân phiên qua hai khoảng ứng với trạng thái đóng và ngắt của khóa bán dẫn \\(S\\).\n\nTrong khoảng khóa \\(S\\) đóng (\\(0 < t \\le DT\\)), dòng điện từ nguồn khép vòng cục bộ theo đường \\(P \\rightarrow L \\rightarrow S \\rightarrow N\\). Nút chuyển mạch giữa cuộn cảm \\(L\\) và diode \\(D_0\\) bị kéo xuống gần cực âm \\(N\\), trong khi cathode của \\(D_0\\) nối với đầu ra ở điện thế \\(U_o > 0\\), nên diode \\(D_0\\) bị phân cực ngược và khóa. Khi đó điện áp đặt lên cuộn cảm là \\(u_L = U > 0\\), dòng \\(i_L\\) tăng tuyến tính và cuộn cảm tích trữ năng lượng từ trường; toàn bộ dòng điện tải trong khoảng này do tụ lọc đầu ra \\(C\\) phóng ra cung cấp.\n\nTrong khoảng khóa \\(S\\) ngắt (\\(DT < t \\le T\\)), do tính quán tính từ trường, cuộn cảm \\(L\\) duy trì chiều dòng điện đang chạy và đảo cực tính điện áp, đẩy điện thế nút chuyển mạch vượt trên \\(U_o\\) làm diode \\(D_0\\) phân cực thuận và dẫn. Dòng điện đi từ nguồn qua cuộn cảm và diode sang đầu ra theo đường \\(P \\rightarrow L \\rightarrow D_0 \\rightarrow \\text{tải} \\parallel C \\rightarrow N\\).\n\nLúc này điện áp đặt trên cuộn cảm mang giá trị âm:\n\\[\nu_L = U - U_o < 0\n\\]\nDòng điện \\(i_L\\) giảm dần, năng lượng từ trường tích trữ trong cuộn cảm được giải phóng nối tiếp cùng nguồn \\(U\\) để cấp điện cho tải, đồng thời phần dòng vượt quá nhu cầu tải sẽ nạp bù năng lượng cho tụ \\(C\\).\n\nNhư vậy, chính trong khoảng khóa \\(S\\) ngắt (khi diode \\(D_0\\) dẫn), nguồn \\(U\\) và cuộn cảm \\(L\\) mắc nối tiếp nhau cùng cung cấp năng lượng cho tải và tụ đầu ra; còn trong khoảng \\(S\\) đóng, tải hoàn toàn tách khỏi nguồn và chỉ do tụ \\(C\\) duy trì."
  },
  {
   "id": 48,
   "s": "1.7",
   "q": "Vì sao tăng D làm tăng điện áp Boost trong CCM dù thời gian cấp điện trực tiếp cho tải giảm?",
   "a": "Trong chế độ xác lập dòng liên tục CCM, dòng điện qua cuộn cảm \\(L\\) ở cuối mỗi chu kỳ đóng cắt phải trở về đúng giá trị đầu chu kỳ. Theo điều kiện cân bằng volt–giây trên cuộn cảm lý tưởng, giá trị trung bình của điện áp cuộn cảm trong một chu kỳ \\(T\\) phải bằng 0:\n\\[\nU \\cdot DT + (U - U_o)(1 - D)T = 0 \\implies U_o = \\frac{U}{1 - D}\n\\]\n\nVề bản chất vật lý, trong khoảng \\(DT\\) khi khóa \\(S\\) đóng, cuộn cảm chịu điện áp không đổi \\(u_L = U\\), nên lượng tăng dòng điện tỷ lệ thuận với \\(D\\). Khi tăng \\(D\\), thời gian tích trữ năng lượng trong cuộn cảm dài hơn, đồng thời khoảng thời gian nhả năng lượng \\((1 - D)T\\) khi diode dẫn bị thu hẹp tương ứng.\n\nĐể dòng điện cuộn cảm kịp giảm trở về giá trị ban đầu trong khoảng thời gian \\((1 - D)T\\) ngắn hơn đó, tốc độ giảm dòng \\(\\left|\\frac{di_L}{dt}\\right| = \\frac{U_o - U}{L}\\) bắt buộc phải lớn hơn. Với nguồn \\(U\\) và điện cảm \\(L\\) không đổi, mạch phải tự nâng điện áp đầu ra \\(U_o\\) lên cao hơn để tạo ra điện áp ngược \\(U - U_o\\) đủ lớn kéo dòng \\(i_L\\) xuống.\n\nXét theo cân bằng năng lượng, tuy khoảng thời gian truyền năng lượng sang tải giảm đi, nhưng nhờ điện áp đầu ra \\(U_o\\) tăng cao hơn, tổng năng lượng mà cuộn cảm và nguồn giải phóng trong khoảng \\((1 - D)T\\) vẫn cân bằng đúng với phần năng lượng lớn hơn đã tích trữ trong khoảng \\(DT\\).\n\nVì vậy, điện áp đầu ra của bộ Boost tăng khi tăng \\(D\\) không phải do thời gian nối tải kéo dài, mà chính là hệ quả tất yếu của điều kiện cân bằng từ thông trên cuộn cảm trong trạng thái xác lập CCM."
  },
  {
   "id": 49,
   "s": "1.7",
   "q": "Có thể cho D tiến tới 1 để đạt điện áp tùy ý không? Nếu giữ S đóng liên tục, tải nhận năng lượng từ đâu?",
   "a": "Trong điều kiện lý tưởng và chế độ dòng liên tục CCM, điện áp đầu ra của bộ Boost được xác định bởi:\n\\[\nU_o = \\frac{U}{1 - D}\n\\]\n\nTheo công thức, khi \\(D\\) tiến đến 1, điện áp đầu ra tiến đến vô cùng. Tuy nhiên, điều này không thể xảy ra trong thực tế.\n\nKhi tăng \\(D\\), thời gian khóa bán dẫn dẫn điện tăng lên, làm tăng thời gian tích trữ năng lượng trong cuộn cảm. Đồng thời, thời gian khóa ngắt giảm xuống, khiến khoảng thời gian truyền năng lượng từ nguồn và cuộn cảm sang tải bị thu hẹp.\n\nĐể duy trì công suất đầu ra, dòng điện qua cuộn cảm và khóa bán dẫn có thể tăng rất lớn. Điều này làm tăng tổn hao dẫn, nhiệt độ linh kiện và nguy cơ bão hòa cuộn cảm. Điện trở ký sinh của cuộn cảm, điện trở dẫn của khóa và sụt áp trên diode cũng làm hệ số tăng áp thực tế sai lệch so với lý thuyết.\n\nĐặc biệt, khi \\(D = 1\\), khóa luôn dẫn, diode bị phân cực ngược và không còn khoảng thời gian truyền năng lượng sang đầu ra. Tụ điện phải tự cấp năng lượng cho tải nên điện áp đầu ra sẽ giảm dần.\n\nVì vậy, trong thiết kế thực tế, duty cycle phải được giới hạn để bảo đảm khả năng truyền năng lượng, hiệu suất và an toàn cho linh kiện. Không thể chỉ dựa vào công thức lý tưởng để lựa chọn \\(D\\)."
  },
  {
   "id": 50,
   "s": "1.7",
   "q": "So sánh dòng nguồn và dòng diode của Boost với Buck. Vì sao tăng áp lại làm dòng đầu vào lớn?",
   "a": "Trong mạch Boost, cuộn cảm \\(L\\) mắc nối tiếp ngay tại ngõ vào nên dòng điện lấy từ nguồn chính là dòng cuộn cảm liên tục \\(i_L\\), có độ gợn tương đối nhỏ ở chế độ CCM. Trong khi đó, diode \\(D_0\\) chỉ dẫn trong khoảng khóa ngắt \\((1 - D)T\\), nên dòng qua diode là dòng xung gián đoạn nối trực tiếp sang tụ lọc và tải đầu ra.\n\nNgược lại, ở mạch Buck, khóa bán dẫn \\(S\\) đặt ngay sau nguồn nên dòng lấy từ nguồn bị băm thành xung trong khoảng \\(DT\\), còn cuộn cảm \\(L\\) nằm ở phía đầu ra giúp làm phẳng dòng tải. Diode tự do ở Buck cũng dẫn dòng xung trong khoảng \\((1 - D)T\\), nhưng dòng diode cộng nối tiếp với dòng khóa \\(S\\) để duy trì dòng cuộn cảm liên tục đi vào tải.\n\nXét giá trị trung bình ở chế độ CCM lý tưởng của bộ Boost, tải chỉ nhận dòng cuộn cảm qua diode trong phần chu kỳ \\((1 - D)T\\), đồng thời theo định luật bảo toàn công suất \\(U I_{\\text{vào}} = U_o I_o\\):\n\\[\nI_o = I_D = (1 - D)I_L \\implies I_{\\text{vào}} = I_L = \\frac{I_o}{1 - D} = \\frac{U_o}{U} I_o\n\\]\n\nQuan hệ trên cho thấy với cùng một công suất tiêu thụ ở tải, vì điện áp đầu vào \\(U\\) thấp hơn điện áp đầu ra \\(U_o\\), nên phía điện áp thấp bắt buộc phải mang dòng điện lớn hơn theo đúng tỉ số tăng áp \\(\\frac{U_o}{U}\\). Khi xét thêm hiệu suất thực tế \\(\\eta < 1\\), dòng đầu vào trung bình còn lớn hơn nữa, bằng \\(\\frac{U_o}{\\eta U} I_o\\).\n\nVì vậy, khi thiết kế mạch Boost có tỉ số tăng áp cao, cuộn cảm \\(L\\) và khóa \\(S\\) phải được chọn theo dòng đầu vào và dòng hiệu dụng rất lớn, chứ không thể ước lượng theo dòng tải đầu ra."
  },
  {
   "id": 51,
   "s": "1.7",
   "q": "Xác định điện áp khóa của S và điện áp ngược của diode Boost. Vì sao điện áp ngược diode không bằng U[o] − U?",
   "a": "Trong mô hình lý tưởng của bộ Boost ở chế độ CCM, quá trình đóng ngắt luân phiên của khóa \\(S\\) và diode \\(D_0\\) kẹp điện thế nút chuyển mạch \\(X\\) (điểm nối giữa \\(L\\), khóa \\(S\\) và anode của \\(D_0\\)) giữa hai mức xác định là \\(0\\) và \\(U_o\\) so với cực âm \\(N\\).\n\nKhi khóa \\(S\\) ngắt và diode \\(D_0\\) dẫn, nút \\(X\\) được nối thông sang đầu ra nên có điện thế xấp xỉ \\(U_o\\) so với \\(N\\). Do cực còn lại của khóa \\(S\\) nối trực tiếp với \\(N\\), điện áp chặn cực đại đặt lên khóa \\(S\\) là:\n\\[\nU_{S,\\max} = U_o\n\\]\n\nKhi khóa \\(S\\) đóng, nút \\(X\\) — cũng chính là anode của diode \\(D_0\\) — bị kéo xuống gần \\(0\\text{ V}\\) so với \\(N\\), trong khi cathode của \\(D_0\\) vẫn gắn với tụ đầu ra ở điện thế \\(U_o\\). Vì vậy điện áp phân cực ngược mà diode phải chặn có độ lớn là:\n\\[\nU_{D,\\text{ngược}} = V_K - V_A = U_o - 0 = U_o\n\\]\n\nNhận định sai lầm rằng diode chỉ chịu \\(U_o - U\\) bắt nguồn từ việc coi nhầm anode diode nối trực tiếp vào cực dương nguồn \\(U\\). Thực tế nguồn \\(U\\) nằm phía trước cuộn cảm \\(L\\); khi \\(S\\) đóng, toàn bộ điện áp nguồn \\(U\\) đặt lên cuộn cảm \\(L\\) để tích năng lượng, còn anode diode bị \\(S\\) kéo về \\(N\\) nên hiệu điện thế hai cổng \\(U_o - U\\) không phải điện áp ngược trên diode.\n\nTrong thiết kế thực tế, cả khóa \\(S\\) lẫn diode \\(D_0\\) đều phải chọn mức điện áp chịu đựng lớn hơn \\(U_o\\) với hệ số dự phòng an toàn để chịu được xung quá áp chuyển mạch do điện cảm ký sinh gây ra."
  },
  {
   "id": 52,
   "s": "1.7",
   "q": "Vì sao tụ đầu ra Boost thường phải chịu dòng xung lớn? Giải thích cách ước lượng gợn áp.",
   "a": "Khác với mạch Buck có cuộn cảm nối thẳng với tải giúp làm phẳng dòng đầu ra, ở mạch Boost năng lượng chỉ được đưa sang đầu ra qua diode \\(D_0\\) dưới dạng các xung dòng gián đoạn. Tụ lọc đầu ra \\(C\\) vì vậy phải gánh toàn bộ phần chênh lệch giữa dòng diode dạng xung và dòng tải trung bình \\(I_o\\).\n\nCụ thể, trong khoảng khóa \\(S\\) đóng (\\(DT\\)), diode khóa nên dòng từ cuộn cảm không đi ra tải; tụ \\(C\\) phải phóng toàn bộ dòng tải với \\(i_C = -I_o\\). Ngay khi khóa \\(S\\) ngắt, diode đột ngột dẫn dòng cuộn cảm \\(i_L\\) lớn hơn \\(I_o\\), làm dòng tụ nhảy bậc sang dương với \\(i_C = i_L - I_o\\) để nạp bù lại phần điện tích vừa mất. Biên độ nhảy bậc lớn tại mỗi lần chuyển mạch tạo ra dòng gợn hiệu dụng rất cao qua tụ.\n\nĐể ước lượng độ gợn điện áp đỉnh–đỉnh do điện dung \\(C\\) (trong trường hợp lý tưởng bỏ qua điện trở nối tiếp tương đương \\(\\text{ESR}\\)), ta xét lượng điện tích mà tụ mất đi trong suốt khoảng phóng \\(DT\\):\n\\[\n\\Delta Q = I_o \\cdot DT = \\frac{I_o D}{f_s} \\implies \\Delta U_{o,C} \\approx \\frac{\\Delta Q}{C} = \\frac{I_o D}{C f_s}\n\\]\n\nTrong thực tế, do dòng tụ thay đổi đột ngột một lượng lớn tại thời điểm đóng ngắt, thành phần sụt áp trên điện trở nội \\(\\text{ESR}\\) của tụ (\\(\\Delta U_{\\text{ESR}} = \\Delta i_C \\cdot \\text{ESR}\\)) thường đóng góp rất đáng kể vào gợn áp tổng. Đồng thời, dòng hiệu dụng lớn đi qua \\(\\text{ESR}\\) gây phát nóng mạnh bên trong tụ.\n\nVì thế, khi chọn tụ đầu ra cho mạch Boost không thể chỉ dựa vào điện dung \\(C\\) theo công thức lý thuyết, mà còn phải ưu tiên loại tụ có \\(\\text{ESR}\\) thấp và định mức dòng gợn cho phép đủ lớn để bảo đảm chất lượng điện áp và tuổi thọ linh kiện."
  },
  {
   "id": 53,
   "s": "1.7",
   "q": "Xác định biên CCM/DCM của Boost. Vì sao không đặt trực tiếp I[o] = Δi[L]/2 như ở Buck?",
   "a": "Biên giữa chế độ dòng liên tục CCM và gián đoạn DCM xảy ra khi dòng điện qua cuộn cảm \\(L\\) giảm vừa chạm \\(0\\) đúng cuối chu kỳ đóng cắt \\(T\\). Tại trạng thái tới hạn này, dạng sóng dòng cuộn cảm có dạng tam giác với đáy bằng \\(0\\) và biên độ đỉnh bằng độ gợn dòng đỉnh–đỉnh \\(\\Delta i_L\\).\n\nGiá trị trung bình của dòng cuộn cảm tại biên bằng một nửa biên độ tam giác, trong đó \\(\\Delta i_L\\) xác định từ khoảng khóa \\(S\\) đóng chịu điện áp \\(U\\):\n\\[\nI_{L,\\text{gh}} = \\frac{\\Delta i_L}{2} = \\frac{U D}{2 L f_s}\n\\]\n\nTuy nhiên, ở mạch Boost, cuộn cảm \\(L\\) nằm phía đầu vào nên tải không nhận dòng cuộn cảm suốt cả chu kỳ mà chỉ nhận qua diode trong khoảng \\((1 - D)T\\), tức là \\(I_o = (1 - D)I_L\\). Thay vào biểu thức dòng cuộn cảm tới hạn, ta thu được dòng tải tới hạn của Boost:\n\\[\nI_{o,\\text{gh}} = (1 - D)\\frac{\\Delta i_L}{2} = \\frac{U D (1 - D)}{2 L f_s}\n\\]\n\nKhông thể đặt trực tiếp \\(I_{o,\\text{gh}} = \\frac{\\Delta i_L}{2}\\) như ở mạch Buck vì trong Buck cuộn cảm mắc nối tiếp ngay trước tải nên dòng tải trung bình luôn bằng dòng cuộn cảm trung bình (\\(I_o = I_L\\)). Dùng công thức của Buck cho Boost sẽ đánh đồng dòng nguồn với dòng tải, dẫn tới xác định sai dòng tải tới hạn cao hơn thực tế \\(\\frac{1}{1 - D}\\) lần.\n\nTừ biểu thức biên của Boost, dễ thấy với cùng \\(U, L, f_s\\), dòng tải tới hạn đạt cực đại tại \\(D = 0{,}5\\); kết quả này là cơ sở để chọn điện cảm \\(L\\) tối thiểu nếu muốn mạch duy trì CCM trên toàn dải tải thiết kế."
  },
  {
   "id": 54,
   "s": "1.7",
   "q": "Khi Boost vào DCM, điện áp nút chuyển mạch trong khoảng dòng bằng 0 là bao nhiêu? Tại sao hệ số tăng áp phụ thuộc tải?",
   "a": "Khi tải giảm xuống dưới mức tới hạn, dòng điện qua cuộn cảm \\(i_L\\) giảm về \\(0\\) trước khi chu kỳ đóng cắt \\(T\\) kết thúc, đưa mạch Boost sang chế độ dòng gián đoạn DCM. Mỗi chu kỳ lúc này chia thành ba khoảng: khóa \\(S\\) dẫn trong \\(DT\\), diode \\(D_0\\) dẫn trong \\(\\delta T\\) (với \\(D + \\delta < 1\\)), và khoảng thứ ba có độ dài \\((1 - D - \\delta)T\\) mà cả hai van đều khóa.\n\nTrong khoảng thứ ba khi dòng cuộn cảm giữ bằng \\(0\\) (\\(i_L = 0\\) và \\(\\frac{di_L}{dt} = 0\\)), điện áp trên cuộn cảm lý tưởng bằng \\(u_L = 0\\). Do một đầu cuộn cảm nối với nguồn \\(U\\), đầu còn lại — chính là nút chuyển mạch \\(X\\) — không còn bị diode kẹp ở \\(U_o\\) nữa mà trở về đúng bằng điện áp nguồn \\(U\\) so với cực âm \\(N\\), trong khi tụ \\(C\\) tự cấp điện cho tải.\n\nÁp dụng cân bằng volt–giây cho cuộn cảm trên hai khoảng thực sự có điện áp khác \\(0\\) là \\(DT\\) và \\(\\delta T\\), ta thu được hệ số tăng áp ở chế độ DCM:\n\\[\nU \\cdot DT + (U - U_o)\\delta T = 0 \\implies \\frac{U_o}{U} = 1 + \\frac{D}{\\delta}\n\\]\n\nBiểu thức trên cho thấy hệ số tăng áp trong DCM phụ thuộc trực tiếp vào tỉ phần thời gian diode dẫn \\(\\delta\\) chứ không chỉ phụ thuộc vào \\(D\\). Năng lượng cuộn cảm tích được mỗi chu kỳ phụ thuộc vào \\(U, D, L, f_s\\), còn điện lượng cần cấp ra phụ thuộc vào dòng tải \\(I_o\\). Khi tải nhẹ đi (giảm \\(I_o\\)), điện áp đầu ra \\(U_o\\) dâng cao hơn khiến dòng cuộn cảm giảm nhanh hơn và khoảng \\(\\delta\\) bị thu hẹp lại.\n\nVì vậy, trong DCM hệ số tăng áp phụ thuộc mạnh vào tải và có thể tăng rất cao khi gần không tải; trong thiết kế thực tế cần vòng hồi tiếp điều chỉnh \\(D\\) kịp thời cùng cơ chế bảo vệ quá áp đầu ra khi tải giảm đột ngột."
  },
  {
   "id": 55,
   "s": "1.7",
   "q": "Trong hệ điện mặt trời có thanh cái 400 V, vì sao có thể dùng Boost cho dàn pin làm việc quanh 340 V? Chọn CCM hay DCM?",
   "a": "Trong hệ thống điện mặt trời có thanh cái một chiều ổn định ở \\(400\\text{ V}\\), điện áp làm việc của dàn pin quang điện (khoảng \\(340\\text{ V}\\)) luôn thấp hơn điện áp thanh cái. Bộ biến đổi Boost hoàn toàn phù hợp để ghép nối hai mức điện áp này nhờ khả năng nâng áp liên tục theo quan hệ lý tưởng:\n\\[\nU_o = \\frac{U}{1 - D} \\implies D \\approx 1 - \\frac{340}{400} = 0{,}15\n\\]\n\nNgoài nhiệm vụ nâng áp, tầng Boost còn trực tiếp thực hiện thuật toán bám điểm công suất cực đại (MPPT) cho dàn pin. Khi tầng nghịch lưu giữ ổn định điện áp thanh cái tại \\(400\\text{ V}\\), việc điều chỉnh tỉ số đóng \\(D\\) sẽ điều khiển điện áp đầu cực và dòng điện rút ra từ dàn pin, giúp dàn pin luôn làm việc tại điểm công suất tối ưu dù bức xạ mặt trời và nhiệt độ thay đổi.\n\nVề chế độ dẫn, ở dải công suất trung bình và công suất lớn nên thiết kế mạch làm việc trong chế độ dòng liên tục CCM. Do cuộn cảm nằm ngay phía dàn pin, CCM giữ cho dòng đầu vào liên tục với độ gợn \\(\\Delta i_L\\) nhỏ, giúp điểm làm việc của dàn pin bám sát đỉnh công suất MPPT hơn, đồng thời giảm dòng đỉnh và tổn hao dẫn trên khóa bán dẫn, diode và cuộn cảm.\n\nTuy nhiên, khi bức xạ mặt trời yếu (lúc sáng sớm, chiều muộn hoặc nhiều mây), dòng điện từ dàn pin giảm mạnh xuống dưới mức tới hạn, mạch Boost dùng diode thường sẽ tự động chuyển sang chế độ dòng gián đoạn DCM. Ở công suất nhỏ này, dòng đỉnh thấp nên không gây quá tải linh kiện và còn giảm tổn hao phục hồi ngược của diode.\n\nTóm lại, cần chọn cuộn cảm \\(L\\) để bộ Boost vận hành ở CCM trong phần lớn dải công suất phát chính nhằm tối ưu hiệu suất và độ ổn định MPPT, đồng thời bộ điều khiển phải xử lý mượt quá trình chuyển sang DCM khi bức xạ thấp."
  },
  {
   "id": 56,
   "s": "1.7",
   "q": "Khi tăng D để nâng điện áp, vì sao điện áp Boost có thể sụt trước khi tăng?",
   "a": "Khi bộ Boost đang hoạt động ổn định trong chế độ dòng liên tục CCM và ta đột ngột tăng tỉ số đóng \\(D\\) để nâng điện áp đầu ra \\(U_o\\), điện áp đầu ra không tăng ngay mà có thể bị sụt giảm tạm thời trước khi hồi phục và đạt giá trị xác lập cao hơn.\n\nNguyên nhân vật lý trực tiếp bắt nguồn từ quán tính dòng điện của cuộn cảm \\(L\\). Ngay tại thời điểm tăng \\(D\\), dòng điện trung bình qua cuộn cảm \\(I_L\\) không thể tăng tức thời do tốc độ biến thiên dòng bị giới hạn bởi điện cảm \\(L\\). Trong khi đó, khoảng thời gian khóa \\(S\\) ngắt là \\((1 - D)T\\) lại bị rút ngắn ngay lập tức ở chu kỳ đóng cắt kế tiếp.\n\nVì năng lượng chỉ được truyền từ cuộn cảm sang đầu ra trong khoảng diode dẫn \\((1 - D)T\\), dòng điện trung bình đưa tới nút đầu ra trong vài chu kỳ đầu tiên giảm đột ngột theo quan hệ:\n\\[\nI_D = (1 - D)I_L\n\\]\nKhi lượng điện tích cấp sang đầu ra tạm thời nhỏ hơn nhu cầu của tải, tụ lọc \\(C\\) buộc phải phóng bù phần thiếu hụt, làm điện áp đầu ra \\(U_o\\) sụt xuống trước.\n\nChỉ sau một số chu kỳ, khi khoảng tích năng lượng \\(DT\\) dài hơn đã kịp đẩy dòng cuộn cảm \\(I_L\\) tăng lên đủ lớn, dòng trung bình qua diode \\((1 - D)I_L\\) mới vượt trở lại dòng tải để nạp nâng điện áp tụ \\(C\\) lên mức mới cao hơn. Trong lý thuyết điều khiển tự động, phản ứng ngược chiều ban đầu này tương ứng với một điểm không nằm bên phải mặt phẳng phức (RHP zero) của hàm truyền từ \\(D\\) đến \\(U_o\\).\n\nChính đặc tính đáp ứng ngược pha này giới hạn tốc độ điều khiển của bộ Boost trong CCM; khi thiết kế mạch hồi tiếp cần giới hạn băng thông vòng điện áp đủ thấp dưới tần số điểm không bên phải để bảo đảm hệ thống ổn định."
  },
  {
   "id": 57,
   "s": "1.7",
   "q": "Tắt xung S có cô lập được tải của Boost khi có sự cố ngắn mạch đầu ra không?",
   "a": "Việc tắt hoàn toàn xung điều khiển khóa \\(S\\) (đưa \\(D = 0\\)) không thể cô lập tải của bộ Boost khi xảy ra sự cố ngắn mạch ở đầu ra. Đây là hạn chế cố hữu về an toàn xuất phát từ cấu trúc đường truyền công suất trực tiếp của mạch.\n\nNgay cả khi khóa \\(S\\) mở hoàn toàn, giữa nguồn đầu vào và tải vẫn luôn tồn tại đường dẫn điện trực tiếp qua cuộn cảm và diode theo vòng:\n\\[\nP \\rightarrow L \\rightarrow D_0 \\rightarrow \\text{tải (ngắn mạch)} \\rightarrow N\n\\]\n\nKhi đầu ra bị ngắn mạch (\\(U_o \\approx 0\\)), diode \\(D_0\\) bị phân cực thuận trực tiếp bởi nguồn \\(U\\). Gần như toàn bộ điện áp nguồn đặt lên cuộn cảm \\(L\\) và các điện trở ký sinh rất nhỏ trên mạch, khiến dòng sự cố tăng nhanh theo tốc độ \\(\\frac{di}{dt} \\approx \\frac{U}{L}\\) và chỉ bị giới hạn bởi nội trở nguồn, điện trở dây quấn và điện trở thuận của diode.\n\nDòng ngắn mạch lớn kéo dài sẽ nhanh chóng gây bão hòa lõi từ cuộn cảm, phá hỏng nhiệt diode \\(D_0\\) hoặc gây cháy đường cấp, dù bộ điều khiển đã khóa hoàn toàn tín hiệu PWM của khóa \\(S\\).\n\nVì vậy, trong các bộ nguồn Boost thực tế bắt buộc phải bố trí phần tử cắt bảo vệ độc lập trên đường nguồn (như cầu chì, aptomat một chiều, rơle hoặc khóa bán dẫn cắt nối tiếp đầu vào), hoặc chuyển sang các cấu trúc có cách ly khi yêu cầu cô lập ngắn mạch triệt để."
  },
  {
   "id": 58,
   "s": "1.8",
   "q": "Phân tích hai khoảng của Buck–Boost đảo cực. Vì sao đầu ra mang điện thế âm so với điểm chung N?",
   "a": "Khi S đóng, dòng đi P → S → L → N. Diode khóa và C cấp tải. Khi S ngắt, L giữ dòng từ nút X xuống N, kéo điện thế X xuống thấp để diode dẫn.\nDòng khép vòng X → L → N → tải hoặc tụ → cực ra B → D[0] → X. Dòng qua tải đi từ N đến B nên N là cực dương của tải. Khi lấy N làm mốc, U[o] = V[B] − V[N] < 0."
  },
  {
   "id": 59,
   "s": "1.8",
   "q": "Chứng minh mạch có thể tăng hoặc giảm độ lớn điện áp. Tại D = 0,5, hai cực dương nguồn và tải có trùng nhau không?",
   "a": "Ở CCM, L chịu U khi S đóng và U[o] âm khi diode dẫn. Từ DU + (1 − D)U[o] = 0 suy ra U[o]/U = −D/(1 − D). Độ lớn điện áp ra nhỏ hơn, bằng hoặc lớn hơn U khi D tương ứng nhỏ hơn, bằng hoặc lớn hơn 0,5. Tại D = 0,5, đầu ra là −U so với N, hai cực dương vẫn khác nhau."
  },
  {
   "id": 60,
   "s": "1.8",
   "q": "So sánh quá trình truyền năng lượng và dòng tụ của Buck–Boost với Boost.",
   "a": "Khi khóa đóng, cả hai mạch đều dùng tụ cấp tải nên tụ mất điện tích xấp xỉ I[o]DT, với I[o] là độ lớn dòng tải. Khi khóa ngắt, Boost vẫn có nguồn nối tiếp cuộn cảm cấp ngõ ra. Buck–Boost ngắt nguồn khỏi đường truyền lúc này, chỉ L cấp tải và nạp bù tụ. Vì vậy dòng lấy từ nguồn của Buck–Boost có dạng xung."
  },
  {
   "id": 61,
   "s": "1.8",
   "q": "Vì sao dòng qua L và điện áp đặt lên linh kiện có thể lớn dù tải chỉ cần điện áp thấp?",
   "a": "Ở CCM, nguồn cấp dòng trong DT và diode chuyển dòng ra trong (1 − D)T nên I[vào] = DI[L], còn độ lớn I[o] = (1 − D)I[L]. Khi S ngắt, hai đầu S ở U và −|U[o]|. Khi S đóng, diode bị phân cực ngược giữa hai mức này. Vì vậy cả hai van phải chịu mức chặn xấp xỉ U + |U[o]|, cao hơn từng điện áp riêng."
  },
  {
   "id": 62,
   "s": "1.8",
   "q": "Giải thích điều gì thay đổi khi Buck–Boost chuyển từ CCM sang DCM. Mốc D = 0,5 còn phân chia tăng áp và giảm áp không?",
   "a": "Trong DCM, sau khi L nhả hết năng lượng, hai van cùng khóa và C cấp tải đến xung sau. Gọi δT là thời gian diode dẫn, cân bằng volt–giây cho |U[o]|/U = D/δ. Điều kiện bằng áp trở thành D = δ. Vì δ phụ thuộc tải, mốc D = 0,5 của CCM không còn là mốc chung cho DCM."
  },
  {
   "id": 63,
   "s": "1.8",
   "q": "Với Buck–Boost đảo cực, vì sao thay đổi L hoặc f[s] lại làm thay đổi công suất truyền trong DCM khi giữ D cố định?",
   "a": "Mỗi chu kỳ bắt đầu từ dòng 0, đỉnh dòng đạt I[đ] = UD/(Lf[s]). Toàn bộ năng lượng LI[đ]²/2 tích trong L được chuyển ra trước chu kỳ kế tiếp. Bỏ qua tổn hao, P[o] = U²D²/(2Lf[s]). Do đó tăng L hoặc f[s] làm giảm công suất ở cùng D, miễn là mạch vẫn trong DCM. Với tải R, độ lớn áp ra sẽ giảm theo."
  },
  {
   "id": 64,
   "s": "1.8",
   "q": "Nguồn cảm biến cần −5 V từ pin dao động quanh 5 V. Nên chọn mạch nào và chọn chế độ dẫn ra sao?",
   "a": "Buck–Boost đảo cực tạo được điện áp âm khi điện áp pin ở cả hai phía của 5 V. Tải nhỏ có thể dùng DCM với cuộn cảm nhỏ nếu dòng đỉnh và gợn vẫn cho phép. Khi dòng tải lớn hoặc yêu cầu giảm dòng đỉnh, CCM thường thuận lợi hơn. Nếu tải yêu cầu +5 V chung mass, cấu trúc đảo cực này không phù hợp."
  },
  {
   "id": 65,
   "s": "1.8",
   "q": "So sánh chi phí thực tế của Buck, Boost và Buck–Boost đảo cực khi mỗi mạch đều có một khóa, một diode, một L và một C.",
   "a": "Buck có dòng ra liên tục nên thường dễ lọc phía tải. Boost có dòng vào liên tục nhưng diode và tụ ra chịu dòng xung. Buck–Boost có dòng xung ở cả hai cổng và van chịu tổng hai mức áp, nên có thể tốn thêm chi phí lọc và định mức van. Muốn so giá phải đặt cùng công suất, độ gợn, nhiệt độ và dải điện áp yêu cầu."
  },
  {
   "id": 66,
   "s": "1.8",
   "q": "So sánh tổn hao dẫn và tổn hao chuyển mạch trong ba bộ nguồn. Vì sao DCM không luôn có hiệu suất cao hơn CCM?",
   "a": "Tổn hao dẫn trên MOSFET và dây quấn tăng theo bình phương dòng hiệu dụng, còn diode mất gần V[F]I[D,tb]. Ở cùng công suất, DCM thường có dòng đỉnh và dòng hiệu dụng lớn hơn, nhưng dòng diode đã về 0 trước lần bật kế tiếp nên giảm ảnh hưởng phục hồi ngược. Tổn hao chuyển mạch xấp xỉ f[s](E[bật] + E[tắt]). Hiệu suất phụ thuộc tổng các thành phần này."
  },
  {
   "id": 67,
   "s": "1.8",
   "q": "Khi chọn khóa và cuộn cảm cho bộ nguồn, tại sao chỉ dựa vào điện áp danh định và dòng tải trung bình là chưa đủ?",
   "a": "Điện áp khóa phải xét trạng thái chặn bất lợi nhất và xung quá áp do phần tử ký sinh. Dòng đỉnh quyết định nguy cơ bão hòa lõi và giới hạn tức thời của van, trong khi dòng hiệu dụng quyết định mức phát nóng trên điện trở. Với Boost và Buck–Boost, dòng L có thể lớn hơn dòng tải nhiều lần. Cần kiểm tra cả khi khởi động, tải cực đại và nhiệt độ cao."
  },
  {
   "id": 68,
   "s": "1.8",
   "q": "Tại sao tăng tần số có thể làm bộ nguồn nhỏ hơn nhưng khó xử lý nhiễu hơn? Đề xuất hai biện pháp giảm nhiễu.",
   "a": "Chu kỳ ngắn làm năng lượng cần tích mỗi chu kỳ giảm, cho phép giảm L và C ở cùng độ gợn. Tuy nhiên số lần chuyển mạch mỗi giây tăng. Cạnh dòng nhanh tạo quá áp trên điện cảm ký sinh, cạnh áp nhanh gây dòng qua điện dung ký sinh. Bố trí tụ sát vòng dòng chuyển mạch để giảm diện tích vòng, đồng thời điều chỉnh tốc độ kích khóa để hạn chế dao động và nhiễu."
  },
  {
   "id": 69,
   "s": "2.1",
   "q": "Vì sao nghịch lưu bán cầu chỉ cần hai khóa nhưng lại cần điểm giữa O? Giải thích hai mức điện áp ngõ ra.",
   "a": "Hai tụ mắc nối tiếp chia điện áp một chiều U thành hai phần gần bằng U/2. Tải nối giữa điểm chuyển mạch A và điểm giữa O. Chọn S[1] nối A với P tạo u[AO] = +U/2, chọn S[4] nối A với N tạo u[AO] = −U/2. Thay đổi thời gian tồn tại của hai mức này tạo điện áp xoay chiều có thành phần cơ bản mong muốn."
  },
  {
   "id": 70,
   "s": "2.1",
   "q": "Với dòng dương từ A đến O, xác định đường dòng qua từng khóa và diode ở cả hai mức điện áp.",
   "a": "Ở mức +U/2, dòng dương đi P → S[1] → A → tải → O, dòng âm đi O → tải → A → D[1] → P. Nhánh tụ trên khép mạch giữa O và P.\nỞ mức −U/2, dòng âm đi O → tải → A → S[4] → N, dòng dương đi N → D[4] → A → tải → O. Nhánh tụ dưới khép mạch giữa N và O. Diode dẫn khi dòng thực tế ngược chiều dẫn của transistor đang được kích."
  },
  {
   "id": 71,
   "s": "2.1",
   "q": "Vì sao hai tụ có điện dung bằng nhau vẫn có thể bị lệch điện áp? Dấu hiệu trên dạng sóng là gì?",
   "a": "Dòng tải trở về điểm O nên điện tích từng tụ phụ thuộc vào dòng qua điểm giữa. Nếu xung điều khiển hoặc tải mất đối xứng, lượng điện tích hai tụ nhận được có thể khác nhau. Khi đó hai mức áp dương và âm có độ lớn khác nhau, có thể gây thành phần một chiều. Tăng C giảm dao động nhanh nhưng không tự sửa được sai lệch tích lũy kéo dài."
  },
  {
   "id": 72,
   "s": "2.1",
   "q": "So sánh nghịch lưu nguồn áp và nguồn dòng theo phần tử tích trữ năng lượng và trạng thái cần tránh.",
   "a": "Nghịch lưu nguồn áp dùng tụ lớn mắc song song thanh cái để giữ điện áp gần không đổi, nên ngắn mạch thanh cái gây dòng rất lớn. Nghịch lưu nguồn dòng dùng điện cảm lớn nối tiếp để giữ dòng gần không đổi, nên hở đường dòng có thể gây quá áp. Vì vậy quy tắc chuyển mạch của hai loại phụ thuộc đại lượng mà nguồn duy trì."
  },
  {
   "id": 73,
   "s": "2.1",
   "q": "Tại sao hai khóa cùng nhánh phải kích bổ sung nhưng thực tế vẫn có lúc cả hai cùng tắt?",
   "a": "Nếu S[1] chưa tắt hẳn mà S[4] đã dẫn, dòng chạy thẳng từ P qua hai khóa đến N, không qua tải. Thời gian chết tạo một khoảng ngắn cả hai lệnh kích đều tắt để tránh dẫn chồng. Trong khoảng đó, nếu dòng tải còn khác 0, diode thích hợp tiếp tục dẫn. Thời gian chết quá dài làm sai diện tích xung và méo dòng."
  },
  {
   "id": 74,
   "s": "2.1",
   "q": "Giải thích cách xác định khoảng kích từ giao điểm giữa sóng sin điều khiển và sóng tam giác.",
   "a": "Mỗi giao điểm đánh dấu khả năng đổi trạng thái bộ so sánh. Trong đoạn sin cao hơn tam giác, chọn S[1]. Trong đoạn sin thấp hơn tam giác, chọn S[4]. Muốn biết van nào thực sự dẫn, phải xét thêm dấu dòng tải. Vì vậy từ giao điểm có thể dựng xung kích, còn khoảng diode dẫn phải suy từ dòng."
  },
  {
   "id": 75,
   "s": "2.1",
   "q": "Vì sao điều kiện biên độ sin không vượt biên độ tam giác vẫn cho phép có lúc giá trị tức thời của sin lớn hơn tam giác?",
   "a": "Điều kiện biên độ so sánh hai giá trị đỉnh, nhằm giữ sóng điều khiển trong dải quét của sóng mang. Bộ so sánh xét giá trị tại từng thời điểm. Khi tam giác đi qua vùng âm, một giá trị sin dương nhỏ vẫn lớn hơn tam giác. Chính hai lần đổi quan hệ lớn, nhỏ trong một chu kỳ sóng mang tạo độ rộng xung."
  },
  {
   "id": 76,
   "s": "2.1",
   "q": "Từ tỉ lệ thời gian dẫn của khóa trên, hãy giải thích vì sao thành phần cơ bản của bán cầu biến thiên theo m[a].",
   "a": "Gọi d là phần thời gian chọn khóa trên trong một chu kỳ sóng mang. Trung bình u[AO] bằng (2d − 1)U/2. Khi sóng sin biến thiên chậm và nằm trong dải sóng mang đối xứng, d ≈ (1 + m[a]sinωt)/2. Vì m[a] là tỉ số biên độ đỉnh sin trên đỉnh tam giác, biên độ cơ bản bằng m[a]U/2 và trị hiệu dụng bằng m[a]U/(2√2)."
  },
  {
   "id": 77,
   "s": "2.1",
   "q": "Phân biệt m[a], m[f] và D. Tăng m[f] có làm tăng tần số điện áp cấp cho tải không?",
   "a": "D hoặc d mô tả phần thời gian đóng trong một chu kỳ chuyển mạch. Trong SinPWM, d thay đổi theo sin, m[a] quyết định độ biến thiên của d còn m[f] = f[s]/f[1] cho biết tỉ số tần số sóng mang và tần số cơ bản. Nếu giữ f[1] và tăng f[s], số xung tăng nhưng chu kỳ sin cấp tải vẫn như cũ."
  },
  {
   "id": 78,
   "s": "2.1",
   "q": "Khi nào nên dùng bán cầu thay cho cầu H trong bộ nghịch lưu một pha?",
   "a": "Nếu nguồn đã có điểm giữa ổn định và tải cần biên độ vừa phải, bán cầu giảm số khóa và mạch kích, chẳng hạn một tầng công suất dùng nguồn đối xứng. Với cùng U và m[a], biên độ cơ bản chỉ bằng một nửa so với cầu H. Nếu phải tăng điện áp nguồn hoặc bổ sung mạch cân bằng hai tụ, lợi thế chi phí có thể giảm."
  },
  {
   "id": 79,
   "s": "2.2",
   "q": "Trình bày bốn khoảng dẫn trong một chu kỳ điện áp vuông cấp tải RL. Phân biệt xung kích và dòng thực qua van.",
   "a": "Quy ước dòng dương từ A đến B. Chọn mốc bắt đầu khi dòng vừa chuyển sang dương trong nửa chu kỳ +U. Hai cặp chéo nhận lệnh luân phiên, nhưng L giữ dòng theo chiều cũ ngay sau mỗi lần đảo áp. Vì thế có bốn khoảng dẫn như bảng dưới đây.",
   "table": "bridge4"
  },
  {
   "id": 80,
   "s": "2.2",
   "q": "Vì sao điện áp đổi dấu tại thời điểm chuyển mạch nhưng dòng đổi dấu muộn hơn? Tải thuần trở có còn đủ bốn khoảng trên không?",
   "a": "Với tải RL, L di/dt = u[AB] − Ri. Điện áp hữu hạn chỉ làm thay đổi độ dốc dòng, nên dòng phải mất một khoảng thời gian để giảm về 0 rồi đảo chiều. Nếu tải thuần trở lý tưởng, i = u[AB]/R đổi dấu cùng điện áp, hai khoảng hồi tiếp qua diode biến mất và chỉ còn hai khoảng dẫn qua transistor."
  },
  {
   "id": 81,
   "s": "2.2",
   "q": "Vì sao dòng qua S và D thường được vẽ toàn dương dù dòng tải có cả hai dấu?",
   "a": "Mỗi transistor một chiều và diode có mũi tên dòng tham chiếu riêng theo chiều thuận của nó. Khi dòng tải âm, dòng đi qua cặp van có chiều dẫn phù hợp, nên trị số dòng thuận của từng van vẫn dương. Chẳng hạn khi u[AB] = +U và i < 0, i[D1] = i[D2] = −i > 0. Dấu âm xuất hiện khi quy về cùng chiều tham chiếu của tải."
  },
  {
   "id": 82,
   "s": "2.2",
   "q": "Khi nào dòng nguồn âm? Vì sao diode trả năng lượng về thanh cái mà công suất trung bình của tải RL vẫn dương?",
   "a": "Với cầu lý tưởng, Ui[s] = u[AB]i. Khi điện áp và dòng tải trái dấu, i[s] âm do L trả bớt năng lượng tích trữ. Sau một chu kỳ, năng lượng trong L trở lại giá trị ban đầu nên công suất trung bình của L bằng 0. Điện trở vẫn tiêu thụ RI[rms]², vì vậy tổng năng lượng nguồn cấp trong chu kỳ là dương."
  },
  {
   "id": 83,
   "s": "2.2",
   "q": "Giải thích dạng dòng tải, điện áp trên R và điện áp trên L khi cầu H tạo sóng vuông.",
   "a": "Ở mỗi mức áp cố định, dòng tiến theo hàm mũ về +U/R hoặc −U/R với hằng số thời gian L/R. Điện áp u[R] = Ri liên tục và cùng dạng dòng, còn u[L] = u[AB] − Ri nhảy mức khi đổi cặp khóa. Nếu L/R lớn so với nửa chu kỳ, mỗi đoạn hàm mũ gần thẳng và dòng trông gần tam giác."
  },
  {
   "id": 84,
   "s": "2.2",
   "q": "Vì sao điện áp vuông đối xứng chỉ có hài lẻ? Giải thích cách tìm biên độ hài bậc n.",
   "a": "Hai nửa chu kỳ thỏa u(t + T/2) = −u(t), nên thành phần một chiều và các hài chẵn triệt tiêu khi tính tích phân Fourier. Chọn gốc tại cạnh lên, nhân điện áp với sin(nωt) và lấy tích phân trên một chu kỳ cho biên độ đỉnh 4U/(nπ) với n lẻ. Biên độ giảm theo 1/n nên các hài thấp đáng chú ý nhất."
  },
  {
   "id": 85,
   "s": "2.2",
   "q": "Vì sao biên độ đỉnh của hài cơ bản có thể lớn hơn U dù điện áp tức thời chỉ bằng ±U?",
   "a": "Biên độ cơ bản bằng 4U/π, lớn hơn U, nhưng điện áp thực là tổng thành phần cơ bản và các hài lẻ. Gần đỉnh sin cơ bản, các hài khác bù trừ để tổng vẫn bằng U. Trị hiệu dụng cơ bản chỉ bằng 2√2U/π, nhỏ hơn trị hiệu dụng toàn sóng bằng U. Hai phép so sánh dùng hai đại lượng khác nhau."
  },
  {
   "id": 86,
   "s": "2.2",
   "q": "Giải thích ý nghĩa của THD điện áp. Vì sao thay đổi tần số không làm giảm THD của sóng vuông lý tưởng?",
   "a": "THD[u] bằng căn bậc hai tổng bình phương các điện áp hiệu dụng từ hài bậc 2 trở lên chia cho U[1]. Sóng vuông đối xứng không có thành phần DC nên THD[u] = √((U/U[1])² − 1) ≈ 48,3%. Khi đổi tần số mà giữ hình dạng sóng, mọi tỉ lệ biên độ hài so với cơ bản giữ nguyên nên THD[u] không đổi."
  },
  {
   "id": 87,
   "s": "2.2",
   "q": "Cùng một điện áp vuông, vì sao tải RL thường có THD dòng thấp hơn tải R? Dòng cơ bản trễ pha bao nhiêu?",
   "a": "Mỗi hài dòng có trị hiệu dụng I[n] = U[n]/√(R² + (nωL)²). Cảm kháng tăng theo n nên các hài cao bị suy giảm mạnh hơn cơ bản. Dòng cơ bản trễ điện áp cơ bản một góc φ[1] = arctan(ωL/R). Với tải chỉ có R, mọi hài cùng chia cho R, vì vậy THD dòng bằng THD điện áp."
  },
  {
   "id": 88,
   "s": "2.2",
   "q": "Khi tính công suất tải RL, chỉ dùng U[1]I[1]cosφ[1] có luôn đủ không? Phân biệt cosφ[1] và hệ số công suất tổng.",
   "a": "Tích U[1]I[1]cosφ[1] chỉ là công suất cơ bản. Các hài dòng cũng gây nhiệt trên R nên tổng công suất tác dụng bằng tổng U[n]I[n]cosφ[n] hoặc RI[rms]². Hệ số công suất tổng bằng P/(U[rms]I[rms]), còn cosφ[1] chỉ mô tả lệch pha cơ bản. Chúng có thể khác nhau khi dạng sóng méo."
  },
  {
   "id": 89,
   "s": "2.2",
   "q": "Vì sao thay đổi tần số sóng vuông chưa đủ để điều chỉnh độc lập biên độ áp cơ bản? Nêu ứng dụng phù hợp.",
   "a": "Với mỗi cặp chéo nhận lệnh đúng nửa chu kỳ, biên độ cơ bản cố định ở 4U/π. Đổi chu kỳ chỉ đổi tần số. Muốn đổi biên độ mà vẫn giữ sóng vuông đối xứng phải điều chỉnh U phía DC. Cách này thích hợp khi tải chấp nhận hài hoặc có mạch cộng hưởng chọn tần số, chẳng hạn tầng nghịch lưu cấp tải gia nhiệt cảm ứng."
  },
  {
   "id": 90,
   "s": "2.2",
   "q": "Tại sao cùng là cầu H nhưng khi làm bộ băm lại tạo DC, còn khi nghịch lưu lại tạo AC?",
   "a": "Cầu H chỉ cung cấp khả năng chọn các mức +U, 0 và −U. Khi làm bộ băm, tỉ lệ thời gian của từng mức được giữ để tạo giá trị trung bình theo một chiều mong muốn. Khi nghịch lưu, thứ tự và độ rộng các xung thay đổi tuần hoàn để thành phần hữu ích đổi dấu theo tần số đặt. Chức năng phụ thuộc quy luật kích và cổng tải."
  },
  {
   "id": 91,
   "s": "2.3",
   "q": "Phân tích cách tạo điện áp lưỡng cực và các đường dẫn khi dòng tải còn dương.",
   "a": "Khi sin điều khiển cao hơn tam giác, kích S[1], S[2] tạo +U. Dòng dương đi P → S[1] → tải → S[2] → N. Khi sin thấp hơn tam giác, kích S[3], S[4] tạo −U. Nếu dòng vẫn dương, dòng đi N → D[4] → tải → D[3] → P. Khi dòng âm, hai mức +U và −U lần lượt ứng với D[2], D[1] và S[3], S[4]."
  },
  {
   "id": 92,
   "s": "2.3",
   "q": "Tại sao biên độ hài cơ bản của PWM lưỡng cực gấp đôi bán cầu dù không tăng điện áp nguồn?",
   "a": "Hai điểm A và B được nối với hai thanh cái đối diện nên so với điểm giữa O, u[BO] = −u[AO]. Vì u[AB] = u[AO] − u[BO] = 2u[AO], thành phần cơ bản cũng tăng gấp đôi. Trong vùng tuyến tính, đỉnh cơ bản là m[a]U và trị hiệu dụng là m[a]U/√2. Mỗi khóa vẫn chỉ phải chặn xấp xỉ U trong mô hình lý tưởng."
  },
  {
   "id": 93,
   "s": "2.3",
   "q": "Giảm m[a] có làm giảm trị hiệu dụng toàn sóng PWM lưỡng cực chưa lọc không?",
   "a": "Điện áp lý tưởng luôn bằng +U hoặc −U nên bình phương tức thời luôn bằng U². Vì vậy trị hiệu dụng toàn sóng vẫn bằng U dù m[a] giảm. Thành phần cơ bản giảm vì tỉ lệ thời gian của hai mức thay đổi, phần còn lại nằm trong phổ hài. Do đó phải xác định rõ đề yêu cầu trị hiệu dụng toàn sóng hay riêng hài cơ bản."
  },
  {
   "id": 94,
   "s": "2.3",
   "q": "Quá điều chế xảy ra khi nào? Vì sao muốn tăng điện áp ra bằng cách tăng m[a] lại gặp giới hạn?",
   "a": "Khi m[a] > 1, đỉnh sin vượt biên độ sóng mang nên trong một số chu kỳ không còn giao điểm. Xung bị giữ ở một trạng thái, khiến biên độ cơ bản không còn tỉ lệ tuyến tính với m[a] và hài thấp tăng. Khi dạng sóng tiến gần sóng vuông, đỉnh cơ bản tiến tới 4U/π. Vì vậy không thể kéo dài công thức m[a]U tùy ý."
  },
  {
   "id": 95,
   "s": "2.3",
   "q": "Với m[f] = 21 và f[1] = 50 Hz, giải thích vì sao cần xét các bậc 19, 21, 23. Các tần số tương ứng là bao nhiêu?",
   "a": "Các nhóm hài SinPWM xuất hiện quanh bội tần số sóng mang. Bậc ứng viên có dạng h = jm[f] ± k. Với j lẻ, k chẵn kể cả 0, còn với j chẵn, k lẻ. Khi j = 1, lấy k = 0 và 2 cho h = 21 và 21 ± 2. Vì f[h] = hf[1], các bậc 19, 21, 23 tương ứng 950 Hz, 1.050 Hz và 1.150 Hz."
  },
  {
   "id": 96,
   "s": "2.3",
   "q": "Quy tắc chẵn lẻ của j, k có bảo đảm mọi hài dự đoán đều xuất hiện rõ trên phổ không?",
   "a": "Quy tắc này xác định các vị trí có thể có hài của một nhánh. Biên độ còn phụ thuộc m[a] và hệ số Fourier. Một thành phần có thể rất nhỏ, bằng 0 hoặc bị triệt khi lấy hiệu hai điện áp nhánh. Vì vậy nếu bảng ở m[a] nhỏ chỉ ghi m[f] ± 2, không thể kết luận m[f] ± 4 luôn bị cấm."
  },
  {
   "id": 97,
   "s": "2.3",
   "q": "Vì sao với m[f] nhỏ thường chọn PWM đồng bộ và m[f] lẻ cho bán cầu hoặc cầu lưỡng cực?",
   "a": "Khi f[s] là bội nguyên của f[1], mẫu xung lặp lại sau mỗi chu kỳ cơ bản. Với sóng mang đối xứng và m[f] lẻ, cả sin lẫn tam giác đổi dấu sau nửa chu kỳ, tạo đối xứng nửa sóng và khử hài chẵn. Khi có ít xung mỗi chu kỳ, mất đồng bộ dễ tạo thành phần tần số thấp mà tải cảm khó lọc."
  },
  {
   "id": 98,
   "s": "2.3",
   "q": "Vì sao tăng tần số sóng mang giúp lọc dòng nhưng không thể tăng tùy ý?",
   "a": "Khi f[1] cố định, tăng f[s] đưa các nhóm hài chuyển mạch lên cao. Cảm kháng tại các tần số này lớn hơn nên cùng điện áp hài sẽ tạo dòng hài nhỏ hơn. Tuy nhiên số lần bật, tắt và công suất kích cổng tăng, làm nóng linh kiện. Tần số phù hợp phụ thuộc độ gợn cho phép, kích thước bộ lọc và khả năng tản nhiệt."
  },
  {
   "id": 99,
   "s": "2.3",
   "q": "Khi nào điều chỉnh m[a] thuận lợi hơn thay đổi điện áp thanh cái? Nêu một ứng dụng của PWM lưỡng cực.",
   "a": "Chỉnh m[a] bằng bộ điều khiển giúp thay đổi biên độ cơ bản mà không phải thay phần cứng nguồn DC. Cầu lưỡng cực có thể dùng trong bộ khuếch đại công suất cầu H có lọc đầu ra vì một phép so sánh tạo được lệnh cho cả hai cặp chéo. Khi m[a] đã đạt giới hạn tuyến tính, muốn tăng áp mà vẫn giữ chất lượng sóng phải xét nâng điện áp thanh cái."
  },
  {
   "id": 100,
   "s": "2.4",
   "q": "Dựng u[AB] từ bốn xung kích trong PWM đơn cực. Vì sao có hai trạng thái cho điện áp bằng 0?",
   "a": "So sánh sin với tam giác để chọn S[1] hoặc S[4], đồng thời so sánh tín hiệu sin đảo dấu với cùng tam giác để chọn S[3] hoặc S[2]. Lấy điện áp nút A trừ điện áp nút B. Khi hai đầu tải cùng nối P hoặc cùng nối N, hiệu điện thế bằng 0 dù mạch vẫn có đường cho dòng tải.",
   "table": "uni"
  },
  {
   "id": 101,
   "s": "2.4",
   "q": "Phân tích đường dòng ở cả hai trạng thái 0 khi dòng dương và âm. Vì sao trạng thái 0 không phải là ngắt tải?",
   "a": "Khi cùng chọn hai khóa trên, dòng dương đi P → S[1] → A → tải → B → D[3] → P, dòng âm đi P → S[3] → B → tải → A → D[1] → P.\nKhi cùng chọn hai khóa dưới, dòng dương đi N → D[4] → A → tải → B → S[2] → N, dòng âm đi N → D[2] → B → tải → A → S[4] → N. Tải RL được nối thành vòng kín nên dòng tiếp tục chạy và giảm dần."
  },
  {
   "id": 102,
   "s": "2.4",
   "q": "Trong một chu kỳ tam giác, trình tự mức điện áp thay đổi thế nào khi sin điều khiển dương và khi sin âm?",
   "a": "Xét tam giác đi từ đáy lên đỉnh rồi trở lại đáy. Khi sin dương, mức tham chiếu của A cao hơn B nên B đổi trạng thái trước ở sườn lên. Trình tự u[AB] là 0, +U, 0, +U, 0. Khi sin âm, A đổi trước nên trình tự là 0, −U, 0, −U, 0. Khi hai ngưỡng trùng nhau, hai nhánh chuyển cùng lúc nên xung điện áp dây biến mất."
  },
  {
   "id": 103,
   "s": "2.4",
   "q": "Tại sao nói tần số xung hiệu dụng tăng gấp đôi mà không phải mỗi khóa đóng cắt nhanh gấp đôi?",
   "a": "Trong một chu kỳ sóng mang, hai nhánh đổi trạng thái ở các thời điểm khác nhau, thường tạo hai xung điện áp dây cùng cực tính. Vì vậy nhóm gợn chính của điện áp vi sai dịch đến gần 2f[s]. Từng khóa vẫn nhận lệnh theo sóng mang f[s]. Lợi ích là giảm gợn dòng hoặc giảm yêu cầu bộ lọc ở cùng tần số đóng cắt của van."
  },
  {
   "id": 104,
   "s": "2.4",
   "q": "Vì sao thường chọn m[f] chẵn trong cách phân tích PWM đơn cực? Nếu m[f] lẻ có thể kết luận nhóm quanh f[s] chắc chắn còn lại không?",
   "a": "Khi m[f] chẵn, sóng mang lặp lại sau nửa chu kỳ cơ bản nên hai điện áp nhánh là bản dịch nhau nửa chu kỳ. Các hài chẵn trùng pha và triệt khi lấy hiệu, kể cả nhóm quanh bội lẻ của m[f] có k chẵn.\nKhi m[f] lẻ, không thể dùng nguyên lập luận dịch nửa chu kỳ đó. Với hai tham chiếu đối dấu và cùng sóng mang lý tưởng, các thành phần chung ứng với k chẵn vẫn triệt trong hiệu hai nhánh. Không thể suy ra mọi hài quanh f[s] đều còn chỉ từ tính lẻ của m[f]."
  },
  {
   "id": 105,
   "s": "2.4",
   "q": "Với m[f] = 38, f[1] = 50 Hz, vì sao hai hài 75 và 77 nằm đối xứng quanh 3.800 Hz nhưng không cùng tần số?",
   "a": "Nhóm đầu đáng kể ở điện áp dây nằm quanh 2m[f] = 76. Hai dải biên ứng với 2m[f] − 1 và 2m[f] + 1, cách tâm một lần f[1]. Vì thế f[75] = 75 × 50 = 3.750 Hz và f[77] = 77 × 50 = 3.850 Hz. Hai hài có thể cùng biên độ nhưng vẫn là hai tần số phân biệt."
  },
  {
   "id": 106,
   "s": "2.4",
   "q": "So sánh đơn cực và lưỡng cực về hài cơ bản, bước nhảy điện áp, chi phí và tổn hao.",
   "a": "Ở cùng m[a], U trong vùng tuyến tính, cả hai có U[1,rms] = m[a]U/√2 và cùng dùng bốn khóa. Lưỡng cực chuyển trực tiếp giữa ±U, còn đơn cực qua mức 0 nên bước nhảy giảm từ 2U còn U. Đơn cực thường giảm dòng gợn và chi phí lọc, nhưng cần điều khiển riêng hai nhánh. Tổn hao van còn tùy dòng tại từng cạnh xung và số lần chuyển mạch."
  },
  {
   "id": 107,
   "s": "2.4",
   "q": "Tại sao nghịch lưu điện mặt trời một pha thường quan tâm cả điện áp vi sai lẫn điện áp chế độ chung?",
   "a": "Dòng cấp lưới chủ yếu do u[AB] sau lọc quyết định. Tuy nhiên điện áp chế độ chung so với N bằng (u[AN] + u[BN])/2. Khi dùng hai trạng thái 0 của đơn cực, giá trị này có thể chuyển giữa 0 và U, tạo dòng qua điện dung ký sinh của dàn pin. Với lưỡng cực lý tưởng, tổng hai điện áp cực bằng U nên điện áp chung ổn định hơn."
  },
  {
   "id": 108,
   "s": "2.5",
   "q": "Giải thích tên gọi nghịch lưu sáu bước dẫn 180°. Hãy lập bảng trạng thái cho tải sao cân bằng, trung tính n cô lập.",
   "a": "Ba nhánh A, B, C có cặp khóa trên và dưới lần lượt là S[1]/S[4], S[3]/S[6], S[5]/S[2]. Mỗi khóa nhận lệnh trong 180° điện, các lệnh khóa trên lệch nhau 120°. Cứ 60° một nhánh đổi trạng thái nên có sáu bước. Trong bảng, bit 1 chọn khóa trên, bit 0 chọn khóa dưới. Các điện áp pha được chia cho U.",
   "table": "six"
  },
  {
   "id": 109,
   "s": "2.5",
   "q": "Từ trạng thái 101, suy ra đường dòng và điện áp pha khi ba điện trở bằng nhau.",
   "a": "A và C nối P, B nối N. Dòng từ P chia qua S[1] và S[5], đi qua hai điện trở pha A, C, gặp nhau tại n rồi qua điện trở pha B và S[6] về N. Hai điện trở song song tương đương R/2 nối tiếp R nên điện áp trên mỗi pha A, C bằng U/3. Pha B có chiều áp ngược lại nên u[Bn] = −2U/3."
  },
  {
   "id": 110,
   "s": "2.5",
   "q": "Hãy chỉ đường dòng trong năm khoảng còn lại nếu tải sao cân bằng thuần trở. Dựa vào đâu để tránh học thuộc từng đường?",
   "a": "Dòng đi từ các pha có bit 1 qua n về các pha có bit 0. Với 100, dòng từ A chia về B và C. Với 110, dòng từ A và B về C. Với 010, dòng từ B chia về A và C. Với 011, dòng từ B và C về A. Với 001, dòng từ C chia về A và B. Ghép từng pha với khóa trên hoặc dưới của nhánh tương ứng sẽ được đường kín P đến N."
  },
  {
   "id": 111,
   "s": "2.5",
   "q": "Nếu thay R bằng RL, có thể kết luận ba transistor được kích đều mang dòng trong suốt mỗi bước không?",
   "a": "Dòng pha trễ điện áp nên có thể chưa đổi chiều khi lệnh kích đổi. Quy ước dòng dương từ cầu ra tải. Nhánh chọn mức cao có transistor trên dẫn khi dòng dương và diode trên dẫn khi dòng âm. Nhánh chọn mức thấp có transistor dưới dẫn khi dòng âm và diode dưới dẫn khi dòng dương. Vì vậy phải xét dấu dòng từng pha trong mỗi bước."
  },
  {
   "id": 112,
   "s": "2.5",
   "q": "Tại sao một khóa được kích 180° nhưng điện áp dây có khoảng bằng 0? Dựng u[AB] theo sáu bước.",
   "a": "Điện áp cực u[AN] và u[BN] đều nhận 0 hoặc U. Điện áp dây bằng u[AN] − u[BN] nên khi hai nhánh cùng mức, u[AB] = 0. Với thứ tự 101, 100, 110, 010, 011, 001, ta thu được +U, +U, 0, −U, −U, 0. Mỗi đoạn dài 60°, do đó mức dương và âm đều kéo dài 120°."
  },
  {
   "id": 113,
   "s": "2.5",
   "q": "Tại sao điện áp pha tải sao không bằng điện áp cực nhánh? Giải thích sự dịch chuyển của trung tính.",
   "a": "N là cực âm nguồn, còn n là điểm sao tự do. Với ba tổng trở bằng nhau và tổng dòng pha bằng 0, u[nN] = (u[AN] + u[BN] + u[CN])/3. Vì vậy u[An] = u[AN] − u[nN]. Khi một nhánh trên được chọn, n ở U/3. Khi hai nhánh trên được chọn, n ở 2U/3. Các mức áp pha vì thế là ±U/3 và ±2U/3."
  },
  {
   "id": 114,
   "s": "2.5",
   "q": "Nếu tải mất cân bằng hoặc trung tính được nối ra ngoài, công thức lấy trung bình ba điện áp cực còn dùng được không?",
   "a": "Công thức trung bình cộng dựa vào ba tổng trở bằng nhau và không có dòng dây trung tính. Với ba điện trở khác nhau, điện thế n phụ thuộc độ dẫn của từng nhánh, pha có điện trở nhỏ kéo n gần điện thế của nó hơn. Nếu n nối với một điểm có điện thế cố định thì chính điểm đó quyết định u[nN]. Phép trừ hai điện áp cực để tính áp dây vẫn đúng."
  },
  {
   "id": 115,
   "s": "2.5",
   "q": "Phân biệt trị hiệu dụng toàn sóng và trị hiệu dụng cơ bản của áp pha tải sao trong chế độ sáu bước.",
   "a": "Trong sáu bước, áp pha có hai khoảng độ lớn 2U/3 và bốn khoảng độ lớn U/3. Lấy trung bình bình phương theo thời gian rồi khai căn cho U[pha,rms] = √2U/3. Thành phần cơ bản của một cực có đỉnh 2U/π và hệ cân bằng không có thành phần cơ bản trong điện áp dịch trung tính. Vì vậy U[pha,1] = √2U/π, nhỏ hơn trị hiệu dụng toàn sóng."
  },
  {
   "id": 116,
   "s": "2.5",
   "q": "Vì sao hài bậc 3, 9, 15 biến mất trong điện áp dây? Các hài thấp nào còn đáng chú ý?",
   "a": "Hai điện áp cực sáu bước lệch nhau 120° cơ bản nên các thành phần bậc h lệch 120° × h. Nếu h chia hết cho 3, góc lệch là bội của 360°, hai thành phần trùng pha nên triệt khi lấy hiệu. Kết hợp đối xứng loại hài chẵn, các bậc còn lại có dạng 6k ± 1, trước hết là 5, 7, 11 và 13."
  },
  {
   "id": 117,
   "s": "2.5",
   "q": "Khi nào nghịch lưu sáu bước có lợi trong truyền động? Tại sao động cơ có thể rung và nóng hơn khi dùng cách này?",
   "a": "Sáu bước có ít lần chuyển mạch nên giảm tổn hao đóng cắt, đồng thời tận dụng tốt điện áp thanh cái. Cách này có lợi khi cần tăng điện áp cơ bản ở vùng tốc độ cao. Đổi lại, các hài thấp như bậc 5 và 7 gây thêm dòng, tổn hao đồng, tổn hao sắt và dao động mômen. Truyền động cần độ êm cao thường ưu tiên PWM."
  },
  {
   "id": 118,
   "s": "2.6",
   "q": "Vì sao khi đổi tải từ sao sang tam giác, điện áp mỗi phần tử tải thay đổi dù xung kích giữ nguyên?",
   "a": "Ở tải sao, mỗi phần tử nối từ một cực pha tới n nên điện áp phụ thuộc điện thế trung tính. Ở tải tam giác, từng phần tử nối trực tiếp giữa hai cực A–B, B–C hoặc C–A, nên nhận đúng điện áp dây. Cầu lý tưởng vẫn tạo cùng ba điện áp cực. Chính cách nối dây xác định hiệu điện thế đặt lên từng phần tử."
  },
  {
   "id": 119,
   "s": "2.6",
   "q": "Từ sáu trạng thái của cầu, hãy lập giản đồ u[AB], u[BC], u[CA] cho tải tam giác và giải thích cách kiểm tra.",
   "a": "Lấy bit của cực đầu trừ bit của cực cuối rồi nhân với U. Chẳng hạn 101 cho u[AB] = U, u[BC] = −U và u[CA] = 0. Tại mọi thời điểm, ba hiệu điện thế cộng theo một vòng kín phải bằng 0. Đây là cách kiểm tra nhanh cả dấu lẫn thứ tự các pha.",
   "table": "tri"
  },
  {
   "id": 120,
   "s": "2.6",
   "q": "Với tải tam giác thuần trở, các dòng điện đi qua nhánh nào trong từng bước? Điều gì thay đổi nếu mỗi nhánh có L?",
   "a": "Ở 101, A và C cấp dòng về B. Ở 100, A cấp cho B và C. Ở 110, A và B cấp cho C. Ba trạng thái 010, 011, 001 lần lượt đảo chiều các đường vừa nêu. Dòng đi trực tiếp qua hai cạnh tam giác có chênh áp, cạnh còn lại không có dòng nếu thuần trở. Với RL, cạnh có điện áp bằng 0 vẫn có thể mang dòng do năng lượng trong L."
  },
  {
   "id": 121,
   "s": "2.6",
   "q": "Vì sao dòng dây không bằng dòng nhánh tam giác? Có thể nhân tức thời dòng nhánh với √3 để vẽ dòng dây không?",
   "a": "Chọn dòng các cạnh theo A → B, B → C và C → A. Định luật nút cho i[A] = i[AB] − i[CA]. Với thành phần cơ bản cân bằng, hai dòng nhánh lệch 120° nên độ lớn dòng dây bằng √3 lần dòng nhánh và có lệch pha. Với sóng không sin phải trừ hai dạng sóng theo thời gian, không thể chỉ nhân từng mẫu với √3."
  },
  {
   "id": 122,
   "s": "2.6",
   "q": "Suy ra trị hiệu dụng toàn sóng và cơ bản trên một nhánh tam giác. Tại sao hai kết quả khác nhau?",
   "a": "Điện áp dây có độ lớn U trong bốn bước và bằng 0 trong hai bước nên U[dây,rms] = U√(2/3). Với thành phần cơ bản cân bằng, lấy hiệu hai vectơ điện áp cực lệch 120° cho U[dây,1] = √6U/π. Kết quả thứ nhất gồm cả hài, còn kết quả thứ hai chỉ giữ hình sin cơ bản. Cả hai đều là điện áp trên một nhánh tam giác."
  },
  {
   "id": 123,
   "s": "2.6",
   "q": "Cùng điện áp dây và cùng ba điện trở R, công suất khi nối tam giác khác nối sao thế nào? Có thể đổi tùy ý để tăng công suất động cơ không?",
   "a": "Với cùng cầu sáu bước lý tưởng, trị hiệu dụng áp mỗi điện trở nối tam giác gấp √3 lần khi nối sao. Vì công suất mỗi nhánh bằng U[rms]²/R, tổng công suất tăng ba lần. Với động cơ, phải xét điện áp định mức cuộn dây, từ thông và dòng cho phép của cả động cơ lẫn nghịch lưu. Nối sai có thể làm bão hòa lõi và quá dòng."
  },
  {
   "id": 124,
   "s": "2.7",
   "q": "Giải thích cách tạo ba chuỗi xung SinPWM cân bằng. Làm sao xác định được van dẫn trong từng khoảng?",
   "a": "Dùng ba sóng sin cùng biên độ, cùng tần số và lệch nhau 120° so sánh với cùng một sóng tam giác. Ở từng pha, khi sin cao hơn tam giác thì chọn khóa trên, ngược lại chọn khóa dưới. Sắp các giao điểm theo thời gian để có từng bộ ba bit. Bit 1 chọn nhánh trên, bit 0 chọn nhánh dưới. Khi bit bằng 1, dòng pha dương đi qua transistor trên và dòng âm qua diode trên. Khi bit bằng 0, dòng pha dương đi qua diode dưới và dòng âm qua transistor dưới."
  },
  {
   "id": 125,
   "s": "2.7",
   "q": "Vì sao cầu ba pha có tám trạng thái đóng cắt nhưng chỉ sáu trạng thái tạo điện áp dây khác 0?",
   "a": "Mỗi nhánh có hai lựa chọn nên ba nhánh tạo tám tổ hợp. Với 111 hoặc 000, cả ba cực cùng nối P hoặc N nên mọi điện áp dây bằng 0. Dòng cảm vẫn có thể khép qua các transistor và diode cùng phía. Sáu tổ hợp khác nối ít nhất một pha với thanh cái đối diện nên tạo điện áp dây khác 0."
  },
  {
   "id": 126,
   "s": "2.7",
   "q": "Ở trạng thái 000, nếu i[A] > 0, i[B] < 0 và i[C] < 0 thì dòng chạy theo đường nào? So sánh với trạng thái 111.",
   "a": "Với tải sao có trung tính n, ở 000 dòng đi N → D[4] → pha A → n, sau đó chia qua pha B, C rồi qua S[6], S[2] về N. Ở 111, dòng đi P → S[1] → pha A → n, chia qua pha B, C rồi qua D[3], D[5] về P. Hai vòng đều duy trì dòng tải nhưng có đường dẫn và điện thế so với cực âm nguồn khác nhau."
  },
  {
   "id": 127,
   "s": "2.7",
   "q": "Tại sao hệ số điện áp dây cơ bản của SinPWM ba pha là khoảng 0,612m[a]U? Công thức này áp dụng cho sao hay tam giác?",
   "a": "Mỗi nhánh có điện áp cơ bản hiệu dụng m[a]U/(2√2) trong vùng tuyến tính. Hai vectơ lệch 120° nên hiệu có độ lớn gấp √3 lần, suy ra U[dây,1] = √3m[a]U/(2√2) ≈ 0,612m[a]U. Đây là điện áp dây của cầu. Mỗi nhánh tam giác nhận trực tiếp giá trị này, còn mỗi pha sao cân bằng nhận giá trị nhỏ hơn √3 lần."
  },
  {
   "id": 128,
   "s": "2.7",
   "q": "Vì sao thường chọn m[f] lẻ và là bội của 3? Có phải mọi hài lân cận tần số sóng mang đều biến mất không?",
   "a": "Chọn m[f] lẻ giúp duy trì đối xứng nửa chu kỳ. Khi m[f] chia hết cho 3, dịch một phần ba chu kỳ cơ bản tương đương dịch một số nguyên chu kỳ sóng mang. Các điện áp cực lệch nhau đúng 120°, nên hài bội ba trùng pha và triệt trong điện áp dây. Các dải biên như m[f] ± 2 vẫn có thể còn vì bậc của chúng không chia hết cho 3."
  },
  {
   "id": 129,
   "s": "2.7",
   "q": "So sánh khả năng tận dụng nguồn DC của SinPWM tuyến tính và sáu bước. Quá điều chế có ý nghĩa gì trong biến tần?",
   "a": "Tại m[a] = 1, SinPWM tuyến tính cho điện áp dây cơ bản hiệu dụng xấp xỉ 0,612U. Sáu bước cho √6U/π ≈ 0,780U. Quá điều chế cho phép chuyển dần giữa hai giới hạn này khi cần thêm điện áp, nhưng đổi lại là quan hệ điều khiển phi tuyến và hài bậc thấp tăng lên. Điều đó có thể làm dòng méo và mômen dao động."
  },
  {
   "id": 130,
   "s": "2.7",
   "q": "Vì sao đổi tần số sin tham chiếu có thể điều chỉnh tốc độ động cơ AC? Muốn đảo chiều quay phải làm gì?",
   "a": "Tần số cơ bản quyết định tốc độ từ trường quay. Với p đôi cực, tốc độ đồng bộ bằng 60f[1]/p vòng/phút. Động cơ không đồng bộ còn có độ trượt nên tốc độ rôto khác tốc độ này. Đổi thứ tự hai trong ba tín hiệu tham chiếu làm đảo thứ tự pha, từ đó đảo chiều từ trường quay. Tăng riêng f[s] không có tác dụng tương tự."
  },
  {
   "id": 131,
   "s": "2.7",
   "q": "Trong điều khiển động cơ theo U/f, tại sao giảm tần số mà giữ nguyên điện áp có thể gây tăng dòng?",
   "a": "Bỏ qua sụt áp điện trở, từ thông xấp xỉ tỉ lệ với điện áp cơ bản chia cho tần số. Hạ f[1] mà vẫn giữ điện áp có thể làm từ thông tăng đến bão hòa, khiến dòng từ hóa tăng mạnh. Vì vậy dưới tốc độ cơ bản thường giảm điện áp theo tần số. Ở tốc độ rất thấp cần xét thêm sụt áp điện trở dây quấn."
  },
  {
   "id": 132,
   "s": "2.7",
   "q": "So sánh nghịch lưu một pha và ba pha về ứng dụng, phần cứng và công suất tức thời phía DC.",
   "a": "Cầu một pha dùng bốn khóa, phù hợp bộ lưu điện gia đình. Với điện áp và dòng sin một pha, công suất tức thời có thành phần dao động ở 2f[1], tụ DC phải đệm năng lượng này. Cầu ba pha dùng sáu khóa và nhiều kênh kích hơn, phù hợp động cơ công nghiệp. Với ba pha sin cân bằng, các thành phần công suất dao động cơ bản triệt nhau, giúp giảm gợn công suất tần số thấp."
  },
  {
   "id": 133,
   "s": "2.7",
   "q": "Trong hệ PV nối lưới hai tầng, Boost và nghịch lưu đảm nhận nhiệm vụ nào? Vì sao chỉ tạo đúng điện áp 50 Hz vẫn chưa đủ?",
   "a": "Boost điều chỉnh điểm làm việc của dàn pin, còn nghịch lưu điều khiển dòng đưa lên lưới và thường góp phần giữ ổn định thanh cái DC. Do lưới đã ấn định điện áp, dòng phụ thuộc hiệu điện áp giữa nghịch lưu và lưới qua bộ lọc. Vì vậy bộ điều khiển cần bám tần số, góc pha và biên độ lưới để đặt dòng theo công suất tác dụng và phản kháng yêu cầu."
  },
  {
   "id": 134,
   "s": "2.7",
   "q": "So sánh bộ lọc L, LC và LCL ở đầu ra nghịch lưu. Vì sao lọc càng mạnh chưa chắc càng tốt?",
   "a": "L nối tiếp hạn chế gợn dòng, nhưng tăng L làm tăng sụt áp và làm chậm đáp ứng. LC có tụ song song giúp làm phẳng điện áp cấp tải độc lập. LCL suy giảm mạnh dòng hài cao tần phía lưới với tổng điện cảm có thể nhỏ hơn, đổi lại có cộng hưởng. Cần phối hợp tần số cộng hưởng, biện pháp giảm chấn và vòng điều khiển để tránh khuếch đại dao động."
  },
  {
   "id": 135,
   "s": "2.7",
   "q": "Khi so sánh hiệu suất hai nghịch lưu, cần đo những gì? Vì sao cùng công suất cơ bản mà nhiệt độ bộ công suất có thể khác?",
   "a": "Cần đo công suất DC trung bình vào và tổng công suất tác dụng AC ra trên cùng khoảng xác lập. Tỉ số hai công suất là hiệu suất khi nghịch lưu cấp tải. Hài dòng làm tăng dòng hiệu dụng và tổn hao dẫn. Tần số cao làm tăng số lần chuyển mạch, còn sụt áp diode, tổn hao bộ lọc và điều kiện tản nhiệt cũng ảnh hưởng nhiệt độ."
  },
  {
   "id": 136,
   "s": "2.7",
   "q": "Dạng sóng đo được bị méo quanh điểm dòng qua 0 và có đỉnh nhọn ở cạnh xung. Giải thích nguyên nhân và cách kiểm tra.",
   "a": "Thời gian chết và sụt áp của van làm sai lệch điện áp theo chiều dòng, dễ thấy nhất gần lúc dòng đổi dấu. Điện cảm ký sinh và phục hồi ngược diode có thể tạo đỉnh tại cạnh xung. Cần đối chiếu xung kích, dòng pha và điện áp dây. Với hai điểm đo nổi, dùng đầu dò vi sai hoặc cách ly đúng định mức, giữ nối đất bảo vệ máy hiện sóng và không kẹp mass nối đất vào nút chuyển mạch."
  }
 ],
 "tables": {
  "motor": {
   "widths": [
    27,
    28,
    20,
    25
   ],
   "rows": [
    [
     "Thời gian",
     "Phần tử dẫn",
     "u[t]",
     "Dòng tải"
    ],
    [
     "0 đến DT",
     "S",
     "U",
     "Tăng"
    ],
    [
     "DT đến t[2]",
     "D[0]",
     "0",
     "Giảm về 0"
    ],
    [
     "t[2] đến T",
     "Không có",
     "E",
     "Bằng 0"
    ]
   ]
  },
  "bid": {
   "widths": [
    31,
    24,
    23,
    22
   ],
   "rows": [
    [
     "Chiều công suất",
     "Chế độ",
     "L tích năng lượng",
     "L nhả năng lượng"
    ],
    [
     "Thanh cái → pin",
     "Giảm áp",
     "S[1]",
     "D[4]"
    ],
    [
     "Pin → thanh cái",
     "Tăng áp",
     "S[4]",
     "D[1]"
    ]
   ]
  },
  "bridge4": {
   "widths": [
    15,
    19,
    17,
    49
   ],
   "rows": [
    [
     "Khoảng",
     "Kích",
     "Dấu u, i",
     "Đường dòng thực tế"
    ],
    [
     "I",
     "S[1], S[2]",
     "+, +",
     "P → S[1] → A → tải → B → S[2] → N"
    ],
    [
     "II",
     "S[3], S[4]",
     "−, +",
     "N → D[4] → A → tải → B → D[3] → P"
    ],
    [
     "III",
     "S[3], S[4]",
     "−, −",
     "P → S[3] → B → tải → A → S[4] → N"
    ],
    [
     "IV",
     "S[1], S[2]",
     "+, −",
     "N → D[2] → B → tải → A → D[1] → P"
    ]
   ]
  },
  "uni": {
   "widths": [
    11,
    11,
    11,
    11,
    20,
    20,
    16
   ],
   "rows": [
    [
     "S[1]",
     "S[2]",
     "S[3]",
     "S[4]",
     "u[AN]",
     "u[BN]",
     "u[AB]"
    ],
    [
     "1",
     "1",
     "0",
     "0",
     "U",
     "0",
     "+U"
    ],
    [
     "1",
     "0",
     "1",
     "0",
     "U",
     "U",
     "0"
    ],
    [
     "0",
     "1",
     "0",
     "1",
     "0",
     "0",
     "0"
    ],
    [
     "0",
     "0",
     "1",
     "1",
     "0",
     "U",
     "−U"
    ]
   ]
  },
  "six": {
   "widths": [
    18,
    13,
    27,
    14,
    14,
    14
   ],
   "rows": [
    [
     "Góc điện",
     "ABC",
     "Khóa được kích",
     "u[An]/U",
     "u[Bn]/U",
     "u[Cn]/U"
    ],
    [
     "0°–60°",
     "101",
     "S[1], S[5], S[6]",
     "1/3",
     "−2/3",
     "1/3"
    ],
    [
     "60°–120°",
     "100",
     "S[1], S[2], S[6]",
     "2/3",
     "−1/3",
     "−1/3"
    ],
    [
     "120°–180°",
     "110",
     "S[1], S[2], S[3]",
     "1/3",
     "1/3",
     "−2/3"
    ],
    [
     "180°–240°",
     "010",
     "S[2], S[3], S[4]",
     "−1/3",
     "2/3",
     "−1/3"
    ],
    [
     "240°–300°",
     "011",
     "S[3], S[4], S[5]",
     "−2/3",
     "1/3",
     "1/3"
    ],
    [
     "300°–360°",
     "001",
     "S[4], S[5], S[6]",
     "−1/3",
     "−1/3",
     "2/3"
    ]
   ]
  },
  "tri": {
   "widths": [
    20,
    16,
    16,
    16,
    16,
    16
   ],
   "rows": [
    [
     "Góc điện",
     "ABC",
     "u[AB]",
     "u[BC]",
     "u[CA]",
     "Cạnh 0 V"
    ],
    [
     "0°–60°",
     "101",
     "+U",
     "−U",
     "0",
     "CA"
    ],
    [
     "60°–120°",
     "100",
     "+U",
     "0",
     "−U",
     "BC"
    ],
    [
     "120°–180°",
     "110",
     "0",
     "+U",
     "−U",
     "AB"
    ],
    [
     "180°–240°",
     "010",
     "−U",
     "+U",
     "0",
     "CA"
    ],
    [
     "240°–300°",
     "011",
     "−U",
     "0",
     "+U",
     "BC"
    ],
    [
     "300°–360°",
     "001",
     "0",
     "−U",
     "+U",
     "AB"
    ]
   ]
  }
 }
};
