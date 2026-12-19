/**
 * GDH Studio — Quick Reference Tables & Statutory Knowledge Base
 * Verified against Luật Giáo dục 2019 (43/2019/QH14), Luật sửa đổi 2025 (123/2025/QH15),
 * Nghị quyết 29-NQ/TW (2013), Nghị quyết 88/2014/QH13, TT 32/2018, TT 32/2020,
 * TT 20/2018, TT 27/2020 & TT 22/2021.
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {};

  window.GDH_DATA.reference = {
    hdtnRatios: {
      title: "Tỷ trọng 4 mạch nội dung HĐTN / HĐTN-HN (Thông tư 32/2018/TT-BGDĐT)",
      note: "Tổng thời lượng: 105 tiết/năm học (3 tiết/tuần × 35 tuần thực học).",
      strands: [
        { key: "self", label: "Hướng vào bản thân", short: "Bản thân", color: "#2563eb", desc: "Khám phá bản thân, rèn luyện thói quen, quản lí cảm xúc, tài chính cá nhân, tư duy phản biện, trưởng thành." },
        { key: "social", label: "Hướng đến xã hội", short: "Xã hội", color: "#059669", desc: "Chăm sóc gia đình, xây dựng quan hệ thầy cô–bạn bè, thu hút bạn tham gia hoạt động chung, cộng đồng." },
        { key: "nature", label: "Hướng đến tự nhiên", short: "Tự nhiên", color: "#d97706", desc: "Khám phá cảnh quan thiên nhiên, bảo vệ môi trường tự nhiên, ứng phó biến đổi khí hậu." },
        { key: "career", label: "Hướng nghiệp", short: "Hướng nghiệp", color: "#7c3aed", desc: "Tìm hiểu nghề nghiệp, rèn phẩm chất/năng lực nghề, lập kế hoạch học tập & chọn nghề tương lai." }
      ],
      levels: [
        { id: "primary", label: "Tiểu học (Lớp 1–5)", values: { self: 60, social: 20, nature: 10, career: 10 } },
        { id: "thcs", label: "THCS (Lớp 6–9)", values: { self: 40, social: 25, nature: 15, career: 20 } },
        { id: "thpt", label: "THPT (Lớp 10–12)", values: { self: 30, social: 25, nature: 15, career: 30 } }
      ]
    },

    qualitiesAndCompetencies: {
      qualities: [
        { name: "Yêu nước", desc: "Yêu thiên nhiên, truyền thống lịch sử, văn hóa dân tộc; tích cực học tập góp phần xây dựng, bảo vệ Tổ quốc." },
        { name: "Nhân ái", desc: "Yêu quý mọi người, tôn trọng sự khác biệt, cảm thông và giúp đỡ người khác." },
        { name: "Chăm chỉ", desc: "Ham học, kiên trì trong học tập và lao động; tích cực tham gia việc gia đình, trường lớp." },
        { name: "Trung thực", desc: "Thật thà, ngay thẳng trong học tập, lao động và sinh hoạt; dũng cảm nhận lỗi." },
        { name: "Trách nhiệm", desc: "Có trách nhiệm với bản thân, gia đình, nhà trường, xã hội và môi trường tự nhiên." }
      ],
      generalCompetencies: [
        { name: "Tự chủ và tự học", desc: "Biết tự quản lí bản thân, đặt mục tiêu học tập, tự điều chỉnh cách học và học tập suốt đời." },
        { name: "Giao tiếp và hợp tác", desc: "Lắng nghe, diễn đạt hiệu quả, làm việc nhóm, chia sẻ trách nhiệm trong tập thể." },
        { name: "Giải quyết vấn đề và sáng tạo", desc: "Nhận diện vấn đề, đề xuất giả thuyết, lựa chọn giải pháp mới mẻ, hiệu quả." }
      ],
      specificCompetencies: [
        "Ngôn ngữ", "Tính toán", "Khoa học", "Công nghệ", "Tin học", "Thẩm mĩ", "Thể chất"
      ]
    },

    laws: [
      {
        code: "Luật GD 2019 (43/2019/QH14)",
        year: "2019",
        badge: "Nền tảng đề thi",
        summary: "Điều 3: Nền GD XHCN có tính nhân dân, dân tộc, khoa học, hiện đại, lấy CN Mác–Lênin và TT Hồ Chí Minh làm nền tảng; nguyên lí: học đi đôi với hành, lí luận gắn thực tiễn, nhà trường kết hợp gia đình & xã hội. Điều 4: Chính quy & Thường xuyên. Điều 27–28: Mục tiêu GDPT; Tiểu học 5 năm (6t), THCS 4 năm (11t), THPT 3 năm (15t). Điều 67: 4 tiêu chuẩn nhà giáo. Điều 69–70: Nhiệm vụ & Quyền nhà giáo."
      },
      {
        code: "Luật GD sửa đổi 2025 (123/2025/QH15)",
        year: "2025 (HL 01/01/2026)",
        badge: "Cập nhật mới nhất",
        summary: "Bổ sung văn bằng/chứng chỉ số; hết THCS xác nhận hoàn thành chương trình trong học bạ (thay vì cấp bằng tốt nghiệp THCS như Luật 2019); GD nghề nghiệp gồm sơ cấp, trung học nghề, trung cấp, cao đẳng; phổ cập mầm non 3–6 tuổi. Đồng bộ với Luật Nhà giáo 2025."
      },
      {
        code: "Nghị quyết 29-NQ/TW",
        year: "04/11/2013",
        badge: "Đường lối",
        summary: "Về đổi mới căn bản, toàn diện giáo dục và đào tạo đáp ứng yêu cầu CNH, HĐH trong điều kiện kinh tế thị trường định hướng XHCN và hội nhập quốc tế. (Lưu ý bẫy ngày: 04/11/2013, không phải 07/11)."
      },
      {
        code: "Nghị quyết 88/2014/QH13",
        year: "28/11/2014",
        badge: "Đổi mới CT-SGK",
        summary: "Chuyển nền giáo dục nặng về truyền thụ kiến thức sang nền giáo dục phát triển toàn diện cả về phẩm chất và năng lực, hài hòa đức, trí, thể, mỹ và phát huy tốt nhất tiềm năng mỗi học sinh. (Chú ý: đề cũ K49 ghi nhầm 88/2013/QH13, số đúng là 88/2014/QH13)."
      },
      {
        code: "Thông tư 32/2018/TT-BGDĐT",
        year: "2018",
        badge: "CT GDPT 2018",
        summary: "Ban hành CT GDPT mới: 2 giai đoạn (Cơ bản: lớp 1–9; Định hướng nghề nghiệp: lớp 10–12). Thực học 35 tuần/năm. 5 phẩm chất + 3 năng lực chung + 7 năng lực đặc thù. HĐTN (Tiểu học) & HĐTN-HN (THCS, THPT) bắt buộc, 105 tiết/năm."
      },
      {
        code: "Thông tư 32/2020/TT-BGDĐT",
        year: "2020",
        badge: "Điều lệ THCS/THPT",
        summary: "Điều 10 Hội đồng trường công lập: số lẻ từ 7–15 thành viên (nhiệm kỳ 5 năm), gồm Bí thư cấp ủy, Hiệu trưởng, Công đoàn, Đoàn TN, đại diện tổ CM, tổ VP, chính quyền địa phương, cha mẹ HS, HS. Quy định rõ nhiệm vụ & quyền hạn GV, GVCN (Điều 27–29)."
      },
      {
        code: "Thông tư 20/2018/TT-BGDĐT",
        year: "2018",
        badge: "Chuẩn NNGV",
        summary: "5 tiêu chuẩn, 15 tiêu chí: (1) Phẩm chất nhà giáo; (2) Phát triển chuyên môn, nghiệp vụ; (3) Xây dựng môi trường giáo dục; (4) Phát triển mối quan hệ nhà trường–gia đình–xã hội; (5) Sử dụng ngoại ngữ/tiếng dân tộc & CNTT."
      },
      {
        code: "Thông tư 27/2020 & 22/2021",
        year: "2020–2021",
        badge: "Đánh giá HS",
        summary: "Tiểu học: TT 27/2020/TT-BGDĐT (Điều 16: 4 trách nhiệm GVCN). THCS & THPT: TT 22/2021/TT-BGDĐT (Điều 20: trách nhiệm GVCN về đánh giá rèn luyện, xác nhận sửa điểm, tổng hợp học bạ, thông báo riêng cho cha mẹ HS). Bẫy đề thi hay tráo số TT 27/2020 sang THCS!"
      }
    ],

    comparisons: [
      {
        title: "1. Mục đích giáo dục vs Mục tiêu giáo dục",
        cols: ["Tiêu chí", "Mục đích giáo dục (Vĩ mô)", "Mục tiêu giáo dục (Vi mô)"],
        rows: [
          ["Phạm vi", "Mô hình nhân cách đáp ứng yêu cầu XH trong một giai đoạn lịch sử", "Cụ thể hóa mục đích ở từng cấp học, bậc học, ngành học, bài học"],
          ["Ví dụ", "Nâng cao dân trí – Đào tạo nhân lực – Bồi dưỡng nhân tài", "Mục tiêu mầm non, tiểu học, THCS, THPT, mục tiêu tiết dạy"],
          ["Quan hệ", "Mục đích bao hàm mục tiêu; định hướng chiến lược", "Thực hiện mục tiêu giúp đạt mục đích tổng thể"]
        ]
      },
      {
        title: "2. Giáo dục (nghĩa rộng) vs Giáo dục (nghĩa hẹp) vs Dạy học",
        cols: ["Khái niệm", "Nội hàm cốt lõi", "Chức năng trội"],
        rows: [
          ["GD nghĩa rộng (tổng thể)", "Tổ chức có mục đích, hệ thống thông qua dạy học & GD nghĩa hẹp", "Hình thành toàn vẹn nhân cách"],
          ["GD nghĩa hẹp", "Hình thành quan điểm, niềm tin, phẩm chất đạo đức, thẩm mỹ, lao động, thể chất", "Rèn phẩm chất, thái độ, thói quen hành vi"],
          ["Dạy học", "Tương tác GV (chủ đạo) – HS (tự giác, tích cực) lĩnh hội KH, KN, KX", "Truyền thụ & lĩnh hội tri thức KH, năng lực trí tuệ"]
        ]
      },
      {
        title: "3. 3 Chức năng xã hội của Giáo dục",
        cols: ["Chức năng", "Từ khóa nhận diện nhanh", "Ví dụ hay thi"],
        rows: [
          ["Kinh tế – sản xuất", "Nhân lực, tái sản xuất sức lao động, năng suất, đào tạo lại", "Công nhân xưởng may học kỹ năng → áo nhiều & đẹp hơn"],
          ["Chính trị – tư tưởng", "Giai cấp cầm quyền, đường lối, Mác–Lênin, TT Hồ Chí Minh", "Điều 3 Luật GD 2019; tuyên truyền bảo vệ chế độ"],
          ["Văn hóa – xã hội", "Dân trí, truyền thống, giá trị văn hóa, xóa mù chữ, cấu trúc XH", "Bình dân học vụ 1945 (2,5 triệu người biết đọc); gói bánh chưng"]
        ]
      },
      {
        title: "4. 4 Loại hình tổ chức HĐTN-HN (CT 2018)",
        cols: ["Loại hình", "Tính chất", "Đặc trưng chính"],
        rows: [
          ["Sinh hoạt dưới cờ", "Bắt buộc", "Toàn trường, gắn chủ đề tháng/tuần, giáo dục truyền thống"],
          ["HĐGD theo chủ đề", "Bắt buộc", "Gồm 2 dạng: thường xuyên & định kỳ theo mạch nội dung"],
          ["Sinh hoạt lớp", "Bắt buộc", "GVCN phụ trách chính, kết hợp tổng kết hành chính + HĐTN"],
          ["Hoạt động Câu lạc bộ", "Tự chọn (không bắt buộc)", "Phát triển năng khiếu đặc biệt, chia sẻ sở thích & kinh nghiệm"]
        ]
      },
      {
        title: "5. 4 Nhóm phương thức tổ chức HĐTN-HN",
        cols: ["Nhóm phương thức", "Mục tiêu", "Ví dụ phương pháp cụ thể"],
        rows: [
          ["Khám phá", "Tiếp xúc tự nhiên, đời sống, nghề nghiệp", "Tham quan, dã ngoại, thực địa, cắm trại, khảo sát"],
          ["Thể nghiệm, tương tác", "Giao lưu, đóng vai, thể nghiệm cảm xúc", "Diễn đàn, giao lưu, hội thảo, hội thi, trò chơi, sân khấu tương tác"],
          ["Cống hiến", "Đóng góp giá trị thiết thực cho cộng đồng", "Tình nguyện, nhân đạo, lao động công ích, tuyên truyền"],
          ["Nghiên cứu", "Giải quyết vấn đề khoa học, phân hóa", "Đề tài nghiên cứu, dự án (Project), khảo sát phân tích"]
        ]
      },
      {
        title: "6. Phương pháp & Công cụ đánh giá HĐTN-HN",
        cols: ["Phương pháp đánh giá", "Công cụ ĐÚNG", "Hay bị gài KHÔNG thuộc"],
        rows: [
          ["Quan sát", "Thang đo, Bảng kiểm, Phiếu ghi chép (nhật ký quan sát)", "Các phương tiện minh chứng / sản phẩm"],
          ["Trao đổi ý kiến các bên", "Bảng khảo sát, Thang đo, Phiếu đánh giá theo tiêu chí", "Hồ sơ học tập"],
          ["Đánh giá sản phẩm HS", "Thang đánh giá, Bảng kiểm, Phiếu đánh giá, Hồ sơ học tập", "Bảng khảo sát"],
          ["Trắc nghiệm (kiểm tra viết)", "Câu hỏi trắc nghiệm khách quan, Tự luận ngắn, Bảng KWLH", "Phiếu ghi chép quan sát"]
        ]
      },
      {
        title: "7. Mục tiêu các cấp học theo Điều 28 Luật GD 2019 & TT 32/2018",
        cols: ["Cấp học", "Thời gian & Tuổi", "Từ khóa mục tiêu"],
        rows: [
          ["Mầm non", "Nhà trẻ + Mẫu giáo", "Hình thành những yếu tố đầu tiên của nhân cách"],
          ["Tiểu học", "5 năm (vào lớp 1: 6 tuổi)", "Cơ sở ban đầu cho sự phát triển đúng đắn, lâu dài"],
          ["THCS", "4 năm (vào lớp 6: 11 tuổi)", "Học vấn cơ sở + hiểu biết ban đầu về kĩ thuật & hướng nghiệp"],
          ["THPT", "3 năm (vào lớp 10: 15 tuổi)", "Bản lề, lựa chọn nghề nghiệp & học tập suốt đời"]
        ]
      }
    ],

    bloomVerbs: [
      { level: "Nhận biết (Biết)", color: "#2563eb", verbs: ["kể được", "nêu được", "liệt kê được", "nhận diện được", "chỉ ra được", "gọi tên được", "làm quen được"], note: "Học sinh tái hiện hoặc nhận diện thông tin, biểu hiện cơ bản." },
      { level: "Thông hiểu (Hiểu)", color: "#059669", verbs: ["giải thích được", "mô tả được / miêu tả được", "so sánh được", "phân loại được", "tóm tắt được", "diễn đạt được"], note: "Chú ý đề mẫu K49: Đề 2 câu 5 có sự tranh cãi giữa 'miêu tả được' (Hiểu) và 'phân tích được' (Phân tích)." },
      { level: "Vận dụng", color: "#d97706", verbs: ["thực hiện được", "áp dụng được", "giải quyết được", "xây dựng được", "khảo sát được", "lập được kế hoạch", "vận dụng được"], note: "Đưa kiến thức/kỹ năng vào tình huống thực tế cụ thể." },
      { level: "Phân tích / Đánh giá / Sáng tạo", color: "#7c3aed", verbs: ["phân tích được", "đánh giá được", "phản biện được", "thiết kế được", "đề xuất được giải pháp", "sáng tạo được"], note: "Cấp độ tư duy bậc cao trong thiết kế yêu cầu cần đạt." }
    ],

    quotes: [
      { author: "J.A. Cômenxki (Comenius)", text: "Người giáo viên như người chuyển giao ngọn đuốc của nền văn minh, sợi dây chuyền giữa các thế hệ; dưới ánh mặt trời không có chức vụ nào ưu việt cho bằng.", tag: "Ông tổ GDH / Lớp-bài" },
      { author: "A.F. Đixtecvec (Diesterweg)", text: "Người giáo viên bình thường mang chân lí đến cho trò, người giáo viên giỏi biết dạy cho trò đi tìm chân lí.", tag: "Tự học & chủ động" },
      { author: "Cố Thủ tướng Phạm Văn Đồng", text: "Nghề dạy học là một nghề sáng tạo bậc nhất trong các nghề sáng tạo, vì nó tạo ra con người.", tag: "Tính sáng tạo" },
      { author: "Chủ tịch Hồ Chí Minh", text: "Người thầy giáo tốt là những anh hùng vô danh. Giáo dục phải đào tạo con người vừa hồng, vừa chuyên.", tag: "Vai trò GV / Mục tiêu" },
      { author: "R. Tagore (Ấn Độ)", text: "Giáo dục một người đàn ông thì được một người; giáo dục một người đàn bà thì được cả một gia đình; giáo dục một người thầy được cả một xã hội.", tag: "Nhân rộng giá trị" },
      { author: "V.A. Xukhômlinxki", text: "Không có một thứ lao động nào mà những sai lầm và thất bại lại dẫn đến những hậu quả nặng nề như lao động của người giáo viên.", tag: "Sản phẩm nhân cách" },
      { author: "A.S. Macarencô", text: "Tôn trọng tối đa kết hợp với yêu cầu cao nhất đối với con người. Tập thể học sinh không bao giờ là đối tượng của trách phạt.", tag: "Nguyên tắc GD tập thể" },
      { author: "Tục ngữ Việt Nam", text: "Ở chọn nơi, chơi chọn bạn.", tag: "Vai trò môi trường" }
    ]
  };
})();
