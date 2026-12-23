/**
 * GDH Studio — 65+ Tactile 3D Flashcards, 10-Second Classifier Tree & Gamification Config
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {};

  window.GDH_DATA.gamificationConfig = {
    ranks: [
      { level: 1, name: "Tân SV Sư phạm", minXp: 0 },
      { level: 2, name: "Giáo sinh Dự bị", minXp: 150 },
      { level: 3, name: "Giáo sinh Kiến tập", minXp: 380 },
      { level: 4, name: "Giáo sinh Thực tập", minXp: 700 },
      { level: 5, name: "Giáo viên Tập sự", minXp: 1150 },
      { level: 6, name: "Giáo viên Giỏi", minXp: 1750 },
      { level: 7, name: "Nhà Sư phạm Mẫu mực", minXp: 2500 },
      { level: 8, name: "Chuyên gia Giáo dục học", minXp: 3400 }
    ],
    badges: [
      { id: "first_chapter", name: "Khởi động Sư phạm", desc: "Hoàn thành trọn vẹn 1 chương Tự học" },
      { id: "all_chapters", name: "Làm chủ 5 Chương", desc: "Hoàn thành trọn 5 chương giáo trình Giáo dục học (2023)" },
      { id: "quiz_25", name: "Ấm máy Trắc nghiệm", desc: "Trả lời đúng 25 câu trắc nghiệm" },
      { id: "quiz_100", name: "Bách chiến Bách thắng", desc: "Trả lời đúng 100 câu trắc nghiệm" },
      { id: "quiz_250", name: "Cao thủ Ngân hàng", desc: "Trả lời đúng 250 câu trắc nghiệm" },
      { id: "quiz_500", name: "Đại kiện tướng GDH", desc: "Trả lời đúng 500 câu trắc nghiệm" },
      { id: "fc_20", name: "Trí nhớ Siêu phàm", desc: "Thuộc ít nhất 20 thẻ Flashcard" },
      { id: "case_5", name: "Người gỡ rối Lớp học", desc: "Giải xong 5 tình huống sư phạm 5 bước" },
      { id: "case_15", name: "Bản lĩnh Sư phạm", desc: "Giải xong 15 tình huống sư phạm" },
      { id: "first_exam", name: "Xuất trận Phòng thi", desc: "Hoàn thành 1 đề tổng ôn trong Phòng thi" },
      { id: "exam_3", name: "Vững vàng Đề thi", desc: "Hoàn thành ít nhất 3 đề thi tổng ôn" },
      { id: "diagram_5", name: "Tư duy Hệ thống", desc: "Khám phá 5 phòng Sơ đồ tương tác" },
      { id: "speed_master", name: "Phản xạ Chớp nhoáng", desc: "Đạt ≥ 400 điểm ở Đấu trường 60s" },
      { id: "fixer_10", name: "Sửa lỗi Triệt để", desc: "Làm đúng lại 10 câu từ Sổ lỗi sai" },
      { id: "bookmark_10", name: "Sổ tay Tinh hoa", desc: "Đánh dấu Sao ít nhất 10 câu hỏi trọng tâm để ôn kỹ" },
      { id: "cloze_30", name: "Bậc thầy Điền khuyết", desc: "Trả lời đúng 30 câu Điền từ khuyết Pháp lý – Số liệu – Tác giả" },
      { id: "deep_focus", name: "Tập Trung Tuyệt Đối", desc: "Hoàn thành 1 phiên Khóa màn hình ≥ 25 phút với 0 lần rời khỏi web" }
    ],
    dailyQuests: [
      { id: "dq_quiz_10", title: "Làm đúng 10 câu trắc nghiệm", field: "daily_quiz_correct", target: 10, xp: 35, icon: "target" },
      { id: "dq_recall_5", title: "Ôn 5 thẻ Flashcard hoặc Điền khuyết", field: "daily_flashcard", target: 5, xp: 25, icon: "layers" },
      { id: "dq_study_1", title: "Học 1 bài Tự học hoặc Sơ đồ", field: "daily_diagram", target: 1, xp: 25, icon: "book" },
      { id: "dq_exam_1", title: "Hoàn thành 1 đề thi hoặc lượt Điền khuyết", field: "daily_exam", target: 1, xp: 45, icon: "trophy" }
    ]
  };

  window.GDH_DATA.flashcards = [
    // Chương 1
    { id: "fc1-1", chapterId: 1, category: "Tác giả & Danh ngôn", frontHtml: "Ai ví người giáo viên là <em>“sợi dây chuyền giữa các thế hệ”</em>?", backHtml: "<strong>J.A. Cômenxki (Comenius)</strong> — ông tổ ngành Giáo dục học, phát minh hình thức lớp – bài." },
    { id: "fc1-2", chapterId: 1, category: "Tác giả & Danh ngôn", frontHtml: "Điền khuyết Đixtecvec: <em>“Người GV giỏi biết dạy cho trò ____ chân lí.”</em>", backHtml: "<strong>đi tìm</strong> (người GV bình thường mang chân lí đến cho trò)." },
    { id: "fc1-3", chapterId: 1, category: "Tác giả & Danh ngôn", frontHtml: "Hoàn thành câu nói của Cố Thủ tướng Phạm Văn Đồng về nghề dạy học?", backHtml: "“Nghề dạy học là một nghề <strong>sáng tạo</strong> bậc nhất trong các nghề <strong>sáng tạo</strong>.”" },
    { id: "fc1-4", chapterId: 1, category: "Tác giả & Danh ngôn", frontHtml: "Bác Hồ gọi những người thầy giáo tốt là gì?", backHtml: "<strong>“Những anh hùng vô danh.”</strong><br/>Và đào tạo con người <strong>“vừa hồng, vừa chuyên.”</strong>" },
    { id: "fc1-5", chapterId: 1, category: "Tác giả & Danh ngôn", frontHtml: "Tagore: <em>“Giáo dục một người thầy được cả một ____.”</em>", backHtml: "<strong>Xã hội.</strong> (Một người đàn ông = 1 người; một người đàn bà = 1 gia đình)." },
    { id: "fc1-6", chapterId: 1, category: "Khái niệm", frontHtml: "Công cụ quan trọng nhất của hoạt động sư phạm là gì?", backHtml: "<strong>Nhân cách của người giáo viên</strong> (dùng nhân cách mình tác động lên người học)." },
    { id: "fc1-7", chapterId: 1, category: "Khái niệm", frontHtml: "Sản phẩm của hoạt động sư phạm là gì? Thuộc dạng lao động nào?", backHtml: "<strong>Nhân cách toàn diện của người học</strong> — dạng lao động sản xuất <strong>phi vật chất</strong>." },
    { id: "fc1-8", chapterId: 1, category: "Khái niệm", frontHtml: "Đối tượng của hoạt động sư phạm là ai?", backHtml: "<strong>Người học</strong> (con người đang trong giai đoạn hình thành, phát triển nhân cách)." },
    { id: "fc1-9", chapterId: 1, category: "Khái niệm", frontHtml: "Hoạt động sư phạm có tính nghệ thuật vì sao?", backHtml: "Vì GV phải linh hoạt, sáng tạo và có sự <strong>khéo léo trong ứng xử sư phạm</strong>, không rập khuôn." },
    { id: "fc1-10", chapterId: 1, category: "Mẹo & Bẫy", frontHtml: "Phẩm chất tình cảm quan trọng nhất của người GV là gì?", backHtml: "<strong>Lòng yêu người (yêu thương học sinh).</strong>" },
    { id: "fc1-11", chapterId: 1, category: "Mẹo & Bẫy", frontHtml: "5 nhóm năng lực nghề nghiệp của GV phổ thông gồm những gì?", backHtml: "1. Tìm hiểu HS • 2. Tổ chức DH-GD • 3. <strong>NCKH sư phạm ứng dụng</strong> (bẫy: KHÔNG phải KHTN/KHXH!) • 4. Hoạt động XH • 5. Tự học, tự bồi dưỡng." },
    { id: "fc1-12", chapterId: 1, category: "Pháp lý", frontHtml: "Thông tư 20/2018/TT-BGDĐT quy định Chuẩn NNGV gồm bao nhiêu tiêu chuẩn & tiêu chí?", backHtml: "<strong>5 tiêu chuẩn, 15 tiêu chí</strong> (mức Đạt – Khá – Tốt): Phẩm chất; Chuyên môn; Môi trường GD; Quan hệ NT–GĐ–XH; Ngoại ngữ & CNTT." },

    // Chương 2
    { id: "fc2-1", chapterId: 2, category: "Khái niệm", frontHtml: "Bản chất chung của hiện tượng giáo dục là gì?", backHtml: "<strong>Quá trình truyền thụ và lĩnh hội kinh nghiệm lịch sử – xã hội</strong> (quá trình xã hội hóa con người)." },
    { id: "fc2-2", chapterId: 2, category: "Khái niệm", frontHtml: "Kể tên 4 tính chất cơ bản của giáo dục?", backHtml: "1. Phổ biến và vĩnh hằng • 2. Nhân văn • 3. Xã hội – lịch sử • 4. Giai cấp." },
    { id: "fc2-3", chapterId: 2, category: "Mẹo & Bẫy", frontHtml: "Tính giai cấp của giáo dục thể hiện TẬP TRUNG nhất ở yếu tố nào?", backHtml: "<strong>Mục đích giáo dục</strong> (GD cho ai? Nhằm mục đích gì? Cái gì? Ở đâu?)." },
    { id: "fc2-4", chapterId: 2, category: "Khái niệm", frontHtml: "Kể tên 5 nền giáo dục tương ứng 5 hình thái KT–XH?", backHtml: "Công xã nguyên thủy → Chiếm hữu nô lệ → Phong kiến → Tư bản chủ nghĩa → Xã hội chủ nghĩa." },
    { id: "fc2-5", chapterId: 2, category: "Mẹo & Bẫy", frontHtml: "Vì sao giáo dục “không nhất thành bất biến”?", backHtml: "Do <strong>tính xã hội – lịch sử</strong> (cải cách GD qua từng thời kỳ là tất yếu khách quan)." },
    { id: "fc2-6", chapterId: 2, category: "Khái niệm", frontHtml: "3 chức năng xã hội của giáo dục là gì?", backHtml: "1. <strong>Kinh tế – sản xuất</strong> (nhân lực, năng suất) • 2. <strong>Chính trị – tư tưởng</strong> (đường lối, Mác–Lênin) • 3. <strong>Văn hóa – xã hội</strong> (dân trí, bảo tồn văn hóa)." },
    { id: "fc2-7", chapterId: 2, category: "Pháp lý", frontHtml: "Nền giáo dục Việt Nam được quy định tại Điều 3 Luật GD 2019 là gì?", backHtml: "Nền GD XHCN có tính <strong>nhân dân, dân tộc, khoa học, hiện đại</strong>, lấy CN Mác–Lênin và TT Hồ Chí Minh làm nền tảng." },
    { id: "fc2-8", chapterId: 2, category: "Khái niệm", frontHtml: "Mục đích GD Việt Nam hiện nay (bình diện xã hội) gồm 3 thành tố nào?", backHtml: "<strong>Nâng cao dân trí</strong> (chiều rộng) – <strong>Đào tạo nhân lực</strong> (kinh tế) – <strong>Bồi dưỡng nhân tài</strong> (chiều sâu)." },
    { id: "fc2-9", chapterId: 2, category: "Khái niệm", frontHtml: "“Dân trí” được định nghĩa chính xác là gì?", backHtml: "Trình độ hiểu biết, trình độ văn hóa của người dân <strong>trong từng thời kỳ lịch sử nhất định</strong>." },
    { id: "fc2-10", chapterId: 2, category: "Pháp lý", frontHtml: "Nguyên lí giáo dục Việt Nam (Điều 3 Luật GD 2019) gồm 3 ý nào?", backHtml: "1. <strong>Học đi đôi với hành</strong><br/>2. <strong>Lí luận gắn liền với thực tiễn</strong><br/>3. <strong>GD nhà trường kết hợp GD gia đình và GD xã hội.</strong>" },
    { id: "fc2-11", chapterId: 2, category: "Mẹo & Bẫy", frontHtml: "Mối quan hệ giữa Mục đích giáo dục và Mục tiêu giáo dục?", backHtml: "<strong>Mục đích BAO HÀM mục tiêu</strong> (Mục đích = vĩ mô; Mục tiêu = vi mô cụ thể theo cấp học/bài học)." },
    { id: "fc2-12", chapterId: 2, category: "Khái niệm", frontHtml: "Cơ sở phương pháp luận & cơ sở tự nhiên của Giáo dục học là gì?", backHtml: "Phương pháp luận: <strong>Triết học Mác–Lênin</strong> • Tự nhiên: <strong>Sinh lý học</strong> • Ứng dụng: <strong>Tâm lý học lứa tuổi & sư phạm</strong>." },

    // Chương 3
    { id: "fc3-1", chapterId: 3, category: "Pháp lý", frontHtml: "Theo Điều 4 Luật GD 2019, hệ thống GD quốc dân gồm 2 loại hình nào?", backHtml: "<strong>Giáo dục chính quy</strong> và <strong>Giáo dục thường xuyên.</strong>" },
    { id: "fc3-2", chapterId: 3, category: "Pháp lý", frontHtml: "Nghị quyết số mấy, ngày nào về đổi mới căn bản, toàn diện GD&ĐT?", backHtml: "<strong>Nghị quyết 29-NQ/TW ngày 04/11/2013.</strong> (Bẫy ngày 07/11)." },
    { id: "fc3-3", chapterId: 3, category: "Pháp lý", frontHtml: "Điểm mới nổi bật của Luật GD sửa đổi 2025 (123/2025/QH15)?", backHtml: "Bổ sung <strong>văn bằng/chứng chỉ số</strong>; hết THCS <strong>xác nhận học bạ</strong> thay bằng TN; thêm <strong>trung học nghề</strong>; phổ cập mầm non 3–6 tuổi (hiệu lực 01/01/2026)." },
    { id: "fc3-4", chapterId: 3, category: "Số liệu", frontHtml: "Thời gian thực học 1 năm học & thời gian đào tạo Thạc sĩ nghiên cứu?", backHtml: "Thực học phổ thông: <strong>35 tuần/năm</strong> • Thạc sĩ định hướng nghiên cứu: <strong>1–2 năm</strong>." },
    { id: "fc3-5", chapterId: 3, category: "Số liệu", frontHtml: "Số lượng & nhiệm kỳ Hội đồng trường THPT công lập theo TT 32/2020?", backHtml: "<strong>Số lẻ từ 7–15 người</strong>, nhiệm kỳ <strong>5 năm</strong>. (Ghi chú: đề cũ K49 ghi khoảng 9–13 người)." },
    { id: "fc3-6", chapterId: 3, category: "Số liệu", frontHtml: "CT GDPT 2018 quy định bao nhiêu Phẩm chất, NL chung, NL đặc thù?", backHtml: "<strong>5 Phẩm chất</strong> (Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm) • <strong>3 NL chung</strong> • <strong>7 NL đặc thù</strong>." },
    { id: "fc3-7", chapterId: 3, category: "Khái niệm", frontHtml: "Kể tên 6 nguyên tắc hoạt động giáo dục ở trường phổ thông?", backHtml: "1. Tính mục đích • 2. Gắn thực tiễn & phối hợp NT–GĐ–XH • 3. Trong & bằng tập thể • 4. Tôn trọng & yêu cầu hợp lí • 5. Phù hợp lứa tuổi & cá biệt • 6. Hệ thống & liên tục." },
    { id: "fc3-8", chapterId: 3, category: "Khái niệm", frontHtml: "Nêu đúng thứ tự 5 bước xử lí tình huống giáo dục?", backHtml: "1. Phân tích dữ kiện → 2. Biểu đạt vấn đề → 3. Nêu giả thuyết & chọn tối ưu → 4. Chứng minh giả thuyết → 5. Rút kết luận sư phạm." },
    { id: "fc3-9", chapterId: 3, category: "Mẹo & Bẫy", frontHtml: "Tổ chức đoàn thể gắn liền với GIÁO VIÊN tại trường phổ thông?", backHtml: "<strong>Công đoàn</strong> (Đoàn TN & Đội TNTP gắn liền với học sinh)." },
    { id: "fc3-10", chapterId: 3, category: "Pháp lý", frontHtml: "Thông tư đánh giá HS Tiểu học vs THCS & THPT?", backHtml: "Tiểu học: <strong>TT 27/2020/TT-BGDĐT</strong> • THCS & THPT: <strong>TT 22/2021/TT-BGDĐT</strong>." },
    { id: "fc3-11", chapterId: 3, category: "Khái niệm", frontHtml: "4 bước phương pháp giải quyết vấn đề trong HĐGD?", backHtml: "Nhận biết vấn đề → <strong>Lập kế hoạch giải quyết</strong> → Tổ chức giải quyết → Kiểm tra, đánh giá và kết luận." },
    { id: "fc3-12", chapterId: 3, category: "Mẹo & Bẫy", frontHtml: "Môn nào KHÔNG có trong kế hoạch giáo dục Tiểu học (CT 2018)?", backHtml: "<strong>Hoạt động trải nghiệm và hướng nghiệp</strong> (Tiểu học chỉ có “Hoạt động trải nghiệm”!)." },

    // Chương 4
    { id: "fc4-1", chapterId: 4, category: "Khái niệm", frontHtml: "Đâu là chức năng ĐẶC TRƯNG của người giáo viên chủ nhiệm?", backHtml: "<strong>Cố vấn cho hoạt động tự quản của tập thể học sinh</strong> (không làm thay, không khoán trắng)." },
    { id: "fc4-2", chapterId: 4, category: "Khái niệm", frontHtml: "Chức năng ĐẦU TIÊN của GVCN là gì?", backHtml: "Thay mặt Hiệu trưởng <strong>quản lí – giáo dục toàn diện</strong> học sinh một lớp." },
    { id: "fc4-3", chapterId: 4, category: "Khái niệm", frontHtml: "Thứ tự 6 bước xây dựng kế hoạch chủ nhiệm lớp?", backHtml: "<strong>P–M–N–B–P–Đ:</strong> Phân tích đặc điểm lớp → Mục tiêu → Nội dung cụ thể → Biện pháp/điều kiện → Phân công/tiến độ → Định hướng kiểm tra, điều chỉnh." },
    { id: "fc4-4", chapterId: 4, category: "Mẹo & Bẫy", frontHtml: "Hồ sơ tìm hiểu HS KHÔNG gồm giấy tờ nào trong đề tổng ôn 2?", backHtml: "<strong>Đơn xin chuyển lớp</strong> (Hồ sơ chuẩn: lí lịch cơ bản, học bạ, sổ liên lạc)." },
    { id: "fc4-5", chapterId: 4, category: "Khái niệm", frontHtml: "4 đặc trưng chủ yếu của một tập thể học sinh?", backHtml: "Mục đích chung • Hoạt động chung • Quan hệ phức hợp • Cán bộ tự quản bầu chọn. (<em>Bẫy: 'Có tiêu chí chung' = SAI!</em>)." },
    { id: "fc4-6", chapterId: 4, category: "Khái niệm", frontHtml: "3 giai đoạn phát triển tập thể học sinh?", backHtml: "GĐ1: Rời rạc → GĐ2: Phân hóa 3 nhóm (tích cực, chậm tiến, cá biệt) → GĐ3: <strong>Dư luận tập thể vững chắc</strong>, kỷ luật tự giác." },
    { id: "fc4-7", chapterId: 4, category: "Khái niệm", frontHtml: "Yếu tố có tác dụng mạnh nhất trong việc điều chỉnh hành vi cá nhân trong tập thể?", backHtml: "<strong>Dư luận của tập thể.</strong>" },
    { id: "fc4-8", chapterId: 4, category: "Khái niệm", frontHtml: "Đội ngũ nào hỗ trợ GVCN đắc lực nhất trong quản lí lớp học?", backHtml: "<strong>Ban cán sự lớp</strong> (bầu chọn dân chủ bởi toàn thể HS trong lớp)." },
    { id: "fc4-9", chapterId: 4, category: "Mẹo & Bẫy", frontHtml: "Môi trường giáo dục lớp học an toàn gồm 2 thành tố nào?", backHtml: "<strong>Môi trường vật chất</strong> và <strong>Môi trường tâm lí – xã hội.</strong>" },
    { id: "fc4-10", chapterId: 4, category: "Tác giả & Danh ngôn", frontHtml: "Theo kinh nghiệm Macarencô, đối tượng nào KHÔNG thể bị trách phạt?", backHtml: "<strong>Tập thể học sinh.</strong>" },

    // Chương 5
    { id: "fc5-1", chapterId: 5, category: "Số liệu", frontHtml: "Tỷ trọng 4 mạch nội dung HĐTN ở cấp TIỂU HỌC?", backHtml: "Bản thân <strong>60%</strong> • Xã hội <strong>20%</strong> • Tự nhiên <strong>10%</strong> • Hướng nghiệp <strong>10%</strong>." },
    { id: "fc5-2", chapterId: 5, category: "Số liệu", frontHtml: "Tỷ trọng 4 mạch nội dung HĐTN-HN ở cấp THCS?", backHtml: "Bản thân <strong>40%</strong> • Xã hội <strong>25%</strong> • Tự nhiên <strong>15%</strong> • Hướng nghiệp <strong>20%</strong>." },
    { id: "fc5-3", chapterId: 5, category: "Số liệu", frontHtml: "Tỷ trọng 4 mạch nội dung HĐTN-HN ở cấp THPT?", backHtml: "Bản thân <strong>30%</strong> • Xã hội <strong>25%</strong> • Tự nhiên <strong>15%</strong> • Hướng nghiệp <strong>30%</strong>." },
    { id: "fc5-4", chapterId: 5, category: "Số liệu", frontHtml: "Tổng số tiết HĐTN-HN trong một năm học?", backHtml: "<strong>105 tiết/năm</strong> (3 tiết/tuần × 35 tuần thực học)." },
    { id: "fc5-5", chapterId: 5, category: "Khái niệm", frontHtml: "4 loại hình tổ chức HĐTN-HN — cái nào KHÔNG bắt buộc?", backHtml: "3 bắt buộc: Sinh hoạt dưới cờ, HĐGD theo chủ đề (thường xuyên & định kỳ), Sinh hoạt lớp (+ tổng kết hành chính).<br/>1 tự chọn: <strong>Hoạt động Câu lạc bộ.</strong>" },
    { id: "fc5-6", chapterId: 5, category: "Khái niệm", frontHtml: "4 nhóm phương thức tổ chức HĐTN-HN?", backHtml: "1. <strong>Khám phá</strong> (tham quan, cắm trại) • 2. <strong>Thể nghiệm, tương tác</strong> (diễn đàn, sân khấu, trò chơi, hội thảo) • 3. <strong>Cống hiến</strong> (tình nguyện, công ích) • 4. <strong>Nghiên cứu</strong> (dự án, đề tài)." },
    { id: "fc5-7", chapterId: 5, category: "Mẹo & Bẫy", frontHtml: "“Thể hiện sự chăm sóc đến các thành viên trong gia đình” thuộc mạch nào?", backHtml: "<strong>Hoạt động hướng đến xã hội</strong> (KHÔNG phải hướng vào bản thân!)." },
    { id: "fc5-8", chapterId: 5, category: "Mẹo & Bẫy", frontHtml: "Phân biệt công cụ hay bị tráo: Phiếu ghi chép • Bảng khảo sát • Hồ sơ học tập?", backHtml: "Phiếu ghi chép = <strong>Quan sát</strong> • Bảng khảo sát = <strong>Trao đổi ý kiến</strong> • Hồ sơ học tập = <strong>Đánh giá sản phẩm</strong>." },

    // Bổ sung Chương 2 (Vai trò GD đối với cá nhân & Cấu trúc 4 tầng của Tài - tr. 38-41, 51) + Phụ lục Lý luận dạy học (bộ đề cũ)
    { id: "fc6-1", chapterId: 2, category: "Khái niệm", frontHtml: "Vai trò của 4 yếu tố đối với sự phát triển nhân cách cá nhân?", backHtml: "Bẩm sinh – di truyền = <strong>Tiền đề vật chất</strong> • Môi trường = <strong>Điều kiện</strong> • Hoạt động cá nhân = <strong>Quyết định trực tiếp</strong> • Giáo dục = <strong>Chủ đạo</strong>." },
    { id: "fc6-2", chapterId: 2, category: "Khái niệm", frontHtml: "Cấu trúc 4 tầng phát triển của “Tài” (Bồi dưỡng nhân tài - Mục 2.3.1) từ thấp đến cao?", backHtml: "<strong>Năng khiếu (khiếu) → Năng lực → Tài năng → Thiên tài.</strong>" },
    { id: "fc6-3", chapterId: 6, category: "Khái niệm", frontHtml: "Nhân cách con người bắt đầu hình thành ở lứa tuổi nào?", backHtml: "<strong>Lứa tuổi mầm non.</strong>" },
    { id: "fc6-4", chapterId: 6, category: "Khái niệm", frontHtml: "3 nhiệm vụ của quá trình dạy học?", backHtml: "<strong>Giáo dưỡng</strong> (tri thức, KN, KX) • <strong>Giáo dục</strong> (thế giới quan, đạo đức) • <strong>Phát triển</strong> (năng lực trí tuệ, điều kiện học cao hơn)." },
    { id: "fc6-5", chapterId: 6, category: "Khái niệm", frontHtml: "Động lực chủ yếu của quá trình dạy học là giải quyết mâu thuẫn nào?", backHtml: "Giữa <strong>yêu cầu nhiệm vụ học tập ngày càng cao</strong> với <strong>trình độ nhận thức, tự học còn hạn chế</strong> của học sinh." },
    { id: "fc6-6", chapterId: 6, category: "Khái niệm", frontHtml: "Khâu nào giúp GV và HS thu “thông tin ngược” để hoàn thiện dạy học?", backHtml: "<strong>Kiểm tra, đánh giá</strong> tri thức, kỹ năng, kỹ xảo." },
    { id: "fc6-7", chapterId: 6, category: "Mẹo & Bẫy", frontHtml: "Phân biệt 3 dạng thuyết trình: Giảng thuật – Giảng giải – Giảng diễn?", backHtml: "Thuật = kể chuyện/sự kiện • Giải = lập luận, giải thích • <strong>Diễn</strong> = vấn đề phức tạp, trừu tượng, thời gian dài." },
    { id: "fc6-8", chapterId: 6, category: "Khái niệm", frontHtml: "4 thành phần của nội dung dạy học (lý luận DH)?", backHtml: "1. Tri thức KH • 2. Kỹ năng, kỹ xảo • 3. Kinh nghiệm hoạt động sáng tạo • 4. Chuẩn mực, thái độ (tập trung nhất tính giáo dục)." },
    { id: "fc6-9", chapterId: 6, category: "Khái niệm", frontHtml: "Kiểm tra – đánh giá có ý nghĩa quan trọng nhất đối với ai?", backHtml: "<strong>Học sinh.</strong>" },
    { id: "fc6-10", chapterId: 6, category: "Khái niệm", frontHtml: "Định hướng cơ bản nhất trong đổi mới PPDH hiện nay?", backHtml: "Chuyển từ dạy học thụ động hướng tập trung vào <strong>giáo viên</strong> sang dạy học tích cực hướng tập trung vào <strong>học sinh</strong>." }
  ];

  // Interactive 10-Second Classifier / Decision Tree
  window.GDH_DATA.decisionTree = {
    startNodeId: "root",
    nodes: {
      root: {
        question: "Bạn đang cần nhận diện nhanh nhóm kiến thức nào trong đề thi?",
        subtitle: "Chọn 1 nhánh để phân loại chính xác trong vòng 10 giây, tránh bẫy từ khóa.",
        options: [
          { label: "Tính chất của Giáo dục", desc: "Phổ biến–vĩnh hằng, Nhân văn, XH–lịch sử hay Giai cấp?", nextId: "prop" },
          { label: "Chức năng xã hội của Giáo dục", desc: "Kinh tế–sản xuất, Chính trị–tư tưởng hay Văn hóa–xã hội?", nextId: "func" },
          { label: "Mạch nội dung & Phương thức HĐTN-HN", desc: "4 mạch %, 4 loại hình, 4 phương thức & công cụ đánh giá", nextId: "hdtn" },
          { label: "Nguyên tắc / Đặc điểm HĐGD & Vai trò GVCN", desc: "Phân biệt nhanh qua tình huống lớp học", nextId: "edu_act" },
          { label: "4 Yếu tố phát triển nhân cách & Nhiệm vụ DH", desc: "Di truyền, Môi trường, Hoạt động, Giáo dục", nextId: "didactic" }
        ]
      },
      prop: {
        question: "Ví dụ trong đề nhấn mạnh điều gì nhất?",
        options: [
          { label: "Tồn tại ở mọi thời đại, mọi chế độ xã hội", desc: "VD: Thời nào cũng dạy điều hay lẽ phải", nextId: "res_prop_univ" },
          { label: "Chế độ cai trị, áp đặt ngôn ngữ/thi cử, công cụ chuyên chính", desc: "VD: Pháp xóa Nho học, Bắc thuộc ép học chữ Hán", nextId: "res_prop_class" },
          { label: "Thay đổi, cải cách theo cơ sở KT–XH từng thời kỳ", desc: "VD: Giáo dục không nhất thành bất biến", nextId: "res_prop_hist" },
          { label: "Hướng đến cái hay, cái đẹp, cái tốt, vì con người", desc: "Phát huy yếu tố tích cực của mỗi người", nextId: "res_prop_hum" }
        ]
      },
      func: {
        question: "Kết quả chính mà giáo dục tạo ra trong tình huống là gì?",
        options: [
          { label: "Tăng năng suất lao động, đào tạo nhân lực/tay nghề", desc: "VD: Công nhân xưởng may làm áo nhanh & đẹp", nextId: "res_func_econ" },
          { label: "Đường lối, chủ trương, Mác–Lênin, TT Hồ Chí Minh", desc: "VD: Điều 3 Luật GD 2019", nextId: "res_func_pol" },
          { label: "Nâng cao dân trí, xóa mù chữ, gìn giữ truyền thống", desc: "VD: Bình dân học vụ 1945, gói bánh chưng", nextId: "res_func_cul" }
        ]
      },
      hdtn: {
        question: "Câu hỏi hỏi về khía cạnh nào của HĐTN-HN 2018?",
        options: [
          { label: "Đề hỏi Tỷ trọng % các mạch theo cấp học", nextId: "res_hdtn_ratio" },
          { label: "Hoạt động liên quan tham quan, diễn đàn, tình nguyện, dự án", nextId: "res_hdtn_methods" },
          { label: "Công cụ đánh giá: phiếu ghi chép, khảo sát, hồ sơ, KWLH", nextId: "res_hdtn_assess" }
        ]
      },
      edu_act: {
        question: "Tình huống đang mô tả điều gì ở lớp học?",
        options: [
          { label: "Ôn củng cố nối tiếp, theo vòng xoáy ốc liên tục", nextId: "res_prin_sys" },
          { label: "Đa nguồn tác động (cha mẹ, thầy cô, MXH 4.0...)", nextId: "res_feat_complex" },
          { label: "Mỗi em phản ứng khác nhau (thờ ơ, sôi nổi...)", nextId: "res_feat_indiv" },
          { label: "GVCN liên hệ phụ huynh / tổ chức tự quản", nextId: "res_gvcn_roles" }
        ]
      },
      didactic: {
        question: "Từ khóa trong câu hỏi là gì?",
        options: [
          { label: "Tư chất, bẩm sinh, năng khiếu vốn có", nextId: "res_fac_hered" },
          { label: "“Ở chọn nơi, chơi chọn bạn”, hoàn cảnh xung quanh", nextId: "res_fac_env" },
          { label: "Hoạt động, giao lưu, tự thực hành chiếm lĩnh kinh nghiệm", nextId: "res_fac_act" },
          { label: "Vai trò của giáo dục trong sự phát triển nhân cách", nextId: "res_fac_edu" }
        ]
      }
    },
    results: {
      res_prop_univ: { badge: "Chương 2 • Tính chất", title: "Tính phổ biến và vĩnh hằng", whenToUse: "Khi đề nhấn mạnh giáo dục tồn tại cùng loài người, ở mọi thời đại, mọi chế độ.", keyRule: "Có con người là có giáo dục — không mất đi khi đổi chế độ xã hội.", trap: "Đừng nhầm với 'Tính xã hội – lịch sử' (nhấn mạnh sự KHÁC BIỆT, cải cách giữa các thời kỳ).", relatedChapter: 2 },
      res_prop_class: { badge: "Chương 2 • Tính chất", title: "Tính giai cấp của giáo dục", whenToUse: "Khi có dấu hiệu lợi ích giai cấp, cai trị, áp đặt chữ viết, thi cử, công cụ chuyên chính.", keyRule: "Thể hiện tập trung nhất ở MỤC ĐÍCH giáo dục (GD cho ai? Mục đích gì?).", trap: "Hay bị lừa chọn 'Tính xã hội – lịch sử' vì câu hỏi nêu mốc thời kỳ (Pháp thuộc, Bắc thuộc).", relatedChapter: 2 },
      res_prop_hist: { badge: "Chương 2 • Tính chất", title: "Tính xã hội – lịch sử", whenToUse: "Khi đề nói giáo dục biến đổi, cải cách qua từng giai đoạn KT–XH, không nhất thành bất biến.", keyRule: "5 nền GD tương ứng 5 hình thái KT–XH.", trap: "Nếu có yếu tố 'áp bức/cai trị' thì chuyển sang chọn Tính giai cấp.", relatedChapter: 2 },
      res_prop_hum: { badge: "Chương 2 • Tính chất", title: "Tính nhân văn", whenToUse: "Khi đề nhắc cái hay, cái đẹp, cái tốt, vì con người và cho con người.", keyRule: "Phát huy mặt tích cực, hoàn thiện nhân cách mỗi người.", trap: "GD không trực tiếp xoa dịu mọi bất công xã hội bằng cách làm từ thiện đơn thuần.", relatedChapter: 2 },
      res_func_econ: { badge: "Chương 2 • Chức năng", title: "Chức năng Kinh tế – sản xuất", whenToUse: "Nhân lực, năng suất lao động, đào tạo lại nghề nghiệp, chất lượng sản phẩm.", keyRule: "Gắn trực tiếp nhất với nhiệm vụ Đào tạo nhân lực.", trap: "Phân biệt với 'xóa mù chữ/nâng dân trí' (thuộc Văn hóa – xã hội!).", relatedChapter: 2 },
      res_func_pol: { badge: "Chương 2 • Chức năng", title: "Chức năng Chính trị – tư tưởng", whenToUse: "Đường lối, chính sách, CN Mác–Lênin, tư tưởng Hồ Chí Minh, bảo vệ chế độ.", keyRule: "Trích dẫn Điều 3 Luật GD 2019 luôn là Chính trị – tư tưởng.", trap: "Nhớ: xã hội thuần nhất hơn bằng xóa phân chia giai cấp nằm trong phần tác động cấu trúc xã hội.", relatedChapter: 2 },
      res_func_cul: { badge: "Chương 2 • Chức năng", title: "Chức năng Văn hóa – xã hội", whenToUse: "Dân trí, xóa mù chữ (Bình dân học vụ 1945), bảo tồn truyền thống, múa dân gian, gói bánh.", keyRule: "Dạy học là con đường cơ bản nhất bảo tồn và phát triển văn hóa.", trap: "Đề nhắc tới 'sức khỏe/khôi phục năng lượng' đôi khi gây nhiễu với KT–SX (xem ghi chú Đề 1 câu 3!).", relatedChapter: 2 },
      res_hdtn_ratio: { badge: "Chương 5 • Số liệu", title: "Bảng Tỷ trọng 4 Mạch HĐTN-HN (TT 32/2018)", whenToUse: "Mọi câu hỏi phần trăm (%) theo cấp Tiểu học, THCS, THPT.", keyRule: "Tiểu học: 60 / 20 / 10 / 10 • THCS: 40 / 25 / 15 / 20 • THPT: 30 / 25 / 15 / 30 (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp).", trap: "Đề Tổng ôn 2 câu 10 đáp án .docx ghi nhầm 40% cho THPT — đúng phải là 30%!", relatedChapter: 5 },
      res_hdtn_methods: { badge: "Chương 5 • Phương thức", title: "4 Nhóm Phương thức Tổ chức HĐTN-HN", whenToUse: "Phân loại hoạt động cụ thể vào Khám phá / Thể nghiệm tương tác / Cống hiến / Nghiên cứu.", keyRule: "Tham quan = Khám phá • Diễn đàn, hội thảo, sân khấu hóa, trò chơi = Thể nghiệm, tương tác • Tình nguyện, công ích = Cống hiến • Dự án, đề tài = Nghiên cứu.", trap: "Bẫy kinh điển: 'Dự án' KHÔNG thuộc Thể nghiệm tương tác!", relatedChapter: 5 },
      res_hdtn_assess: { badge: "Chương 5 • Đánh giá", title: "4 Nhóm Công cụ Đánh giá HĐTN-HN", whenToUse: "Câu hỏi 'Công cụ nào KHÔNG thuộc phương pháp...?'", keyRule: "Quan sát → Thang đo, Bảng kiểm, Phiếu ghi chép • Trao đổi ý kiến → Bảng khảo sát, Thang đo, Phiếu đánh giá theo tiêu chí • Sản phẩm HS → Bảng kiểm, Thang đánh giá, Phiếu đánh giá, Hồ sơ học tập • Trắc nghiệm → TNKQ, Tự luận ngắn, KWLH.", trap: "Gài chéo: Phiếu ghi chép (Quan sát ≠ TN), Bảng khảo sát (Trao đổi ≠ Sản phẩm), Hồ sơ học tập (Sản phẩm ≠ Trao đổi).", relatedChapter: 5 },
      res_prin_sys: { badge: "Chương 3 • Nguyên tắc", title: "Nguyên tắc Tính hệ thống, tính liên tục", whenToUse: "Ôn củng cố lặp lại nối tiếp kiến thức, nâng dần theo vòng xoáy ốc đồng tâm.", keyRule: "Liên tục về thời gian + nhất quán về không gian (NT–GĐ–XH).", trap: "Đừng nhầm với 'Tính mục đích' (định hướng đích đến ban đầu).", relatedChapter: 3 },
      res_feat_complex: { badge: "Chương 3 • Đặc điểm", title: "Tính phức hợp (lâu dài, liên tục)", whenToUse: "Chịu tác động nhiều nguồn (gia đình, MXH, Internet 4.0, bạo lực gia đình kéo dài).", keyRule: "Cần phối hợp thống nhất mọi tác động theo hướng tích cực.", trap: "Không nóng vội giải quyết giáo dục đạo đức trong 1–2 ngày.", relatedChapter: 3 },
      res_feat_indiv: { badge: "Chương 3 • Đặc điểm", title: "Tính cá biệt của HĐGD", whenToUse: "Mỗi học sinh có thái độ/phản ứng rất riêng trước cùng một tác động.", keyRule: "Cần hiểu rõ đặc điểm từng HS, từng tình huống cụ thể.", trap: "Tránh áp dụng rập khuôn một cách xử lý cho mọi học sinh.", relatedChapter: 3 },
      res_gvcn_roles: { badge: "Chương 4 • GVCN", title: "4 Chức năng của Giáo viên chủ nhiệm", whenToUse: "Xác định vai trò GVCN trong từng tình huống lớp học.", keyRule: "1. Quản lí–GD toàn diện (chức năng đầu tiên) • 2. Cố vấn tự quản (chức năng ĐẶC TRƯNG) • 3. Cầu nối trong trường (Tập thể HS ↔ BGH/GVBM) • 4. Phối hợp ngoài trường (Gia đình, CMHS, XH).", trap: "Cố vấn tự quản ≠ làm thay ≠ khoán trắng!", relatedChapter: 4 },
      res_fac_hered: { badge: "Chương 2 • Phát triển cá nhân", title: "Di truyền — Vai trò TIỀN ĐỀ", whenToUse: "Tư chất, bẩm sinh, năng khiếu vốn có về hệ thần kinh, giác quan.", keyRule: "Di truyền tạo khả năng, tiền đề vật chất — không quyết định sẵn nhân cách (phê phán Thuyết tiền định).", trap: "Đừng chọn 'quyết định' cho di truyền!", relatedChapter: 2 },
      res_fac_env: { badge: "Chương 2 • Phát triển cá nhân", title: "Môi trường — Vai trò ĐIỀU KIỆN", whenToUse: "Hoàn cảnh sống, bạn bè, gia đình, xã hội (“Ở chọn nơi, chơi chọn bạn”).", keyRule: "Cung cấp điều kiện thuận lợi hay bất lợi cho nhân cách phát triển (phê phán Thuyết duy cảm).", trap: "Con người không thụ động như 'tờ giấy trắng' trước môi trường mà còn cải tạo môi trường.", relatedChapter: 2 },
      res_fac_act: { badge: "Chương 2 • Phát triển cá nhân", title: "Hoạt động cá nhân — Vai trò QUYẾT ĐỊNH TRỰC TIẾP", whenToUse: "Chủ thể hoạt động và giao lưu tích cực để chiếm lĩnh kinh nghiệm XH.", keyRule: "Nhân cách chỉ hình thành & phát triển thông qua hoạt động và giao lưu của chính cá nhân.", trap: "Đây là yếu tố quyết định trực tiếp (không phải giáo dục!).", relatedChapter: 2 },
      res_fac_edu: { badge: "Chương 2 • Phát triển cá nhân", title: "Giáo dục — Vai trò CHỦ ĐẠO", whenToUse: "Tác động có mục đích, kế hoạch của nhà trường và nhà giáo dục.", keyRule: "Định hướng đi trước đón đầu; can thiệp điều chỉnh di truyền, môi trường, tổ chức hoạt động cá nhân & tạo tiền đề tự giáo dục.", trap: "Giáo dục giữ vai trò chủ đạo nhưng KHÔNG 'vạn năng'!", relatedChapter: 2 }
    }
  };
})();
