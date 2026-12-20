// Dữ liệu Ôn tập Sinh học 12 - Bài 8: Học thuyết di truyền Mendel (THPT Trần Phú)

const PASSAGES = {};

const PART1_QUESTIONS = [
  {
    id: "p1_1", num: 1, topic: "Học thuyết di truyền Mendel",
    q: "Các gene trội hoàn toàn, mỗi gene quy định 1 tính trạng. Theo lí thuyết, phép lai nào sau đây cho đời con có kiểu gene phân li theo tỉ lệ 1 : 1?",
    options: {
      A: "Aa x aa.",
      B: "aa x aa",
      C: "Aa x aA.",
      D: "AA x AA."
    },
    ans: "A"
  },
  {
    id: "p1_2", num: 2, topic: "Học thuyết di truyền Mendel",
    q: "Các gene trội hoàn toàn, mỗi gene quy định 1 tính trạng. Phép lai nào sau đây cho đời con có tỉ lệ kiểu gene 1:2:1?",
    options: {
      A: "Aa × Aa.",
      B: "Aa × aa.",
      C: "aa × Aa.",
      D: "Aa × AA."
    },
    ans: "A"
  },
  {
    id: "p1_3", num: 3, topic: "Học thuyết di truyền Mendel",
    q: "Nhà khoa học nào sau đây đưa ra giả thuyết các nhân tố di truyền của bố và mẹ tồn tại trong tế bào của cơ thể con một cách riêng rẽ, không hoà trộn vào nhau?",
    options: {
      A: "Jacob.",
      B: "Correns.",
      C: "Mendel.",
      D: "Morgan."
    },
    ans: "C"
  },
  {
    id: "p1_4", num: 4, topic: "Học thuyết di truyền Mendel",
    q: "Đối tượng nghiên cứu di truyền của Mendel là:",
    options: {
      A: "Đậu đũa",
      B: "Ruồi giấm",
      C: "Đậu Hà Lan",
      D: "Người"
    },
    ans: "C"
  },
  {
    id: "p1_5", num: 5, topic: "Học thuyết di truyền Mendel",
    q: "Theo lí thuyết, cơ thể nào sau đây có kiểu gene dị hợp tử về một cặp gene?",
    options: {
      A: "AABB.",
      B: "aaBB.",
      C: "AaBb.",
      D: "Aabb."
    },
    ans: "D"
  },
  {
    id: "p1_6", num: 6, topic: "Học thuyết di truyền Mendel",
    q: "Ở đậu Hà lan, allele A quy định thân cao trội hoàn toàn so với allele a quy định thân thấp; allele B quy định hoa đỏ trội hoàn toàn so với allele b quy định hoa trắng. Cây thuần chủng thân cao, hoa đỏ có kiểu gene nào sau đây?",
    options: {
      A: "AABB.",
      B: "AaBb.",
      C: "AaBB.",
      D: "AABb."
    },
    ans: "A"
  },
  {
    id: "p1_7", num: 7, topic: "Học thuyết di truyền Mendel",
    q: "Các bước trong thí nghiệm lai một tính trạng của Mendel ở đậu Hà lan có nội dung như sau:\n(1) Bố trí thí nghiệm.\n(2) Đề xuất giả thuyết mới.\n(3) Giải thích kết quả.\n(4) đề xuất quy luật di truyền.\n(5) Kiểm chứng giả thuyết.\nBước cuối cùng trong quy trình thí nghiệm là",
    options: {
      A: "(1).",
      B: "(2).",
      C: "(5).",
      D: "(4)."
    },
    ans: "D"
  },
  {
    id: "p1_8", num: 8, topic: "Học thuyết di truyền Mendel",
    q: "Ở đậu Hà lan, allele A quy định hạt vàng trội hoàn toàn so với allele a quy định hạt xanh; allele B quy định hạt trơn trội hoàn toàn so với allele b quy định hạt nhăn. Phép lai P: cây hạt xanh, trơn × cây hạt vàng, nhăn tạo ra F1 có tỉ lệ: 1 cây hạt vàng, trơn : 1 cây hạt vàng, nhăn: 1 cây hạt xanh, trơn: 1 cây hạt xanh, nhăn. Theo lí thuyết, thế hệ P có kiểu gene là",
    options: {
      A: "AaBb × aaBB.",
      B: "Aabb × AaBB.",
      C: "AaBb × aaBb.",
      D: "aaBb × Aabb."
    },
    ans: "D"
  },
  {
    id: "p1_9", num: 9, topic: "Học thuyết di truyền Mendel",
    q: "Ở cà chua, allele A quy định quả đỏ trội hoàn toàn so với allele a quy định quả vàng. Cho biết quá trình giảm phân không xảy ra đột biến. Theo lý thuyết, những phép lai nào sau đây cho đời con có cả cây quả đỏ và cây quả vàng?",
    options: {
      A: "Aa × Aa và Aa × aa",
      B: "Aa × Aa và AA × Aa.",
      C: "AA × aa và AA × Aa",
      D: "Aa × aa và AA × Aa."
    },
    ans: "A"
  },
  {
    id: "p1_10", num: 10, topic: "Học thuyết di truyền Mendel",
    q: "Khi đề xuất giả thuyết mỗi tính trạng do một cặp nhân tố di truyền quy định, các nhân tố di truyền trong tế bào không hoà trộn vào nhau và phân li đồng đều về các giao tử, Mendel đã kiểm tra giả thuyết của mình bằng phép lai nào sau đây?",
    options: {
      A: "Cho F1 lai phân tích.",
      B: "Cho F1 tự thụ phấn.",
      C: "Cho F1 giao phấn với nhau.",
      D: "Cho F2 tự thụ phấn"
    },
    ans: "A"
  },
  {
    id: "p1_11", num: 11, topic: "Học thuyết di truyền Mendel",
    q: "Ở đậu Hà Lan, gene A quy định thân cao, a quy định thân thấp, B quy định hạt màu vàng, b quy định hạt màu xanh. Phép lai cho đồng loạt thân cao, hạt màu vàng là:",
    options: {
      A: "AaBB x aabb",
      B: "AABb x aabb",
      C: "AAbb x aaBB",
      D: "AABb x Aabb"
    },
    ans: "C"
  },
  {
    id: "p1_12", num: 12, topic: "Học thuyết di truyền Mendel",
    q: "Cho biết mỗi gene quỵ định một tính trạng, trội lặn hoàn toàn. Phép lai P: ♂AaBbDdEe × ♀ aaBbddEe tạo ra đời con có tỉ lệ kiểu hình khác bố mẹ theo lí thuyết là bao nhiêu?",
    options: {
      A: "55/64.",
      B: "9/64.",
      C: "18/64.",
      D: "46/64."
    },
    ans: "D"
  },
  {
    id: "p1_13", num: 13, topic: "Học thuyết di truyền Mendel",
    q: "Theo lý thuyết, gene trội hoàn toàn, phép lai Aa x Aa cho đời con có kiểu gene phân li theo tỷ lệ:",
    options: {
      A: "1: 2: 1",
      B: "3: 1",
      C: "1:1",
      D: "1: 1: 1: 1"
    },
    ans: "A"
  },
  {
    id: "p1_14", num: 14, topic: "Học thuyết di truyền Mendel",
    q: "Theo lí thuyết, phép lai nào sau đây cho đời con có kiểu gene phân li theo tỉ lệ 1 :1?",
    options: {
      A: "Aabb × Aabb.",
      B: "AaBB × aabb.",
      C: "AaBb × aabb.",
      D: "AaBb × AaBb."
    },
    ans: "B"
  },
  {
    id: "p1_15", num: 15, topic: "Học thuyết di truyền Mendel",
    q: "Ở đậu Hà lan, allele R quy định hoa đỏ trội hoàn toàn so với allele r quy định hoa trắng. Phép lai giữa hai cây đậu có kiểu gene quy định về màu hoa thu được tỉ lệ các kiểu gene ở F1 thể hiện qua hình vuông punnet bên. Trong đó các số thể hiện kiểu gene của giao tử hoặc ở F1 chưa biết. Theo lí thuyết, phát biểu nào sau đây là không đúng?",
    extraHtml: '<div class="table-wrap"><img src="assets/cau15-punnett.png" alt="Hình vuông Punnett câu 15" style="width:100%;height:auto;border-radius:8px"></div>',
    options: {
      A: "Hai cây ở thế hệ P có cùng màu hoa.",
      B: "Kiểu gene ở (3) và (5) là giống nhau.",
      C: "Tỉ lệ giao tử ở (1) và (2) là giống nhau.",
      D: "Tỉ lệ mỗi kiểu hình ở F1 là giống nhau."
    },
    ans: "D"
  },
  {
    id: "p1_16", num: 16, topic: "Học thuyết di truyền Mendel",
    q: "Ở đậu Hà lan, allele A quy định hoa đỏ trội hoàn toàn so với allele a quy định hoa trắng.Trong thí nghiệm thực hành lai giống, một nhóm học sinh đã lấy tất cả các hạt phấn của một cây đậu hoa đỏ thụ phấn cho một cây đậu hoa đỏ khác. Theo lí thuyết, dự đoán nào sau đây là không đúng về số loại kiểu gene, kiểu hình ở đời con lần lượt?",
    options: {
      A: "1 và 1.",
      B: "2 và 1.",
      C: "3 và 2.",
      D: "2 và 2."
    },
    ans: "D"
  },
  {
    id: "p1_17", num: 17, topic: "Học thuyết di truyền Mendel",
    q: "Dựa vào phân tích kết quả thí nghiệm, Mendel cho rằng màu sắc và hình dạng hạt đậu Hà Lan di truyền độc lập vì",
    options: {
      A: "tỉ lệ mỗi loại kiểu hình ở F2 bằng tích xác suất của các tính trạng hợp thành nó.",
      B: "F2 có 4 kiểu hình.",
      C: "tỉ lệ phân li kiểu hình của từng cặp tính trạng đều là 3 trội : 1 lặn.",
      D: "F2 có xuất hiện các biến dị tổ hợp."
    },
    ans: "A"
  },
  {
    id: "p1_18", num: 18, topic: "Học thuyết di truyền Mendel",
    q: "Ở một loài thực vật, dạng kiểu dại có hoa màu xanh. Người ta sử dụng bức xạ tạo ra ba dòng đột biến đều có hoa màu trắng kí hiệu trắng 1, trắng 2 và trắng 3. Các đột biến này đều là các dòng thuần chủng, có kiểu gene ở trạng thái đồng hợp tử. Thực hiện các phép lai dưới đây để xác định kiểu gene của mỗi dòng, kết quả thu được ở Bảng 2.5. Biết tính trạng màu hoa do hai cặp gene quy định, trong đó có một gene có ba allele, một gene có hai allele. Tiếp tục lấy F1 của phép lai 5 lai với F1 của phép lai 6, theo lí thuyết ở đời F2 có tỉ lệ kiểu hình nào sau đây?",
    extraHtml: '<div class="table-wrap"><img src="assets/cau18-table.png" alt="Bảng 2.5 câu 18" style="width:100%;height:auto;border-radius:8px"></div>',
    options: {
      A: "9 cây hoa xanh : 7 cây hoa trắng.",
      B: "9 cây hoa trắng : 7 cây hoa xanh.",
      C: "13 cây hoa xanh : 3 cây hoa trắng.",
      D: "13 cây hoa trắng : 7 cây hoa xanh."
    },
    ans: "A"
  },
  {
    id: "p1_19", num: 19, topic: "Mở rộng học thuyết Mendel",
    q: "Hiện tượng tương tác giữa các allele của cùng một gene, trong đó một allele không át chế hoàn toàn sự biểu hiện của allele còn lại dẫn tới thể dị hợp có kiểu hình không hoàn toàn giống một bên bố hoặc mẹ được gọi là di truyền gì?",
    options: {
      A: "Di truyền trội lặn hoàn toàn.",
      B: "Di truyền trung gian.",
      C: "Di truyền trội át chế hoàn toàn lặn",
      D: "Di truyền tế bào chất."
    },
    ans: "B"
  },
  {
    id: "p1_20", num: 20, topic: "Mở rộng học thuyết Mendel",
    q: "Trường hợp cả hai allele khác nhau của cùng một gene đều biểu hiện kiểu hình riêng trên kiểu hình cơ thể thì kiểu tương tác này được gọi là gì?",
    options: {
      A: "Trội hoàn toàn.",
      B: "Đồng trội.",
      C: "Trội không hoàn toàn.",
      D: "Gene chịu ảnh hưởng môi trường"
    },
    ans: "B"
  },
  {
    id: "p1_21", num: 21, topic: "Mở rộng học thuyết Mendel",
    q: "Ví dụ nào sau đây thể hiện hiện tượng đồng trội?",
    options: {
      A: "Ở cây hoa mõm sói, kiểu gene AA quy định hoa màu đỏ, aa quy định hoa màu trắng, Aa quy định hoa màu hồng.",
      B: "Ở cây đậu hà lan, kiểu gene AA và Aa cùng quy định hoa màu tím, aa quy định hoa màu trắng.",
      C: "Ở người, kiểu gene MM quy định máu M, NN quy định máu N, MN quy định máu MN.",
      D: "Ở ruồi giấm, kiểu gene XAXA, XAXa cùng quy định mắt màu đỏ, XaXa quy định mắt màu trắng."
    },
    ans: "C"
  },
  {
    id: "p1_22", num: 22, topic: "Mở rộng học thuyết Mendel",
    q: "Thực chất của tương tác gene không allele là",
    options: {
      A: "tác động qua lại giữa các sản phẩm của gene.",
      B: "các gene tác động trực tiếp với nhau trong quá trình hình thành tính trạng.",
      C: "các gene phân li độc lập, tác động riêng rẽ trong quá trình hình thành tính trạng.",
      D: "các gene di truyền liên kết, tác động riêng rẽ trong quá trình hình thành tính trạng."
    },
    ans: "A"
  },
  {
    id: "p1_23", num: 23, topic: "Mở rộng học thuyết Mendel",
    q: "Cho các kiểu tương tác giữa các allele:\nI. Trội lặn hoàn toàn.\nII. Trội lặn không hoàn toàn.\nIII. Đồng trội.\nIV. Tương tác bổ sung.\nV. Tương tác cộng gộp.\nTương tác giữa các allele của cùng một gene gồm:",
    options: {
      A: "I, II, III.",
      B: "II, III, IV.",
      C: "II, IV, V.",
      D: "I, III, V."
    },
    ans: "A"
  },
  {
    id: "p1_24", num: 24, topic: "Mở rộng học thuyết Mendel",
    q: "Cho các kiểu tương tác giữa các allele:\nI. Trội lặn hoàn toàn.\nII. Trội lặn không hoàn toàn.\nIII. Đồng trội.\nIV. Tương tác bổ sung.\nV. Tương tác cộng gộp.\nTương tác giữa các allele thuộc các gene khác nhau gồm:",
    options: {
      A: "I, II.",
      B: "II, III.",
      C: "III, IV.",
      D: "IV, V."
    },
    ans: "D"
  },
  {
    id: "p1_25", num: 25, topic: "Mở rộng học thuyết Mendel",
    q: "Ở đậu Hà Lan, kiểu gene AA: hoa vàng, Aa: hoa tím, aa: hoa xanh; B (hạt trơn) trội hoàn toàn so với b (hạt nhăn). Các gene quy định màu sắc hoa và hình dạng hạt di truyền độc lập nhau. Cho 2 dòng đậu thuần chủng hoa vàng, trơn và hoa xanh, nhăn giao phấn với nhau được F1. Sau đó cho F1 giao phấn với nhau được F2 có tỷ lệ kiểu hình như thế nào?",
    options: {
      A: "(2 tím : 1 xanh) x (1 trơn : 1 nhăn).",
      B: "(1 vàng : 2 tím : 1 xanh) x (5 trơn : 3 nhăn).",
      C: "(1 tím : 2 vàng : 1 xanh) x (5 trơn : 3 nhăn).",
      D: "(1 vàng : 2 tím : 1 xanh) x (3 trơn : 1 nhăn)."
    },
    ans: "D"
  },
  {
    id: "p1_26", num: 26, topic: "Mở rộng học thuyết Mendel",
    q: "Ở người, kiểu gene IAIA, IAIO quy định nhóm máu A; kiểu gene IBIB, IBIO quy định nhóm máu B; kiểu gene IAIB quy định nhóm máu AB; kiểu gene IOIO quy định nhóm máu O. Tại một nhà hộ sinh, người ta nhầm lẫn hai đứa trẻ sơ sinh với nhau. Trường hợp nào sau đây không cần biết nhóm máu của người cha vẫn có thể xác định được đứa trẻ nào là con của người mẹ?",
    options: {
      A: "Hai người mẹ có nhóm máu AB và nhóm máu O, hai đứa trẻ có nhóm máu O và nhóm máu AB.",
      B: "Hai người mẹ có nhóm máu A và nhóm máu B, hai đứa trẻ có nhóm máu B và nhóm máu O.",
      C: "Hai người mẹ có nhóm máu A và nhóm máu O, hai đứa trẻ có nhóm máu O và nhóm máu A.",
      D: "Hai người mẹ có nhóm máu B và nhóm máu O, hai đứa trẻ có nhóm máu B và nhóm máu O."
    },
    ans: "A"
  },
  {
    id: "p1_27", num: 27, topic: "Mở rộng học thuyết Mendel",
    q: "Ví dụ nào sau đây thể hiện hiện tượng đồng trội?",
    options: {
      A: "Ở cây hoa mõm sói, kiểu gene AA quy định hoa màu đỏ, aa quy định hoa màu trắng, Aa quy định hoa màu hồng.",
      B: "Ở cây đậu hà lan, kiểu gene AA và Aa cùng quy định hoa màu tím, aa quy định hoa màu trắng.",
      C: "Ở người, kiểu gene MM quy định máu M, NN quy định máu N, MN quy định máu MN.",
      D: "Ở ruồi giấm, kiểu gene XAXA, XAXa cùng quy định mắt màu đỏ, XaXa quy định mắt màu trắng."
    },
    ans: "C"
  },
  {
    id: "p1_28", num: 28, topic: "Mở rộng học thuyết Mendel",
    q: "Ở một loài thực vật, chiều cao cây dao động từ 100 đến 180cm. Khi cho cây cao 100cm lai với cây có chiều cao 180cm được F1. Chọn hai cây F1 cho giao phấn với nhau, thống kê các kiểu hình thu được ở F2, kết quả được biểu diễn ở biểu đồ sau. Giả thuyết nào sau đây phù hợp nhất về sự di truyền của tính trạng chiều cao cây?",
    extraHtml: `
      <div class="table-wrap" style="max-width:760px">
        <div class="table-caption">Tỉ lệ phần trăm các kiểu hình F2 theo chiều cao</div>
        <svg viewBox="0 0 760 390" role="img" aria-label="Biểu đồ tần suất chiều cao cây ở F2" style="width:100%;height:auto;background:var(--surface)">
          <g stroke="var(--text)" fill="none" stroke-width="1.5">
            <line x1="65" y1="325" x2="720" y2="325"/>
            <line x1="65" y1="325" x2="65" y2="35"/>
          </g>
          <g fill="var(--text)" font-family="Arial" font-size="16" text-anchor="middle">
            <text x="65" y="24">Tỉ lệ %</text>
            <text x="392" y="370">Kiểu hình (cm)</text>
          </g>
          <g fill="var(--text)" font-family="Arial" font-size="14" text-anchor="end">
            <text x="58" y="329">0</text><text x="58" y="277">5</text><text x="58" y="225">10</text>
            <text x="58" y="173">15</text><text x="58" y="121">20</text><text x="58" y="69">25</text>
            <text x="58" y="17">30</text>
          </g>
          <g stroke="var(--border)" stroke-width="1" opacity=".55">
            <line x1="65" y1="13" x2="720" y2="13"/><line x1="65" y1="277" x2="720" y2="277"/>
            <line x1="65" y1="225" x2="720" y2="225"/>
            <line x1="65" y1="173" x2="720" y2="173"/><line x1="65" y1="121" x2="720" y2="121"/>
            <line x1="65" y1="69" x2="720" y2="69"/>
          </g>
          <g fill="#8a9299" stroke="var(--text)" stroke-width="1">
            <rect x="74" y="321" width="58" height="4"/><rect x="143" y="292" width="58" height="33"/>
            <rect x="212" y="211" width="58" height="114"/><rect x="281" y="97" width="58" height="228"/>
            <rect x="350" y="40" width="58" height="285"/><rect x="419" y="97" width="58" height="228"/>
            <rect x="488" y="211" width="58" height="114"/><rect x="557" y="292" width="58" height="33"/>
            <rect x="626" y="321" width="58" height="4"/>
          </g>
          <g fill="var(--text)" font-family="Arial" font-size="13" text-anchor="middle">
            <text x="103" y="347">100</text><text x="172" y="347">110</text><text x="241" y="347">120</text>
            <text x="310" y="347">130</text><text x="379" y="347">140</text><text x="448" y="347">150</text>
            <text x="517" y="347">160</text><text x="586" y="347">170</text><text x="655" y="347">180</text>
            <text x="103" y="315">0.390625</text><text x="172" y="286">3.125</text>
            <text x="241" y="205">10.9375</text><text x="310" y="91">21.875</text>
            <text x="379" y="34">27.34375</text><text x="448" y="91">21.875</text>
            <text x="517" y="205">10.9375</text><text x="586" y="286">3.125</text>
            <text x="655" y="315">0.390625</text>
          </g>
        </svg>
      </div>
    `,
    options: {
      A: "Tính trạng di truyền theo quy luật tương tác gene cộng gộp, có ít nhất 3 cặp gene tác động đến sự hình thành tính trạng.",
      B: "Tính trạng di truyền theo quy luật trội hoàn toàn, gene quy định chiều cao cây có 9 allele.",
      C: "Tính trạng di truyền theo quy luật tương tác gene bổ sung, có ít nhất 4 cặp gene tác động đến sự hình thành tính trạng.",
      D: "Tính trạng di truyền theo quy luật tương tác gene cộng gộp, có ít nhất 4 cặp gene tác động đến sự hình thành tính trạng."
    },
    ans: "D"
  },
  {
    id: "p1_29", num: 29, topic: "Mở rộng học thuyết Mendel",
    q: "Một loài thực vật, xét hai cặp gene phân li độc lập cùng tham gia vào quá trình chuyển hoá chất K màu trắng trong tế bào cánh hoa: gene A quy định enzyme A chuyển hoá chất K thành sắc tố đỏ; gene B quy định enzyme B chuyển hoá chất K thành sắc tố xanh. Khi trong tế bào có cả allele A và allele B thì cánh hoa có màu vàng. Các allele a và b không có khả năng phiên mã. Theo lí thuyết, phát biểu nào sau đây không đúng?",
    options: {
      A: "Cho cây hoa đỏ giao phấn với cây hoa xanh, đời con có tối đa 4 loại kiểu gene.",
      B: "Cho cây dị hợp tử về hai cặp gene tự thụ phấn thì đời con có 2 loại kiểu hình.",
      C: "Cho hai cây hoa đỏ có kiểu gene khác nhau giao phấn với nhau luôn thu được đời con có 100% cây hoa đỏ.",
      D: "Cho cây hoa vàng giao phấn với cây hoa trắng, có thể thu được đời con có 25% số cây hoa vàng."
    },
    ans: "B"
  },
  {
    id: "p1_30", num: 30, topic: "Mở rộng học thuyết Mendel",
    q: "Gene quy định nhóm máu ABO ở người có 3 allele. Trong đó allele IA, IB quy định kháng nguyên tương ứng A và B trên bề mặt tế bào hồng cầu và IO không có khả năng quy định kháng nguyên A và B. Người có kiểu gene dị hợp IAIB có cả hai loại kháng nguyên trên bề mặt hồng cầu và có nhóm máu AB. Kiểu tương tác của hai allele IA, IB được gọi là gì?",
    options: {
      A: "Trội hoàn toàn.",
      B: "Đồng trội.",
      C: "Trội không hoàn toàn.",
      D: "Gene ngoài nhân."
    },
    ans: "B"
  },
  {
    id: "p1_31", num: 31, topic: "Mở rộng học thuyết Mendel",
    q: "Ở người, màu da di truyền theo kiểu tương tác cộng gộp giữa 3 cặp gene không allele (Aa, Bb, Dd) phân li độc lập, trong đó mỗi allele trội chỉ tạo ra một lượng nhỏ sắc tố làm da có màu, càng nhiều allele trội thì màu da càng đen. Khi hai người có kiểu gene dị hợp về 3 cặp gene nói trên lấy nhau thì sẽ tạo ra đời con có bao nhiêu nhóm kiểu hình?",
    options: {
      A: "7.",
      B: "6.",
      C: "5.",
      D: "4."
    },
    ans: "A"
  },
  {
    id: "p1_32", num: 32, topic: "Mở rộng học thuyết Mendel",
    q: "Trường hợp hai hay nhiều cặp gene cùng tác động đến sự hình thành một tính trạng được gọi là hiện tượng",
    options: {
      A: "Gene đa hiệu.",
      B: "Trội không hoàn toàn.",
      C: "Tương tác gene không allele.",
      D: "Tương tác gene allele."
    },
    ans: "C"
  },
  {
    id: "p1_33", num: 33, topic: "Mở rộng học thuyết Mendel",
    q: "Ở một loài thực vật, tính trạng màu hoa do hai cặp gene A, a và B, b phân li độc lập cùng qui định. Kiểu gene có cả allele A và allele B thì hoa có màu đỏ, kiểu gene chỉ có allele A hoặc chỉ có allele B thì hoa có màu vàng, kiểu gene không có 2 loại allele trên thì hoa có màu trắng. Kiểu gene nào sau đây quy định kiểu hình hoa đỏ?",
    options: {
      A: "AaBb.",
      B: "AAbb.",
      C: "aaBB.",
      D: "Aabb."
    },
    ans: "A"
  },
  {
    id: "p1_34", num: 34, topic: "Mở rộng học thuyết Mendel",
    q: "Khi thực hiện phép lai giữa hai cây hoa mõm chó thuần chủng có hoa màu đỏ và màu trắng với nhau thu được F1 toàn cây có hoa màu hồng. Cho F1 tự thụ phấn, thu được F2 có kiểu hình phân li theo tỉ lệ 1 đỏ : 2 hồng : 1 trắng. Có thể kết luận tính trạng màu hoa do",
    options: {
      A: "Một gene có 2 allele trội, lặn hoàn toàn quy định.",
      B: "Một gene có 2 allele trội, lặn không hoàn toàn quy định.",
      C: "Một gene có 2 allele đồng trội quy định.",
      D: "Hai gene, mỗi gene có 2 allele cùng quy định."
    },
    ans: "B"
  },
  {
    id: "p1_35", num: 35, topic: "Mở rộng học thuyết Mendel",
    q: "Gene quy định nhóm máu ABO ở người có 3 allele. Trong đó allele IA và IB quy định kháng nguyên tương ứng A và B trên bề mặt tế bào hồng cầu và IO không có khả năng quy định kháng nguyên A và B. Người có kiểu gene IAIA và IAIO có nhóm máu A; người có kiểu gene IBIB và IBIO có nhóm máu B; người có kiểu gene IAIB có nhóm máu AB và người có kiểu gene IOIO có nhóm máu O. Kết luận nào sau đây đúng?",
    options: {
      A: "Allele IA trội không hoàn toàn so với allele IO.",
      B: "Allele IB trội không hoàn toàn so với allele IO.",
      C: "Allele IA trội hoàn toàn so với allele IB.",
      D: "Allele IA đồng trội với allele IB."
    },
    ans: "D"
  },
  {
    id: "p1_36", num: 36, topic: "Mở rộng học thuyết Mendel",
    q: "Ở ruồi giấm, tính trạng màu mắt là kết quả tác động của ba gene trội quy định ba loại enzyme 1, 2, 3 như sơ đồ Hình 2.4. Biết mỗi gene có hai allele trội, lặn hoàn toàn, nằm trên các NST thường khác nhau. Theo lí thuyết, phát biểu nào sau đây về tính trạng này là không đúng?",
    extraHtml: `
      <div class="table-wrap" style="max-width:760px">
        <svg viewBox="0 0 760 260" role="img" aria-label="Sơ đồ Hình 2.4" style="width:100%;height:auto;background:var(--surface)">
          <g fill="var(--text)" stroke="var(--text)" font-family="Arial" font-size="18">
            <text x="35" y="82">Chất màu trắng</text>
            <line x1="205" y1="75" x2="305" y2="75" stroke-width="2" marker-end="url(#arrow36)"/>
            <text x="215" y="61" text-anchor="middle">Enzyme 1</text>
            <text x="325" y="82">Hợp chất trung gian</text>
            <line x1="535" y1="75" x2="610" y2="42" stroke-width="2" marker-end="url(#arrow36)"/>
            <line x1="535" y1="75" x2="610" y2="170" stroke-width="2" marker-end="url(#arrow36)"/>
            <text x="570" y="35" font-size="15">Enzyme 2</text>
            <text x="570" y="155" font-size="15">Enzyme 3</text>
            <text x="620" y="42">Sắc tố đỏ tươi</text>
            <text x="620" y="170">Sắc tố đỏ nâu</text>
            <path d="M 535 75 L 535 210 L 620 210" fill="none" stroke-width="2"/>
            <text x="650" y="205">Mắt đỏ</text>
            <text x="245" y="245" text-anchor="middle">Hình 2.4.</text>
          </g>
          <defs>
            <marker id="arrow36" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="var(--text)"/>
            </marker>
          </defs>
        </svg>
      </div>
    `,
    options: {
      A: "Ruồi mắt đỏ chứa các sắc tố đỏ tươi và sắc tố đỏ nâu.",
      B: "Trong quần thể, số loại kiểu gene quy định mắt trắng nhiều hơn mắt đỏ là ba loại.",
      C: "Nếu enzyme 1 không thực hiện chức năng, các enzyme còn lại thực hiện chức năng bình thường thì ruồi này có kiểu hình mắt trắng.",
      D: "Nếu gene quy định enzyme 2 bị đột biến, các gene còn lại bình thường thì ruồi có kiểu gene này có kiểu hình mắt đỏ tươi."
    },
    ans: "D"
  },
  {
    id: "p1_37", num: 37, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở người, tật nhiều lông mọc ở vành tai do gene trên NST giới tính Y quy định tuân theo hiện tượng",
    options: {
      A: "di truyền thẳng.",
      B: "di truyền chéo.",
      C: "di truyền theo dòng mẹ.",
      D: "di truyền đa allele."
    },
    ans: "A"
  },
  {
    id: "p1_38", num: 38, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở ruồi giấm, allele A quy định mắt đỏ trội hoàn toàn so với allele a quy định mắt trắng; gene này nằm trên NST X không có allele tương ứng trên Y. Kiểu gene của ruồi cái mắt đỏ thuần chủng có kí hiệu là",
    options: {
      A: "XAXA.",
      B: "XAY.",
      C: "XAXa",
      D: "XaXa."
    },
    ans: "A"
  },
  {
    id: "p1_39", num: 39, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Các bệnh mù màu, máu khó đông ở người di truyền theo quy luật nào?",
    options: {
      A: "Di truyền ngoài nhân",
      B: "Tương tác gene",
      C: "Theo dòng mẹ",
      D: "Liên kết với giới tính"
    },
    ans: "D"
  },
  {
    id: "p1_40", num: 40, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở ruồi giấm, allele A quy định mắt đỏ là trội hoàn toàn so với allele a quy định mắt trắng. Theo lí thuyết, phép lai nào sau đây cho đời con có tỉ lệ: 2 ♀ mắt đỏ: 1 ♂ mắt đỏ: 1 ♂ mắt trắng?",
    options: {
      A: "XAXA × XaY.",
      B: "XAXa × XAY.",
      C: "XaXa × XAY.",
      D: "XAXa × XaY."
    },
    ans: "B"
  },
  {
    id: "p1_41", num: 41, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở ruồi giấm, allele A quy định mắt đỏ là trội hoàn toàn so với allele a quy định mắt trắng. Tính theo lí thuyết, phép lai nào sau đây cho đời con có tỉ lệ kiểu hình là 3 ruồi mắt đỏ : 1 ruồi mắt trắng?",
    options: {
      A: "XAXA x XaY",
      B: "XaXa x XAY",
      C: "XAXa x XAY",
      D: "XAXa x XaY"
    },
    ans: "C"
  },
  {
    id: "p1_42", num: 42, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Bệnh mù màu do gene lặn nằm trên NST giới tính X quy định (Xm); XM (bình thường). Bố mẹ bình thường sinh con trai bị mù màu, kiểu gene của bố và mẹ là:",
    options: {
      A: "Bố: XMY, mẹ: XMXm",
      B: "Bố: XMY, mẹ: XMXM",
      C: "Bố: XmY, mẹ: XMXM",
      D: "Bố: XmY, mẹ: XMXm"
    },
    ans: "A"
  },
  {
    id: "p1_43", num: 43, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Giống gà Plimut có allele A gây ra màu lông vằn nằm trên vùng không tương đồng của NST X trội hoàn toàn so với allele a gây ra màu lông đen được tìm thấy ở giống gà Apta. Phép lai nào sau đây có thể đánh dấu được giới tính ở gà con khi mới nở?",
    options: {
      A: "Gà trống Apta lông đen × gà mái Plimut lông vằn.",
      B: "Gà mái Apta lông đen × gà trống Plimut lông vằn.",
      C: "Gà trống Apta lông vằn × gà mái Plimut lông đen.",
      D: "Gà mái Apta lông vằn × gà trống Plimut lông đen."
    },
    ans: "A"
  },
  {
    id: "p1_44", num: 44, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở loài nào sau đây, giới đực có cặp nhiễm sắc thể XY?",
    options: {
      A: "Trâu.",
      B: "Gà.",
      C: "Bồ câu.",
      D: "Vịt."
    },
    ans: "A"
  },
  {
    id: "p1_45", num: 45, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở người, tỉ lệ giới tính xấp xỉ 1 : 1 vì",
    options: {
      A: "Hợp tử được tạo thành do 1 trứng kết hợp 1 tinh trùng.",
      B: "Sức sống của các giao tử đực khác với giao tử cái.",
      C: "Cơ thể xy tạo giao tử x và y với tỉ lệ ngang nhau.",
      D: "Số tinh trùng được tạo ra bằng với số trứng."
    },
    ans: "C"
  },
  {
    id: "p1_46", num: 46, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Xét 1 gene có 2 allele A và a nằm trên nhiễm sắc thể X không có allele trên nhiễm sắc thể Y. Kiểu gene nào sau đây là của cơ thể thuần chủng?",
    options: {
      A: "XaY",
      B: "XAXa",
      C: "XAY",
      D: "XaXa"
    },
    ans: "D"
  },
  {
    id: "p1_47", num: 47, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở người, bệnh mù màu do đột biến lặn nằm trên nhiễm sắc thể giới tính X gây nên (Xm), gene trội M tương ứng quy định mắt bình thường. Một cặp vợ chồng sinh được một con trai bình thường và một con gái mù màu. Kiểu gene của cặp vợ chồng này là",
    options: {
      A: "XMXm x XmY.",
      B: "XMXM x XMY.",
      C: "XMXm x XMY.",
      D: "XMXM x XmY"
    },
    ans: "A"
  },
  {
    id: "p1_48", num: 48, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở ruồi giấm, thực hiện phép lai P: XDXd x XDY, tạo ra F1. Theo lí thuyết, F1 có tối đa bao nhiêu loại kiểu gene?",
    options: {
      A: "1.",
      B: "3.",
      C: "2.",
      D: "4."
    },
    ans: "D"
  },
  {
    id: "p1_49", num: 49, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Đặc điểm nào sau đây không phải do gene trên vùng không tương đồng của NST X quy định?",
    options: {
      A: "Kết quả phép lai thuận khác phép lai nghịch ở đời F1 và F2.",
      B: "Có hiện tượng di truyền chéo.",
      C: "Tính trạng lặn xuất hiện ở giới XY phổ biến hơn giới XX.",
      D: "Kết quả phép lai thuận khác phép lai nghịch ở đời F1, F2 và con luôn giống mẹ."
    },
    ans: "D"
  },
  {
    id: "p1_50", num: 50, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở mèo, một gene có 2 allele (B, b) nằm trên NST X, không có allele tương ứng trên NST Y. Phép lai nào sau đây tạo ra đời con có 4 loại kiểu gene?",
    options: {
      A: "XBXB × XBY.",
      B: "XbXb × XBY.",
      C: "XbXb × XbY.",
      D: "XBXb × XbY."
    },
    ans: "D"
  },
  {
    id: "p1_51", num: 51, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Có bao nhiêu đặc điểm là của bệnh do gene trội trên NST X gây ra?\n(1) Bệnh thường biểu hiện ở nam nhiều hơn nữ.\n(2) Bố mắc bệnh thì tất cả các con gái đều mắc bệnh.\n(3) Bố mẹ không mắc bệnh có thể sinh ra con mắc bệnh.\n(4) Mẹ mắc bệnh thì tất cả các con trai đều mắc bệnh.",
    options: {
      A: "1",
      B: "3",
      C: "2",
      D: "4"
    },
    ans: "A"
  },
  {
    id: "p1_52", num: 52, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở ruồi giấm, thực hiện phép lai P: XMXm x XmY, tạo ra F1, theo lí thuyết F1 có tối đa bao nhiêu loại kiểu gene?",
    options: {
      A: "4.",
      B: "3.",
      C: "1.",
      D: "2."
    },
    ans: "A"
  },
  {
    id: "p1_53", num: 53, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở người, bệnh mù màu do một gene lặn m nằm trên NST X quy định, không có allele tương ứng trên NST Y. Cặp bố mẹ nào sau đây có thể sinh con trai bị bệnh mù màu với xác suất 25%?",
    options: {
      A: "XMXM x XmY.",
      B: "XMXm x XmY.",
      C: "XMXM x XmYm.",
      D: "XmXm x XmY."
    },
    ans: "B"
  },
  {
    id: "p1_54", num: 54, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở người, tính trạng mù màu do gene lặn (m) nằm trên vùng không tương đồng của nhiễm sắc thể giới tính X quy định. Cho biết không xảy ra đột biến. Theo lí thuyết, cặp bố - mẹ nào sinh ra các con đều phân biệt được màu bình thường?",
    options: {
      A: "XMXm x XmY.",
      B: "XMXm x XMY.",
      C: "XMXM x XmY.",
      D: "XmXm x XMY."
    },
    ans: "C"
  },
  {
    id: "p1_55", num: 55, topic: "Liên kết gene và hoán vị gene",
    q: "Đối tượng trong nghiên cứu di truyền của Morgan là:",
    options: {
      A: "Đậu Hà Lan",
      B: "Ruồi giấm",
      C: "Thỏ",
      D: "Chuột bạch"
    },
    ans: "B"
  },
  {
    id: "p1_56", num: 56, topic: "Liên kết gene và hoán vị gene",
    q: "Khi cho lai 2 cơ thể bố mẹ thuần chủng khác nhau bởi 2 cặp tính trạng tương phản, F1 đồng tính biểu hiện tính trạng của một bên bố hoặc mẹ, tiếp tục cho F1 lai phân tích, nếu đời lai thu được tỉ lệ 1: 1 thì hai tính trạng đó đã di truyền",
    options: {
      A: "Tương tác gene.",
      B: "Liên kết hoàn toàn",
      C: "Hoán vị gene",
      D: "Phân li độc lập."
    },
    ans: "B"
  },
  {
    id: "p1_57", num: 57, topic: "Liên kết gene và hoán vị gene",
    q: "Nhà khoa học nào sau đây là người đầu tiên làm sáng tỏ khái niệm về gene và xác định gene phân bố thành dãy locus trên NST?",
    options: {
      A: "Jacob",
      B: "Correns.",
      C: "Mendel.",
      D: "Morgan."
    },
    ans: "D"
  },
  {
    id: "p1_58", num: 58, topic: "Liên kết gene và hoán vị gene",
    q: "Hoán vị gene xảy ra trong giảm phân là do:",
    options: {
      A: "Sự trao đổi chéo giữa hai cromatit trong cùng một nhiễm sắc thể kép.",
      B: "Sự phân li độc lập và tổ hợp tự do của các NST khác nhau.",
      C: "Sự trao đổi chéo giữa hai cromatit khác nguồn trong cặp NST kép tương đồng",
      D: "Sự trao đổi đoạn giữa hai cromatit thuộc các NST không tương đồng."
    },
    ans: "C"
  },
  {
    id: "p1_59", num: 59, topic: "Liên kết gene và hoán vị gene",
    q: "Kiểu gene nào sau đây viết không đúng?",
    options: {
      A: "AB/ab",
      B: "Ab/aB",
      C: "Ab/ab",
      D: "Aa/Bb"
    },
    ans: "D"
  },
  {
    id: "p1_60", num: 60, topic: "Liên kết gene và hoán vị gene",
    q: "Bản đồ di truyền là",
    options: {
      A: "sơ đồ biểu diễn trật tự sắp xếp và khoảng cách tương đối giữa các gene trên các NST.",
      B: "sơ đồ biểu diễn trật tự sắp xếp các gene trên NST.",
      C: "sơ đồ biểu diễn khoảng cách tương đối giữa các gene trên NST.",
      D: "sơ đồ biểu diễn trật tự sắp xếp và khoảng cách tương đối giữa các gene trên một NST."
    },
    ans: "A"
  },
  {
    id: "p1_61", num: 61, topic: "Liên kết gene và hoán vị gene",
    q: "Nếu các gene liên kết, một gene quy định một tính trạng, gene trội là trội hoàn toàn thì phép lai cho tỉ lệ kiểu hình 3 : 1 là",
    options: {
      A: "AB/ab × AB/ab",
      B: "AB/ab × ab/ab",
      C: "AB/ab × Ab/aB",
      D: "AB/AB × ab/ab"
    },
    ans: "A"
  },
  {
    id: "p1_62", num: 62, topic: "Liên kết gene và hoán vị gene",
    q: "Trong trường hợp mỗi gene quy định một tính trạng, tính trạng trội là trội hoàn toàn, không có hoán vị gene, cơ thể có kiểu gene AB/ab tự thụ phấn, đời con có số kiểu hình là",
    options: {
      A: "4",
      B: "3",
      C: "1",
      D: "2"
    },
    ans: "B"
  },
  {
    id: "p1_63", num: 63, topic: "Liên kết gene và hoán vị gene",
    q: "Một cá thể có kiểu gene gồm hai cặp allele dị hợp nằm trên một cặp NST tương đồng, trội lặn hoàn toàn, đem cá thể trên lai phân tích, biết tần số hoán vị gene là 25%, ở đời con thu được các kiểu hình với tỉ lệ bao nhiêu?",
    options: {
      A: "1: 1: 1: 1",
      B: "3: 3: 1: 1",
      C: "4: 4: 1: 1",
      D: "9: 3: 3: 1"
    },
    ans: "D"
  },
  {
    id: "p1_64", num: 64, topic: "Liên kết gene và hoán vị gene",
    q: "Cho gà có mào hình hồ đào giao phối với nhau, thu được F1 có tỉ lệ 56,25% gà có mào hình hồ đào; 18,75% gà có mào hình hoa hồng; 18,75% gà có mào hình hạt đậu; 6,25% gà có mào đơn. Biết tính trạng hình dạng mào gà do hai cặp gene nằm trên NST thường quy định. Làm thế nào để phân biệt được ở F1 gà có mào hình hồ đào là thuần chủng và không thuần chủng?",
    options: {
      A: "Đem lai với gà có mào hình hạt đậu.",
      B: "Đem lai với gà có mào đơn.",
      C: "Đem lai với gà có mào hình hồ đào.",
      D: "Đem lai với gà có mào hình hoa hồng."
    },
    ans: "B"
  },
  {
    id: "p1_65", num: 65, topic: "Liên kết gene và hoán vị gene",
    q: "Một cơ thể có kiểu gene AB/ab giảm phân bình thường và không có trao đổi chéo. Theo lí thuyết, tỉ lệ giao tử AB được tạo ra là bao nhiêu?",
    options: {
      A: "50%.",
      B: "25%.",
      C: "100%.",
      D: "75%."
    },
    ans: "A"
  },
  {
    id: "p1_66", num: 66, topic: "Liên kết gene và hoán vị gene",
    q: "Ở cà chua, allele A quy định thân cao trội hoàn toàn so với allele a quy định thân thấp; allele B quy định quả đỏ trội hoàn toàn so với allele b quy định quả vàng. Cho (P) gồm cây cà chua thân cao, quả đỏ lai với cây cà chua thân thấp, quả vàng thu được F1. Tiếp tục cho F1 giao phấn với nhau thu được F2 phân li theo tỉ lệ 75% cây thân cao, quả đỏ : 25% cây thân thấp, quả vàng. Cây cà chua thân cao, quả đỏ ở thế hệ (P) phải có kiểu gene",
    options: {
      A: "AB//AB.",
      B: "AB//Ab.",
      C: "Ab//aB.",
      D: "AB//ab."
    },
    ans: "A"
  },
  {
    id: "p1_67", num: 67, topic: "Liên kết gene và hoán vị gene",
    q: "Nếu khoảng cách tương đối giữa gene A và gene B là 40cM thì cơ thể có kiểu gene AB/ab giảm phân bình thường tạo ra giao tử AB chiếm tỉ lệ bao nhiêu?",
    options: {
      A: "30%",
      B: "50%",
      C: "20%",
      D: "10%"
    },
    ans: "A"
  },
  {
    id: "p1_68", num: 68, topic: "Liên kết gene và hoán vị gene",
    q: "Theo nghiên cứu của Morgan, hiện tượng hoán vị gene ở ruồi giấm chỉ gặp trên",
    options: {
      A: "cơ thể cái.",
      B: "cơ thể đực.",
      C: "cả hai giới.",
      D: "một trong hai giới."
    },
    ans: "A"
  },
  {
    id: "p1_69", num: 69, topic: "Liên kết gene và hoán vị gene",
    q: "Hiện tượng di truyền nào sau đây làm hạn chế tính đa dạng của sinh vật?",
    options: {
      A: "Phân li độc lập",
      B: "Liên kết gene.",
      C: "Hoán vị gene",
      D: "Tương tác gene"
    },
    ans: "B"
  },
  {
    id: "p1_70", num: 70, topic: "Liên kết gene và hoán vị gene",
    q: "Khoảng cách giữa 2 gene A và B là 30cM. Cơ thể có kiểu gene Ab/aB sẽ cho những loại giao tử nào chiếm tỉ lệ 15%?",
    options: {
      A: "Ab và aB",
      B: "AB và Ab",
      C: "AB và ab",
      D: "aB và ab"
    },
    ans: "C"
  },
  {
    id: "p1_71", num: 71, topic: "Liên kết gene và hoán vị gene",
    q: "Ở gà, allele A quy định màu xanh vỏ trứng trội hoàn toàn so với allele a quy định màu trắng vỏ trứng; allele B quy định mào hạt đậu trội hoàn toàn so với allele b quy định mào bình thường. Hai gene A và B cùng nằm trên một NST có tần số trao đổi chéo 5%. Giống gà Araucan có màu xanh vỏ trứng, mào hạt đậu. Giống gà Lơgo có màu trắng vỏ trứng, mào bình thường. Một nhà chọn giống muốn đưa vào gà Lơgo gene quy định màu xanh vỏ trứng nhưng không muốn gà Lơgo có mào hạt đậu. Phép lai nào sau đây giúp tạo được giống gà Lơgo nhanh nhất?",
    options: {
      A: "AB/ab × ab/ab",
      B: "AB/Ab × ab/ab",
      C: "AB/aB × ab/ab",
      D: "AB/AB × ab/ab"
    },
    ans: "B"
  },
  {
    id: "p1_72", num: 72, topic: "Liên kết gene và hoán vị gene",
    q: "Phát biểu nào sau đây về hoán vị gene là không đúng?",
    options: {
      A: "Hoán vị gene xảy ra do hiện tượng trao đổi chéo giữa hai chromatid cùng nguồn của cặp NST kép tương đồng ở kì đầu giảm phân 1.",
      B: "Hoán vị gene tạo điều kiện cho sự tái tổ hợp của các gene không allele trên các NST tương đồng.",
      C: "Hoán vị gene làm tăng biến dị tổ hợp ở đời con, nhằm cung cấp nguyên liệu cho tiến hoá và chọn giống.",
      D: "Khoảng cách giữa các gene trên NST càng xa nhau càng dễ xảy ra hoán vị gene và ngược lại."
    },
    ans: "A"
  },
  {
    id: "p1_73", num: 73, topic: "Đột biến nhiễm sắc thể",
    q: "Dạng đột biến nào sau đây không làm thay đổi hình dạng nhiễm sắc thể:\n1: chuyển đoạn giữa 2 NST không tương đồng.\n2: lặp đoạn.\n3: Đảo đoạn.\n4: đảo đoạn không chứa tâm động.\n5: Mất đoạn nhỏ.",
    options: {
      A: "1,3",
      B: "2,4",
      C: "4",
      D: "2,3,4,5"
    },
    ans: "C"
  },
  {
    id: "p1_74", num: 74, topic: "Đột biến nhiễm sắc thể",
    q: "Trên một cánh của một nhiễm sắc thể ở một loài thực vật gồm các đoạn có kí hiệu như sau: ABCDEFGH. Do đột biến, người ta nhận thấy nhiễm sắc thể bị đột biến có trình tự các đoạn như sau: ABCDEDEFGH. Dạng đột biến đó là:",
    options: {
      A: "lặp đoạn.",
      B: "đảo đoạn",
      C: "chuyển đoạn tương hỗ.",
      D: "chuyển đoạn không tương hỗ."
    },
    ans: "A"
  },
  {
    id: "p1_75", num: 75, topic: "Đột biến nhiễm sắc thể",
    q: "Dạng đột biến NST nào sau đây thường gây chết hoặc làm giảm sức sống của sinh vật?",
    options: {
      A: "Mất đoạn",
      B: "Lặp đoạn",
      C: "Đảo đoạn",
      D: "Chuyển đoạn"
    },
    ans: "A"
  },
  {
    id: "p1_76", num: 76, topic: "Đột biến nhiễm sắc thể",
    q: "Cơ chế phát sinh đột biến cấu trúc nhiễm sắc thể là :",
    options: {
      A: "sự đứt gãy, ghép nối nhiễm sắc thể và trao đổi chéo giữa các trình tự nucleotide tương đồng.",
      B: "làm đứt gãy nhiễm sắc thể và trao đổi chéo giữa các chromatid tương đồng.",
      C: "tiếp hợp hoặc trao đổi chéo không đều giữa các chromatid.",
      D: "làm đứt gãy, ghép nối nhiễm sắc thể dẫn đến rối loạn trao đổi chéo."
    },
    ans: "A"
  },
  {
    id: "p1_77", num: 77, topic: "Đột biến nhiễm sắc thể",
    q: "Đột biến cấu trúc nhiễm sắc thể làm thay đổi nhóm gene liên kết thuộc đột biến",
    options: {
      A: "mất đoạn.",
      B: "đảo đoạn.",
      C: "lặp đoạn.",
      D: "chuyển đoạn."
    },
    ans: "D"
  },
  {
    id: "p1_78", num: 78, topic: "Đột biến nhiễm sắc thể",
    q: "Một phụ nữ có 47 nhiễm sắc thể trong đó có 3 nhiễm sắc thể X. Người đó thuộc thể đột biến nào sau đây?",
    options: {
      A: "Thể ba nhiễm.",
      B: "Thể tam nhiễm kép.",
      C: "Thể một nhiễm.",
      D: "Thể khuyết nhiễm."
    },
    ans: "A"
  },
  {
    id: "p1_79", num: 79, topic: "Đột biến nhiễm sắc thể",
    q: "Dạng đột biến nào sau đây gây hội chứng Down ở người?",
    options: {
      A: "Thể 1 ở cặp NST 23-Có 45 NST",
      B: "Thể 3 ở cặp NST 21-Có 47 NST",
      C: "Thể 1 ở cặp NST 21-Có 45 NST",
      D: "Thể 3 ở cặp NST 23-Có 47 NST"
    },
    ans: "B"
  },
  {
    id: "p1_80", num: 80, topic: "Đột biến nhiễm sắc thể",
    q: "Sự thụ tinh giữa giao tử đột biến (n-1) với giao tử bình thường sẽ tạo nên hợp tử có thể phát triển thành thể đột biến nào sau đây?",
    options: {
      A: "thể 4 nhiễm.",
      B: "thể ba nhiễm.",
      C: "thể 1 nhiễm.",
      D: "thể khuyết nhiễm."
    },
    ans: "C"
  },
  {
    id: "p1_81", num: 81, topic: "Đột biến nhiễm sắc thể",
    q: "Trường hợp cơ thể sinh vật bị mất một cặp nhiễm sắc thể tương đồng nào đó được gọi là thể đột biến nào sau đây?",
    options: {
      A: "thể một nhiễm",
      B: "thể ba nhiễm",
      C: "thể không nhiễm",
      D: "thể đa bội lệch"
    },
    ans: "C"
  },
  {
    id: "p1_82", num: 82, topic: "Đột biến nhiễm sắc thể",
    q: "Sự thay đổi số lượng nhiễm sắc thể chỉ liên quan đến một hay một số cặp nhiễm sắc thể gọi là dạng đột biến nào sau đây?",
    options: {
      A: "Đột biến lệch bội.",
      B: "Đột biến đa bội thể lẻ.",
      C: "Đột biến cấu trúc.",
      D: "Đột biến tứ bội."
    },
    ans: "A"
  },
  {
    id: "p1_83", num: 83, topic: "Đột biến nhiễm sắc thể",
    q: "Song lưỡng bội là gì?",
    options: {
      A: "Tế bào mang 2 bộ NST đơn bội của 2 loài khác nhau.",
      B: "Tế bào mang bộ NST = 2n+2.",
      C: "Tế bào mang 2 bộ NST lưỡng bội của 2 loài khác nhau.",
      D: "Tế bào mang bộ NST tứ bội = 4n."
    },
    ans: "C"
  },
  {
    id: "p1_84", num: 84, topic: "Đột biến nhiễm sắc thể",
    q: "Nếu kí hiệu bộ nhiễm sắc thể của loài thứ nhất là AA, loài thứ 2 là BB thì kí hiệu nào sau đây đúng về bộ NST của thể song nhị bội?",
    options: {
      A: "AABB.",
      B: "AAAA.",
      C: "BBBB.",
      D: "AB."
    },
    ans: "A"
  },
  {
    id: "p1_85", num: 85, topic: "Đột biến nhiễm sắc thể",
    q: "Sự kết hợp giữa 2 giao tử 2n của loài tạo thể đột biến nào sau đây?",
    options: {
      A: "bốn nhiễm.",
      B: "tứ bội.",
      C: "song nhị bội.",
      D: "dị bội lệch."
    },
    ans: "B"
  },
  {
    id: "p1_86", num: 86, topic: "Đột biến nhiễm sắc thể",
    q: "Các trường hợp đột biến đa bội có thể được tạo ra do sự không phân li tất cả các cặp NST trong quá trình nguyên phân của hợp tử là:",
    options: {
      A: "Đa bội; dị đa bội.",
      B: "Đa bội chẵn; đa bội khác nguồn.",
      C: "Đa bội; tự đa bội.",
      D: "Đa bội chẵn; đa bội cùng nguồn."
    },
    ans: "B"
  },
  {
    id: "p1_87", num: 87, topic: "Đột biến nhiễm sắc thể",
    q: "Sự tăng một số nguyên lần số NST đơn bội (lớn hơn 1) của một loài là dạng đột biến nào sau đây?",
    options: {
      A: "Đa bội cùng nguồn.",
      B: "Đa bội khác nguồn.",
      C: "Song lưỡng bội.",
      D: "Dị đa bội."
    },
    ans: "A"
  },
  {
    id: "p1_88", num: 88, topic: "Di truyền học người và di truyền y học",
    q: "Di truyền y học là khoa học nghiên cứu về",
    options: {
      A: "Các bệnh, tật di truyền",
      B: "Bệnh truyền nhiễm",
      C: "Bệnh nhiễm trùng",
      D: "Rối loạn tâm thần"
    },
    ans: "A"
  },
  {
    id: "p1_89", num: 89, topic: "Di truyền học người và di truyền y học",
    q: "Chẩn đoán, cung cấp thông tin về khả năng mắc các loại bệnh di truyền ở đời con của các gia đình đã có bệnh này, từ đó cho lời khuyên trong việc kết hôn, sinh đẻ, đề phòng và hạn chế hậu quả xấu cho đời sau là nhiệm vụ của ngành",
    options: {
      A: "Di truyền y học.",
      B: "Di truyền học tư vấn.",
      C: "Di truyền y học tư vấn.",
      D: "Di truyền học người."
    },
    ans: "C"
  },
  {
    id: "p1_90", num: 90, topic: "Di truyền học người và di truyền y học",
    q: "Di truyền y học tư vấn nhằm chẩn đoán một số bệnh, tật di truyền ở thời kì",
    options: {
      A: "trước sinh",
      B: "sắp sinh.",
      C: "mới sinh",
      D: "sau sinh."
    },
    ans: "A"
  },
  {
    id: "p1_91", num: 91, topic: "Di truyền học người và di truyền y học",
    q: "Việc chữa trị các bệnh di truyền bằng cách phục hồi chức năng của gene bị đột biến gọi là",
    options: {
      A: "liệu pháp gene.",
      B: "sửa chữa sai hỏng di truyền.",
      C: "phục hồi gene.",
      D: "gây hồi biến."
    },
    ans: "A"
  },
  {
    id: "p1_92", num: 92, topic: "Di truyền học người và di truyền y học",
    q: "Khi nói về nhiệm vụ của di truyền y học tư vấn, phát biểu nào sau đây không đúng?",
    options: {
      A: "Góp phần chế tạo ra một số loại thuốc chữa bệnh di truyền.",
      B: "Định hướng sinh đẻ để dự phòng và hạn chế hậu quả xấu của các bệnh di truyền.",
      C: "Cho lời khuyên về việc kết hôn giữa những người có nguy cơ mang gene gây bệnh ở trạng thái dị hợp.",
      D: "Chẩn đoán, cung cấp thông tin và cho lời khuyên về khả năng mắc một loại bệnh di truyền nào đó ở thế hệ sau."
    },
    ans: "A"
  },
  {
    id: "p1_93", num: 93, topic: "Di truyền học người và di truyền y học",
    q: "Đối với một bệnh di truyền do gene đột biến trội nằm trên NST thường quy định, nếu một trong hai bố mẹ bình thường, người kia mắc bệnh thì khả năng con của họ mắc bệnh là",
    options: {
      A: "50%.",
      B: "25%.",
      C: "0%.",
      D: "75%."
    },
    ans: "D"
  },
  {
    id: "p1_94", num: 94, topic: "Di truyền học người và di truyền y học",
    q: "Ở người, một gene có hai allele, allele A quy định da bình thường, allele đột biến a quy định da bạch tạng, các gene nằm trên NST thường. Trong một gia đình bố mẹ đều bình thường nhưng con trai bị bạch tạng. Bố mẹ có kiểu gene như thế nào về tính trạng này?",
    options: {
      A: "(P): Aa × Aa",
      B: "(P): Aa × AA",
      C: "(P): AA × AA",
      D: "(P): XAXa × XAY"
    },
    ans: "A"
  },
  {
    id: "p1_95", num: 95, topic: "Di truyền học người và di truyền y học",
    q: "Nghiên cứu phả hệ ở người có thể xác định được bệnh, hội chứng di truyền nào dưới đây?",
    options: {
      A: "Bệnh bạch tạng.",
      B: "Hội chứng Down.",
      C: "Hội chứng Klinefelter.",
      D: "Hội chứng Turner."
    },
    ans: "A"
  },
  {
    id: "p1_96", num: 96, topic: "Di truyền học người và di truyền y học",
    q: "Một trong những bệnh rối loạn chuyển hóa ở người là bệnh Phenylketone niệu (PKU). Người bệnh không chuyển hóa được amino acid Phenylalanine thành Tyrosine làm amino acid Phenylalanine ứ đọng trong máu, chuyển lên não gây đầu độc tế bào thần kinh làm bệnh nhân bị thiểu năng trí tuệ dẫn đến mất trí nhớ. Trong các kết luận sau đây, có bao nhiêu kết luận đúng?\n1. Nguyên nhân gây bệnh do đột biến xảy ra ở cấp độ phân tử.\n2. Bệnh có khả năng chữa trị hoàn toàn nếu phát hiện sớm.\n3. Bệnh có khả năng chữa trị nếu phát hiện sớm và có chế độ ăn kiêng hợp lí.\n4. Bệnh do gene đột biến không tạo được enzyme xúc tác cho phản ứng chuyển hóa amino acid Phenylalanine thành Tyrosine.",
    options: {
      A: "1",
      B: "4",
      C: "2",
      D: "3"
    },
    ans: "D"
  },
  {
    id: "p1_97", num: 97, topic: "Di truyền học người và di truyền y học",
    q: "Một người bị hội chứng Down nhưng bộ NST 2n = 46. Khi quan sát tiêu bản bộ NST người này thấy NST thứ 21 có 2 chiếc, NST thứ 14 có chiều dài bất thường. Điều giải thích nào sau đây là hợp lí?",
    options: {
      A: "Đột biến lệch bội ở cặp NST 21 có 3 chiếc nhưng 1 chiếc NST 21 gắn vào NST 14 do chuyển đoạn không tương hỗ",
      B: "Hội chứng Down phát sinh do cặp NST 21 có 3 chiếc nhưng 1 chiếc trong số đó bị tiêu biến",
      C: "Hội chứng Down phát sinh do đột biến cấu trúc của NST 14.",
      D: "Dạng đột biến do hiện tượng lặp đoạn"
    },
    ans: "A"
  },
  {
    id: "p1_98", num: 98, topic: "Di truyền học người và di truyền y học",
    q: "Ở người, gene quy định máu khó đông nằm trên NST X, không có allele tương ứng trên NST Y. Một người đàn ông bị bệnh lấy vợ bình thường, sinh con trai bị bệnh. Dự đoán nào sau đây đúng?",
    options: {
      A: "Người vợ mang allele gây bệnh.",
      B: "Tất cả các con gái của họ đều không bị bệnh này.",
      C: "Xác suất sinh ra một người con trai bình thường của họ là 50%.",
      D: "Bệnh này chỉ biểu hiện ở nam mà không biểu hiện ở nữ."
    },
    ans: "A"
  },
  {
    id: "p1_99", num: 99, topic: "Di truyền học người và di truyền y học",
    q: "Trong chẩn đoán trước sinh, kỹ thuật chọc dò dịch nước ối nhằm kiểm tra",
    options: {
      A: "Tính chất của nước ối.",
      B: "Tế bào tử cung của người mẹ.",
      C: "Tế bào phôi bong ra trong nước ối.",
      D: "Nhóm máu của thai nhi."
    },
    ans: "C"
  },
  {
    id: "p1_100", num: 100, topic: "Di truyền học người và di truyền y học",
    q: "Điều không đúng về liệu pháp gene là",
    options: {
      A: "Việc chữa trị các bệnh di truyền bằng cách phục hồi chức năng các gene bị đột biến",
      B: "Dựa trên nguyên tắc đưa bổ sung gene lành vào cơ thể người bệnh.",
      C: "Có thể thay thế gene bệnh bằng gene lành",
      D: "Nghiên cứu hoạt động của bộ gene người để giải quyết các vấn đề của y học"
    },
    ans: "D"
  },
  {
    id: "p1_101", num: 101, topic: "Di truyền học người và di truyền y học",
    q: "Điều nào không đúng trong phương pháp nghiên cứu phả hệ?",
    options: {
      A: "Phát hiện gene nằm trên NST thường.",
      B: "Phát hiện gene nằm trên NST giới tính X.",
      C: "Phát hiện gene nằm trên NST giới tính Y.",
      D: "Phát hiện đột biến cấu trúc NST"
    },
    ans: "D"
  },
  {
    id: "p1_102", num: 102, topic: "Di truyền học người và di truyền y học",
    q: "Trong phả hệ trên, hình vuông đại diện cho nam và vòng tròn đại diện cho phụ nữ. Những người biểu hiện một tính trạng cụ thể được đại diện bởi ô màu đen. Nhân tố di truyền nào sau đây giải thích tốt nhất về cơ chế di truyền trên?",
    extraHtml: '<div class="table-wrap"><img src="assets/cau-102.png" alt="Sơ đồ phả hệ câu 102" style="width:100%;height:auto;border-radius:8px"></div>',
    options: {
      A: "Gene trội nằm trên NST giới tính.",
      B: "Gene lặn nằm trên NST giới tính.",
      C: "Gene lặn nằm trên NST thường.",
      D: "Gene trội nằm trên NST thường."
    },
    ans: "D"
  },
  {
    id: "p1_103", num: 103, topic: "Di truyền học người và di truyền y học",
    q: "Người ta đã sử dụng kĩ thuật nào sau đây để phát hiện sớm bệnh phenylketonuria (PKU) ở người?",
    options: {
      A: "Sinh thiết tua nhau thai lấy tế bào phôi cho phân tích protein.",
      B: "Sinh thiết tua nhau thai lấy tế bào phôi cho phân tích DNA.",
      C: "Chọc dò dịch ối lấy tế bào phôi cho phân tích NST thường.",
      D: "Chọc dò dịch ối lấy tế bào phôi cho phân tích NST giới tính X."
    },
    ans: "B"
  },
  {
    id: "p1_104", num: 104, topic: "Di truyền học người và di truyền y học",
    q: "Ở người, một gene có hai allele, allele A quy định da bình thường, allele đột biến a quy định da bạch tạng, các gene nằm trên NST thường. Trong một gia đình bố mẹ đều bình thường nhưng con trai bị bạch tạng. Bố mẹ có kiểu gene như thế nào về tính trạng này?",
    options: {
      A: "(P): Aa × Aa",
      B: "(P): Aa × AA",
      C: "(P): AA × AA",
      D: "(P): XAXa × XAY"
    },
    ans: "A"
  },
  {
    id: "p1_105", num: 105, topic: "Di truyền học người và di truyền y học",
    q: "Ở người, gene quy định máu khó đông nằm trên NST X, không có allele tương ứng trên NST Y. Một người đàn ông bị bệnh lấy vợ bình thường, sinh con trai bị bệnh. Dự đoán nào sau đây đúng?",
    options: {
      A: "Người vợ mang allele gây bệnh.",
      B: "Tất cả các con gái của họ đều không bị bệnh này.",
      C: "Xác suất sinh ra một người con trai bình thường của họ là 50%.",
      D: "Bệnh này chỉ biểu hiện ở nam mà không biểu hiện ở nữ."
    },
    ans: "A"
  }
];

const PART2_QUESTIONS = [
  {
    id: "p2_1", num: 1, topic: "Học thuyết di truyền Mendel",
    q: "Ở một loài thực vật, locus gene quy định màu sắc quả gồm 2 allele, allele A quy định quả đỏ trội hoàn toàn so với allele a quy định quả vàng. Cho cây (P) có kiểu gene dị hợp Aa tự thụ phấn, thu được F1. Biết rằng không phát sinh đột biến mới và sự biểu hiện của gene này không phụ thuộc vào điều kiện môi trường. Mỗi dự đoán về kiểu hình trên cây F1 dưới đây là đúng hay sai?",
    statements: [
      { key: "a", text: "Trên mỗi cây F1 có hai loại quả, trong đó có 75% số quả đỏ và 25% số quả vàng.", ans: false },
      { key: "b", text: "Trên mỗi cây F1 có hai loại quả, trong đó có 50% số quả đỏ và 50% số quả vàng.", ans: false },
      { key: "c", text: "Các cây F1 có ba loại kiểu hình, trong đó có 25% số cây quả vàng, 25% số cây quả đỏ và 50% số cây có cả quả đỏ và quả vàng.", ans: false },
      { key: "d", text: "Trên mỗi cây F1 chỉ có một loại quả, quả đỏ hoặc quả vàng.", ans: true }
    ]
  },
  {
    id: "p2_2", num: 2, topic: "Học thuyết di truyền Mendel",
    q: "Một loài thực vật lưỡng bội, xét hai gene có A, a và B, b; mỗi gene quy định một tính trạng, allele trội là trội hoàn toàn. Cho các cây (P) dị hợp về hai cặp gene giao phấn với nhau, F1 có tỉ lệ kiểu hình là 9: 3: 3: 1. Mỗi phát biểu sau đây là đúng hay sai về F1?",
    statements: [
      { key: "a", text: "F1 có 9 loại kiểu gene.", ans: true },
      { key: "b", text: "Tỉ lệ kiểu gene đồng hợp về hai cặp gene luôn là 0,25.", ans: true },
      { key: "c", text: "Kiểu hình mang cả hai tính trạng trội ở F1 có thể có 5 loại kiểu gene.", ans: false },
      { key: "d", text: "Tỉ lệ kiểu gene dị hợp về một cặp gene ở F1 có thể là 75%.", ans: false }
    ]
  },
  {
    id: "p2_3", num: 3, topic: "Học thuyết di truyền Mendel",
    q: "Ở một loài thực vật, khi lai cây hoa đỏ với cây hoa trắng, thu được F1 gồm toàn cây hoa đỏ. Cho F1 tự thụ phấn thu được F2. Biết tính trạng trên do một gene có 2 allele quy định. Mỗi nhận xét sau đây là đúng hay sai?",
    statements: [
      { key: "a", text: "F2 có 3 loại kiểu gene.", ans: true },
      { key: "b", text: "F2 có hai loại kiểu hình.", ans: true },
      { key: "c", text: "Có hiện tượng trội không hoàn toàn.", ans: false },
      { key: "d", text: "Ở F2, các cây hoa đỏ đều là cây thuần chủng.", ans: false }
    ]
  },
  {
    id: "p2_4", num: 4, topic: "Học thuyết di truyền Mendel",
    q: "Ở một loài thực vật, giao phấn các cây hoa kép, trắng thuần chủng với các cây hoa đơn, đỏ thu được F1 toàn cây hoa kép, đỏ. Giao phấn F1 với nhau, F2 có tỉ lệ: 1 kép, trắng : 2 kép, đỏ : 1 đơn, đỏ. Cho biết khi xử lí đột biến gene tính trạng hình dạng hoa ở dòng thuần hoa kép, trắng chỉ thu được dạng hoa đơn, đỏ. Biết rằng không có hiện tượng tương tác gene, các allele trội là trội hoàn toàn. Theo lí thuyết, mỗi phát biểu sau đây về phép lai này là Đúng hay Sai?",
    statements: [
      { key: "a", text: "Hoa kép trội hoàn toàn so với hoa đơn, hoa đỏ trội hoàn toàn so với hoa trắng.", ans:  true },
      { key: "b", text: "Ở F1 tỉ lệ kiểu gene dị hợp tử là 100%.", ans: true },
      { key: "c", text: "Ở F2, tỉ lệ kiểu gene tương tự tỉ lệ kiểu hình.", ans: true },
      { key: "d", text: "Trong quần thể có 10 kiểu gene quy định các tính trạng này.", ans: false }
    ]
  },
  {
    id: "p2_5", num: 5, topic: "Mở rộng học thuyết Mendel",
    q: "Ở ngô (Zea mays), màu sắc hạt do hai cặp gene A, a, và B, b phân li độc lập, tác động qua lại cùng quy định, kiểu gene chứa cả allele A và B quy định hạt màu tím; các kiểu gene chỉ chứa một allele trội hoặc không chứa allele trội thì quy định hạt màu trắng. Theo lí thuyết, mỗi phát biểu sau đây về tính trạng này là Đúng hay Sai?",
    statements: [
      { key: "a", text: "Tính trạng màu sắc hạt tuân theo quy luật tương tác gene.", ans: true },
      { key: "b", text: "Trong quần thể, số kiểu gene quy định hạt tím nhiều hơn số kiểu gene quy định hạt trắng.", ans: false },
      { key: "c", text: "Phép lai giữa cây hạt tím với cây hạt trắng tạo ra đời con đồng loạt hạt tím, chứng tỏ các cây bố mẹ là thuần chủng.", ans: false },
      { key: "d", text: "Phép lai giữa một cây hạt tím với một cây hạt trắng, tạo ra đời con có tỉ lệ 1 hạt tím : 3 hạt trắng, thì ở đời con này có bốn loại kiểu gene.", ans: true }
    ]
  },
  {
    id: "p2_6", num: 6, topic: "Mở rộng học thuyết Mendel",
    q: "Ở một loài thực vật, có hai cặp gene nằm trên hai cặp NST khác nhau tác động cộng gộp lên sự hình thành chiều cao cây. Gene I có 2 allele: A, a; gene II có 2 allele: B, b, cây thấp nhất có độ cao là 100 cm, cứ có 1 allele trội làm cho cây cao thêm 10 cm. Mỗi kết luận sau đây là đúng hay sai?",
    statements: [
      { key: "a", text: "Cây cao 140 cm có kiểu gene AABB.", ans: true },
      { key: "b", text: "Có 4 kiểu gene quy định cây cao 120 cm.", ans: false },
      { key: "c", text: "Có 2 kiểu gene quy định cây cao 110 cm.", ans: true },
      { key: "d", text: "Cây cao 130 cm có kiểu gene AABb hoặc AaBB.", ans: true }
    ]
  },
  {
    id: "p2_7", num: 7, topic: "Mở rộng học thuyết Mendel",
    q: "Ở một loài thực vật, sự hình thành màu hoa do các cặp gene A, a và B, b phân li độc lập, tác động qua lại cùng quy định theo sơ đồ Hình 2.6. Biết các allele a và b không tổng hợp được enzyme tương ứng. Mỗi phát biểu sau đây về tính trạng này là Đúng hay Sai?",
    extraHtml: `
      <div class="table-wrap" style="max-width:760px">
        <svg viewBox="0 0 760 300" role="img" aria-label="Sơ đồ Hình 2.6" style="width:100%;height:auto;background:var(--surface)">
          <g fill="var(--text)" stroke="var(--text)" font-family="Arial" font-size="17">
            <text x="25" y="75">Gene A → Enzyme A</text>
            <text x="25" y="170">Gene B → Enzyme B</text>
            <text x="245" y="75">Sắc tố đỏ</text>
            <text x="245" y="170">Sắc tố đỏ</text>
            <line x1="190" y1="68" x2="240" y2="68" stroke-width="2" marker-end="url(#arrow26)"/>
            <line x1="190" y1="163" x2="240" y2="163" stroke-width="2" marker-end="url(#arrow26)"/>
            <line x1="330" y1="68" x2="430" y2="118" stroke-width="2" marker-end="url(#arrow26)"/>
            <line x1="330" y1="163" x2="430" y2="118" stroke-width="2" marker-end="url(#arrow26)"/>
            <text x="430" y="112" text-anchor="middle">Tiền chất không màu</text>
            <line x1="520" y1="112" x2="620" y2="112" stroke-width="2" marker-end="url(#arrow26)"/>
            <text x="640" y="118">Hoa tím</text>
            <text x="330" y="270" text-anchor="middle">Hình 2.6.</text>
          </g>
          <defs>
            <marker id="arrow26" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="var(--text)"/>
            </marker>
          </defs>
        </svg>
      </div>
    `,
    statements: [
      { key: "a", text: "Tính trạng màu hoa tuân theo quy luật tương tác gene.", ans: true },
      { key: "b", text: "Quần thể có tối đa 9 kiểu gene khác nhau quy định tính trạng màu hoa.", ans: true },
      { key: "c", text: "Để đời con thu được 4 loại kiểu hình khác nhau thì kiểu hình của hai cây bố mẹ phải khác nhau.", ans: false },
      { key: "d", text: "Phép lai giữa hai cây thuần chủng có kiểu hình khác nhau, đời con tạo ra đồng loạt hoa tím thì P có thể có hai phép lai.", ans: false

       }
    ]
  },
  {
    id: "p2_8", num: 8, topic: "Mở rộng học thuyết Mendel",
    q: "Một loài thực vật, tính trạng chiều cao do 3 cặp gene A, a; B, b và D, d tương tác cộng gộp quy định, trong đó cứ có thêm 1 allele trội thì cây cao thêm 5 cm. Cây thấp nhất có chiều cao 120 cm. Lai cây cao nhất với cây thấp nhất thu được F1. Cho F1 tự thụ phấn thu được F2. Các kết luận sau đây về F2 đúng hay sai?",
    statements: [
      { key: "a", text: "Ở F2, chỉ có 1 loại kiểu gene quy định chiều cao 150 cm.", ans: true },
      { key: "b", text: "Ở F2, có 7 loại kiểu gene quy định chiều cao 135 cm.", ans: true },
      { key: "c", text: "Ở F2, cây cao 145 cm, trong kiểu gene có 4 allele trội.", ans: false },
      { key: "d", text: "Ở F2, số kiểu gene quy định chiều cao 130 cm nhiều hơn số kiểu gene quy định chiều cao 140 cm.", ans: true }
    ]
  },
  {
    id: "p2_9", num: 9, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở loài ốc sên (Cepaea nemoralis), allele B quy định vỏ không có dải trội hoàn toàn so với allele b quy định vỏ có dải, allele Y quy định vỏ màu nâu trội hoàn toàn so với allele y quy định vỏ màu vàng. Các gene này đều nằm trên NST thường. Một con ốc sên màu vàng, vỏ có dải được lai với một con ốc sên đóng hợp tử màu nâu, không có dải, thu được F1 Sau đó, cho con F1 lai với ốc sên màu vàng, vỏ có dải thu được đời Fa. Theo lí thuyết, mỗi phát biểu sau về phép lai này là Đúng hay Sai?",
    statements: [
      { key: "a", text: "Nếu kết quả Fa xuất hiện hai kiểu hình, chứng tỏ các gene B và Y cùng nằm trên một NST và liên kết hoàn toàn.", ans: true },
      { key: "b", text: "Nếu kết quả Fa xuất hiện bốn kiểu hình với tỉ lệ bằng nhau, chứng tỏ các gene B và Y phải nằm trên các NST khác nhau.", ans: false },
      { key: "c", text: "Nếu kết quả Fa xuất hiện bốn kiểu hình và tỉ lệ kiểu hình giống F1 chiếm tỉ lệ lớn hơn, chứng tỏ các gene B và Y đã xảy ra hoán vị gene.", ans: true },
      { key: "d", text: "Nếu kết quả Fa xuất hiện bốn kiểu hình với tỉ lệ 41% : 41% : 9% : 9%, chứng tỏ khoảng cách giữa các gene B và Y trên một NST là 18%.", ans: true }
    ]
  },
  {
    id: "p2_10", num: 10, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Cho biết mỗi gene quy định một tính trạng, allele trội là trội hoàn toàn. Quá trình giảm phân không xảy ra đột biến. Ở một loài động vật giới đực dị giao tử, phép lai AaXBXb x AaXBY cho đời con có số loại kiểu gene, số loại kiểu hình xét trên cả phương diện giới tính như bên dưới. Mỗi nhận định sau đây là đúng hay sai?",
    statements: [
      { key: "a", text: "12 loại kiểu gene, 6 loại kiểu hình.", ans: true },
      { key: "b", text: "12 loại kiểu gene, 8 loại kiểu hình.", ans: false },
      { key: "c", text: "8 loại kiểu gene, 6 loại kiểu hình.", ans: false },
      { key: "d", text: "10 loại kiểu gene, 6 loại kiểu hình.", ans: false }
    ]
  },
  {
    id: "p2_11", num: 11, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Ở ruồi giấm, allele A quy định mắt đỏ trội hoàn toàn so với allele a quy định mắt trắng. Biết rằng không xảy ra đột biến mới. Theo lí thuyết, phép lai: XaXa x XAY cho đời con có số loại kiểu gene, số loại kiểu hình như bên dưới. Mỗi nhận định sau đây là đúng hay sai?",
    statements: [
      { key: "a", text: "2 loại kiểu gene, 1 loại kiểu hình.", ans: false },
      { key: "b", text: "2 loại kiểu gene, 2 loại kiểu hình.", ans: true },
      { key: "c", text: "4 loại kiểu gene, 2 loại kiểu hình.", ans: false },
      { key: "d", text: "1 loại kiểu gene, 1 loại kiểu hình.", ans: false }
    ]
  },
  {
    id: "p2_12", num: 12, topic: "Di truyền giới tính và liên kết giới tính",
    q: "Mỗi nhận định sau đây là đúng hay sai khi nói về NST giới tính ở người?",
    statements: [
      { key: "a", text: "NST giới tính có ở cả tế bào sinh dưỡng và tế bào sinh dục.", ans: true },
      { key: "b", text: "Trong mỗi tế bào lưỡng bội bình thường có 1 cặp NST giới tính.", ans: true },
      { key: "c", text: "Trên NST giới tính, ngoài các gene quy định giới tính còn có các gene quy định tính trạng thường.", ans: true },
      { key: "d", text: "Trên cặp NST giới tính XY, các gene tồn tại ở trạng thái đơn allele.", ans: false }
    ]
  },
  {
    id: "p2_13", num: 13, topic: "Liên kết gene và hoán vị gene",
    q: "Khi nói về quy luật di truyền hoán vị gene, các nhận định sau đây là đúng hay sai?",
    statements: [
      { key: "a", text: "Các gene càng gần nhau càng dễ xảy ra trao đổi dẫn tới hiện tượng hoán vị gene và ngược lại", ans: false },
      { key: "b", text: "Tùy loài mà hoán vị gene chỉ xảy ra ở giới đực, hay giới cái hoặc cả hai giới", ans: true },
      { key: "c", text: "Quá trình tiếp hợp trao đổi chéo xảy ra giữa hai chromatid chị em của nhiễm sắc thể kép", ans: false },
      { key: "d", text: "Quá trình tiếp hợp trao đổi chéo xảy ra ở kỳ giữa của giảm phân I.", ans: false }
    ]
  },
  {
    id: "p2_14", num: 14, topic: "Liên kết gene và hoán vị gene",
    q: "Khi nói về quy luật di truyền hoán vị gene, các nhận định sau đây là đúng hay sai?",
    statements: [
      { key: "a", text: "Làm xuất hiện các tổ hợp gene mới từ sự đổi chỗ giữa các allele nằm trên các NST khác nhau của cặp tương đồng.", ans: true },
      { key: "b", text: "Trên cùng một NST, các gene nằm càng xa nhau thì tần số hoán vị gene càng bé và ngược lại", ans: false },
      { key: "c", text: "Do xu hướng chủ yếu của các gene là liên kết nên trong giảm phân tần số hoán vị gene không vượt quá 50%.", ans: true },
      { key: "d", text: "Cơ sở tế bào học của quy luật hoán vị gene là hiện tượng trao đổi chéo giữa các chromatid của cặp NST tương đồng xảy ra trong quá trình giảm phân I.", ans: true }
    ]
  },
  {
    id: "p2_15", num: 15, topic: "Liên kết gene và hoán vị gene",
    q: "Trong quá trình giảm phân của một tế bào sinh tinh ở cơ thể có kiểu gene dị hợp hai cặp gene liên kết đã xảy ra hoán vị giữa allele A và a. Cho biết không có đột biến xảy ra, tính theo lí thuyết, số loại giao tử và tỉ lệ từng loại giao tử được tạo ra từ quá trình giảm phân của tế bào trên được ghi nhận bên dưới. Các phát biểu sau đây đúng là đúng hay sai?",
    statements: [
      { key: "a", text: "4 loại với tỉ lệ 1 : 1 : 1 : 1.", ans: true },
      { key: "b", text: "2 loại với tỉ lệ 1 : 1.", ans: false },
      { key: "c", text: "2 loại với tỉ lệ phụ thuộc vào tần số hoán vị gene.", ans: false },
      { key: "d", text: "4 loại với tỉ lệ phụ thuộc vào tần số hoán vị gene.", ans: false }
    ]
  },
  {
    id: "p2_16", num: 16, topic: "Liên kết gene và hoán vị gene",
    q: "Ở một loài thực vật, khi cho lai hai thứ cây thuần chủng hoa kép, màu trắng với hoa đơn, màu đỏ thu được F1 gồm toàn hoa kép, màu hồng. Cho F1 tiếp tục giao phấn với nhau thu được F2 có kiểu hình phân li theo tỉ lệ: 42% cây hoa kép, màu hồng: 24% cây hoa kép, màu trắng: 16% cây hoa đơn, màu đỏ: 9% cây hoa kép, màu đỏ: 8% cây hoa đơn, màu hồng: 1% cây hoa đơn, màu trắng. Cho biết mỗi gene quy định một tính trạng. Mỗi kết luận dưới đây đúng hay sai?",
    statements: [
      { key: "a", text: "Quy luật hoán vị gene chi phối hai tính trạng trên.", ans: true },
      { key: "b", text: "Tần số hoán vị gene là 30%.", ans: false },
      { key: "c", text: "Quy luật phân li độc lập chi phối hai tính trạng trên.", ans: false },
      { key: "d", text: "F1 có kiểu gene đồng hợp tử.", ans: false }
    ]
  },
  {
    id: "p2_17", num: 17, topic: "Đột biến nhiễm sắc thể",
    q: "Quan sát hình bên dưới (đề gốc có hình minh họa các dạng đột biến cấu trúc NST a, b, c, d, e, g) và cho biết những nhận định sau đây đúng hay sai?",
    extraHtml: '<div class="table-wrap"><img src="assets/cau-dungsai-17.png" alt="Hình minh họa câu 17" style="width:100%;height:auto;border-radius:8px"></div>',
    statements: [
      { key: "a", text: "Đột biến dạng a là dạng nguy hiểm nhất vì thường gây chết cho thể đột biến.", ans: true },
      { key: "b", text: "Đột biến dạng d gây hậu quả nghiêm trọng hơn đột biến dạng c.", ans: false },
      { key: "c", text: "Đột biến dạng d và c thuộc cùng một dạng đột biến cấu trúc NST.", ans: true },
      { key: "d", text: "Chỉ có đột biến dạng e và g mới làm thay đổi nhóm gene liên kết.", ans: true }
    ]
  },
  {
    id: "p2_18", num: 18, topic: "Đột biến nhiễm sắc thể",
    q: "Quan sát hình 1: Bộ NST của một thể đột biến (đề gốc có hình minh họa) và cho biết những nhận định sau đây đúng hay sai về thể đột biến trong hình?",
    extraHtml: '<div class="table-wrap"><img src="assets/cau-dungsai-18.png" alt="Hình minh họa câu 18" style="width:100%;height:auto;border-radius:8px"></div>',
    statements: [
      { key: "a", text: "Thể lưỡng bội của thể đột biến có bộ NST 2n = 8.", ans: true },
      { key: "b", text: "Thể đột biến có thể được hình thành do sự thụ tinh giữa giao tử thừa một NST với giao tử đơn bội.", ans: true },
      { key: "c", text: "Thể đột biến có khả năng sinh sản hữu tính bình thường.", ans: false },
      { key: "d", text: "Thể đột biến là dạng đột biến lệch bội thể khuyết nhiễm.", ans: false }
    ]
  },
  {
    id: "p2_19", num: 19, topic: "Đột biến nhiễm sắc thể",
    q: "Một loài thực vật lưỡng bội có 12 cặp NST tương đồng. Giả sử có 6 thể đột biến của loài này được kí hiệu từ I đến VI có số lượng nhiễm sắc thể (NST) ở kì giữa trong mỗi tế bào sinh dưỡng như sau:\nI: 48 | II: 84 | III: 72 | IV: 36 | V: 60 | VI: 108\nNhững nhận định sau đây về các thể đột biến trên đúng hay sai?",
    extraHtml: '<div class="table-wrap"><img src="assets/cau-dungsai-19.png" alt="Hình minh họa câu 19" style="width:100%;height:auto;border-radius:8px"></div>',
    statements: [
      { key: "a", text: "Tất cả 6 thể đột biến trên đều là đột biến đa bội khác nguồn.", ans: false },
      { key: "b", text: "Các thể đột biến số II, IV và V đều chỉ có khả năng sinh sản vô tính.", ans: false },
      { key: "c", text: "Chỉ có các thể đột biến số I, III mới có khả năng sinh sản hữu tính.", ans: true },
      { key: "d", text: "Các thể đột biến số II, III và VI không thể được phát sinh trong quá trình nguyên phân của loài này.", ans: false }
    ]
  },
  {
    id: "p2_20", num: 20, topic: "Đột biến nhiễm sắc thể",
    q: "Lai giữa củ cải (Raphanus sativus) và bắp cải (Brassica oleracea) cho kết quả tạo cây lai F1 và sau đó đa bội hóa tạo thể song lưỡng bội. Các phát biểu sau về quá trình lai này đúng hay sai?",
    extraHtml: '<div class="table-wrap"><img src="assets/cau-dungsai-20.png" alt="Sơ đồ lai củ cải và bắp cải tạo thể song lưỡng bội" style="width:100%;height:auto;border-radius:8px"></div>',
    statements: [
      { key: "a", text: "Chắc chắn cá thể cây lai F1 bị bất thụ do các tế bào sinh sản không thực hiện được quá trình giảm phân.", ans: false },
      { key: "b", text: "Đa bội hóa là hiện tượng các NST nhân đôi trong phân bào nhưng không phân li ở một hay một số cặp NST gây nên.", ans: false },
      { key: "c", text: "Chắc chắn hệ gene của cơ thể song lưỡng bội luôn ở trạng thái đồng hợp về tất cả các gene.", ans: false },
      { key: "d", text: "Ưu điểm vượt trội của thể song lưỡng bội so với con lai F1 là khả năng hữu thụ.", ans: true }
    ]
  },
  {
    id: "p2_21", num: 21, topic: "Di truyền học người và di truyền y học",
    q: "Khi nói về các bệnh, tật di truyền ở người. Mỗi phát biểu dưới đây là Đúng hay Sai?",
    statements: [
      { key: "a", text: "Bệnh phenylketonuria là do enzyme chuyển hoá phenylalanine bị bất hoạt.", ans: true },
      { key: "b", text: "Hội chứng Down là do đột biến lệch bội ở NST giới tính.", ans: false },
      { key: "c", text: "Hội chứng Turner là dạng thể một ở cặp NST giới tính.", ans: true },
      { key: "d", text: "Bệnh mù màu và bệnh bạch tạng phổ biến ở nam hơn ở nữ.", ans: false }
    ]
  },
  {
    id: "p2_22", num: 22, topic: "Di truyền học người và di truyền y học",
    q: "Ở người, xét một bệnh do allele trội nằm trên NST giới tính X quy định. Nói về đặc điểm di truyền của bệnh này, mỗi phát biểu dưới đây là Đúng hay Sai?",
    statements: [
      { key: "a", text: "Bố và mẹ đều bị bệnh, sinh con có đứa bị bệnh có đứa không bị bệnh.", ans: true },
      { key: "b", text: "Bố và mẹ đều không bị bệnh, sinh con có đứa bị bệnh, có đứa không bị bệnh.", ans: false },
      { key: "c", text: "Bố bị bệnh, mẹ không bị bệnh thì con trai không bị bệnh, con gái bị bệnh.", ans: true },
      { key: "d", text: "Bố không bị bệnh, mẹ bị bệnh thì con gái không bị bệnh, con trai có đứa bị bệnh, có đứa không bị bệnh.", ans: false }
    ]
  },
  {
    id: "p2_23", num: 23, topic: "Di truyền học người và di truyền y học",
    q: "Nghiên cứu sự di truyền hai tính trạng gồm bệnh mù màu và dạng dái tai (dạng chúc, dạng phẳng) ở hai gia đình thu được kết quả như bảng bên (đề gốc có bảng số liệu kèm theo). Mỗi tính trạng do một gene quy định, mỗi gene có hai allele, allele trội là trội hoàn toàn; một trong hai gene nằm trên NST X, không có allele tương ứng trên NST Y.",
    statements: [
      { key: "a", text: "Kiểu hình dái tai chúc được quy định bởi allele lặn.", ans: true },
      { key: "b", text: "Xác suất sinh con gái mắc bệnh mù màu của bố mẹ ở gia đình 1 là 0 %.", ans: true },
      { key: "c", text: "Chỉ dựa vào thông tin đã cho, có thể xác định được kiểu gene quy định hai tính trạng của tối đa 6 thành viên trong hai gia đình này.", ans: false },
      { key: "d", text: "Nếu con gái của gia đình 1 kết hôn với con trai của gia đình 2 thì xác suất sinh một người con trai mắc bệnh mù màu và dái tai phẳng của cặp vợ chồng này là 1/12.", ans: true }
    ]
  }
];