/**
 * GDH Studio — Deep Textbook Trap & Application MCQ Bank (50 Questions: trap-01..trap-50)
 * Grounded verbatim in Giáo trình Giáo dục học (Trần Thị Hương, Nguyễn Đắc Thanh, Võ Thị Hồng Trước,
 * NXB ĐHSP TP.HCM, 2023), Luật GD 2019, TT 32/2020, TT 20/2018, TT 32/2018, TT 27/2020 & TT 22/2021.
 * Every question includes 4 per-option rationales (optionExplanations) explaining why each choice is right/wrong.
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {};
  window.GDH_DATA.quizzes = window.GDH_DATA.quizzes || {};
  window.GDH_DATA.quizById = window.GDH_DATA.quizById || {};
  window.GDH_DATA.rawSets = window.GDH_DATA.rawSets || {};

  // Tuple: [id, chapterId, diff, question, options[4], correctIndex, optionExplanations[4], explanation, tip, source, disputeNote?]
  const TRAPS_50 = [
    // =========================================================================
    // CHƯƠNG 1: NHẬP MÔN NGHỀ GIÁO (9 câu: trap-01 .. trap-09)
    // =========================================================================
    [
      "trap-01", 1, "hard",
      "Thầy Minh là giáo viên Vật lý trường THPT công lập X, đã hoàn thành đầy đủ mọi tiết dạy và nhiệm vụ tại trường. Một trường tư thục mời thầy ký hợp đồng thỉnh giảng cuối tuần; thầy chỉ báo miệng với Tổ trưởng chuyên môn rồi đi dạy. Theo Điều lệ trường trung học (2020), việc làm của thầy Minh có đúng quy định không?",
      [
        "Đúng, vì Luật Giáo dục chỉ yêu cầu giáo viên bảo đảm hoàn thành nhiệm vụ nơi công tác.",
        "Đúng, vì Tổ trưởng chuyên môn là người trực tiếp quản lý kế hoạch giảng dạy của giáo viên.",
        "Không đúng, vì ngoài việc hoàn thành nhiệm vụ tại trường, thầy còn phải được sự đồng ý của Hiệu trưởng bằng văn bản.",
        "Không đúng, vì giáo viên trường công lập bị cấm tuyệt đối không được ký hợp đồng thỉnh giảng ở trường tư thục."
      ],
      2,
      [
        "Chỉ bảo đảm hoàn thành nhiệm vụ là chưa đủ theo Điều lệ trường trung học (2020); còn thiếu điều kiện thủ tục phê duyệt.",
        "Tổ trưởng chuyên môn không có thẩm quyền cho phép giáo viên đi thỉnh giảng ngoài trường, và báo miệng cũng không hợp lệ.",
        "Điều lệ trường trung học (2020) quy định rõ: giáo viên được thỉnh giảng với điều kiện hoàn thành nhiệm vụ nơi công tác VÀ được sự đồng ý của Hiệu trưởng bằng văn bản.",
        "Giáo viên vẫn được quyền hợp đồng thỉnh giảng, nghiên cứu khoa học tại cơ sở giáo dục khác nếu đáp ứng đủ 2 điều kiện quy định."
      ],
      "Theo Giáo trình GDH (tr.16, dẫn Điều lệ trường trung học 2020), quyền thỉnh giảng của giáo viên trung học đòi hỏi đồng thời 2 điều kiện: (1) hoàn thành nhiệm vụ nơi công tác và (2) được sự đồng ý của Hiệu trưởng bằng văn bản.",
      "Nhớ đủ 2 vế thỉnh giảng: Hoàn thành NV + Hiệu trưởng đồng ý BẰNG VĂN BẢN.",
      "Giáo trình GDH – Tr.16 (TT 32/2020)"
    ],
    [
      "trap-02", 1, "hard",
      "Cô Lan (giáo viên THCS) tự đăng ký một khóa học thạc sĩ ngoài kế hoạch của nhà trường và tự ý xin nghỉ tiết để đi học, sau đó yêu cầu nhà trường vẫn phải trả nguyên lương và phụ cấp theo quyền lợi giáo viên. Theo Điều lệ trường trung học (2020), yêu cầu của cô Lan có cơ sở không?",
      [
        "Không, vì giáo viên chỉ được hưởng nguyên lương và phụ cấp khi được cấp có thẩm quyền cử đi học tập, bồi dưỡng.",
        "Có, vì mọi giáo viên đều có quyền được tạo điều kiện nâng cao trình độ và hưởng nguyên lương khi đi học.",
        "Có, miễn là cô Lan tự tìm giáo viên khác dạy thay trong các tiết mình nghỉ.",
        "Không, vì giáo viên đang công tác không được phép theo học trình độ thạc sĩ."
      ],
      0,
      [
        "Điều lệ trường trung học (2020) quy định rõ: được hưởng nguyên lương, phụ cấp và các chế độ chính sách khác KHI ĐƯỢC CẤP CÓ THẨM QUYỀN CỬ đi học tập, bồi dưỡng.",
        "Quyền được tạo điều kiện học tập không đồng nghĩa với việc tự ý đi học ngoài diện cử đi vẫn đương nhiên hưởng nguyên lương.",
        "Việc tự nhờ dạy thay không thay thế được quyết định cử đi học của cấp có thẩm quyền về chế độ tiền lương.",
        "Giáo viên hoàn toàn được khuyến khích nâng cao trình độ chuyên môn, nghiệp vụ theo đúng quy định."
      ],
      "Giáo trình GDH (tr.16) nêu rõ điểm c quyền giáo viên trung học: được hưởng nguyên lương, phụ cấp theo lương khi được cấp có thẩm quyền cử đi học tập, bồi dưỡng.",
      "Từ khóa pháp lý: hưởng nguyên lương ↔ 'được cấp có thẩm quyền cử đi'.",
      "Giáo trình GDH – Tr.16 (TT 32/2020)"
    ],
    [
      "trap-03", 1, "hard",
      "Anh Hùng tốt nghiệp bằng Cử nhân Toán ứng dụng (không thuộc ngành đào tạo giáo viên) và muốn trở thành giáo viên dạy Toán tại một trường THPT. Theo Điều lệ trường trung học (2020), anh Hùng có đạt trình độ chuẩn đào tạo ngay không và cần bổ sung gì?",
      [
        "Đạt ngay, vì anh đã có bằng cử nhân đúng chuyên ngành Toán học.",
        "Không đạt và không thể trở thành giáo viên THPT nếu không học lại từ đầu bằng Cử nhân Sư phạm Toán.",
        "Chưa đạt ngay; anh cần học thêm chứng chỉ bồi dưỡng nghiệp vụ sư phạm giáo dục trung học theo quy định.",
        "Chưa đạt ngay; anh bắt buộc phải có bằng Thạc sĩ Toán học thì mới được miễn học sư phạm."
      ],
      2,
      [
        "Chỉ có bằng cử nhân chuyên ngành mà thiếu nghiệp vụ sư phạm thì chưa đủ trình độ chuẩn đào tạo giáo viên.",
        "Điều lệ 2020 mở cơ chế cho cử nhân chuyên ngành phù hợp bổ sung chứng chỉ nghiệp vụ sư phạm chứ không buộc học lại từ đầu.",
        "Chuẩn đào tạo GV trung học là có bằng cử nhân ngành đào tạo GV trung học HOẶC bằng cử nhân chuyên ngành phù hợp VÀ chứng chỉ bồi dưỡng nghiệp vụ sư phạm giáo dục trung học.",
        "Quy định trình độ chuẩn không yêu cầu bằng thạc sĩ để thay thế chứng chỉ bồi dưỡng nghiệp vụ sư phạm."
      ],
      "Theo Giáo trình GDH (tr.22), trình độ chuẩn đào tạo giáo viên trung học là bằng cử nhân ngành đào tạo GV trung học, HOẶC bằng cử nhân chuyên ngành phù hợp kèm chứng chỉ bồi dưỡng nghiệp vụ sư phạm giáo dục trung học.",
      "2 con đường đạt chuẩn: Cử nhân Sư phạm HOẶC Cử nhân chuyên ngành + Chứng chỉ NVSP.",
      "Giáo trình GDH – Tr.21–22 (Điều lệ 2020)"
    ],
    [
      "trap-04", 1, "hard",
      "Trong Chuẩn nghề nghiệp giáo viên cơ sở giáo dục phổ thông (Thông tư 20/2018/TT-BGDĐT), Tiêu chí 7 “Tư vấn và hỗ trợ học sinh” thuộc Tiêu chuẩn nào dưới đây?",
      [
        "Tiêu chuẩn 3: Xây dựng môi trường giáo dục.",
        "Tiêu chuẩn 2: Phát triển chuyên môn, nghiệp vụ.",
        "Tiêu chuẩn 4: Phát triển mối quan hệ giữa nhà trường, gia đình và xã hội.",
        "Tiêu chuẩn 1: Phẩm chất nhà giáo."
      ],
      1,
      [
        "Tiêu chuẩn 3 chỉ gồm 3 tiêu chí: Tiêu chí 8 (Văn hóa nhà trường), Tiêu chí 9 (Quyền dân chủ) và Tiêu chí 10 (Trường học an toàn, phòng chống bạo lực học đường).",
        "Tiêu chuẩn 2 gồm 5 tiêu chí (từ Tiêu chí 3 đến Tiêu chí 7), trong đó Tiêu chí 7 chính là “Tư vấn và hỗ trợ học sinh”.",
        "Tiêu chuẩn 4 gồm Tiêu chí 11 (Hợp tác với cha mẹ HS), Tiêu chí 12 (Phối hợp dạy học) và Tiêu chí 13 (Phối hợp giáo dục đạo đức, lối sống).",
        "Tiêu chuẩn 1 chỉ gồm 2 tiêu chí: Tiêu chí 1 (Đạo đức nhà giáo) và Tiêu chí 2 (Phong cách nhà giáo)."
      ],
      "Đây là bẫy cực hay sai khi học thuộc 15 tiêu chí TT 20/2018 (Giáo trình tr.22): “Tư vấn và hỗ trợ học sinh” (Tiêu chí 7) nằm trong Tiêu chuẩn 2 (Phát triển chuyên môn, nghiệp vụ), không thuộc Tiêu chuẩn 3 hay 4!",
      "Cấu trúc số tiêu chí 5 tiêu chuẩn TT 20/2018: 2 – 5 – 3 – 3 – 2 (tổng 15).",
      "Giáo trình GDH – Tr.22 (TT 20/2018)"
    ],
    [
      "trap-05", 1, "hard",
      "Khi bàn về vị thế đội ngũ nhà giáo, nhiều sinh viên dễ nhầm hai cụm từ “chủ đạo” và “quyết định”. Theo Giáo trình Giáo dục học (dẫn văn kiện Ban Chấp hành Trung ương Đảng khóa VIII), phát biểu nào sau đây ghép ĐÚNG vai trò?",
      [
        "Đối với chất lượng giáo dục, đội ngũ giáo viên giữ vai trò quyết định; đối với hoạt động giáo dục ở nhà trường, giáo viên là lực lượng chủ đạo/nòng cốt.",
        "Đối với chất lượng giáo dục, đội ngũ giáo viên giữ vai trò chủ đạo; đối với sự phát triển nhân cách cá nhân, giáo dục giữ vai trò quyết định trực tiếp.",
        "Đối với xã hội, giáo viên là lực lượng gián tiếp giáo dục thế hệ trẻ; đối với chất lượng giáo dục, nhà trường giữ vai trò tiền đề.",
        "Trong mọi mối quan hệ, giáo viên và giáo dục luôn chỉ giữ vai trò chủ đạo, tuyệt đối không dùng từ “quyết định”."
      ],
      0,
      [
        "Chính xác: BCH Trung ương Đảng khóa VIII khẳng định “đội ngũ giáo viên giữ vai trò quyết định chất lượng giáo dục”; còn trong nhà trường GV là lực lượng chủ đạo/nòng cốt.",
        "Sai ở vế sau: đối với phát triển nhân cách cá nhân, giáo dục giữ vai trò CHỦ ĐẠO, còn hoạt động cá nhân mới giữ vai trò quyết định trực tiếp.",
        "Sai hoàn toàn: đối với xã hội, giáo viên là lực lượng TRỰC TIẾP giáo dục và đào tạo thế hệ trẻ.",
        "Bẫy tuyệt đối hóa: cần phân biệt đối tượng đi kèm — với 'nhân cách' là chủ đạo, nhưng với 'chất lượng giáo dục' (NQ TW khóa VIII) là quyết định."
      ],
      "Giáo trình GDH (tr.13) trích rõ: BCH Trung ương Đảng khóa VIII khẳng định “đội ngũ giáo viên giữ vai trò quyết định chất lượng giáo dục và được xã hội tôn vinh”.",
      "Chất lượng giáo dục → GV giữ vai trò QUYẾT ĐỊNH • Nhân cách HS → GD giữ vai trò CHỦ ĐẠO.",
      "Giáo trình GDH – Tr.13"
    ],
    [
      "trap-06", 1, "hard",
      "Cô Hoa đã dạy học 18 năm, đạt chuẩn đào tạo và luôn hoàn thành đủ tiết dạy nên cho rằng việc phát triển nghề nghiệp là hoạt động tự nguyện thêm, chỉ cần thiết với giáo viên mới ra trường. Theo Giáo trình Giáo dục học (dẫn OECD, 2009), nhận định nào ĐÚNG về quan niệm của cô Hoa?",
      [
        "Đúng, vì phát triển nghề nghiệp chủ yếu diễn ra trong giai đoạn đào tạo ở trường sư phạm.",
        "Đúng một phần, vì chỉ các khóa tập huấn chính thức do Sở GD&ĐT tổ chức mới là bắt buộc.",
        "Sai, vì phát triển nghề nghiệp là yêu cầu và nhiệm vụ bắt buộc trong suốt quá trình hoạt động nghề nghiệp, bao gồm cả hoạt động chính thức và không chính thức.",
        "Sai, vì phát triển nghề nghiệp chỉ nhằm đáp ứng tiêu chuẩn ngoại ngữ và tin học theo Thông tư 20/2018."
      ],
      2,
      [
        "Giáo trình (tr.24) nhấn mạnh: phát triển nghề nghiệp không chỉ diễn ra ở trường sư phạm mà diễn ra trong suốt quá trình thực hiện nghề nghiệp.",
        "Theo OECD (2009) dẫn trong giáo trình (tr.24), phát triển nghề nghiệp bao gồm cả hoạt động chính thức lẫn không chính thức (tự học, chia sẻ đồng nghiệp...).",
        "Giáo trình (tr.23–24) khẳng định rõ: phát triển nghề nghiệp giáo viên là YÊU CẦU VÀ NHIỆM VỤ BẮT BUỘC suốt đời nghề, bằng cả con đường chính thức và không chính thức.",
        "Phát triển nghề nghiệp hướng tới toàn diện 5 tiêu chuẩn, 15 tiêu chí chứ không chỉ riêng ngoại ngữ và tin học."
      ],
      "Giáo trình GDH (tr.23–24) xác định rõ 2 điểm hay bị hiểu nhầm: (1) là yêu cầu và nhiệm vụ bắt buộc suốt quá trình hoạt động nghề nghiệp; (2) gồm cả hoạt động chính thức và không chính thức.",
      "Phát triển nghề nghiệp = BẮT BUỘC suốt đời + Chính thức & Không chính thức.",
      "Giáo trình GDH – Tr.23–24"
    ],
    [
      "trap-07", 1, "hard",
      "Một giáo viên THPT ở huyện A được xã phân công phối hợp tham gia công tác phổ cập giáo dục ở địa phương. Theo Điều lệ trường trung học (2020), giáo viên trung học có nhiệm vụ tham gia công tác phổ cập ở cấp học nào sau đây?",
      [
        "Phổ cập giáo dục mầm non cho trẻ 5 tuổi.",
        "Phổ cập giáo dục trung học phổ thông ở địa phương.",
        "Phổ cập giáo dục trung học cơ sở ở địa phương.",
        "Giáo viên THPT không có nhiệm vụ tham gia phổ cập giáo dục ở địa phương."
      ],
      2,
      [
        "Phổ cập mầm non là nhiệm vụ của bậc học mầm non, không ghi trong Điều lệ trường trung học.",
        "Việt Nam chưa phổ cập bắt buộc bậc THPT; văn bản Điều lệ không quy định phổ cập THPT.",
        "Điểm e nhiệm vụ giáo viên trung học (Điều lệ 2020, Giáo trình tr.15) ghi nguyên văn: “Tham gia công tác phổ cập giáo dục trung học cơ sở ở địa phương”.",
        "Điều lệ trường THCS, THPT và trường phổ thông có nhiều cấp học (2020) áp dụng chung cho cả giáo viên THCS và THPT."
      ],
      "Rất nhiều bạn học vội thấy 'giáo viên THPT' liền chọn phổ cập THPT hoặc nghĩ không liên quan — nguyên văn Giáo trình tr.15 (điểm e) ghi rõ: tham gia công tác phổ cập giáo dục TRUNG HỌC CƠ SỞ ở địa phương!",
      "Điều lệ trường trung học 2020 → Phổ cập giáo dục THCS.",
      "Giáo trình GDH – Tr.15 (TT 32/2020)"
    ],
    [
      "trap-08", 1, "hard",
      "Trong tiết dạy Toán, thấy hai học sinh nói chuyện riêng làm gián đoạn bài, cô Mai không quát mắng mà khéo léo đặt một câu hỏi vui liên quan đến bài học rồi gọi chính hai em phát biểu giúp cả lớp quay lại tập trung. Đồng thời, trước buổi học cô đã thiết kế bài giảng theo đúng quy luật tâm lý lứa tuổi. Hai hành động này lần lượt thể hiện đặc điểm nào của hoạt động sư phạm?",
      [
        "Tính khoa học (gọi HS phát biểu) và Tính nghệ thuật (thiết kế bài giảng theo tâm lý lứa tuổi).",
        "Tính nghệ thuật (ứng xử linh hoạt, khéo léo) và Tính khoa học (vận dụng tri thức tâm lý lứa tuổi bài bản).",
        "Đều chỉ thể hiện tính nghệ thuật vì cả hai đều gắn với sáng tạo cá nhân của giáo viên.",
        "Tính mục đích (gọi HS phát biểu) và Tính công cụ (thiết kế bài giảng)."
      ],
      1,
      [
        "Bị đảo ngược hoàn toàn: ứng xử linh hoạt không rập khuôn thuộc Tính nghệ thuật; thiết kế theo quy luật tâm lý thuộc Tính khoa học.",
        "Khéo léo xử lý tình huống bằng ngôn ngữ, câu hỏi vui là Tính nghệ thuật; vận dụng tri thức tâm lý học có hệ thống để thiết kế bài giảng là Tính khoa học.",
        "Hoạt động sư phạm thống nhất biện chứng cả hai mặt: nếu chỉ dùng nghệ thuật mà thiếu cơ sở khoa học tâm lý – giáo dục sẽ thiếu chuẩn xác.",
        "Đây không phải cặp khái niệm phản ánh trực tiếp bản chất khoa học – nghệ thuật của lao động sư phạm."
      ],
      "Cẩn thận thứ tự 'lần lượt' trong câu hỏi! Hành động 1 (xử lý khéo léo trên lớp) = Tính nghệ thuật; Hành động 2 (thiết kế theo tâm lý lứa tuổi) = Tính khoa học.",
      "Đọc kỹ chữ 'lần lượt' kẻo bị đảo thứ tự hai đặc điểm!",
      "Giáo trình GDH – Tr.16–18"
    ],
    [
      "trap-09", 1, "hard",
      "Xét về thành tố “Nghiên cứu khoa học” trong 5 nhóm năng lực nghề nghiệp của giáo viên phổ thông (Giáo trình GDH, tr.21), đâu là mô tả CHÍNH XÁC nhất về phạm vi và thành tố của nhóm năng lực này?",
      [
        "Nghiên cứu khoa học cơ bản thuộc lĩnh vực KHTN hoặc KHXH để công bố bài báo hàn lâm quốc tế.",
        "Nghiên cứu khoa học sư phạm ứng dụng: phát hiện vấn đề, lập đề cương/kế hoạch, tổ chức nghiên cứu, trình bày – công bố – đánh giá kết quả.",
        "Chỉ cần đọc và tóm tắt lại các đề tài nghiên cứu của nhà khoa học, giáo viên phổ thông không cần tổ chức nghiên cứu.",
        "Thu thập, xử lý thông tin hồ sơ học sinh để nắm vững đặc điểm lớp học."
      ],
      1,
      [
        "Bẫy kinh điển: giáo viên phổ thông KHÔNG yêu cầu nhóm năng lực NCKH tự nhiên, xã hội hàn lâm.",
        "Giáo trình tr.21 nêu đủ 4 kỹ năng của nhóm năng lực NCKH sư phạm ứng dụng: phát hiện vấn đề → lập đề cương/kế hoạch → tổ chức nghiên cứu → trình bày, công bố, đánh giá kết quả.",
        "Giáo viên phổ thông phải tự phát hiện vấn đề thực tiễn dạy học và tổ chức nghiên cứu sư phạm ứng dụng.",
        "Thu thập và xử lý thông tin về học sinh thuộc nhóm năng lực số 1 (Tìm hiểu và nắm vững đặc điểm HS)."
      ],
      "Giáo trình GDH (tr.21) liệt kê đầy đủ 4 bước của nhóm năng lực NCKH sư phạm ứng dụng — giúp phân biệt ngay với NCKH cơ bản và nhóm năng lực tìm hiểu HS.",
      "NCKH sư phạm ứng dụng ≠ KHTN/KHXH • Tìm hiểu HS là nhóm 1.",
      "Giáo trình GDH – Tr.21"
    ],

    // =========================================================================
    // CHƯƠNG 2: NHỮNG VẤN ĐỀ CHUNG CỦA GIÁO DỤC HỌC (8 câu: trap-10 .. trap-17)
    // =========================================================================
    [
      "trap-10", 2, "hard",
      "Việt Nam đã trải qua nhiều lần cải cách, đổi mới giáo dục (từ CT 2006 sang CT GDPT 2018) để thích ứng với nền kinh tế tri thức và hội nhập quốc tế. Theo Giáo trình GDH, việc giáo dục “không nhất thành bất biến” và phải cải cách qua từng thời kỳ là tất yếu khách quan do tính chất nào quy định?",
      [
        "Tính phổ biến và vĩnh hằng.",
        "Tính giai cấp.",
        "Tính xã hội – lịch sử.",
        "Tính nhân văn."
      ],
      2,
      [
        "Tính phổ biến và vĩnh hằng giải thích vì sao giáo dục luôn tồn tại ở mọi thời đại, không giải thích sự thay đổi/cải cách nội dung qua từng giai đoạn.",
        "Tính giai cấp phản ánh lợi ích của giai cấp cầm quyền (cai trị, áp đặt, chuyên chính), không phải nguyên nhân cải cách thích ứng kinh tế – KH-KT.",
        "Giáo trình khẳng định: giáo dục 'không nhất thành bất biến' do TÍNH XÃ HỘI – LỊCH SỬ; những cải tiến, cải cách giáo dục qua từng thời kỳ phát triển xã hội là một tất yếu khách quan.",
        "Tính nhân văn nói về mục tiêu hướng con người đến cái hay, cái đẹp, cái tốt."
      ],
      "Phân biệt 3 bẫy dễ nhầm nhất Chương 2: tồn tại mãi mãi = Phổ biến & vĩnh hằng; biến đổi/cải cách theo KT-XH = Xã hội – lịch sử; phục vụ cai trị/áp đặt = Giai cấp.",
      "Từ khóa: 'không nhất thành bất biến', 'cải cách tất yếu' → Xã hội – lịch sử.",
      "Giáo trình GDH – Tr.31–32"
    ],
    [
      "trap-11", 2, "hard",
      "Theo Giáo trình Giáo dục học (tr.44–45), khi phân biệt “đặc trưng CHUNG” (của mọi hoạt động xã hội) với “đặc trưng CHỦ YẾU, RIÊNG BIỆT” của hoạt động giáo dục, đặc điểm nào sau đây thuộc nhóm đặc trưng RIÊNG BIỆT của hoạt động giáo dục?",
      [
        "Có độ lâu về thời gian và vận động theo những quy luật khách quan vốn có.",
        "Vận động và phát triển liên tục, kế tiếp của các trạng thái do điều kiện bên trong và bên ngoài tác động.",
        "Luôn có sự tương tác và phối hợp chặt chẽ, thống nhất giữa hoạt động của nhà giáo dục và người được giáo dục.",
        "Biểu hiện thông qua hoạt động của con người."
      ],
      2,
      [
        "Độ lâu về thời gian và tuân theo quy luật khách quan được sách (tr.44) xếp vào nhóm ĐẶC TRƯNG CHUNG của mọi hoạt động xã hội.",
        "Vận động liên tục, kế tiếp các trạng thái và chịu tác động điều kiện trong/ngoài cũng thuộc nhóm ĐẶC TRƯNG CHUNG (tr.44).",
        "Chính xác: tương tác thống nhất hai mặt giữa nhà giáo dục (chủ đạo) và người học (tích cực, chủ động) tạo thành quan hệ giáo dục là ĐẶC TRƯNG CHỦ YẾU, RIÊNG BIỆT (tr.44–45).",
        "Biểu hiện thông qua hoạt động con người là đặc trưng chung của mọi hoạt động xã hội (tr.44)."
      ],
      "Đây là phần rất nhiều sinh viên mất điểm ở Đề tổng ôn 2 câu 49! Giáo trình (tr.44–45) tách rất rạch ròi 2 đoạn: Đặc trưng CHUNG (định hướng, độ lâu thời gian, vận động liên tục, quy luật khách quan, qua HĐ con người) vs. Đặc trưng RIÊNG BIỆT (mục đích phát triển nhân cách, tương tác 2 mặt GV–HS, chuỗi tình huống DH–GD).",
      "Soi chữ 'CHUNG' vs 'RIÊNG BIỆT': tương tác GV–HS & chuỗi tình huống DH–GD = RIÊNG BIỆT.",
      "Giáo trình GDH – Tr.44–45"
    ],
    [
      "trap-12", 2, "hard",
      "Một nhóm sinh viên sư phạm thực hiện đề tài nghiên cứu về kỹ năng giao tiếp của học sinh lớp 10 bằng 3 cách: (1) Đọc, phân tích các bài báo và công trình nghiên cứu đã công bố; (2) Khảo sát ý kiến các chuyên gia tâm lý – giáo dục; (3) Phân tích bài viết nhật ký, sản phẩm hoạt động của học sinh. Theo Giáo trình GDH (tr.47), phân loại nào ĐÚNG?",
      [
        "(1) và (2) thuộc nhóm PP nghiên cứu lý luận; (3) thuộc nhóm PP nghiên cứu thực tiễn.",
        "(1) thuộc nhóm PP nghiên cứu lý luận; (2) và (3) thuộc nhóm PP nghiên cứu thực tiễn.",
        "Cả (1), (2), (3) đều thuộc nhóm PP nghiên cứu thực tiễn vì đều đi thu thập dữ liệu.",
        "(1) và (3) thuộc nhóm PP nghiên cứu lý luận vì đều đọc trên văn bản giấy; (2) thuộc thực tiễn."
      ],
      1,
      [
        "Bẫy rất tinh vi: 'Lấy ý kiến chuyên gia' (2) KHÔNG thuộc nhóm lý luận mà nằm trong nhóm PP nghiên cứu THỰC TIỄN (tr.47).",
        "Chính xác theo Giáo trình tr.47: Lý luận = phân tích/tổng hợp tài liệu lí thuyết (sách báo, văn bản, công trình trước); Thực tiễn = quan sát, điều tra (phỏng vấn/ankét), nghiên cứu sản phẩm hoạt động, tổng kết kinh nghiệm, lấy ý kiến chuyên gia, thực nghiệm sư phạm.",
        "Đọc và suy luận từ tài liệu lý thuyết có sẵn (1) là bản chất của nhóm phương pháp nghiên cứu lý luận.",
        "Nhật ký và sản phẩm hoạt động của học sinh (3) là đối tượng thực tiễn sống động, thuộc nhóm PP nghiên cứu thực tiễn."
      ],
      "Giáo trình GDH (tr.47) phân chia rất rõ: nhóm PP nghiên cứu thực tiễn bao gồm cả 'Phương pháp lấy ý kiến chuyên gia' và 'Phương pháp nghiên cứu sản phẩm hoạt động'!",
      "Lý luận = sách báo, nghị quyết, công trình cũ • Thực tiễn = quan sát, ankét, sản phẩm HS, chuyên gia, thực nghiệm.",
      "Giáo trình GDH – Tr.47"
    ],
    [
      "trap-13", 2, "hard",
      "Bé Minh sinh ngày 20/12/2020. Đến tháng 9/2026 (khi bé mới được 5 tuổi 8 tháng tính theo ngày sinh tròn), phụ huynh đưa bé đi nhập học lớp 1 năm học 2026–2027. Theo Điều 28 Luật Giáo dục 2019 (Giáo trình tr.54), bé Minh có đủ tuổi vào lớp 1 không?",
      [
        "Chưa đủ tuổi, vì đến ngày khai giảng tháng 9 bé mới 5 tuổi 8 tháng, chưa tròn 6 tuổi theo ngày sinh.",
        "Đủ tuổi, vì Luật Giáo dục 2019 quy định tuổi vào lớp 1 là 06 tuổi và được tính theo NĂM (2026 − 2020 = 6).",
        "Chưa đủ tuổi, chỉ được nhận nếu nhà trường kiểm tra IQ vượt trội cho học sớm trước tuổi.",
        "Đủ tuổi, nhưng bắt buộc phải đợi sang học kỳ 2 sau ngày sinh nhật 20/12 mới được vào lớp."
      ],
      1,
      [
        "Đây là lỗi hiểu nhầm rất phổ biến: Luật Giáo dục 2019 KHÔNG tính tròn đủ tháng ngày sinh mà tính theo NĂM sinh.",
        "Điều 28 Luật GD 2019 ghi nguyên văn: 'Tuổi của học sinh vào học lớp một là 06 tuổi và được tính theo năm' (tương tự lớp 6 = 11 tuổi, lớp 10 = 15 tuổi đều tính theo năm).",
        "Bé sinh năm 2020 đi học năm 2026 là đúng độ tuổi quy định, không phải diện học sớm vượt tuổi.",
        "Năm học bắt đầu thống nhất từ đầu năm học, không chờ đến sinh nhật mới nhập học."
      ],
      "Điểm 'và được tính theo năm' ở cả 3 khoản a, b, c Điều 28 Luật GD 2019 (Giáo trình tr.54–55) là bẫy vận dụng cực hay: chỉ cần lấy Năm học − Năm sinh = 6 (lớp 1), 11 (lớp 6), 15 (lớp 10).",
      "Điều 28 Luật GD 2019: 6 tuổi (L1) – 11 tuổi (L6) – 15 tuổi (L10), TÍNH THEO NĂM!",
      "Giáo trình GDH – Tr.54–55 (Luật GD 2019)"
    ],
    [
      "trap-14", 2, "hard",
      "Trong một buổi tọa đàm, sinh viên A phát biểu: “Bản chất chung của giáo dục là quá trình xã hội hóa giáo dục, tức là huy động mọi nguồn lực của toàn dân chăm lo cho sự nghiệp giáo dục.” Phát biểu này mắc lỗi nhầm lẫn khái niệm nào?",
      [
        "Không sai, vì 'xã hội hóa con người' và 'xã hội hóa giáo dục' là hai cách gọi đồng nghĩa.",
        "Sai hoàn toàn: bản chất chung của giáo dục là 'xã hội hóa con người' (biến cá thể sinh học thành nhân cách XH), còn 'xã hội hóa giáo dục' là điều kiện huy động nguồn lực toàn xã hội cho giáo dục.",
        "Sai ở vế sau: 'xã hội hóa giáo dục' là quá trình đưa học sinh đi làm thiện nguyện ngoài xã hội.",
        "Sai ở vế đầu: bản chất chung của giáo dục là quá trình tư nhân hóa dịch vụ giáo dục."
      ],
      1,
      [
        "Hai thuật ngữ này có nội hàm hoàn toàn khác nhau và cực kỳ hay bị đánh tráo trong đề trắc nghiệm HCMUE.",
        "Bản chất giáo dục (Ch.2) = quá trình XÃ HỘI HÓA CON NGƯỜI; còn XÃ HỘI HÓA GIÁO DỤC (Ch.3, tr.108) = huy động Đảng, Nhà nước và toàn dân cùng chăm lo nguồn lực cho giáo dục.",
        "Đi làm thiện nguyện thuộc phương thức cống hiến trong HĐTN, không phải khái niệm xã hội hóa giáo dục.",
        "Tư nhân hóa giáo dục là cách hiểu sai lệch, không đúng bản chất xã hội hóa giáo dục ở Việt Nam."
      ],
      "Đừng bao giờ nhầm 'Xã hội hóa con người' (bản chất của giáo dục) với 'Xã hội hóa giáo dục' (huy động nguồn lực toàn dân cho giáo dục — tr.108)!",
      "Xã hội hóa CON NGƯỜI = Bản chất GD • Xã hội hóa GIÁO DỤC = Huy động toàn dân.",
      "Giáo trình GDH – Tr.29 & Tr.108"
    ],
    [
      "trap-15", 2, "hard",
      "Theo Giáo trình Giáo dục học (tr.53–54), hệ thống phẩm chất và năng lực là điểm hội tụ của ba thành phần nào trong cấu trúc nhân cách con người Việt Nam, và thành phần nào giữ vai trò định hướng, hình thành động cơ chiếm lĩnh tri thức?",
      [
        "Thái độ – Tri thức – Kĩ năng; trong đó Thái độ (thế giới quan, lí tưởng, niềm tin, đạo đức) định hướng và tạo động cơ.",
        "Di truyền – Môi trường – Giáo dục; trong đó Giáo dục định hướng và tạo động cơ.",
        "Tri thức – Kĩ năng – Kĩ xảo; trong đó Tri thức giữ vai trò định hướng toàn bộ nhân cách.",
        "Thể chất – Tâm lí – Xã hội; trong đó Thể chất giữ vai trò định hướng hành động."
      ],
      0,
      [
        "Giáo trình tr.54 viết nguyên văn: hệ thống phẩm chất & năng lực là điểm hội tụ của Thái độ – Tri thức – Kĩ năng; trong đó Thái độ định hướng, tạo động cơ, còn Tri thức & Kĩ năng là điều kiện, phương tiện thực hiện lí tưởng.",
        "Di truyền, Môi trường, Giáo dục là các yếu tố tác động đến sự phát triển nhân cách, không phải 3 thành phần cấu trúc phẩm chất – năng lực.",
        "Thiếu mất thành phần Thái độ; tri thức và kĩ năng chỉ là điều kiện, phương tiện chứ không thay thế vai trò định hướng giá trị của thái độ.",
        "Thể chất – Tâm lí – Xã hội là 3 phương diện phát triển nhân cách, không phải 3 thành phần của phẩm chất và năng lực."
      ],
      "Giáo trình GDH (tr.54) nhấn mạnh mối quan hệ nhân quả rất hay hỏi: Thái độ định hướng & hình thành động cơ; Tri thức & Kĩ năng là điều kiện, phương tiện để thực hiện lí tưởng và củng cố niềm tin.",
      "Hội tụ: Thái độ (định hướng, động cơ) + Tri thức & Kĩ năng (điều kiện, phương tiện).",
      "Giáo trình GDH – Tr.53–54"
    ],
    [
      "trap-16", 2, "hard",
      "Trong hai tiết Hóa học liên tiếp: Tiết 1, thầy Nam dùng phản ứng axit – bazơ để giải thích vì sao bôi vôi vào vết ong đốt giúp đỡ đau; Tiết 2, thầy cho học sinh tự tay thực hiện thí nghiệm điều chế xà phòng từ dầu ăn thừa để áp dụng tại nhà. Hai hoạt động này phản ánh rõ nhất cặp nguyên lí giáo dục nào theo thứ tự?",
      [
        "Tiết 1: Học đi đôi với hành • Tiết 2: Lí luận gắn liền với thực tiễn.",
        "Tiết 1: Lí luận gắn liền với thực tiễn • Tiết 2: Học đi đôi với hành.",
        "Cả hai tiết đều chỉ thể hiện nguyên lí Giáo dục nhà trường kết hợp gia đình và xã hội.",
        "Tiết 1: Tính khoa học • Tiết 2: Tính cá biệt."
      ],
      1,
      [
        "Bị đảo ngược thứ tự: giải thích hiện tượng thực tế bằng tri thức khoa học = Lí luận gắn thực tiễn; trực tiếp thao tác/làm sản phẩm = Học đi đôi với hành.",
        "Chuẩn xác theo Giáo trình tr.56–57 và bộ 51 câu GDH: dùng tri thức KH lí giải hiện tượng đời sống → Lí luận gắn thực tiễn; trực tiếp luyện tập, thực hành tạo sản phẩm/kĩ năng → Học đi đôi với hành.",
        "Chưa có sự tham gia phối hợp trực tiếp của gia đình hay tổ chức xã hội trong 2 tiết dạy này.",
        "Tính khoa học và Tính cá biệt không phải tên gọi của 3 thành tố Nguyên lí giáo dục Điều 3 Luật GD 2019."
      ],
      "Đây là cặp bẫy kinh điển của Điều 3 Luật GD 2019: 'dùng lí thuyết giải thích hiện tượng' = Lí luận gắn thực tiễn; 'HS trực tiếp thao tác, luyện tập, làm sản phẩm' = Học đi đôi với hành.",
      "Giải thích hiện tượng → Lí luận gắn thực tiễn • Tự tay thao tác làm → Học đi đôi với hành.",
      "Giáo trình GDH – Tr.56–57 (Điều 3 Luật GD 2019)"
    ],
    [
      "trap-17", 2, "hard",
      "So sánh vai trò của 3 lực lượng giáo dục trong nguyên tắc phối hợp (Giáo trình GDH, phần 3.2.3), nhận định nào sau đây là CHÍNH XÁC nhất theo nguyên văn tài liệu?",
      [
        "Nhà trường, gia đình và xã hội đều giữ vai trò chủ đạo ngang nhau trong hoạt động giáo dục học sinh.",
        "Gia đình giữ vai trò chủ đạo vì gần gũi học sinh nhất; nhà trường chủ động phối hợp định hướng chuyên môn.",
        "Nhà trường giữ vai trò chủ đạo phối hợp; gia đình và xã hội giữ vai trò chủ động phối hợp theo định hướng giáo dục chung của nhà trường.",
        "Nhà trường chịu trách nhiệm toàn bộ việc dạy chữ, còn việc giáo dục đạo đức hoàn toàn giao cho gia đình và xã hội."
      ],
      2,
      [
        "Không ngang vai trò: chỉ có giáo dục nhà trường mới giữ vai trò CHỦ ĐẠO.",
        "Đảo ngược vai trò: gia đình là nền tảng ban đầu và giữ vai trò CHỦ ĐỘNG phối hợp, không phải chủ đạo.",
        "Đúng nguyên văn giáo trình: Nhà trường = CHỦ ĐẠO phối hợp; Gia đình & Xã hội = CHỦ ĐỘNG phối hợp theo định hướng giáo dục chung của trường.",
        "Sai hoàn toàn nguyên tắc kết hợp dạy chữ với dạy người và thống nhất 3 môi trường giáo dục."
      ],
      "Rất dễ bị đánh lừa giữa hai từ gần giống hệt nhau: 'CHỦ ĐẠO' (Nhà trường) và 'CHỦ ĐỘNG' (Gia đình & Xã hội)!",
      "Soi kỹ 1 chữ: Nhà trường = CHỦ ĐẠO • Gia đình & Xã hội = CHỦ ĐỘNG.",
      "Giáo trình GDH – Tr.77–78"
    ],

    // =========================================================================
    // CHƯƠNG 3: HOẠT ĐỘNG GIÁO DỤC Ở TRƯỜNG PHỔ THÔNG (11 câu: trap-18 .. trap-28)
    // =========================================================================
    [
      "trap-18", 3, "hard",
      "Vào đầu năm học, lớp 11A1 bầu Nam làm Lớp trưởng cho học kỳ 1 và tiếp tục tín nhiệm bầu làm Lớp trưởng học kỳ 2. Sang năm lớp 12, tập thể lớp lại muốn bầu Nam làm Lớp trưởng tiếp. Theo Điều lệ trường trung học (2020) trích trong Giáo trình GDH (tr.70), Nam có được tiếp tục làm Lớp trưởng năm lớp 12 hay không?",
      [
        "Được, vì Nam giữ chức vụ ở hai năm học khác nhau chứ không phải hai học kỳ liên tiếp.",
        "Không, vì một học sinh chỉ được làm lớp trưởng tối đa 1 học kỳ trong suốt cả ba năm học THPT.",
        "Được, miễn là giáo viên chủ nhiệm đồng ý và tập thể lớp đạt 100% biểu quyết.",
        "Không, vì học sinh đảm nhận nhiệm vụ Ban cán sự lớp không quá 2 học kỳ trong một cấp học."
      ],
      3,
      [
        "Quy định tính tổng thời gian đảm nhận nhiệm vụ trong cả cấp học (không quá 2 học kỳ), không phân biệt liên tiếp hay ngắt quãng giữa các năm học.",
        "Giới hạn quy định trong sách là không quá 2 học kỳ trong một cấp học, không phải 1 học kỳ.",
        "Quy định giới hạn không quá 2 học kỳ/cấp học là quy định bắt buộc của Điều lệ, không bị thay đổi bởi sự đồng ý của GVCN hay biểu quyết lớp.",
        "Giáo trình GDH (tr.70) ghi rõ: Mỗi lớp có 1 lớp trưởng và 1 hoặc 2 lớp phó do tập thể HS bầu vào đầu mỗi học kỳ; học sinh đảm nhận nhiệm vụ này không quá 2 học kỳ trong một cấp học."
      ],
      "Câu hỏi vận dụng trực tiếp từ Giáo trình GDH tr.70 (mục 3.1.4 – Các tổ chức của học sinh): Ban cán sự lớp được bầu đầu mỗi học kỳ và mỗi học sinh chỉ đảm nhận tối đa 2 học kỳ trong cả một cấp học để tạo cơ hội rèn luyện tự quản cho nhiều em.",
      "Ban cán sự lớp: 1 lớp trưởng + 1–2 lớp phó • Bầu đầu mỗi HK • Tối đa 2 HK / cấp học!",
      "Giáo trình GDH – Tr.70 (TT 32/2020)"
    ],
    [
      "trap-19", 3, "hard",
      "Đầu năm học mới, cô Hương (GVCN lớp 10A2) chỉ định luôn bạn học giỏi nhất làm Lớp trưởng và 3 bạn khác làm Lớp phó phụ trách học tập, phong trào, lao động cho cả năm học để lớp nhanh ổn định. Theo Giáo trình GDH (tr.70), cách làm của cô Hương vi phạm mấy quy định về tổ chức lớp học?",
      [
        "Không vi phạm, vì GVCN có toàn quyền sắp xếp nhân sự lớp học để quản lý hiệu quả.",
        "Chỉ vi phạm 1 điểm là số lượng lớp phó vượt quá 2 bạn.",
        "Vi phạm cả 3 điểm: tự chỉ định (đúng là tập thể bầu), bầu 3 lớp phó (đúng là 1 hoặc 2 lớp phó) và giao nhiệm kỳ cả năm (đúng là bầu vào đầu mỗi học kỳ).",
        "Chỉ vi phạm 1 điểm là chưa lấy ý kiến phụ huynh học sinh trước khi chỉ định."
      ],
      2,
      [
        "GVCN đóng vai trò cố vấn tự quản, không tự ý áp đặt chỉ định cán bộ lớp thay tập thể học sinh.",
        "Ngoài việc vượt số lượng 1–2 lớp phó, cô Hương còn sai về cách thức hình thành (chỉ định thay vì bầu) và thời hạn bầu (đầu mỗi học kỳ).",
        "Đủ 3 chi tiết nguyên văn Giáo trình tr.70: (1) do tập thể học sinh bầu ra; (2) gồm 1 lớp trưởng và 1 hoặc 2 lớp phó; (3) bầu vào đầu mỗi học kỳ.",
        "Điều lệ không yêu cầu lấy ý kiến phụ huynh khi bầu Ban cán sự lớp."
      ],
      "Một câu ghép 3 bẫy nhỏ trên đúng 2 dòng sách giáo trình (tr.70): Tập thể bầu (không chỉ định) + 1 lớp trưởng & 1 hoặc 2 lớp phó + bầu vào đầu MỖI HỌC KÌ!",
      "Soi kỹ 3 con số ở tr.70: 1 lớp trưởng • 1 hoặc 2 lớp phó • bầu ĐẦU MỖI HỌC KÌ.",
      "Giáo trình GDH – Tr.70"
    ],
    [
      "trap-20", 3, "hard",
      "Trường phổ thông nhiều cấp học X bố trí lớp 4A có 38 học sinh và lớp 8B có 44 học sinh. Đối chiếu quy định sĩ số lớp học trong Giáo trình GDH (tr.69–70), nhận xét nào sau đây ĐÚNG?",
      [
        "Cả lớp 4A và lớp 8B đều vượt quá sĩ số tối đa quy định.",
        "Lớp 4A vượt quá sĩ số tối đa (quy định tiểu học không quá 35 HS), còn lớp 8B đạt quy định (trung học không quá 45 HS).",
        "Cả lớp 4A và lớp 8B đều đạt quy định vì trường phổ thông quy định chung tối đa 45 học sinh/lớp.",
        "Lớp 4A đạt quy định (tiểu học không quá 40 HS), còn lớp 8B vượt quá quy định (THCS không quá 40 HS)."
      ],
      1,
      [
        "Lớp 8B có 44 học sinh là vẫn nằm trong giới hạn không quá 45 học sinh ở bậc trung học.",
        "Giáo trình GDH (tr.69–70) quy định rõ: mỗi lớp học có không quá 35 học sinh ở tiểu học và không quá 45 học sinh ở trung học (THCS & THPT).",
        "Mức trần 45 học sinh chỉ áp dụng cho trung học; tiểu học giới hạn thấp hơn (35 học sinh/lớp).",
        "Không có mốc 40 học sinh trong Điều lệ trường phổ thông 2020."
      ],
      "Mốc sĩ số rất dễ bị hỏi dưới dạng tình huống thực tế (Giáo trình tr.69–70): Tiểu học ≤ 35 HS/lớp • Trung học (THCS, THPT) ≤ 45 HS/lớp.",
      "Sĩ số tối đa: Tiểu học ≤ 35 • Trung học ≤ 45.",
      "Giáo trình GDH – Tr.69–70 (Điều lệ 2020)"
    ],
    [
      "trap-21", 3, "hard",
      "Trong lễ phân công đầu năm tại trường THPT Y, nhân viên thư viện, nhân viên thiết bị giáo dục và nhân viên y tế học đường băn khoăn mình thuộc tổ nào trong cơ cấu nhà trường. Theo Giáo trình GDH (tr.68), cách xếp ĐÚNG là:",
      [
        "Cả ba nhân viên (thư viện, thiết bị giáo dục, y tế) đều thuộc Tổ văn phòng vì không trực tiếp đứng lớp giảng dạy.",
        "Nhân viên thư viện và thiết bị giáo dục thuộc Tổ chuyên môn; nhân viên y tế trường học thuộc Tổ văn phòng.",
        "Nhân viên y tế thuộc Tổ chuyên môn Sinh học; nhân viên thư viện và thiết bị thuộc Tổ văn phòng.",
        "Cả ba nhân viên đều thuộc một bộ phận độc lập gọi là Tổ hỗ trợ học tập, không nằm trong Tổ chuyên môn hay Tổ văn phòng."
      ],
      1,
      [
        "Đây là bẫy cảm tính cực dễ sai! Nhiều bạn cứ nghĩ không đứng lớp = Tổ văn phòng, nhưng sách quy định rất khác.",
        "Giáo trình tr.68 ghi nguyên văn: Tổ chuyên môn gồm Hiệu trưởng, PHT, giáo viên, viên chức làm công tác thư viện, thiết bị giáo dục, cán bộ tư vấn học sinh; còn Tổ văn phòng gồm văn thư, kế toán, thủ quỹ, y tế trường học và nhân viên khác.",
        "Y tế trường học thuộc Tổ văn phòng (không xếp vào Tổ chuyên môn Sinh học).",
        "Cơ cấu trường phổ thông theo Điều lệ 2020 chỉ chia Tổ chuyên môn và Tổ văn phòng, không có 'Tổ hỗ trợ học tập'."
      ],
      "Chi tiết cực đắt trong Giáo trình tr.68: Thư viện, Thiết bị giáo dục, Tư vấn học sinh → TỔ CHUYÊN MÔN • Văn thư, Kế toán, Thủ quỹ, Y tế → TỔ VĂN PHÒNG!",
      "Mẹo nhớ: Phục vụ trực tiếp học/dạy (Thư viện, Thiết bị, Tư vấn HS) → Tổ CM • Hành chính/sức khỏe (Văn thư, Kế toán, Thủ quỹ, Y tế) → Tổ VP.",
      "Giáo trình GDH – Tr.68 (Điều lệ 2020)"
    ],
    [
      "trap-22", 3, "hard",
      "Đầu năm học, Tổ chuyên môn Ngữ văn gồm 12 giáo viên họp bỏ phiếu bầu cô An làm Tổ trưởng và thầy Bình làm Tổ phó, sau đó tuyên bố quyết định có hiệu lực ngay mà không trình Hiệu trưởng. Theo Giáo trình GDH (tr.68), quy trình này ĐÚNG hay SAI?",
      [
        "Đúng, vì Tổ trưởng và Tổ phó tổ chuyên môn do các giáo viên trong tổ trực tiếp bầu ra theo nguyên tắc dân chủ.",
        "Sai, vì Tổ trưởng và 1–2 Tổ phó do Hiệu trưởng bổ nhiệm trên cơ sở giới thiệu của tổ chuyên môn vào đầu năm học.",
        "Sai, vì tổ chuyên môn chỉ có Tổ trưởng, không có chức danh Tổ phó.",
        "Đúng, miễn là có chữ ký xác nhận của Chủ tịch Công đoàn nhà trường."
      ],
      1,
      [
        "Khác với Ban cán sự lớp (tập thể HS bầu), chức danh Tổ trưởng/Tổ phó tổ chuyên môn không tự có hiệu lực chỉ bằng phiếu bầu nội bộ.",
        "Giáo trình tr.68 ghi rõ: mỗi tổ chuyên môn có tổ trưởng, từ 1 đến 2 tổ phó chịu sự quản lí chỉ đạo của Hiệu trưởng, do HIỆU TRƯỞNG BỔ NHIỆM trên cơ sở giới thiệu của tổ chuyên môn và giao nhiệm vụ vào đầu năm học.",
        "Tổ chuyên môn có tổ trưởng và từ 1 đến 2 tổ phó.",
        "Thẩm quyền bổ nhiệm và giao nhiệm vụ thuộc về Hiệu trưởng, không phải Chủ tịch Công đoàn."
      ],
      "Phân biệt cực kỹ thẩm quyền trong trường phổ thông (tr.68–70): Cán bộ lớp & tổ trưởng HS → tập thể bầu; Tổ trưởng/tổ phó Tổ CM → Hiệu trưởng BỔ NHIỆM trên cơ sở giới thiệu của tổ CM.",
      "Tổ CM giới thiệu → Hiệu trưởng BỔ NHIỆM (1 tổ trưởng + 1–2 tổ phó).",
      "Giáo trình GDH – Tr.68"
    ],
    [
      "trap-23", 3, "hard",
      "Về lịch sinh hoạt định kỳ của Tổ văn phòng trong trường tiểu học và trung học, Giáo trình Giáo dục học (tr.68) quy định tần suất chuẩn là bao nhiêu?",
      [
        "Mỗi tuần một lần vào chiều thứ Sáu.",
        "Hai tuần một lần và các sinh hoạt khác khi có nhu cầu công việc hoặc khi Hiệu trưởng yêu cầu.",
        "Mỗi tháng một lần vào đầu tháng cùng phiên họp Hội đồng sư phạm.",
        "Mỗi học kỳ hai lần (đầu học kỳ và cuối học kỳ)."
      ],
      1,
      [
        "Mỗi tuần một lần là nhịp sinh hoạt lớp của học sinh, không phải chu kỳ định kỳ của Tổ văn phòng.",
        "Giáo trình tr.68 ghi nguyên văn: “Tổ văn phòng sinh hoạt hai tuần một lần và các sinh hoạt khác khi có nhu cầu công việc hay khi hiệu trưởng yêu cầu.”",
        "Không phải một tháng một lần; tần suất chuẩn là 2 tuần/lần.",
        "Một học kỳ hai lần là quá thưa so với quy định Điều lệ trường phổ thông."
      ],
      "Con số nhỏ nhưng siêu dễ ra câu đánh đố đọc sách: Tổ văn phòng sinh hoạt định kỳ 2 TUẦN MỘT LẦN (Giáo trình tr.68).",
      "Tổ văn phòng: sinh hoạt 2 tuần/lần + đột xuất khi Hiệu trưởng yêu cầu.",
      "Giáo trình GDH – Tr.68"
    ],
    [
      "trap-24", 3, "hard",
      "Một học sinh lớp 11B từng bị kỷ luật cảnh cáo ở học kỳ 1 nhưng sang học kỳ 2 đã tiến bộ rõ rệt. Hiệu trưởng trường THPT Z muốn lập Hội đồng kỷ luật để XÓA kỷ luật cho em, đồng thời mời Trưởng ban đại diện cha mẹ học sinh của trường tham dự. Hai việc làm này có đúng quy định trong Giáo trình GDH (tr.69) không?",
      [
        "Sai cả hai: Hội đồng kỷ luật chỉ họp để xử phạt (không xóa kỷ luật) và không có sự tham gia của phụ huynh.",
        "Đúng một phần: được mời Trưởng ban đại diện CMHS, nhưng Hội đồng kỷ luật phải thành lập cố định từ đầu năm học chứ không lập riêng cho vụ việc này.",
        "Đúng hoàn toàn: Hội đồng kỷ luật được lập theo từng vụ việc để XÉT HOẶC XÓA kỷ luật đối với học sinh, và thành phần có Trưởng ban đại diện CMHS của trường.",
        "Sai một phần: được họp xóa kỷ luật, nhưng thành phần chỉ gồm Ban giám hiệu và toàn thể giáo viên chủ nhiệm các lớp trong trường."
      ],
      2,
      [
        "Giáo trình tr.69 ghi rõ mục đích của Hội đồng kỷ luật là 'xét hoặc xoá kỉ luật đối với học sinh' và có thành phần Trưởng ban đại diện CMHS trường.",
        "Nhầm với Hội đồng thi đua khen thưởng (lập đầu mỗi năm học)! Hội đồng kỷ luật được thành lập THEO TỪNG VỤ VIỆC.",
        "Đúng từng chữ theo Giáo trình tr.69: Hội đồng kỷ luật lập theo từng vụ việc để xét/xóa kỷ luật; Chủ tịch là Hiệu trưởng; gồm PHT, Bí thư Đoàn, TPT Đội, GVCN lớp có HS phạm lỗi, một số GV có kinh nghiệm GD và Trưởng ban đại diện CMHS trường.",
        "Chỉ có GVCN lớp có HS phạm lỗi (không phải toàn thể GVCN các lớp như Hội đồng thi đua khen thưởng)."
      ],
      "Cặp so sánh cực đỉnh ở tr.68–69: Hội đồng TĐKT (lập đầu năm học • có các GVCN, tổ trưởng CM/VP • KHÔNG có CMHS) vs. Hội đồng Kỉ luật (lập THEO TỪNG VỤ VIỆC • xét HOẶC xóa kỷ luật • CÓ Trưởng ban ĐD CMHS trường & GVCN lớp có HS phạm lỗi).",
      "HĐ Kỉ luật = Theo vụ việc + Xét/XÓA kỉ luật + Có Trưởng ban ĐD CMHS!",
      "Giáo trình GDH – Tr.68–69"
    ],
    [
      "trap-25", 3, "hard",
      "Trong một câu hỏi về cơ cấu các tổ chức của học sinh (Giáo trình GDH, tr.70), sinh viên thường nhầm cấp độ giữa “Lớp học” và “Tổ học sinh”. Khẳng định nào dưới đây mô tả CHÍNH XÁC phân cấp này?",
      [
        "Tổ học sinh là tổ chức học tập cơ sở của trường phổ thông; Lớp học là đơn vị cơ sở của khối lớp.",
        "Lớp học là tổ chức học tập cơ sở ở trường phổ thông; Tổ là đơn vị cơ sở của lớp học (do tổ bầu tổ trưởng, tổ phó).",
        "Lớp học chỉ là đơn vị hành chính; nhóm ngoại khóa văn nghệ – thể thao mới là đơn vị cơ sở của lớp.",
        "Tổ trưởng và tổ phó của tổ học sinh do Lớp trưởng trực tiếp bổ nhiệm để dễ điều hành."
      ],
      1,
      [
        "Đảo sai hai tầng khái niệm: Lớp học là tổ chức cơ sở của TRƯỜNG, còn Tổ là đơn vị cơ sở của LỚP.",
        "Nguyên văn Giáo trình tr.70 (trang sách bạn chụp): “Lớp học là tổ chức học tập cơ sở ở trường phổ thông... Tổ là đơn vị cơ sở của lớp giúp học sinh học tập, rèn luyện theo yêu cầu chung của lớp.”",
        "Các nhóm văn nghệ, TDTT, ngoại khóa học tập là các nhóm hoạt động đều đặn cả năm hoặc có thời hạn, không thay thế Tổ học sinh.",
        "Tổ trưởng và tổ phó do chính TỔ BẦU RA, không do Lớp trưởng bổ nhiệm."
      ],
      "Chú ý đúng cặp từ trong Giáo trình tr.70: Lớp học = tổ chức học tập cơ sở ở TRƯỜNG phổ thông • Tổ học sinh = đơn vị cơ sở của LỚP (tổ tự bầu tổ trưởng, tổ phó).",
      "Trường → Lớp học (cơ sở của trường) → Tổ học sinh (cơ sở của lớp).",
      "Giáo trình GDH – Tr.70"
    ],
    [
      "trap-26", 3, "hard",
      "Khi tổ chức dự án “Sống xanh” cho lớp 10A, thầy Quang tự đặt sẵn 1 đề tài duy nhất, tự chia sẵn công việc chi tiết từng ngày và chỉ yêu cầu mỗi nhóm nộp một bài báo cáo lý thuyết ngắn chép từ mạng. Theo Giáo trình GDH (tr.99), thầy Quang đã làm mờ nhạt mạnh nhất hai đặc điểm nào của phương pháp tổ chức dự án?",
      [
        "Tính khoa học và Tính hệ thống.",
        "Định hướng học sinh (HS được tham gia chọn đề tài, tự lực thực hiện) và Định hướng sản phẩm (tạo sản phẩm thực tiễn có thể sử dụng, giới thiệu).",
        "Định hướng thực tiễn và Định hướng kiểm tra viết.",
        "Tính mục đích và Tính cá biệt."
      ],
      1,
      [
        "Đây là các nguyên tắc/tính chất chung, không phải tên 3 đặc điểm đặc trưng của phương pháp tổ chức dự án.",
        "Giáo trình tr.99 nêu rõ 3 đặc điểm của PP tổ chức dự án: (1) Định hướng thực tiễn; (2) Định hướng học sinh (HS được tham gia chọn đề tài phù hợp khả năng, hứng thú; GV tư vấn); (3) Định hướng sản phẩm (đa số tạo sản phẩm vật chất thực tiễn, không chỉ thu hoạch lý thuyết).",
        "Không có đặc điểm 'Định hướng kiểm tra viết' trong 3 đặc điểm PP tổ chức dự án.",
        "Không gọi đúng tên bộ 3 đặc điểm đặc thù của phương pháp tổ chức dự án (tr.99)."
      ],
      "Ghi nhớ bộ 3 đặc điểm Phương pháp tổ chức dự án (Giáo trình tr.99): (1) Định hướng thực tiễn • (2) Định hướng học sinh • (3) Định hướng sản phẩm.",
      "Dự án = 3 Định hướng: Thực tiễn – Học sinh – Sản phẩm.",
      "Giáo trình GDH – Tr.99"
    ],
    [
      "trap-27", 3, "hard",
      "Trong bài thi tự luận xử lý tình huống sư phạm theo quy trình 5 bước (Giáo trình GDH, tr.110), ở Bước 3 (“Nêu giả thuyết về các phương án giải quyết và lựa chọn phương án tối ưu”), một sinh viên chỉ dám viết đúng 1 phương án tối ưu mà không dám liệt kê thêm các phương án chưa hay vì sợ bị trừ điểm. Nhận xét nào đúng theo giáo trình?",
      [
        "Sinh viên làm hoàn toàn đúng, vì nêu phương án chưa hay sẽ bị coi là thiếu chuẩn mực sư phạm.",
        "Sinh viên chưa đầy đủ theo yêu cầu Bước 3: giáo trình quy định cần nêu các phương án có thể có (kể cả những cách giải quyết không hay, chưa đúng), rồi mới chỉ ra phương án tối ưu nhất.",
        "Việc liệt kê các phương án khác nhau thuộc về Bước 1 (Phân tích dữ kiện), không phải Bước 3.",
        "Bước 3 chỉ yêu cầu chứng minh cơ sở tâm lý học của phương án, không nêu giả thuyết."
      ],
      1,
      [
        "Suy luận cảm tính sai sách! Giáo trình khuyến khích nêu các giả thuyết đối chiếu để làm bật lên tính tối ưu của phương án lựa chọn.",
        "Giáo trình tr.110 viết nguyên văn Bước 3: “nêu ra một cách ngắn gọn, rõ ràng, chính xác các phương án (cách thức) giải quyết có thể có (kể cả những cách giải quyết không hay, chưa đúng), đồng thời chỉ ra phương án hợp lí, tối ưu nhất.”",
        "Bước 1 chỉ phân tích dữ kiện đã cho (đối tượng, chủ thể, hành động, hoàn cảnh, thời gian, không gian).",
        "Chứng minh cơ sở khoa học tâm lý – giáo dục là thực chất của Bước 4 (Chứng minh giả thuyết)."
      ],
      "Một chi tiết cực bất ngờ ở trang 110 giáo trình: Bước 3 chủ động nêu nhiều phương án có thể có — KỂ CẢ những cách không hay, chưa đúng — rồi mới chọn phương án tối ưu!",
      "Bước 3: Nêu nhiều giả thuyết (kể cả cách chưa đúng) → Chọn 1 phương án tối ưu.",
      "Giáo trình GDH – Tr.110"
    ],
    [
      "trap-28", 3, "hard",
      "Về số lượng thành viên Hội đồng trường trung học công lập, khi đối chiếu Giáo trình GDH (tr.68) với văn bản pháp lý hiện hành (Điều 10 Thông tư 32/2020/TT-BGDĐT), sinh viên cần nắm chắc sự khác biệt nào để không mất điểm oan?",
      [
        "Cả hai nguồn đều ghi thống nhất từ 15 đến 21 người.",
        "Giáo trình (tr.68) ghi từ 9 đến 13 người (trùng đáp án đề K49 cũ), còn nguyên văn Điều 10 TT 32/2020 hiện hành quy định số lẻ từ 7 đến 15 người.",
        "Giáo trình ghi 5 đến 9 người, còn TT 32/2020 quy định số chẵn từ 8 đến 14 người.",
        "Hội đồng trường chỉ áp dụng cho trường tư thục, trường công lập không có Hội đồng trường."
      ],
      1,
      [
        "Không có văn bản hay giáo trình nào quy định 15 đến 21 người.",
        "Chính xác: Giáo trình in 2023 (tr.68) chép mốc cũ '9 đến 13 người' (nên đề tổng ôn K49 hay chọn 9–13), trong khi Điều 10 TT 32/2020 hiện hành quy định SỐ LẺ từ 7 đến 15 người (7, 9, 11, 13, 15).",
        "Hội đồng trường luôn có số lượng thành viên là SỐ LẺ để đảm bảo biểu quyết không bị hòa phiếu.",
        "Trường công lập có Hội đồng trường; trường tư thục gọi là Hội đồng quản trị (tr.67)."
      ],
      "Soi thật kỹ 4 phương án trong phòng thi: nếu đề cho '9–13 người' (như Đề 2 C23 theo giáo trình tr.68) thì chọn 9–13; nếu đề hỏi theo Điều 10 TT 32/2020 và có 'số lẻ từ 7–15 người' thì chọn 7–15!",
      "Sách tr.68: 9–13 • TT 32/2020 hiện hành: số lẻ 7–15 • Tư thục = Hội đồng quản trị.",
      "Giáo trình GDH – Tr.67–68 & TT 32/2020",
      "Ghi chú đối chiếu: Sách in HCMUE 2023 (tr.68) ghi 9–13 thành viên; Điều 10 TT 32/2020/TT-BGDĐT hiện hành ghi số lẻ từ 7–15 thành viên."
    ],

    // =========================================================================
    // CHƯƠNG 4: CÔNG TÁC CHỦ NHIỆM LỚP (9 câu: trap-29 .. trap-37)
    // =========================================================================
    [
      "trap-29", 4, "hard",
      "Cô Mai là GVCN lớp 4C. Tự thấy lớp học tốt, cô tự xây dựng kế hoạch đưa lớp đi trải nghiệm nông trại cuối tuần mà chưa trình Hiệu trưởng phê duyệt, đồng thời tự ký quyết định công nhận 5 học sinh xuất sắc cuối năm. Theo Điều lệ trường tiểu học (2020) trích trong Giáo trình GDH (tr.116), cô Mai sai ở đâu?",
      [
        "Không sai, vì GVCN có toàn quyền tự chủ tổ chức hoạt động và quyết định khen thưởng học sinh lớp mình.",
        "Sai cả hai: kế hoạch HĐGD của lớp phải được Hiệu trưởng phê duyệt trước khi thực hiện, và GVCN chỉ hướng dẫn bình bầu, ĐỀ NGHỊ khen thưởng (không tự ký quyết định).",
        "Chỉ sai việc tổ chức đi nông trại; việc tự quyết định khen thưởng học sinh trong lớp thuộc thẩm quyền riêng của GVCN.",
        "Chỉ sai việc chưa xin phép tổ trưởng chuyên môn, còn không cần trình Hiệu trưởng."
      ],
      1,
      [
        "GVCN chịu sự quản lý của Hiệu trưởng, không tự ý thực hiện kế hoạch ngoài phê duyệt hay tự ra quyết định khen thưởng cấp trường.",
        "Giáo trình tr.116 ghi nguyên văn nhiệm vụ GVCN tiểu học: (b) thực hiện HĐGD theo kế hoạch đã xây dựng VÀ ĐƯỢC HIỆU TRƯỞNG PHÊ DUYỆT; (c) hướng dẫn HS bình bầu và ĐỀ NGHỊ khen thưởng, lập danh sách ĐỀ NGHỊ ở lại lớp.",
        "Theo điểm c (tr.116), GVCN chỉ có quyền hướng dẫn bình bầu và ĐỀ NGHỊ khen thưởng.",
        "Thẩm quyền phê duyệt kế hoạch hoạt động giáo dục của lớp thuộc về Hiệu trưởng (điểm b, tr.116)."
      ],
      "Đọc kỹ động từ pháp lý ở tr.116: kế hoạch phải được 'Hiệu trưởng phê duyệt'; khen thưởng / ở lại lớp thì GVCN chỉ 'đề nghị' chứ không tự quyết định!",
      "GVCN tiểu học: Kế hoạch → Hiệu trưởng phê duyệt • Khen thưởng/ở lại lớp → Đề nghị.",
      "Giáo trình GDH – Tr.116 (Điều lệ TH 2020)"
    ],
    [
      "trap-30", 4, "hard",
      "Thầy Tùng chủ nhiệm lớp 11C rất nhiệt tình: mọi kế hoạch 20/11, văn nghệ, trực nhật, họp lớp thầy đều tự đứng ra điều hành trực tiếp từ A đến Z thay Ban cán sự lớp để “đỡ mất thời gian học sinh”. Xét theo 4 chức năng của GVCN (Giáo trình tr.113–114), thầy Tùng đã làm sai lệch bản chất chức năng nào?",
      [
        "Chức năng phối hợp với các lực lượng giáo dục ngoài nhà trường.",
        "Chức năng cố vấn cho hoạt động tự quản của tập thể học sinh — chức năng đặc trưng của GVCN.",
        "Chức năng đại diện nhà trường truyền đạt chủ trương đến học sinh.",
        "Không sai lệch, vì GVCN càng trực tiếp điều hành mọi việc thì chất lượng quản lý càng cao."
      ],
      1,
      [
        "Tình huống diễn ra nội bộ trong lớp học, chưa liên quan đến gia đình hay cộng đồng ngoài trường.",
        "Giáo trình tr.114 nhấn mạnh rõ chức năng ĐẶC TRƯNG (cố vấn tự quản): “GVCN không trực tiếp tổ chức, điều hành công việc của lớp, không làm thay học sinh trong các hoạt động, cũng không ‘khoán trắng’ hay thả lỏng.”",
        "Đây không phải tình huống truyền đạt chủ trương hành chính của Ban giám hiệu.",
        "Làm thay toàn bộ sẽ triệt tiêu tính tự quản, chủ động, sáng tạo của tập thể học sinh."
      ],
      "Ghi nhớ 2 thái cực cần tránh trong chức năng ĐẶC TRƯNG của GVCN (tr.114): KHÔNG làm thay (bao biện) và KHÔNG 'khoán trắng' thả lỏng!",
      "Cố vấn tự quản = Không làm thay + Không khoán trắng.",
      "Giáo trình GDH – Tr.113–114"
    ],
    [
      "trap-31", 4, "hard",
      "Thầy Kiên sau 2 tuần đầu năm học đã đọc hết học bạ và làm xong phiếu khảo sát lớp 10A3 nên tuyên bố: “Công việc tìm hiểu học sinh của năm học này coi như đã hoàn tất, từ tháng 10 trở đi chỉ tập trung dạy và kiểm tra.” Nhận định nào đúng theo Giáo trình GDH (tr.117–118)?",
      [
        "Đúng, vì tìm hiểu học sinh là bước 1 làm một lần duy nhất vào đầu năm học để lập kế hoạch chủ nhiệm.",
        "Sai, vì tìm hiểu học sinh vừa là nội dung vừa là điều kiện, phải thực hiện thường xuyên, liên tục trong suốt năm học chứ không chỉ đầu năm.",
        "Đúng một phần, chỉ cần tìm hiểu lại vào cuối năm học khi viết nhận xét học bạ.",
        "Sai, vì tìm hiểu học sinh chỉ nên dùng quan sát ngẫu nhiên, không nên dùng học bạ hay phiếu khảo sát."
      ],
      1,
      [
        "Đúng là bước 1 khi nhận lớp mới, nhưng KHÔNG phải công việc có thời hạn làm một lần rồi thôi.",
        "Giáo trình khẳng định: tìm hiểu nắm vững đối tượng giáo dục vừa là nội dung vừa là điều kiện; không phải việc làm chóng vánh đầu nhận lớp mà phải thường xuyên, liên tục suốt năm học để cập nhật đầy đủ.",
        "Tâm sinh lý, hoàn cảnh và mối quan hệ học sinh biến động liên tục trong suốt năm học, không chờ đến cuối năm.",
        "Nghiên cứu hồ sơ (lí lịch, học bạ, sổ liên lạc) và phiếu khảo sát đều là 2 trong 5 cách thức tìm hiểu học sinh chuẩn."
      ],
      "Bẫy cực dễ đánh lừa: sinh viên nhớ 'tìm hiểu HS là việc làm đầu tiên' nên tưởng chỉ làm đầu năm — thực tế phải làm THƯỜNG XUYÊN, LIÊN TỤC suốt năm học!",
      "Tìm hiểu HS = Vừa là nội dung, vừa là điều kiện + Làm ĐẦU TIÊN & LIÊN TỤC suốt năm.",
      "Giáo trình GDH – Tr.117–118"
    ],
    [
      "trap-32", 4, "hard",
      "Khi lập kế hoạch chủ nhiệm năm học, cô Trang thực hiện theo trình tự: (1) Phân tích đặc điểm lớp → (2) Xây dựng các biện pháp, điều kiện thực hiện → (3) Xác định mục tiêu, chỉ tiêu → (4) Xây dựng nội dung HĐGD → (5) Phân công lực lượng & tiến độ → (6) Định hướng kiểm tra, điều chỉnh. Cô Trang đã đặt SAI vị trí bước nào?",
      [
        "Đặt sai bước 'Xây dựng các biện pháp, điều kiện thực hiện' lên trước Mục tiêu và Nội dung (đúng phải đứng ở Bước 4, sau Nội dung).",
        "Đặt sai bước 'Phân công lực lượng' đứng trước 'Định hướng kiểm tra' (đúng phải kiểm tra trước rồi mới phân công).",
        "Đặt sai bước 'Phân tích đặc điểm lớp' lên đầu (đúng phải xác định mục tiêu trước rồi mới phân tích lớp).",
        "Trình tự của cô Trang hoàn toàn chính xác vì biện pháp phải có trước khi đặt mục tiêu khả thi."
      ],
      0,
      [
        "Đúng thứ tự 6 bước (P–M–N–B–P–Đ, tr.121–122): (1) Phân tích lớp → (2) Mục tiêu → (3) Nội dung → (4) Biện pháp, điều kiện → (5) Phân công, tiến độ → (6) Định hướng kiểm tra, điều chỉnh.",
        "Bước 5 luôn là Phân công lực lượng & tiến độ, rồi Bước 6 cuối cùng mới là Định hướng kiểm tra, đánh giá và điều chỉnh.",
        "Bước 1 bắt buộc là Phân tích, đánh giá tình hình, đặc điểm lớp học làm căn cứ thực tế.",
        "Chưa xác định Mục tiêu và Nội dung giáo dục thì không thể xây dựng Biện pháp phù hợp với nội dung đó."
      ],
      "Luyện thuộc thần chú 6 chữ vàng: P – M – N – B – P – Đ (Phân tích → Mục tiêu → Nội dung → Biện pháp → Phân công → Định hướng kiểm tra).",
      "P – M – N – B – P – Đ (Biện pháp luôn đứng thứ 4, SAU Nội dung!).",
      "Giáo trình GDH – Tr.121–122"
    ],
    [
      "trap-33", 4, "hard",
      "Lớp 12A1 sắp bước vào kỳ thi tốt nghiệp THPT, nên trong kế hoạch chủ nhiệm học kỳ II, cô Yến vừa bảo đảm đủ các mặt giáo dục đạo đức – thể chất – lao động, vừa đặc biệt nhấn mạnh ưu tiên các hoạt động ôn tập, ổn định tâm lý thi cử và hướng nghiệp chọn trường. Sự nhấn mạnh ưu tiên theo từng giai đoạn này thể hiện tính chất nào của kế hoạch giáo dục lớp chủ nhiệm?",
      [
        "Tính toàn diện.",
        "Tính cụ thể.",
        "Tính trọng tâm.",
        "Tính hệ thống."
      ],
      2,
      [
        "Tính toàn diện là đề cập đến tất cả các mặt giáo dục, không xem nhẹ mặt nào (chính là phần 'vừa bảo đảm đủ các mặt').",
        "Tính cụ thể là nêu rõ từng hoạt động, yêu cầu, thời gian, người thực hiện, nội dung công việc.",
        "Giáo trình định nghĩa: Tính trọng tâm của kế hoạch giáo dục là TÙY TỪNG THỜI GIAN, TỪNG LỚP mà nhấn mạnh đến hoạt động, nội dung ưu tiên nào.",
        "Tính hệ thống không phải tên gọi trong bộ 3 tính chất của kế hoạch chủ nhiệm (Toàn diện – Cụ thể – Trọng tâm)."
      ],
      "Phân biệt 3 tính chất kế hoạch chủ nhiệm: Toàn diện (đủ mọi mặt, không xem nhẹ) • Cụ thể (rõ việc, thời gian, yêu cầu) • Trọng tâm (tùy thời điểm/lớp mà nhấn mạnh ưu tiên).",
      "Nhấn mạnh ưu tiên theo từng giai đoạn/lớp = Tính TRỌNG TÂM.",
      "Giáo trình GDH – Tr.120"
    ],
    [
      "trap-34", 4, "hard",
      "Lớp 10A6 sau hai tháng đầu năm đã xuất hiện rõ 3 nhóm học sinh: nhóm tích cực làm hạt nhân nòng cốt, nhóm chậm tiến và vài em cá biệt hay vi phạm nội quy; tuy nhiên kỷ luật chung của lớp nhìn chung vẫn còn yếu. Theo lý luận 3 giai đoạn phát triển tập thể học sinh (Giáo trình tr.124), lớp 10A6 đang ở giai đoạn nào và đã phải là “tập thể với đầy đủ ý nghĩa giáo dục học” chưa?",
      [
        "Giai đoạn 1 (Hình thành) — chưa phải tập thể đầy đủ ý nghĩa.",
        "Giai đoạn 2 (Phát triển) — ĐÃ là tập thể với đầy đủ ý nghĩa giáo dục học vì đã có nhóm tích cực.",
        "Giai đoạn 2 (Phát triển) — CHƯA phải tập thể với đầy đủ ý nghĩa giáo dục học (phải đạt Giai đoạn 3 mới có đủ ý nghĩa này).",
        "Giai đoạn 3 (Phát triển vững mạnh) — vì lớp đã có sự phân hóa tự nhiên."
      ],
      2,
      [
        "Giai đoạn 1 đặc trưng bởi sự rời rạc, chưa phân hóa rõ thành 3 nhóm có hạt nhân tích cực.",
        "Bẫy lớn! Có nhóm tích cực mới là Giai đoạn 2 (kỷ luật chung vẫn yếu), chưa đạt trình độ tập thể đầy đủ ý nghĩa GDH.",
        "Giáo trình khẳng định: GĐ2 phân hóa 3 nhóm nhưng kỷ luật chung vẫn yếu; chỉ đến GIAI ĐOẠN 3 (có dư luận tập thể vững chắc, kỷ luật tự giác) mới “chính là một tập thể với đầy đủ ý nghĩa của nó về phương diện giáo dục học”.",
        "Giai đoạn 3 không đặc trưng bởi kỷ luật yếu mà bởi tổ chức chặt chẽ, kỷ luật tự giác và dư luận tập thể lành mạnh."
      ],
      "Chi tiết cực hay lừa ở Chương 4: GĐ2 có phân hóa 3 nhóm nhưng kỷ luật chung VẪN CÒN YẾU; chỉ GĐ3 mới là 'tập thể với đầy đủ ý nghĩa về phương diện giáo dục học'!",
      "GĐ2: phân hóa 3 nhóm + kỷ luật còn yếu • GĐ3: dư luận tập thể + đầy đủ ý nghĩa GDH.",
      "Giáo trình GDH – Tr.124–125"
    ],
    [
      "trap-35", 4, "hard",
      "Đầu học kỳ 1, thầy Dũng đặt ra 10 nội quy lớp rất nghiêm khắc, nhưng sau 2 tuần bận việc nên thầy không theo dõi, kiểm tra hay nhắc nhở nữa. Đến tháng sau thầy đặt thêm nội quy mới thì học sinh không chịu nghe theo. Tình huống này vi phạm trực tiếp yêu cầu sư phạm nào khi cụ thể hóa mục tiêu tập thể (Giáo trình tr.128)?",
      [
        "Không để học sinh nghĩ rằng giáo viên chỉ đặt ra yêu cầu theo kiểu “chiếu lệ”, đứt đoạn giữa chừng làm giảm tác dụng các yêu cầu sau.",
        "Không được đặt ra yêu cầu mà phải để học sinh tự do hoàn toàn không có nội quy.",
        "Mỗi học kỳ giáo viên chỉ được phép đặt ra đúng 1 yêu cầu duy nhất.",
        "Phải dùng biện pháp trách phạt tập thể ngay khi có 1 học sinh vi phạm nội quy."
      ],
      0,
      [
        "Giáo trình tr.128 nêu nguyên văn: phải thường xuyên theo dõi, kiểm tra, hỗ trợ trong quá trình thực hiện yêu cầu, không để HS nghĩ GV đặt yêu cầu kiểu “chiếu lệ”, đứt đoạn giữa chừng làm giảm tác dụng các yêu cầu sau đó.",
        "Giáo viên vẫn cần thái độ kiên quyết, tự tin đề ra yêu cầu hợp lý, cần thiết cho quá trình rèn luyện.",
        "Không có giới hạn chỉ 1 yêu cầu mỗi học kỳ; cốt lõi là tính nhất quán, kiên trì theo dõi đến cùng.",
        "Tuyệt đối tránh trách phạt tập thể vô căn cứ (Macarencô); kỷ luật tích cực dựa trên giáo dục ý thức tự giác."
      ],
      "Cụm từ đặc trưng trong sách (tr.128): yêu cầu kiểu 'chiếu lệ', đứt đoạn giữa chừng sẽ phá hủy uy tín của cả những yêu cầu tiếp theo!",
      "4 yêu cầu đưa ra mục tiêu lớp: Kiên quyết tự tin → Giải thích ý nghĩa → Hướng dẫn cách làm → Theo dõi liên tục (tránh 'chiếu lệ').",
      "Giáo trình GDH – Tr.127–128"
    ],
    [
      "trap-36", 4, "hard",
      "Khi giảng về giáo dục kỷ luật tích cực (Giáo trình GDH, tr.128), nhận định nào sau đây thể hiện ĐÚNG tinh thần mối quan hệ giữa kỷ luật tập thể và cá nhân?",
      [
        "Kỷ luật tích cực là sự cưỡng bức nghiêm khắc từ giáo viên để học sinh sợ mà tuân theo.",
        "Trong tập thể, quyền lợi cá nhân luôn phải đặt cao hơn kỷ luật tập thể để tôn trọng cá tính học sinh.",
        "Kỷ luật tích cực là kết quả giáo dục ý thức tự giác; trong tập thể, kỷ luật tập thể phải được đặt trên quyền lợi cá nhân, tuân theo kỷ luật là thái độ văn minh (đồng thời không chèn ép nguyện vọng chính đáng).",
        "Kỷ luật tập thể chỉ cần áp dụng ở giai đoạn 1 khi lớp mới hình thành, sang giai đoạn 3 không cần kỷ luật nữa."
      ],
      2,
      [
        "Giáo trình tr.128 nhấn mạnh ngược lại: “Kỉ luật tích cực không phải là sự cưỡng bức mà chính là kết quả của quá trình giáo dục ý thức ở học sinh”.",
        "Trái ngược nguyên văn tr.128: trong tập thể, kỷ luật tập thể phải được đặt trên quyền lợi cá nhân.",
        "Chuẩn xác nguyên văn Giáo trình tr.128 kết hợp nguyên tắc giáo dục trong tập thể: tự giác, kỷ luật đặt trên quyền lợi cá nhân ích kỷ, tuân thủ kỷ luật là thái độ văn minh, không cực đoan chèn ép nguyện vọng chính đáng.",
        "Giai đoạn 3 vẫn có kỷ luật rất chặt chẽ nhưng đã chuyển hóa thành KỈ LUẬT TỰ GIÁC."
      ],
      "Câu bẫy cực sâu ở tr.128: đọc lướt tưởng câu 'đặt trên quyền lợi cá nhân' là cực đoan nên loại mất — thực tế đó là NGUYÊN VĂN của Giáo trình GDH tr.128!",
      "Tr.128: Kỉ luật tích cực ≠ cưỡng bức • Kỉ luật tập thể đặt trên quyền lợi cá nhân = thái độ văn minh.",
      "Giáo trình GDH – Tr.128"
    ],
    [
      "trap-37", 4, "hard",
      "Cuối học kỳ 1, thầy Bảo (GVCN lớp 10A4) chụp ảnh bảng điểm rèn luyện yếu kém của 4 học sinh vi phạm gửi công khai vào nhóm Zalo chung của phụ huynh cả lớp để “tạo áp lực giúp các em tiến bộ”. Đối chiếu Điều 20 Thông tư 22/2021/TT-BGDĐT (Giáo trình tr.140), việc làm của thầy Bảo sai quy định nào?",
      [
        "Không sai, vì GVCN có trách nhiệm thông báo kết quả học tập, rèn luyện của học sinh cho cha mẹ học sinh.",
        "Sai, vì Điều 20 TT 22/2021 quy định GVCN phải thông báo RIÊNG cho cha mẹ học sinh về quá trình, kết quả rèn luyện và học tập của học sinh.",
        "Sai, vì GVCN không có trách nhiệm đánh giá kết quả rèn luyện học kỳ 1 mà chỉ đánh giá cả năm học.",
        "Không sai, miễn là thầy đã xác nhận việc sửa điểm của giáo viên bộ môn trước khi gửi."
      ],
      1,
      [
        "Đúng là có trách nhiệm thông báo cho cha mẹ HS, nhưng CÁCH THỨC công khai bêu tên trước nhóm chung cả lớp là sai quy định.",
        "Điều 20 TT 22/2021 ghi rất rõ chữ 'RIÊNG': “Thông báo riêng cho cha mẹ học sinh về quá trình, kết quả rèn luyện và học tập của học sinh” để bảo vệ lòng tự trọng, nhân phẩm HS.",
        "Điều 20 TT 22/2021 quy định GVCN đánh giá kết quả rèn luyện TỪNG HỌC KÌ và CẢ NĂM HỌC.",
        "Xác nhận sửa điểm là một trách nhiệm khác, không hợp thức hóa việc công khai điểm yếu của HS lên nhóm chung."
      ],
      "Một từ 'RIÊNG' trong Điều 20 TT 22/2021 (tr.140) mang giá trị sư phạm rất lớn: luôn thông báo RIÊNG cho cha mẹ từng học sinh, không công khai làm tổn thương học sinh!",
      "Điều 20 TT 22/2021: Xác nhận sửa điểm GVBM + ĐG rèn luyện HK & cả năm + Thông báo RIÊNG cho CMHS.",
      "Giáo trình GDH – Tr.140 (TT 22/2021)"
    ],

    // =========================================================================
    // CHƯƠNG 5: HOẠT ĐỘNG TRẢI NGHIỆM (HĐTN-HN 2018) (8 câu: trap-38 .. trap-45)
    // =========================================================================
    [
      "trap-38", 5, "hard",
      "Trong 4 loại hình tổ chức Hoạt động trải nghiệm, hướng nghiệp (CT 2018), loại hình nào giữ vai trò CHỦ ĐẠO và CHỊU TRÁCH NHIỆM CHÍNH trong việc đánh giá kết quả của học sinh theo yêu cầu cần đạt của chương trình?",
      [
        "Sinh hoạt dưới cờ.",
        "Sinh hoạt lớp.",
        "Hoạt động giáo dục theo chủ đề.",
        "Hoạt động câu lạc bộ."
      ],
      2,
      [
        "Sinh hoạt dưới cờ là hoạt động bắt buộc quy mô toàn trường, không giữ vai trò chịu trách nhiệm chính đánh giá YCCĐ từng lớp.",
        "Bẫy rất hay nhầm! GVCN phụ trách chính tiết Sinh hoạt lớp, nhưng loại hình chủ đạo và chịu trách nhiệm chính đánh giá kết quả HS theo YCCĐ lại là HĐGD theo chủ đề.",
        "Giáo trình GDH (tr.170) viết nguyên văn: “Hoạt động giáo dục theo chủ đề là hoạt động bắt buộc, CHỦ ĐẠO trong các loại hình tổ chức HĐTN và CHỊU TRÁCH NHIỆM CHÍNH trong đánh giá kết quả của học sinh theo mục tiêu, YCCĐ của chương trình HĐTN (2018).”",
        "Câu lạc bộ là loại hình tự chọn không bắt buộc, tổ chức ngoài giờ học chính khóa."
      ],
      "Điểm vàng ở Giáo trình tr.170: loại hình CHỦ ĐẠO và CHỊU TRÁCH NHIỆM CHÍNH trong đánh giá YCCĐ HĐTN là HOẠT ĐỘNG GIÁO DỤC THEO CHỦ ĐỀ!",
      "Sinh hoạt lớp → GVCN phụ trách chính • HĐGD theo chủ đề → CHỦ ĐẠO & Đánh giá chính YCCĐ!",
      "Giáo trình GDH – Tr.170"
    ],
    [
      "trap-39", 5, "hard",
      "Trường THPT M tổ chức chuyến đi thực địa tham quan làng nghề gốm truyền thống quy mô toàn khối 10 vào giữa học kỳ 1. Đối chiếu phân loại trong Giáo trình GDH (tr.170), đây là dạng hoạt động nào và khác gì với dạng còn lại?",
      [
        "Hoạt động giáo dục theo chủ đề ĐỊNH KÌ (1–2 HĐ/học kì, quy mô khối/trường); khác với dạng THƯỜNG XUYÊN (hằng tuần, quy mô lớp, kéo dài 3–4 tuần/chủ đề).",
        "Hoạt động giáo dục theo chủ đề THƯỜNG XUYÊN (tổ chức theo quy mô khối lớp hằng tháng).",
        "Hoạt động câu lạc bộ bắt buộc (tính trong 105 tiết chính khóa).",
        "Hoạt động sinh hoạt dưới cờ mở rộng."
      ],
      0,
      [
        "Đúng từng thông số trong Giáo trình tr.170: Định kì = 1 hoặc 2 hoạt động/học kì, quy mô khối lớp/trường (tham quan, dã ngoại, làng nghề); Thường xuyên = hằng tuần, quy mô lớp, xếp TKB trong 3–4 tuần/chủ đề.",
        "Thường xuyên là hoạt động xếp tiết trong TKB hằng tuần theo quy mô LỚP (không phải tham quan làng nghề quy mô khối).",
        "Câu lạc bộ là hoạt động TỰ CHỌN ngoài giờ học chính khóa, không bắt buộc.",
        "Sinh hoạt dưới cờ tổ chức định kỳ theo tuần tại sân trường, không phải chuyến thực địa làng nghề."
      ],
      "Nhớ cặp số liệu ở tr.170: Chủ đề THƯỜNG XUYÊN = hằng tuần, quy mô lớp, 3–4 tuần/chủ đề • Chủ đề ĐỊNH KÌ = 1–2 hoạt động/học kì, quy mô khối/trường.",
      "Thường xuyên: lớp / hằng tuần / 3–4 tuần • Định kì: khối–trường / 1–2 lần/HK.",
      "Giáo trình GDH – Tr.170"
    ],
    [
      "trap-40", 5, "hard",
      "Cô Ngọc muốn đưa lớp 8A ra sân cỏ râm mát trong khuôn viên trường để tổ chức tiết Sinh hoạt lớp vào tiết đầu tuần thứ Hai, thay vì ngồi trong phòng học vào tiết cuối tuần thứ Sáu. Một đồng nghiệp nhắc rằng làm vậy là sai quy định vì Sinh hoạt lớp phải ở trong lớp học và vào cuối tuần. Theo Giáo trình GDH (tr.169), ai đúng?",
      [
        "Đồng nghiệp đúng: Sinh hoạt lớp bắt buộc phải tổ chức trong phòng học vào tiết cuối tuần.",
        "Cô Ngọc đúng: Sinh hoạt lớp thường tổ chức vào tiết đầu tuần HOẶC tiết cuối tuần, và có thể tổ chức TRONG HOẶC NGOÀI lớp học.",
        "Đồng nghiệp đúng một phần: được tổ chức ngoài sân nhưng bắt buộc phải vào tiết cuối cùng của tuần.",
        "Cô Ngọc đúng một phần: được tổ chức vào đầu tuần nhưng bắt buộc phải ở trong phòng học."
      ],
      1,
      [
        "Hiểu cứng nhắc theo thói quen cũ! Giáo trình cho phép linh hoạt cả về thời điểm đầu/cuối tuần lẫn không gian trong/ngoài lớp.",
        "Giáo trình GDH (tr.169) ghi nguyên văn: “Sinh hoạt lớp... thường được tổ chức vào tiết học đầu tuần hoặc tiết cuối cùng của tuần học và có thể được tổ chức trong hoặc ngoài lớp học.”",
        "Cả tiết đầu tuần lẫn tiết cuối cùng của tuần học đều đúng quy định.",
        "Không gian tổ chức có thể ở trong phòng học hoặc ngoài lớp học tùy nội dung trải nghiệm."
      ],
      "Chi tiết cực tinh tế ở Giáo trình tr.169: Sinh hoạt lớp là quy mô lớp học, nhưng địa điểm có thể TRONG HOẶC NGOÀI lớp học và xếp ở tiết ĐẦU TUẦN hoặc CUỐI TUẦN!",
      "Sinh hoạt lớp: Đầu tuần HOẶC cuối tuần • Trong HOẶC ngoài lớp học.",
      "Giáo trình GDH – Tr.169"
    ],
    [
      "trap-41", 5, "hard",
      "Để đủ 105 tiết Hoạt động trải nghiệm, hướng nghiệp bắt buộc trong năm học, trường THCS K cắt giảm tiết Hoạt động giáo dục theo chủ đề và tính bù giờ sinh hoạt Câu lạc bộ Robotics tự chọn của học sinh vào khung 105 tiết chính khóa. Cách làm này có hợp lệ theo Giáo trình GDH (tr.171) không?",
      [
        "Hợp lệ, vì Câu lạc bộ là một trong 4 loại hình tổ chức HĐTN-HN nên được tính chung vào 105 tiết chính khóa.",
        "Không hợp lệ, vì Hoạt động câu lạc bộ được thực hiện NGOÀI giờ học chính khóa và là hình thức tự chọn không bắt buộc.",
        "Hợp lệ, miễn là có trên 50% học sinh trong lớp đăng ký tham gia Câu lạc bộ Robotics.",
        "Không hợp lệ, vì trường THCS không được tổ chức Câu lạc bộ Robotics."
      ],
      1,
      [
        "Tuy là 1 trong 4 loại hình, nhưng Câu lạc bộ thuộc diện tự chọn NGOÀI giờ học chính khóa, không thay thế thời lượng 3 loại hình bắt buộc.",
        "Giáo trình GDH (tr.171) ghi rõ: “Hoạt động câu lạc bộ được thực hiện ngoài giờ học chính khóa các môn học và hoạt động trải nghiệm, đây là hình thức tự chọn không bắt buộc.”",
        "Dù bao nhiêu phần trăm HS đăng ký thì CLB vẫn là hình thức tự chọn ngoài giờ chính khóa, không dùng để cắt giảm tiết chủ đề bắt buộc.",
        "Giáo trình tr.171 liệt kê rõ Câu lạc bộ tin học, robot, NCKH, TDTT, ngoại ngữ... đều được khuyến khích tổ chức."
      ],
      "Bẫy kết hợp số liệu 105 tiết + loại hình CLB (tr.171): 105 tiết chính khóa bắt buộc dành cho 3 loại hình bắt buộc; Câu lạc bộ thực hiện NGOÀI giờ học chính khóa!",
      "Câu lạc bộ = Tự chọn + NGOÀI giờ học chính khóa (không tính bù vào 105 tiết).",
      "Giáo trình GDH – Tr.171"
    ],
    [
      "trap-42", 5, "hard",
      "Bộ 3 năng lực ĐẶC THÙ riêng của Chương trình Hoạt động trải nghiệm, hướng nghiệp (CT 2018 — Giáo trình GDH, tr.146 & tr.172) gồm những năng lực nào?",
      [
        "Năng lực tự chủ và tự học • Năng lực giao tiếp và hợp tác • Năng lực giải quyết vấn đề và sáng tạo.",
        "Năng lực thích ứng với cuộc sống • Năng lực thiết kế và tổ chức hoạt động • Năng lực định hướng nghề nghiệp.",
        "Năng lực ngôn ngữ • Năng lực thẩm mĩ • Năng lực thể chất.",
        "Năng lực khám phá bản thân • Năng lực bảo vệ tự nhiên • Năng lực làm việc nhóm."
      ],
      1,
      [
        "Bẫy lớn! Đây là 3 năng lực CHUNG của toàn bộ Chương trình GDPT 2018, không phải 3 năng lực đặc thù của HĐTN-HN.",
        "Giáo trình tr.146 & tr.172 ghi nguyên văn 3 năng lực đặc thù của HĐTN-HN: (1) Năng lực thích ứng với cuộc sống; (2) Năng lực thiết kế và tổ chức hoạt động; (3) Năng lực định hướng nghề nghiệp.",
        "Đây là 3 trong số 7 năng lực đặc thù chung của các môn học trong CT GDPT 2018 (không phải bộ 3 đặc thù riêng của HĐTN-HN).",
        "Đây là tên các mạch nội dung / kỹ năng ghép vào để gây nhiễu."
      ],
      "Cực kỳ hay nhầm với 3 NL chung và 7 NL đặc thù CT 2018! Môn HĐTN-HN có đúng 3 năng lực ĐẶC THÙ riêng (tr.146, 172): Thích ứng với cuộc sống • Thiết kế và tổ chức hoạt động • Định hướng nghề nghiệp.",
      "3 NL đặc thù HĐTN: Thích ứng cuộc sống – Thiết kế & tổ chức HĐ – Định hướng nghề nghiệp.",
      "Giáo trình GDH – Tr.146 & Tr.172"
    ],
    [
      "trap-43", 5, "hard",
      "Đọc hai yêu cầu mục tiêu HĐTN-HN sau: (1) “Biết tổ chức công việc một cách khoa học; lập được kế hoạch học tập, rèn luyện phù hợp định hướng nghề nghiệp khi kết thúc giai đoạn giáo dục cơ bản”; (2) “Có khả năng tổ chức cuộc sống, công việc và quản lí bản thân; ra quyết định lựa chọn được nghề nghiệp tương lai”. Hai mục tiêu này lần lượt thuộc cấp học nào (Giáo trình tr.146–147)?",
      [
        "(1) Tiểu học • (2) Trung học cơ sở.",
        "(1) Trung học phổ thông • (2) Trung học cơ sở.",
        "(1) Trung học cơ sở • (2) Trung học phổ thông.",
        "Cả (1) và (2) đều thuộc mục tiêu cấp Trung học phổ thông."
      ],
      2,
      [
        "Tiểu học tập trung thói quen tích cực hằng ngày, chăm chỉ lao động, tự đánh giá/điều chỉnh bản thân, chưa lập kế hoạch định hướng nghề nghiệp cuối giai đoạn GD cơ bản.",
        "Bị đảo ngược: 'kết thúc giai đoạn giáo dục cơ bản' (lớp 1–9) là mốc kết thúc THCS, còn 'ra quyết định lựa chọn nghề nghiệp tương lai' là THPT.",
        "Nguyên văn Giáo trình tr.146–147: THCS có 'biết tổ chức công việc một cách khoa học' & 'kết thúc giai đoạn GD cơ bản'; THPT nâng lên 'tổ chức cuộc sống, công việc và quản lí bản thân' & 'ra quyết định lựa chọn nghề nghiệp tương lai'.",
        "Đề tổng ôn 2 câu 24 đã từng bẫy chính cụm 'biết tổ chức công việc một cách khoa học' (THCS, không phải THPT!)."
      ],
      "Cặp phân biệt siêu sắc giữa THCS và THPT ở tr.146–147: THCS = 'biết tổ chức công việc khoa học' + kết thúc giai đoạn GD cơ bản; THPT = 'tổ chức cuộc sống, công việc, quản lí bản thân' + 'ra quyết định lựa chọn nghề nghiệp'.",
      "THCS: tổ chức công việc khoa học • THPT: tổ chức cuộc sống + ra quyết định chọn nghề.",
      "Giáo trình GDH – Tr.146–147"
    ],
    [
      "trap-44", 5, "hard",
      "Khi phân loại các tiểu nội dung thành phần của 4 mạch HĐTN-HN (Giáo trình tr.147–148), trường hợp nào dưới đây phân loại SAI mạch nội dung?",
      [
        "Hoạt động xây dựng nhà trường → Mạch Hoạt động hướng đến xã hội.",
        "Hoạt động chăm sóc gia đình → Mạch Hoạt động hướng đến xã hội.",
        "Hoạt động tìm hiểu và bảo tồn cảnh quan thiên nhiên → Mạch Hoạt động hướng đến tự nhiên.",
        "Hoạt động rèn luyện phẩm chất, năng lực phù hợp định hướng nghề nghiệp → Mạch Hoạt động hướng vào bản thân."
      ],
      3,
      [
        "Đúng mạch: Mạch Xã hội gồm 3 tiểu nội dung: Chăm sóc gia đình, Xây dựng nhà trường, Xây dựng cộng đồng (tr.147).",
        "Đúng mạch: Chăm sóc gia đình thuộc mạch Hướng đến xã hội (tr.147).",
        "Đúng mạch: Mạch Tự nhiên gồm 2 tiểu nội dung: Tìm hiểu và bảo tồn cảnh quan thiên nhiên; Tìm hiểu và bảo vệ môi trường (tr.147).",
        "Bẫy đánh lừa bằng chữ 'rèn luyện phẩm chất, năng lực'! Vì có cụm 'phù hợp định hướng nghề nghiệp', tiểu nội dung này thuộc mạch HOẠT ĐỘNG HƯỚNG NGHIỆP (tr.148), không phải Hướng vào bản thân!"
      ],
      "Giáo trình tr.147–148 chia rõ 10 tiểu nội dung: Bản thân (2: Khám phá, Rèn luyện bản thân) • Xã hội (3: Gia đình, Nhà trường, Cộng đồng) • Tự nhiên (2: Cảnh quan, Môi trường) • Hướng nghiệp (3: Tìm hiểu nghề, Rèn luyện PC/NL phù hợp ĐHNN, Lựa chọn & lập KH học tập theo ĐHNN).",
      "Mạch Bản thân = 2 • Xã hội = 3 (GĐ–Trường–Cộng đồng) • Tự nhiên = 2 • Hướng nghiệp = 3 (đều có chữ 'nghề nghiệp').",
      "Giáo trình GDH – Tr.147–148"
    ],
    [
      "trap-45", 5, "hard",
      "Sử dụng phương pháp đánh giá Hồ sơ hoạt động trải nghiệm (Portfolio) cho lớp 11, thầy Lâm tự thu hết toàn bộ bài làm của học sinh, tự tay chọn những sản phẩm thầy cho là tiêu biểu nhét vào hồ sơ rồi chấm điểm cuối kỳ mà không cho học sinh chọn bài hay viết cảm nghĩ. Theo Giáo trình GDH (tr.175), thầy Lâm đã bỏ qua nguyên tắc cốt lõi nào của đánh giá hồ sơ?",
      [
        "Đánh giá hồ sơ chỉ dùng cho cấp Tiểu học, không áp dụng cho THPT.",
        "Học sinh PHẢI được tham gia vào quá trình đánh giá hồ sơ: được tự chọn một số sản phẩm đưa vào hồ sơ, tự đánh giá và viết cảm nghĩ suy ngẫm về sự tiến bộ của bản thân.",
        "Hồ sơ hoạt động trải nghiệm chỉ được chứa bài kiểm tra trắc nghiệm khách quan, không chứa sản phẩm hoạt động.",
        "Thầy Lâm làm hoàn toàn đúng vì giáo viên tự chọn sản phẩm mới đảm bảo tính khách quan tuyệt đối."
      ],
      1,
      [
        "Hồ sơ hoạt động trải nghiệm áp dụng xuyên suốt các cấp học phổ thông.",
        "Giáo trình tr.175 nhấn mạnh: “Học sinh phải được tham gia vào quá trình đánh giá bằng hồ sơ, thể hiện ở chỗ họ được tham gia lựa chọn một số sản phẩm... suy ngẫm và viết những cảm nghĩ ngắn về những thay đổi... tự đánh giá về từng sản phẩm của mình.”",
        "Hồ sơ lưu giữ minh chứng đa dạng quá trình trải nghiệm (sản phẩm, nhật ký, nhận xét của GV và bạn học), không giới hạn ở bài trắc nghiệm.",
        "Nếu học sinh không được tự chọn minh chứng và tự phản ánh (suy ngẫm), hồ sơ mất đi giá trị cốt lõi là tự đánh giá tiến bộ bản thân."
      ],
      "Khác với chấm bài kiểm tra truyền thống, đánh giá Hồ sơ HĐTN (tr.175) đòi hỏi HS phải là chủ thể tham gia: tự chọn sản phẩm tiêu biểu + viết suy ngẫm/cảm nghĩ + tự đánh giá đối chiếu mục tiêu!",
      "Hồ sơ HĐTN = Minh chứng tiến bộ + HS tự chọn sản phẩm & viết cảm nghĩ suy ngẫm.",
      "Giáo trình GDH – Tr.175"
    ],

    // =========================================================================
    // CHƯƠNG 6: LÝ LUẬN DẠY HỌC & PHÁT TRIỂN NHÂN CÁCH (5 câu: trap-46 .. trap-50)
    // =========================================================================
    [
      "trap-46", 6, "hard",
      "Em An có tư chất toán học bẩm sinh rất nổi trội và học trong một trường chuyên có đầy đủ thầy giỏi, bạn tốt, cơ sở vật chất hiện đại; nhưng em lại lười suy nghĩ, hầu như không tự làm bài tập hay tham gia trao đổi học thuật nên kết quả ngày càng sa sút. Theo lý luận phát triển nhân cách, trường hợp của em An chứng minh rõ nhất vai trò của yếu tố nào?",
      [
        "Di truyền giữ vai trò quyết định trực tiếp kết quả phát triển năng lực.",
        "Môi trường trường chuyên là yếu tố quyết định hoàn toàn nhân cách học sinh.",
        "Hoạt động cá nhân (và giao lưu) giữ vai trò QUYẾT ĐỊNH TRỰC TIẾP: dù tiền đề di truyền, điều kiện môi trường và giáo dục tốt nhưng thiếu hoạt động tích cực của chủ thể thì nhân cách/năng lực vẫn không phát triển.",
        "Giáo dục không có tác dụng gì đối với học sinh có tư chất sẵn có."
      ],
      2,
      [
        "Nếu di truyền quyết định trực tiếp thì em An đã tự giỏi Toán; thực tế di truyền chỉ là TIỀN ĐỀ vật chất.",
        "Môi trường trường chuyên rất tốt nhưng chỉ là ĐIỀU KIỆN, không thể thay thế sự nỗ lực hoạt động của chính em An.",
        "Chính xác: Di truyền (tiền đề) + Môi trường (điều kiện) + Giáo dục (chủ đạo) đều phải đi qua HOẠT ĐỘNG CÁ NHÂN (quyết định trực tiếp) mới chuyển hóa thành nhân cách và năng lực thực sự.",
        "Giáo dục vẫn giữ vai trò chủ đạo, nhưng chỉ phát huy hiệu quả khi kích thích được hoạt động tự giác, tích cực của người học."
      ],
      "Câu vận dụng kinh điển kết hợp cả 4 yếu tố: khi đã đủ Di truyền (tiền đề) + Môi trường (điều kiện) + Giáo dục (chủ đạo) mà vẫn thất bại do 'không chịu tự hoạt động' → khẳng định vai trò QUYẾT ĐỊNH TRỰC TIẾP của Hoạt động cá nhân!",
      "Thiếu tự hoạt động dù đủ di truyền/môi trường/trường tốt → Hoạt động cá nhân quyết định trực tiếp!",
      "Lý luận GDH – Chương 6 (101 câu)"
    ],
    [
      "trap-47", 6, "hard",
      "Giáo viên A phàn nàn: “Công nghệ AI phát triển quá nhanh khiến nội dung sách giáo khoa hiện tại trở nên lạc hậu.” Còn giáo viên B trăn trở: “Nhiệm vụ bài học yêu cầu học sinh giải bài toán thực tiễn mới, trong khi trình độ tư duy hiện tại của các em còn hạn chế.” Theo lý luận dạy học, mâu thuẫn nào là ĐỘNG LỰC CHỦ YẾU (mâu thuẫn bên trong cơ bản) của quá trình dạy học?",
      [
        "Mâu thuẫn giáo viên A nêu (giữa tiến bộ KH-KT và nội dung dạy học lạc hậu).",
        "Mâu thuẫn giáo viên B nêu (giữa yêu cầu nhiệm vụ học tập ngày càng cao với trình độ nhận thức, tự học còn hạn chế của học sinh).",
        "Cả hai đều là mâu thuẫn bên trong cơ bản có vai trò ngang nhau.",
        "Không phải hai mâu thuẫn trên; động lực chủ yếu là mâu thuẫn giữa giáo viên với phụ huynh."
      ],
      1,
      [
        "Mâu thuẫn giữa tiến bộ KH-KT với nội dung/PP lạc hậu là mâu thuẫn BÊN NGOÀI của quá trình dạy học (cần phải chuyển hóa vào bên trong mới thành động lực học).",
        "Chuẩn xác lý luận dạy học: mâu thuẫn BÊN TRONG CƠ BẢN giữa yêu cầu nhiệm vụ học tập cao hơn với trình độ nhận thức hiện có của HS mới tạo ra ĐỘNG LỰC CHỦ YẾU thúc đẩy HS vươn lên.",
        "Phải tách rạch ròi: A = mâu thuẫn bên ngoài; B = mâu thuẫn bên trong cơ bản.",
        "Mâu thuẫn giữa GV và phụ huynh không phải quy luật động lực của quá trình dạy học."
      ],
      "Rất hay bị bẫy bởi câu thời sự 'AI / KH-KT hiện đại'! Luôn nhớ: KH-KT vs nội dung cũ = Mâu thuẫn BÊN NGOÀI • Yêu cầu học tập cao ↔ Trình độ HS còn hạn chế = Mâu thuẫn BÊN TRONG CƠ BẢN (động lực chủ yếu).",
      "Bên ngoài: KH-KT ↔ Nội dung cũ • Bên trong cơ bản (động lực chính): Yêu cầu cao ↔ Trình độ HS.",
      "Lý luận Dạy học – Chương 6 (101 câu)"
    ],
    [
      "trap-48", 6, "hard",
      "Trong giờ Lịch sử, cô Liên kể lại sinh động diễn biến chiến dịch Điện Biên Phủ; sang giờ Triết học ở bậc đại học, giảng viên trình bày liên tục 90 phút về quy luật phủ định của phủ định có cấu trúc logic trừu tượng, phức tạp; còn ở giờ Đạo đức, thầy Hùng dùng các lý lẽ ngắn gọn chứng minh vì sao cần trung thực. Ba hình thức thuyết trình này lần lượt là gì?",
      [
        "Giảng giải → Giảng thuật → Giảng diễn.",
        "Giảng thuật → Giảng diễn → Giảng giải.",
        "Giảng diễn → Giảng giải → Giảng thuật.",
        "Giảng thuật → Giảng giải → Giảng diễn."
      ],
      1,
      [
        "Sai thứ tự: kể lại diễn biến sự kiện là Giảng thuật (không phải Giảng giải).",
        "Chính xác tuyệt đối: (1) Kể lại sự kiện/diễn biến = Giảng thuật; (2) Vấn đề phức tạp, trừu tượng, thời gian dài = Giảng diễn; (3) Dùng lý lẽ chứng minh khái niệm/chuẩn mực = Giảng giải.",
        "Sai thứ tự: Giảng diễn dùng cho vấn đề trừu tượng dài ở đại học/THPT lớp lớn, không phải kể chuyện lịch sử.",
        "Đảo nhầm vị trí 2 và 3: giảng 90 phút vấn đề trừu tượng phức tạp là Giảng diễn, còn dùng lý lẽ chứng minh chuẩn mực đạo đức là Giảng giải."
      ],
      "Mẹo phân biệt 3 dạng thuyết trình không bao giờ nhầm: Thuật (tường thuật/kể sự kiện) • Giải (giải thích, lập luận chứng minh) • Diễn (diễn giảng vấn đề trừu tượng, phức tạp, dài thời gian).",
      "Thuật = Kể sự kiện • Giải = Lập luận chứng minh • Diễn = Trừu tượng, phức tạp, dài.",
      "Lý luận Dạy học – Chương 6 (101 câu)"
    ],
    [
      "trap-49", 6, "hard",
      "Vì muốn lớp 10A tiến bộ nhanh, thầy Sơn đem đề thi học sinh giỏi lớp 12 giao cho cả lớp làm ngay đầu học kỳ 1 khiến đa số học sinh chán nản, bỏ cuộc; ngược lại ở lớp 10B, thầy lại hạ thấp toàn bộ bài tập xuống mức quá dễ như lớp 7 để em nào cũng được điểm 10. Theo nguyên tắc dạy học “Đảm bảo tính vừa sức chung và vừa sức riêng”, nhận định nào ĐÚNG?",
      [
        "Chỉ cách làm ở lớp 10A vi phạm vì vượt quá sức học sinh; cách ở lớp 10B đúng vì đảm bảo mọi em đều làm được.",
        "Cả hai cách đều VI PHẠM: tính vừa sức đòi hỏi nhiệm vụ ở mức HS phải nỗ lực trí tuệ cao nhất trong 'vùng phát triển gần' mới giải quyết được — quá cao gây nản chí, quá thấp triệt tiêu động lực phát triển.",
        "Cách ở lớp 10A đúng vì tạo được mâu thuẫn lớn thúc đẩy học sinh cố gắng.",
        "Nguyên tắc vừa sức chỉ yêu cầu phù hợp trình độ chung cả lớp, không cần quan tâm cá nhân."
      ],
      1,
      [
        "Bẫy lớn! 'Vừa sức' KHÔNG đồng nghĩa với hạ thấp yêu cầu cho thật dễ — quá dễ sẽ không tạo ra mâu thuẫn thúc đẩy tư duy.",
        "Chuẩn xác lý luận dạy học: vừa sức là đặt yêu cầu cao hơn trình độ hiện tại một mức hợp lý để HS phải nỗ lực vượt qua (phát triển), tránh cả hai thái cực quá khó (10A) lẫn quá dễ (10B).",
        "Mâu thuẫn vượt quá khả năng nhận thức sẽ làm mất động lực học tập và gây chán nản, không tạo động lực tích cực.",
        "Nguyên tắc đòi hỏi thống nhất cả vừa sức CHUNG (đại đa số lớp) và vừa sức RIÊNG (phân hóa theo từng đối tượng HS giỏi/khá/yếu)."
      ],
      "Hiểu đúng bản chất 'Tính vừa sức': KHÔNG phải dễ dàng mà là ở vùng phát triển gần — quá sức gây nản chí, dưới sức làm thui chột tư duy!",
      "Vừa sức ≠ Quá dễ • Tránh cả quá tầm (10A) lẫn hạ thấp dưới tầm (10B).",
      "Lý luận Dạy học – Chương 6 (101 câu)"
    ],
    [
      "trap-50", 6, "hard",
      "Một giáo viên trẻ cần tra cứu 3 loại thông tin: (1) Tổng số tuần thực học trong năm và số tiết/tuần của toàn bộ các môn ở lớp 10; (2) Mục tiêu, yêu cầu cần đạt và nội dung chi tiết từng chương của riêng môn Sinh học 10; (3) Thiết kế tiến trình hoạt động cụ thể cho một tiết dạy 45 phút ngày mai. Giáo viên cần tìm lần lượt ở 3 văn bản nào?",
      [
        "Chương trình dạy học → Kế hoạch dạy học → Sách giáo khoa.",
        "Kế hoạch dạy học → Chương trình dạy học → Giáo án (kế hoạch bài dạy).",
        "Sách giáo khoa → Kế hoạch dạy học → Chương trình dạy học.",
        "Kế hoạch dạy học → Sách giáo khoa → Chương trình dạy học."
      ],
      1,
      [
        "Đảo nhầm vị trí 1 và 2: khung tổng thể các môn và số tiết/tuần thuộc Kế hoạch dạy học, không phải Chương trình môn học.",
        "Chính xác tuyệt đối theo Lý luận dạy học (101 câu): (1) Khung môn, số tiết/tuần, năm học = Kế hoạch dạy học; (2) Mục tiêu, nội dung chi tiết từng chương/bài môn học = Chương trình dạy học; (3) Thiết kế từng tiết dạy cụ thể = Giáo án (soạn giáo án).",
        "Sách giáo khoa là tài liệu cụ thể hóa chương trình cho GV và HS, không quy định khung số tiết/tuần toàn bộ các môn.",
        "Mục tiêu & yêu cầu cần đạt pháp lý từng chương nằm trong Chương trình dạy học/môn học, còn kế hoạch 1 tiết dạy ngày mai là Giáo án."
      ],
      "Nhớ 3 cấp độ văn bản rất hay bị tráo: Kế hoạch dạy học (khung chung các môn, thời lượng/tuần) → Chương trình dạy học (chi tiết mục tiêu/nội dung từng môn) → Giáo án (từng tiết dạy cụ thể).",
      "Khung môn/tuần = Kế hoạch DH • Chi tiết từng môn = Chương trình DH • 1 tiết dạy = Giáo án.",
      "Lý luận Dạy học – Chương 6 (101 câu)"
    ]
  ];

  // Balanced deterministic answer slots across A/B/C/D (A:12, B:13, C:13, D:12; trap-18 stays at D)
  const TARGET_SLOTS = [
    2, 0, 3, 1, 0, 2, 3, 1, 0,
    2, 3, 1, 0, 1, 3, 2, 0,
    3, 2, 1, 0, 3, 1, 2, 0, 1, 3, 2,
    0, 1, 3, 2, 0, 2, 1, 3, 0,
    2, 0, 1, 3, 2, 1, 3, 0,
    2, 1, 3, 2, 1
  ];

  window.GDH_DATA.rawSets.traps50 = [];
  TRAPS_50.forEach((t, qIdx) => {
    const opts = t[4].slice();
    const optExps = t[6].slice();
    let ans = t[5];
    const want = TARGET_SLOTS[qIdx];
    if (want !== undefined && want !== ans) {
      [opts[ans], opts[want]] = [opts[want], opts[ans]];
      [optExps[ans], optExps[want]] = [optExps[want], optExps[ans]];
      ans = want;
    }
    const obj = {
      id: t[0],
      chapterId: t[1],
      difficulty: t[2],
      questionHtml: t[3],
      options: opts,
      correctIndex: ans,
      optionExplanations: optExps,
      explanationHtml: t[7],
      tip: t[8],
      source: t[9],
      disputeNote: t[10] || "",
      isTrapBank: true
    };
    if (!window.GDH_DATA.quizzes[obj.chapterId]) window.GDH_DATA.quizzes[obj.chapterId] = [];
    window.GDH_DATA.quizzes[obj.chapterId].push(obj);
    window.GDH_DATA.quizById[obj.id] = obj;
    window.GDH_DATA.rawSets.traps50.push(obj.id);
  });
})();
