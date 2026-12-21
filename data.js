// Dữ liệu Ôn tập Hóa học 12 - Bộ 5 đề ôn tập HK1 (Mã đề 1211 - 1215, bỏ Phần III trả lời ngắn)

const PASSAGES = {};

const PART1_QUESTIONS = [
  // ==================== MÃ ĐỀ 1211 ====================
  {
    id: "m1211_p1_1", num: 1, exam: "1211", topic: "Ester - Lipid",
    q: "Ethyl butanoate là ester có mùi dứa, được dùng làm chất tạo hương trong công nghiệp thực phẩm. Công thức cấu tạo của ethyl butanoate là",
    options: {
      A: "CH3CH2CH2CH2COOCH3.",
      B: "CH3COOCH2CH2CH2CH3.",
      C: "CH3CH2CH2COOCH2CH3.",
      D: "CH3CH2COOCH2CH2CH3."
    },
    ans: "C"
  },
  {
    id: "m1211_p1_2", num: 2, exam: "1211", topic: "Ester - Lipid",
    q: "Cho nhiệt độ sôi của ba chất có cùng phân tử khối 74: Butan-1-ol (118 °C), Propanoic acid (141 °C), Methyl acetate (57 °C). Giải thích nào sau đây phù hợp với việc methyl acetate sôi thấp hơn hẳn hai chất còn lại?",
    options: {
      A: "Các phân tử ester không tạo được liên kết hydrogen với nhau.",
      B: "Methyl acetate là hợp chất không phân cực nên lực tương tác giữa các phân tử yếu.",
      C: "Methyl acetate có phân tử khối nhỏ hơn butan-1-ol và propanoic acid.",
      D: "Liên kết đôi C=O trong ester làm các phân tử dễ tách khỏi nhau hơn."
    },
    ans: "A"
  },
  {
    id: "m1211_p1_3", num: 3, exam: "1211", topic: "Xà phòng - Chất giặt rửa",
    q: "Khi giặt quần áo dính dầu mỡ bằng nước xà phòng, vết bẩn được tách khỏi vải. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Phần ưa nước của xà phòng hòa tan trực tiếp dầu mỡ vào nước nhờ tạo liên kết hydrogen với chất béo.",
      B: "Xà phòng thủy phân hoàn toàn dầu mỡ thành glycerol và các acid béo là những chất dễ tan trong nước lạnh.",
      C: "Phần kị nước của xà phòng bám vào dầu mỡ, phần ưa nước hướng ra nước nên dầu mỡ bị phân tán.",
      D: "Xà phòng phản ứng với dầu mỡ tạo kết tủa không tan, sau đó kết tủa bị dòng nước cuốn trôi khỏi vải."
    },
    ans: "C"
  },
  {
    id: "m1211_p1_4", num: 4, exam: "1211", topic: "Carbohydrate",
    q: "Đường mía (saccharose) khi thủy phân hoàn toàn trong môi trường acid thu được sản phẩm nào sau đây?",
    options: {
      A: "Hai phân tử glucose.",
      B: "Glucose và fructose.",
      C: "Glucose và galactose.",
      D: "Hai phân tử fructose."
    },
    ans: "B"
  },
  {
    id: "m1211_p1_5", num: 5, exam: "1211", topic: "Carbohydrate",
    q: "Nhỏ dung dịch iodine vào hồ tinh bột nguội thấy xuất hiện màu xanh tím; đun nóng thì màu biến mất, để nguội màu xanh tím lại xuất hiện. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Đun nóng làm iodine bị oxi hóa hoàn toàn thành chất khác; để nguội chất này tự phân hủy trở lại thành iodine.",
      B: "Đun nóng làm iodine thoát khỏi chuỗi xoắn amylose nên mất màu; để nguội iodine lại được giữ trong chuỗi xoắn.",
      C: "Đun nóng làm amylopectin chuyển thành amylose nên mất màu; để nguội amylose lại chuyển thành amylopectin.",
      D: "Đun nóng làm tinh bột bị thủy phân hoàn toàn thành glucose nên mất màu; để nguội glucose lại kết hợp lại thành tinh bột."
    },
    ans: "B"
  },
  {
    id: "m1211_p1_6", num: 6, exam: "1211", topic: "Amine",
    q: "Amine nào sau đây là amine bậc hai?",
    options: {
      A: "C6H5NH2.",
      B: "(CH3)3N.",
      C: "CH3CH2CH2NH2.",
      D: "CH3-NH-CH2CH3."
    },
    ans: "D"
  },
  {
    id: "m1211_p1_7", num: 7, exam: "1211", topic: "Amine",
    q: "Dung dịch methylamine làm quỳ tím chuyển sang màu xanh, còn dung dịch aniline cùng nồng độ hầu như không làm đổi màu quỳ tím. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Nhóm phenyl đẩy electron làm tăng mật độ electron trên N nên aniline base mạnh hơn.",
      B: "Nguyên tử N trong aniline có độ âm điện lớn hơn N trong methylamine.",
      C: "Cặp electron của N trong aniline liên hợp với vòng benzene nên khó nhận H+ hơn.",
      D: "Aniline không có cặp electron tự do ở nguyên tử nitrogen nên không có tính base."
    },
    ans: "C"
  },
  {
    id: "m1211_p1_8", num: 8, exam: "1211", topic: "Amine",
    q: "Aniline phản ứng với nước bromine ở nhiệt độ thường, không cần xúc tác, tạo kết tủa trắng; benzene không phản ứng trong điều kiện này. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Nhóm -NH2 hút electron mạnh làm vòng benzene thiếu electron nên dễ bị bromine tấn công hơn benzene.",
      B: "Bromine cộng vào ba liên kết đôi C=C của vòng benzene trong aniline tạo ra kết tủa trắng.",
      C: "Nhóm -NH2 đẩy electron vào vòng benzene, làm vòng dễ bị thế ở các vị trí ortho và para.",
      D: "Aniline tan tốt trong nước nên nồng độ aniline lớn hơn nhiều và phản ứng với bromine xảy ra dễ dàng hơn."
    },
    ans: "C"
  },
  {
    id: "m1211_p1_9", num: 9, exam: "1211", topic: "Amino acid - Peptide",
    q: "Chất nào sau đây là amino acid?",
    options: {
      A: "HOOC-CH2-CH2-COOH.",
      B: "H2N-CH2-COOH.",
      C: "H2N-CH2-CH2-NH2.",
      D: "CH3COONH4."
    },
    ans: "B"
  },
  {
    id: "m1211_p1_10", num: 10, exam: "1211", topic: "Amino acid - Peptide",
    q: "Chất nào sau đây có tên thay thế là 2-aminopropanoic acid?",
    options: {
      A: "CH3CH(NH2)COOH.",
      B: "H2NCH2CH2COOH.",
      C: "(CH3)2CHCH(NH2)COOH.",
      D: "H2NCH2COOH."
    },
    ans: "A"
  },
  {
    id: "m1211_p1_11", num: 11, exam: "1211", topic: "Amino acid - Peptide",
    q: "Hòa tan glycine (H2N-CH2-COOH) vào dung dịch HCl dư. Dạng tồn tại chủ yếu của glycine trong dung dịch thu được là",
    options: {
      A: "H2N-CH2-COOH.",
      B: "H3N+-CH2-COO-.",
      C: "H2N-CH2-COO-.",
      D: "H3N+-CH2-COOH."
    },
    ans: "D"
  },
  {
    id: "m1211_p1_12", num: 12, exam: "1211", topic: "Amino acid - Peptide",
    q: "Peptide nào sau đây có phản ứng màu biuret?",
    options: {
      A: "Dipeptide Gly-Ala.",
      B: "Gly-Ala-Gly.",
      C: "Dipeptide Ala-Gly.",
      D: "Amino acid Gly."
    },
    ans: "B"
  },
  {
    id: "m1211_p1_13", num: 13, exam: "1211", topic: "Protein - Enzyme",
    q: "Đun nóng dung dịch lòng trắng trứng (protein) thì thấy xuất hiện kết tủa trắng. Hiện tượng này là do",
    options: {
      A: "protein bị thủy phân thành các α-amino acid.",
      B: "protein bị oxi hóa bởi oxygen không khí.",
      C: "protein bị khử thành các peptide ngắn.",
      D: "protein bị đông tụ (biến tính) do nhiệt."
    },
    ans: "D"
  },
  {
    id: "m1211_p1_14", num: 14, exam: "1211", topic: "Polymer",
    q: "Polymer nào sau đây là polymer thiên nhiên?",
    options: {
      A: "Cellulose.",
      B: "Tơ visco.",
      C: "Nylon-6,6.",
      D: "Polyethylene."
    },
    ans: "A"
  },
  {
    id: "m1211_p1_15", num: 15, exam: "1211", topic: "Polymer",
    q: "Vinyl chloride (CH2=CH-Cl) tham gia phản ứng trùng hợp tạo PVC nhưng không tham gia phản ứng trùng ngưng. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Phân tử chỉ có một nhóm chức và liên kết đôi C=C nên chỉ tạo mạch bằng cách mở liên kết đôi.",
      B: "Nguyên tử Cl có độ âm điện lớn nên luôn bị tách ra dưới dạng HCl khi phân tử tham gia phản ứng.",
      C: "Trùng ngưng chỉ xảy ra với monomer có liên kết đôi C=C mà vinyl chloride lại không có liên kết đôi.",
      D: "Phân tử khối của vinyl chloride quá nhỏ nên không thể nối thành mạch lớn bằng phản ứng trùng ngưng."
    },
    ans: "A"
  },
  {
    id: "m1211_p1_16", num: 16, exam: "1211", topic: "Polymer",
    q: "So với cao su thiên nhiên chưa lưu hóa, cao su lưu hóa bền và đàn hồi hơn, ít bị mềm dính khi nóng. Nguyên nhân chủ yếu là",
    options: {
      A: "sulfur làm tăng đáng kể độ dài của mỗi mạch polymer isoprene.",
      B: "sulfur làm mất hết các liên kết đôi C=C trong mạch polymer.",
      C: "sulfur làm chuyển hoàn toàn cấu hình cis của mạch sang cấu hình trans.",
      D: "các mạch polymer nối với nhau bằng cầu nối –S–S– tạo mạng không gian."
    },
    ans: "D"
  },
  {
    id: "m1211_p1_17", num: 17, exam: "1211", topic: "Tổng hợp hữu cơ",
    q: "Từ kết quả chôn ống hút PLA (mất 62% ở compost 58 °C, 3% ở đất vườn 25 °C) và PE (0% ở cả hai), nhóm nào dưới đây nhận định đúng?",
    options: {
      A: "Nhóm Nam: PE không mất khối lượng vì phân tử khối của PE lớn hơn nhiều so với phân tử khối của PLA nên khó bị tấn công.",
      B: "Nhóm Hoa: PLA ở 58 °C mất nhiều khối lượng hơn ở 25 °C vì liên kết ester bị thủy phân nhanh hơn khi nóng, ẩm.",
      C: "Nhóm Minh: PLA phân hủy nhanh hơn PE trong mọi điều kiện nên có thể thải bỏ tự do ra đất vườn mà không gây ô nhiễm.",
      D: "Nhóm Lan: PLA phân hủy được vì mạch chính có nhiều liên kết đôi C=C dễ bị oxi hóa hơn liên kết C-C của PE khi ủ compost."
    },
    ans: "B"
  },
  {
    id: "m1211_p1_18", num: 18, exam: "1211", topic: "Tổng hợp hữu cơ",
    q: "Giả sử toàn bộ phần PLA (2,00 g ban đầu, mất 62% ở 58 °C) bị thủy phân hoàn toàn thành lactic acid (mắt xích PLA M = 72; lactic acid M = 90). Khối lượng lactic acid tạo thành tối đa là",
    options: {
      A: "1,55 gam.",
      B: "0,99 gam.",
      C: "2,50 gam.",
      D: "1,24 gam."
    },
    ans: "A"
  },

  // ==================== MÃ ĐỀ 1212 ====================
  {
    id: "m1212_p1_1", num: 1, exam: "1212", topic: "Ester - Lipid",
    q: "Chất nào sau đây là acid béo không no?",
    options: {
      A: "C17H35COOH.",
      B: "C17H33COOH.",
      C: "C13H27COOH.",
      D: "C15H31COOH."
    },
    ans: "B"
  },
  {
    id: "m1212_p1_2", num: 2, exam: "1212", topic: "Ester - Lipid",
    q: "Phản ứng thủy phân ethyl acetate bằng dung dịch NaOH đun nóng là phản ứng một chiều. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Acid CH3COOH sinh ra bị NaOH trung hòa thành muối nên cân bằng chuyển dịch hoàn toàn.",
      B: "NaOH là chất xúc tác mạnh hơn H2SO4 nên phản ứng nghịch hoàn toàn không thể xảy ra được.",
      C: "Ethyl acetate là ester không bền nên bị kiềm phân hủy hoàn toàn ở mọi điều kiện.",
      D: "Ethanol sinh ra bay hơi hoàn toàn khi đun nóng nên phản ứng không thuận nghịch."
    },
    ans: "A"
  },
  {
    id: "m1212_p1_3", num: 3, exam: "1212", topic: "Xà phòng - Chất giặt rửa",
    q: "Dung dịch xà phòng C17H35COONa làm phenolphthalein chuyển sang màu hồng. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Gốc hydrocarbon C17H35- nhận H+ từ nước nên giải phóng ion OH- vào dung dịch.",
      B: "Ion Na+ bị thủy phân trong nước tạo ion OH- nên dung dịch xà phòng có tính base rõ rệt.",
      C: "Ion C17H35COO- là base liên hợp của acid yếu nên bị thủy phân trong nước, tạo ion OH-.",
      D: "Xà phòng phân li trong nước tạo trực tiếp ion OH- giống như sodium hydroxide trong dung dịch."
    },
    ans: "C"
  },
  {
    id: "m1212_p1_4", num: 4, exam: "1212", topic: "Carbohydrate",
    q: "Chất nào sau đây không bị thủy phân trong môi trường acid?",
    options: {
      A: "Cellulose.",
      B: "Tinh bột.",
      C: "Saccharose.",
      D: "Glucose."
    },
    ans: "D"
  },
  {
    id: "m1212_p1_5", num: 5, exam: "1212", topic: "Carbohydrate",
    q: "Nhỏ dung dịch iodine lên mặt cắt của quả chuối xanh thấy xuất hiện màu xanh tím, còn nhỏ lên quả chuối chín thì hầu như không có màu. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Khi chuối chín, tinh bột đã chuyển hóa hoàn toàn thành cellulose nên không còn tạo màu với iodine.",
      B: "Khi chuối chín, tinh bột bị oxi hóa thành protein nên không còn tạo được phức màu với iodine.",
      C: "Khi chuối chín, lượng nước trong quả tăng lên nhiều nên iodine bị pha loãng đến mức không tạo màu.",
      D: "Khi chuối chín, phần lớn tinh bột đã bị enzyme thủy phân thành đường nên không còn tạo màu."
    },
    ans: "D"
  },
  {
    id: "m1212_p1_6", num: 6, exam: "1212", topic: "Amine",
    q: "Tên thay thế của amine CH3CH2CH2NH2 là",
    options: {
      A: "propan-1-amine.",
      B: "ethanamine.",
      C: "propan-2-amine.",
      D: "N-methylethanamine."
    },
    ans: "A"
  },
  {
    id: "m1212_p1_7", num: 7, exam: "1212", topic: "Amine",
    q: "Methylamine tan rất tốt trong nước, còn aniline ít tan. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Nhóm -NH2 tạo liên kết hydrogen với nước, gốc phenyl lớn là phần kị nước.",
      B: "Methylamine có phân tử khối nhỏ hơn nên luôn tan tốt hơn mọi loại amine khác.",
      C: "Aniline là amine bậc ba nên không có khả năng tạo liên kết hydrogen với nước.",
      D: "Aniline có tính base mạnh hơn methylamine nên khó tan trong nước hơn nhiều."
    },
    ans: "A"
  },
  {
    id: "m1212_p1_8", num: 8, exam: "1212", topic: "Amine",
    q: "Đưa đũa thủy tinh đã nhúng dung dịch HCl đặc lại gần miệng bình chứa khí methylamine thì thấy xuất hiện khói trắng. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Hơi HCl và hơi methylamine cùng ngưng tụ thành các giọt chất lỏng mà không xảy ra phản ứng hóa học.",
      B: "Methylamine phản ứng với HCl tạo thành hơi nước và khí nitrogen dưới dạng sương mù màu trắng.",
      C: "Methylamine bị HCl oxi hóa tạo thành các hạt carbon rất mịn có màu trắng lơ lửng trong không khí.",
      D: "Methylamine kết hợp với HCl tạo muối CH3NH3Cl ở trạng thái rắn, phân tán thành các hạt nhỏ."
    },
    ans: "D"
  },
  {
    id: "m1212_p1_9", num: 9, exam: "1212", topic: "Amino acid - Peptide",
    q: "Glutamic acid có công thức HOOC-CH2-CH2-CH(NH2)-COOH. Số nhóm -NH2 và số nhóm -COOH trong một phân tử glutamic acid lần lượt là",
    options: {
      A: "1 và 1.",
      B: "2 và 2.",
      C: "1 và 2.",
      D: "2 và 1."
    },
    ans: "C"
  },
  {
    id: "m1212_p1_10", num: 10, exam: "1212", topic: "Amino acid - Peptide",
    q: "Cho các dung dịch amino acid có cùng nồng độ: glycine (X), glutamic acid (Y), lysine (Z). Dung dịch làm quỳ tím chuyển sang màu xanh là",
    options: {
      A: "Z.",
      B: "X.",
      C: "X và Y.",
      D: "Y."
    },
    ans: "A"
  },
  {
    id: "m1212_p1_11", num: 11, exam: "1212", topic: "Amino acid - Peptide",
    q: "Alanine là chất rắn kết tinh, tan tốt trong nước và có nhiệt độ nóng chảy cao (khoảng 290 °C), trong khi propanoic acid và propylamine là chất lỏng ở nhiệt độ thường. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Alanine là hợp chất ion gồm cation kim loại và anion gốc acid nên nóng chảy ở nhiệt độ cao.",
      B: "Alanine có phân tử khối lớn hơn nhiều so với propanoic acid và propylamine nên nóng chảy cao hơn.",
      C: "Trong tinh thể, alanine ở dạng ion lưỡng cực nên các phân tử hút nhau bằng lực tĩnh điện mạnh.",
      D: "Alanine có nhiều liên kết cộng hóa trị hơn hai chất còn lại nên nhiệt độ nóng chảy cao hơn hẳn."
    },
    ans: "C"
  },
  {
    id: "m1212_p1_12", num: 12, exam: "1212", topic: "Amino acid - Peptide",
    q: "Phát biểu nào sau đây về hai dipeptide Gly-Ala và Ala-Gly là đúng?",
    options: {
      A: "Hai chất khác nhau về số liên kết peptide có trong mỗi phân tử dipeptide.",
      B: "Chỉ có Gly-Ala phản ứng được với dung dịch HCl, còn Ala-Gly thì không.",
      C: "Hai chất là cùng một chất vì cùng tạo từ glycine và alanine với tỉ lệ 1 : 1.",
      D: "Hai chất là đồng phân do khác trật tự liên kết các gốc α-amino acid."
    },
    ans: "D"
  },
  {
    id: "m1212_p1_13", num: 13, exam: "1212", topic: "Protein - Enzyme",
    q: "Khi nhai kĩ cơm trong miệng, ta thấy có vị ngọt nhẹ. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Tinh bột tan trong nước bọt và tạo thành glucose ngay lập tức nên có vị ngọt.",
      B: "Nước bọt chứa acid mạnh làm tinh bột bị thủy phân hoàn toàn thành glucose.",
      C: "Enzyme amylase trong nước bọt xúc tác thủy phân tinh bột thành đường ngọt.",
      D: "Nhiệt độ trong miệng làm tinh bột chuyển hóa hoàn toàn thành saccharose."
    },
    ans: "C"
  },
  {
    id: "m1212_p1_14", num: 14, exam: "1212", topic: "Polymer",
    q: "Trong công thức polyethylene (-CH2-CH2-)n, chỉ số n được gọi là",
    options: {
      A: "phân tử khối của polymer.",
      B: "số nhóm chức trong mỗi mắt xích.",
      C: "hệ số polymer hóa (độ polymer hóa).",
      D: "số liên kết đôi trong phân tử polymer."
    },
    ans: "C"
  },
  {
    id: "m1212_p1_15", num: 15, exam: "1212", topic: "Polymer",
    q: "Polystyrene (PS) được điều chế bằng phản ứng trùng hợp monomer nào sau đây?",
    options: {
      A: "CH2=CH-Cl.",
      B: "CH2=CH-C6H5.",
      C: "CH2=C(CH3)-COOCH3.",
      D: "CH2=CH-CN."
    },
    ans: "B"
  },
  {
    id: "m1212_p1_16", num: 16, exam: "1212", topic: "Polymer",
    q: "Nhựa bakelite không nóng chảy khi đun nóng mà bị phân hủy ở nhiệt độ cao. Nguyên nhân chủ yếu là",
    options: {
      A: "bakelite là hợp chất ion có liên kết ion bền vững.",
      B: "bakelite có phân tử khối rất nhỏ nên bị phân hủy trước khi nóng chảy.",
      C: "bakelite có mạch thẳng, không phân nhánh nên rất bền với nhiệt.",
      D: "các mạch polymer được nối với nhau tạo cấu trúc mạng không gian."
    },
    ans: "D"
  },
  {
    id: "m1212_p1_17", num: 17, exam: "1212", topic: "Tổng hợp hữu cơ",
    q: "Từ kết quả thủy phân 9,60 g PET bằng NaOH dư (TN1: 9,40 g còn lại; TN2: 5,76 g còn lại; TN3: 1,92 g còn lại), nhóm nào nhận định đúng?",
    options: {
      A: "Nhóm Lan: Sản phẩm hữu cơ tạo ra trực tiếp trong dung dịch NaOH dư là terephthalic acid và ethylene glycol.",
      B: "Nhóm Hoa: So sánh thí nghiệm 1 với 2 cho thấy nhiệt độ tăng làm PET bị thủy phân nhiều hơn.",
      C: "Nhóm Minh: PET là nhựa nhiệt rắn nên chỉ có thể tái chế bằng cách thủy phân chứ không thể nấu chảy để tái sử dụng.",
      D: "Nhóm Nam: So sánh thí nghiệm 1 với thí nghiệm 3 cho biết ảnh hưởng của nồng độ NaOH vì ở thí nghiệm 3 lượng PET còn lại ít nhất."
    },
    ans: "B"
  },
  {
    id: "m1212_p1_18", num: 18, exam: "1212", topic: "Tổng hợp hữu cơ",
    q: "Giả sử phần PET đã phản ứng ở thí nghiệm 3 (9,60 - 1,92 = 7,68 g; M mắt xích = 192) bị thủy phân hoàn toàn thành NaOOC-C6H4-COONa (M = 210). Khối lượng muối tạo thành là",
    options: {
      A: "2,10 gam.",
      B: "8,40 gam.",
      C: "10,50 gam.",
      D: "7,68 gam."
    },
    ans: "B"
  },

  // ==================== MÃ ĐỀ 1213 ====================
  {
    id: "m1213_p1_1", num: 1, exam: "1213", topic: "Ester - Lipid",
    q: "Chất béo X được tạo thành từ glycerol và oleic acid (C17H33COOH). Công thức của X là",
    options: {
      A: "C17H33COOC3H5.",
      B: "(C17H33COO)3C3H5.",
      C: "(C17H35COO)3C3H5.",
      D: "(C15H31COO)3C3H5."
    },
    ans: "B"
  },
  {
    id: "m1213_p1_2", num: 2, exam: "1213", topic: "Ester - Lipid",
    q: "Đun nóng ester CH3COOCH=CH2 với dung dịch NaOH dư thu được CH3COONa và CH3CHO, không thu được alcohol. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Phản ứng thủy phân xảy ra theo chiều nghịch nên alcohol sinh ra bị NaOH oxi hóa thành aldehyde.",
      B: "NaOH dư đã tách nước khỏi alcohol vừa sinh ra, hình thành aldehyde ngay trong dung dịch.",
      C: "Nhóm acetyl của ester bị NaOH khử thành nhóm -CHO nên không còn alcohol.",
      D: "Alcohol tạo thành là CH2=CH-OH có nhóm -OH gắn vào C=C nên không bền, chuyển thành CH3CHO."
    },
    ans: "D"
  },
  {
    id: "m1213_p1_3", num: 3, exam: "1213", topic: "Xà phòng - Chất giặt rửa",
    q: "Xà phòng giặt kém hiệu quả khi dùng với nước cứng vì",
    options: {
      A: "tạo kết tủa muối calcium, magnesium của acid béo.",
      B: "nước cứng làm phân tử xà phòng mất nhóm -COO-.",
      C: "xà phòng bị thủy phân hoàn toàn trong nước cứng.",
      D: "xà phòng phản ứng với Na+ trong nước cứng."
    },
    ans: "A"
  },
  {
    id: "m1213_p1_4", num: 4, exam: "1213", topic: "Carbohydrate",
    q: "Trong dung dịch, glucose tồn tại chủ yếu ở dạng vòng, dạng mạch hở chiếm tỉ lệ rất nhỏ. Dạng vòng của glucose được hình thành do",
    options: {
      A: "nhóm -CHO bị khử thành nhóm -CH2OH rồi mới đóng vòng với nhóm -OH ở C5.",
      B: "nhóm -OH ở C6 cộng vào liên kết đôi C=C của glucose mạch hở tạo vòng.",
      C: "hai nhóm -OH ở C1 và C6 tách nước với nhau tạo liên kết ether trong vòng bốn cạnh.",
      D: "nhóm -OH ở C5 cộng vào nhóm -CHO tạo nhóm -OH hemiacetal và vòng sáu cạnh."
    },
    ans: "D"
  },
  {
    id: "m1213_p1_5", num: 5, exam: "1213", topic: "Carbohydrate",
    q: "Chất nào sau đây tham gia phản ứng tráng bạc?",
    options: {
      A: "Cellulose.",
      B: "Maltose.",
      C: "Tinh bột.",
      D: "Saccharose."
    },
    ans: "B"
  },
  {
    id: "m1213_p1_6", num: 6, exam: "1213", topic: "Amine",
    q: "Ở điều kiện thường, amine nào sau đây là chất khí?",
    options: {
      A: "C6H5NH2.",
      B: "CH3[CH2]3NH2.",
      C: "CH3CH2CH2NH2.",
      D: "CH3NH2."
    },
    ans: "D"
  },
  {
    id: "m1213_p1_7", num: 7, exam: "1213", topic: "Amine",
    q: "Tính base của methylamine mạnh hơn ammonia, còn tính base của aniline yếu hơn ammonia. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Methylamine có nhiều nguyên tử H hơn ammonia nên khả năng nhận H+ của nó mạnh hơn.",
      B: "Nhóm CH3- và nhóm C6H5- đều đẩy electron về phía nguyên tử N nên cả hai amine đều có tính base mạnh hơn ammonia.",
      C: "Nhóm CH3- đẩy electron làm tăng mật độ electron trên N; nhóm C6H5- hút electron do liên hợp với N.",
      D: "Nguyên tử N trong methylamine có độ âm điện nhỏ hơn N trong aniline nên cặp electron tự do khó nhường hơn."
    },
    ans: "C"
  },
  {
    id: "m1213_p1_8", num: 8, exam: "1213", topic: "Amine",
    q: "Aniline được dùng làm nguyên liệu trực tiếp để sản xuất loại sản phẩm nào sau đây?",
    options: {
      A: "Phẩm nhuộm azo.",
      B: "Xà phòng giặt rửa.",
      C: "Cao su buna-S.",
      D: "Tơ visco."
    },
    ans: "A"
  },
  {
    id: "m1213_p1_9", num: 9, exam: "1213", topic: "Amino acid - Peptide",
    q: "Chất nào sau đây là α-amino acid?",
    options: {
      A: "H2N-CH(CH3)-COOH.",
      B: "CH3-CH2-NH2.",
      C: "H2N-CH2-CH2-COOH.",
      D: "H2N-[CH2]5-COOH."
    },
    ans: "A"
  },
  {
    id: "m1213_p1_10", num: 10, exam: "1213", topic: "Amino acid - Peptide",
    q: "Amino acid có công thức (CH3)2CH-CH(NH2)-COOH có tên gọi thông thường là",
    options: {
      A: "lysine.",
      B: "alanine.",
      C: "glycine.",
      D: "valine."
    },
    ans: "D"
  },
  {
    id: "m1213_p1_11", num: 11, exam: "1213", topic: "Amino acid - Peptide",
    q: "Glycine tác dụng được với dung dịch HCl tạo H3N+-CH2-COOH Cl- và với dung dịch NaOH tạo H2N-CH2-COONa. Điều này chứng tỏ glycine",
    options: {
      A: "chỉ có tính base vì phân tử có nhóm -NH2 nên nhận H+.",
      B: "là muối của acid mạnh với base mạnh nên không phản ứng.",
      C: "có tính lưỡng tính do có cả nhóm -NH2 và nhóm -COOH.",
      D: "chỉ có tính acid vì phân tử có nhóm -COOH nên nhường H+."
    },
    ans: "C"
  },
  {
    id: "m1213_p1_12", num: 12, exam: "1213", topic: "Amino acid - Peptide",
    q: "Số liên kết peptide trong phân tử tetrapeptide Ala-Gly-Val-Gly là",
    options: {
      A: "2.",
      B: "3.",
      C: "4.",
      D: "5."
    },
    ans: "B"
  },
  {
    id: "m1213_p1_13", num: 13, exam: "1213", topic: "Protein - Enzyme",
    q: "Để làm mềm thịt bò trước khi chế biến, người ta thường ướp thịt với nước ép đu đủ xanh hoặc dứa. Cơ sở của việc làm này là",
    options: {
      A: "acid trong nước ép làm đông tụ protein của thịt thành khối mềm.",
      B: "enzyme papain (hoặc bromelain) xúc tác thủy phân protein của thịt.",
      C: "nước ép tạo phức màu với protein trong thịt nên làm thịt mềm đi rõ rệt.",
      D: "đường trong nước ép thủy phân protein thành amino acid."
    },
    ans: "B"
  },
  {
    id: "m1213_p1_14", num: 14, exam: "1213", topic: "Polymer",
    q: "Phản ứng nào sau đây là phản ứng trùng hợp?",
    options: {
      A: "nC6H12O6 → (C6H10O5)n + nH2O.",
      B: "nHOOC-C6H4-COOH + nHOCH2CH2OH → polymer + 2nH2O.",
      C: "nCH2=CH2 → (-CH2-CH2-)n.",
      D: "nH2N[CH2]6NH2 + nHOOC[CH2]4COOH → polymer + 2nH2O."
    },
    ans: "C"
  },
  {
    id: "m1213_p1_15", num: 15, exam: "1213", topic: "Polymer",
    q: "Mắt xích của polypropylene (PP) là",
    options: {
      A: "-CH2-CH(CH3)-.",
      B: "-CH2-CH(C6H5)-.",
      C: "-CH2-CH2-.",
      D: "-CH2-CHCl-."
    },
    ans: "A"
  },
  {
    id: "m1213_p1_16", num: 16, exam: "1213", topic: "Polymer",
    q: "Một mẫu cao su thiên nhiên có phân tử khối trung bình khoảng 340 000 (mắt xích C5H8, M = 68). Số mắt xích isoprene trung bình trong một phân tử cao su này là",
    options: {
      A: "2500.",
      B: "3400.",
      C: "5000.",
      D: "6800."
    },
    ans: "C"
  },
  {
    id: "m1213_p1_17", num: 17, exam: "1213", topic: "Tổng hợp hữu cơ",
    q: "Từ bảng hàm lượng sulfur (X: 0%, Y: 2%, Z: 30%) và hình lưu hóa cao su, nhóm nào dưới đây nhận định đúng?",
    options: {
      A: "Nhóm Hoa: Sulfur càng nhiều thì cầu nối –S–S– càng nhiều, mạng càng chặt nên cao su càng cứng, kém đàn hồi.",
      B: "Nhóm Minh: Mẫu Z cứng vì sulfur làm mất toàn bộ liên kết đôi C=C và chuyển cấu hình cis thành cấu hình trans.",
      C: "Nhóm Lan: Mẫu X mềm, dính vì các mạch đã liên kết với nhau thành mạng không gian lỏng lẻo.",
      D: "Nhóm Nam: Mẫu Y đàn hồi tốt vì sulfur làm tăng chiều dài của từng mạch polyisoprene."
    },
    ans: "A"
  },
  {
    id: "m1213_p1_18", num: 18, exam: "1213", topic: "Tổng hợp hữu cơ",
    q: "Coi mẫu Y (2% S) chỉ gồm các mạch isoprene nối với nhau bằng cầu nối –S–S–. Số mắt xích isoprene (C5H8) trung bình ứng với một cầu nối –S–S– là (làm tròn đến hàng đơn vị)",
    options: {
      A: "23.",
      B: "46.",
      C: "92.",
      D: "184."
    },
    ans: "B"
  },

  // ==================== MÃ ĐỀ 1214 ====================
  {
    id: "m1214_p1_1", num: 1, exam: "1214", topic: "Ester - Lipid",
    q: "Ester X có mùi chuối chín, được tạo thành từ acetic acid và isoamyl alcohol (3-methylbutan-1-ol). Công thức của X là",
    options: {
      A: "HCOOCH2CH2CH(CH3)2.",
      B: "CH3COOCH2CH2CH(CH3)2.",
      C: "(CH3)2CHCH2CH2COOCH3.",
      D: "CH3COOCH(CH3)CH2CH2CH3."
    },
    ans: "B"
  },
  {
    id: "m1214_p1_2", num: 2, exam: "1214", topic: "Ester - Lipid",
    q: "Khi điều chế ethyl acetate từ CH3COOH và C2H5OH, người ta dùng H2SO4 đặc và chưng cất dần ester ra khỏi hỗn hợp để tăng hiệu suất phản ứng. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "H2SO4 đặc phản ứng hoàn toàn với ester tạo thêm alcohol, làm tăng lượng alcohol và hiệu suất tạo ester.",
      B: "H2SO4 đặc hút nước và việc chưng cất làm giảm nồng độ ester nên cân bằng chuyển dịch theo chiều thuận.",
      C: "Chưng cất ester làm tăng nồng độ nước trong hỗn hợp nên phản ứng thuận được ưu tiên hơn phản ứng nghịch.",
      D: "H2SO4 đặc và việc chưng cất ester làm tăng hằng số cân bằng của phản ứng ester hóa ở nhiệt độ đã cho."
    },
    ans: "B"
  },
  {
    id: "m1214_p1_3", num: 3, exam: "1214", topic: "Xà phòng - Chất giặt rửa",
    q: "Chất giặt rửa tổng hợp (ví dụ C12H25OSO3Na) vẫn giặt tốt trong nước cứng, còn xà phòng thì giặt kém. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Muối calcium và magnesium của gốc alkyl sulfate tan trong nước nên không tạo kết tủa làm giảm hiệu quả giặt.",
      B: "Chất giặt rửa tổng hợp không phân li trong nước nên không tác dụng được với ion Ca2+ và ion Mg2+.",
      C: "Chất giặt rửa tổng hợp không có phần kị nước nên các ion Ca2+, Mg2+ trong nước cứng không ảnh hưởng đến nó.",
      D: "Ion Ca2+, Mg2+ làm tăng khả năng tạo micelle của chất giặt rửa tổng hợp nhưng làm giảm với xà phòng."
    },
    ans: "A"
  },
  {
    id: "m1214_p1_4", num: 4, exam: "1214", topic: "Carbohydrate",
    q: "Thủy phân hoàn toàn cellulose trong môi trường acid, đun nóng, thu được sản phẩm nào sau đây?",
    options: {
      A: "Maltose.",
      B: "Fructose.",
      C: "Saccharose.",
      D: "Glucose."
    },
    ans: "D"
  },
  {
    id: "m1214_p1_5", num: 5, exam: "1214", topic: "Carbohydrate",
    q: "Trong các loại đường sau, loại có vị ngọt nhất là",
    options: {
      A: "saccharose.",
      B: "fructose.",
      C: "maltose.",
      D: "glucose."
    },
    ans: "B"
  },
  {
    id: "m1214_p1_6", num: 6, exam: "1214", topic: "Amine",
    q: "Công thức phân tử của ethylamine là",
    options: {
      A: "C2H7N.",
      B: "CH5N.",
      C: "C2H6N.",
      D: "C2H5N."
    },
    ans: "A"
  },
  {
    id: "m1214_p1_7", num: 7, exam: "1214", topic: "Amine",
    q: "Trimethylamine (CH3)3N (sôi 3 °C) và propylamine CH3CH2CH2NH2 (sôi 48 °C) có cùng phân tử khối 59. Giải thích nào sau đây phù hợp với sự chênh lệch nhiệt độ sôi?",
    options: {
      A: "Trimethylamine có phân tử khối nhỏ hơn propylamine nên sôi thấp hơn nhiều.",
      B: "Propylamine có N-H nên tạo liên kết hydrogen liên phân tử, trimethylamine thì không.",
      C: "Propylamine có liên kết ion trong phân tử nên các phân tử tương tác với nhau mạnh hơn rõ rệt.",
      D: "Trimethylamine có tính base mạnh hơn propylamine nên các phân tử sôi thấp hơn nhiều."
    },
    ans: "B"
  },
  {
    id: "m1214_p1_8", num: 8, exam: "1214", topic: "Amine",
    q: "Mùi tanh của cá chủ yếu do các amine (như trimethylamine) gây ra. Để khử mùi tanh khi sơ chế cá, người ta thường rửa cá bằng",
    options: {
      A: "nước chanh hoặc giấm.",
      B: "nước muối đặc.",
      C: "dung dịch NaOH loãng.",
      D: "nước vôi trong."
    },
    ans: "A"
  },
  {
    id: "m1214_p1_9", num: 9, exam: "1214", topic: "Amino acid - Peptide",
    q: "Bột ngọt (mì chính) có thành phần chính là muối monosodium của amino acid nào sau đây?",
    options: {
      A: "Aspartic acid.",
      B: "Alanine.",
      C: "Glycine.",
      D: "Glutamic acid."
    },
    ans: "D"
  },
  {
    id: "m1214_p1_10", num: 10, exam: "1214", topic: "Amino acid - Peptide",
    q: "Dipeptide Gly-Ala có công thức cấu tạo nào sau đây?",
    options: {
      A: "H2N-CH2-CO-NH-CH2-COOH.",
      B: "H2N-CH(CH3)-CO-NH-CH2-COOH.",
      C: "H2N-CH2-CO-NH-CH(CH3)-COOH.",
      D: "H2N-CH(CH3)-CO-NH-CH(CH3)-COOH."
    },
    ans: "C"
  },
  {
    id: "m1214_p1_11", num: 11, exam: "1214", topic: "Amino acid - Peptide",
    q: "Dipeptide Gly-Ala không có phản ứng biuret, còn tripeptide Gly-Ala-Gly có phản ứng này. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Tripeptide có tính acid mạnh hơn dipeptide nên hòa tan được Cu(OH)2 tạo dung dịch màu xanh lam.",
      B: "Dipeptide bị thủy phân hoàn toàn khi tiếp xúc với Cu(OH)2 trong môi trường kiềm.",
      C: "Tripeptide có chứa nhóm -CHO trong phân tử còn dipeptide thì không có nhóm này.",
      D: "Tripeptide có hai liên kết peptide nên tạo phức tím với Cu2+ trong kiềm, dipeptide chỉ có một."
    },
    ans: "D"
  },
  {
    id: "m1214_p1_12", num: 12, exam: "1214", topic: "Amino acid - Peptide",
    q: "Đun nóng dipeptide Gly-Ala với dung dịch NaOH dư thu được hai muối sodium của amino acid chứ không phải hai amino acid tự do. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Liên kết peptide bị thủy phân tạo hai amino acid, nhóm -COOH của chúng phản ứng tiếp với NaOH dư.",
      B: "NaOH chỉ phản ứng với nhóm -NH2 của dipeptide tạo muối sodium amide và không hề cắt liên kết peptide.",
      C: "Dipeptide tác dụng với NaOH tạo muối ngay mà không cần nước, đồng thời giải phóng khí NH3.",
      D: "NaOH khử liên kết peptide -CO-NH- thành nhóm -CH2-NH- nên tạo ra các muối sodium của amine."
    },
    ans: "A"
  },
  {
    id: "m1214_p1_13", num: 13, exam: "1214", topic: "Protein - Enzyme",
    q: "Nhiều loại bột giặt có chứa enzyme protease. Những vết bẩn nào sau đây được loại bỏ hiệu quả nhờ thành phần enzyme này?",
    options: {
      A: "Vết nước mắm, vết muối ăn.",
      B: "Vết gỉ sắt, vết vôi vữa.",
      C: "Vết dầu ăn, vết mỡ động vật.",
      D: "Vết máu, vết trứng, vết sữa."
    },
    ans: "D"
  },
  {
    id: "m1214_p1_14", num: 14, exam: "1214", topic: "Polymer",
    q: "Tơ nào sau đây là tơ tổng hợp?",
    options: {
      A: "Tơ tằm tự nhiên.",
      B: "Tơ visco.",
      C: "Tơ nylon-6,6.",
      D: "Bông thiên nhiên."
    },
    ans: "C"
  },
  {
    id: "m1214_p1_15", num: 15, exam: "1214", topic: "Polymer",
    q: "Tơ nylon-6,6 bền với ánh sáng và giặt bình thường, nhưng bị hỏng khi ngâm lâu trong dung dịch acid hoặc kiềm mạnh, đun nóng. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Trong mạch có nhiều nhóm -OH tự do bị acid hoặc kiềm mạnh tách nước làm đứt mạch.",
      B: "Trong mạch có nhiều liên kết đôi C=C dễ bị acid hoặc kiềm mạnh cộng vào làm đứt mạch.",
      C: "Trong mạch có liên kết amide -CO-NH- bị thủy phân khi đun nóng với acid hoặc kiềm.",
      D: "Trong mạch có liên kết glycoside -O- dễ bị thủy phân khi đun nóng với acid hoặc kiềm."
    },
    ans: "C"
  },
  {
    id: "m1214_p1_16", num: 16, exam: "1214", topic: "Polymer",
    q: "Một mẫu tơ nylon-6,6 có phân tử khối trung bình 22 600. Biết mắt xích của nylon-6,6 là -NH[CH2]6NHCO[CH2]4CO- (M = 226). Số mắt xích trung bình trong mỗi phân tử polymer là",
    options: {
      A: "50.",
      B: "100.",
      C: "113.",
      D: "200."
    },
    ans: "B"
  },
  {
    id: "m1214_p1_17", num: 17, exam: "1214", topic: "Tổng hợp hữu cơ",
    q: "Từ kết quả tái chế 22,6 kg nylon-6 thành caprolactam (Mẻ 1: 1,13 kg; Mẻ 2: 9,04 kg; Mẻ 3: 18,08 kg), nhóm nào nhận định đúng?",
    options: {
      A: "Nhóm Hoa: So sánh mẻ 1 với mẻ 3 cho thấy xúc tác làm tăng mạnh lượng caprolactam thu được ở cùng nhiệt độ.",
      B: "Nhóm Lan: Quá trình tái chế nylon-6 thành caprolactam là phản ứng trùng ngưng giải phóng phân tử nước.",
      C: "Nhóm Minh: Khối lượng caprolactam thu được tối đa luôn nhỏ hơn khối lượng nylon-6 đem tái chế vì quá trình tạo ra nước.",
      D: "Nhóm Nam: So sánh mẻ 1 với mẻ 2 cho biết ảnh hưởng của nhiệt độ vì ở mẻ 2 thu được nhiều caprolactam hơn."
    },
    ans: "A"
  },
  {
    id: "m1214_p1_18", num: 18, exam: "1214", topic: "Tổng hợp hữu cơ",
    q: "Hiệu suất của quá trình tái chế ở mẻ 3 (từ 22,6 kg nylon-6 thu được 18,08 kg caprolactam) là",
    options: {
      A: "20%.",
      B: "64%.",
      C: "80%.",
      D: "90%."
    },
    ans: "C"
  },

  // ==================== MÃ ĐỀ 1215 ====================
  {
    id: "m1215_p1_1", num: 1, exam: "1215", topic: "Ester - Lipid",
    q: "Công thức chung của ester no, đơn chức, mạch hở là",
    options: {
      A: "CnH2nO2 (n ≥ 2).",
      B: "CnH2n+2O2 (n ≥ 2).",
      C: "CnH2n-2O2 (n ≥ 3).",
      D: "CnH2nO (n ≥ 1)."
    },
    ans: "A"
  },
  {
    id: "m1215_p1_2", num: 2, exam: "1215", topic: "Ester - Lipid",
    q: "Dầu thực vật (lỏng) được hydro hóa một phần để sản xuất bơ thực vật (margarine) ở dạng rắn hoặc nửa rắn. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "H2 cộng vào nhóm C=O của ester, chuyển nhóm ester thành nhóm alcohol nên chất béo trở nên rắn hơn nhiều.",
      B: "Phản ứng làm tăng số liên kết đôi C=C trong gốc acid béo nên các phân tử chất béo kém linh động hơn.",
      C: "Phản ứng thủy phân ester tạo glycerol làm tăng độ nhớt của dầu nên dầu chuyển sang trạng thái rắn.",
      D: "H2 cộng vào liên kết đôi C=C của gốc acid béo, tạo gốc no có mạch thẳng hơn nên nhiệt độ nóng chảy tăng."
    },
    ans: "D"
  },
  {
    id: "m1215_p1_3", num: 3, exam: "1215", topic: "Xà phòng - Chất giặt rửa",
    q: "Phần kị nước (ưa dầu mỡ) của phân tử chất giặt rửa tổng hợp C12H25OSO3Na là",
    options: {
      A: "nguyên tử oxygen trong nhóm sulfate.",
      B: "nhóm -OSO3-.",
      C: "ion Na+.",
      D: "gốc hydrocarbon C12H25-."
    },
    ans: "D"
  },
  {
    id: "m1215_p1_4", num: 4, exam: "1215", topic: "Carbohydrate",
    q: "Chất nào sau đây có cùng công thức phân tử với glucose?",
    options: {
      A: "Fructose.",
      B: "Maltose.",
      C: "Tinh bột.",
      D: "Saccharose."
    },
    ans: "A"
  },
  {
    id: "m1215_p1_5", num: 5, exam: "1215", topic: "Carbohydrate",
    q: "Thành phần nào sau đây của tinh bột có cấu tạo mạch phân nhánh?",
    options: {
      A: "Glucose (đơn phân).",
      B: "Amylose (mạch thẳng).",
      C: "Amylopectin.",
      D: "Cellulose (mạch thẳng)."
    },
    ans: "C"
  },
  {
    id: "m1215_p1_6", num: 6, exam: "1215", topic: "Amine",
    q: "Amine nào sau đây là amine bậc ba?",
    options: {
      A: "C6H5NH2.",
      B: "(CH3)2NH.",
      C: "CH3NH2.",
      D: "(CH3)3N."
    },
    ans: "D"
  },
  {
    id: "m1215_p1_7", num: 7, exam: "1215", topic: "Amine",
    q: "Ethylamine C2H5NH2 (sôi 17 °C) và dimethylamine (CH3)2NH (sôi 7 °C) là hai đồng phân. Giải thích nào sau đây phù hợp với sự chênh lệch nhiệt độ sôi?",
    options: {
      A: "Dimethylamine có tính base yếu hơn ethylamine nên có nhiệt độ sôi thấp hơn.",
      B: "Ethylamine có phân tử khối lớn hơn dimethylamine nên có nhiệt độ sôi cao hơn hẳn.",
      C: "Dimethylamine là amine bậc ba nên không tạo được liên kết hydrogen với nhau.",
      D: "Ethylamine có 2 liên kết N-H nên tạo nhiều liên kết hydrogen hơn dimethylamine."
    },
    ans: "D"
  },
  {
    id: "m1215_p1_8", num: 8, exam: "1215", topic: "Amine",
    q: "Hexamethylenediamine H2N-[CH2]6-NH2 cùng với adipic acid HOOC-[CH2]4-COOH được dùng để sản xuất nylon-6,6 vì",
    options: {
      A: "hexamethylenediamine bị adipic acid oxi hóa tạo thành nylon-6,6 mà không có sản phẩm phụ.",
      B: "hai chất phản ứng trùng hợp với nhau nhờ sự mở vòng của phân tử adipic acid tạo mạch polymer.",
      C: "mỗi chất có hai nhóm chức, nhóm -NH2 phản ứng với nhóm -COOH của chất kia, tạo mạch và giải phóng H2O.",
      D: "mỗi chất có liên kết đôi C=C nên các phân tử cộng hợp liên tiếp với nhau tạo mạch dài và không có sản phẩm phụ."
    },
    ans: "C"
  },
  {
    id: "m1215_p1_9", num: 9, exam: "1215", topic: "Amino acid - Peptide",
    q: "Phát biểu nào sau đây về amino acid là đúng?",
    options: {
      A: "Amino acid chỉ có tính acid vì phân tử có nhóm -COOH mà không có tính base.",
      B: "Amino acid là chất rắn kết tinh, tan tốt trong nước, nóng chảy cao.",
      C: "Amino acid là chất lỏng, dễ bay hơi, ít tan trong nước ở nhiệt độ thường.",
      D: "Dung dịch amino acid nào cũng có pH = 7 do có cả nhóm -NH2 và -COOH."
    },
    ans: "B"
  },
  {
    id: "m1215_p1_10", num: 10, exam: "1215", topic: "Amino acid - Peptide",
    q: "Cho ba dung dịch cùng nồng độ: glycine (X), glutamic acid (Y), lysine (Z). Thứ tự pH tăng dần là Y < X < Z. Giải thích nào sau đây là phù hợp?",
    options: {
      A: "Y có 2 nhóm -COOH, 1 nhóm -NH2 (acid); X có số nhóm -NH2 bằng số nhóm -COOH (gần trung tính); Z có 2 nhóm -NH2, 1 nhóm -COOH (base).",
      B: "Cả ba amino acid đều có 1 nhóm -NH2 và 1 nhóm -COOH nên pH chỉ khác nhau do độ dài mạch carbon.",
      C: "Y có 2 nhóm -NH2, 1 nhóm -COOH (base); X có số nhóm -NH2 bằng số nhóm -COOH (gần trung tính); Z có 2 nhóm -COOH, 1 nhóm -NH2 (acid).",
      D: "pH của các dung dịch tăng dần theo phân tử khối của amino acid nên glycine có pH nhỏ nhất, lysine có pH lớn nhất."
    },
    ans: "A"
  },
  {
    id: "m1215_p1_11", num: 11, exam: "1215", topic: "Amino acid - Peptide",
    q: "Cho ba dung dịch cùng nồng độ: glycine (X), glutamic acid (Y), lysine (Z). Thứ tự pH tăng dần của các dung dịch là",
    options: {
      A: "Z < X < Y.",
      B: "X < Y < Z.",
      C: "Y < Z < X.",
      D: "Y < X < Z."
    },
    ans: "D"
  },
  {
    id: "m1215_p1_12", num: 12, exam: "1215", topic: "Amino acid - Peptide",
    q: "Thủy phân hoàn toàn tripeptide Ala-Gly-Val trong dung dịch HCl dư, đun nóng, thu được sản phẩm nào sau đây?",
    options: {
      A: "Các amino acid H2N-CH(CH3)-COOH, H2N-CH2-COOH và H2N-CH(CH(CH3)2)-COOH.",
      B: "Muối ClH3N-CH(CH3)-COOH, ClH3N-CH2-COOH và ClH3N-CH(CH(CH3)2)-COOH.",
      C: "Hỗn hợp các dipeptide Ala-Gly và Gly-Val.",
      D: "Muối sodium của ba amino acid tương ứng."
    },
    ans: "B"
  },
  {
    id: "m1215_p1_13", num: 13, exam: "1215", topic: "Protein - Enzyme",
    q: "Khi nấu riêu cua, phần gạch cua (protein) nổi lên thành từng mảng khi nước canh được đun nóng. Hiện tượng này là do",
    options: {
      A: "protein phản ứng với muối ăn tạo ester.",
      B: "protein bị thủy phân thành amino acid tan trong nước.",
      C: "protein bị đông tụ do nhiệt.",
      D: "protein bị oxi hóa bởi oxygen không khí."
    },
    ans: "C"
  },
  {
    id: "m1215_p1_14", num: 14, exam: "1215", topic: "Polymer",
    q: "Tơ nào sau đây thuộc loại tơ bán tổng hợp (tơ nhân tạo)?",
    options: {
      A: "Tơ tằm.",
      B: "Tơ visco.",
      C: "Tơ nylon-6.",
      D: "Tơ nitron."
    },
    ans: "B"
  },
  {
    id: "m1215_p1_15", num: 15, exam: "1215", topic: "Polymer",
    q: "Polyethylene (PE) và poly(vinyl chloride) (PVC) đều thuộc loại",
    options: {
      A: "polymer nhiệt dẻo.",
      B: "polymer có cấu trúc mạng không gian.",
      C: "polymer thiên nhiên.",
      D: "polymer nhiệt rắn."
    },
    ans: "A"
  },
  {
    id: "m1215_p1_16", num: 16, exam: "1215", topic: "Polymer",
    q: "Polymer không có nhiệt độ nóng chảy xác định mà hóa mềm trong một khoảng nhiệt độ. Nguyên nhân chủ yếu là",
    options: {
      A: "polymer là hợp chất ion nên có tính chất khác với hợp chất cộng hóa trị.",
      B: "polymer là hỗn hợp các phân tử có hệ số polymer hóa n khác nhau.",
      C: "polymer có phân tử khối rất lớn nên không thể nóng chảy.",
      D: "polymer chỉ gồm một loại phân tử có n xác định nhưng bị phân hủy khi đun."
    },
    ans: "B"
  },
  {
    id: "m1215_p1_17", num: 17, exam: "1215", topic: "Tổng hợp hữu cơ",
    q: "Bốn nhóm học sinh rút ra nhận định về cellulose nitrate. Nhóm nào dưới đây nhận định đúng?",
    options: {
      A: "Nhóm Nam: Cellulose nitrate là polymer tổng hợp vì được tạo thành từ cellulose và HNO3 bằng phản ứng trùng ngưng.",
      B: "Nhóm Lan: Loại có x = 3 có phần trăm N về khối lượng nhỏ hơn loại có x = 2 vì phân tử khối của loại x = 3 lớn hơn.",
      C: "Nhóm Hoa: Phản ứng là ester hóa nhóm -OH; H2SO4 đặc vừa xúc tác vừa hút nước nên giúp tăng số nhóm -ONO2.",
      D: "Nhóm Minh: Phản ứng làm đứt liên kết glycoside nên mạch cellulose bị cắt thành các phân tử glucose nitrate nhỏ."
    },
    ans: "C"
  },
  {
    id: "m1215_p1_18", num: 18, exam: "1215", topic: "Tổng hợp hữu cơ",
    q: "Một mẫu cellulose nitrate [C6H7O2(OH)3-x(ONO2)x]n chứa 12,75% nitrogen về khối lượng. Giá trị trung bình của x là (N = 14)",
    options: {
      A: "2,0.",
      B: "2,5.",
      C: "2,7.",
      D: "3,0."
    },
    ans: "B"
  }
];

const PART2_QUESTIONS = [
  // ==================== MÃ ĐỀ 1211 ====================
  {
    id: "m1211_p2_1", num: 1, exam: "1211", topic: "Carbohydrate",
    q: "Trong dung dịch, glucose và fructose đều tồn tại cả dạng mạch hở và dạng mạch vòng; saccharose được tạo bởi một đơn vị α-glucose và một đơn vị β-fructose liên kết qua hai nhóm -OH hemiacetal và hemiketal.",
    statements: [
      { key: "a", text: "Saccharose được tạo từ một đơn vị α-glucose và một đơn vị β-fructose.", ans: true },
      { key: "b", text: "Glucose và fructose đều thuộc loại monosaccharide vì chúng không bị thủy phân.", ans: true },
      { key: "c", text: "Saccharose vẫn có dạng mạch hở trong dung dịch vì còn nhóm -OH hemiacetal tự do của đơn vị glucose.", ans: false },
      { key: "d", text: "Dung dịch saccharose hòa tan được Cu(OH)2 ở nhiệt độ thường vì phân tử có nhiều nhóm -OH liền kề.", ans: true }
    ]
  },
  {
    id: "m1211_p2_2", num: 2, exam: "1211", topic: "Amine - Amino acid",
    q: "Cho các dung dịch có cùng nồng độ 0,1 M: methylamine (X), aniline (Y), glycine (Z), glutamic acid (T).",
    statements: [
      { key: "a", text: "Dung dịch X làm quỳ tím chuyển sang màu xanh.", ans: true },
      { key: "b", text: "Dung dịch Y làm quỳ tím chuyển sang màu xanh do aniline có tính base.", ans: false },
      { key: "c", text: "Dung dịch Z hầu như không làm đổi màu quỳ tím, còn dung dịch T làm quỳ tím chuyển sang màu đỏ.", ans: true },
      { key: "d", text: "Nhỏ nước bromine vào X cũng thu được kết tủa trắng như khi nhỏ vào Y.", ans: false }
    ]
  },
  {
    id: "m1211_p2_3", num: 3, exam: "1211", topic: "Polymer",
    q: "Poly(ethylene terephthalate) (PET) được dùng làm chai nước giải khát, điều chế từ terephthalic acid và ethylene glycol.",
    statements: [
      { key: "a", text: "PET thuộc loại polyester.", ans: true },
      { key: "b", text: "PET được điều chế bằng phản ứng trùng hợp.", ans: false },
      { key: "c", text: "Mỗi monomer dùng để điều chế PET đều có hai nhóm chức.", ans: true },
      { key: "d", text: "Đun nóng PET với dung dịch NaOH dư, thu được muối disodium terephthalate và ethylene glycol.", ans: true }
    ]
  },
  {
    id: "m1211_p2_4", num: 4, exam: "1211", topic: "Tổng hợp hữu cơ",
    q: "Từ tinh bột điều chế ethyl acetate qua 3 giai đoạn: (1) thủy phân (H = 80%), (2) lên men ethanol (H = 80%), (3) ester hóa (H = 60%).",
    statements: [
      { key: "a", text: "Giai đoạn (1) là phản ứng thủy phân.", ans: true },
      { key: "b", text: "Giai đoạn (2) là phản ứng tách nước tạo ethanol.", ans: false },
      { key: "c", text: "Để khảo sát ảnh hưởng của lượng H2SO4 đặc đến hiệu suất giai đoạn (3), cần giữ nguyên nhiệt độ, thời gian và thể tích ethanol, acetic acid.", ans: true },
      { key: "d", text: "Từ 16,2 kg tinh bột (tính theo mắt xích C6H10O5), khối lượng ethyl acetate thu được là 6,76 kg.", ans: false }
    ]
  },

  // ==================== MÃ ĐỀ 1212 ====================
  {
    id: "m1212_p2_1", num: 1, exam: "1212", topic: "Carbohydrate",
    q: "Tinh bột và cellulose đều là polysaccharide có công thức chung (C6H10O5)n.",
    statements: [
      { key: "a", text: "Tinh bột gồm hai thành phần là amylose và amylopectin.", ans: true },
      { key: "b", text: "Tinh bột và cellulose là đồng phân của nhau vì có cùng công thức (C6H10O5)n.", ans: false },
      { key: "c", text: "Cho cellulose tác dụng với hỗn hợp HNO3 đặc và H2SO4 đặc có thể thu được cellulose trinitrate.", ans: true },
      { key: "d", text: "Khi đun nóng hỗn hợp hồ tinh bột và iodine, màu xanh tím biến mất vì tinh bột bị thủy phân hoàn toàn.", ans: false }
    ]
  },
  {
    id: "m1212_p2_2", num: 2, exam: "1212", topic: "Amine - Amino acid",
    q: "Xét phổ IR của ethylamine (X), trimethylamine (Y), acetic acid (Z) và alanine (T, dạng phân tử).",
    statements: [
      { key: "a", text: "Phổ IR của X có tín hiệu hấp thụ trong vùng 3300–3000 cm-1.", ans: true },
      { key: "b", text: "Phổ IR của Y không có tín hiệu hấp thụ trong vùng 3300–3000 cm-1 vì phân tử Y không có liên kết N-H.", ans: true },
      { key: "c", text: "Phổ IR của Z chỉ có tín hiệu hấp thụ của liên kết C=O mà không có tín hiệu của liên kết O-H.", ans: false },
      { key: "d", text: "Phổ IR của T có đủ tín hiệu hấp thụ của các liên kết N-H, O-H và C=O.", ans: true }
    ]
  },
  {
    id: "m1212_p2_3", num: 3, exam: "1212", topic: "Polymer",
    q: "Tơ nylon-6,6 được điều chế từ adipic acid và hexamethylenediamine.",
    statements: [
      { key: "a", text: "Tơ nylon-6,6 thuộc loại polyamide.", ans: true },
      { key: "b", text: "Tơ nylon-6,6 được điều chế bằng phản ứng trùng hợp hai monomer trên.", ans: false },
      { key: "c", text: "Trong mỗi mắt xích của nylon-6,6 có hai liên kết amide -CO-NH-.", ans: true },
      { key: "d", text: "Tơ nylon-6,6 kém bền trong dung dịch acid và dung dịch kiềm nóng vì liên kết amide bị thủy phân.", ans: true }
    ]
  },
  {
    id: "m1212_p2_4", num: 4, exam: "1212", topic: "Ester - Lipid",
    q: "Đun hồi lưu 8,80 g isoamyl alcohol (M = 88) với lượng dư acetic acid và vài giọt H2SO4 đặc, rửa bằng NaHCO3 loãng, lạnh, chưng cất thu được 9,10 g isoamyl acetate (M = 130).",
    statements: [
      { key: "a", text: "Phản ứng giữa isoamyl alcohol và acetic acid là phản ứng ester hóa, thuận nghịch.", ans: true },
      { key: "b", text: "Đun hồi lưu để các chất bay hơi được ngưng tụ và chảy trở lại bình phản ứng.", ans: true },
      { key: "c", text: "Sau phản ứng, có thể dùng dung dịch NaOH đặc đun nóng để loại acetic acid dư mà không ảnh hưởng đến lượng ester.", ans: false },
      { key: "d", text: "Hiệu suất của phản ứng tính theo isoamyl alcohol là 70%.", ans: true }
    ]
  },

  // ==================== MÃ ĐỀ 1213 ====================
  {
    id: "m1213_p2_1", num: 1, exam: "1213", topic: "Carbohydrate",
    q: "Glucose và fructose là hai monosaccharide phổ biến; glucose tồn tại ở dạng mạch hở và dạng vòng α, β.",
    statements: [
      { key: "a", text: "Glucose mạch hở có 6 nhóm -OH.", ans: false },
      { key: "b", text: "Trong dung dịch, glucose tồn tại chủ yếu ở dạng vòng α và β.", ans: true },
      { key: "c", text: "Dung dịch glucose hòa tan được Cu(OH)2 ở nhiệt độ thường vì có nhiều nhóm -OH liền kề.", ans: true },
      { key: "d", text: "Có thể truyền tĩnh mạch dung dịch saccharose 5% thay cho dung dịch glucose 5% vì saccharose được hấp thụ trực tiếp vào máu.", ans: false }
    ]
  },
  {
    id: "m1213_p2_2", num: 2, exam: "1213", topic: "Amine",
    q: "Aniline là chất lỏng không màu, độc, để lâu trong không khí bị oxi hóa nên có màu nâu, ít tan trong nước.",
    statements: [
      { key: "a", text: "Aniline là amine thơm bậc một.", ans: true },
      { key: "b", text: "Dung dịch methylamine làm phenolphthalein chuyển sang màu hồng.", ans: true },
      { key: "c", text: "Aniline tan hết trong dung dịch HCl loãng; thêm tiếp dung dịch NaOH dư vào thì dung dịch bị vẩn đục.", ans: true },
      { key: "d", text: "Để rửa ống nghiệm dính aniline nên dùng dung dịch NaOH loãng vì aniline phản ứng với NaOH tạo muối tan.", ans: false }
    ]
  },
  {
    id: "m1213_p2_3", num: 3, exam: "1213", topic: "Polymer",
    q: "Một số polymer thông dụng: PVC (X), cao su thiên nhiên (Y), tơ nitron (Z), bakelite (T).",
    statements: [
      { key: "a", text: "X được điều chế bằng phản ứng trùng hợp vinyl chloride.", ans: true },
      { key: "b", text: "Y là polymer của isoprene có cấu hình trans ở các liên kết đôi trong mạch.", ans: false },
      { key: "c", text: "Z được điều chế bằng phản ứng trùng hợp acrylonitrile.", ans: true },
      { key: "d", text: "Không nên đốt rác thải chứa X ngoài trời vì khi cháy sinh ra khí HCl độc.", ans: true }
    ]
  },
  {
    id: "m1213_p2_4", num: 4, exam: "1213", topic: "Ester - Lipid",
    q: "Biodiesel được sản xuất từ dầu thực vật bằng phản ứng trao đổi ester với CH3OH (xúc tác NaOH, 60 °C).",
    statements: [
      { key: "a", text: "Biodiesel là hỗn hợp các ester của acid béo với methanol.", ans: true },
      { key: "b", text: "Glycerol là sản phẩm phụ của quá trình sản xuất biodiesel.", ans: true },
      { key: "c", text: "Có thể dùng trực tiếp dầu ăn đã qua sử dụng, chứa nhiều nước và acid béo tự do, mà không cần xử lý trước.", ans: false },
      { key: "d", text: "Từ 8,84 kg triolein (M = 884) với lượng dư methanol, hiệu suất 90%, thu được 8,88 kg methyl oleate (M = 296).", ans: false }
    ]
  },

  // ==================== MÃ ĐỀ 1214 ====================
  {
    id: "m1214_p2_1", num: 1, exam: "1214", topic: "Carbohydrate",
    q: "Maltose và saccharose là hai disaccharide có cùng công thức phân tử C12H22O11.",
    statements: [
      { key: "a", text: "Maltose là disaccharide tạo từ hai đơn vị glucose.", ans: true },
      { key: "b", text: "Saccharose có tham gia phản ứng tráng bạc.", ans: false },
      { key: "c", text: "Dùng thuốc thử Tollens (đun nóng nhẹ) có thể phân biệt dung dịch maltose với dung dịch saccharose.", ans: true },
      { key: "d", text: "Đun nóng dung dịch saccharose có acid, trung hòa acid rồi cho tác dụng với thuốc thử Tollens thì thu được kết tủa bạc.", ans: true }
    ]
  },
  {
    id: "m1214_p2_2", num: 2, exam: "1214", topic: "Amino acid - Peptide",
    q: "Aspartame là chất tạo ngọt nhân tạo (M = 294).",
    statements: [
      { key: "a", text: "Trong phân tử aspartame có một nhóm ester.", ans: true },
      { key: "b", text: "Phân tử aspartame có hai liên kết peptide.", ans: false },
      { key: "c", text: "Thủy phân hoàn toàn 1 mol aspartame trong dung dịch NaOH dư cần 3 mol NaOH.", ans: true },
      { key: "d", text: "Có thể dùng aspartame để nấu ăn ở nhiệt độ cao trong thời gian dài vì liên kết peptide và ester không bị thủy phân.", ans: false }
    ]
  },
  {
    id: "m1214_p2_3", num: 3, exam: "1214", topic: "Polymer",
    q: "Cao su thiên nhiên, cao su buna-S và cao su lưu hóa là các loại cao su thông dụng.",
    statements: [
      { key: "a", text: "Cao su buna-S được điều chế bằng phản ứng đồng trùng hợp buta-1,3-diene và styrene.", ans: true },
      { key: "b", text: "Cao su thiên nhiên dễ tan trong nước nên không dùng làm lốp xe.", ans: false },
      { key: "c", text: "Khi lưu hóa, các mạch cao su được nối với nhau bằng cầu nối –S–S–.", ans: true },
      { key: "d", text: "Cao su có hàm lượng lưu huỳnh càng nhiều (như ebonit) thì càng cứng và kém đàn hồi.", ans: true }
    ]
  },
  {
    id: "m1214_p2_4", num: 4, exam: "1214", topic: "Xà phòng - Chất giặt rửa",
    q: "Xà phòng được sản xuất bằng cách đun nóng chất béo với dung dịch NaOH (có thêm ethanol), sau đó thêm dung dịch NaCl bão hòa.",
    statements: [
      { key: "a", text: "Phản ứng xà phòng hóa chất béo là phản ứng thuận nghịch.", ans: false },
      { key: "b", text: "Thêm dung dịch NaCl bão hòa làm xà phòng tách ra khỏi hỗn hợp và nổi lên trên.", ans: true },
      { key: "c", text: "Ethanol có tác dụng hòa tan chất béo, làm phản ứng xảy ra nhanh hơn.", ans: true },
      { key: "d", text: "Từ 17,8 kg tristearin (M = 890) với hiệu suất 80%, thu được 14,69 kg sodium stearate (M = 306).", ans: true }
    ]
  },

  // ==================== MÃ ĐỀ 1215 ====================
  {
    id: "m1215_p2_1", num: 1, exam: "1215", topic: "Carbohydrate",
    q: "Thủy phân tinh bột bằng dung dịch H2SO4 loãng đun nóng, sau đó chia dung dịch thành hai phần để thử với thuốc thử Tollens.",
    statements: [
      { key: "a", text: "Sản phẩm thủy phân hoàn toàn tinh bột trong môi trường acid là glucose.", ans: true },
      { key: "b", text: "Sau khi thủy phân hoàn toàn, dung dịch không còn tạo màu xanh tím với iodine.", ans: true },
      { key: "c", text: "Phần dung dịch chưa trung hòa acid, thêm thuốc thử Tollens không thu được lớp bạc sáng vì môi trường acid làm phức bạc-ammonia bị phá hủy.", ans: true },
      { key: "d", text: "Nếu thay tinh bột bằng saccharose (có trung hòa acid), kết quả tráng bạc sẽ khác với dung dịch thủy phân tinh bột.", ans: false }
    ]
  },
  {
    id: "m1215_p2_2", num: 2, exam: "1215", topic: "Protein - Enzyme",
    q: "Lòng trắng trứng là dung dịch chứa protein (albumin).",
    statements: [
      { key: "a", text: "Mọi protein khi thủy phân hoàn toàn chỉ thu được α-amino acid.", ans: false },
      { key: "b", text: "Lòng trắng trứng phản ứng với Cu(OH)2 trong môi trường kiềm tạo phức màu tím.", ans: true },
      { key: "c", text: "Khi đun nóng lòng trắng trứng, protein bị đông tụ nhưng không tạo ra amino acid.", ans: true },
      { key: "d", text: "Enzyme amylase vẫn xúc tác tốt hơn ở 100 °C so với 37 °C vì nhiệt độ cao làm tăng tốc độ phản ứng.", ans: false }
    ]
  },
  {
    id: "m1215_p2_3", num: 3, exam: "1215", topic: "Polymer",
    q: "Trùng hợp acrylonitrile thu được polymer X (tơ nitron); trùng hợp vinyl chloride thu được polymer Y.",
    statements: [
      { key: "a", text: "Polymer X được dùng làm tơ tổng hợp còn polymer Y được dùng làm chất dẻo.", ans: true },
      { key: "b", text: "Tên gọi của polymer X là polyacrylonitrile.", ans: true },
      { key: "c", text: "Số liên kết π trong một mắt xích của X nhiều hơn số liên kết π trong một phân tử acrylonitrile.", ans: false },
      { key: "d", text: "Giống acrylonitrile, vinyl chloride tham gia được phản ứng trùng hợp vì trong phân tử có liên kết đôi C=C.", ans: true }
    ]
  },
  {
    id: "m1215_p2_4", num: 4, exam: "1215", topic: "Ester - Lipid",
    q: "Hydro hóa hoàn toàn triolein (C17H33COO)3C3H5 thành tristearin, sau đó xà phòng hóa thu được sodium stearate và glycerol.",
    statements: [
      { key: "a", text: "Hydro hóa làm chất béo lỏng chuyển thành chất béo rắn hơn.", ans: true },
      { key: "b", text: "Phản ứng hydro hóa triolein là phản ứng cộng H2 vào các liên kết C=C của gốc oleate.", ans: true },
      { key: "c", text: "Một mol triolein cộng tối đa 6 mol H2 vì phân tử có 3 liên kết C=C và 3 nhóm C=O.", ans: false },
      { key: "d", text: "Từ 8,84 kg triolein (M = 884), hiệu suất mỗi giai đoạn hydro hóa và xà phòng hóa đều là 90%, thu được 7,44 kg sodium stearate (M = 306).", ans: true }
    ]
  }
];