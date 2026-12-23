/**
 * GDH Studio — Ngân hàng 100 Câu Trắc Nghiệm Trọng Tâm Cô Dặn (Buổi Tổng Kết Chương 1–5)
 * Bám sát 100% nội dung Hướng dẫn ôn tập & Lưu ý thi cuối kỳ (Cô Kiều • Chương 1–5 Giáo trình 2023):
 * - Đủ 5 dạng câu hỏi & bẫy ra đề: (1) Bỏ chữ "Được" trước quyền hạn GV & bẫy 3 chức năng XH;
 *   (2) Điền khuyết nguyên văn khái niệm HĐGD & HĐTN; (3) Sắp xếp 6 bước kế hoạch CN, 5 bước tình huống,
 *   các bước Mục 5.3 & mục tiêu cấp học; (4) Tình huống thực tế đọc kỹ động từ/mục đích (3 nguyên lý, 6 nguyên tắc);
 *   (5) Phân loại nhóm phương pháp GD & 4 hình thức Mục 5.3 kèm yêu cầu người chủ trì/quản trò.
 * - Tích hợp trọn bộ "đáp án cứng" & cập nhật thực tế: Hội đồng trường đã bị loại bỏ khỏi bộ máy quản lý nhà trường,
 *   Chuẩn GV cấp 1–2–3 = Đại học, Công cụ quan trọng nhất HĐSP = Nhân cách, Lớp 1–9 = GD cơ bản / Lớp 10–12 = ĐHNN...
 * Chia thành 2 Đề Thi Thử Chuẩn Thi Thật 50 câu (teacherExam1 & teacherExam2) hoàn toàn không trùng lặp.
 */
(function () {
  "use strict";

  window.GDH_DATA = window.GDH_DATA || {};
  window.GDH_DATA.quizzes = window.GDH_DATA.quizzes || {};
  window.GDH_DATA.quizById = window.GDH_DATA.quizById || {};
  window.GDH_DATA.rawSets = window.GDH_DATA.rawSets || {};

  // Tuple:
  // [0:id, 1:chapterId, 2:sectionId, 3:difficulty, 4:examSet(1|2), 5:questionHtml,
  //  6:options[4], 7:rawCorrectIndex(0), 8:optionExplanations[4], 9:explanationHtml, 10:tip, 11:source, 12:disputeNote?]
  const TEACHER_REVIEW_QS = [
    // =========================================================================
    // CHƯƠNG 1: GIÁO VIÊN & HOẠT ĐỘNG SƯ PHẠM (20 CÂU: tk-001 .. tk-020)
    // =========================================================================
    [
      "tk-001", 1, "1.1", "easy", 1,
      "Theo giáo trình Giáo dục học (tr. 10–11), người giáo viên giữ <strong>hai vai trò cơ bản</strong> nào đối với xã hội và đối với hoạt động giáo dục của nhà trường?",
      [
        "Là lực lượng trực tiếp tham gia đào tạo thế hệ trẻ cho xã hội và là lực lượng chủ đạo (nòng cốt) trong hoạt động giáo dục của nhà trường.",
        "Là lực lượng gián tiếp hỗ trợ gia đình nuôi dưỡng trẻ em và là lực lượng hành chính quản trị tài sản trong nhà trường.",
        "Là lực lượng duy nhất quyết định hoàn toàn sự phát triển nhân cách cá nhân và là cơ quan ban hành pháp luật giáo dục.",
        "Là lực lượng bổ trợ ngoài giờ lên lớp cho các đoàn thể xã hội và là chủ thể duy nhất thực hiện quá trình tự giáo dục."
      ],
      0,
      [
        "Chính xác: Giảng viên nhấn mạnh trang 10–11 có 2 vai trò cốt lõi của GV: (1) lực lượng trực tiếp tham gia đào tạo thế hệ trẻ; (2) lực lượng chủ đạo/nòng cốt trong hoạt động giáo dục của nhà trường.",
        "Sai: Giáo viên là lực lượng trực tiếp làm công tác chuyên môn sư phạm chứ không phải gián tiếp hay thuần túy hành chính.",
        "Sai: Giáo dục giữ vai trò chủ đạo nhưng không phải lực lượng 'duy nhất quyết định hoàn toàn' (còn hoạt động cá nhân, môi trường, di truyền).",
        "Sai: Tự giáo dục là hoạt động của chính bản thân người học, không phải giáo viên làm thay."
      ],
      "Theo giáo trình (tr. 10–11), người giáo viên có <strong>02 vai trò trọng tâm</strong>: (1) Đối với xã hội: là <strong>lực lượng trực tiếp</strong> tham gia giáo dục, đào tạo thế hệ trẻ; (2) Đối với nhà trường: là <strong>lực lượng chủ đạo (nòng cốt)</strong> quyết định trực tiếp chất lượng giáo dục của nhà trường.",
      "Nhớ cặp từ khóa cô dặn (tr. 10–11): Đào tạo thế hệ trẻ = TRỰC TIẾP • Hoạt động GD nhà trường = CHỦ ĐẠO / NÒNG CỐT.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 10–11)"
    ],
    [
      "tk-002", 1, "1.1", "medium", 2,
      "Nhận định nào sau đây phản ánh đúng nhất mối quan hệ giữa <strong>vai trò của người giáo viên</strong> với chất lượng giáo dục nhà trường theo Chương 1 giáo trình (tr. 10–11)?",
      [
        "Giáo dục nhà trường giữ vai trò chủ đạo đối với sự phát triển nhân cách học sinh, trong đó đội ngũ giáo viên là lực lượng chủ đạo, trực tiếp biến mục tiêu và chương trình giáo dục thành hiện thực.",
        "Khi chương trình giáo dục phổ thông và sách giáo khoa đã được chuẩn hóa thì vai trò của người giáo viên không còn ảnh hưởng đáng kể đến chất lượng giáo dục.",
        "Trong thời đại công nghệ số và trí tuệ nhân tạo, các phần mềm học tập thông minh có thể thay thế hoàn toàn vai trò giáo dục nhân cách của người thầy.",
        "Người giáo viên chỉ đóng vai trò truyền đạt tri thức môn học trên lớp, còn nhiệm vụ giáo dục phẩm chất hoàn toàn thuộc về gia đình và xã hội."
      ],
      0,
      [
        "Chính xác: Dù chương trình và phương tiện hiện đại đến đâu, giáo viên vẫn là lực lượng chủ đạo trong nhà trường, trực tiếp tổ chức dạy học – giáo dục để hiện thực hóa mục tiêu phát triển nhân cách.",
        "Sai: Chương trình và SGK chỉ phát huy hiệu quả thông qua năng lực tổ chức sư phạm sáng tạo của đội ngũ giáo viên.",
        "Sai: Máy móc chỉ là phương tiện hỗ trợ, không thể thay thế sự cảm hóa bằng nhân cách sống động của nhà giáo.",
        "Sai: Người giáo viên thực hiện thống nhất cả chức năng dạy học ('dạy chữ') và chức năng giáo dục ('dạy người')."
      ],
      "Mọi chủ trương đổi mới mục tiêu, nội dung, phương pháp giáo dục đều phải thông qua hoạt động nghề nghiệp của người thầy; vì vậy giáo viên là <strong>lực lượng trực tiếp đào tạo thế hệ trẻ</strong> và <strong>lực lượng chủ đạo trong hoạt động giáo dục của nhà trường</strong>.",
      "Máy móc, SGK hiện đại đến đâu cũng không thay thế được vai trò chủ đạo của người thầy.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 10–11)"
    ],
    [
      "tk-003", 1, "1.1", "hard", 1,
      "Theo Luật Giáo dục năm 2019 (Điều 69, 70), trong các nội dung dưới đây <em>(đã lược bỏ từ nối đầu câu)</em>, nội dung nào thuộc về <strong>QUYỀN</strong> (quyền hạn) chứ <strong>không phải nhiệm vụ</strong> của nhà giáo?",
      [
        "Giảng dạy theo chuyên môn đào tạo.",
        "Giảng dạy, giáo dục theo mục tiêu, nguyên lí giáo dục, thực hiện đầy đủ và có chất lượng chương trình giáo dục.",
        "Gương mẫu thực hiện nghĩa vụ công dân, điều lệ nhà trường, quy tắc ứng xử của nhà giáo.",
        "Giữ gìn phẩm chất, uy tín, danh dự của nhà giáo; tôn trọng, đối xử công bằng với người học; bảo vệ các quyền, lợi ích chính đáng của người học."
      ],
      0,
      [
        "Chính xác (Bẫy bỏ chữ 'Được'): Nguyên văn khoản 1 Điều 70 Luật GD 2019 là '(Được) giảng dạy theo chuyên môn đào tạo' — đây là quyền lợi chuyên môn mà nhà giáo được bảo đảm thụ hưởng, không bị bố trí dạy trái chuyên môn.",
        "Đây là NHIỆM VỤ số 1 của nhà giáo (khoản 1 Điều 69): trách nhiệm bắt buộc phải thực hiện đúng mục tiêu, nguyên lí, đầy đủ chương trình.",
        "Đây là NHIỆM VỤ số 2 của nhà giáo (khoản 2 Điều 69): trách nhiệm gương mẫu chấp hành pháp luật, điều lệ, quy tắc ứng xử.",
        "Đây là NHIỆM VỤ số 3 của nhà giáo (khoản 3 Điều 69): trách nhiệm đạo đức nghề nghiệp phải giữ gìn uy tín và đối xử công bằng với người học."
      ],
      "<strong>Cảnh báo bẫy đề thi cô dặn:</strong> Trong sách và Luật Giáo dục (Điều 70), các quyền hạn luôn bắt đầu bằng chữ <em>“Được...”</em>, nhưng khi ra đề trắc nghiệm người ra đề sẽ <strong>cắt bỏ chữ “Được”</strong>. Phân biệt bằng bản chất: <em>“Giảng dạy theo chuyên môn đào tạo”</em> là <strong>quyền được bảo đảm đúng chuyên môn</strong>; còn <em>“Giảng dạy, giáo dục theo mục tiêu, nguyên lí, thực hiện đầy đủ chương trình”</em> là <strong>nhiệm vụ bắt buộc</strong>.",
      "Mẹo cô dặn: Đề cắt chữ 'Được'! Hãy tự hỏi: điều đó là QUYỀN LỢI được hưởng (dạy đúng chuyên môn đào tạo) hay TRÁCH NHIỆM phải gánh (dạy đủ chương trình, theo mục tiêu/nguyên lí)?",
      "★ Trọng tâm Cô Dặn • Bẫy bỏ chữ 'Được' (tr. 13–16)"
    ],
    [
      "tk-004", 1, "1.1", "hard", 1,
      "Theo Luật Giáo dục năm 2019, khi đặt bốn mệnh đề sau cạnh nhau <em>(đều đã lược bỏ chữ “Được” ở đầu câu)</em>, mệnh đề nào là <strong>NHIỆM VỤ</strong> bắt buộc của nhà giáo (không phải quyền hạn)?",
      [
        "Học tập, rèn luyện để nâng cao phẩm chất đạo đức, trình độ chính trị, chuyên môn, nghiệp vụ, đổi mới phương pháp giảng dạy, nêu gương tốt cho người học.",
        "Đào tạo, bồi dưỡng nâng cao trình độ chính trị, chuyên môn, nghiệp vụ; hưởng nguyên lương, phụ cấp theo quy định khi cơ quan có thẩm quyền cử đi học.",
        "Hợp đồng thỉnh giảng, nghiên cứu khoa học tại cơ sở giáo dục khác hoặc cơ sở nghiên cứu khoa học với điều kiện bảo đảm hoàn thành nhiệm vụ nơi mình công tác.",
        "Nghỉ hè theo quy định của Chính phủ và các ngày nghỉ khác theo quy định của pháp luật."
      ],
      0,
      [
        "Chính xác: Đây là khoản 4 Điều 69 Luật GD 2019 — trách nhiệm tự thân phải không ngừng học tập, rèn luyện, đổi mới phương pháp và nêu gương tốt (NHIỆM VỤ).",
        "Đây là QUYỀN của nhà giáo (khoản 2 Điều 70 — nguyên văn có chữ 'Được đào tạo, bồi dưỡng... được hưởng nguyên lương...').",
        "Đây là QUYỀN của nhà giáo (khoản 3 Điều 70 — nguyên văn có chữ 'Được hợp đồng thỉnh giảng, nghiên cứu khoa học...').",
        "Đây là QUYỀN của nhà giáo (khoản 5 Điều 70 — nguyên văn có chữ 'Được nghỉ hè...')."
      ],
      "Cặp dễ nhầm nhất khi đề bỏ chữ <em>“Được”</em>: <strong>“Đào tạo, bồi dưỡng nâng cao trình độ... hưởng nguyên lương khi được cử đi học”</strong> là <strong>QUYỀN HẠN</strong> nhà nước/nhà trường dành cho GV (Điều 70); còn <strong>“Học tập, rèn luyện để nâng cao phẩm chất đạo đức, trình độ..., đổi mới phương pháp, nêu gương tốt”</strong> là <strong>NHIỆM VỤ</strong> tự rèn luyện bắt buộc (Điều 69).",
      "Có 'hưởng nguyên lương / cử đi bồi dưỡng / nghỉ hè / thỉnh giảng' → QUYỀN được hưởng. Có 'rèn luyện đạo đức, đổi mới PP, nêu gương tốt' → NHIỆM VỤ phải làm!",
      "★ Trọng tâm Cô Dặn • Bẫy bỏ chữ 'Được' (tr. 13–16)"
    ],
    [
      "tk-005", 1, "1.1", "hard", 2,
      "Đọc bốn nội dung quy định đối với nhà giáo sau đây <em>(đã lược bỏ từ “Được” ở đầu câu)</em>. Nội dung nào <strong>KHÔNG thuộc nhóm quyền hạn</strong> của nhà giáo mà thuộc nhóm <strong>nhiệm vụ</strong>?",
      [
        "Tôn trọng nhân cách của người học, đối xử công bằng với người học, bảo vệ các quyền và lợi ích chính đáng của người học.",
        "Tôn trọng, bảo vệ nhân phẩm, danh dự và thân thể.",
        "Hợp đồng thỉnh giảng, nghiên cứu khoa học tại cơ sở giáo dục khác khi bảo đảm hoàn thành nhiệm vụ tại cơ sở mình công tác.",
        "Nghỉ hè theo quy định của Chính phủ và các ngày nghỉ khác theo quy định của pháp luật."
      ],
      0,
      [
        "Chính xác: Chủ thể phải thực hiện hành vi tôn trọng, đối xử công bằng với người học là nhà giáo → đây là NHIỆM VỤ của nhà giáo đối với học sinh (khoản 3 Điều 69).",
        "Đây là QUYỀN của nhà giáo (khoản 4 Điều 70): nguyên văn là '(Được) tôn trọng, bảo vệ nhân phẩm, danh dự và thân thể' — tức xã hội và nhà trường phải bảo vệ nhà giáo.",
        "Đây là QUYỀN của nhà giáo (khoản 3 Điều 70): quyền được ký hợp đồng thỉnh giảng, NCKH.",
        "Đây là QUYỀN của nhà giáo (khoản 5 Điều 70): quyền được nghỉ hè và các ngày nghỉ theo luật."
      ],
      "Bẫy đối xứng cực hay khi bỏ chữ <em>“Được”</em>: <strong>“(Được) tôn trọng, bảo vệ nhân phẩm, danh dự và thân thể”</strong> là <strong>QUYỀN</strong> nhà giáo được pháp luật bảo vệ; ngược lại <strong>“Tôn trọng nhân cách của người học, đối xử công bằng với người học...”</strong> là <strong>NHIỆM VỤ</strong> nhà giáo phải thực hiện đối với học sinh.",
      "Bảo vệ nhân phẩm/thân thể CỦA NHÀ GIÁO = Quyền được hưởng • Tôn trọng nhân cách CỦA NGƯỜI HỌC = Nhiệm vụ phải làm.",
      "★ Trọng tâm Cô Dặn • Bẫy bỏ chữ 'Được' (tr. 13–16)"
    ],
    [
      "tk-006", 1, "1.1", "hard", 2,
      "Cho 5 nội dung quy định đối với giáo viên phổ thông <em>(đã lược bỏ chữ “Được”)</em>:<br/>(1) Giảng dạy theo chuyên môn đào tạo;<br/>(2) Thực hiện đầy đủ và có chất lượng chương trình giáo dục;<br/>(3) Nghỉ hè và các ngày nghỉ khác theo quy định pháp luật;<br/>(4) Tham gia quản lí và đóng góp ý kiến xây dựng nhà trường;<br/>(5) Nêu gương tốt cho người học, giữ gìn phẩm chất, uy tín, danh dự nhà giáo.<br/>Cách phân loại nào dưới đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Quyền hạn gồm (1), (3), (4); Nhiệm vụ gồm (2), (5).",
        "Quyền hạn gồm (1), (2), (3); Nhiệm vụ gồm (4), (5).",
        "Quyền hạn gồm (3), (4); Nhiệm vụ gồm (1), (2), (5).",
        "Quyền hạn gồm (3); Nhiệm vụ gồm (1), (2), (4), (5)."
      ],
      0,
      [
        "Chính xác: (1) Được giảng dạy theo chuyên môn đào tạo, (3) Được nghỉ hè, và (4) Được tham gia quản lí/đóng góp ý kiến (quyền dân chủ ở cơ sở) là QUYỀN HẠN; còn (2) và (5) là NHIỆM VỤ bắt buộc.",
        "Sai vì (2) thực hiện đầy đủ và có chất lượng chương trình giáo dục là nhiệm vụ cốt lõi chứ không phải quyền tùy ý lựa chọn.",
        "Sai vì (1) '(Được) giảng dạy theo chuyên môn đào tạo' là quyền hạn đầu tiên tại Điều 70 Luật GD 2019.",
        "Sai vì cả (1) và (4) đều thuộc nhóm quyền hạn của giáo viên."
      ],
      "Áp dụng quy tắc bản chất cô dặn: những gì nhà giáo <strong>được bảo đảm thụ hưởng và thực thi quyền dân chủ</strong> — <em>(1) dạy đúng chuyên môn đào tạo, (3) nghỉ hè, (4) tham gia đóng góp ý kiến quản lí trường</em> — thuộc <strong>Quyền hạn</strong>; những gì là <strong>bổn phận bắt buộc phải hoàn thành</strong> — <em>(2) dạy đủ chương trình, (5) giữ gìn uy tín & nêu gương</em> — thuộc <strong>Nhiệm vụ</strong>.",
      "Thụ hưởng & quyền dân chủ (1, 3, 4) = Quyền hạn • Bổn phận bắt buộc (2, 5) = Nhiệm vụ.",
      "★ Trọng tâm Cô Dặn • Bẫy bỏ chữ 'Được' (tr. 13–16)"
    ],
    [
      "tk-007", 1, "1.2", "easy", 1,
      "Trong cấu trúc các thành tố của hoạt động sư phạm ở nhà trường phổ thông (tr. 16–17), <strong>mục đích cơ bản nhất</strong> của hoạt động sư phạm là gì?",
      [
        "Hình thành và phát triển toàn diện nhân cách người học (phẩm chất và năng lực), chuẩn bị cho thế hệ trẻ gia nhập và cống hiến cho đời sống xã hội.",
        "Tạo ra lợi nhuận kinh tế trực tiếp từ việc cung ứng dịch vụ đào tạo và thương mại hóa tài liệu dạy học.",
        "Hoàn thành hồ sơ sổ sách hành chính để phục vụ công tác thanh tra, xếp hạng thi đua giữa các trường.",
        "Truyền đạt thuộc lòng toàn bộ khối lượng tri thức hàn lâm trong sách giáo khoa mà không cần gắn với rèn luyện thái độ."
      ],
      0,
      [
        "Chính xác: Mục đích tối cao, cơ bản nhất của mọi hoạt động sư phạm là giáo dục, hình thành và phát triển nhân cách toàn diện cho thế hệ trẻ phù hợp mục tiêu giáo dục và yêu cầu xã hội.",
        "Sai: Hoạt động sư phạm thuộc lĩnh vực tái sản xuất tinh thần – nhân cách con người, không lấy lợi nhuận thương mại làm mục đích cơ bản.",
        "Sai: Hồ sơ sổ sách chỉ là phương tiện quản lý hành chính, không phải mục đích của hoạt động sư phạm.",
        "Sai: Hoạt động sư phạm hướng tới phát triển toàn diện cả phẩm chất và năng lực chứ không nhồi nhét tri thức máy móc."
      ],
      "Theo Mục 1.1.3 giáo trình (tr. 16–17), <strong>mục đích cơ bản nhất của hoạt động sư phạm</strong> là hình thành, bồi dưỡng và phát triển nhân cách toàn diện của người học đáp ứng yêu cầu phát triển của xã hội.",
      "Mục đích cơ bản nhất của HĐSP = Hình thành & phát triển nhân cách người học.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 16–17)"
    ],
    [
      "tk-008", 1, "1.2", "medium", 2,
      "Vì sao giáo trình khẳng định <strong>đối tượng của hoạt động sư phạm</strong> mang tính đặc biệt hơn bất kỳ đối tượng lao động sản xuất vật chất nào khác (tr. 17)?",
      [
        "Vì đối tượng là con người đang lớn lên, có tâm lí, ý thức riêng — vừa tiếp nhận tác động của nhà giáo dục, vừa chủ động chọn lọc, phản hồi và tự giáo dục.",
        "Vì đối tượng của hoạt động sư phạm hoàn toàn thụ động như tờ giấy trắng, giáo viên muốn tạo hình như thế nào cũng cho kết quả giống hệt nhau.",
        "Vì đối tượng của hoạt động sư phạm là hệ thống tri thức khoa học cố định được in sẵn trong sách giáo khoa các môn học.",
        "Vì đối tượng của hoạt động sư phạm chỉ chịu sự tác động duy nhất từ người thầy trong bốn bức tường lớp học mà không chịu ảnh hưởng ngoài xã hội."
      ],
      0,
      [
        "Chính xác: Đối tượng của HĐSP là con người (nhân cách đang hình thành và phát triển), có đời sống nội tâm, ý thức, nhu cầu riêng, chứ không phải vật vô tri.",
        "Sai: Quan niệm học sinh như 'tờ giấy trắng' thụ động phủ nhận tính chủ thể tự giác của con người.",
        "Sai: Tri thức khoa học trong SGK là nội dung/công cụ sư phạm, không phải đối tượng của hoạt động sư phạm.",
        "Sai: Con người chịu tác động phức hợp của gia đình, bạn bè, truyền thông xã hội song song với tác động của nhà trường."
      ],
      "<strong>Đối tượng của hoạt động sư phạm</strong> là <strong>con người</strong> (thế hệ trẻ đang phát triển về thể chất và tâm lí – xã hội). Khác với vật liệu vô tri, học sinh có ý thức chủ quan, biết suy nghĩ, chọn lọc, đồng tình hoặc kháng cự lại tác động sư phạm và có khả năng tự hoàn thiện mình.",
      "Đối tượng HĐSP = Con người có ý thức (không phải vật vô tri hay tờ giấy trắng).",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 17)"
    ],
    [
      "tk-009", 1, "1.2", "easy", 1,
      "Trong hệ thống các công cụ của hoạt động sư phạm (tri thức chuyên môn, ngôn ngữ, phương tiện dạy học, nhân cách nhà giáo...), yếu tố nào là <strong>công cụ quan trọng nhất, chủ yếu nhất</strong>?",
      [
        "Nhân cách của người giáo viên.",
        "Hệ thống máy chiếu, bảng tương tác thông minh và học liệu số.",
        "Sách giáo khoa và tài liệu tham khảo chuẩn của môn học.",
        "Hệ thống nội quy, quy chế kỉ luật và sổ đầu bài của nhà trường."
      ],
      0,
      [
        "Chính xác (Đáp án cứng cô dặn [00:09:40]): Trong các công cụ của hoạt động sư phạm, công cụ quan trọng nhất, độc đáo nhất và không máy móc nào thay thế được chính là NHÂN CÁCH của người giáo viên.",
        "Phương tiện kĩ thuật hiện đại chỉ là công cụ vật chất hỗ trợ, không thể thay thế sức cảm hóa của nhân cách nhà giáo.",
        "Sách giáo khoa là nguồn nội dung học tập, không phải công cụ chủ yếu nhất quyết định sự hình thành nhân cách.",
        "Nội quy, sổ sách là công cụ quản lý hành chính – kỉ luật bổ trợ."
      ],
      "Người giáo viên tác động đến học sinh không chỉ bằng tri thức, lời nói hay thiết bị dạy học mà trước hết và sâu sắc nhất là <strong>“dùng nhân cách để giáo dục nhân cách”</strong> (K.D. Usinxki). Vì vậy, <strong>nhân cách của người giáo viên là công cụ quan trọng nhất của hoạt động sư phạm</strong>.",
      "★ Đáp án cứng cô dặn: Công cụ quan trọng nhất của HĐSP = NHÂN CÁCH CỦA NGƯỜI GIÁO VIÊN.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 17–18)"
    ],
    [
      "tk-010", 1, "1.2", "medium", 2,
      "Hệ thống <strong>công cụ của hoạt động sư phạm</strong> mà người giáo viên sử dụng để tác động tới học sinh bao gồm đầy đủ những thành phần cơ bản nào (tr. 17–18)?",
      [
        "Hệ thống tri thức – kĩ năng chuyên môn và nghiệp vụ sư phạm; ngôn ngữ và giao tiếp sư phạm; các phương tiện, thiết bị dạy học – giáo dục; và quan trọng nhất là chính nhân cách của người giáo viên.",
        "Chỉ bao gồm các thiết bị phần cứng như bảng phấn, máy tính, máy chiếu và phòng thí nghiệm thực hành.",
        "Chỉ bao gồm bộ sách giáo khoa và cuốn sổ điểm điện tử do Bộ Giáo dục và Đào tạo quy định.",
        "Bao gồm nhân cách toàn diện của người học sau khi tốt nghiệp ra trường và gia nhập thị trường lao động."
      ],
      0,
      [
        "Chính xác: Công cụ của HĐSP vừa có công cụ vật chất – kĩ thuật (thiết bị, học liệu), công cụ tâm lí – nghiệp vụ (tri thức, phương pháp, ngôn ngữ), vừa có công cụ đặc thù quan trọng nhất là nhân cách nhà giáo.",
        "Sai vì bỏ sót hoàn toàn nhóm công cụ tinh thần – nghiệp vụ và nhân cách của người thầy.",
        "Sai vì thu hẹp phiến diện công cụ sư phạm thành sách giáo khoa và sổ điểm.",
        "Sai vì nhân cách toàn diện của người học là SẢN PHẨM của hoạt động sư phạm chứ không phải công cụ."
      ],
      "Giảng viên dặn phải nắm rõ công cụ gồm những gì để không học vẹt: công cụ của HĐSP là một tổ hợp gồm <strong>tri thức & phương pháp nghiệp vụ, ngôn ngữ sư phạm, phương tiện kĩ thuật dạy học – giáo dục, và trung tâm/quan trọng nhất là nhân cách người giáo viên</strong>.",
      "Nhớ 2 vế cô dặn: Công cụ gồm Tri thức/PP + Ngôn ngữ + Thiết bị + Nhân cách GV → Quan trọng nhất là Nhân cách GV!",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 17–18)"
    ],
    [
      "tk-011", 1, "1.2", "medium", 1,
      "Nhận định nào sau đây diễn đạt <strong>ĐÚNG</strong> bản chất của <strong>sản phẩm trong hoạt động sư phạm</strong> (tr. 18)?",
      [
        "Sản phẩm là những phẩm chất và năng lực (nhân cách) được hình thành, phát triển ở người học — một dạng sản phẩm tinh thần phi vật chất kết tinh từ nỗ lực chung của thầy, trò và các lực lượng giáo dục, không được phép tạo ra 'phế phẩm'.",
        "Sản phẩm là số lượng trang giáo án, chuyên đề và bài báo cáo sáng kiến kinh nghiệm mà giáo viên nộp cuối năm học.",
        "Sản phẩm là hàng hóa vật chất hữu hình do một mình người giáo viên đơn phương chế tạo ra và có thể hủy bỏ làm lại nếu bị lỗi.",
        "Sản phẩm là cơ sở vật chất khang trang, hệ thống phòng học và trang thiết bị hiện đại của nhà trường."
      ],
      0,
      [
        "Chính xác: HĐSP thuộc loại hình lao động sản xuất tinh thần (phi vật chất); sản phẩm kết tinh trong sự trưởng thành nhân cách của học sinh và nếu sai lầm sẽ để lại hậu quả nặng nề cho con người và xã hội.",
        "Sai: Giáo án, sáng kiến kinh nghiệm chỉ là hồ sơ/công cụ phục vụ quá trình dạy học – giáo dục, không phải sản phẩm cuối cùng của HĐSP.",
        "Sai: Sản phẩm HĐSP không phải vật chất hữu hình do một mình GV tạo ra và không thể 'vứt bỏ phế phẩm' như sản xuất công nghiệp.",
        "Sai: Cơ sở vật chất là điều kiện/môi trường vật chất đảm bảo cho HĐSP chứ không phải sản phẩm của HĐSP."
      ],
      "<strong>Sản phẩm của hoạt động sư phạm</strong> là sự chuyển biến tích cực về nhận thức, thái độ, hành vi — tức <strong>nhân cách toàn diện của người học</strong>. Đây là sản phẩm phi vật chất, mang tính đồng kiến tạo và nhân văn cao cả nên tuyệt đối không cho phép làm dối, làm hỏng.",
      "Sản phẩm HĐSP = Nhân cách người học (sản phẩm phi vật chất, không được phép có 'phế phẩm').",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 18)"
    ],
    [
      "tk-012", 1, "1.2", "hard", 2,
      "Trong một tiết dạy Hóa học tại phòng bộ môn đạt chuẩn ánh sáng và thông gió, cô H sử dụng mô hình phân tử 3D cùng phong thái chuẩn mực, tận tâm để hướng dẫn học sinh tự rút ra kiến thức và rèn tính cẩn thận, trung thực khi ghi số liệu. Hãy phân định đúng các yếu tố tương ứng với <strong>Điều kiện/Môi trường – Công cụ – Sản phẩm</strong> của hoạt động sư phạm!",
      [
        "Phòng bộ môn chuẩn ánh sáng, thông gió là điều kiện/môi trường; mô hình 3D và nhân cách chuẩn mực của cô H là công cụ; tri thức mới và phẩm chất cẩn thận, trung thực hình thành ở học sinh là sản phẩm.",
        "Mô hình 3D là môi trường sư phạm; phòng bộ môn là sản phẩm; nhân cách của cô H là đối tượng của hoạt động sư phạm.",
        "Phòng bộ môn là sản phẩm; tri thức và tính trung thực của học sinh là công cụ; cô H là đối tượng của hoạt động sư phạm.",
        "Học sinh là công cụ của hoạt động sư phạm; mô hình 3D là mục đích; phòng bộ môn chuẩn ánh sáng là sản phẩm."
      ],
      0,
      [
        "Chính xác: Câu hỏi kiểm tra đúng yêu cầu hiểu bản chất cô dặn (tr. 17–19): không gian/CSVC lớp học là điều kiện – môi trường; phương tiện dạy học & nhân cách GV là công cụ; phẩm chất & năng lực hình thành ở HS là sản phẩm.",
        "Sai hoàn toàn: Mô hình 3D là công cụ/phương tiện; nhân cách cô H là công cụ quan trọng nhất chứ không phải đối tượng.",
        "Sai: Phòng bộ môn là điều kiện vật chất chứ không phải sản phẩm; học sinh mới là đối tượng (đồng thời là chủ thể học tập).",
        "Sai: Học sinh là đối tượng của HĐSP, không bao giờ là 'công cụ'."
      ],
      "Phân biệt rạch ròi 3 khái niệm dễ nhầm cô lưu ý ở Chương 1: <strong>Điều kiện & môi trường sư phạm</strong> (không gian vật chất, bầu không khí tâm lí – văn hóa học đường nơi HĐSP diễn ra) ≠ <strong>Công cụ</strong> (nhân cách GV, ngôn ngữ, tri thức, thiết bị GV dùng để tác động) ≠ <strong>Sản phẩm</strong> (nhân cách, phẩm chất, năng lực kết tinh ở người học).",
      "Nơi diễn ra = Môi trường/Điều kiện • Cái dùng để tác động = Công cụ • Kết quả ở người học = Sản phẩm.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 17–19)"
    ],
    [
      "tk-013", 1, "1.2", "medium", 1,
      "Hoạt động sư phạm của người giáo viên vừa mang <strong>tính khoa học</strong>, vừa mang <strong>tính nghệ thuật</strong>. Sự thống nhất của hai đặc trưng này được hiểu đúng nhất như thế nào (tr. 19)?",
      [
        "Dựa chắc trên các quy luật tâm lí học, giáo dục học và tri thức bộ môn chính xác (tính khoa học), đồng thời vận dụng linh hoạt, tinh tế, sáng tạo trong giao tiếp và xử lí từng tình huống cá biệt (tính nghệ thuật).",
        "Tính nghệ thuật cho phép giáo viên ứng xử hoàn toàn theo cảm hứng chủ quan cá nhân mà không cần tuân theo nguyên tắc hay quy luật sư phạm.",
        "Tính khoa học đòi hỏi giáo viên áp dụng rập khuôn một kịch bản giáo án giống hệt nhau cho mọi lớp học và mọi cá nhân học sinh.",
        "Chỉ những giáo viên dạy các môn Âm nhạc, Mĩ thuật, Ngữ văn mới cần tính nghệ thuật, còn giáo viên dạy Toán, Khoa học tự nhiên chỉ cần tính khoa học."
      ],
      0,
      [
        "Chính xác: Tính khoa học là nền tảng quy luật khách quan; tính nghệ thuật là sự khéo léo ứng xử sư phạm sáng tạo trước đối tượng con người muôn màu muôn vẻ.",
        "Sai: Nghệ thuật sư phạm thoát li cơ sở khoa học sẽ rơi vào tùy tiện, cảm tính, phản giáo dục.",
        "Sai: Áp dụng rập khuôn máy móc là giáo điều, vi phạm tính cá biệt của đối tượng giáo dục.",
        "Sai: Mọi giáo viên ở mọi môn học và cấp học đều cần sự thống nhất giữa tính khoa học và tính nghệ thuật sư phạm."
      ],
      "Lao động sư phạm là một <strong>khoa học</strong> vì phải nắm vững quy luật nhận thức, tâm – sinh lí lứa tuổi và chuyên môn chuẩn xác; đồng thời là một <strong>nghệ thuật</strong> vì mỗi học sinh, mỗi tình huống lớp học đều sống động, độc đáo, đòi hỏi tài khéo léo ứng xử sư phạm và sức truyền cảm từ trái tim người thầy.",
      "Nắm chắc quy luật = Tính khoa học • Linh hoạt, khéo léo cảm hóa từng tình huống = Tính nghệ thuật.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 19)"
    ],
    [
      "tk-014", 1, "1.3", "easy", 1,
      "Theo Mục 1.2.1 giáo trình (tr. 20), trong cấu trúc nhân cách của người giáo viên, hệ thống các yêu cầu về <strong>phẩm chất</strong> bao gồm những nội dung cốt lõi nào?",
      [
        "Thế giới quan khoa học, lập trường tư tưởng chính trị vững vàng; lí tưởng đào tạo thế hệ trẻ (lòng yêu nghề); lòng yêu người (yêu thương học sinh) và các phẩm chất đạo đức, ý chí gương mẫu của nhà giáo.",
        "Chỉ cần có khả năng diễn thuyết lưu loát và sử dụng thành thạo các phần mềm trình chiếu điện tử.",
        "Chỉ cần nắm vững kiến thức chuyên môn sâu của môn học mình phụ trách mà không cần quan tâm đến đời sống tình cảm của học sinh.",
        "Sự nghiêm khắc tuyệt đối, giữ khoảng cách quyền uy lạnh lùng để học sinh luôn sợ hãi và phục tùng."
      ],
      0,
      [
        "Chính xác: Giáo trình tr. 20 xác định cấu trúc phẩm chất nhà giáo gồm thế giới quan Mác – Lênin/tư tưởng chính trị, lòng yêu nghề (lí tưởng nghề dạy học), lòng yêu thương học sinh (cốt lõi đạo đức sư phạm) cùng tính công bằng, kiên trì, gương mẫu.",
        "Diễn thuyết và sử dụng phần mềm thuộc về kĩ năng/công cụ nghiệp vụ chứ không phải hệ thống phẩm chất đạo đức.",
        "Có tài chuyên môn mà thiếu phẩm chất đạo đức, lòng yêu trẻ thì không thể hoàn thành sứ mệnh giáo dục nhân cách.",
        "Độc đoán, lạnh lùng gây sợ hãi đi ngược hoàn toàn với phẩm chất nhân ái, tôn trọng nhân cách học sinh."
      ],
      "Trong cấu trúc nhân cách người giáo viên (*Đức* và *Tài*), mặt <strong>Phẩm chất (Đức)</strong> gồm thế giới quan khoa học, lí tưởng nghề nghiệp, <strong>lòng yêu người – yêu nghề</strong> và các nét tính cách đạo đức – ý chí cao đẹp (công bằng, trung thực, bao dung, tự chủ, kiên nhẫn).",
      "Phẩm chất GV (tr. 20) = Thế giới quan & lí tưởng + Yêu người (yêu HS) + Yêu nghề + Đạo đức, ý chí gương mẫu.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 20)"
    ],
    [
      "tk-015", 1, "1.3", "medium", 2,
      "Theo giáo trình Giáo dục học (tr. 20–21), hệ thống <strong>các nhóm năng lực sư phạm</strong> cơ bản trong cấu trúc nhân cách người giáo viên phổ thông bao gồm những nhóm năng lực nào?",
      [
        "Năng lực tìm hiểu và nắm vững học sinh; năng lực tổ chức hoạt động dạy học; năng lực tổ chức hoạt động giáo dục; năng lực hoạt động xã hội (giao tiếp, phối hợp); năng lực tự học, tự bồi dưỡng và nghiên cứu khoa học sư phạm ứng dụng.",
        "Năng lực kinh doanh thương mại; năng lực quản trị tài chính doanh nghiệp; năng lực kiểm toán và năng lực vận hành dây chuyền cơ khí.",
        "Chỉ gồm duy nhất năng lực giải các bài tập nâng cao khó trong đề thi học sinh giỏi quốc gia của môn học mình giảng dạy.",
        "Năng lực làm thay toàn bộ công việc tự quản của học sinh và năng lực xử phạt hành chính đối với phụ huynh học sinh."
      ],
      0,
      [
        "Chính xác: Đối chiếu trực tiếp trang 20–21 giáo trình như cô dặn, năng lực nhà giáo không chỉ có dạy học mà là hệ thống toàn diện 5 nhóm: tìm hiểu đối tượng HS, dạy học, giáo dục, giao tiếp – hoạt động xã hội, và phát triển bản thân (tự học, NCKHSPƯD).",
        "Sai: Đây là các nhóm năng lực thuộc lĩnh vực kinh tế – công nghiệp, không phải cấu trúc năng lực sư phạm.",
        "Sai: Giỏi kiến thức bộ môn mới chỉ là một điều kiện cần; giáo viên còn phải có năng lực hiểu học sinh, sư phạm hóa tri thức, tổ chức giáo dục và giao tiếp phối hợp.",
        "Sai: Làm thay học sinh hay xử phạt hành chính phụ huynh đều sai chức năng, thẩm quyền của giáo viên."
      ],
      "Đối chiếu <strong>trang 20–21 giáo trình</strong>, cấu trúc <strong>Năng lực (Tài)</strong> của người giáo viên phổ thông là tổ hợp thống nhất gồm: (1) Năng lực tìm hiểu học sinh; (2) Năng lực dạy học; (3) Năng lực giáo dục; (4) Năng lực giao tiếp sư phạm & hoạt động xã hội/phối hợp; (5) Năng lực tự học, tự bồi dưỡng & NCKH sư phạm ứng dụng.",
      "5 trụ năng lực GV (tr. 20–21): Tìm hiểu HS + Dạy học + Giáo dục + Giao tiếp/HĐ xã hội + Tự học & NCKHSPƯD.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 20–21)"
    ],
    [
      "tk-016", 1, "1.3", "medium", 2,
      "Nhận thấy học sinh lớp 7 hay mất tập trung trong giờ chiều, thầy Minh chủ động thiết kế khảo sát nhỏ tìm nguyên nhân, đọc tài liệu đổi mới kĩ thuật mảnh ghép để thử nghiệm trên lớp rồi đo lường sự thay đổi mức độ hứng thú của học sinh. Việc làm này thể hiện nổi bật nhóm năng lực nào của người giáo viên (tr. 21)?",
      [
        "Năng lực tự học, tự bồi dưỡng và nghiên cứu khoa học sư phạm ứng dụng.",
        "Năng lực quản trị tài chính và cơ sở vật chất cấp trường.",
        "Năng lực kiểm định chất lượng cơ sở giáo dục đại học.",
        "Năng lực ban hành văn bản quy phạm pháp luật ngành giáo dục."
      ],
      0,
      [
        "Chính xác: Phát hiện vấn đề từ thực tiễn lớp học, tự nghiên cứu tài liệu, thiết kế giải pháp tác động thử nghiệm và đo kết quả cải thiện chính là nghiên cứu khoa học sư phạm ứng dụng gắn với tự bồi dưỡng.",
        "Sai: Thầy Minh không thực hiện nghiệp vụ tài chính hay quản lý tài sản cấp trường.",
        "Sai: Hoạt động diễn ra ngay trong lớp học THCS để cải tiến chất lượng dạy học chứ không phải kiểm định đại học.",
        "Sai: Giáo viên không phải cơ quan ban hành văn bản quy phạm pháp luật."
      ],
      "<strong>Nghiên cứu khoa học sư phạm ứng dụng</strong> và <strong>tự học, tự bồi dưỡng</strong> là nhóm năng lực giúp người giáo viên hiện đại liên tục tự chẩn đoán khó khăn trong thực tiễn dạy học – giáo dục và tìm giải pháp khoa học nâng cao chất lượng nghề nghiệp.",
      "Phát hiện khó khăn trên lớp → Thử nghiệm giải pháp mới → Đo kết quả = NCKH sư phạm ứng dụng.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 21)"
    ],
    [
      "tk-017", 1, "1.3", "easy", 1,
      "Theo Điều 72 Luật Giáo dục năm 2019, <strong>trình độ chuẩn được đào tạo</strong> của giáo viên giảng dạy ở cấp <strong>Tiểu học (cấp 1), THCS (cấp 2) và THPT (cấp 3)</strong> hiện nay được quy định như thế nào?",
      [
        "Giáo viên cả ba cấp Tiểu học, THCS và THPT đều có chuẩn trình độ đào tạo là Đại học (có bằng cử nhân thuộc ngành đào tạo giáo viên trở lên, hoặc bằng cử nhân chuyên ngành phù hợp kèm chứng chỉ bồi dưỡng nghiệp vụ sư phạm).",
        "Giáo viên Tiểu học chuẩn Trung cấp sư phạm, giáo viên THCS chuẩn Cao đẳng sư phạm, giáo viên THPT chuẩn Đại học sư phạm.",
        "Giáo viên Tiểu học và THCS chuẩn Cao đẳng sư phạm, riêng giáo viên THPT có chuẩn trình độ Thạc sĩ.",
        "Giáo viên Tiểu học chuẩn Cao đẳng sư phạm, còn giáo viên THCS và THPT có chuẩn trình độ Đại học."
      ],
      0,
      [
        "Chính xác (Đáp án cứng cô dặn [00:10:44]): Luật Giáo dục 2019 đã nâng chuẩn trình độ đào tạo của giáo viên cả 3 cấp phổ thông (cấp 1, cấp 2, cấp 3) lên trình độ ĐẠI HỌC (bằng cử nhân).",
        "Sai: Đây là quy định cũ của Luật Giáo dục 2005 đã hết hiệu lực từ ngày 01/7/2020.",
        "Sai: THPT quy định chuẩn là bằng cử nhân (Đại học) trở lên chứ không bắt buộc Thạc sĩ; Tiểu học và THCS không còn ở mức Cao đẳng.",
        "Sai: Cao đẳng sư phạm hiện nay chỉ là chuẩn trình độ tối thiểu của giáo viên Mầm non, còn Tiểu học đã nâng lên Đại học."
      ],
      "Theo khoản 1 Điều 72 Luật Giáo dục 2019: Giáo viên mầm non có bằng tốt nghiệp cao đẳng sư phạm trở lên; còn <strong>giáo viên Tiểu học, THCS và THPT đều phải có bằng cử nhân thuộc ngành đào tạo giáo viên trở lên (trình độ Đại học)</strong>.",
      "★ Đáp án cứng cô dặn: Chuẩn trình độ GV cấp 1, cấp 2, cấp 3 hiện nay ĐỀU LÀ ĐẠI HỌC (Mầm non = Cao đẳng SP).",
      "★ Trọng tâm Cô Dặn • Ch.1 (Luật GD 2019, tr. 22)"
    ],
    [
      "tk-018", 1, "1.3", "medium", 2,
      "Khi đối chiếu quy định về <strong>chuẩn trình độ được đào tạo của nhà giáo</strong> tại Điều 72 Luật Giáo dục 2019 giữa các bậc học, phát biểu nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Giáo viên mầm non có chuẩn từ cao đẳng sư phạm trở lên; giáo viên tiểu học, THCS, THPT có chuẩn từ cử nhân (đại học) trở lên; giảng viên đại học có chuẩn từ thạc sĩ trở lên.",
        "Tất cả giáo viên từ bậc mầm non đến THPT hiện nay đều có chung một mức chuẩn tối thiểu là bằng cử nhân đại học.",
        "Người có bằng cử nhân chuyên ngành phù hợp (ngoài sư phạm) được tuyển thẳng dạy THPT mà không cần có chứng chỉ bồi dưỡng nghiệp vụ sư phạm.",
        "Giáo viên tiểu học chỉ cần bằng cao đẳng sư phạm vì dạy học sinh nhỏ tuổi chưa cần trình độ đại học."
      ],
      0,
      [
        "Chính xác: Nắm trọn bậc thang Điều 72 Luật GD 2019: Mầm non = Cao đẳng SP • Phổ thông (Cấp 1, 2, 3) = Đại học (Cử nhân) • Giảng dạy ĐH = Thạc sĩ trở lên.",
        "Sai chữ 'từ bậc mầm non': Giáo viên mầm non chuẩn là Cao đẳng sư phạm trở lên, chỉ cấp 1–2–3 mới đồng loạt là Đại học.",
        "Sai: Trường hợp môn học chưa đủ giáo viên có bằng cử nhân ngành đào tạo giáo viên thì người có bằng cử nhân chuyên ngành phù hợp BẮT BUỘC phải có chứng chỉ bồi dưỡng nghiệp vụ sư phạm.",
        "Sai: Giáo viên tiểu học theo Luật GD 2019 bắt buộc có chuẩn trình độ Đại học (cử nhân)."
      ],
      "Cần phân biệt chính xác để tránh bẫy chữ <em>“mọi bậc học”</em>: Cả 3 cấp phổ thông <strong>(Cấp 1, Cấp 2, Cấp 3) đều có chuẩn trình độ Đại học</strong>; riêng <strong>Mầm non là Cao đẳng sư phạm</strong> và <strong>Giảng viên đại học là Thạc sĩ trở lên</strong>.",
      "Mầm non: Cao đẳng SP • Cấp 1 + Cấp 2 + Cấp 3: ĐẠI HỌC (Cử nhân) • Đại học: Thạc sĩ.",
      "★ Trọng tâm Cô Dặn • Ch.1 (Điều 72 Luật GD 2019)"
    ],
    [
      "tk-019", 1, "1.3", "easy", 1,
      "Theo Thông tư số 20/2018/TT-BGDĐT ban hành quy định <strong>Chuẩn nghề nghiệp giáo viên cơ sở giáo dục phổ thông</strong> (tr. 23–25), bộ chuẩn này được cấu trúc gồm bao nhiêu tiêu chuẩn, bao nhiêu tiêu chí và đánh giá theo những mức nào?",
      [
        "Gồm 05 tiêu chuẩn, 15 tiêu chí; đánh giá theo 03 mức xếp loại đạt chuẩn là Đạt, Khá, Tốt (ngoài ra có mức Chưa đạt).",
        "Gồm 04 tiêu chuẩn, 20 tiêu chí; đánh giá theo 04 mức là Trung bình, Khá, Giỏi, Xuất sắc.",
        "Gồm 06 tiêu chuẩn, 18 tiêu chí; đánh giá theo 02 mức là Hoàn thành và Không hoàn thành.",
        "Gồm 03 tiêu chuẩn, 12 tiêu chí; chỉ áp dụng riêng cho giáo viên trung học phổ thông."
      ],
      0,
      [
        "Chính xác: Chuẩn nghề nghiệp GV cơ sở GDPT theo TT 20/2018 gồm 5 tiêu chuẩn (Phẩm chất nhà giáo; Phát triển chuyên môn, nghiệp vụ; Xây dựng môi trường GD; Phát triển mối quan hệ giữa nhà trường – gia đình – XH; Sử dụng ngoại ngữ/tiếng DT, ứng dụng CNTT, khai thác thiết bị công nghệ), 15 tiêu chí, với 3 mức đạt chuẩn Đạt – Khá – Tốt.",
        "Sai số lượng tiêu chuẩn, tiêu chí và tên các mức đánh giá.",
        "Sai: Không phải 6 tiêu chuẩn 18 tiêu chí.",
        "Sai: TT 20/2018 áp dụng chung cho giáo viên cả Tiểu học, THCS và THPT với 5 tiêu chuẩn – 15 tiêu chí."
      ],
      "Theo <strong>Thông tư 20/2018/TT-BGDĐT</strong> (tr. 23–25), Chuẩn nghề nghiệp giáo viên cơ sở GDPT gồm <strong>05 tiêu chuẩn – 15 tiêu chí</strong>, mỗi tiêu chí có <strong>03 mức đạt chuẩn tăng dần: Đạt, Khá, Tốt</strong>.",
      "Chuẩn NNGV (TT 20/2018) = 5 tiêu chuẩn • 15 tiêu chí • 3 mức (Đạt – Khá – Tốt).",
      "★ Trọng tâm Cô Dặn • Ch.1 (TT 20/2018, tr. 23–25)"
    ],
    [
      "tk-020", 1, "1.4", "easy", 2,
      "Trong quá trình phát triển nghề nghiệp liên tục của người giáo viên phổ thông (Mục 1.3, tr. 25–27), con đường nào giữ vai trò <strong>cốt lõi, thường xuyên và quyết định nhất</strong> giúp giáo viên thích ứng với yêu cầu đổi mới giáo dục?",
      [
        "Nỗ lực tự học, tự bồi dưỡng có kế hoạch gắn liền với sinh hoạt chuyên môn theo nghiên cứu bài học và rút kinh nghiệm thực tiễn hằng ngày.",
        "Chỉ chờ đợi các đợt tập huấn bắt buộc vài năm một lần do cấp trên triệu tập rồi làm bài thu hoạch đối phó.",
        "Sao chép nguyên xi giáo án mẫu trên mạng Internet để giảm thời gian đầu tư soạn giảng.",
        "Ngừng cập nhật kiến thức ngay sau khi đã nhận bằng cử nhân sư phạm chính quy."
      ],
      0,
      [
        "Chính xác: Mọi hình thức bồi dưỡng từ bên ngoài chỉ phát huy tác dụng khi kết hợp với ý thức tự định hướng học tập, tự bồi dưỡng suốt đời và sinh hoạt tổ/nhóm chuyên môn thực chất của chính giáo viên.",
        "Sai: Tâm lí thụ động, đối phó khiến năng lực nghề nghiệp nhanh chóng tụt hậu.",
        "Sai: Sao chép máy móc triệt tiêu năng lực sáng tạo sư phạm và không phù hợp đối tượng học sinh thực tế.",
        "Sai: Đào tạo ở trường sư phạm mới là nền tảng khởi đầu; phát triển nghề nghiệp là quá trình liên tục suốt cuộc đời làm nghề."
      ],
      "Phát triển nghề nghiệp giáo viên diễn ra qua cả con đường chính thức và không chính thức, trong đó <strong>tự học, tự bồi dưỡng suốt đời gắn với thực tiễn dạy học – giáo dục và sinh hoạt chuyên môn</strong> là động lực nội sinh quyết định nhất.",
      "Phát triển nghề nghiệp bền vững = Tự học, tự bồi dưỡng suốt đời + Sinh hoạt chuyên môn thực chất.",
      "★ Trọng tâm Cô Dặn • Ch.1 (tr. 25–27)"
    ],

    // =========================================================================
    // CHƯƠNG 2: BẢN CHẤT, CHỨC NĂNG & MỤC ĐÍCH GIÁO DỤC (22 CÂU: tk-021 .. tk-042)
    // =========================================================================
    [
      "tk-021", 2, "2.1", "easy", 1,
      "Theo giáo trình Giáo dục học (tr. 29), <strong>bản chất của giáo dục</strong> với tư cách là một hiện tượng xã hội đặc biệt của loài người được xác định là gì?",
      [
        "Là quá trình truyền thụ và lĩnh hội có ý thức hệ thống kinh nghiệm lịch sử – xã hội từ thế hệ trước cho thế hệ sau nhằm chuẩn bị cho thế hệ trẻ tham gia đời sống xã hội và lao động sản xuất.",
        "Là quá trình di truyền nguyên vẹn các đặc điểm giải phẫu sinh học và phản xạ không điều kiện thông qua hệ gen từ cha mẹ sang con cái.",
        "Là sự thích nghi sinh học tự phát của cơ thể sống trước những biến đổi khắc nghiệt của khí hậu và môi trường tự nhiên.",
        "Là hoạt động chỉ xuất hiện duy nhất từ khi nhà nước tư bản công nghiệp thành lập hệ thống trường học chính quy."
      ],
      0,
      [
        "Chính xác: Ở đâu có sự truyền đạt và lĩnh hội có ý thức kinh nghiệm xã hội – lịch sử giữa người với người thì ở đó có hiện tượng giáo dục (tr. 29).",
        "Sai: Di truyền sinh học chỉ truyền các tư chất tự nhiên qua gen, không thể truyền tri thức khoa học, văn hóa hay chuẩn mực đạo đức xã hội.",
        "Sai: Giáo dục là hoạt động xã hội có ý thức, có mục đích của con người, không phải thích nghi sinh học tự phát.",
        "Sai: Giáo dục mang tính phổ biến, vĩnh hằng — nảy sinh ngay từ khi xã hội loài người hình thành trong lao động."
      ],
      "<strong>Bản chất của giáo dục</strong> (tr. 29) là quá trình <strong>truyền thụ và lĩnh hội kinh nghiệm lịch sử – xã hội</strong> từ thế hệ trước cho thế hệ sau, nhờ đó xã hội loài người không ngừng tồn tại, kế thừa và phát triển.",
      "Bản chất GD (tr. 29) = Truyền thụ (thế hệ trước) ↔ Lĩnh hội & phát triển (thế hệ sau) kinh nghiệm lịch sử – xã hội.",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 29)"
    ],
    [
      "tk-022", 2, "2.1", "medium", 1,
      "Trong tự nhiên, mèo mẹ tập cho mèo con vồ mồi hay chim mẹ dẫn chim non tập bay. Theo lí luận Giáo dục học mà giảng viên nhấn mạnh (tr. 29–30), hiện tượng trên <strong>có được gọi là giáo dục không và vì sao</strong>?",
      [
        "Không; vì hành vi ở động vật mang tính bản năng sinh học lặp lại nguyên mẫu, còn giáo dục chỉ có ở con người — mang tính ý thức, mục đích và thế hệ sau tiếp thu một cách chọn lọc, sáng tạo để làm giàu thêm kinh nghiệm xã hội.",
        "Có; vì bất cứ sự bắt chước hành vi sinh tồn nào từ cá thể trưởng thành sang cá thể non trong giới sinh vật đều là hoạt động giáo dục.",
        "Có; nhưng đó là hình thức giáo dục bậc thấp chỉ khác giáo dục con người ở chỗ động vật không sử dụng chữ viết.",
        "Không; chỉ vì thời gian động vật kèm cặp con non quá ngắn so với số năm đi học ở trường phổ thông của con người."
      ],
      0,
      [
        "Chính xác (Câu hỏi cô dặn rất hay ra [00:11:06]): Động vật truyền tập tính săn mồi KHÔNG phải là giáo dục! Điểm khác biệt cốt tử là con người truyền thụ có ý thức/mục đích và người học có hoạt động SÁNG TẠO cải tạo kinh nghiệm cũ.",
        "Sai: Đồng nhất bản năng sinh học của loài vật với hiện tượng xã hội đặc biệt của loài người là quan điểm sinh vật hóa giáo dục.",
        "Sai: Ở động vật hoàn toàn KHÔNG có giáo dục (dù ở bậc thấp), mà chỉ có bản năng và phản xạ tập nhiễm sinh học.",
        "Sai: Sự khác biệt nằm ở bản chất ý thức xã hội và năng lực sáng tạo của con người chứ không phải độ dài thời gian."
      ],
      "<strong>Câu hỏi kinh điển cô dặn:</strong> Động vật dạy con săn mồi <strong>KHÔNG phải là giáo dục</strong>. Giáo dục là <strong>hiện tượng xã hội đặc biệt chỉ có ở con người</strong>: quá trình truyền đạt và lĩnh hội diễn ra có ý thức, có mục đích, thông qua ngôn ngữ – lao động, và thế hệ sau không chỉ sao chép mà còn <strong>cải biến, sáng tạo</strong> ra những giá trị văn hóa – khoa học mới.",
      "★ Mẹo cô dặn: Động vật truyền tập tính có phải GD không? → KHÔNG! Vì chỉ con người mới có Ý THỨC và hoạt động SÁNG TẠO.",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 29–30)"
    ],
    [
      "tk-023", 2, "2.1", "medium", 2,
      "Dấu hiệu bản chất nào dưới đây chứng minh giáo dục của con người vượt hẳn lên trên sự bắt chước bản năng của giới động vật để thúc đẩy văn minh nhân loại tiến lên không ngừng (tr. 29–30)?",
      [
        "Thế hệ trẻ không chỉ lĩnh hội, kế thừa vốn kinh nghiệm lịch sử – xã hội có sẵn mà còn phê phán, bổ sung, tìm tòi và sáng tạo ra tri thức, công cụ mới cao hơn thế hệ trước.",
        "Thế hệ sau luôn sao chép y nguyên 100% mọi tập quán sản xuất của tổ tiên qua hàng vạn năm mà không thay đổi bất cứ chi tiết nào.",
        "Quá trình truyền đạt ở con người hoàn toàn phụ thuộc vào phản xạ không điều kiện đã được mã hóa sẵn trong nhiễm sắc thể.",
        "Con người chỉ tiếp nhận kinh nghiệm sinh tồn cơ bản như tìm thức ăn và tránh kẻ thù tự nhiên."
      ],
      0,
      [
        "Chính xác: Ong xây tổ hay nhện giăng tơ hàng triệu năm vẫn y hệt bản năng loài; còn con người nhờ giáo dục mà kế thừa có chọn lọc và SÁNG TẠO phát triển từ công cụ đá đến kỉ nguyên vũ trụ, AI.",
        "Sai: Sao chép nguyên mẫu không biến đổi là đặc trưng bản năng cứng nhắc của động vật, không phải giáo dục loài người.",
        "Sai: Kinh nghiệm lịch sử – xã hội nằm trong nền văn hóa vật chất & tinh thần, không mã hóa sẵn trong nhiễm sắc thể.",
        "Sai: Kinh nghiệm xã hội của con người bao trùm khoa học, kĩ thuật, nghệ thuật, đạo đức, pháp luật, tư tưởng..."
      ],
      "Ở loài vật, kinh nghiệm loài gắn chặt với bản năng sinh học nên không tạo ra sự tiến bộ văn minh qua các thế hệ. Ở con người, việc lĩnh hội kinh nghiệm xã hội luôn gắn liền với <strong>hoạt động nhận thức có ý thức và năng lực sáng tạo</strong> làm phong phú thêm kho tàng văn hóa nhân loại.",
      "Từ khóa vàng phân biệt Người vs Động vật cô nhấn mạnh: Ý THỨC + SÁNG TẠO.",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 29–30)"
    ],
    [
      "tk-024", 2, "2.1", "easy", 1,
      "Giáo dục có 04 tính chất cơ bản: tính phổ biến – vĩnh hằng, tính nhân văn, tính xã hội – lịch sử và tính giai cấp. Trong xã hội có giai cấp, <strong>đặc trưng cơ bản nhất của tính giai cấp của giáo dục</strong> là gì (tr. 32–33)?",
      [
        "Giáo dục trở thành công cụ tư tưởng – văn hóa phục vụ mục đích chính trị và bảo vệ quyền lợi của giai cấp cầm quyền (giai cấp thống trị).",
        "Giáo dục hoàn toàn đứng ngoài chính trị, trung lập tuyệt đối và không chịu ảnh hưởng của bất kỳ thể chế nhà nước nào.",
        "Giáo dục tồn tại vĩnh viễn gắn liền với sự tồn tại của loài người và chỉ mất đi khi xã hội loài người diệt vong.",
        "Giáo dục luôn giữ nguyên một mục đích, nội dung và phương pháp bất biến qua mọi thời đại lịch sử."
      ],
      0,
      [
        "Chính xác (Từ khóa ★ cô dặn [00:11:57]): Đặc trưng cơ bản nhất của tính giai cấp của giáo dục là phản ánh lợi ích giai cấp và bảo vệ quyền lợi của giai cấp cầm quyền.",
        "Sai: Trong xã hội có giai cấp, không bao giờ tồn tại một nền giáo dục đứng ngoài chính trị hay phi giai cấp.",
        "Đây là biểu hiện của 'Tính phổ biến, vĩnh hằng' của giáo dục chứ không phải tính giai cấp.",
        "Sai: Giáo dục mang tính xã hội – lịch sử ('không nhất thành bất biến'), thay đổi theo từng phương thức sản xuất và chế độ xã hội."
      ],
      "Theo giáo trình (tr. 32–33), trong xã hội có giai cấp, giai cấp nắm quyền thống trị kinh tế – chính trị luôn nắm lấy giáo dục để truyền bá hệ tư tưởng của mình và đào tạo mẫu người phục vụ chế độ. Do đó, <strong>đặc trưng cơ bản nhất của tính giai cấp là bảo vệ quyền lợi của giai cấp cầm quyền</strong>. <em>(Ở nhà nước XHCN Việt Nam, giai cấp cầm quyền đại diện cho lợi ích của nhân dân lao động nên tính giai cấp thống nhất với tính nhân dân, dân chủ, nhân đạo).</em>",
      "★ Mẹo cô dặn: Tính giai cấp của GD → đặc trưng cơ bản nhất = BẢO VỆ QUYỀN LỢI CỦA GIAI CẤP CẦM QUYỀN.",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 32–33)"
    ],
    [
      "tk-025", 2, "2.1", "medium", 2,
      "Nhận định <em>“Ứng với mỗi trình độ phát triển kinh tế – xã hội và mỗi thời đại lịch sử cụ thể đều có một mô hình mục đích, nội dung, phương pháp, hình thức tổ chức giáo dục tương ứng; giáo dục không nhất thành bất biến”</em> phản ánh tính chất nào trong 4 tính chất cơ bản của giáo dục (tr. 31–32)?",
      [
        "Tính xã hội – lịch sử của giáo dục.",
        "Tính phổ biến, vĩnh hằng của giáo dục.",
        "Tính bản năng sinh học của giáo dục.",
        "Tính tự phát ngẫu nhiên của giáo dục."
      ],
      0,
      [
        "Chính xác: Sự biến đổi của mục đích, nội dung, phương pháp, hình thức giáo dục theo điều kiện kinh tế – xã hội của từng giai đoạn lịch sử chính là Tính xã hội – lịch sử.",
        "Tính phổ biến, vĩnh hằng nói về việc giáo dục có ở mọi cộng đồng người và tồn tại mãi mãi cùng xã hội loài người, không nói về sự biến đổi theo từng thời kỳ.",
        "Giáo dục không có tính bản năng sinh học.",
        "Giáo dục nhà trường là hoạt động có mục đích, có kế hoạch chứ không tự phát ngẫu nhiên."
      ],
      "Bốn tính chất cơ bản của giáo dục cần nắm chắc: (1) <strong>Tính phổ biến, vĩnh hằng</strong> (ở đâu/lúc nào có con người là có GD); (2) <strong>Tính nhân văn</strong> (hướng tới chân – thiện – mĩ, phát triển giá trị con người); (3) <strong>Tính xã hội – lịch sử</strong> (biến đổi theo từng chế độ, thời đại lịch sử); (4) <strong>Tính giai cấp</strong> (bảo vệ quyền lợi giai cấp cầm quyền).",
      "Mọi nơi mọi thời cùng loài người = Phổ biến vĩnh hằng • Thay đổi theo thời đại = Xã hội – lịch sử • Bảo vệ giai cấp cầm quyền = Giai cấp.",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 30–33)"
    ],
    [
      "tk-026", 2, "2.2", "hard", 1,
      "Cả bốn phát biểu dưới đây đều nói về tác động tích cực của giáo dục đối với xã hội. Theo giáo trình (tr. 34–35), phát biểu nào phản ánh <strong>ĐÚNG đặc trưng cốt lõi riêng</strong> của <strong>chức năng kinh tế – sản xuất</strong>?",
      [
        "Giáo dục tái sản xuất sức lao động xã hội, trực tiếp đào tạo nguồn nhân lực có trình độ chuyên môn, kĩ năng nghề nghiệp cao nhằm nâng cao năng suất lao động và thúc đẩy tăng trưởng kinh tế.",
        "Giáo dục tuyên truyền đường lối, chính sách, pháp luật của Đảng và Nhà nước, bồi dưỡng ý thức công dân góp phần giữ vững ổn định chính trị và an ninh chế độ.",
        "Giáo dục bảo tồn, truyền bá các di sản văn hóa dân tộc, xóa mù chữ, nâng cao dân trí và thu hẹp khoảng cách hưởng thụ văn hóa giữa các tầng lớp dân cư.",
        "Giáo dục xây dựng lối sống văn minh, thẩm mĩ, bài trừ các hủ tục lạc hậu và tạo cơ hội bình đẳng giới trong đời sống tinh thần cộng đồng."
      ],
      0,
      [
        "Chính xác (Từ khóa ★ cô dặn [00:13:00] tr. 34): Cả 4 câu viết đều đúng về mặt lí luận chung, nhưng đặc trưng riêng tập trung nhất của chức năng KINH TẾ – SẢN XUẤT là ĐÀO TẠO NGUỒN NHÂN LỰC (tái sản xuất sức lao động) phục vụ phát triển kinh tế.",
        "Phát biểu này đúng nhưng thuộc đặc trưng riêng của chức năng CHÍNH TRỊ – TƯ TƯỞNG.",
        "Phát biểu này đúng nhưng thuộc đặc trưng riêng của chức năng VĂN HÓA – XÃ HỘI.",
        "Phát biểu này cũng thuộc phạm vi của chức năng VĂN HÓA – XÃ HỘI, không phải chức năng kinh tế – sản xuất."
      ],
      "<strong>Lưu ý bẫy cô dặn ở 3 chức năng xã hội của giáo dục (tr. 34–37):</strong> Đề thi thường đưa ra 4 phương án đều là mệnh đề đúng về giáo dục khiến sinh viên bối rối. Phải khóa chặt từ khóa đặc trưng riêng: <strong>Kinh tế – sản xuất = Đào tạo nguồn nhân lực / tái sản xuất sức lao động / nâng cao năng suất lao động</strong>.",
      "★ Mẹo cô dặn: 4 đáp án đều nghe hợp lí! Hỏi Kinh tế – sản xuất → tìm ngay cụm 'ĐÀO TẠO NGUỒN NHÂN LỰC / tái sản xuất sức lao động'.",
      "★ Trọng tâm Cô Dặn • Bẫy 3 Chức năng XH (tr. 34–35)"
    ],
    [
      "tk-027", 2, "2.2", "hard", 2,
      "Trong bốn nhận định đúng về vai trò xã hội của giáo dục dưới đây, nhận định nào thể hiện đúng <strong>đặc trưng riêng</strong> của <strong>chức năng chính trị – tư tưởng</strong> của giáo dục (tr. 35–36)?",
      [
        "Giáo dục truyền bá hệ tư tưởng chính thống (ở Việt Nam là chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh), nâng cao giác ngộ chính trị, thống nhất ý chí xã hội và đào tạo thế hệ công dân trung thành, bảo vệ chế độ.",
        "Giáo dục trang bị tay nghề kĩ thuật số và năng lực vận hành công nghệ cao cho lực lượng lao động trẻ để chuyển dịch cơ cấu các ngành kinh tế.",
        "Giáo dục phổ cập học vấn, nâng cao mặt bằng hưởng thụ nghệ thuật, thể thao, chăm sóc sức khỏe và nâng cao chất lượng cuộc sống thường nhật của người dân.",
        "Giáo dục đào tạo lại đội ngũ công nhân lành nghề giúp các khu công nghiệp tăng sản lượng hàng hóa xuất khẩu."
      ],
      0,
      [
        "Chính xác: Hệ tư tưởng, đường lối chính sách, giác ngộ ý thức công dân và củng cố ổn định thể chế chính trị là đặc trưng riêng của chức năng CHÍNH TRỊ – TƯ TƯỞNG.",
        "Đây là đặc trưng của chức năng KINH TẾ – SẢN XUẤT (trang bị kĩ năng lao động công nghệ cao, chuyển dịch cơ cấu kinh tế).",
        "Đây là đặc trưng của chức năng VĂN HÓA – XÃ HỘI (nâng cao dân trí, đời sống văn hóa tinh thần).",
        "Đây là đặc trưng của chức năng KINH TẾ – SẢN XUẤT (đào tạo lại nhân lực tăng năng suất sản xuất)."
      ],
      "Đặc trưng riêng của <strong>chức năng chính trị – tư tưởng</strong> (tr. 35–36) là tác động vào cấu trúc chính trị và ý thức hệ xã hội: truyền bá hệ tư tưởng chủ đạo, đường lối, pháp luật, xây dựng niềm tin chính trị và sự đồng thuận xã hội nhằm củng cố, bảo vệ chế độ.",
      "Chính trị – tư tưởng = Hệ tư tưởng (Mác – Lênin, TT Hồ Chí Minh) + Đường lối, pháp luật + Ổn định, bảo vệ chế độ.",
      "★ Trọng tâm Cô Dặn • Bẫy 3 Chức năng XH (tr. 35–36)"
    ],
    [
      "tk-028", 2, "2.2", "hard", 1,
      "Giáo dục góp phần lưu giữ và phát triển bản sắc văn hóa dân tộc, tiếp thu tinh hoa văn hóa nhân loại, nâng cao trình độ học vấn cho toàn dân, đồng thời tạo cơ hội thăng tiến công bằng giúp biến đổi tích cực cơ cấu xã hội. Nội dung này phản ánh đặc trưng của chức năng xã hội nào (tr. 36–37)?",
      [
        "Chức năng văn hóa – xã hội.",
        "Chức năng kinh tế – sản xuất.",
        "Chức năng chính trị – tư tưởng.",
        "Chức năng sinh học – di truyền."
      ],
      0,
      [
        "Chính xác: Bảo tồn – sáng tạo giá trị văn hóa, nâng cao dân trí/trình độ văn hóa toàn dân và thúc đẩy bình đẳng, dịch chuyển cơ cấu xã hội là đặc trưng riêng của chức năng VĂN HÓA – XÃ HỘI.",
        "Kinh tế – sản xuất tập trung trực tiếp vào tái sản xuất sức lao động, đào tạo nguồn nhân lực và tăng năng suất kinh tế.",
        "Chính trị – tư tưởng tập trung vào truyền bá hệ tư tưởng cầm quyền, đường lối chính trị và bảo vệ chế độ.",
        "Giáo dục không có 'chức năng sinh học – di truyền'."
      ],
      "Ba chức năng xã hội của giáo dục gắn bó hữu cơ nhưng có ranh giới đặc trưng rõ ràng: (1) <strong>Kinh tế – sản xuất</strong> (đào tạo nguồn nhân lực, tăng năng suất); (2) <strong>Chính trị – tư tưởng</strong> (hệ tư tưởng, đường lối, bảo vệ chế độ); (3) <strong>Văn hóa – xã hội</strong> (bảo tồn & phát triển văn hóa, nâng cao dân trí, bình đẳng & dịch chuyển cơ cấu xã hội).",
      "Di sản văn hóa + Nâng cao trình độ văn hóa dân cư + Bình đẳng, dịch chuyển xã hội = Văn hóa – xã hội.",
      "★ Trọng tâm Cô Dặn • Bẫy 3 Chức năng XH (tr. 36–37)"
    ],
    [
      "tk-029", 2, "2.2", "medium", 1,
      "Theo lí luận Giáo dục học về sự hình thành và phát triển nhân cách (tr. 38–41), khi đặt <strong>Giáo dục</strong> giữ vai trò <strong>chủ đạo</strong>, thì trong ba yếu tố còn lại gồm <strong>(1) Bẩm sinh – di truyền, (2) Môi trường, (3) Hoạt động cá nhân</strong>, yếu tố nào giữ vai trò <strong>quyết định trực tiếp</strong>?",
      [
        "Hoạt động cá nhân (hoạt động tích cực, tự giác, tự rèn luyện của chính cá nhân).",
        "Bẩm sinh – di truyền (hệ thống tư chất sinh học thừa hưởng từ cha mẹ).",
        "Môi trường tự nhiên và hoàn cảnh kinh tế sẵn có của gia đình.",
        "Cả ba yếu tố đều giữ vai trò quyết định ngang bằng nhau và tự động tạo nên nhân cách mà không cần nỗ lực chủ quan."
      ],
      0,
      [
        "Chính xác (Câu hỏi cô đặt trực tiếp trên lớp [00:15:39]): Bẩm sinh – di truyền chỉ là TIỀN ĐỀ vật chất; Môi trường là ĐIỀU KIỆN; Giáo dục giữ vai trò CHỦ ĐẠO; còn HOẠT ĐỘNG TÍCH CỰC CỦA CÁ NHÂN là yếu tố QUYẾT ĐỊNH TRỰC TIẾP sự hình thành và phát triển nhân cách!",
        "Sai: Tuyệt đối hóa di truyền là rơi vào 'Thuyết tiền định sinh học' (cha mẹ sinh con trời sinh tính).",
        "Sai: Tuyệt đối hóa môi trường là rơi vào 'Thuyết hoàn cảnh máy móc' (gần mực thì đen, gần đèn thì rạng một chiều thụ động).",
        "Sai: Mỗi yếu tố giữ một vai trò đặc thù khác nhau chứ không cào bằng và càng không thể thiếu hoạt động tự giác của chủ thể."
      ],
      "Đối chiếu chuẩn giáo trình (tr. 38–41): (1) <strong>Bẩm sinh – di truyền</strong> = <em>tiền đề vật chất</em>; (2) <strong>Môi trường</strong> = <em>điều kiện</em>; (3) <strong>Giáo dục</strong> = <em>vai trò chủ đạo</em>; (4) <strong>Hoạt động và giao tiếp tích cực của cá nhân</strong> = <em>vai trò quyết định trực tiếp</em> (vì mọi tác động của môi trường và giáo dục chỉ chuyển hóa thành nhân cách thông qua chính hoạt động chủ động, tự giáo dục của cá nhân đó).",
      "Công thức 4 yếu tố bất biến: Di truyền = TIỀN ĐỀ • Môi trường = ĐIỀU KIỆN • Giáo dục = CHỦ ĐẠO • Hoạt động cá nhân = QUYẾT ĐỊNH TRỰC TIẾP.",
      "★ Trọng tâm Cô Dặn • Câu hỏi thảo luận lớp (tr. 38–41)"
    ],
    [
      "tk-030", 2, "2.2", "hard", 2,
      "Trong buổi ôn tập tổng kết, giảng viên nêu hiện tượng dân gian <strong>“Cha làm thầy, con đốt sách”</strong> để phản biện mối quan hệ giữa các yếu tố phát triển nhân cách. Kết luận sư phạm nào sau đây giải thích <strong>ĐÚNG và SÂU SẮC NHẤT</strong> hiện tượng này (tr. 38–41)?",
      [
        "Dù cá nhân có tiền đề di truyền thuận lợi và sống trong môi trường gia đình trí thức tốt, nhưng nếu thiếu hoạt động rèn luyện tự giác tích cực của bản thân (cùng sự định hướng giáo dục – tự giáo dục đúng đắn) thì nhân cách tốt đẹp vẫn không thể tự động hình thành.",
        "Yếu tố di truyền và môi trường gia đình hoàn toàn vô nghĩa, không có bất kỳ ảnh hưởng nào đến sự phát triển tâm lí của trẻ em.",
        "Con cái của trí thức luôn bị thoái hóa tư chất bẩm sinh theo quy luật sinh học tất yếu nên không thể học tập tốt như cha mẹ.",
        "Chỉ có môi trường bạn bè ngoài xã hội mới quyết định hoàn toàn 100% nhân cách con người, còn giáo dục gia đình và nhà trường đều bất lực."
      ],
      0,
      [
        "Chính xác: Ví dụ phản biện của cô Kiều bác bỏ cả thuyết di truyền tiền định lẫn thuyết môi trường quyết định máy móc: 'Cha làm thầy' cho thấy tiền đề và môi trường gia đình rất thuận lợi, nhưng người con vẫn 'đốt sách' nếu thiếu phương pháp giáo dục đúng và đặc biệt là thiếu HOẠT ĐỘNG CÁ NHÂN tự giác rèn luyện!",
        "Sai: Phủ nhận sạch trơn vai trò tiền đề của di truyền và điều kiện của môi trường là cực đoan phi khoa học.",
        "Sai: Không tồn tại quy luật sinh học 'con trí thức tất yếu thoái hóa tư chất'.",
        "Sai: Tuyệt đối hóa môi trường tự phát và phủ nhận vai trò chủ đạo của giáo dục."
      ],
      "Câu <em>“Cha làm thầy, con đốt sách”</em> chứng minh: tư chất di truyền và môi trường gia đình trí thức mới chỉ tạo ra <strong>tiền đề và điều kiện thuận lợi</strong>, chứ không đúc sẵn nhân cách. Nếu gia đình chủ quan buông lỏng phương pháp giáo dục và bản thân người con <strong>không tích cực hoạt động, học tập, tự rèn luyện</strong> (yếu tố quyết định trực tiếp) thì kết quả phát triển vẫn đi ngược kì vọng.",
      "“Cha làm thầy, con đốt sách” → Bác bỏ thuyết di truyền & môi trường máy móc; khẳng định vai trò chủ đạo của GD gắn với quyết định trực tiếp của Hoạt động cá nhân!",
      "★ Trọng tâm Cô Dặn • Ví dụ phản biện trên lớp (tr. 38–41)"
    ],
    [
      "tk-031", 2, "2.2", "medium", 2,
      "Vì sao trong sự hình thành và phát triển nhân cách, <strong>giáo dục giữ vai trò chủ đạo</strong> (tr. 39–40)?",
      [
        "Vì giáo dục vạch ra chiều hướng, mục đích phát triển nhân cách; tổ chức dẫn dắt hoạt động của người học đi trước đón đầu sự phát triển; đồng thời biết phát huy/bù đắp yếu tố bẩm sinh, cải tạo yếu tố môi trường và bồi dưỡng năng lực tự giáo dục.",
        "Vì giáo dục có quyền năng vạn năng, có thể biến mọi trẻ em có tư chất và hoàn cảnh khác nhau thành những thiên tài giống hệt nhau theo ý muốn chủ quan.",
        "Vì giáo dục có thể xóa bỏ và thay đổi hoàn toàn cấu trúc mã gen sinh học bẩm sinh của con người.",
        "Vì một mình giáo dục nhà trường hoạt động độc lập cũng đủ tạo nên nhân cách mà không cần hoạt động cá nhân của người học."
      ],
      0,
      [
        "Chính xác: Giáo trình tr. 39–40 chỉ rõ 4 biểu hiện cốt lõi của vai trò chủ đạo của giáo dục: định hướng mục đích, đi trước đón đầu vùng phát triển gần, điều tiết/cải tạo ảnh hưởng của di truyền & môi trường, và xây dựng năng lực tự giáo dục.",
        "Sai: Tuyệt đối hóa giáo dục thành 'vạn năng' bất chấp quy luật tâm – sinh lí và hoạt động cá nhân là sai lầm duy ý chí.",
        "Sai: Giáo dục giúp phát huy tư chất tốt hoặc khắc phục/bù đắp khiếm khuyết chức năng (như dạy chữ nổi Braille cho trẻ khiếm thị), chứ không biến đổi mã gen sinh học.",
        "Sai: Giáo dục chỉ phát huy vai trò chủ đạo khi kích hoạt được tính tích cực hoạt động của chính cá nhân người học."
      ],
      "<strong>Vai trò chủ đạo của giáo dục</strong> (tr. 39–40) thể hiện ở chỗ giáo dục là hoạt động có mục đích, có kế hoạch, có phương pháp khoa học do nhà sư phạm tổ chức: vừa định hướng và dẫn dắt sự phát triển, vừa chọn lọc – cải biến tác động của môi trường, bù đắp hạn chế bẩm sinh và khơi dậy năng lực <strong>tự giáo dục</strong> ở người học.",
      "Giáo dục = CHỦ ĐẠO (định hướng + đón đầu + điều tiết di truyền/môi trường + khơi dậy tự giáo dục), không phải 'vạn năng'!",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 39–40)"
    ],
    [
      "tk-032", 2, "2.3", "easy", 1,
      "Theo Mục 2.3 giáo trình (tr. 45), trong hoạt động giáo dục, vị trí và vai trò của <strong>nhà giáo dục</strong> và <strong>người được giáo dục</strong> được xác định chính xác như thế nào?",
      [
        "Nhà giáo dục là chủ thể giữ vai trò định hướng, tổ chức chủ đạo; còn người được giáo dục vừa là đối tượng của giáo dục, vừa là chủ thể của quá trình tự giáo dục.",
        "Nhà giáo dục là chủ thể duy nhất của toàn bộ quá trình; còn người được giáo dục chỉ đơn thuần là đối tượng thụ động tiếp nhận mệnh lệnh.",
        "Người được giáo dục là chủ thể giữ vai trò chủ đạo quản lí nhà trường; còn nhà giáo dục là đối tượng chịu sự giáo dục một chiều.",
        "Trong quá trình giáo dục hoàn toàn không có đối tượng giáo dục mà chỉ có hai chủ thể tự phát hoạt động tách rời nhau."
      ],
      0,
      [
        "Chính xác (Cô nhấn mạnh nguyên ý trang 45 [00:16:27]): Chủ thể giáo dục là nhà giáo dục; người được giáo dục có tính hai mặt biện chứng — VỪA LÀ ĐỐI TƯỢNG, VỪA LÀ CHỦ THỂ!",
        "Sai: Xem người học chỉ là đối tượng thụ động là phủ nhận bản chất tương tác hai mặt của quá trình giáo dục hiện đại.",
        "Sai: Đảo ngược vai trò chủ đạo sư phạm của nhà giáo dục.",
        "Sai: Người được giáo dục vẫn là đối tượng tiếp nhận hệ thống tác động sư phạm có định hướng từ nhà giáo dục."
      ],
      "Theo giáo trình <strong>trang 45</strong>: Trong quá trình giáo dục, <strong>chủ thể tác động sư phạm</strong> giữ vai trò tổ chức, hướng dẫn chủ đạo là <strong>nhà giáo dục</strong> (cá nhân nhà giáo, tập thể sư phạm, gia đình...); còn <strong>người được giáo dục</strong> mang vị thế kép đặc biệt: <strong>vừa là đối tượng của giáo dục, vừa là chủ thể tự giác của quá trình tự giáo dục</strong>.",
      "★ Đáp án cứng tr. 45 cô dặn: Người được giáo dục = VỪA LÀ ĐỐI TƯỢNG, VỪA LÀ CHỦ THỂ!",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 45)"
    ],
    [
      "tk-033", 2, "2.4", "easy", 2,
      "Về mặt bản chất lí luận (tr. 48–49), khái niệm <strong>mục đích giáo dục</strong> được định nghĩa là gì?",
      [
        "Là mô hình nhân cách con người (hệ thống các phẩm chất và năng lực) mà giáo dục cần hình thành, đào tạo nhằm đáp ứng yêu cầu của xã hội trong một giai đoạn lịch sử nhất định.",
        "Là danh mục các thiết bị dạy học và kinh phí ngân sách nhà trường dự kiến mua sắm trong một năm tài chính.",
        "Là bảng phân công thời khóa biểu giảng dạy hàng tuần của các tổ chuyên môn trong nhà trường phổ thông.",
        "Là những mong muốn ngẫu nhiên, tùy hứng của riêng từng cá nhân giáo viên trong một tiết học lẻ."
      ],
      0,
      [
        "Chính xác (Từ khóa cô nhấn mạnh [00:18:18]): Mục đích của giáo dục chính là MÔ HÌNH NHÂN CÁCH dự kiến trước (phẩm chất, đạo đức, năng lực) phản ánh đơn đặt hàng của xã hội đối với giáo dục.",
        "Sai: Thiết bị và kinh phí là điều kiện vật chất – tài chính.",
        "Sai: Thời khóa biểu là kế hoạch điều hành tiến độ dạy học.",
        "Sai: Mục đích giáo dục mang tính khách quan lịch sử – xã hội ở tầm vĩ mô, không phải ý muốn tùy hứng cá nhân."
      ],
      "<strong>Mục đích giáo dục</strong> (tr. 48–49) là <strong>mô hình nhân cách</strong> (kiểu người với những phẩm chất đạo đức và năng lực nhất định) được dự kiến trước trong ý thức của nhà giáo dục và toàn xã hội, đóng vai trò kim chỉ nam định hướng cho toàn bộ nội dung, phương pháp, hình thức tổ chức giáo dục.",
      "★ Từ khóa cô dặn: Mục đích giáo dục = MÔ HÌNH NHÂN CÁCH dự kiến trước.",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 48–49)"
    ],
    [
      "tk-034", 2, "2.4", "hard", 1,
      "Theo giáo trình Giáo dục học (tr. 51–53), xét trên <strong>bình diện xã hội</strong>, mục đích giáo dục Việt Nam trong giai đoạn hiện nay tập trung thực hiện ba mục tiêu chiến lược nào?",
      [
        "Nâng cao dân trí, đào tạo nhân lực, bồi dưỡng nhân tài.",
        "Hình thành phẩm chất chủ yếu và phát triển năng lực cốt lõi của từng cá nhân người học.",
        "Phát triển đức, trí, thể, mĩ và kĩ năng tự phục vụ cá nhân trong sinh hoạt gia đình.",
        "Xóa bỏ hoàn toàn các trường tư thục và chỉ duy trì loại hình trường công lập."
      ],
      0,
      [
        "Chính xác (Bẫy đọc đề cô dặn kỹ [00:18:18]): Mục đích GD Việt Nam được phân tích ở 2 bình diện — khi đề hỏi BÌNH DIỆN XÃ HỘI thì đáp án bắt buộc là bộ 3: (1) Nâng cao dân trí, (2) Đào tạo nhân lực, (3) Bồi dưỡng nhân tài!",
        "Bẫy kinh điển! 'Phẩm chất và năng lực' (hay Đức – Trí – Thể – Mĩ) là mục đích giáo dục xét trên BÌNH DIỆN CÁ NHÂN (NHÂN CÁCH), không phải bình diện xã hội!",
        "Đây cũng thuộc bình diện phát triển nhân cách cá nhân người học.",
        "Sai hoàn toàn với chủ trương đa dạng hóa các loại hình trường lớp và xã hội hóa giáo dục của Nhà nước ta."
      ],
      "<strong>Cảnh báo bẫy đọc đề của cô Kiều:</strong> Phải gạch chân ngay đề đang hỏi bình diện nào!<br/>• <strong>Bình diện XÃ HỘI:</strong> (1) <em>Nâng cao dân trí</em> (nền tảng chiều rộng) – (2) <em>Đào tạo nhân lực</em> (lực lượng lao động có chuyên môn) – (3) <em>Bồi dưỡng nhân tài</em> (mũi nhọn chiều sâu).<br/>• <strong>Bình diện NHÂN CÁCH (CÁ NHÂN):</strong> Phát triển toàn diện <em>Phẩm chất và Năng lực</em> (Đức – Trí – Thể – Mĩ).",
      "★ Đọc kỹ đề hỏi bình diện nào! Bình diện XÃ HỘI = Dân trí – Nhân lực – Nhân tài • Bình diện NHÂN CÁCH (Cá nhân) = Phẩm chất & Năng lực.",
      "★ Trọng tâm Cô Dặn • Bẫy 2 Bình diện Mục đích GD (tr. 51–53)"
    ],
    [
      "tk-035", 2, "2.4", "hard", 2,
      "Khi phân tích mục đích giáo dục Việt Nam trên hai bình diện (tr. 51–53), cặp ghép nối nào dưới đây là <strong>HOÀN TOÀN CHÍNH XÁC</strong>?",
      [
        "Bình diện cá nhân (nhân cách) hướng tới hình thành, phát triển toàn diện phẩm chất và năng lực người học; Bình diện xã hội hướng tới nâng cao dân trí, đào tạo nhân lực và bồi dưỡng nhân tài.",
        "Bình diện cá nhân hướng tới nâng cao dân trí, đào tạo nhân lực, bồi dưỡng nhân tài; Bình diện xã hội hướng tới rèn luyện thể chất và năng khiếu cá nhân.",
        "Ở bình diện xã hội, bồi dưỡng nhân tài là mục tiêu đại trà theo chiều rộng cho 100% dân cư, còn nâng cao dân trí chỉ dành riêng cho nhóm học sinh năng khiếu đặc biệt.",
        "Hai bình diện cá nhân và xã hội hoàn toàn đối lập, loại trừ lẫn nhau trong quá trình thực hiện mục đích giáo dục."
      ],
      0,
      [
        "Chính xác: Ghép đúng cả hai bình diện cô Kiều nhấn mạnh: Cá nhân/Nhân cách = Phẩm chất & Năng lực; Xã hội = Dân trí – Nhân lực – Nhân tài.",
        "Sai vì tráo ngược nội dung của bình diện xã hội sang bình diện cá nhân và ngược lại.",
        "Sai vì đảo ngược bản chất từng mục tiêu: 'Nâng cao dân trí' mới là nền tảng mặt bằng học vấn chung theo chiều rộng cho toàn dân, còn 'Bồi dưỡng nhân tài' là đỉnh cao mũi nhọn chiều sâu!",
        "Sai: Hai bình diện thống nhất biện chứng — khi mỗi cá nhân phát triển tốt phẩm chất, năng lực thì toàn xã hội mới nâng cao được dân trí, nhân lực và nhân tài."
      ],
      "Trong 3 mục tiêu ở <strong>bình diện xã hội</strong>: <em>Nâng cao dân trí</em> tạo mặt bằng học vấn, văn hóa nền tảng cho toàn dân; <em>Đào tạo nhân lực</em> cung cấp đội ngũ lao động có kĩ năng nghề nghiệp phục vụ CNH – HĐH; <em>Bồi dưỡng nhân tài</em> phát hiện, ươm mầm những cá nhân xuất sắc tạo đột phá phát triển đất nước. Ba mục tiêu này gắn chặt với việc hoàn thiện <strong>phẩm chất và năng lực</strong> ở <strong>bình diện cá nhân</strong>.",
      "Cá nhân = Phẩm chất + Năng lực • Xã hội = Dân trí (nền rộng) + Nhân lực (trụ cột nghề) + Nhân tài (mũi nhọn sâu).",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 51–53)"
    ],
    [
      "tk-036", 2, "2.4", "medium", 1,
      "Theo Điều 29 Luật Giáo dục năm 2019 (giáo trình tr. 55), đoạn trích sau đây quy định mục tiêu của cấp học nào?<br/><em>“...nhằm trang bị kiến thức công dân; bảo đảm cho học sinh củng cố, phát triển kết quả của giáo dục trung học cơ sở, hoàn thiện học vấn phổ thông và có hiểu biết thông thường về kĩ thuật, hướng nghiệp; có điều kiện phát huy năng lực cá nhân để lựa chọn hướng phát triển, tiếp tục học chương trình giáo dục đại học, giáo dục nghề nghiệp hoặc tham gia lao động...”</em>",
      [
        "Giáo dục trung học phổ thông (THPT).",
        "Giáo dục trung học cơ sở (THCS).",
        "Giáo dục tiểu học.",
        "Giáo dục mầm non."
      ],
      0,
      [
        "Chính xác (Đoạn trích trang 55 cô đọc mẫu trực tiếp [00:19:39]): Các cụm từ khóa 'trang bị kiến thức công dân', 'củng cố, phát triển kết quả của GD THCS', 'hoàn thiện học vấn phổ thông' là dấu hiệu định danh tuyệt đối của cấp THPT!",
        "Sai: Mục tiêu THCS là 'củng cố và phát triển kết quả của giáo dục tiểu học; bảo đảm cho học sinh có học vấn phổ thông nền tảng, hiểu biết cần thiết tối thiểu về kĩ thuật và hướng nghiệp...'.",
        "Sai: Mục tiêu Tiểu học là 'hình thành cơ sở ban đầu cho sự phát triển về đạo đức, trí tuệ, thể chất, thẩm mĩ, năng lực của học sinh; chuẩn bị cho học sinh tiếp tục học THCS'.",
        "Sai: Giáo dục mầm non giúp trẻ phát triển thể chất, tình cảm, trí tuệ, thẩm mĩ, hình thành những yếu tố đầu tiên của nhân cách, chuẩn bị cho trẻ vào lớp một."
      ],
      "<strong>Mẹo nhận diện nhanh mục tiêu 3 cấp GDPT (Điều 29 Luật GD 2019, tr. 55):</strong><br/>• <strong>Tiểu học:</strong> <em>“hình thành cơ sở ban đầu... chuẩn bị tiếp tục học THCS”</em>.<br/>• <strong>THCS:</strong> <em>“củng cố, phát triển kết quả của GD tiểu học; có học vấn phổ thông nền tảng, hiểu biết cần thiết tối thiểu về kĩ thuật và hướng nghiệp...”</em>.<br/>• <strong>THPT:</strong> <em>“trang bị kiến thức công dân; củng cố, phát triển kết quả của GD THCS, hoàn thiện học vấn phổ thông...”</em>.",
      "★ Từ khóa trang 55 cô dặn học thuộc: 'Cơ sở ban đầu' = Tiểu học • 'Học vấn phổ thông nền tảng' = THCS • 'Trang bị kiến thức công dân + hoàn thiện học vấn phổ thông' = THPT!",
      "★ Trọng tâm Cô Dặn • Ch.2 (Điều 29 Luật GD 2019, tr. 55)"
    ],
    [
      "tk-037", 2, "2.4", "medium", 2,
      "Cho ba mệnh đề tóm lược cốt lõi mục tiêu của các cấp học phổ thông theo Điều 29 Luật Giáo dục năm 2019 (tr. 55):<br/>(I) Bảo đảm cho học sinh có học vấn phổ thông nền tảng, hiểu biết cần thiết tối thiểu về kĩ thuật và hướng nghiệp để tiếp tục học THPT hoặc chương trình giáo dục nghề nghiệp.<br/>(II) Trang bị kiến thức công dân, hoàn thiện học vấn phổ thông và phát huy năng lực cá nhân để lựa chọn hướng phát triển lên đại học, giáo dục nghề nghiệp hoặc tham gia lao động.<br/>(III) Hình thành cơ sở ban đầu cho sự phát triển về đạo đức, trí tuệ, thể chất, thẩm mĩ, năng lực của học sinh.<br/>Thứ tự sắp xếp <strong>ĐÚNG theo bậc thang phát triển từ cấp Tiểu học → THCS → THPT</strong> là:",
      [
        "(III) → (I) → (II).",
        "(I) → (III) → (II).",
        "(III) → (II) → (I).",
        "(II) → (I) → (III)."
      ],
      0,
      [
        "Chính xác: (III) Cơ sở ban đầu = Tiểu học → (I) Học vấn phổ thông nền tảng = THCS → (II) Kiến thức công dân & hoàn thiện học vấn phổ thông = THPT.",
        "Sai vì đặt mục tiêu THCS (I) lên trước mục tiêu Tiểu học (III).",
        "Sai vì đặt mục tiêu THPT (II) trước mục tiêu THCS (I).",
        "Sai vì sắp xếp ngược từ THPT xuống Tiểu học."
      ],
      "Dạng câu <strong>sắp xếp thứ tự mục tiêu giáo dục phổ thông</strong> cô Kiều lưu ý: luôn đi theo nấc thang kế thừa hợp quy luật từ <strong>Cơ sở ban đầu (Tiểu học - III) → Học vấn phổ thông nền tảng (THCS - I) → Trang bị kiến thức công dân, hoàn thiện học vấn phổ thông (THPT - II)</strong>.",
      "Thứ tự 3 nấc mục tiêu GDPT: Cơ sở ban đầu (TH) → Học vấn nền tảng (THCS) → Kiến thức công dân & hoàn thiện học vấn PT (THPT).",
      "★ Trọng tâm Cô Dặn • Dạng sắp xếp Mục tiêu GDPT (tr. 55)"
    ],
    [
      "tk-038", 2, "2.4", "easy", 1,
      "Theo khoản 2 Điều 3 Luật Giáo dục năm 2019 (giáo trình tr. 56), <strong>nguyên lí giáo dục</strong> của nền giáo dục Việt Nam bao gồm đầy đủ những luận điểm nào?",
      [
        "Học đi đôi với hành; lí luận gắn liền với thực tiễn; giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội.",
        "Dân chủ, khoa học, hiện đại; lấy người học làm trung tâm; xã hội hóa toàn bộ chi phí giáo dục.",
        "Nâng cao dân trí; đào tạo nhân lực; bồi dưỡng nhân tài phục vụ công nghiệp hóa, hiện đại hóa.",
        "Yêu nước, nhân ái, chăm chỉ, trung thực, trách nhiệm kết hợp với mười năng lực cốt lõi."
      ],
      0,
      [
        "Chính xác (Trọng tâm số 1 cô dặn mỗi năm ra 1–3 câu [00:20:30]): Nguyên lí giáo dục Việt Nam gồm đúng 3 luận điểm thống nhất: (1) Học đi đôi với hành; (2) Lí luận gắn liền với thực tiễn; (3) Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội.",
        "Nhầm với Tính chất của nền giáo dục Việt Nam (nhân dân, dân tộc, khoa học, hiện đại) và phương pháp phát huy tính tích cực.",
        "Nhầm với 3 mục tiêu chiến lược của Mục đích giáo dục Việt Nam trên bình diện xã hội.",
        "Nhầm với 5 phẩm chất chủ yếu và 10 năng lực cốt lõi của Chương trình GDPT 2018."
      ],
      "Theo Điều 3 Luật Giáo dục 2019 (tr. 56–57), hoạt động giáo dục được thực hiện theo nguyên lí gồm <strong>03 luận điểm</strong> bất di bất dịch: <strong>Học đi đôi với hành; lí luận gắn liền với thực tiễn; giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội</strong>.",
      "★ Trọng tâm ra 1–3 câu mỗi năm: 3 luận điểm Nguyên lí GD = Học đi đôi với hành + Lí luận gắn thực tiễn + Nhà trường kết hợp Gia đình & Xã hội.",
      "★ Trọng tâm Cô Dặn • 3 Nguyên lý GD (tr. 56–57)"
    ],
    [
      "tk-039", 2, "2.4", "medium", 1,
      "Trong giờ Tiếng Anh lớp 8, ngay sau khi giới thiệu cấu trúc câu chỉ đường, cô Lan tổ chức cho học sinh bắt cặp đóng vai du khách và người dân địa phương thực hành hỏi – chỉ đường trên bản đồ khu phố quanh trường. Cách tổ chức dạy học của cô Lan thể hiện trực tiếp và nổi bật nhất luận điểm nào trong <strong>nguyên lí giáo dục</strong>?",
      [
        "Học đi đôi với hành.",
        "Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội.",
        "Giáo dục trong tập thể và bằng tập thể theo nguyên tắc tác động song song.",
        "Tôn trọng nhân cách học sinh kết hợp với yêu cầu hợp lí."
      ],
      0,
      [
        "Chính xác: Lĩnh hội tri thức (học cấu trúc câu) gắn liền ngay với thao tác rèn luyện kĩ năng vận dụng (thực hành hội thoại chỉ đường) để biến tri thức thành kĩ năng, kĩ xảo chính là 'Học đi đôi với hành'.",
        "Tình huống diễn ra giữa cô và trò ngay trong tiết học trên lớp, chưa có sự tham gia phối hợp của phụ huynh hay lực lượng xã hội.",
        "Đây là tên một nguyên tắc hoạt động giáo dục (Chương 3), không phải luận điểm của Nguyên lí giáo dục.",
        "Đây cũng là một nguyên tắc hoạt động giáo dục (Chương 3), không phải Nguyên lí giáo dục."
      ],
      "Trong 3 luận điểm của Nguyên lí giáo dục: <strong>Học đi đôi với hành</strong> nhấn mạnh mối quan hệ thống nhất giữa nhận thức tri thức (<em>học</em>) và rèn luyện thao tác, kĩ năng, kĩ xảo (<em>hành</em>): học để hành có cơ sở khoa học, hành để củng cố và kiểm chứng điều đã học.",
      "Bẫy thường gặp: Đừng nhầm tên '3 Nguyên lí giáo dục' (Ch.2) với '6 Nguyên tắc hoạt động giáo dục' (Ch.3)! Nắm kiến thức → luyện tập thực hành kĩ năng ngay = Học đi đôi với hành.",
      "★ Trọng tâm Cô Dặn • Tình huống Nguyên lý GD (tr. 56–57)"
    ],
    [
      "tk-040", 2, "2.4", "medium", 2,
      "Khi dạy chuyên đề vi sinh vật ở môn Sinh học lớp 10 tại một huyện nông nghiệp, thầy Hùng dẫn dắt học sinh dùng kiến thức về quá trình phân giải của vi sinh vật để giải thích hiện tượng ô nhiễm rơm rạ sau thu hoạch tại xã nhà và hướng dẫn các em ủ chế phẩm phân hữu cơ sinh học giúp gia đình. Hoạt động này quán triệt rõ nét nhất yêu cầu nào của <strong>nguyên lí giáo dục</strong>?",
      [
        "Lí luận gắn liền với thực tiễn (kết hợp chặt chẽ với học đi đôi với hành).",
        "Chỉ truyền thụ lí thuyết hàn lâm thuần túy tách rời đời sống kinh tế địa phương.",
        "Khoán trắng việc dạy học môn Sinh học cho gia đình nông dân tự hướng dẫn ở nhà.",
        "Đề cao kinh nghiệm sản xuất thủ công truyền thống và phủ nhận vai trò của tri thức khoa học hiện đại."
      ],
      0,
      [
        "Chính xác: Đưa vấn đề thực tế sống động của địa phương vào bài học và dùng lí luận khoa học để giải thích, cải tạo thực tiễn đời sống – sản xuất chính là biểu hiện mẫu mực của 'Lí luận gắn liền với thực tiễn' gắn cùng 'Học đi đôi với hành'.",
        "Sai: Thầy Hùng đã kết nối trực tiếp bài học với bài toán môi trường – nông nghiệp tại địa phương.",
        "Sai: Thầy Hùng giữ vai trò chủ đạo thiết kế và hướng dẫn khoa học chứ không khoán trắng.",
        "Sai: Thầy dùng kiến thức khoa học vi sinh hiện đại để cải tiến thực tiễn sản xuất chứ không phủ nhận khoa học."
      ],
      "<strong>Lí luận gắn liền với thực tiễn</strong> (tr. 56–57) đòi hỏi việc giảng dạy tri thức khoa học ở nhà trường phải bắt nhịp với hơi thở của đời sống kinh tế – văn hóa – xã hội đất nước và địa phương, giúp học sinh thấy rõ ý nghĩa sống động của lí luận và biết vận dụng tri thức vào giải quyết vấn đề thực tế.",
      "Dùng kiến thức khoa học giải thích & giải quyết bài toán đời sống/sản xuất thực tế = Lí luận gắn liền với thực tiễn.",
      "★ Trọng tâm Cô Dặn • Tình huống Nguyên lý GD (tr. 56–57)"
    ],
    [
      "tk-041", 2, "2.4", "medium", 2,
      "Trước tình trạng học sinh bị lôi kéo sử dụng thuốc lá điện tử ngoài cổng trường, Ban Giám hiệu và GVCN đã chủ trì họp thống nhất với Ban đại diện cha mẹ học sinh và Công an, Đoàn Thanh niên phường cùng kí quy chế giám sát, tuyên truyền và hỗ trợ học sinh từ trường về đến khu dân cư. Biện pháp này vận dụng trực tiếp luận điểm nào của <strong>nguyên lí giáo dục</strong> và theo cơ chế vai trò nào?",
      [
        "Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội — trong đó giáo dục nhà trường giữ vai trò chủ đạo định hướng sự phối hợp.",
        "Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội — trong đó gia đình giữ vai trò chủ đạo chuyên môn sư phạm.",
        "Học đi đôi với hành trong phòng thí nghiệm bộ môn của nhà trường.",
        "Xã hội hóa để chuyển giao hoàn toàn trách nhiệm quản lí học sinh của nhà trường sang cho chính quyền địa phương."
      ],
      0,
      [
        "Chính xác: Đây là sự thống nhất 3 môi trường giáo dục theo luận điểm thứ ba của Nguyên lí giáo dục, với quy tắc bất biến: Nhà trường giữ vai trò CHỦ ĐẠO phối hợp, Gia đình và Xã hội CHỦ ĐỘNG phối hợp.",
        "Sai ở vế sau: Gia đình giữ vai trò nền tảng tình cảm đầu đời và chủ động phối hợp, còn vai trò CHỦ ĐẠO định hướng sư phạm thuộc về NHÀ TRƯỜNG.",
        "Sai: Tình huống mô tả cơ chế phối hợp 3 lực lượng giáo dục trong và ngoài trường chứ không phải thực hành bài học môn học.",
        "Sai: Phối hợp 3 lực lượng là đồng hành thống nhất chứ không phải đùn đẩy, chuyển giao trách nhiệm."
      ],
      "Luận điểm <strong>Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội</strong> khẳng định quá trình hình thành nhân cách diễn ra ở mọi không gian sống; để không xuất hiện 'lực nhiễu' triệt tiêu nhau, ba lực lượng phải thống nhất mục tiêu, yêu cầu dưới <strong>vai trò chủ đạo của nhà trường</strong>.",
      "Phối hợp 3 lực lượng (Nguyên lí GD thứ 3): Nhà trường = CHỦ ĐẠO • Gia đình & Xã hội = CHỦ ĐỘNG phối hợp.",
      "★ Trọng tâm Cô Dặn • Tình huống Nguyên lý GD (tr. 57)"
    ],
    [
      "tk-042", 2, "2.4", "easy", 2,
      "Khi phân biệt hai khái niệm <strong>Mục đích giáo dục</strong> và <strong>Mục tiêu giáo dục</strong> trong Chương 2 (tr. 48–50), nhận định nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Mục đích giáo dục mang tầm vĩ mô, khái quát cho toàn hệ thống giáo dục quốc dân trong cả một giai đoạn lịch sử; còn mục tiêu giáo dục là sự cụ thể hóa mục đích giáo dục vào từng bậc học, cấp học, môn học, chủ đề hay bài học cụ thể.",
        "Mục tiêu giáo dục có phạm vi rộng lớn hơn, bao hàm toàn bộ mục đích giáo dục của quốc gia.",
        "Mục đích giáo dục có thể đo lường, kiểm tra hoàn tất ngay sau 45 phút của một tiết học đơn lẻ.",
        "Hai khái niệm mục đích giáo dục và mục tiêu giáo dục hoàn toàn tách rời, không có mối liên hệ kế thừa nào."
      ],
      0,
      [
        "Chính xác: Mục đích giáo dục là đích đến tổng quát tầm vĩ mô (cấp quốc gia/thời đại); mục tiêu giáo dục là các nấc thang cụ thể hóa, lượng hóa được ở từng cấp học, môn học, bài học.",
        "Sai vì đảo ngược phạm vi: Mục đích giáo dục bao hàm và chi phối hệ thống các mục tiêu giáo dục bộ phận.",
        "Sai: Sau 45 phút một tiết học chỉ đo lường được mục tiêu bài học (YCCĐ cụ thể), còn mục đích giáo dục là kết quả tổng hợp lâu dài của cả quá trình đào tạo.",
        "Sai: Hoàn thành hệ thống các mục tiêu giáo dục cụ thể chính là con đường từng bước hiện thực hóa mục đích giáo dục."
      ],
      "Mối quan hệ <strong>Mục đích giáo dục ↔ Mục tiêu giáo dục</strong> là mối quan hệ giữa cái chung vĩ mô (lí tưởng nhân cách toàn nền giáo dục) với những nấc thang cụ thể hóa theo từng cấp học, ngành học, môn học và bài học.",
      "Mục đích GD = Vĩ mô, tổng quát toàn nền GD • Mục tiêu GD = Cụ thể hóa cho từng cấp học, môn học, bài học.",
      "★ Trọng tâm Cô Dặn • Ch.2 (tr. 48–50)"
    ],

    // =========================================================================
    // CHƯƠNG 3: HỆ THỐNG GDQD, CƠ CẤU TRƯỜNG & HĐ GIÁO DỤC (20 CÂU: tk-043 .. tk-062)
    // =========================================================================
    [
      "tk-043", 3, "3.1", "easy", 1,
      "Theo Khung cơ cấu hệ thống giáo dục quốc dân và Luật Giáo dục năm 2019 (tr. 62–66), thời gian học tập chuẩn theo niên chế của các bậc <strong>Giáo dục mẫu giáo – Tiểu học – Trung học cơ sở – Trung học phổ thông</strong> lần lượt là:",
      [
        "Mẫu giáo 3 năm (từ 3–6 tuổi); Tiểu học 5 năm (lớp 1–5); THCS 4 năm (lớp 6–9); THPT 3 năm (lớp 10–12).",
        "Mẫu giáo 2 năm; Tiểu học 5 năm; THCS 3 năm; THPT 4 năm.",
        "Mẫu giáo 4 năm; Tiểu học 4 năm; THCS 4 năm; THPT 4 năm.",
        "Mẫu giáo 3 năm; Tiểu học 6 năm; THCS 3 năm; THPT 3 năm."
      ],
      0,
      [
        "Chính xác (Cô nhắc nhớ số năm học các bậc [00:21:47]): Mẫu giáo = 3 năm (3–6 tuổi; trước đó nhà trẻ từ 3 tháng đến 3 tuổi); Giáo dục phổ thông 12 năm gồm Tiểu học 5 năm + THCS 4 năm + THPT 3 năm.",
        "Sai số năm của Mẫu giáo, THCS (4 năm chứ không phải 3) và THPT (3 năm chứ không phải 4).",
        "Sai mô hình 4–4–4, không phải hệ thống giáo dục quốc dân Việt Nam hiện hành.",
        "Sai mô hình 6–3–3, Việt Nam hiện áp dụng khung phổ thông 5 – 4 – 3."
      ],
      "Ghi nhớ nhanh <strong>số năm học từ Mầm non đến Phổ thông</strong> (tr. 62–65): <em>Nhà trẻ</em> (3 tháng – 3 tuổi) → <strong>Mẫu giáo: 3 năm</strong> (3 – 6 tuổi) → <strong>Tiểu học: 5 năm</strong> (lớp 1–5, vào lớp 1 lúc 6 tuổi) → <strong>THCS: 4 năm</strong> (lớp 6–9, vào lớp 6 lúc 11 tuổi) → <strong>THPT: 3 năm</strong> (lớp 10–12, vào lớp 10 lúc 15 tuổi).",
      "Số năm Mầm non & Phổ thông: Mẫu giáo 3n • Tiểu học 5n • THCS 4n • THPT 3n (Khung phổ thông 5–4–3 = 12 năm).",
      "★ Trọng tâm Cô Dặn • Hệ thống GD quốc dân (tr. 62–65)"
    ],
    [
      "tk-044", 3, "3.1", "easy", 2,
      "Theo Khung cơ cấu hệ thống giáo dục quốc dân Việt Nam hiện hành (QĐ 1981/QĐ-TTg & Luật GD 2019, tr. 64–66), thời gian đào tạo chuẩn đối với trình độ <strong>Cao đẳng – Đại học – Thạc sĩ – Tiến sĩ</strong> được quy định lần lượt là bao nhiêu năm?",
      [
        "Cao đẳng từ 2 đến 3 năm; Đại học từ 3 đến 5 năm; Thạc sĩ từ 1 đến 2 năm; Tiến sĩ từ 3 đến 4 năm.",
        "Cao đẳng 4 năm; Đại học 6 năm; Thạc sĩ 3 năm; Tiến sĩ 5 năm cố định cho mọi ngành.",
        "Cao đẳng 1 năm; Đại học 2 đến 3 năm; Thạc sĩ 3 đến 4 năm; Tiến sĩ 1 đến 2 năm.",
        "Cao đẳng 3 đến 4 năm; Đại học 4 đến 5 năm; Thạc sĩ 2 đến 3 năm; Tiến sĩ 2 năm."
      ],
      0,
      [
        "Chính xác: Theo Khung cơ cấu hệ thống GDQD (tr. 64–66): Cao đẳng (thuộc GD nghề nghiệp) đào tạo 2–3 năm tùy ngành và đầu vào; Đại học 3–5 năm; Thạc sĩ 1–2 năm; Tiến sĩ 3–4 năm (đối với người có bằng thạc sĩ là 3 năm, có bằng đại học xuất sắc lên thẳng là 4 năm).",
        "Sai vì ấn định cứng thời gian quá dài không đúng Khung cơ cấu hệ thống GDQD 2016.",
        "Sai vì tráo ngược thời gian của Đại học/Cao đẳng và Thạc sĩ/Tiến sĩ.",
        "Sai khung số năm chuẩn của cả bốn trình độ."
      ],
      "Ghi nhớ <strong>số năm học sau phổ thông</strong> cô Kiều dặn đọc nhớ ý chính (tr. 64–66): <em>Trung cấp</em>: 1–2 năm (tốt nghiệp THPT) hoặc 2–3 năm (tốt nghiệp THCS); <strong>Cao đẳng: 2–3 năm</strong>; <strong>Đại học: 3–5 năm</strong>; <strong>Thạc sĩ: 1–2 năm</strong>; <strong>Tiến sĩ: 3–4 năm</strong>.",
      "Số năm sau PT: Cao đẳng (2–3n) • Đại học (3–5n) • Thạc sĩ (1–2n) • Tiến sĩ (3–4n).",
      "★ Trọng tâm Cô Dặn • Hệ thống GD quốc dân (tr. 64–66)"
    ],
    [
      "tk-045", 3, "3.1", "easy", 1,
      "Theo Luật Giáo dục năm 2019 và Chương trình GDPT 2018, 12 năm giáo dục phổ thông được phân chia thành <strong>hai giai đoạn giáo dục</strong> nào?",
      [
        "Từ lớp 1 đến lớp 9 (Tiểu học và THCS) là giai đoạn giáo dục cơ bản; từ lớp 10 đến lớp 12 (THPT) là giai đoạn giáo dục định hướng nghề nghiệp.",
        "Từ lớp 1 đến lớp 5 (Tiểu học) là giai đoạn giáo dục cơ bản; từ lớp 6 đến lớp 12 (THCS và THPT) là giai đoạn giáo dục định hướng nghề nghiệp.",
        "Từ lớp 1 đến lớp 9 là giai đoạn giáo dục hướng nghiệp chuyên sâu; từ lớp 10 đến lớp 12 là giai đoạn giáo dục đào tạo nghề trình độ cao đẳng.",
        "Từ lớp 1 đến lớp 6 là giai đoạn giáo dục nhập môn; từ lớp 7 đến lớp 12 là giai đoạn giáo dục phân ban hàn lâm."
      ],
      0,
      [
        "Chính xác (Đáp án cứng cô kiểm tra trực tiếp trên khung chat lớp [00:22:38]): Lớp 1 đến lớp 9 = Giáo dục CƠ BẢN • Lớp 10 đến lớp 12 = Giáo dục ĐỊNH HƯỚNG NGHỀ NGHIỆP!",
        "Sai mốc phân ranh giới: Cấp THCS (lớp 6–9) vẫn nằm trong giai đoạn giáo dục cơ bản chứ chưa sang giai đoạn định hướng nghề nghiệp.",
        "Sai: THPT là giáo dục phổ thông giai đoạn định hướng nghề nghiệp chứ không phải đào tạo nghề trình độ cao đẳng.",
        "Sai hoàn toàn tên gọi và ranh giới phân chia theo Luật Giáo dục 2019."
      ],
      "Theo Điều 28 Luật Giáo dục 2019 và CT GDPT 2018: Giáo dục phổ thông chia làm 02 giai đoạn rõ rệt: <strong>Giai đoạn giáo dục cơ bản</strong> gồm cấp Tiểu học và cấp THCS (<strong>lớp 1 – lớp 9</strong>); <strong>Giai đoạn giáo dục định hướng nghề nghiệp</strong> là cấp THPT (<strong>lớp 10 – lớp 12</strong>).",
      "★ Đáp án cứng cô dặn: Lớp 1 → 9 = GIÁO DỤC CƠ BẢN • Lớp 10 → 12 = GIÁO DỤC ĐỊNH HƯỚNG NGHỀ NGHIỆP.",
      "★ Trọng tâm Cô Dặn • Phân giai đoạn GDPT (tr. 63 & 84)"
    ],
    [
      "tk-046", 3, "3.2", "easy", 1,
      "Theo cập nhật thực tế về đổi mới, tinh gọn bộ máy quản lí nhà trường công lập mà giảng viên đặc biệt lưu ý khi ôn tập mục Cơ cấu tổ chức nhà trường (tr. 67–68), <strong>tổ chức nào sau đây đã bị loại bỏ khỏi bộ máy quản lí nhà trường công lập</strong> (từ mầm non, phổ thông đến cao đẳng, đại học)?",
      [
        "Hội đồng trường.",
        "Tổ chuyên môn.",
        "Tổ văn phòng.",
        "Hội đồng thi đua và khen thưởng."
      ],
      0,
      [
        "Chính xác (★ CẬP NHẬT THỰC TẾ SỐNG CÒN CÔ DẶN [00:23:14]): Cô nhấn mạnh 2 lần trong buổi tổng kết rằng phần Cơ cấu tổ chức nhà trường đọc sơ để hiểu, NHƯNG BẮT BUỘC NHỚ chi tiết: Tổ chức đã bị loại bỏ khỏi bộ máy quản lí các cơ sở GD công lập là HỘI ĐỒNG TRƯỜNG!",
        "Tổ chuyên môn vẫn là bộ phận cốt lõi trực tiếp triển khai sinh hoạt chuyên môn, dạy học và giáo dục trong mọi nhà trường.",
        "Tổ văn phòng vẫn duy trì thực hiện công tác hành chính, văn thư, kế toán, y tế, bảo vệ nhà trường.",
        "Hội đồng thi đua và khen thưởng vẫn được Hiệu trưởng thành lập vào đầu mỗi năm học."
      ],
      "<strong>★ Chi tiết “Đáp án cứng” cập nhật thực tế cô Kiều dặn kỹ:</strong> Trong giáo trình xuất bản năm 2023 (tr. 67–68) vẫn còn in mục <em>Hội đồng trường</em>; tuy nhiên theo chủ trương mới nhất về sắp xếp, tinh gọn bộ máy quản lí các cơ sở giáo dục công lập (từ mầm non, phổ thông đến cao đẳng, đại học), <strong>Hội đồng trường đã được bãi bỏ/loại bỏ</strong> để tăng cường vai trò lãnh đạo trực tiếp, toàn diện của cấp ủy Đảng gắn với trách nhiệm người đứng đầu cơ sở giáo dục.",
      "★ ĐÁP ÁN CỨNG BẮT BUỘC NHỚ: Tổ chức đã bị loại bỏ khỏi bộ máy quản lí trường công lập = HỘI ĐỒNG TRƯỜNG!",
      "★ Trọng tâm Cô Dặn • Cập nhật thực tế Mục 3.1.4 (tr. 67)",
      "Giáo trình 2023 (tr. 67–68) in trước đợt tinh gọn bộ máy nên vẫn mô tả Hội đồng trường; tại buổi tổng kết 16/12/2026, giảng viên dặn bắt buộc nhớ cập nhật thực tế: Hội đồng trường đã bị loại bỏ khỏi bộ máy quản lí trường công lập."
    ],
    [
      "tk-047", 3, "3.2", "medium", 2,
      "Khi đối chiếu mục Cơ cấu tổ chức bộ máy nhà trường trong giáo trình (tr. 67–70) với chủ trương cập nhật thực tế hiện nay đối với các cơ sở giáo dục công lập (mầm non, phổ thông, cao đẳng, đại học), nhận định nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Không tổ chức Hội đồng trường trong các cơ sở giáo dục công lập; nhà trường vận hành dưới sự lãnh đạo của tổ chức Đảng, sự quản lí điều hành của Hiệu trưởng/Giám đốc cùng các tổ chuyên môn, tổ văn phòng, các hội đồng tư vấn – thi đua – kỉ luật và đoàn thể.",
        "Tổ chuyên môn đã bị bãi bỏ hoàn toàn khỏi cơ cấu trường trung học phổ thông công lập, mọi giáo viên làm việc độc lập không sinh hoạt chuyên môn.",
        "Chức danh Hiệu trưởng và Phó Hiệu trưởng đã bị loại bỏ, giao toàn bộ quyền điều hành chuyên môn hằng ngày cho Ban đại diện cha mẹ học sinh.",
        "Tổ chức Đoàn TNCS Hồ Chí Minh và Đội TNTP Hồ Chí Minh không còn hoạt động trong nhà trường phổ thông."
      ],
      0,
      [
        "Chính xác: Đây là bức tranh chuẩn xác kết hợp kiến thức cơ cấu tổ chức nhà trường (tr. 67–70) với cập nhật thực tế cô Kiều nhấn mạnh: tổ chức bị loại bỏ ở khu vực công lập là Hội đồng trường, các bộ phận lãnh đạo Đảng – BGH – Tổ chuyên môn – Tổ văn phòng – Đoàn thể vẫn giữ nguyên vai trò.",
        "Sai: Tổ chuyên môn là đơn vị chuyên môn thiết yếu, sinh hoạt định kì ít nhất 2 tuần/lần, không hề bị bãi bỏ.",
        "Sai: Hiệu trưởng vẫn là người chịu trách nhiệm quản lí, điều hành các hoạt động và chất lượng giáo dục của nhà trường.",
        "Sai: Đoàn Thanh niên và Đội Thiếu niên vẫn là các tổ chức đoàn thể chính trị – xã hội quan trọng rèn luyện học sinh trong trường học."
      ],
      "Ghi nhớ gọn phần Cơ cấu tổ chức nhà trường (tr. 67–70) theo đúng lời cô dặn: nắm chức năng chung của Hiệu trưởng, Tổ chuyên môn, Tổ văn phòng, Đoàn thể, Lớp học và <strong>nhớ chắc chi tiết cập nhật: Hội đồng trường đã bị loại bỏ khỏi bộ máy quản lí các cơ sở giáo dục công lập</strong>.",
      "Cập nhật cơ cấu trường công lập: Bỏ HỘI ĐỒNG TRƯỜNG • Giữ vững Cấp ủy Đảng + Hiệu trưởng/PHT + Tổ chuyên môn + Tổ văn phòng + Đoàn thể.",
      "★ Trọng tâm Cô Dặn • Cập nhật thực tế Mục 3.1.4 (tr. 67)"
    ],
    [
      "tk-048", 3, "3.3", "medium", 1,
      "Điền cặp cụm từ <strong>nguyên văn chính xác</strong> theo giáo trình Giáo dục học (Mục 3.2.1, tr. 71) vào chỗ trống trong định nghĩa sau:<br/><em>“Hoạt động giáo dục là hoạt động tương tác, biện chứng, thống nhất giữa <strong>(1)....................</strong> và <strong>(2)....................</strong> nhằm hình thành và phát triển toàn diện phẩm chất, năng lực học sinh phù hợp với mục tiêu giáo dục và yêu cầu của xã hội.”</em>",
      [
        "(1) hoạt động chủ đạo của nhà giáo dục — (2) hoạt động tự giác, tích cực, chủ động của học sinh",
        "(1) mệnh lệnh hành chính một chiều của hiệu trưởng — (2) sự vâng lời thụ động tuyệt đối của học sinh",
        "(1) hoạt động giảng dạy tri thức tự nhiên — (2) hoạt động lao động sản xuất vật chất tại xí nghiệp",
        "(1) sự đầu tư tài chính của cha mẹ học sinh — (2) hệ thống cơ sở vật chất công nghệ của nhà trường"
      ],
      0,
      [
        "Chính xác (★ Dạng điền khuyết nguyên văn cô dặn [00:24:05] tr. 71): Hai vế đối xứng làm nên tính tương tác biện chứng của HĐGD là 'hoạt động chủ đạo của nhà giáo dục' và 'hoạt động tự giác, tích cực, chủ động của học sinh'.",
        "Sai hoàn toàn bản chất dân chủ, phát huy tính chủ thể người học của giáo dục hiện đại.",
        "Sai vì đánh đồng hoạt động giáo dục với sản xuất công nghiệp.",
        "Sai vì tài chính và CSVC chỉ là điều kiện đảm bảo chứ không phải hai chủ thể tương tác trong định nghĩa HĐGD."
      ],
      "<strong>Nguyên văn định nghĩa Hoạt động giáo dục cần thuộc lòng để làm dạng Điền khuyết (tr. 71):</strong><br/><em>“Hoạt động giáo dục là hoạt động tương tác, biện chứng, thống nhất giữa <strong>hoạt động chủ đạo của nhà giáo dục</strong> và <strong>hoạt động tự giác, tích cực, chủ động của học sinh</strong> nhằm hình thành và phát triển toàn diện phẩm chất, năng lực học sinh phù hợp với mục tiêu giáo dục và yêu cầu của xã hội.”</em>",
      "★ Điền khuyết tr. 71: (1) hoạt động CHỦ ĐẠO của nhà giáo dục ↔ (2) hoạt động TỰ GIÁC, TÍCH CỰC, CHỦ ĐỘNG của học sinh.",
      "★ Trọng tâm Cô Dặn • Điền khuyết Khái niệm HĐGD (tr. 71)"
    ],
    [
      "tk-049", 3, "3.3", "hard", 2,
      "Hoàn thành <strong>nguyên văn mệnh đề nêu bản chất của hoạt động giáo dục</strong> trong giáo trình (Mục 3.2.1, tr. 71):<br/><em>“Bản chất của hoạt động giáo dục là hoạt động trong đó, nhà giáo dục tổ chức khoa học các hoạt động học tập, rèn luyện, giao tiếp, các hoạt động xã hội – thực tiễn phong phú, đa dạng... nhằm định hướng, thúc đẩy học sinh chuyển hóa những <strong>(1)....................</strong> thành <strong>(2)....................</strong> của học sinh.”</em>",
      [
        "(1) kinh nghiệm, giá trị, chuẩn mực xã hội — (2) ý thức, thái độ, phẩm chất, năng lực thực tiễn",
        "(1) tư chất giải phẫu sinh lí bẩm sinh — (2) phản xạ không điều kiện mang tính bản năng",
        "(1) quy định xử phạt kỉ luật hành chính — (2) điểm số xếp hạng thi đua cuối học kì",
        "(1) kiến thức lí thuyết thuần túy trong sách — (2) khả năng ghi nhớ tái hiện máy móc"
      ],
      0,
      [
        "Chính xác: Bản chất sâu xa của HĐGD (tr. 71) là quá trình 'nội tâm hóa / chuyển hóa' từ cái khách quan bên ngoài (kinh nghiệm, giá trị, chuẩn mực xã hội) thành cái chủ quan bên trong của nhân cách người học (ý thức, thái độ, phẩm chất, năng lực thực tiễn).",
        "Sai: Phản xạ không điều kiện và tư chất bẩm sinh là yếu tố sinh học, không phải chuẩn mực xã hội cần chuyển hóa.",
        "Sai: Xử phạt và điểm số thi đua không phải bản chất chuyển hóa giá trị nhân cách của HĐGD.",
        "Sai: Ghi nhớ máy móc lí thuyết chỉ dừng ở bề nổi nhận thức, chưa hình thành thái độ, niềm tin và năng lực hành vi thực tiễn."
      ],
      "Nắm chắc cơ chế chuyển hóa trong <strong>bản chất hoạt động giáo dục (tr. 71)</strong> giúp giải trọn mọi câu điền khuyết Chương 3: nhà giáo dục tổ chức cuộc sống, hoạt động và giao tiếp để học sinh tự <strong>chuyển hóa những kinh nghiệm, giá trị, chuẩn mực xã hội</strong> (bên ngoài) thành <strong>ý thức, thái độ, phẩm chất, năng lực thực tiễn</strong> (bên trong bản thân HS).",
      "★ Điền khuyết bản chất HĐGD (tr. 71): Chuyển hóa [kinh nghiệm, giá trị, chuẩn mực xã hội] → thành [ý thức, thái độ, phẩm chất, năng lực thực tiễn].",
      "★ Trọng tâm Cô Dặn • Điền khuyết Bản chất HĐGD (tr. 71)"
    ],
    [
      "tk-050", 3, "3.3", "medium", 1,
      "Em T (lớp 9) bị nhóm bạn xấu ngoài khu phố rủ rê nên nhiễm thói quen trốn tiết chơi game. Sau 2 tuần được cô chủ nhiệm trò chuyện và tiến bộ, tuần này T lại tái phạm khi gặp chuyện buồn ở gia đình. Hiểu rõ quy luật sư phạm, cô chủ nhiệm không nản lòng hay miệt thị em mà bình tĩnh phối hợp cùng phụ huynh tiếp tục kiên trì đồng hành giúp T sửa đổi. Cách ứng xử của cô xuất phát trực tiếp từ <strong>đặc điểm nào của hoạt động giáo dục</strong> (tr. 74–75)?",
      [
        "Hoạt động giáo dục có tính phức hợp, lâu dài và liên tục (đòi hỏi nhà giáo dục phải hết sức kiên nhẫn, bền bỉ).",
        "Hoạt động giáo dục mang tính tức thời, có thể hoàn tất dứt điểm ngay sau một buổi kỉ luật.",
        "Hoạt động giáo dục tách rời hoàn toàn khỏi hoạt động dạy học và tự giáo dục của học sinh.",
        "Hoạt động giáo dục có thể áp dụng một công thức đồng loạt giống nhau cho mọi học sinh không phân biệt hoàn cảnh."
      ],
      0,
      [
        "Chính xác (Cô giảng nhấn mạnh [00:24:39]): Tính phức hợp (nhiều nguồn tác động đan xen từ bạn xấu, game, biến cố gia đình) và tính lâu dài, liên tục (thói quen tốt cần thời gian củng cố, sửa thói quen xấu dễ tái phát) đòi hỏi người GV phải KIÊN NHẪN!",
        "Sai: Không có phẩm chất nhân cách bền vững nào hình thành tức thời chỉ sau một lần nhắc nhở hay kỉ luật.",
        "Sai: Đặc điểm thứ 4 của HĐGD khẳng định HĐGD thống nhất chặt chẽ với hoạt động dạy học và tự giáo dục.",
        "Sai: Trái ngược hoàn toàn với đặc điểm thứ 3 là HĐGD mang tính cá biệt."
      ],
      "Trong 4 đặc điểm của hoạt động giáo dục (tr. 73–76), đặc điểm <strong>tính phức hợp, lâu dài và liên tục</strong> chỉ rõ: học sinh chịu nhiều tác động phức tạp (cả tích cực lẫn tiêu cực như 'lực nhiễu'), còn sự chuyển biến từ nhận thức đến thói quen hành vi bền vững cần thời gian dài và có thể thăng trầm — nên nhà giáo dục phải <strong>kiên trì, bền bỉ, không nóng vội</strong>.",
      "Nhiều tác động đan xen + Dễ tái phát + Đòi hỏi GV kiên nhẫn bền bỉ = Tính PHỨC HỢP, LÂU DÀI VÀ LIÊN TỤC.",
      "★ Trọng tâm Cô Dặn • 4 Đặc điểm HĐGD (tr. 74–75)"
    ],
    [
      "tk-051", 3, "3.3", "easy", 2,
      "Theo Mục 3.2.2 giáo trình (tr. 73–76), <strong>04 đặc điểm cơ bản của hoạt động giáo dục</strong> ở nhà trường phổ thông bao gồm những đặc điểm nào?",
      [
        "(1) Có tính mục đích; (2) Có tính phức hợp, lâu dài và liên tục; (3) Mang tính cá biệt; (4) Thống nhất biện chứng giữa hoạt động dạy học, hoạt động giáo dục trải nghiệm và tự giáo dục của học sinh.",
        "(1) Có tính ngẫu hứng; (2) Có tính ngắn hạn tức thời; (3) Có tính đồng loạt rập khuôn; (4) Tách biệt hoàn toàn với dạy học các môn văn hóa.",
        "(1) Có tính thương mại; (2) Có tính hành chính mệnh lệnh; (3) Có tính khép kín trong lớp học; (4) Không phụ thuộc vào ý thức người học.",
        "(1) Có tính di truyền sinh học; (2) Có tính bất biến qua mọi thời đại; (3) Chỉ diễn ra ở cấp tiểu học; (4) Do một mình giáo viên quyết định."
      ],
      0,
      [
        "Chính xác: Khớp trọn vẹn 4 đặc điểm cô Kiều hệ thống ở trang 5 tài liệu ôn tập (tr. 73–76 giáo trình): Mục đích • Phức hợp, lâu dài & liên tục • Cá biệt • Hoạt động GD tổng thể (thống nhất dạy học – HĐGD trải nghiệm – tự giáo dục).",
        "Sai cả 4 ý (đều là các tính chất trái ngược với đặc điểm khoa học của HĐGD).",
        "Sai: HĐGD không mang tính thương mại, mệnh lệnh một chiều hay khép kín.",
        "Sai: HĐGD mang tính xã hội – lịch sử, diễn ra xuyên suốt mọi cấp học và cần sự tự giác của học sinh."
      ],
      "Ghi nhớ sơ đồ tư duy <strong>4 đặc điểm của HĐGD</strong> (tr. 73–76):<br/>1. <strong>Tính mục đích</strong> (mọi tác động của nhà GD đều hướng đích);<br/>2. <strong>Tính phức hợp, lâu dài và liên tục</strong> (đòi hỏi kiên nhẫn);<br/>3. <strong>Tính cá biệt</strong> (phù hợp từng cá nhân, từng tình huống);<br/>4. <strong>Tính tổng thể thống nhất</strong> (thống nhất giữa dạy học, HĐGD trải nghiệm và tự giáo dục của HS).",
      "4 đặc điểm HĐGD: Mục đích • Phức hợp – Lâu dài – Liên tục • Cá biệt • Thống nhất Dạy học – Trải nghiệm – Tự GD.",
      "★ Trọng tâm Cô Dặn • 4 Đặc điểm HĐGD (tr. 73–76)"
    ],
    [
      "tk-052", 3, "3.3", "hard", 1,
      "Theo giáo trình Giáo dục học (mục số 4, trang 80–81), người giáo viên <strong>cần làm gì</strong> để đảm bảo đúng nguyên tắc <strong>“Tôn trọng nhân cách học sinh kết hợp với yêu cầu hợp lí đối với học sinh”</strong>?",
      [
        "Tin tưởng vào khả năng hướng thiện và lòng tự trọng của học sinh; đồng thời đề ra hệ thống yêu cầu rõ ràng, nâng dần theo năng lực thực tế của các em — tuyệt đối không đề ra yêu cầu vượt quá khả năng hoặc nhảy vọt khiến học sinh không thực hiện được.",
        "Luôn chiều theo mọi ý thích tự phát của học sinh, không đặt ra bất kỳ kỉ luật hay yêu cầu phấn đấu nào để các em không bị áp lực.",
        "Đặt ra ngay từ đầu những chỉ tiêu thật khắt khe vượt xa sức học hiện tại và dùng lời lẽ nặng nề trước tập thể để kích thích học sinh tự ái vươn lên.",
        "Luôn nhắc lại lỗi lầm trong quá khứ của học sinh trước toàn lớp mỗi tuần để răn đe các thành viên khác."
      ],
      0,
      [
        "Chính xác (★ Chi tiết trang 81 cô Kiều dặn đích danh [00:26:10]): Tôn trọng nhân cách đi đôi với đề ra yêu cầu ngày càng cao nhưng phải NÂNG DẦN THEO NĂNG LỰC, VỪA SỨC, KHÔNG VƯỢT QUÁ HOẶC NHẢY VỌT khiến HS bất lực bỏ cuộc!",
        "Sai: Tôn trọng mà không có yêu cầu hợp lí sẽ biến thành dễ dãi, nuông chiều, buông lỏng làm hư học sinh.",
        "Sai: Yêu cầu nhảy vọt quá sức kèm sỉ nhục trước lớp vi phạm nghiêm trọng cả hai vế của nguyên tắc (vừa thiếu tôn trọng nhân cách, vừa yêu cầu phi lí).",
        "Sai: Đay nghiến, định kiến với quá khứ sai lầm làm tổn thương lòng tự trọng và triệt tiêu động lực hướng thiện của học sinh."
      ],
      "<strong>Lưu ý đặc biệt cô Kiều dặn ở trang 81 giáo trình:</strong> Đề rất hay hỏi <em>“Giáo viên cần làm gì để đảm bảo nguyên tắc tôn trọng nhân cách kết hợp yêu cầu hợp lí?”</em>. Bên cạnh thái độ tôn trọng phẩm giá, lạc quan tin tưởng học sinh, giáo viên phải biết <strong>đề ra yêu cầu vừa sức, nâng dần từng bước theo năng lực, không vượt quá khả năng hoặc tăng nhảy vọt đột ngột</strong> khiến học sinh không làm được.",
      "★ Nhớ nguyên văn ý trang 81 cô nhấn mạnh: Tôn trọng nhân cách + Nâng dần yêu cầu theo năng lực, KHÔNG VƯỢT QUÁ HOẶC NHẢY VỌT!",
      "★ Trọng tâm Cô Dặn • 6 Nguyên tắc HĐGD (tr. 80–81)"
    ],
    [
      "tk-053", 3, "3.3", "medium", 2,
      "Mong muốn lớp mình nhanh chóng dẫn đầu khối, thầy K ngay tuần đầu năm học đã đặt ra bộ chỉ tiêu học tập và rèn luyện cực kì khắt khe vượt xa mặt bằng năng lực thực tế của nhóm học sinh trung bình – yếu; khi các em không theo kịp, thầy nặng lời phê bình trước toàn lớp khiến các em chán nản, thu mình. Thầy K đã vi phạm trực tiếp <strong>nguyên tắc hoạt động giáo dục</strong> nào (tr. 80–81)?",
      [
        "Đảm bảo tôn trọng nhân cách học sinh kết hợp với yêu cầu hợp lí đối với học sinh.",
        "Đảm bảo sử dụng phương tiện kĩ thuật nghe nhìn hiện đại trong dạy học.",
        "Đảm bảo phổ cập giáo dục mầm non cho trẻ em 5 tuổi.",
        "Đảm bảo phân luồng học sinh sau trung học cơ sở vào các trường nghề."
      ],
      0,
      [
        "Chính xác: Đặt chỉ tiêu nhảy vọt vượt quá khả năng thực tế là vi phạm 'yêu cầu hợp lí'; còn nặng lời làm tổn thương lòng tự trọng trước tập thể là vi phạm 'tôn trọng nhân cách học sinh' (tr. 80–81).",
        "Sai: Không tồn tại nguyên tắc HĐGD này trong 6 nguyên tắc ở Chương 3.",
        "Sai: Phổ cập GDMN 5 tuổi là chủ trương chính sách hệ thống GDQD, không phải nguyên tắc HĐGD bị vi phạm ở đây.",
        "Sai: Tình huống không liên quan đến phân luồng nghề nghiệp sau THCS."
      ],
      "Theo trang 80–81 giáo trình, <strong>yêu cầu hợp lí</strong> là yêu cầu có tính vừa sức, nâng dần từng bậc theo đà tiến bộ của học sinh (không nhảy vọt quá sức, cũng không hạ thấp dễ dãi) và luôn phải đặt trên nền tảng <strong>tôn trọng phẩm giá, nhân cách học sinh</strong>.",
      "Áp chỉ tiêu nhảy vọt quá sức + Quát mắng trước lớp → Vi phạm nguyên tắc Tôn trọng nhân cách kết hợp yêu cầu hợp lí.",
      "★ Trọng tâm Cô Dặn • Tình huống 6 Nguyên tắc HĐGD (tr. 80–81)"
    ],
    [
      "tk-054", 3, "3.3", "medium", 1,
      "Để đảm bảo nguyên tắc <strong>“Giáo dục trong tập thể và bằng tập thể”</strong> ở trường phổ thông (tr. 79–80), người giáo viên cần thực hiện cách thức nào dưới đây?",
      [
        "Đưa học sinh vào các hoạt động chung gắn kết, xây dựng dư luận tập thể lành mạnh để tập thể tự điều chỉnh cá nhân; đồng thời tôn trọng sở trường riêng, không lấy danh nghĩa tập thể chèn ép cá tính chính đáng của học sinh.",
        "Áp dụng hình thức phạt chung toàn bộ tập thể lớp mỗi khi trong lớp có một cá nhân mắc khuyết điểm.",
        "Tách từng học sinh ra rèn luyện biệt lập, hạn chế tối đa các hoạt động giao lưu nhóm để tránh phát sinh mâu thuẫn.",
        "Bắt buộc mọi học sinh trong lớp phải có sở thích, năng khiếu và cách suy nghĩ rập khuôn giống hệt nhau."
      ],
      0,
      [
        "Chính xác: Kế thừa nguyên tắc tác động song song của A.X. Macarencô, tác động tới tập thể cũng chính là tác động tới cá nhân thông qua dư luận tập thể lành mạnh, nhưng tuyệt đối không cực đoan hóa tập thể để bóp nghẹt cá tính sáng tạo của từng em.",
        "Sai: Lí luận giáo dục (Macarencô) nghiêm cấm trách phạt cả một tập thể học sinh vì dễ gây tâm lí ức chế, bao che hoặc chia rẽ.",
        "Sai: Rèn luyện biệt lập làm mất môi trường xã hội hóa và sự hỗ trợ đồng đẳng của tập thể.",
        "Sai: Thống nhất kỉ luật, mục tiêu chung không có nghĩa là đồng phục hóa sở thích, năng khiếu cá nhân."
      ],
      "Nguyên tắc <strong>Giáo dục trong tập thể và bằng tập thể</strong> (tr. 79–80) coi tập thể học sinh vừa là môi trường, vừa là phương tiện giáo dục hùng mạnh thông qua hoạt động chung và dư luận tập thể lành mạnh, hài hòa giữa lợi ích tập thể với sự phát triển cá tính tích cực của mỗi cá nhân.",
      "Giáo dục trong & bằng tập thể = Hoạt động chung + Dư luận tập thể lành mạnh (không phạt cả tập thể, không chèn ép cá tính).",
      "★ Trọng tâm Cô Dặn • 6 Nguyên tắc HĐGD (tr. 79–80)"
    ],
    [
      "tk-055", 3, "3.3", "medium", 2,
      "Nhận thấy nhà trường nghiêm cấm học sinh nói tục và xả rác nhưng về nhà phụ huynh lại thờ ơ, thậm chí làm gương chưa tốt khiến thói quen tốt của học sinh nhanh chóng bị phá vỡ ('trống đánh xuôi, kèn thổi ngược'), giáo viên chủ nhiệm đã chủ động họp bàn thống nhất quy tắc đồng hành cùng cha mẹ học sinh xuyên suốt cả học kì. Việc làm này nhằm đảm bảo đồng thời <strong>hai nguyên tắc hoạt động giáo dục</strong> nào (tr. 77–83)?",
      [
        "Nguyên tắc phối hợp giáo dục nhà trường – gia đình – xã hội và Nguyên tắc đảm bảo tính hệ thống, tính liên tục (thống nhất tác động).",
        "Nguyên tắc thương mại hóa giáo dục và Nguyên tắc tự phát ngẫu nhiên.",
        "Nguyên tắc phân ban chuyên sâu và Nguyên tắc cá biệt hóa tuyệt đối không cần gia đình.",
        "Chỉ đảm bảo duy nhất quy định kiểm định cơ sở vật chất trường chuẩn quốc gia."
      ],
      0,
      [
        "Chính xác: Kết nối đồng bộ nhà trường – gia đình vừa thực hiện nguyên tắc Phối hợp 3 lực lượng giáo dục, vừa bảo đảm tính thống nhất, hệ thống và liên tục của các tác động giáo dục về không gian và thời gian (tr. 78 & tr. 82–83).",
        "Sai: Không tồn tại các nguyên tắc sai lệch này trong Giáo dục học.",
        "Sai: Tình huống đề cao sự thống nhất giữa nhà trường và gia đình.",
        "Sai: Không liên quan đến kiểm định cơ sở vật chất."
      ],
      "Sáu nguyên tắc HĐGD (tr. 77–83) luôn hỗ trợ chặt chẽ cho nhau: muốn đảm bảo <strong>tính hệ thống, tính liên tục</strong> (không đứt quãng thời gian, không mâu thuẫn giữa các môi trường) thì bắt buộc phải thực hiện tốt nguyên tắc <strong>phối hợp thống nhất giữa nhà trường, gia đình và xã hội</strong>.",
      "6 nguyên tắc HĐGD: Mục đích • Gắn thực tiễn đời sống & Phối hợp NT–GĐ–XH • Trong & bằng tập thể • Tôn trọng nhân cách + yêu cầu hợp lí • Phù hợp lứa tuổi & cá nhân • Hệ thống & liên tục.",
      "★ Trọng tâm Cô Dặn • 6 Nguyên tắc HĐGD (tr. 78–83)"
    ],
    [
      "tk-056", 3, "3.4", "hard", 1,
      "Khi đối chiếu nội dung Kế hoạch giáo dục và thời lượng phân bổ cho <strong>Hoạt động trải nghiệm / Hoạt động trải nghiệm, hướng nghiệp</strong> giữa các cấp học phổ thông trong Chương trình GDPT 2018 (tr. 87–89 & 149), phát biểu nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Mặc dù định mức đều là 105 tiết/năm học ở mọi khối lớp, nhưng tỷ lệ thời lượng so với tổng số tiết chương trình từng cấp cũng như tỷ lệ phân bổ giữa 4 mạch nội dung ở các cấp Tiểu học, THCS và THPT là KHÔNG giống nhau.",
        "Tỷ lệ % phân bổ thời lượng giữa 4 mạch nội dung của Hoạt động trải nghiệm ở Tiểu học, THCS và THPT là hoàn toàn giống hệt nhau (25% cho mỗi mạch).",
        "Cấp Tiểu học dành tỷ lệ thời lượng lớn nhất cho mạch Hoạt động hướng nghiệp (60%), còn cấp THPT chỉ dành 10% cho mạch này.",
        "Ở cấp THCS và THPT không tổ chức Hoạt động trải nghiệm, hướng nghiệp mà chỉ tổ chức ở cấp Tiểu học."
      ],
      0,
      [
        "Chính xác (★ Câu bẫy Đúng/Không đúng cô Kiều cảnh báo [00:27:49]): Tỷ lệ thời lượng HĐTN ở các cấp học là KHÔNG GIỐNG NHAU! Cụ thể: tỷ trọng 4 mạch thay đổi mạnh theo lứa tuổi (TH: 60–20–10–10%; THCS: 40–25–15–20%; THPT: 30–25–15–30%), và tỷ lệ 105 tiết trên tổng tiết cả năm của lớp 1 (875t), lớp 6 (1015t), lớp 10 (997t) cũng khác nhau!",
        "Sai hoàn toàn: 4 mạch không bao giờ chia đều 25% và không giống nhau giữa 3 cấp học.",
        "Sai vì đảo ngược Tiểu học và THPT: Tiểu học dành 60% cho Hướng vào bản thân và chỉ 10% cho Hướng nghiệp (THPT mới nâng Hướng nghiệp lên 30%).",
        "Sai: HĐTN (Tiểu học) và HĐTN, hướng nghiệp (THCS, THPT) là hoạt động giáo dục bắt buộc xuyên suốt từ lớp 1 đến lớp 12."
      ],
      "<strong>Lưu ý chống bẫy cô Kiều dặn kỹ:</strong> Đề rất dễ ra câu hỏi chọn Đúng / Không đúng về bảng thời lượng HĐTN giữa các cấp học. Hãy nhớ chắc: <strong>tỷ lệ phân bổ thời lượng HĐTN ở các cấp học là KHÔNG giống nhau</strong> (Tiểu học <code>60/20/10/10</code> ≠ THCS <code>40/25/15/20</code> ≠ THPT <code>30/25/15/30</code>).",
      "★ Mẹo cô dặn: Gặp câu nói 'Tỷ lệ thời lượng HĐTN giữa các cấp học là giống nhau' → Kết luận ngay là SAI (KHÔNG GIỐNG NHAU)!",
      "★ Trọng tâm Cô Dặn • Bẫy bảng tỷ lệ HĐTN các cấp (tr. 87–89 & 149)"
    ],
    [
      "tk-057", 3, "3.4", "medium", 2,
      "Nhận định nào dưới đây là <strong>KHÔNG ĐÚNG</strong> khi nói về nội dung hoạt động giáo dục và Hoạt động trải nghiệm trong Chương trình GDPT 2018 (tr. 86–90 & 148–149)?",
      [
        "Tỷ lệ phần trăm thời lượng các mạch nội dung của Hoạt động trải nghiệm được giữ cố định, giống hệt nhau ở cả ba cấp Tiểu học, THCS và THPT.",
        "Ở cấp Tiểu học hoạt động bắt buộc này mang tên là Hoạt động trải nghiệm; ở cấp THCS và THPT mang tên là Hoạt động trải nghiệm, hướng nghiệp.",
        "Chương trình GDPT 2018 hướng tới hình thành và phát triển ở học sinh 5 phẩm chất chủ yếu và 10 năng lực cốt lõi (3 năng lực chung, 7 năng lực đặc thù).",
        "Tỷ trọng mạch Hoạt động hướng vào bản thân giảm dần từ Tiểu học (60%) xuống THCS (40%) và THPT (30%), trong khi mạch Hướng nghiệp tăng dần từ 10% lên 20% và 30%."
      ],
      0,
      [
        "Chính xác (đây là nhận định KHÔNG ĐÚNG cần tìm): Như giảng viên lưu ý, tỷ lệ thời lượng các mạch HĐTN ở 3 cấp học là KHÔNG giống nhau, biến thiên phù hợp đặc điểm tâm – sinh lí và yêu cầu phân luồng từng cấp.",
        "Nhận định này ĐÚNG theo CT GDPT 2018.",
        "Nhận định này ĐÚNG theo Thông tư 32/2018/TT-BGDĐT (công thức 5 – 3 – 7).",
        "Nhận định này ĐÚNG tuyệt đối theo Bảng 5.1 trang 149 giáo trình."
      ],
      "Khi gặp câu hỏi phủ định <em>“Nhận định nào KHÔNG ĐÚNG?”</em> về bảng thời lượng HĐTN, cần loại ngay phương án cho rằng tỷ lệ thời lượng ở các cấp học là cố định hay giống hệt nhau.",
      "Đọc kỹ chữ KHÔNG ĐÚNG! Tỷ lệ HĐTN ở Tiểu học, THCS, THPT biến thiên khác nhau chứ không cố định.",
      "★ Trọng tâm Cô Dặn • Bẫy Đúng/Không đúng (tr. 87–89 & 149)"
    ],
    [
      "tk-058", 3, "3.4", "easy", 1,
      "Theo cách phân loại các phương pháp giáo dục ở trường phổ thông trong giáo trình (Mục 3.3.3, tr. 92–103), <strong>Nhóm phương pháp sử dụng ngôn ngữ</strong> bao gồm những phương pháp cụ thể nào?",
      [
        "Phương pháp thuyết trình – giảng giải và Phương pháp đàm thoại.",
        "Phương pháp giải quyết vấn đề, Phương pháp thực hành và Phương pháp tổ chức dự án.",
        "Phương pháp thi đua, Phương pháp khen thưởng và Phương pháp trách phạt.",
        "Phương pháp lao động công ích và Phương pháp cắm trại thực địa."
      ],
      0,
      [
        "Chính xác (Ví dụ mẫu cô Kiều nêu trực tiếp [00:28:58]): Nhóm 1 — Nhóm phương pháp sử dụng ngôn ngữ (tác động chủ yếu vào ý thức, nhận thức đạo đức qua lời nói/đối thoại) gồm Thuyết trình – giảng giải và Đàm thoại!",
        "Đây là các phương pháp thuộc Nhóm 2: Nhóm phương pháp khám phá, thực hành, trải nghiệm (tr. 94–100).",
        "Đây là các phương pháp thuộc Nhóm 3: Nhóm phương pháp kích thích và điều chỉnh hành vi hoạt động (tr. 101–103).",
        "Đây là các hình thức cụ thể thuộc Hoạt động trải nghiệm ở Chương 5 (Cống hiến & Khám phá)."
      ],
      "<strong>Sơ đồ 3 Nhóm phương pháp giáo dục ở Chương 3 cô Kiều dặn bắt buộc thuộc (tr. 92–103):</strong><br/>1. <strong>Nhóm PP sử dụng ngôn ngữ:</strong> <em>Thuyết trình – giảng giải; Đàm thoại</em>.<br/>2. <strong>Nhóm PP khám phá, thực hành, trải nghiệm:</strong> <em>Giải quyết vấn đề; Thực hành (luyện tập/rèn luyện); Hợp tác trong nhóm; Tổ chức dự án</em>.<br/>3. <strong>Nhóm PP kích thích và điều chỉnh hành vi:</strong> <em>Thi đua; Khen thưởng; Trách phạt</em>.",
      "★ Sơ đồ 3 nhóm PPGD cô dặn: Ngôn ngữ = [Thuyết trình – giảng giải + Đàm thoại].",
      "★ Trọng tâm Cô Dặn • Phân loại 3 Nhóm PPGD (tr. 92–94)"
    ],
    [
      "tk-059", 3, "3.4", "medium", 2,
      "Trong hệ thống các phương pháp giáo dục ở Chương 3 giáo trình (tr. 94–100), phương pháp <strong>Hợp tác trong nhóm</strong> và phương pháp <strong>Giải quyết vấn đề</strong> được xếp vào nhóm phương pháp giáo dục nào?",
      [
        "Nhóm phương pháp khám phá, thực hành, trải nghiệm (hình thành kinh nghiệm hành vi và năng lực hoạt động).",
        "Nhóm phương pháp sử dụng ngôn ngữ.",
        "Nhóm phương pháp kích thích và điều chỉnh hành vi.",
        "Nhóm phương pháp kiểm tra trắc nghiệm khách quan."
      ],
      0,
      [
        "Chính xác: Giải quyết vấn đề, Thực hành, Hợp tác trong nhóm và Tổ chức dự án đều đặt học sinh vào tình huống hành động thực tiễn để hình thành hành vi, thói quen, kĩ năng → thuộc Nhóm phương pháp khám phá, thực hành, trải nghiệm.",
        "Sai: Nhóm sử dụng ngôn ngữ chỉ gồm Thuyết trình – giảng giải và Đàm thoại.",
        "Sai: Nhóm kích thích và điều chỉnh hành vi gồm Thi đua, Khen thưởng và Trách phạt.",
        "Sai: Kiểm tra trắc nghiệm là phương pháp đánh giá, không phải nhóm phương pháp giáo dục hành vi."
      ],
      "Đề thi dạng 5 cô Kiều dặn sẽ <strong>cho tên 1–2 phương pháp bất kỳ rồi hỏi thuộc nhóm nào</strong>. Hãy nhớ trọn bộ 4 phương pháp của <strong>Nhóm khám phá, thực hành, trải nghiệm</strong> (tr. 94–100): <em>Giải quyết vấn đề • Thực hành (rèn luyện) • Hợp tác trong nhóm • Tổ chức dự án</em>.",
      "Giải quyết vấn đề + Thực hành + Hợp tác nhóm + Dự án → Nhóm KHÁM PHÁ, THỰC HÀNH, TRẢI NGHIỆM.",
      "★ Trọng tâm Cô Dặn • Phân loại 3 Nhóm PPGD (tr. 94–100)"
    ],
    [
      "tk-060", 3, "3.4", "medium", 2,
      "Phương pháp <strong>Thi đua, Khen thưởng và Trách phạt</strong> thuộc nhóm phương pháp giáo dục nào ở Chương 3 (tr. 101–103), và yêu cầu sư phạm bắt buộc khi vận dụng phương pháp <strong>Trách phạt</strong> là gì?",
      [
        "Thuộc Nhóm phương pháp kích thích và điều chỉnh hành vi; khi trách phạt phải khách quan, công bằng, được dư luận tập thể đồng tình, tuyệt đối không xúc phạm nhân phẩm/thân thể học sinh và không trách phạt cả tập thể.",
        "Thuộc Nhóm phương pháp sử dụng ngôn ngữ; khi trách phạt cần phê bình gay gắt công khai trên loa phát thanh toàn trường để làm gương.",
        "Thuộc Nhóm phương pháp khám phá, thực hành; giáo viên nên lạm dụng trách phạt thường xuyên mỗi ngày để giữ trật tự lớp học.",
        "Thuộc Nhóm phương pháp nghiên cứu khoa học; khi một cá nhân vi phạm thì phạt điểm thi đua và phạt lao động toàn bộ lớp."
      ],
      0,
      [
        "Chính xác: Thi đua – Khen thưởng – Trách phạt hợp thành Nhóm phương pháp kích thích và điều chỉnh hành vi (tr. 101–103); trách phạt chỉ là biện pháp hạn chế sai lệch, phải đảm bảo tôn trọng nhân cách, không đòn roi/sỉ nhục và không phạt lây cả tập thể.",
        "Sai cả nhóm phương pháp lẫn cách làm (bêu riếu làm tổn thương nghiêm trọng danh dự, tâm lí học sinh).",
        "Sai nhóm phương pháp; lạm dụng trách phạt gây tâm lí chai lì, chống đối tiêu cực.",
        "Sai hoàn toàn nhóm phương pháp và vi phạm nguyên tắc không trách phạt tập thể."
      ],
      "<strong>Nhóm phương pháp kích thích và điều chỉnh hành vi</strong> (tr. 101–103) gồm <em>Thi đua, Khen thưởng</em> (kích thích mặt tích cực) và <em>Trách phạt</em> (ức chế, ngăn chặn hành vi sai trái để học sinh tự nhận lỗi và sửa chữa, tuân thủ nghiêm nguyên tắc nhân văn và không phạt tập thể).",
      "Thi đua + Khen thưởng + Trách phạt = Nhóm KÍCH THÍCH & ĐIỀU CHỈNH HÀNH VI (Trách phạt: tôn trọng nhân phẩm, không phạt tập thể).",
      "★ Trọng tâm Cô Dặn • Phân loại 3 Nhóm PPGD (tr. 101–103)"
    ],
    [
      "tk-061", 3, "3.4", "easy", 1,
      "Theo giáo trình Giáo dục học (trang 104), việc <strong>đánh giá kết quả hoạt động giáo dục</strong> đối với học sinh ở trường phổ thông phải quán triệt những yêu cầu cơ bản nào?",
      [
        "Đảm bảo tính khách quan, toàn diện, công bằng, công khai, đúng các quy định hướng dẫn của Bộ Giáo dục và Đào tạo, lấy việc khích lệ sự tiến bộ của học sinh làm trọng tâm.",
        "Đánh giá hoàn toàn cảm tính theo ấn tượng cá nhân của riêng giáo viên chủ nhiệm và giữ bí mật không cho học sinh, phụ huynh biết tiêu chí.",
        "Chỉ căn cứ duy nhất vào điểm bài thi cuối kì của hai môn Toán và Ngữ văn để xếp loại kết quả rèn luyện đạo đức của học sinh.",
        "Sử dụng kết quả đánh giá để phân loại, kì thị và loại bỏ những học sinh có cá tính hiếu động ra khỏi lớp học."
      ],
      0,
      [
        "Chính xác (Cô nhắc trang 104 [00:30:05]): Đánh giá KQ HĐGD phải đảm bảo công bằng, công khai, khách quan, toàn diện và tuân thủ đúng các thông tư quy định hiện hành của Bộ GD&ĐT (TT 27/2020 ở Tiểu học, TT 22/2021 ở THCS & THPT).",
        "Sai: Đánh giá cảm tính và thiếu minh bạch vi phạm nguyên tắc công bằng, công khai.",
        "Sai: Không thể lấy điểm số bài thi văn hóa thay thế cho việc đánh giá quá trình rèn luyện phẩm chất, năng lực hoạt động giáo dục.",
        "Sai: Đánh giá giáo dục mang tính nhân văn vì sự tiến bộ của người học chứ không phải để kì thị, loại trừ."
      ],
      "Theo <strong>trang 104 giáo trình</strong>, đánh giá kết quả hoạt động giáo dục cần kết hợp đánh giá quá trình với đánh giá tổng kết, phối hợp đa chủ thể (giáo viên – tự đánh giá của HS – tập thể lớp – gia đình), đảm bảo <strong>công bằng, công khai, khách quan và đúng quy định của Bộ GD&ĐT</strong>.",
      "Đánh giá KQ HĐGD (tr. 104) = Công bằng + Công khai + Khách quan + Đúng quy định của Bộ GD&ĐT + Vì sự tiến bộ của HS.",
      "★ Trọng tâm Cô Dặn • Đánh giá KQ HĐGD (tr. 104)"
    ],
    [
      "tk-062", 3, "3.5", "medium", 2,
      "Theo giáo trình Giáo dục học (trang 109–110), <strong>quy trình giải quyết tình huống giáo dục</strong> ở nhà trường phổ thông gồm <strong>05 bước</strong> theo đúng thứ tự nào sau đây?",
      [
        "(1) Phân tích dữ kiện đã cho và xác định dữ kiện quan trọng, chủ yếu → (2) Biểu đạt vấn đề cần giải quyết → (3) Nêu giả thuyết về các phương án giải quyết và lựa chọn phương án tối ưu → (4) Chứng minh giả thuyết → (5) Rút ra kết luận sư phạm.",
        "(1) Đưa ra hình thức kỉ luật ngay lập tức → (2) Báo cáo Ban Giám hiệu → (3) Mời phụ huynh lên trường → (4) Phân tích dữ kiện tình huống → (5) Viết biên bản lưu hồ sơ.",
        "(1) Rút ra kết luận sư phạm → (2) Phân tích dữ kiện → (3) Chứng minh giả thuyết → (4) Biểu đạt vấn đề → (5) Nêu giả thuyết phương án.",
        "(1) Biểu đạt vấn đề → (2) Chứng minh giả thuyết → (3) Phân tích dữ kiện quan trọng → (4) Chọn phương án tối ưu → (5) Rút ra bài học."
      ],
      0,
      [
        "Chính xác (Quy trình 5 bước trang 109 cô Kiều nhấn mạnh [00:30:41]): Phân tích dữ kiện trọng tâm → Biểu đạt vấn đề → Nêu giả thuyết & chọn phương án tối ưu → Chứng minh giả thuyết (bằng cơ sở tâm lí – giáo dục học) → Rút ra kết luận sư phạm.",
        "Sai: Xử phạt vội vàng trước khi phân tích dữ kiện và nguyên nhân là sai lầm nghiệp vụ nghiêm trọng.",
        "Sai thứ tự hoàn toàn: Kết luận sư phạm luôn là bước cuối cùng (Bước 5), không thể đứng ở Bước 1.",
        "Sai thứ tự: Phải phân tích dữ kiện (Bước 1) thì mới biểu đạt đúng vấn đề (Bước 2), và phải nêu/chọn giả thuyết (Bước 3) trước khi chứng minh giả thuyết (Bước 4)."
      ],
      "Thuộc lòng <strong>5 bước quy trình xử lí tình huống sư phạm (tr. 109–110)</strong>:<br/><strong>B1:</strong> Phân tích dữ kiện & xác định dữ kiện chủ yếu → <strong>B2:</strong> Biểu đạt vấn đề cần giải quyết → <strong>B3:</strong> Nêu các phương án giả thuyết & chọn phương án tối ưu → <strong>B4:</strong> Chứng minh giả thuyết → <strong>B5:</strong> Rút ra kết luận (bài học) sư phạm.",
      "★ 5 bước xử lí tình huống (tr. 109): Phân tích dữ kiện → Biểu đạt vấn đề → Nêu giả thuyết & chọn tối ưu → Chứng minh → Kết luận sư phạm.",
      "★ Trọng tâm Cô Dặn • 5 bước xử lí tình huống (tr. 109–110)"
    ],

    // =========================================================================
    // CHƯƠNG 4: CÔNG TÁC CHỦ NHIỆM LỚP (18 CÂU: tk-063 .. tk-080)
    // =========================================================================
    [
      "tk-063", 4, "4.1", "easy", 1,
      "Trong 04 chức năng cơ bản của giáo viên chủ nhiệm lớp ở trường phổ thông (tr. 114–116), chức năng <strong>cố vấn đối với hoạt động tự quản của tập thể học sinh</strong> đòi hỏi giáo viên chủ nhiệm phải hành động theo phương châm nào?",
      [
        "Định hướng, gợi mở, hướng dẫn và hỗ trợ để học sinh tự tổ chức, điều hành hoạt động của lớp — tuyệt đối không bao biện làm thay nhưng cũng không buông lỏng, khoán trắng.",
        "Trực tiếp làm thay toàn bộ công việc của lớp trưởng, bí thư chi đoàn để tiết kiệm thời gian và tránh cho học sinh làm sai.",
        "Giao phó hoàn toàn mọi hoạt động sinh hoạt lớp cho đội ngũ cán bộ lớp tự xoay xở mà không cần theo dõi hay góp ý.",
        "Chỉ ra lệnh bằng mệnh lệnh hành chính áp đặt và cấm học sinh đề xuất ý tưởng riêng."
      ],
      0,
      [
        "Chính xác (Ý cốt lõi cô Kiều dặn [00:30:54]): Bản chất của CỐ VẤN là 'không làm thay, chỉ hướng dẫn, định hướng cho HS tự quản' (đồng thời không khoán trắng bỏ mặc).",
        "Sai: Làm thay biến học sinh thành người thừa hành thụ động, triệt tiêu năng lực tự quản của tập thể.",
        "Sai: Khoán trắng bỏ mặc khi học sinh chưa đủ kinh nghiệm dễ dẫn đến tự phát, lệch hướng.",
        "Sai: Độc đoán mệnh lệnh đối lập hoàn toàn với vai trò người cố vấn dân chủ, tôn trọng tính chủ thể của học sinh."
      ],
      "Bốn chức năng của GVCN (tr. 114–116) cần nắm chắc ý cơ bản từng chức năng:<br/>1. <strong>Quản lí – giáo dục toàn diện</strong> học sinh lớp chủ nhiệm;<br/>2. <strong>Cố vấn</strong> cho hoạt động tự quản của tập thể HS (<em>hướng dẫn, không làm thay!</em>);<br/>3. <strong>Cầu nối / đại diện</strong> (<em>quan hệ hai chiều</em>);<br/>4. <strong>Tổ chức phối hợp thống nhất</strong> các lực lượng giáo dục.",
      "★ Từ khóa cô dặn: Chức năng CỐ VẤN của GVCN = Hướng dẫn, định hướng tự quản — KHÔNG LÀM THAY!",
      "★ Trọng tâm Cô Dặn • 4 Chức năng GVCN (tr. 114–115)"
    ],
    [
      "tk-064", 4, "4.1", "medium", 2,
      "Vì sao trong công tác chủ nhiệm lớp (tr. 115–116), chức năng <strong>“cầu nối”</strong> (đại diện, liên kết) của giáo viên chủ nhiệm được giảng viên nhấn mạnh là thể hiện <strong>mối quan hệ hai chiều</strong>?",
      [
        "Vì GVCN vừa truyền đạt chủ trương, kế hoạch, yêu cầu của Hiệu trưởng, các giáo viên bộ môn và gia đình tới tập thể học sinh; vừa đại diện bảo vệ quyền lợi chính đáng và phản ánh tâm tư, nguyện vọng, đề xuất của học sinh ngược trở lại nhà trường và gia đình.",
        "Vì GVCN chỉ có nhiệm vụ truyền đạt một chiều các quyết định kỉ luật từ Ban Giám hiệu xuống học sinh và buộc học sinh chấp hành.",
        "Vì GVCN chỉ kết nối giữa hai nhóm học sinh giỏi và học sinh yếu ở bên trong lớp học mà không liên hệ với các lực lượng bên ngoài lớp.",
        "Vì GVCN chỉ làm trung gian thu các khoản đóng góp tài chính giữa nhà trường với phụ huynh học sinh."
      ],
      0,
      [
        "Chính xác (Ý cơ bản cô Kiều nhấn mạnh [00:30:54]): 'Cầu nối' không bao giờ là đường một chiều! Chiều xuôi là từ BGH/GVBM/Gia đình tới HS; chiều ngược lại là tiếng nói đại diện quyền lợi, tâm tư chính đáng của HS tới BGH/GVBM/Gia đình.",
        "Sai vì biến GVCN thành kênh truyền mệnh lệnh hành chính một chiều, bỏ quên vai trò đại diện tiếng nói của học sinh.",
        "Sai vì thu hẹp phạm vi cầu nối: GVCN là cầu nối giữa tập thể lớp với Hiệu trưởng, các tổ chức trong trường, tập thể GVBM và gia đình/xã hội.",
        "Sai vì thu hẹp và làm lệch bản chất sư phạm toàn diện của chức năng cầu nối."
      ],
      "Chức năng <strong>cầu nối (hai chiều)</strong> đặt GVCN vào vị trí trung tâm kết nối thông tin và tình cảm sư phạm: giúp nhà trường, GVBM và cha mẹ hiểu đúng thực tế lớp học; đồng thời giúp học sinh hiểu, đồng thuận với yêu cầu giáo dục và được lắng nghe, bảo vệ quyền lợi hợp pháp.",
      "★ Từ khóa cô dặn: Chức năng CẦU NỐI của GVCN = Mối quan hệ HAI CHIỀU (Nhà trường/GĐ ↔ Tập thể HS).",
      "★ Trọng tâm Cô Dặn • 4 Chức năng GVCN (tr. 115–116)"
    ],
    [
      "tk-065", 4, "4.2", "medium", 1,
      "Trong nội dung thứ nhất của công tác chủ nhiệm — <strong>Tìm hiểu, nắm vững học sinh lớp chủ nhiệm</strong> (Mục 4.2.1, tr. 117–119) — giáo viên chủ nhiệm cần sử dụng phối hợp những phương pháp/cách thức cơ bản nào để nắm bắt toàn diện cả đặc điểm cá nhân, hoàn cảnh gia đình lẫn quan hệ tập thể của học sinh?",
      [
        "Nghiên cứu hồ sơ, học bạ, sổ liên lạc; quan sát thường xuyên trong học tập, sinh hoạt; trò chuyện – đàm thoại trực tiếp; điều tra bằng phiếu hỏi (ankét/trắc nghiệm xã hội học nhóm); phối hợp trao đổi với GV bộ môn, cán bộ lớp và thăm/gặp gỡ gia đình học sinh.",
        "Chỉ xem điểm tổng kết năm học trước trong học bạ là đủ kết luận toàn bộ phẩm chất và hoàn cảnh sống hiện tại của học sinh.",
        "Tự suy diễn chủ quan qua ấn tượng ngoại hình buổi đầu tiên hoặc chỉ nghe tin đồn một chiều từ một vài học sinh trong lớp.",
        "Bí mật xâm phạm tin nhắn điện thoại cá nhân và nhật kí riêng tư của học sinh mà không được phép."
      ],
      0,
      [
        "Chính xác (Trả lời trọn vẹn câu hỏi cô dặn [00:31:53] 'Tìm hiểu cái gì, như thế nào, bằng cách nào'): Kết hợp đa dạng các phương pháp nghiên cứu tài liệu/hồ sơ, quan sát sư phạm, đàm thoại, phiếu trưng cầu và trao đổi đa chiều với GVBM – bạn bè – gia đình.",
        "Sai: Hồ sơ, học bạ mới cung cấp thông tin quá khứ tĩnh, không phản ánh hết biến chuyển tâm lí và hoàn cảnh hiện tại.",
        "Sai: Định kiến ngoại hình hoặc nghe tin đồn một chiều thiếu kiểm chứng dễ dẫn đến đánh giá oan sai.",
        "Sai: Xâm phạm bí mật đời tư trái phép vi phạm pháp luật và đạo đức nhà giáo."
      ],
      "Theo Mục 4.2.1 (tr. 117–119), <strong>tìm hiểu học sinh là khâu mở đầu và xuyên suốt</strong> cả năm học:<br/>• <em>Tìm hiểu cái gì:</em> Thể chất, tâm – sinh lí, năng lực & thái độ học tập, đạo đức, sở trường/ước mơ, hoàn cảnh gia đình và vị thế quan hệ bạn bè.<br/>• <em>Bằng cách nào:</em> Nghiên cứu hồ sơ + Quan sát hoạt động + Đàm thoại chân tình + Phiếu hỏi khảo sát + Trao đổi với GVBM, cán bộ lớp, phụ huynh.",
      "Tìm hiểu HS (Mục 4.2.1): Hồ sơ + Quan sát + Đàm thoại + Phiếu khảo sát + Trao đổi GVBM & Gia đình.",
      "★ Trọng tâm Cô Dặn • Công tác chủ nhiệm (tr. 117–119)"
    ],
    [
      "tk-066", 4, "4.2", "easy", 1,
      "Theo giáo trình Giáo dục học (Mục 4.2.2, tr. 119), <strong>ý nghĩa quan trọng nhất</strong> của việc xây dựng <strong>Kế hoạch giáo dục của giáo viên chủ nhiệm lớp</strong> là gì?",
      [
        "Mang tính định hướng (vạch ra phương hướng, mục tiêu và lộ trình hành động thống nhất) cho toàn bộ hoạt động của giáo viên chủ nhiệm và tập thể học sinh, giúp chủ động triển khai công việc hiệu quả, tránh tự phát, chồng chéo.",
        "Chỉ nhằm hoàn tất thủ tục hành chính đối phó để nộp cho Ban Giám hiệu kí duyệt vào đầu năm học.",
        "Giúp giáo viên chủ nhiệm cố định cứng nhắc mọi hoạt động để suốt năm học không phải điều chỉnh bất kỳ nội dung nào.",
        "Thay thế hoàn toàn cho kế hoạch năm học của nhà trường và kế hoạch giảng dạy của các giáo viên bộ môn."
      ],
      0,
      [
        "Chính xác (★ Từ khóa cô Kiều nhấn mạnh [00:32:07]): Ý nghĩa quan trọng hàng đầu của kế hoạch GVCN là MANG TÍNH ĐỊNH HƯỚNG cho hoạt động của cả cô và trò đi tới mục tiêu giáo dục đã định!",
        "Sai: Làm kế hoạch hình thức đối phó sẽ không có giá trị chỉ đạo thực tiễn.",
        "Sai: Kế hoạch có tính định hướng nhưng luôn có khâu kiểm tra, điều chỉnh linh hoạt sát tình hình thực tế lớp học.",
        "Sai: Kế hoạch lớp chủ nhiệm là sự cụ thể hóa kế hoạch nhà trường vào điều kiện riêng của lớp chứ không thay thế kế hoạch nhà trường."
      ],
      "Theo trang 119 giáo trình, bản kế hoạch giáo dục của lớp chủ nhiệm có <strong>ý nghĩa quan trọng nhất là mang tính định hướng</strong> cho mọi hoạt động giáo dục của cô và trò trong năm học/học kì/tháng/tuần, bảo đảm tính chủ động, thống nhất phối hợp và làm căn cứ để kiểm tra, đánh giá kết quả.",
      "★ Đáp án cứng cô dặn (tr. 119): Ý nghĩa quan trọng nhất của Kế hoạch GVCN = MANG TÍNH ĐỊNH HƯỚNG cho hoạt động của cô và trò!",
      "★ Trọng tâm Cô Dặn • Kế hoạch GD lớp chủ nhiệm (tr. 119)"
    ],
    [
      "tk-067", 4, "4.2", "medium", 2,
      "Theo trang 119–120 giáo trình, khi xây dựng <strong>kế hoạch giáo dục của lớp chủ nhiệm</strong>, giáo viên chủ nhiệm cần dựa trên hệ thống những <strong>căn cứ cơ bản</strong> nào?",
      [
        "Mục tiêu cấp học, nhiệm vụ năm học và kế hoạch giáo dục của nhà trường (cùng kế hoạch Đoàn – Đội); đặc điểm tình hình thực tế của học sinh và tập thể lớp chủ nhiệm; điều kiện cơ sở vật chất của trường/lớp và đặc điểm gia đình, địa phương.",
        "Chỉ dựa hoàn toàn vào bản kế hoạch cũ của lớp năm ngoái sao chép sang mà không cần khảo sát lớp mới nhận.",
        "Chỉ dựa vào ý thích chủ quan của cá nhân giáo viên chủ nhiệm mà tách rời kế hoạch chung của nhà trường.",
        "Chỉ căn cứ vào điều kiện kinh tế của Ban đại diện cha mẹ học sinh để tổ chức các chuyến tham quan giải trí."
      ],
      0,
      [
        "Chính xác: Đối chiếu trang 119–120 giáo trình, kế hoạch lớp CN phải kết hợp hài hòa căn cứ pháp lí/chỉ đạo từ trên (mục tiêu cấp học, kế hoạch trường, chủ điểm Đoàn – Đội) với căn cứ thực tiễn từ dưới (đặc điểm HS lớp CN, CSVC, hoàn cảnh gia đình & địa phương).",
        "Sai: Mỗi tập thể lớp có đặc điểm riêng nên sao chép kế hoạch cũ mà không phân tích tình hình lớp là phi sư phạm.",
        "Sai: Tách rời kế hoạch chung của nhà trường sẽ gây lệch pha, xung đột tiến độ hoạt động toàn trường.",
        "Sai: Phiến diện và lệch khỏi mục tiêu giáo dục toàn diện của nhà trường."
      ],
      "Ghi nhớ <strong>3 nhóm căn cứ xây dựng kế hoạch chủ nhiệm (tr. 119–120)</strong>: (1) Định hướng mục tiêu cấp học & kế hoạch năm học của nhà trường, Đoàn – Đội; (2) Đặc điểm thực trạng toàn diện của lớp chủ nhiệm (thu được từ khâu tìm hiểu HS); (3) Nguồn lực, điều kiện CSVC trường lớp và bối cảnh gia đình, cộng đồng địa phương.",
      "Căn cứ lập KH chủ nhiệm (tr. 119): Kế hoạch nhà trường/Đoàn Đội + Đặc điểm thực tế lớp CN + Điều kiện CSVC & địa phương.",
      "★ Trọng tâm Cô Dặn • Căn cứ kế hoạch chủ nhiệm (tr. 119–120)"
    ],
    [
      "tk-068", 4, "4.2", "easy", 1,
      "Theo giáo trình Giáo dục học (trang 120 — mục giảng viên nhấn mạnh <em>“rất có khả năng ra thi”</em>), bản <strong>kế hoạch giáo dục của lớp chủ nhiệm</strong> cần đảm bảo <strong>03 yêu cầu cơ bản</strong> nào?",
      [
        "(1) Tính toàn diện; (2) Tính cụ thể (khả thi); (3) Tính trọng tâm.",
        "(1) Tính hàn lâm; (2) Tính bất biến; (3) Tính khép kín.",
        "(1) Tính đại khái; (2) Tính đồng loạt giữa mọi lớp; (3) Tính bảo mật nội bộ.",
        "(1) Tính thương mại; (2) Tính hình thức hành chính; (3) Tính ngẫu hứng."
      ],
      0,
      [
        "Chính xác (★ Mục 3 yêu cầu cô Kiều đánh dấu ★ rất có khả năng ra [00:32:07]): Bản kế hoạch giáo dục của GVCN phải đảm bảo đúng 3 yêu cầu: (1) Tính toàn diện; (2) Tính cụ thể; (3) Tính trọng tâm!",
        "Sai cả 3 tính chất: kế hoạch chủ nhiệm phải thiết thực, linh hoạt điều chỉnh và phối hợp mở.",
        "Sai: Kế hoạch không được viết đại khái chung chung và không được rập khuôn đồng loạt giữa các lớp khác nhau.",
        "Sai hoàn toàn với yêu cầu sư phạm."
      ],
      "<strong>★ Học thuộc lòng 3 yêu cầu của Kế hoạch giáo dục lớp chủ nhiệm (tr. 120):</strong><br/>1. <strong>Tính toàn diện:</strong> Đề cập đầy đủ mọi mặt giáo dục (đạo đức, học tập, lao động, thể chất, thẩm mĩ, HĐTN...) và hướng tới mọi đối tượng HS trong lớp.<br/>2. <strong>Tính cụ thể:</strong> Xác định rõ mục tiêu/yêu cầu, thời gian, nội dung công việc, biện pháp, lực lượng phối hợp và kết quả dự kiến.<br/>3. <strong>Tính trọng tâm:</strong> Tùy từng thời điểm (đầu năm, giữa kì, ôn thi...) và đặc điểm riêng của lớp để xác định mũi nhọn ưu tiên giải quyết dứt điểm.",
      "★ 3 yêu cầu Kế hoạch GD lớp CN (rất dễ ra thi!): TOÀN DIỆN – CỤ THỂ – TRỌNG TÂM.",
      "★ Trọng tâm Cô Dặn • 3 Yêu cầu kế hoạch GD (tr. 120)"
    ],
    [
      "tk-069", 4, "4.2", "medium", 2,
      "Khi lập kế hoạch chủ nhiệm lớp 10A2 cho tháng 9 đầu năm học, bên cạnh việc bao quát đầy đủ các mặt hoạt động của lớp và ghi rõ mốc thời gian – người phụ trách – biện pháp từng tuần, thầy Quân xác định nhiệm vụ ưu tiên số một của tháng 9 là <em>“Ổn định tổ chức đội ngũ cán bộ lớp và rèn nền nếp chuyên cần, tự học đầu cấp”</em>. Việc xác định điểm nhấn ưu tiên phù hợp từng giai đoạn và đặc thù lớp như vậy thể hiện trực tiếp <strong>yêu cầu nào</strong> trong 3 yêu cầu của kế hoạch giáo dục (tr. 120)?",
      [
        "Tính trọng tâm.",
        "Tính bất biến cứng nhắc.",
        "Tính phiến diện một chiều.",
        "Tính tự phát tình thế."
      ],
      0,
      [
        "Chính xác: Bao quát đủ các mặt là 'Tính toàn diện'; rõ việc, rõ người, rõ thời gian, rõ biện pháp là 'Tính cụ thể'; còn biết chọn đúng điểm nhấn ưu tiên tùy từng thời điểm và từng lớp là 'Tính trọng tâm'!",
        "Sai: Kế hoạch giáo dục không mang tính bất biến cứng nhắc.",
        "Sai: Có trọng tâm trên nền toàn diện hoàn toàn khác với sự phiến diện bỏ bê các mặt khác.",
        "Sai: Xác định trọng tâm chủ động ngay trong kế hoạch là làm việc khoa học chứ không phải tự phát tình thế."
      ],
      "Phân biệt nhanh 3 yêu cầu của kế hoạch chủ nhiệm qua từ khóa tình huống:<br/>• Đủ mọi mặt nội dung giáo dục = <strong>Tính toàn diện</strong>;<br/>• Rõ việc – rõ thời gian – rõ biện pháp – rõ người phối hợp – rõ sản phẩm = <strong>Tính cụ thể</strong>;<br/>• Nhấn mạnh nhiệm vụ ưu tiên theo từng giai đoạn/đặc điểm lớp = <strong>Tính trọng tâm</strong>.",
      "Đủ mọi mặt = Toàn diện • Rõ việc, rõ giờ, rõ người = Cụ thể • Chọn mũi nhọn ưu tiên theo thời điểm/lớp = Trọng tâm.",
      "★ Trọng tâm Cô Dặn • Tình huống 3 yêu cầu kế hoạch GD (tr. 120)"
    ],
    [
      "tk-070", 4, "4.2", "hard", 1,
      "Theo giáo trình Giáo dục học (trang 120–122), hãy sắp xếp <strong>06 bước xây dựng kế hoạch giáo dục của lớp chủ nhiệm</strong> theo đúng trình tự khoa học!",
      [
        "(1) Phân tích, đánh giá tình hình, đặc điểm lớp học → (2) Xác định mục tiêu, chỉ tiêu cần đạt → (3) Xây dựng nội dung hoạt động giáo dục cụ thể → (4) Xây dựng các biện pháp, điều kiện thực hiện phù hợp → (5) Phân công lực lượng tham gia và thể hiện tiến độ thời gian thực hiện → (6) Định hướng kiểm tra, đánh giá và điều chỉnh việc thực hiện kế hoạch.",
        "(1) Xác định mục tiêu, chỉ tiêu thi đua → (2) Phân tích, đánh giá tình hình lớp học → (3) Phân công lực lượng tham gia → (4) Xây dựng nội dung hoạt động → (5) Xây dựng biện pháp thực hiện → (6) Kiểm tra, đánh giá kế hoạch.",
        "(1) Phân công cán bộ lớp phụ trách → (2) Xây dựng nội dung hoạt động → (3) Xác định mục tiêu cần đạt → (4) Phân tích tình hình lớp học → (5) Kiểm tra đánh giá → (6) Xây dựng biện pháp thực hiện.",
        "(1) Định hướng kiểm tra, đánh giá → (2) Phân tích, đánh giá tình hình lớp học → (3) Xác định mục tiêu → (4) Xây dựng biện pháp → (5) Xây dựng nội dung → (6) Phân công lực lượng và tiến độ."
      ],
      0,
      [
        "Chính xác (★ Áp dụng ngay mẹo loại trừ siêu tốc cô Kiều chỉ [00:33:46]): Ở 6 bước xây dựng kế hoạch GD, BƯỚC 1 LUÔN LÀ 'Phân tích, đánh giá tình hình, đặc điểm lớp học'! Sau đó: Mục tiêu/chỉ tiêu (B2) → Nội dung (B3) → Biện pháp/điều kiện (B4) → Phân công & tiến độ (B5) → Kiểm tra, đánh giá & điều chỉnh (B6).",
        "Sai ngay từ Bước 1: Không thể đặt mục tiêu, chỉ tiêu sát thực tế nếu chưa phân tích, đánh giá tình hình lớp học trước.",
        "Sai: Đặt Phân công lực lượng lên Bước 1 và đẩy Phân tích tình hình xuống Bước 4 là phi logic.",
        "Sai: Kiểm tra, đánh giá và điều chỉnh kế hoạch phải nằm ở Bước 6 cuối quy trình chứ không phải Bước 1."
      ],
      "<strong>★ Mẹo vàng loại trừ nhanh của cô Kiều cho câu sắp xếp 6 bước xây dựng kế hoạch GD (tr. 120–122):</strong><br/>Loại ngay mọi đáp án không bắt đầu bằng <strong>Bước 1: Phân tích, đánh giá tình hình, đặc điểm lớp học</strong>! Trình tự chuẩn 6 bước: <em>(1) Phân tích tình hình → (2) Mục tiêu, chỉ tiêu → (3) Nội dung → (4) Biện pháp, điều kiện → (5) Phân công & tiến độ → (6) Định hướng kiểm tra, đánh giá & điều chỉnh</em>.",
      "★ Mẹo cô dặn: 6 bước lập Kế hoạch GD → Bước 1 LUÔN LÀ 'Phân tích, đánh giá tình hình'! (Tình hình → Mục tiêu → Nội dung → Biện pháp → Phân công/tiến độ → KTĐG).",
      "★ Trọng tâm Cô Dặn • Sắp xếp 6 bước lập kế hoạch GD (tr. 120–122)"
    ],
    [
      "tk-071", 4, "4.2", "medium", 2,
      "Cho sơ đồ quy trình 6 bước xây dựng kế hoạch giáo dục của giáo viên chủ nhiệm lớp bị khuyết hai vị trí <strong>[ X ]</strong> và <strong>[ Y ]</strong>:<br/><strong>[ X ]</strong> → Bước 2: Xác định mục tiêu, chỉ tiêu cần đạt → Bước 3: Xây dựng nội dung hoạt động giáo dục cụ thể → <strong>[ Y ]</strong> → Bước 5: Phân công lực lượng tham gia, thể hiện tiến độ thực hiện → Bước 6: Định hướng kiểm tra, đánh giá và điều chỉnh kế hoạch.<br/>Hai bước <strong>[ X ]</strong> và <strong>[ Y ]</strong> lần lượt là:",
      [
        "[ X ]: Phân tích, đánh giá tình hình, đặc điểm lớp học (và các căn cứ) — [ Y ]: Xây dựng các biện pháp và điều kiện thực hiện phù hợp.",
        "[ X ]: Tổng kết bình xét thi đua cuối năm — [ Y ]: Bầu ban đại diện cha mẹ học sinh.",
        "[ X ]: Xây dựng các biện pháp thực hiện — [ Y ]: Phân tích, đánh giá tình hình, đặc điểm lớp học.",
        "[ X ]: Viết sáng kiến kinh nghiệm — [ Y ]: Xử lí kỉ luật học sinh vi phạm."
      ],
      0,
      [
        "Chính xác: Bước 1 [X] luôn là Phân tích, đánh giá tình hình thực tế lớp học; và ngay sau Bước 3 (Xây dựng nội dung) là Bước 4 [Y] Xây dựng các biện pháp, điều kiện thực hiện phù hợp cho các nội dung đó.",
        "Sai: Không thuộc tên 6 bước xây dựng kế hoạch giáo dục trong giáo trình.",
        "Sai vì tráo ngược vị trí của Bước 1 và Bước 4.",
        "Sai hoàn toàn nội dung quy trình lập kế hoạch chủ nhiệm."
      ],
      "Nắm chắc mạch logic nhân quả của <strong>6 bước xây dựng kế hoạch chủ nhiệm (tr. 120–122)</strong>: Biết <em>thực trạng ở đâu</em> (B1) → mới đặt <em>đích đến</em> (B2) → chọn <em>việc phải làm</em> (B3: Nội dung) → chọn <em>cách làm & nguồn lực</em> (B4: Biện pháp, điều kiện) → rõ <em>ai làm, khi nào xong</em> (B5: Phân công & tiến độ) → <em>đo lường, điều chỉnh</em> (B6).",
      "B1 = Phân tích tình hình • B2 = Mục tiêu • B3 = Nội dung • B4 = Biện pháp & điều kiện • B5 = Phân công & tiến độ • B6 = KTĐG & điều chỉnh.",
      "★ Trọng tâm Cô Dặn • 6 bước xây dựng kế hoạch GD (tr. 120–122)"
    ],
    [
      "tk-072", 4, "4.3", "easy", 1,
      "Theo giáo trình Giáo dục học (Mục 4.2.3, trang 124), quá trình phát triển của tập thể học sinh trải qua 3 giai đoạn (hình thành → phát triển → phát triển vững mạnh). <strong>Dấu hiệu đặc trưng cơ bản nhất</strong> cho thấy một tập thể lớp đã đạt đến <strong>giai đoạn phát triển vững mạnh (giai đoạn 3)</strong> là gì?",
      [
        "Dư luận tập thể lành mạnh được hình thành và củng cố ngày một vững chắc; tập thể có khả năng tự quản cao, mỗi thành viên tự giác nêu yêu cầu đạo đức với chính mình và với bạn bè.",
        "Tập thể lớp còn rời rạc, chưa hiểu nhau, mọi kỉ luật đều phải do giáo viên chủ nhiệm trực tiếp ra mệnh lệnh và giám sát từng việc nhỏ.",
        "Trong lớp mới chỉ xuất hiện một nhóm nhỏ vài cán bộ cốt cán bước đầu đồng tình ủng hộ yêu cầu của giáo viên chủ nhiệm, còn đa số thành viên vẫn thờ ơ.",
        "Trong lớp hình thành nhiều phe nhóm bè phái bao che khuyết điểm cho nhau để đối phó với giáo viên bộ môn."
      ],
      0,
      [
        "Chính xác (★ Mẹo trang 124 cô Kiều chỉ đích danh [00:34:16]): Giai đoạn tập thể VỮNG MẠNH gắn liền với từ khóa vàng: 'Dư luận tập thể lành mạnh được hình thành và củng cố vững chắc'!",
        "Đây là đặc trưng của Giai đoạn 1 (tập thể mới hình thành, còn bỡ ngỡ, rời rạc — GVCN phải đề ra yêu cầu trực tiếp).",
        "Đây là đặc trưng của Giai đoạn 2 (tập thể đang phát triển, đã có lực lượng cốt cán tích cực hỗ trợ GVCN).",
        "Đây là biểu hiện của nhóm tự phát tiêu cực / dư luận lệch lạc chứ không phải tập thể học sinh chân chính vững mạnh."
      ],
      "<strong>★ Đối chiếu 3 giai đoạn phát triển tập thể học sinh (trang 124) cô Kiều dặn thuộc kỹ:</strong><br/>• <strong>Giai đoạn 1 (Hình thành):</strong> Lớp mới tập hợp, chưa có cốt cán mạnh → GVCN trực tiếp nêu yêu cầu rõ ràng, dứt khoát.<br/>• <strong>Giai đoạn 2 (Phát triển):</strong> Đội ngũ cán bộ lớp/cốt cán đã hình thành, ủng hộ GVCN mở rộng ảnh hưởng ra toàn lớp.<br/>• <strong>Giai đoạn 3 (Phát triển vững mạnh):</strong> <strong>Dư luận tập thể lành mạnh được hình thành và củng cố vững chắc</strong>; tập thể tự quản, tự điều chỉnh từng cá nhân.",
      "★ Mẹo trang 124 cô dặn: Thấy 'Giai đoạn tập thể VỮNG MẠNH' → chọn ngay 'DƯ LUẬN TẬP THỂ LÀNH MẠNH được hình thành & củng cố vững chắc'!",
      "★ Trọng tâm Cô Dặn • 3 giai đoạn tập thể HS (tr. 124)"
    ],
    [
      "tk-073", 4, "4.3", "medium", 2,
      "Lớp 10B1 mới trúng tuyển vào trường được 2 tuần, các thành viên đến từ nhiều trường THCS khác nhau nên còn bỡ ngỡ, rời rạc, đội ngũ cán bộ lớp lâm thời chưa biết cách điều hành. Theo lí luận về <strong>3 giai đoạn phát triển tập thể học sinh</strong> (tr. 124), lớp 10B1 đang ở giai đoạn nào và chiến lược tác động phù hợp nhất của GVCN lúc này là gì?",
      [
        "Giai đoạn 1 (tập thể mới hình thành) — GVCN cần trực tiếp đề ra hệ thống nội quy, yêu cầu sư phạm rõ ràng, thống nhất, đồng thời tích cực quan sát phát hiện các nhân tố tích cực để bồi dưỡng đội ngũ cốt cán tự quản.",
        "Giai đoạn 3 (tập thể phát triển vững mạnh) — GVCN lùi hoàn toàn về sau để dư luận tập thể tự giải quyết mọi việc mà không cần hướng dẫn.",
        "Giai đoạn 2 (tập thể đang phát triển) — đội ngũ cốt cán đã hoàn toàn thành thạo nên không cần sự chỉ dẫn của GVCN.",
        "Giai đoạn suy thoái tập thể — GVCN cần áp dụng các biện pháp kỉ luật nặng ngay từ tuần đầu tiên."
      ],
      0,
      [
        "Chính xác: Đầu lớp 10 mới tập hợp là Giai đoạn 1 (hình thành); lúc này tập thể chưa thể tự quản ngay nên GVCN phải trực tiếp nêu yêu cầu làm điểm tựa tổ chức và song song phát hiện, bồi dưỡng hạt nhân cốt cán để đưa lớp tiến lên Giai đoạn 2.",
        "Sai: Lớp mới tập hợp 2 tuần chưa có dư luận tập thể vững chắc của Giai đoạn 3; buông tay lúc này lớp sẽ rối loạn.",
        "Sai: Đề bài nêu rõ cán bộ lớp lâm thời chưa biết điều hành nên chưa sang Giai đoạn 2.",
        "Sai: Bỡ ngỡ đầu cấp là quy luật tâm lí bình thường, không phải suy thoái tập thể."
      ],
      "Chiến lược sư phạm của GVCN phải <strong>thay đổi linh hoạt theo từng giai đoạn của tập thể (tr. 124)</strong>: ở <em>Giai đoạn 1</em> GVCN trực tiếp tổ chức, đặt yêu cầu và ươm mầm cốt cán; sang <em>Giai đoạn 2</em> dựa vào đội ngũ cốt cán; tới <em>Giai đoạn 3</em> phát huy tối đa sức mạnh tự quản và dư luận tập thể lành mạnh.",
      "GĐ 1 (mới lập): GVCN nêu yêu cầu trực tiếp & tìm cốt cán → GĐ 2: Dựa vào cốt cán → GĐ 3: Dư luận tập thể lành mạnh tự quản.",
      "★ Trọng tâm Cô Dặn • Biện pháp theo giai đoạn tập thể (tr. 124)"
    ],
    [
      "tk-074", 4, "4.3", "medium", 1,
      "Theo Mục 4.2.3 giáo trình (tr. 124–128), để <strong>xây dựng và phát triển tập thể học sinh lớp chủ nhiệm vững mạnh</strong>, giáo viên chủ nhiệm cần vận dụng đồng bộ những biện pháp cơ bản nào?",
      [
        "Tổ chức, kiện toàn bộ máy tự quản (mạng lưới cán bộ lớp) vững mạnh; xây dựng hệ thống viễn cảnh (gần, trung bình, xa); xây dựng truyền thống và dư luận tập thể lành mạnh; tổ chức các hoạt động chung phong phú gắn với rèn kỉ luật tự giác.",
        "Chỉ định một lớp trưởng duy nhất nắm toàn quyền suốt 3 năm học và hạn chế tổ chức hoạt động chung để tập trung giải đề trên giấy.",
        "Chia lớp thành các nhóm cạnh tranh gay gắt, khuyến khích các tổ bới móc lỗi của nhau để trừ điểm thi đua.",
        "Mọi công việc lớn nhỏ trong lớp đều do một mình giáo viên chủ nhiệm quyết định và trực tiếp thực hiện từ đầu đến cuối."
      ],
      0,
      [
        "Chính xác (Cô dặn nhớ tên các biện pháp xây dựng tập thể [00:34:16]): Kiện toàn mạng lưới tự quản vững mạnh + Hệ thống viễn cảnh phấn đấu + Xây dựng truyền thống & dư luận tập thể lành mạnh + Tổ chức hoạt động chung hấp dẫn & kỉ luật tự giác.",
        "Sai: Độc quyền cán bộ lớp và cắt bỏ hoạt động chung làm tập thể tê liệt, thiếu cơ hội rèn luyện lãnh đạo luân phiên.",
        "Sai: Cạnh tranh bới móc tiêu cực phá vỡ tình đoàn kết và làm méo mó dư luận tập thể.",
        "Sai: Bao biện làm thay khiến tập thể mãi dậm chân ở giai đoạn 1, không thể trưởng thành."
      ],
      "Hệ thống các biện pháp xây dựng tập thể học sinh trong giáo trình (tr. 124–128) gồm: (1) Xây dựng, bồi dưỡng <strong>mạng lưới tự quản/cốt cán lớp vững mạnh</strong>; (2) Thiết lập <strong>hệ thống mục tiêu – viễn cảnh</strong> (gần, trung bình, xa); (3) Bồi đắp <strong>truyền thống lớp và dư luận tập thể lành mạnh</strong>; (4) Tổ chức <strong>hoạt động tập thể đa dạng</strong> và rèn nền nếp kỉ luật tự giác.",
      "Biện pháp xây dựng tập thể (tr. 124–128): Mạng lưới tự quản vững mạnh + Hệ thống viễn cảnh + Truyền thống & dư luận lành mạnh + Hoạt động chung.",
      "★ Trọng tâm Cô Dặn • Xây dựng tập thể HS (tr. 124–128)"
    ],
    [
      "tk-075", 4, "4.4", "medium", 1,
      "Theo Mục 4.2 giáo trình Giáo dục học (tr. 117–141), công tác chủ nhiệm lớp ở nhà trường phổ thông bao gồm đầy đủ <strong>07 nội dung cốt lõi</strong> nào?",
      [
        "(1) Tìm hiểu học sinh lớp chủ nhiệm; (2) Xây dựng kế hoạch giáo dục của lớp; (3) Xây dựng và phát triển tập thể học sinh; (4) Tổ chức hoạt động học tập nâng cao chất lượng học tập; (5) Xây dựng môi trường giáo dục lành mạnh, thân thiện, dân chủ, an toàn; (6) Phối hợp các lực lượng giáo dục trong và ngoài nhà trường; (7) Đánh giá kết quả rèn luyện (giáo dục) của học sinh.",
        "(1) Soạn đề thi tốt nghiệp quốc gia; (2) Kiểm toán ngân sách trường; (3) Tuyển dụng nhân sự; (4) Sửa chữa điện nước; (5) Cấp bằng tốt nghiệp; (6) Thanh tra phòng giáo dục; (7) Kinh doanh căn-tin.",
        "Chỉ gồm 03 nội dung duy nhất là: Điểm danh chuyên cần đầu giờ, thu các khoản phí và ghi nhận xét học bạ cuối năm.",
        "Chỉ gồm 02 nội dung là: Giảng dạy môn chuyên môn của mình và xử phạt những học sinh vi phạm nội quy."
      ],
      0,
      [
        "Chính xác (Cô Kiều dặn vẽ sơ đồ tư duy nhớ đủ tên 7 nội dung công tác chủ nhiệm [00:35:57]): 4.2.1 Tìm hiểu HS → 4.2.2 Lập kế hoạch GD → 4.2.3 Xây dựng tập thể → 4.2.4 Tổ chức hoạt động học tập (và HĐGD toàn diện) → 4.2.5 Xây dựng môi trường GD → 4.2.6 Phối hợp lực lượng GD trong & ngoài trường → 4.2.7 Đánh giá KQ rèn luyện HS.",
        "Sai: Đây không phải nhiệm vụ hay nội dung công tác của giáo viên chủ nhiệm lớp.",
        "Sai: Thu hẹp công tác chủ nhiệm thành vài việc hành chính vụn vặt là sai hoàn toàn bản chất giáo dục toàn diện của GVCN.",
        "Sai: Bỏ sót toàn bộ các nội dung tìm hiểu HS, lập kế hoạch, xây dựng tập thể, môi trường, phối hợp và đánh giá."
      ],
      "<strong>Sơ đồ 7 nội dung công tác chủ nhiệm lớp (Mục 4.2, tr. 117–141) cô Kiều dặn vẽ mindmap học thuộc:</strong><br/>1. Tìm hiểu HS → 2. Xây dựng kế hoạch GD → 3. Xây dựng tập thể HS → 4. Tổ chức hoạt động học tập & HĐGD toàn diện → 5. Xây dựng môi trường GD an toàn, lành mạnh, dân chủ → 6. Phối hợp các lực lượng GD trong & ngoài nhà trường → 7. Đánh giá kết quả học tập, rèn luyện của HS.",
      "★ Mindmap 7 nội dung GVCN: Tìm hiểu HS → Kế hoạch → Tập thể → Học tập/HĐGD → Môi trường → Phối hợp trong & ngoài trường → Đánh giá.",
      "★ Trọng tâm Cô Dặn • 7 Nội dung công tác chủ nhiệm (tr. 117–141)"
    ],
    [
      "tk-076", 4, "4.4", "medium", 2,
      "Trong nội dung công tác chủ nhiệm về <strong>Tổ chức các hoạt động học tập nhằm phát triển nhận thức, trí tuệ và nâng cao chất lượng học tập cho học sinh</strong> (tr. 129–132), biện pháp nào dưới đây phù hợp và hiệu quả nhất đối với giáo viên chủ nhiệm?",
      [
        "Hình thành động cơ, thái độ học tập đúng đắn; hướng dẫn phương pháp tự học khoa học; tổ chức phong trào 'đôi bạn cùng tiến'/nhóm học tập hợp tác; và thường xuyên trao đổi với giáo viên bộ môn để kịp thời hỗ trợ học sinh yếu, bồi dưỡng học sinh năng khiếu.",
        "Yêu cầu học sinh chỉ tập trung học môn do chính giáo viên chủ nhiệm giảng dạy, còn các môn khác chỉ cần học đối phó qua điểm trung bình.",
        "Công khai xếp bảng thứ hạng từ cao xuống thấp dán ở cửa lớp mỗi tuần để gây sức ép tâm lí cho nhóm học sinh cuối lớp.",
        "Tự mình dạy kèm thay phần kiến thức chuyên môn của tất cả các môn học khác trong chương trình."
      ],
      0,
      [
        "Chính xác: Ghép đúng nội dung Tổ chức hoạt động học tập với hệ thống phương pháp/biện pháp chuẩn trong giáo trình (tr. 129–132): xây dựng động cơ + rèn phương pháp tự học + nhóm bạn hỗ trợ đồng đẳng + phối hợp chặt với GV bộ môn.",
        "Sai: Thiên vị môn mình dạy vi phạm chức năng quản lí – giáo dục toàn diện của GVCN.",
        "Sai: Bêu tên xếp hạng cực đoan gây mặc cảm, tổn thương tâm lí thay vì hỗ trợ phương pháp học.",
        "Sai: Một GVCN không thể dạy thay chuyên môn của mọi môn học khác mà phải phối hợp với đội ngũ GV bộ môn."
      ],
      "Ở mỗi nội dung trong 7 nội dung công tác chủ nhiệm, cô Kiều dặn nắm <strong>tên nội dung gắn với phương pháp thực hiện</strong>: với mảng <em>Tổ chức hoạt động học tập</em>, chìa khóa của GVCN là bồi dưỡng <strong>động cơ – nền nếp – phương pháp tự học</strong>, phát huy <strong>nhóm bạn cùng tiến</strong> và <strong>kết nối sát sao với từng giáo viên bộ môn</strong>.",
      "Tổ chức học tập lớp CN = Động cơ đúng + Phương pháp tự học + Đôi bạn cùng tiến + Phối hợp GV bộ môn.",
      "★ Trọng tâm Cô Dặn • 7 Nội dung & Phương pháp GVCN (tr. 129–132)"
    ],
    [
      "tk-077", 4, "4.4", "easy", 2,
      "Khi thực hiện nội dung thứ 5 của công tác chủ nhiệm — <strong>Xây dựng môi trường giáo dục lành mạnh, thân thiện, dân chủ, an toàn trong lớp học</strong> (tr. 133–135) — giáo viên chủ nhiệm cần chú trọng xây dựng đồng bộ hai phương diện nào?",
      [
        "Môi trường vật chất – sư phạm (lớp học xanh, sạch, đẹp, ngăn nắp, an toàn) và môi trường tâm lí – xã hội (bầu không khí tôn trọng, sẻ chia, dân chủ, đoàn kết, phòng chống bạo lực học đường cả trực tiếp lẫn trên không gian mạng).",
        "Chỉ cần trang trí phòng học thật đắt tiền mà không cần quan tâm đến các mối quan hệ ứng xử hay xung đột ngầm giữa học sinh.",
        "Xây dựng môi trường kiểm soát khắt khe bằng camera và hệ thống phạt tiền đối với mọi vi phạm nhỏ của học sinh.",
        "Chỉ chú ý bảo vệ an toàn trong giờ sinh hoạt lớp cuối tuần, còn các buổi học khác không thuộc phạm vi quan tâm của GVCN."
      ],
      0,
      [
        "Chính xác: Môi trường giáo dục lớp học (tr. 133–135) luôn bao gồm sự thống nhất giữa không gian vật chất an toàn – thẩm mĩ và môi trường văn hóa – tâm lí nhân ái, dân chủ, không bạo lực học đường.",
        "Sai: Bỏ qua môi trường tâm lí – xã hội dễ làm phát sinh bắt nạt, cô lập bạn bè, bạo lực học đường.",
        "Sai: Phạt tiền học sinh là sai quy định pháp luật và tạo bầu không khí căng thẳng, đối phó.",
        "Sai: Xây dựng môi trường lớp học an toàn, thân thiện là quá trình thường xuyên, liên tục hằng ngày."
      ],
      "Theo giáo trình (tr. 133–135), một môi trường lớp học hạnh phúc, an toàn đòi hỏi GVCN cùng học sinh kiến tạo cả <strong>môi trường vật chất xanh – sạch – đẹp – an toàn</strong> lẫn <strong>môi trường tâm lí – xã hội dân chủ, tôn trọng sự khác biệt, chủ động phòng ngừa bạo lực học đường</strong>.",
      "Môi trường lớp học = Môi trường vật chất (xanh, sạch, an toàn) + Môi trường tâm lí – xã hội (dân chủ, nhân ái, không bạo lực).",
      "★ Trọng tâm Cô Dặn • 7 Nội dung công tác chủ nhiệm (tr. 133–135)"
    ],
    [
      "tk-078", 4, "4.4", "medium", 1,
      "Trong nội dung thứ 6 của công tác chủ nhiệm mà giảng viên nêu ví dụ trực tiếp — <strong>Phối hợp các lực lượng giáo dục trong và ngoài nhà trường</strong> (tr. 135–138) — nhóm nào dưới đây phân định <strong>ĐÚNG</strong> hai nhóm lực lượng mà GVCN cần chủ động liên kết?",
      [
        "Lực lượng trong nhà trường gồm Ban Giám hiệu, giáo viên bộ môn, tổ chức Đoàn – Đội, bộ phận tư vấn tâm lí/y tế/giám thị; Lực lượng ngoài nhà trường gồm gia đình học sinh (Ban đại diện CMHS), chính quyền và các đoàn thể, tổ chức xã hội tại địa phương.",
        "Lực lượng trong nhà trường chỉ gồm một mình Hiệu trưởng; Lực lượng ngoài nhà trường chỉ gồm các trung tâm luyện thi tư nhân.",
        "Giáo viên bộ môn và Bí thư Đoàn trường được xếp vào nhóm lực lượng giáo dục bên ngoài nhà trường.",
        "Cha mẹ học sinh thuộc nhóm lực lượng hành chính biên chế bên trong tổ chuyên môn của nhà trường."
      ],
      0,
      [
        "Chính xác (Ví dụ nội dung số 6 cô Kiều nhắc trực tiếp [00:35:57]): GVCN phải biết huy động đồng bộ mạng lưới TRONG trường (BGH, GVBM, Đoàn – Đội, tư vấn tâm lí...) và NGOÀI trường (Gia đình/Ban đại diện CMHS, chính quyền, đoàn thể xã hội địa phương).",
        "Sai vì bỏ sót hầu hết các lực lượng sư phạm nòng cốt trong trường và gia đình, đoàn thể địa phương ngoài trường.",
        "Sai: Giáo viên bộ môn và Đoàn TNCS Hồ Chí Minh của trường là lực lượng giáo dục bên trong nhà trường.",
        "Sai: Gia đình / Cha mẹ học sinh là lực lượng giáo dục ngoài nhà trường phối hợp chặt chẽ với nhà trường."
      ],
      "Ở nội dung thứ 6 (<strong>Phối hợp các lực lượng giáo dục trong và ngoài nhà trường</strong>, tr. 135–138), GVCN giữ vai trò đầu mối kết nối trực tiếp ở quy mô lớp học thông qua trao đổi thường xuyên với GV bộ môn, phối hợp Đoàn – Đội, họp CMHS đổi mới theo chuyên đề, sổ liên lạc điện tử và gắn kết với cộng đồng địa phương.",
      "Nội dung 6 GVCN = Phối hợp TRONG trường (BGH, GVBM, Đoàn – Đội, Tư vấn) + NGOÀI trường (Gia đình/CMHS, Chính quyền, Đoàn thể XH).",
      "★ Trọng tâm Cô Dặn • Nội dung 6 Công tác chủ nhiệm (tr. 135–138)"
    ],
    [
      "tk-079", 4, "4.4", "easy", 2,
      "Khi thực hiện nội dung thứ 7 của công tác chủ nhiệm — <strong>Đánh giá kết quả rèn luyện của học sinh</strong> ở cấp THCS và THPT theo quy định hiện hành của Bộ GD&ĐT (Thông tư 22/2021/TT-BGDĐT, đối chiếu tr. 139–141) — kết quả rèn luyện của học sinh trong từng học kì và cả năm học được xếp theo 04 mức nào?",
      [
        "Tốt, Khá, Đạt, Chưa đạt.",
        "Giỏi, Tiên tiến, Trung bình, Yếu.",
        "Xuất sắc, Tốt, Trung bình, Kém.",
        "Hoàn thành xuất sắc, Hoàn thành tốt, Hoàn thành, Chưa hoàn thành."
      ],
      0,
      [
        "Chính xác: Theo Thông tư 22/2021/TT-BGDĐT áp dụng cho THCS và THPT, cả kết quả học tập lẫn kết quả rèn luyện đều đánh giá theo 4 mức thống nhất: Tốt – Khá – Đạt – Chưa đạt (thay cho tên gọi Hạnh kiểm Tốt – Khá – Trung bình – Yếu trước đây).",
        "Sai: Đây là các danh hiệu/mức cũ không còn dùng trong Thông tư 22/2021.",
        "Sai: Thông tư 22/2021 không dùng mức Trung bình, Kém cho xếp loại kết quả rèn luyện.",
        "Sai: Hệ mức Hoàn thành tốt / Hoàn thành / Chưa hoàn thành áp dụng ở cấp Tiểu học theo Thông tư 27/2020/TT-BGDĐT."
      ],
      "Trong nội dung thứ 7 của công tác chủ nhiệm (<strong>Đánh giá kết quả rèn luyện học sinh</strong>, tr. 139–141), GVCN tổ chức cho học sinh tự đánh giá, tập thể lớp góp ý dân chủ, tham khảo nhận xét của GV bộ môn và phụ huynh để xếp loại công bằng, công khai theo quy định của Bộ GD&ĐT (THCS & THPT theo TT 22/2021: <strong>Tốt, Khá, Đạt, Chưa đạt</strong>).",
      "Xếp loại kết quả rèn luyện THCS & THPT (TT 22/2021): 4 mức Tốt – Khá – Đạt – Chưa đạt.",
      "★ Trọng tâm Cô Dặn • Đánh giá KQ rèn luyện HS (tr. 139–141)"
    ],
    [
      "tk-080", 4, "3.5", "hard", 2,
      "Giờ sinh hoạt lớp 8A, em Nam bị mất chiếc máy tính bỏ túi và lớn tiếng khẳng định bạn Hùng ngồi cạnh lấy cắp vì thấy Hùng hay mượn máy của mình; Hùng đỏ mặt bật khóc phản ứng gay gắt làm cả lớp xôn xao. Vận dụng <strong>quy trình 5 bước xử lí tình huống sư phạm</strong> (tr. 109), hành động hợp lí nhất của GVCN ở <strong>giai đoạn mở đầu và lựa chọn phương án tối ưu</strong> là gì?",
      [
        "Bình tĩnh trấn an cả hai em và ổn định lớp để giữ thể diện cho học sinh; thu thập, xác minh khách quan các dữ kiện liên quan (thời điểm mất, vị trí để máy...) trước khi kết luận, tuyệt đối không quy chụp Hùng trước tập thể khi chưa có căn cứ xác thực.",
        "Yêu cầu Hùng lập tức mở cặp sách cho cả lớp lục soát công khai ngay tại chỗ để nhanh chóng tìm ra chiếc máy tính.",
        "Phạt cả hai em Nam và Hùng đứng úp mặt vào bảng vì làm mất trật tự giờ sinh hoạt lớp.",
        "Bỏ qua sự việc để tiếp tục đọc điểm thi đua tuần vì cho rằng chuyện mất đồ dùng cá nhân học sinh phải tự chịu."
      ],
      0,
      [
        "Chính xác: Tuân thủ đúng Bước 1–3 quy trình xử lí tình huống (tr. 109) kết hợp nguyên tắc tôn trọng nhân cách học sinh: tách nhiệt cảm xúc, phân tích kiểm chứng dữ kiện khách quan, bảo vệ danh dự học sinh khi chưa rõ sự thật.",
        "Sai: Lục soát cặp công khai trước lớp xâm phạm danh dự, nhân phẩm học sinh và để lại sang chấn tâm lí nặng nề nếu em bị oan.",
        "Sai: Xử phạt áp đặt khi chưa tìm hiểu nguyên nhân và chưa giải quyết mâu thuẫn gốc rễ.",
        "Sai: Thờ ơ bỏ mặc khiến nghi kị, xung đột bạn bè âm ỉ phá vỡ đoàn kết tập thể lớp."
      ],
      "Khi xử lí tình huống xung đột/mất đồ trong lớp chủ nhiệm theo <strong>quy trình 5 bước (tr. 109)</strong>, bước đầu tiên luôn là bình tĩnh kiểm soát cảm xúc, <strong>thu thập và phân tích khách quan dữ kiện</strong>, biểu đạt đúng vấn đề sư phạm (vừa tìm rõ sự việc, vừa giữ gìn tự trọng và tình bạn của học sinh), từ đó chọn phương án khéo léo, nhân văn nhất.",
      "Tình huống nghi mất đồ trên lớp: Bình tĩnh hạ nhiệt + Bảo vệ danh dự HS (không lục cặp công khai!) + Xác minh dữ kiện khách quan.",
      "★ Trọng tâm Cô Dặn • Xử lí tình huống GVCN 5 bước (tr. 109)"
    ],

    // =========================================================================
    // CHƯƠNG 5: HOẠT ĐỘNG TRẢI NGHIỆM, HƯỚNG NGHIỆP (20 CÂU: tk-081 .. tk-100)
    // =========================================================================
    [
      "tk-081", 5, "5.1", "easy", 1,
      "Điền chuỗi từ khóa <strong>nguyên văn chính xác</strong> theo giáo trình Giáo dục học (Mục 5.1, trang 144) vào chỗ trống sau:<br/><em>“Trải nghiệm (experience) là <strong>(....................)</strong> về một sự vật hay sự kiện nào đó; qua đó cá nhân thu nhận được kinh nghiệm sống và sự trưởng thành.”</em>",
      [
        "trải qua, làm qua, cảm nhận, tích lũy, chiêm nghiệm",
        "nghe giảng, ghi chép, học thuộc lòng, tái hiện nguyên xi",
        "quan sát từ xa, sao chép mẫu có sẵn, làm theo mệnh lệnh",
        "đọc sách lí thuyết, giải bài tập trên giấy, thi lấy điểm số"
      ],
      0,
      [
        "Chính xác (★ Định nghĩa Chương 5 cô dặn học thuộc vì rất dễ ra điền khuyết [00:37:06] tr. 144): 'Trải nghiệm là trải qua, làm qua, cảm nhận, tích lũy, chiêm nghiệm... về một sự vật hay sự kiện nào đó'.",
        "Sai: Nghe giảng, học thuộc lòng thụ động không phải là bản chất của trải nghiệm.",
        "Sai: Sao chép theo mệnh lệnh thiếu sự cảm nhận và chiêm nghiệm chủ quan của người học.",
        "Sai: Chỉ đọc lí thuyết và giải bài trên giấy chưa tạo thành chu trình trải nghiệm thực tiễn."
      ],
      "<strong>★ Câu định nghĩa mở đầu Chương 5 dễ ra Điền khuyết (tr. 144):</strong><br/><em>“Trải nghiệm (experience) là <strong>trải qua, làm qua, cảm nhận, tích lũy, chiêm nghiệm</strong>... về một sự vật hay sự kiện nào đó”</em> — tức cá nhân phải trực tiếp dấn thân hành động, rung động cảm xúc và suy ngẫm đúc kết thành kinh nghiệm của riêng mình.",
      "★ Điền khuyết tr. 144: Trải nghiệm = TRẢI QUA, LÀM QUA, CẢM NHẬN, TÍCH LŨY, CHIÊM NGHIỆM.",
      "★ Trọng tâm Cô Dặn • Điền khuyết Khái niệm HĐTN (tr. 144)"
    ],
    [
      "tk-082", 5, "5.1", "hard", 1,
      "Điền cặp cụm từ <strong>nguyên văn chuẩn Chương trình GDPT 2018 & Giáo trình Giáo dục học</strong> (trang 145) vào định nghĩa <strong>Hoạt động trải nghiệm</strong> dưới đây:<br/><em>“Hoạt động trải nghiệm là hoạt động giáo dục do nhà giáo dục <strong>(1)....................</strong>, tạo cơ hội cho học sinh tiếp cận thực tế, thể nghiệm các cảm xúc tích cực, khai thác những kinh nghiệm đã có và huy động tổng hợp kiến thức, kĩ năng của các môn học để thực hiện những nhiệm vụ được giao hoặc giải quyết những vấn đề của thực tiễn đời sống...; thông qua đó, <strong>(2)....................</strong> góp phần phát huy tiềm năng sáng tạo và khả năng thích ứng với cuộc sống, môi trường và nghề nghiệp tương lai.”</em>",
      [
        "(1) định hướng, thiết kế và hướng dẫn thực hiện — (2) chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới",
        "(1) làm thay toàn bộ kịch bản từ đầu đến cuối — (2) ghi nhớ thuộc lòng toàn bộ các định lí khoa học trừu tượng",
        "(1) buông lỏng cho học sinh tự phát tổ chức ngoài giờ — (2) xếp loại thứ hạng học lực văn hóa cuối năm học",
        "(1) truyền thụ một chiều bằng phương pháp thuyết giảng — (2) sao chép nguyên mẫu thao tác của người lớn"
      ],
      0,
      [
        "Chính xác (★ Trọng tâm Ưu tiên 1 cô Kiều dặn học thuộc để điền khuyết [00:37:06] tr. 145): Vế (1) khẳng định vai trò nhà giáo dục là 'định hướng, thiết kế và hướng dẫn thực hiện'; vế (2) khẳng định cơ chế kết tinh ở học sinh là 'chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới'.",
        "Sai: Nhà giáo dục không làm thay kịch bản và HĐTN không nhằm học thuộc lòng định lí trừu tượng.",
        "Sai: HĐTN là hoạt động giáo dục bắt buộc có định hướng sư phạm chứ không phải tự phát ngoài giờ.",
        "Sai: Thuyết giảng một chiều và sao chép máy móc trái ngược hoàn toàn với bản chất HĐTN."
      ],
      "<strong>★ Định nghĩa chuẩn Hoạt động trải nghiệm bắt buộc thuộc từ khóa (tr. 145):</strong><br/>• Vai trò nhà giáo dục: <strong>định hướng, thiết kế và hướng dẫn thực hiện</strong>;<br/>• Hoạt động của HS: <strong>tiếp cận thực tế, thể nghiệm các cảm xúc tích cực, khai thác những kinh nghiệm đã có và huy động tổng hợp kiến thức, kĩ năng của các môn học</strong>;<br/>• Kết quả chuyển hóa: <strong>chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới</strong>.",
      "★ Điền khuyết HĐTN (tr. 145): Nhà GD [định hướng, thiết kế & hướng dẫn thực hiện] → HS [tiếp cận thực tế, thể nghiệm cảm xúc tích cực...] → [chuyển hóa kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới].",
      "★ Trọng tâm Cô Dặn • Điền khuyết Khái niệm HĐTN (tr. 145)"
    ],
    [
      "tk-083", 5, "5.1", "medium", 2,
      "Hoàn thành đoạn trích mô tả cơ chế tâm lí – sư phạm của <strong>phương thức giáo dục qua trải nghiệm</strong> trong giáo trình (trang 145):<br/><em>“...nhằm huy động <strong>(1)....................</strong>, tạo cơ hội cho học sinh tiếp xúc (thông qua các giác quan), thực hiện thao tác (thực hành, thử nghiệm, luyện tập...) với đối tượng/nhiệm vụ học tập; khuyến khích học sinh <strong>(2)....................</strong> cho bản thân những kinh nghiệm mới; qua đó hình thành kiến thức, kĩ năng và thái độ, giá trị mới.”</em>",
      [
        "(1) kinh nghiệm sẵn có — (2) suy ngẫm, hình thành xúc cảm và đúc kết",
        "(1) nguồn kinh phí tài trợ — (2) học vẹt theo văn mẫu có sẵn",
        "(1) áp lực điểm số thi cử — (2) bắt chước thụ động không cần phản tư",
        "(1) mệnh lệnh kỉ luật — (2) ghi chép nguyên văn lời giảng của thầy cô"
      ],
      0,
      [
        "Chính xác: Chu trình 5 pha trải nghiệm ở trang 145 đi từ (1) huy động 'kinh nghiệm sẵn có' → tiếp xúc giác quan → thực hiện thao tác hành động → (2) 'suy ngẫm, hình thành xúc cảm và đúc kết' thành kinh nghiệm, giá trị mới.",
        "Sai: Không liên quan đến kinh phí hay học vẹt văn mẫu.",
        "Sai: Thiếu khâu phản tư/suy ngẫm thì hành động chỉ là va chạm cơ học chứ chưa thành trải nghiệm giáo dục.",
        "Sai: Ghi chép lời giảng một chiều không phải cơ chế học qua trải nghiệm."
      ],
      "Theo trang 145 giáo trình, một hoạt động chỉ thực sự trở thành <strong>trải nghiệm có giá trị giáo dục</strong> khi dẫn dắt học sinh đi trọn chu trình: đánh thức <strong>kinh nghiệm sẵn có</strong> → <strong>tiếp xúc giác quan</strong> → <strong>thao tác thực hành</strong> → <strong>suy ngẫm (phản tư), hình thành xúc cảm và đúc kết</strong> giá trị mới.",
      "Chu trình trải nghiệm tr. 145: Kinh nghiệm sẵn có → Tiếp xúc giác quan → Thao tác → Suy ngẫm, xúc cảm & đúc kết!",
      "★ Trọng tâm Cô Dặn • Điền khuyết Cơ chế trải nghiệm (tr. 145)"
    ],
    [
      "tk-084", 5, "5.2", "easy", 1,
      "Theo Chương trình Hoạt động trải nghiệm và Hoạt động trải nghiệm, hướng nghiệp (giáo trình trang 147–149 — chi tiết <em>“đáp án cứng”</em> giảng viên nhấn mạnh nhiều lần), nội dung chương trình được cấu trúc thành <strong>04 mạch nội dung chính</strong> nào?",
      [
        "(1) Hoạt động hướng vào bản thân; (2) Hoạt động hướng đến xã hội; (3) Hoạt động hướng đến tự nhiên; (4) Hoạt động hướng nghiệp.",
        "(1) Hoạt động nhận thức văn hóa; (2) Hoạt động thể dục thể thao; (3) Hoạt động vui chơi giải trí; (4) Hoạt động thi học sinh giỏi.",
        "(1) Sinh hoạt dưới cờ; (2) Sinh hoạt lớp; (3) Hoạt động giáo dục theo chủ đề; (4) Hoạt động câu lạc bộ.",
        "(1) Phương thức khám phá; (2) Phương thức thể nghiệm, tương tác; (3) Phương thức cống hiến; (4) Phương thức nghiên cứu."
      ],
      0,
      [
        "Chính xác (★ Đáp án cứng cô Kiều nhắc đi nhắc lại [00:37:13]): Nội dung HĐTN gồm đúng 4 MẠCH NỘI DUNG: Hướng vào bản thân • Hướng đến xã hội • Hướng đến tự nhiên • Hướng nghiệp!",
        "Sai: Đây không phải tên 4 mạch nội dung trong Chương trình HĐTN 2018.",
        "Bẫy rất dễ nhầm! Sinh hoạt dưới cờ, Sinh hoạt lớp, HĐGD theo chủ đề, CLB là 4 LOẠI HÌNH TỔ CHỨC (Mục 5.3.1), không phải 4 mạch nội dung!",
        "Bẫy rất dễ nhầm! Khám phá, Thể nghiệm tương tác, Cống hiến, Nghiên cứu là 4 NHÓM PHƯƠNG THỨC TỔ CHỨC (Mục 5.3.2), không phải 4 mạch nội dung!"
      ],
      "<strong>Phân biệt 3 bộ số 4 kinh điển của Chương 5 để không bao giờ chọn nhầm:</strong><br/>• <strong>4 MẠCH NỘI DUNG:</strong> <em>Hướng vào bản thân – Hướng đến xã hội – Hướng đến tự nhiên – Hướng nghiệp</em>.<br/>• <strong>4 LOẠI HÌNH TỔ CHỨC:</strong> <em>Sinh hoạt dưới cờ – Sinh hoạt lớp – HĐGD theo chủ đề – Câu lạc bộ</em>.<br/>• <strong>4 NHÓM PHƯƠNG THỨC:</strong> <em>Thể nghiệm, tương tác – Khám phá – Cống hiến – Nghiên cứu</em>.",
      "★ Đáp án cứng cô dặn: 4 MẠCH NỘI DUNG HĐTN = Bản thân + Xã hội + Tự nhiên + Hướng nghiệp (đừng nhầm với 4 Loại hình hay 4 Phương thức!).",
      "★ Trọng tâm Cô Dặn • 4 Mạch nội dung HĐTN (tr. 147–149)"
    ],
    [
      "tk-085", 5, "5.2", "medium", 2,
      "Theo Bảng phân bổ tỷ trọng thời lượng 04 mạch nội dung Hoạt động trải nghiệm, hướng nghiệp ở 3 cấp học (trang 149), cặp số liệu và quy luật nào sau đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Ở cấp Tiểu học tỷ trọng 4 mạch (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp) lần lượt là 60% – 20% – 10% – 10%; THCS là 40% – 25% – 15% – 20%; THPT là 30% – 25% – 15% – 30%.",
        "Ở cả ba cấp Tiểu học, THCS và THPT, mạch Hoạt động hướng vào bản thân đều chiếm 60% và mạch Hướng nghiệp đều chiếm 10%.",
        "Ở cấp THPT, mạch Hoạt động hướng đến tự nhiên chiếm tỷ trọng cao nhất là 40%, còn mạch Hướng nghiệp chỉ chiếm 15%.",
        "Tiểu nội dung 'Hoạt động chăm sóc gia đình' được xếp vào mạch Hoạt động hướng vào bản thân ở cả ba cấp học."
      ],
      0,
      [
        "Chính xác: Khớp 100% Bảng 5.1 trang 149 giáo trình: Tiểu học (60–20–10–10), THCS (40–25–15–20), THPT (30–25–15–30).",
        "Sai: Tỷ trọng biến đổi mạnh giữa 3 cấp học (Hướng vào bản thân giảm 60% → 40% → 30%; Hướng nghiệp tăng 10% → 20% → 30%).",
        "Sai: Ở THPT, Hướng đến tự nhiên chỉ chiếm 15%, còn Hướng vào bản thân và Hướng nghiệp cùng chiếm cao nhất là 30%.",
        "Sai bẫy kinh điển: 'Chăm sóc gia đình' thuộc mạch Hoạt động HƯỚNG ĐẾN XÃ HỘI (cùng Xây dựng nhà trường & Xây dựng cộng đồng), không thuộc mạch Hướng vào bản thân!"
      ],
      "Ghi nhớ bảng tỷ trọng <strong>4 mạch nội dung HĐTN</strong> (tr. 149) nối liền Chương trình tổng thể & Chương trình HĐTN:<br/>• <strong>Tiểu học:</strong> <code>60% – 20% – 10% – 10%</code><br/>• <strong>THCS:</strong> <code>40% – 25% – 15% – 20%</code><br/>• <strong>THPT:</strong> <code>30% – 25% – 15% – 30%</code>.",
      "Công thức nhớ 3 dòng tỷ trọng HĐTN: TH (60-20-10-10) • THCS (40-25-15-20) • THPT (30-25-15-30).",
      "★ Trọng tâm Cô Dặn • Bảng tỷ trọng 4 mạch HĐTN (tr. 149)"
    ],
    [
      "tk-086", 5, "5.3", "easy", 1,
      "Theo Mục 5.3 giáo trình Giáo dục học (tr. 150–158 — mục giảng viên dặn vẽ sơ đồ tư duy học kỹ), <strong>Hình thức (Phương thức) thể nghiệm, tương tác</strong> bao gồm <strong>04 phương pháp/hình thức tổ chức cụ thể</strong> nào?",
      [
        "(1) Tọa đàm, hội nghị, hội thảo chuyên đề; (2) Diễn đàn, giao lưu; (3) Tổ chức trò chơi; (4) Sân khấu tương tác.",
        "(1) Tham quan; (2) Cắm trại; (3) Thực địa; (4) Dã ngoại sinh thái.",
        "(1) Hoạt động tình nguyện; (2) Hoạt động nhân đạo; (3) Lao động công ích; (4) Tuyên truyền cộng đồng.",
        "(1) Khảo sát, điều tra; (2) Đề tài nghiên cứu khoa học của học sinh; (3) Tổ chức dự án; (4) Sáng tạo công nghệ."
      ],
      0,
      [
        "Chính xác (★ Đúng 4 phương pháp cô Kiều liệt kê ở trang 7 tài liệu ôn tập [00:37:41]): Hình thức thể nghiệm, tương tác gồm 4 phương pháp: Hội thảo/hội nghị/tọa đàm • Diễn đàn/giao lưu • Trò chơi • Sân khấu tương tác!",
        "Đây là các hoạt động thuộc Hình thức (Phương thức) KHÁM PHÁ (tr. 158–160).",
        "Đây là các hoạt động thuộc Hình thức (Phương thức) CỐNG HIẾN (tr. 160–163).",
        "Đây là các hoạt động thuộc Hình thức (Phương thức) NGHIÊN CỨU (tr. 164–168)."
      ],
      "<strong>Mindmap Mục 5.3 cô Kiều dặn bắt buộc thuộc hết:</strong><br/>1. <strong>Thể nghiệm, tương tác (4 PP):</strong> <em>Hội thảo (tọa đàm) • Diễn đàn (giao lưu) • Trò chơi • Sân khấu tương tác</em>.<br/>2. <strong>Khám phá:</strong> <em>Tham quan, thực địa, cắm trại, dã ngoại</em>.<br/>3. <strong>Cống hiến:</strong> <em>Tình nguyện, nhân đạo, lao động công ích, tuyên truyền</em>.<br/>4. <strong>Nghiên cứu:</strong> <em>Khảo sát điều tra, NCKH của học sinh, tổ chức dự án, sáng tạo KHKT</em>.",
      "★ 4 PP của Hình thức THỂ NGHIỆM, TƯƠNG TÁC cô dặn: Hội thảo + Diễn đàn + Trò chơi + Sân khấu tương tác.",
      "★ Trọng tâm Cô Dặn • Mindmap Mục 5.3 HĐTN (tr. 150–158)"
    ],
    [
      "tk-087", 5, "5.3", "hard", 1,
      "Cùng đưa học sinh khối 10 đến Khu di tích lịch sử Địa đạo Củ Chi trong một buổi ngoại khóa:<br/>• <strong>Đoàn lớp 10A</strong> được hướng dẫn đi <strong>quan sát hệ thống hầm hào, nghe thuyết minh và ghi chép tư liệu</strong> để tìm hiểu truyền thống đấu tranh của cha ông;<br/>• <strong>Đoàn lớp 10B</strong> được phân công dụng cụ trực tiếp <strong>quét dọn lá khô, thu gom rác thải và chăm sóc bồn cây xanh</strong> xung quanh đền tưởng niệm để làm đẹp cảnh quan chung.<br/>Áp dụng mẹo <em>“đọc kỹ động từ và mục đích hoạt động”</em> giảng viên đã dặn, hãy xác định đúng phương pháp và nhóm hình thức tổ chức của lớp 10A và lớp 10B!",
      [
        "Lớp 10A: Tham quan (thuộc Hình thức Khám phá) — Lớp 10B: Lao động công ích (thuộc Hình thức Cống hiến).",
        "Cả lớp 10A và lớp 10B đều là Tham quan (thuộc Hình thức Khám phá) vì cùng đi đến Khu di tích Địa đạo Củ Chi.",
        "Lớp 10A: Diễn đàn (thuộc Hình thức Thể nghiệm, tương tác) — Lớp 10B: Tổ chức dự án (thuộc Hình thức Nghiên cứu).",
        "Lớp 10A: Lao động công ích (thuộc Hình thức Cống hiến) — Lớp 10B: Tham quan (thuộc Hình thức Khám phá)."
      ],
      0,
      [
        "Chính xác (★ Tình huống mẫu cô Kiều dặn ở trang 2 & trang 7 tài liệu ôn tập): Không nhìn tên địa điểm mà phải đọc ĐỘNG TỪ / MỤC ĐÍCH! Đưa HS đến để 'nhìn, quan sát, tìm hiểu cái mới' = Tham quan (Khám phá); đưa HS đến để 'làm sạch, dọn vệ sinh, đóng góp sức lực vì cộng đồng' = Lao động công ích (Cống hiến)!",
        "Sai bẫy địa điểm! Cùng đến một địa điểm nhưng mục đích hoạt động khác nhau thì thuộc hai phương thức hoàn toàn khác nhau.",
        "Sai: Không có hoạt động tranh biện diễn đàn hay triển khai dự án nghiên cứu trong mô tả trên.",
        "Sai vì tráo ngược hoàn toàn hoạt động của lớp 10A và lớp 10B."
      ],
      "<strong>★ Mẹo giải tình huống Chương 5 của cô Kiều:</strong> Đừng bị đánh lừa bởi danh từ chỉ địa điểm (công viên, bảo tàng, khu di tích, bờ biển...), hãy gạch chân ngay <strong>động từ hành động chính</strong>:<br/>• Đến đó để <em>“nhìn / quan sát / tìm hiểu”</em> → <strong>Tham quan, thực địa (Hình thức Khám phá)</strong>;<br/>• Đến đó để <em>“làm / dọn dẹp / trồng cây / giúp đỡ cộng đồng”</em> → <strong>Lao động công ích, tình nguyện (Hình thức Cống hiến)</strong>.",
      "★ Mẹo động từ cô dặn: Đến đó để NHÌN/TÌM HIỂU = Tham quan (Khám phá) • Đến đó để LÀM/PHỤC VỤ CỘNG ĐỒNG = Lao động công ích (Cống hiến)!",
      "★ Trọng tâm Cô Dặn • Bẫy động từ tình huống Mục 5.3 (tr. 158–163)"
    ],
    [
      "tk-088", 5, "5.3", "hard", 2,
      "Ba nhóm học sinh trường THPT thực hiện ba hoạt động gắn với chủ đề bảo vệ sông Sài Gòn:<br/>• <strong>Nhóm 1:</strong> Ra quân vớt rác nhựa ven bờ kè và phát tờ rơi vận động người dân không xả rác xuống sông;<br/>• <strong>Nhóm 2:</strong> Tổ chức vở kịch ngắn dừng ở cao trào một hộ dân lén đổ nước thải ra kênh, rồi mời khán giả bên dưới lên sân khấu nhập vai thuyết phục hộ dân đó;<br/>• <strong>Nhóm 3:</strong> Thu mẫu nước ở 3 điểm cống, đo chỉ số pH – độ đục trong phòng thí nghiệm và viết báo cáo đề xuất giải pháp lọc sinh học.<br/>Ba hoạt động của Nhóm 1, Nhóm 2, Nhóm 3 lần lượt thuộc <strong>nhóm hình thức (phương thức) tổ chức HĐTN</strong> nào?",
      [
        "Nhóm 1: Hình thức Cống hiến — Nhóm 2: Hình thức Thể nghiệm, tương tác — Nhóm 3: Hình thức Nghiên cứu.",
        "Nhóm 1: Hình thức Khám phá — Nhóm 2: Hình thức Nghiên cứu — Nhóm 3: Hình thức Cống hiến.",
        "Nhóm 1: Hình thức Thể nghiệm, tương tác — Nhóm 2: Hình thức Khám phá — Nhóm 3: Hình thức Nghiên cứu.",
        "Cả ba nhóm đều thuộc Hình thức Khám phá vì cùng lấy chủ đề dòng sông tại địa phương."
      ],
      0,
      [
        "Chính xác: Nhóm 1 (lao động công ích + tuyên truyền cộng đồng) = Cống hiến; Nhóm 2 (sân khấu tương tác) = Thể nghiệm, tương tác; Nhóm 3 (khảo sát thực nghiệm + đề tài NCKH/dự án) = Nghiên cứu.",
        "Sai cả 3 vị trí ghép nối.",
        "Sai vị trí của Nhóm 1 và Nhóm 2.",
        "Sai: Cùng một chủ đề nhưng phương thức tác động của 3 nhóm thuộc 3 nhóm hình thức khác nhau trong Mục 5.3."
      ],
      "Ghép nhanh động từ vào <strong>4 hình thức Mục 5.3</strong>: <em>Vớt rác, tuyên truyền vì lợi ích cộng đồng</em> → <strong>Cống hiến</strong>; <em>Diễn kịch mở tương tác khán giả</em> → <strong>Thể nghiệm, tương tác</strong>; <em>Lấy mẫu đo đạc thực nghiệm, viết báo cáo giải pháp</em> → <strong>Nghiên cứu</strong>; <em>Đi thực địa quan sát cảnh quan</em> → <strong>Khám phá</strong>.",
      "Lao động công ích/tuyên truyền = Cống hiến • Kịch mở nhập vai = Thể nghiệm tương tác • Đo đạc thực nghiệm/dự án = Nghiên cứu.",
      "★ Trọng tâm Cô Dặn • Phân loại 4 hình thức Mục 5.3 (tr. 150–168)"
    ],
    [
      "tk-089", 5, "5.3", "medium", 1,
      "Theo giáo trình Giáo dục học (trang 151–153 — chi tiết giảng viên dặn học kỹ trong Mục 5.3), khi tổ chức phương pháp <strong>Hội thảo chuyên đề</strong> hoặc <strong>Diễn đàn</strong> cho học sinh, <strong>người chủ trì (người điều khiển)</strong> cần đáp ứng những yêu cầu cốt lõi nào?",
      [
        "Nắm vững chủ đề và mục tiêu; có khả năng giao tiếp ứng xử linh hoạt, khéo léo dẫn dắt – đặt câu hỏi gợi mở để khích lệ mọi học sinh mạnh dạn, tự nguyện bày tỏ và tranh luận đa chiều; biết lắng nghe, tôn trọng ý kiến khác biệt và đúc kết tổng hợp vấn đề.",
        "Độc thoại trình bày ý kiến cá nhân suốt buổi từ đầu đến cuối để học sinh bên dưới chỉ việc ngồi nghe và chép lại.",
        "Áp đặt ngay quan điểm đúng – sai của mình từ phút mở đầu và cắt ngang mọi ý kiến phản biện trái chiều của học sinh.",
        "Phó mặc hoàn toàn cho buổi thảo luận tự trôi đi sang các chủ đề ngoài lề mà không cần điều tiết thời gian hay tổng kết thông điệp."
      ],
      0,
      [
        "Chính xác (★ Chi tiết cô Kiều dặn riêng ở trang 7 tài liệu ôn tập [00:37:41] & tr. 151–153 giáo trình): Người chủ trì/điều khiển hội thảo, diễn đàn phải nắm chắc chủ đề, có khả năng ứng xử tốt, khéo léo dẫn dắt khơi gợi sự mạnh dạn tự nguyện tham gia (kết hợp mời các nhóm), tôn trọng đa chiều và biết tổng kết đúc kết!",
        "Sai: Độc thoại một chiều biến diễn đàn/hội thảo thành bài thuyết giảng thụ động, mất hẳn tính tương tác.",
        "Sai: Cắt ngang, áp đặt làm học sinh e ngại khép mình, phá hỏng bầu không khí dân chủ cởi mở của diễn đàn.",
        "Sai: Thiếu điều tiết trọng tâm và tổng kết sẽ khiến buổi hội thảo/diễn đàn lan man, không đọng lại giá trị giáo dục."
      ],
      "Theo trang 151–153 giáo trình, thành công của buổi <strong>Hội thảo hoặc Diễn đàn</strong> phụ thuộc rất lớn vào <strong>người chủ trì (điều khiển)</strong>: phải là người có uy tín, nắm chắc nội dung, <strong>ứng xử sư phạm khéo léo, tạo không khí dân chủ thân thiện</strong> để khơi gợi học sinh tự nguyện phát biểu – tranh biện sôi nổi, xử lí tinh tế các tình huống bất ngờ (có sự hỗ trợ định hướng của cố vấn/GV) và chốt lại thông điệp cốt lõi.",
      "★ Yêu cầu người chủ trì hội thảo/diễn đàn (tr. 151–153): Nắm chắc chủ đề + Ứng xử khéo léo + Gợi mở khích lệ tự nguyện tranh luận dân chủ + Lắng nghe & đúc kết thông điệp.",
      "★ Trọng tâm Cô Dặn • Yêu cầu người chủ trì Mục 5.3 (tr. 151–153)"
    ],
    [
      "tk-090", 5, "5.3", "medium", 2,
      "Theo giáo trình Giáo dục học (trang 155–156), khi điều hành phương pháp <strong>Tổ chức trò chơi</strong> trong Hoạt động trải nghiệm, <strong>người quản trò (người điều khiển trò chơi)</strong> cần tuân thủ những yêu cầu kĩ thuật nào để cuộc chơi vừa hào hứng vừa đạt mục tiêu giáo dục?",
      [
        "Chọn vị trí đứng hợp lí để mọi học sinh đều nhìn – nghe rõ khẩu lệnh và bao quát được toàn cuộc chơi; phổ biến tên, ý nghĩa, luật chơi ngắn gọn dễ hiểu; tổ chức chơi thử (nháp) 1–2 lần; điều khiển công tâm, cổ vũ sôi nổi, đảm bảo an toàn và hướng dẫn học sinh rút ra bài học sau cuộc chơi.",
        "Đứng khuất ở một góc lớp, giải thích luật chơi thật dài dòng phức tạp rồi tính điểm phạt thật nặng ngay từ lần đầu tiên mà không cho chơi thử.",
        "Thay đổi luật chơi tùy hứng giữa chừng để thiên vị đội có học sinh giỏi giành chiến thắng.",
        "Chỉ tổ chức cho học sinh chơi lấy tiếng cười ồn ào rồi giải tán ngay mà không cần nhận xét hay đúc kết ý nghĩa giáo dục."
      ],
      0,
      [
        "Chính xác: Khớp trọn vẹn các yêu cầu đối với quản trò ở trang 155–156 giáo trình: vị trí đứng bao quát hai chiều (HS nhìn/nghe rõ mình – mình quan sát hết HS), phổ biến luật gọn hấp dẫn, cho chơi nháp, cầm cân nảy mực công tâm, an toàn và đúc kết bài học trải nghiệm.",
        "Sai: Đứng khuất mất khả năng bao quát; phổ biến dài dòng làm nguội hứng thú; không chơi nháp dễ gây lúng túng phạm luật oan.",
        "Sai: Thiếu công bằng trong trọng tài/quản trò gây bức xúc, chia rẽ tập thể.",
        "Sai: Bỏ qua Bước 3 (kết thúc, nhận xét & rút ra bài học ý nghĩa) thì trò chơi chỉ dừng ở giải trí đơn thuần, mất giá trị giáo dục trải nghiệm."
      ],
      "Trong phương pháp <strong>Tổ chức trò chơi (03 bước: Chuẩn bị → Tiến hành → Kết thúc)</strong> ở trang 154–156, <strong>người quản trò</strong> giữ vai trò linh hồn điều tiết nhịp độ: đứng đúng vị trí bao quát, nêu luật ngắn gọn rõ ràng, cho chơi thử, điều hành công bằng – an toàn – sôi nổi và khơi gợi học sinh tự rút ra thông điệp giáo dục ở bước kết thúc.",
      "Yêu cầu Quản trò (tr. 155–156): Vị trí đứng bao quát + Luật ngắn gọn dễ hiểu + Cho chơi nháp + Công tâm, an toàn + Đúc kết bài học sau chơi.",
      "★ Trọng tâm Cô Dặn • Yêu cầu người điều khiển Mục 5.3 (tr. 154–156)"
    ],
    [
      "tk-091", 5, "5.3", "medium", 1,
      "Theo Mục 5.3.2 giáo trình (trang 151–153), quy trình tổ chức một buổi <strong>Hội thảo chuyên đề</strong> hoặc <strong>Diễn đàn</strong> trong Hoạt động trải nghiệm gồm <strong>04 bước</strong> theo trình tự chuẩn nào?",
      [
        "(1) Xây dựng kế hoạch tổ chức (xác định chủ đề, mục tiêu, thời gian, phân công) → (2) Chuẩn bị các điều kiện tổ chức (nội dung tham luận/câu hỏi, người chủ trì – cố vấn, không gian CSVC) → (3) Tiến hành thực hiện (khai mạc đề dẫn, trình bày – thảo luận – đối thoại tương tác) → (4) Kết thúc, tổng kết đúc kết và đánh giá.",
        "(1) Khai mạc và thảo luận tự do → (2) Xây dựng kế hoạch diễn đàn → (3) Chuẩn bị âm thanh, hội trường → (4) Tổng kết đánh giá.",
        "(1) Tổng kết thông điệp → (2) Phân công chuẩn bị → (3) Tổ chức tranh luận nhóm → (4) Lập kế hoạch chủ đề.",
        "(1) Khảo sát tiền trạm địa điểm dã ngoại → (2) Di chuyển bằng xe khách ra thực địa → (3) Dựng lều trại → (4) Thu dọn vệ sinh môi trường."
      ],
      0,
      [
        "Chính xác: Cả Hội thảo chuyên đề (tr. 151) và Diễn đàn (tr. 153) trong giáo trình đều tuân theo cấu trúc logic 4 bước chuẩn: Bước 1 Xây dựng/Lập kế hoạch → Bước 2 Chuẩn bị (nội dung, nhân sự chủ trì/cố vấn, phương tiện) → Bước 3 Tiến hành/Thực hiện tương tác → Bước 4 Kết thúc/Tổng kết đánh giá.",
        "Sai thứ tự: Không thể khai mạc thảo luận trước khi lập kế hoạch và chuẩn bị điều kiện tổ chức.",
        "Sai thứ tự hoàn toàn: Đặt Tổng kết lên Bước 1 và Lập kế hoạch xuống Bước 4.",
        "Sai: Đây là các thao tác của chuyến cắm trại/dã ngoại ngoài trời, không phải quy trình Hội thảo/Diễn đàn."
      ],
      "Ghi nhớ khung <strong>4 bước chung của Hội thảo & Diễn đàn (tr. 151–153)</strong>:<br/><strong>B1:</strong> Xây dựng/Lập kế hoạch (chủ đề, mục tiêu, phân công) → <strong>B2:</strong> Chuẩn bị nội dung, người chủ trì/khách mời & CSVC → <strong>B3:</strong> Tiến hành thảo luận, đối thoại, tranh luận tương tác → <strong>B4:</strong> Kết thúc, tổng kết đúc kết thông điệp & đánh giá.",
      "4 bước Hội thảo / Diễn đàn (tr. 151–153): Lập kế hoạch → Chuẩn bị điều kiện → Tiến hành thảo luận/đối thoại → Tổng kết, đánh giá.",
      "★ Trọng tâm Cô Dặn • Các bước thực hiện Mục 5.3 (tr. 151–153)"
    ],
    [
      "tk-092", 5, "5.3", "hard", 2,
      "Theo giáo trình Giáo dục học (trang 156–158), quy trình tổ chức <strong>Sân khấu tương tác</strong> trong Hoạt động trải nghiệm, hướng nghiệp gồm <strong>05 bước</strong> theo đúng trình tự nào dưới đây?",
      [
        "(1) Xây dựng kế hoạch, kịch bản mở (chứa tình huống xung đột) và phân công nhiệm vụ → (2) Tập luyện diễn xuất → (3) Thực hiện vở diễn phần mở đầu để nêu tình huống có vấn đề → (4) Tổ chức tương tác với khán giả (thảo luận, đề xuất hoặc trực tiếp lên sân khấu nhập vai diễn tiếp giải quyết vấn đề) → (5) Tổng kết, đánh giá rút ra bài học.",
        "(1) Biểu diễn trọn vẹn vở kịch có sẵn đoạn kết đóng → (2) Khán giả vỗ tay ra về → (3) Tập luyện diễn xuất → (4) Viết kịch bản → (5) Phát thưởng cho diễn viên.",
        "(1) Tập luyện diễn xuất → (2) Tổ chức tương tác với khán giả → (3) Xây dựng kế hoạch và kịch bản → (4) Biểu diễn phần mở đầu → (5) Tổng kết đánh giá.",
        "(1) Xây dựng kịch bản → (2) Tổng kết đánh giá → (3) Tập luyện → (4) Biểu diễn mở đầu → (5) Tương tác với khán giả."
      ],
      0,
      [
        "Chính xác: Nắm trọn 5 bước đặc trưng của Sân khấu tương tác (tr. 156–158): Lập KH, kịch bản mở & phân công (B1) → Tập luyện (B2) → Diễn phần mở đầu đẩy tới cao trào mâu thuẫn (B3) → Tương tác với khán giả tháo gỡ mâu thuẫn (B4 — linh hồn của sân khấu tương tác!) → Tổng kết, đánh giá (B5).",
        "Sai cả bản chất lẫn quy trình: Sân khấu tương tác bắt buộc dùng kịch bản MỞ dừng ở cao trào để khán giả can thiệp chứ không diễn kịch bản khép kín sẵn kết cục.",
        "Sai thứ tự: Không thể tập luyện và tương tác khán giả trước khi xây dựng kế hoạch, kịch bản.",
        "Sai thứ tự: Tổng kết đánh giá luôn là Bước 5 cuối cùng."
      ],
      "Điểm phân biệt <strong>Sân khấu tương tác (5 bước, tr. 156–158)</strong> với diễn kịch thông thường nằm ở <strong>Bước 3 & Bước 4</strong>: vở diễn phần đầu chỉ đưa tình huống lên đỉnh điểm xung đột rồi dừng lại để <strong>khán giả học sinh thảo luận, đối thoại hoặc trực tiếp lên sân khấu hóa thân vào nhân vật</strong> thử nghiệm phương án giải quyết.",
      "5 bước Sân khấu tương tác: Kế hoạch & kịch bản mở → Tập luyện → Diễn mở đầu nêu xung đột → TƯƠNG TÁC KHÁN GIẢ nhập vai gỡ nút → Tổng kết.",
      "★ Trọng tâm Cô Dặn • Các bước Sân khấu tương tác Mục 5.3 (tr. 156–158)"
    ],
    [
      "tk-093", 5, "5.3", "medium", 1,
      "Theo giáo trình Giáo dục học (trang 159–160), phương pháp tổ chức <strong>Tham quan</strong> (thuộc Hình thức Khám phá) gồm <strong>03 bước</strong> là <em>Chuẩn bị tham quan → Tổ chức tham quan → Kết thúc (tổng kết, đánh giá) tham quan</em>. Trong <strong>Bước 1 (Chuẩn bị tham quan)</strong>, thao tác nghiệp vụ nào là bắt buộc để đảm bảo an toàn và tính mục đích sư phạm cho chuyến đi?",
      [
        "Xác định rõ mục tiêu, nội dung tham quan; tiến hành khảo sát tiền trạm địa điểm thực tế; xây dựng kế hoạch chi tiết về phương tiện, y tế, phương án đảm bảo an toàn; phối hợp cha mẹ học sinh và phổ biến nhiệm vụ quan sát, thu hoạch trước cho học sinh.",
        "Giữ bí mật tuyệt đối địa điểm, không cần liên hệ trước với cơ sở tiếp đón và không giao nhiệm vụ học tập nào cho học sinh trước khi lên xe.",
        "Bỏ qua việc kiểm tra điều kiện an toàn giao thông và y tế vì cho rằng bên công ty du lịch hoàn toàn chịu trách nhiệm.",
        "Yêu cầu học sinh tự túc tìm đường đi riêng lẻ đến địa điểm tham quan xa trường mà không có giáo viên đi cùng quản lí."
      ],
      0,
      [
        "Chính xác: Ở Bước 1 của Tham quan (tr. 159), nhà trường/giáo viên bắt buộc phải xác định mục tiêu, KHẢO SÁT TIỀN TRẠM địa điểm, lập phương án an toàn – y tế – hậu cần chặt chẽ và giao phiếu nhiệm vụ quan sát để chuyến đi không biến thành đi chơi tự phát.",
        "Sai: Không liên hệ tiền trạm và không giao nhiệm vụ quan sát trước sẽ khiến buổi tham quan bị động, lộn xộn và kém hiệu quả giáo dục.",
        "Sai: Đảm bảo an toàn tính mạng, sức khỏe cho học sinh luôn là trách nhiệm hàng đầu không thể buông lỏng của nhà trường.",
        "Sai: Để học sinh tự đi riêng lẻ xa trường tiềm ẩn nguy cơ mất an toàn giao thông nghiêm trọng."
      ],
      "Cả <strong>Tổ chức trò chơi (tr. 154)</strong> và <strong>Tham quan (tr. 159)</strong> đều có quy trình <strong>03 bước</strong> gọn rõ (<em>Chuẩn bị → Tổ chức thực hiện → Kết thúc, tổng kết đánh giá</em>); riêng với các hoạt động đưa học sinh ra ngoài khuôn viên trường như Tham quan, Thực địa, Tình nguyện thì khâu <strong>tiền trạm khảo sát thực tế và phương án an toàn</strong> ở giai đoạn chuẩn bị là yêu cầu sống còn.",
      "Tham quan (Khám phá — 3 bước): Chuẩn bị (mục tiêu + TIỀN TRẠM + phương án an toàn + giao nhiệm vụ quan sát) → Tổ chức tham quan → Tổng kết thu hoạch.",
      "★ Trọng tâm Cô Dặn • Các bước Tham quan Mục 5.3 (tr. 159–160)"
    ],
    [
      "tk-094", 5, "5.3", "medium", 2,
      "Trong nhóm <strong>Hình thức Cống hiến</strong> của Mục 5.3 giáo trình (trang 161–163), trình tự các bước tổ chức <strong>Hoạt động tình nguyện (05 bước)</strong> và <strong>Lao động công ích (04 bước)</strong> được quy định chuẩn xác như thế nào?",
      [
        "Hoạt động tình nguyện (5 bước): (1) Khảo sát địa bàn/nhu cầu thực tế → (2) Xây dựng kế hoạch → (3) Huy động, chuẩn bị nguồn lực → (4) Tổ chức triển khai thực hiện → (5) Kết thúc, tổng kết đánh giá. Lao động công ích (4 bước): (1) Xác định địa điểm, nội dung & lập kế hoạch → (2) Chuẩn bị dụng cụ, phổ biến an toàn → (3) Tổ chức, hướng dẫn thực hiện lao động → (4) Tổng kết, nghiệm thu & đánh giá.",
        "Hoạt động tình nguyện chỉ gồm 2 bước là Quyên góp tiền và Trao quà; Lao động công ích chỉ gồm 1 bước là Giao chổi cho học sinh tự quét.",
        "Hoạt động tình nguyện bắt đầu bằng Bước 1 Tổng kết rút kinh nghiệm và kết thúc bằng Bước 5 Khảo sát địa bàn.",
        "Lao động công ích bắt buộc phải thực hiện 8 bước nghiên cứu thực nghiệm trong phòng thí nghiệm hóa sinh."
      ],
      0,
      [
        "Chính xác: Nắm trọn quy trình 2 hoạt động tiêu biểu của Hình thức Cống hiến (tr. 161–163): Tình nguyện có 5 bước (thêm bước Khảo sát nhu cầu địa bàn đầu tiên và bước Vận động/huy động nguồn lực ở Bước 3); Lao động công ích có 4 bước chặt chẽ.",
        "Sai: Thu hẹp giản đơn làm mất tính kế hoạch, an toàn và giá trị giáo dục trải nghiệm.",
        "Sai vì đảo ngược hoàn toàn bước mở đầu và bước kết thúc.",
        "Sai: Quy trình 3 giai đoạn – 8 bước là của Tổ chức nghiên cứu khoa học của học sinh (Hình thức Nghiên cứu), không phải Lao động công ích."
      ],
      "So sánh nhanh 2 quy trình trong <strong>Hình thức Cống hiến (tr. 161–163)</strong>:<br/>• <strong>Hoạt động tình nguyện (5 bước):</strong> Khảo sát thực trạng nhu cầu (tiền trạm) → Lập kế hoạch → Huy động nguồn lực → Triển khai thực hiện → Tổng kết, đánh giá.<br/>• <strong>Lao động công ích (4 bước):</strong> Xác định địa điểm, nội dung & kế hoạch → Chuẩn bị dụng cụ & quy tắc an toàn → Tổ chức thực hiện lao động → Nghiệm thu, tổng kết đánh giá.",
      "Cống hiến: Tình nguyện = 5 bước (Khảo sát nhu cầu → Kế hoạch → Huy động nguồn lực → Triển khai → Tổng kết) • Lao động công ích = 4 bước.",
      "★ Trọng tâm Cô Dặn • Các bước Hình thức Cống hiến Mục 5.3 (tr. 161–163)"
    ],
    [
      "tk-095", 5, "5.3", "medium", 2,
      "Theo Mục 5.3 giáo trình Giáo dục học (trang 164–168), phương pháp <strong>Tổ chức dự án</strong> và <strong>Khảo sát, điều tra / Nghiên cứu khoa học của học sinh</strong> được xếp vào nhóm hình thức tổ chức HĐTN nào, và quy trình <strong>Tổ chức dự án</strong> gồm 05 bước theo thứ tự nào?",
      [
        "Thuộc Hình thức Nghiên cứu; quy trình 5 bước dự án: (1) Chọn chủ đề và xác định mục tiêu dự án → (2) Xây dựng kế hoạch thực hiện dự án → (3) Triển khai thực hiện dự án → (4) Giới thiệu, công bố sản phẩm dự án → (5) Đánh giá dự án.",
        "Thuộc Hình thức Thể nghiệm, tương tác; quy trình gồm 3 bước: Chuẩn bị trò chơi → Chơi thử → Công bố đội thắng cuộc.",
        "Thuộc Hình thức Cống hiến; quy trình gồm 4 bước giống hệt lao động vệ sinh sân trường.",
        "Thuộc Hình thức Khám phá; quy trình chỉ gồm đi tham quan bảo tàng và chụp ảnh lưu niệm."
      ],
      0,
      [
        "Chính xác: Rất nhiều sinh viên nhầm Tổ chức dự án sang Thể nghiệm tương tác — giáo trình tr. 164–168 xếp Khảo sát điều tra, NCKH của học sinh và Tổ chức dự án vào nhóm HÌNH THỨC NGHIÊN CỨU, với 5 bước dự án chuẩn từ Chọn chủ đề/mục tiêu → Lập kế hoạch → Thực hiện → Giới thiệu sản phẩm → Đánh giá.",
        "Sai cả nhóm hình thức (nhầm sang Thể nghiệm, tương tác) lẫn quy trình (nhầm sang Tổ chức trò chơi).",
        "Sai nhóm hình thức và quy trình.",
        "Sai nhóm hình thức và quy trình."
      ],
      "<strong>Bẫy phân loại Mục 5.3 cần ghim kỹ:</strong> <strong>Tổ chức dự án (5 bước)</strong>, <strong>Khảo sát điều tra</strong> và <strong>NCKH của học sinh (3 giai đoạn – 8 bước)</strong> đều thuộc nhóm <strong>Hình thức (Phương thức) Nghiên cứu</strong>!",
      "★ Chống bẫy Mục 5.3: Khảo sát điều tra + NCKH của HS + TỔ CHỨC DỰ ÁN (5 bước) → Thuộc Hình thức NGHIÊN CỨU!",
      "★ Trọng tâm Cô Dặn • Hình thức Nghiên cứu Mục 5.3 (tr. 164–168)"
    ],
    [
      "tk-096", 5, "5.3", "easy", 1,
      "Theo Chương trình Hoạt động trải nghiệm, hướng nghiệp và giáo trình Giáo dục học (Mục 5.3.1, tr. 168–171), hoạt động này được tổ chức qua <strong>04 loại hình</strong> là <em>Sinh hoạt dưới cờ, Sinh hoạt lớp, Hoạt động giáo dục theo chủ đề</em> và <em>Hoạt động Câu lạc bộ</em>. Nhận định nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Sinh hoạt dưới cờ, Sinh hoạt lớp và Hoạt động giáo dục theo chủ đề (thường xuyên & định kì) là 03 loại hình bắt buộc; riêng Hoạt động Câu lạc bộ là loại hình tự chọn tổ chức ngoài giờ học chính khóa theo sở thích, năng khiếu.",
        "Cả 04 loại hình trên đều là tự chọn, học sinh thích tham gia loại hình nào thì đăng kí loại hình đó.",
        "Hoạt động Câu lạc bộ là loại hình bắt buộc chiếm trọn 105 tiết chính khóa, còn Sinh hoạt lớp là loại hình tự chọn.",
        "Sinh hoạt dưới cờ chỉ làm công tác hành chính khiển trách học sinh vi phạm chứ không tổ chức sinh hoạt theo chủ đề trải nghiệm."
      ],
      0,
      [
        "Chính xác: Công thức 3 Bắt buộc (Sinh hoạt dưới cờ + Sinh hoạt lớp + HĐGD theo chủ đề) + 1 Tự chọn ngoài giờ chính khóa (Hoạt động Câu lạc bộ) theo tr. 168–171.",
        "Sai: 3 loại hình đầu là bắt buộc đối với 100% học sinh trong tổng 105 tiết/năm học.",
        "Sai vì đảo ngược hoàn toàn vị thế của Câu lạc bộ và Sinh hoạt lớp.",
        "Sai: Sinh hoạt dưới cờ trong CT 2018 gồm 2 phần gắn kết: nghi lễ – sơ kết tuần ngắn gọn và phần sinh hoạt chủ đề trải nghiệm quy mô toàn trường."
      ],
      "Ghi nhớ chính xác <strong>4 loại hình tổ chức HĐTN (tr. 168–171)</strong>: 03 loại hình <strong>bắt buộc</strong> là <em>Sinh hoạt dưới cờ, Sinh hoạt lớp, Hoạt động giáo dục theo chủ đề</em> (gồm thường xuyên hàng tuần và định kì theo học kì/năm học); 01 loại hình <strong>tự chọn</strong> duy nhất là <em>Hoạt động Câu lạc bộ</em>.",
      "4 Loại hình HĐTN = 3 Bắt buộc (Dưới cờ + Sinh hoạt lớp + HĐGD theo chủ đề) + 1 Tự chọn (Câu lạc bộ).",
      "★ Trọng tâm Cô Dặn • 4 Loại hình tổ chức HĐTN (tr. 168–171)"
    ],
    [
      "tk-097", 5, "5.4", "easy", 2,
      "Theo Thông tư 22/2021/TT-BGDĐT và giáo trình Giáo dục học (trang 171–173), kết quả thực hiện <strong>Hoạt động trải nghiệm, hướng nghiệp</strong> của học sinh cấp THCS và THPT được đánh giá bằng hình thức và các mức xếp loại nào?",
      [
        "Đánh giá bằng nhận xét (kết hợp đánh giá thường xuyên và đánh giá định kì từ đa chủ thể) với 02 mức xếp loại là Đạt và Chưa đạt.",
        "Đánh giá bằng điểm số thang điểm 10 qua bài thi viết trắc nghiệm 50 câu cuối học kì.",
        "Đánh giá theo 04 mức điểm chữ A, B, C, D giống học phần đại học.",
        "Không thực hiện đánh giá và không ghi kết quả vào học bạ của học sinh."
      ],
      0,
      [
        "Chính xác: Ở THCS và THPT (TT 22/2021), Hoạt động trải nghiệm, hướng nghiệp thuộc nhóm môn học/hoạt động giáo dục đánh giá bằng nhận xét theo 02 mức: ĐẠT hoặc CHƯA ĐẠT (ở Tiểu học theo TT 27/2020 là Hoàn thành tốt / Hoàn thành / Chưa hoàn thành).",
        "Sai: HĐTN, hướng nghiệp ở phổ thông không chấm điểm số thang 10 vào học bạ.",
        "Sai: Không dùng thang điểm chữ A, B, C, D ở phổ thông theo TT 22/2021.",
        "Sai: HĐTN-HN là hoạt động giáo dục bắt buộc, kết quả đánh giá được tổng hợp ghi vào học bạ và xét lên lớp/công nhận tốt nghiệp."
      ],
      "Theo Mục 5.4 (tr. 171–173) và TT 22/2021/TT-BGDĐT, đánh giá <strong>HĐTN, hướng nghiệp</strong> ở THCS & THPT được thực hiện bằng <strong>nhận xét</strong> theo <strong>02 mức: Đạt / Chưa đạt</strong>, kết hợp tự đánh giá của HS, đánh giá đồng đẳng của nhóm bạn, ý kiến cha mẹ/cộng đồng và đánh giá tổng hợp của giáo viên.",
      "Đánh giá HĐTN-HN (THCS & THPT — TT 22/2021): Đánh giá bằng NHẬN XÉT • 2 mức ĐẠT / CHƯA ĐẠT.",
      "★ Trọng tâm Cô Dặn • Đánh giá HĐTN-HN (tr. 171–173)"
    ],
    [
      "tk-098", 5, "5.4", "medium", 1,
      "Theo Mục 5.4.3 giáo trình Giáo dục học (trang 173–176) về các phương pháp và công cụ đánh giá trong Hoạt động trải nghiệm, hướng nghiệp, bộ công cụ gồm <strong>Phiếu ghi chép sự kiện thường nhật, Thang đo và Bảng kiểm</strong> là bộ công cụ chuẩn của phương pháp đánh giá nào?",
      [
        "Phương pháp quan sát.",
        "Phương pháp kiểm tra viết trắc nghiệm khách quan.",
        "Phương pháp khảo sát ý kiến phụ huynh bằng phiếu phỏng vấn sâu.",
        "Phương pháp chấm bài tiểu luận lí thuyết cuối năm."
      ],
      0,
      [
        "Chính xác: Trang 173–174 giáo trình xác định rõ 3 công cụ đặc trưng của Phương pháp quan sát trong HĐTN là: (1) Phiếu ghi chép sự kiện thường nhật, (2) Thang đo, và (3) Bảng kiểm (Checklist).",
        "Sai: Phương pháp trắc nghiệm sử dụng câu hỏi TNKQ, tự luận ngắn và bảng KWL/KWLH (không dùng phiếu ghi chép sự kiện thường nhật).",
        "Sai: Trao đổi ý kiến các bên liên quan dùng bảng khảo sát, phiếu phỏng vấn.",
        "Sai: Đánh giá sản phẩm/hồ sơ hoạt động chủ yếu dùng Rubric (phiếu đánh giá theo tiêu chí), bảng kiểm, thang đánh giá."
      ],
      "Ghi nhớ cặp ghép <strong>Phương pháp ↔ Công cụ đánh giá HĐTN</strong> hay hỏi (tr. 173–176):<br/>• <strong>Quan sát</strong> → <em>Phiếu ghi chép sự kiện thường nhật, Thang đo, Bảng kiểm</em>;<br/>• <strong>Trắc nghiệm</strong> → <em>Câu hỏi TNKQ, Tự luận ngắn, Bảng KWLH</em>;<br/>• <strong>Đánh giá sản phẩm & Hồ sơ (Portfolio)</strong> → <em>Rubric (phiếu đánh giá theo tiêu chí), Bảng kiểm, Thang đánh giá</em>.",
      "Phiếu ghi chép sự kiện thường nhật + Thang đo + Bảng kiểm = Bộ 3 công cụ của Phương pháp QUAN SÁT.",
      "★ Trọng tâm Cô Dặn • Đánh giá HĐTN (tr. 173–176)"
    ],
    [
      "tk-099", 5, "5.5", "medium", 2,
      "Theo Mục 5.5 và Mục 5.6 giáo trình Giáo dục học (trang 176–182), trong các điều kiện đảm bảo tổ chức Hoạt động trải nghiệm hiệu quả thì điều kiện nào giữ vai trò <strong>quyết định hàng đầu</strong>, và ở <strong>Bước 4 (Chuẩn bị tổ chức chủ đề)</strong> trong quy trình 5 bước thiết kế kế hoạch chủ đề HĐTN cần đảm bảo nguyên tắc gì?",
      [
        "Điều kiện quyết định hàng đầu là năng lực của đội ngũ cán bộ quản lí và giáo viên; ở Bước 4 (Chuẩn bị) bắt buộc phải thiết kế rõ sự chuẩn bị đồng bộ từ cả hai phía là giáo viên và học sinh.",
        "Điều kiện quyết định hàng đầu là kinh phí tài trợ từ doanh nghiệp; ở Bước 4 chỉ cần một mình giáo viên chuẩn bị đạo cụ còn học sinh không cần chuẩn bị trước.",
        "Điều kiện quyết định hàng đầu là sân vận động ngoài trời; ở Bước 4 chỉ giao toàn bộ việc chuẩn bị cho học sinh tự lo.",
        "Mọi trường học không cần chuẩn bị kế hoạch chủ đề trước mà ứng biến ngẫu nhiên khi bước vào tiết sinh hoạt."
      ],
      0,
      [
        "Chính xác: Trang 176 khẳng định năng lực đội ngũ CBQL & GV là điều kiện hàng đầu; và trang 180–181 quy định Bước 4 (Chuẩn bị) trong quy trình 5 bước thiết kế chủ đề HĐTN phải nêu cụ thể công việc chuẩn bị của CẢ GIÁO VIÊN LẪN HỌC SINH.",
        "Sai: Kinh phí và CSVC là điều kiện vật chất cần thiết nhưng con người (CBQL & GV) mới là nhân tố quyết định hàng đầu; học sinh là chủ thể trải nghiệm nên bắt buộc phải có bước chuẩn bị trước.",
        "Sai: Bỏ trống sự chuẩn bị sư phạm, phương án an toàn và công cụ đánh giá của giáo viên là thiếu trách nhiệm chủ đạo.",
        "Sai: Thiết kế kế hoạch chủ đề HĐTN phải tuân thủ chặt chẽ quy trình 5 bước khoa học (Mục 5.6)."
      ],
      "Ghi nhớ 2 điểm chốt cuối Chương 5 (tr. 176–184):<br/>1. <strong>3 điều kiện đảm bảo HĐTN:</strong> Năng lực đội ngũ CBQL & GV (<em>quyết định hàng đầu</em>) + CSVC, thiết bị, tài chính + Sự đồng thuận phối hợp của gia đình & lực lượng XH.<br/>2. <strong>5 bước thiết kế chủ đề HĐTN:</strong> Xác định chủ đề, mục tiêu/YCCĐ → Thiết kế nội dung → Chọn hình thức, PP, phương tiện → <strong>Chuẩn bị (cả GV & HS)</strong> → Thiết kế tiến trình tổ chức.",
      "Điều kiện hàng đầu HĐTN = Năng lực CBQL & GV • Bước 4 thiết kế chủ đề = Chuẩn bị từ CẢ HAI PHÍA (GV & HS).",
      "★ Trọng tâm Cô Dặn • Điều kiện & Thiết kế chủ đề HĐTN (tr. 176–184)"
    ],
    [
      "tk-100", 5, "3.2", "hard", 2,
      "Tổng hợp toàn bộ các chi tiết <strong>“đáp án cứng”</strong> từ Chương 1 đến Chương 5 mà giảng viên tổng kết trước kì thi cuối kì:<br/>(1) Công cụ quan trọng nhất của hoạt động sư phạm là <strong>nhân cách của người giáo viên</strong>.<br/>(2) Chuẩn trình độ đào tạo của giáo viên Tiểu học, THCS và THPT hiện nay đều là <strong>Đại học</strong>.<br/>(3) Trong giáo dục phổ thông, từ lớp 1 đến lớp 9 là giai đoạn <strong>giáo dục cơ bản</strong>, từ lớp 10 đến lớp 12 là giai đoạn <strong>giáo dục định hướng nghề nghiệp</strong>.<br/>(4) Tổ chức đã bị loại bỏ khỏi bộ máy quản lí nhà trường công lập (từ mầm non, phổ thông đến cao đẳng, đại học) là <strong>Hội đồng trường</strong>.<br/>(5) Nội dung Chương trình Hoạt động trải nghiệm, hướng nghiệp gồm <strong>04 mạch nội dung chính</strong>.<br/>Có bao nhiêu mệnh đề trên là <strong>CHÍNH XÁC</strong>?",
      [
        "Cả 5 mệnh đề (1), (2), (3), (4), (5) đều chính xác.",
        "Chỉ có 3 mệnh đề (1), (2), (3) chính xác.",
        "Chỉ có 4 mệnh đề (1), (3), (4), (5) chính xác vì chuẩn giáo viên Tiểu học chỉ là Cao đẳng.",
        "Chỉ có 4 mệnh đề (1), (2), (3), (5) chính xác vì tổ chức bị loại bỏ là Tổ chuyên môn chứ không phải Hội đồng trường."
      ],
      0,
      [
        "Chính xác tuyệt đối! Cả 5 mệnh đề trên chính là trọn bộ 5 chi tiết 'đáp án cứng' nằm trong mục Ưu tiên 1 (trang 8 tài liệu Hướng dẫn ôn tập & Lưu ý thi buổi tổng kết của cô Kiều)!",
        "Sai vì bỏ sót mệnh đề (4) và (5) đều là đáp án cứng chính xác.",
        "Sai vì theo Điều 72 Luật Giáo dục 2019, chuẩn trình độ đào tạo của giáo viên cấp 1 (Tiểu học), cấp 2, cấp 3 hiện nay đều là Đại học.",
        "Sai vì tổ chức đã bị loại bỏ khỏi bộ máy quản lí nhà trường công lập chính là Hội đồng trường (Tổ chuyên môn vẫn hoạt động bình thường)."
      ],
      "<strong>★ Bảng vàng 5 “Đáp án cứng” Ưu tiên 1 trước khi bước vào phòng thi 50 câu (tr. 8 đề cương tổng kết):</strong><br/>1. Công cụ quan trọng nhất của HĐ sư phạm = <strong>Nhân cách người giáo viên</strong>;<br/>2. Chuẩn trình độ GV cấp 1, cấp 2, cấp 3 = <strong>Đại học</strong>;<br/>3. Lớp 1–9 = <strong>Giáo dục cơ bản</strong> • Lớp 10–12 = <strong>Giáo dục định hướng nghề nghiệp</strong>;<br/>4. Tổ chức đã bị loại bỏ khỏi bộ máy quản lí nhà trường công lập = <strong>Hội đồng trường</strong>;<br/>5. Chương trình HĐTN / HĐTN-HN gồm = <strong>04 mạch nội dung</strong> (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp).",
      "★ Thuộc trọn 5 đáp án cứng này trước khi cầm bút chì vào phòng thi 50 câu!",
      "★ Trọng tâm Cô Dặn • Tổng hợp 5 Đáp án cứng C1–C5"
    ]
  ];

  // Deterministic balanced answer distribution across A/B/C/D (25 A, 25 B, 25 C, 25 D)
  const TARGET_SLOTS = [
    1, 2, 3, 0, 2, 1, 3, 0, 1, 3,
    2, 0, 3, 1, 0, 2, 3, 1, 2, 0,
    2, 0, 1, 3, 0, 2, 3, 1, 3, 0,
    1, 2, 3, 1, 0, 3, 2, 0, 1, 2,
    0, 3, 1, 2, 3, 0, 1, 2, 3, 0,
    1, 3, 2, 0, 3, 1, 0, 2, 1, 3,
    2, 0, 2, 1, 3, 0, 2, 1, 3, 0,
    1, 3, 0, 2, 1, 3, 0, 2, 1, 3,
    0, 2, 1, 3, 0, 1, 2, 3, 0, 2,
    3, 1, 0, 2, 1, 3, 2, 0, 3, 1
  ];

  window.GDH_DATA.rawSets.teacherExam1 = [];
  window.GDH_DATA.rawSets.teacherExam2 = [];
  window.GDH_DATA.rawSets.teacherFocusAll = [];

  TEACHER_REVIEW_QS.forEach((t, idx) => {
    const opts = t[6].slice();
    const optExps = t[8].slice();
    let ans = t[7];
    const want = TARGET_SLOTS[idx];
    if (want !== undefined && want !== ans) {
      [opts[ans], opts[want]] = [opts[want], opts[ans]];
      [optExps[ans], optExps[want]] = [optExps[want], optExps[ans]];
      ans = want;
    }
    const obj = {
      id: t[0],
      chapterId: t[1],
      sectionId: t[2],
      difficulty: t[3],
      examSet: t[4],
      questionHtml: t[5],
      options: opts,
      correctIndex: ans,
      optionExplanations: optExps,
      explanationHtml: t[9],
      tip: t[10],
      source: t[11],
      disputeNote: t[12] || "",
      isTeacherFocus: true,
      isTrapBank: t[3] === "hard"
    };
    if (!window.GDH_DATA.quizzes[obj.chapterId]) {
      window.GDH_DATA.quizzes[obj.chapterId] = [];
    }
    window.GDH_DATA.quizzes[obj.chapterId].push(obj);
    window.GDH_DATA.quizById[obj.id] = obj;
    window.GDH_DATA.rawSets.teacherFocusAll.push(obj.id);
    if (obj.examSet === 1) {
      window.GDH_DATA.rawSets.teacherExam1.push(obj.id);
    } else {
      window.GDH_DATA.rawSets.teacherExam2.push(obj.id);
    }
  });

  // Stratified 50-question random exam generator strictly following Cô Kiều's 5-chapter matrix
  // (10 C1 + 11 C2 + 10 C3 + 9 C4 + 10 C5 = 50 questions)
  window.GDH_DATA.generateTeacherMockIds = function () {
    const quotas = { 1: 10, 2: 11, 3: 10, 4: 9, 5: 10 };
    const byId = window.GDH_DATA.quizById || {};
    const allTeacherIds = (window.GDH_DATA.rawSets.teacherFocusAll || []).filter((id) => !!byId[id]);
    const picked = [];
    [1, 2, 3, 4, 5].forEach((cid) => {
      const chPool = allTeacherIds
        .filter((id) => byId[id] && Number(byId[id].chapterId) === cid)
        .sort(() => Math.random() - 0.5);
      picked.push.apply(picked, chPool.slice(0, quotas[cid]));
    });
    return picked;
  };

  // Structured Teacher Review Handbook Data (100% faithful to the 8-page Buổi Tổng Kết PDF)
  window.GDH_DATA.teacherReviewGuide = {
    title: "Hướng Dẫn Ôn Tập & Lưu Ý Thi Cuối Kỳ — Buổi Tổng Kết (Chương 1–5)",
    lecturer: "Cô Kiều (Hà Ngọc Kiều Phan) • Buổi tổng kết 16/12/2026 • Phạm vi: Chương 1 đến Chương 5 Giáo trình 2023",
    spiritNote: "Đề thi lấy từ ngân hàng đề chung toàn khóa (50 câu phủ từ Chương 1 đến Chương 5). Không có phần nào cắt bỏ hoàn toàn — sinh viên cần nắm đều 5 chương nhưng đào thật sâu các mục trọng tâm, mẹo chống bẫy và chi tiết 'đáp án cứng' cô nhấn mạnh dưới đây.",
    examRules: [
      { icon: "exam", label: "Cấu trúc đề thi thật", detail: "50 câu hỏi trắc nghiệm (Chương 1 – Chương 5), làm bài trực tiếp ngay trên tờ đề thi." },
      { icon: "edit", label: "Vật dụng duy nhất mang vào", detail: "CHỈ ĐƯỢC MANG BÚT CHÌ vào phòng thi (chuẩn bị sẵn 2–3 cây bút chì tốt, gọt sẵn)." },
      { icon: "layers", label: "Giám thị phát tại phòng", detail: "Tờ đề thi + Giấy nháp của hội đồng thi." },
      { icon: "alert", label: "Lưu ý sống còn khi ra về", detail: "PHẢI NỘP LẠI TOÀN BỘ ĐỀ THI VÀ GIẤY NHÁP cho giám thị (chỉ cầm bút chì ra ngoài)." }
    ],
    questionFormats: [
      {
        format: "1. Chọn Đúng/Sai & Loại trừ khái niệm bị trộn",
        where: "Nhiệm vụ vs. Quyền hạn GV (tr. 13–16); 3 Chức năng xã hội của GD (tr. 34–37); Bảng tỷ lệ HĐTN các cấp.",
        trapAndTip: "Trong sách, Quyền hạn hay có chữ “Được...” ở đầu, nhưng ĐỀ THI SẼ LƯỢC BỎ CHỮ “ĐƯỢC” rồi trộn lẫn vào Nhiệm vụ → Phân biệt bằng bản chất: được thụ hưởng (Quyền) vs trách nhiệm phải gánh vác (Nhiệm vụ). Với 3 chức năng XH, cả 4 đáp án đều nghe hợp lí → phải khóa đúng đặc trưng riêng (vd: Kinh tế – sản xuất = đào tạo nguồn nhân lực)."
      },
      {
        format: "2. Điền vào chỗ trống (Khuyết từ khóa)",
        where: "Khái niệm & Bản chất Hoạt động giáo dục (Mục 3.2.1, tr. 71); Khái niệm Trải nghiệm & Hoạt động trải nghiệm (Mục 5.1, tr. 144–145).",
        trapAndTip: "Học thuộc chính xác cụm từ khóa nguyên văn trong giáo trình: HĐGD = “hoạt động chủ đạo của nhà GD” ↔ “hoạt động tự giác, tích cực, chủ động của HS”; HĐTN = nhà GD “định hướng, thiết kế và hướng dẫn thực hiện” → HS “chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới”."
      },
      {
        format: "3. Sắp xếp thứ tự quy trình / Nhận diện mục tiêu",
        where: "Mục tiêu GDPT các cấp (tr. 55); 6 bước xây dựng kế hoạch GD lớp chủ nhiệm (tr. 120–122); 5 bước xử lí tình huống (tr. 109); Các bước từng PP trong Mục 5.3 HĐTN.",
        trapAndTip: "Mẹo loại trừ nhanh: Ở 6 bước xây dựng kế hoạch GD của GVCN, BƯỚC 1 LUÔN LÀ “Phân tích, đánh giá tình hình, đặc điểm lớp học” → loại ngay mọi phương án không bắt đầu bằng ý này!"
      },
      {
        format: "4. Tình huống thực tế (Đọc kỹ động từ / mục đích)",
        where: "3 Nguyên lý giáo dục (tr. 56–57, mỗi năm ra 1–3 câu); 6 Nguyên tắc HĐGD (tr. 77–83, đặc biệt tr. 81); Tình huống HĐTN Mục 5.3.",
        trapAndTip: "Gạch chân ĐỘNG TỪ & MỤC ĐÍCH trong tình huống: cùng đưa HS đến một địa điểm, nếu đến để “nhìn / quan sát / tìm hiểu” → Tham quan (Khám phá); nếu đến để “làm / dọn vệ sinh / trồng cây phục vụ cộng đồng” → Lao động công ích (Cống hiến)."
      },
      {
        format: "5. Phân loại thuộc nhóm / hình thức nào",
        where: "3 Nhóm phương pháp giáo dục Chương 3 (tr. 92–103); 4 Hình thức tổ chức HĐTN Mục 5.3 (tr. 150–168).",
        trapAndTip: "Vẽ sơ đồ tư duy ghép tên hoạt động/PP vào đúng nhóm: Nhóm ngôn ngữ (Thuyết trình – giảng giải, Đàm thoại); Thể nghiệm tương tác (Hội thảo, Diễn đàn, Trò chơi, Sân khấu tương tác); Khám phá (Tham quan...); Cống hiến (Lao động công ích, Tình nguyện); Nghiên cứu (Khảo sát, NCKH, Dự án)."
      }
    ],
    hardAnswers: [
      "Chuẩn trình độ đào tạo giáo viên Tiểu học (cấp 1), THCS (cấp 2), THPT (cấp 3) hiện nay: ĐỀU LÀ ĐẠI HỌC (bằng cử nhân).",
      "Công cụ quan trọng nhất, chủ yếu nhất của hoạt động sư phạm: NHÂN CÁCH CỦA NGƯỜI GIÁO VIÊN.",
      "Động vật truyền tập tính săn mồi cho con non có gọi là giáo dục không? → KHÔNG (vì chỉ con người mới có ý thức và hoạt động SÁNG TẠO).",
      "Trong 3 yếu tố Di truyền – Môi trường – Hoạt động cá nhân (đặt cạnh Giáo dục là chủ đạo): HOẠT ĐỘNG CÁ NHÂN quyết định trực tiếp (“Cha làm thầy, con đốt sách”).",
      "Phân giai đoạn GDPT: Lớp 1 đến lớp 9 = GIÁO DỤC CƠ BẢN • Lớp 10 đến lớp 12 = GIÁO DỤC ĐỊNH HƯỚNG NGHỀ NGHIỆP.",
      "★ Cập nhật thực tế bắt buộc nhớ: Tổ chức đã bị LOẠI BỎ khỏi bộ máy quản lí nhà trường công lập (từ mầm non, phổ thông đến CĐ, ĐH) = HỘI ĐỒNG TRƯỜNG.",
      "Tỷ lệ số giờ / thời lượng các mạch Hoạt động trải nghiệm giữa các cấp học là KHÔNG GIỐNG NHAU (60/20/10/10 ≠ 40/25/15/20 ≠ 30/25/15/30).",
      "Kế hoạch GD lớp chủ nhiệm: Ý nghĩa hàng đầu = MANG TÍNH ĐỊNH HƯỚNG • 3 yêu cầu = TOÀN DIỆN, CỤ THỂ, TRỌNG TÂM • Bước 1/6 = Phân tích, đánh giá tình hình.",
      "Đặc trưng giai đoạn tập thể VỮNG MẠNH (tr. 124): DƯ LUẬN TẬP THỂ LÀNH MẠNH được hình thành và củng cố vững chắc.",
      "Chương trình Hoạt động trải nghiệm gồm 04 MẠCH NỘI DUNG: Hướng vào bản thân – Hướng đến xã hội – Hướng đến tự nhiên – Hướng nghiệp."
    ],
    chapters: [
      {
        chapterId: 1,
        title: "Chương 1: Giáo viên & Hoạt động sư phạm",
        highlights: [
          "2 vai trò của GV (tr. 10–11): (1) Lực lượng TRỰC TIẾP tham gia đào tạo thế hệ trẻ; (2) Lực lượng CHỦ ĐẠO trong hoạt động giáo dục của nhà trường.",
          "★ Nhiệm vụ vs. Quyền hạn GV (Luật GD, tr. 13–16 — rất hay ra): Quyền hạn = được thụ hưởng (nghỉ hè, dạy theo chuyên môn đào tạo, đào tạo bồi dưỡng nâng cao trình độ, thỉnh giảng...); Nhiệm vụ = trách nhiệm phải thực hiện. Cẩn thận bẫy đề BỎ CHỮ “ĐƯỢC”!",
          "5 thành tố Đặc điểm HĐSP (tr. 16–19 — hiểu bản chất): Mục đích cơ bản nhất; Đối tượng = con người có ý thức; Công cụ gồm những gì & ★ Công cụ quan trọng nhất = NHÂN CÁCH GV; Sản phẩm = nhân cách người học (phi vật chất); Phân biệt rõ Công cụ – Sản phẩm – Điều kiện/Môi trường.",
          "Nhân cách người GV (tr. 20–21): Nắm các yêu cầu về Phẩm chất và 5 nhóm Năng lực sư phạm.",
          "★ Chuẩn trình độ đào tạo & Chuẩn NNGV: Giáo viên cấp 1, cấp 2, cấp 3 hiện nay đều chuẩn ĐẠI HỌC; Chuẩn NNGV TT 20/2018 (5 tiêu chuẩn – 15 tiêu chí)."
        ]
      },
      {
        chapterId: 2,
        title: "Chương 2: Bản chất, Chức năng & Mục đích giáo dục",
        highlights: [
          "Bản chất GD (tr. 29): Truyền thụ & lĩnh hội kinh nghiệm XH giữa người với người. ★ Động vật dạy con KHÔNG phải là giáo dục vì con người có hoạt động SÁNG TẠO, động vật thì không.",
          "4 tính chất cơ bản của GD: Phổ biến vĩnh hằng • Nhân văn • Xã hội – lịch sử • Tính giai cấp (★ đặc trưng cơ bản nhất: bảo vệ quyền lợi của giai cấp cầm quyền).",
          "★ 3 chức năng xã hội của GD (tr. 34–37 — nhiều câu bẫy): Kinh tế – sản xuất (đặc trưng nhất = đào tạo nguồn nhân lực); Chính trị – tư tưởng; Văn hóa – xã hội → nắm đặc trưng riêng từng chức năng.",
          "Vai trò GD với nhân cách (tr. 39–40): GD giữ vai trò CHỦ ĐẠO; trong 3 yếu tố Di truyền – Môi trường – Hoạt động cá nhân thì Hoạt động cá nhân quyết định trực tiếp (phản biện câu “Cha làm thầy, con đốt sách”).",
          "Chủ thể & Đối tượng GD (tr. 45): Chủ thể = nhà giáo dục; Người được giáo dục = VỪA LÀ ĐỐI TƯỢNG, VỪA LÀ CHỦ THỂ.",
          "★ Mục đích GD = mô hình nhân cách. Đọc kỹ đề hỏi bình diện nào: Bình diện XÃ HỘI (Dân trí – Nhân lực – Nhân tài) vs Bình diện NHÂN CÁCH/CÁ NHÂN (Phẩm chất & Năng lực).",
          "★ Mục tiêu GDPT các cấp (tr. 55 — học thuộc từ khóa để nhận diện cấp học / sắp xếp thứ tự, vd THPT: trang bị kiến thức công dân, hoàn thiện học vấn phổ thông...) & ★ 3 Nguyên lý giáo dục (mỗi năm ra 1–3 câu cả lý thuyết và tình huống)."
        ]
      },
      {
        chapterId: 3,
        title: "Chương 3: Hệ thống GDQD, Cơ cấu trường & Hoạt động giáo dục",
        highlights: [
          "Hệ thống GD quốc dân & Phân giai đoạn GDPT: Nhớ số năm học từng bậc (Mẫu giáo 3n, TH 5n, THCS 4n, THPT 3n, CĐ 2–3n, ĐH 3–5n, ThS 1–2n, TS 3–4n); ★ Lớp 1–9 = Giáo dục cơ bản; Lớp 10–12 = Giáo dục định hướng nghề nghiệp.",
          "★ Cơ cấu tổ chức nhà trường (tr. 67 — cập nhật thực tế bắt buộc nhớ): Tổ chức đã bị LOẠI BỎ khỏi bộ máy quản lí nhà trường công lập (từ mầm non, phổ thông đến CĐ, ĐH) là HỘI ĐỒNG TRƯỜNG.",
          "★ Khái niệm & Bản chất HĐGD (Mục 3.2, tr. 71): Học thuộc lòng khái niệm để làm câu ĐIỀN KHUYẾT.",
          "4 Đặc điểm của HĐGD (tr. 73–76): Tính mục đích • Tính phức hợp, lâu dài và liên tục (đòi hỏi kiên nhẫn) • Tính cá biệt • Tính thống nhất tổng thể (dạy học – HĐGD trải nghiệm – tự giáo dục).",
          "★ 6 Nguyên tắc HĐGD (tr. 77–83 — hay hỏi 'GV cần làm gì để đảm bảo nguyên tắc X?'): Đặc biệt lưu ý mục 4 trang 81 (Tôn trọng nhân cách + yêu cầu hợp lí: nâng dần yêu cầu theo năng lực, KHÔNG VƯỢT QUÁ HOẶC NHẢY VỌT).",
          "★ Cấu trúc thành tố HĐGD: Bảng tỷ lệ số giờ HĐTN ở các cấp học là KHÔNG GIỐNG NHAU (dễ ra câu Đúng/Không đúng); Học kỹ 3 nhóm phương pháp GD (Ngôn ngữ / Khám phá, thực hành, trải nghiệm / Kích thích & điều chỉnh) để phân loại tên PP vào đúng nhóm."
        ]
      },
      {
        chapterId: 4,
        title: "Chương 4: Công tác chủ nhiệm lớp ở trường phổ thông",
        highlights: [
          "Đánh giá KQ HĐGD (tr. 104): Công bằng, công khai, đúng quy định của Bộ GD&ĐT • ★ Quy trình xử lí tình huống sư phạm (tr. 109): 5 bước.",
          "★ 4 Chức năng của GVCN (tr. 114–116): Quản lí – GD toàn diện • Cố vấn (không làm thay, chỉ hướng dẫn HS) • Cầu nối (mối quan hệ hai chiều) • Tổ chức phối hợp.",
          "★ Kế hoạch giáo dục của GVCN (tr. 119–122): Ý nghĩa quan trọng nhất = mang TÍNH ĐỊNH HƯỚNG; Căn cứ xây dựng (tr. 119); ★ 3 yêu cầu rất dễ ra = Tính toàn diện – Tính cụ thể – Tính trọng tâm; ★ 6 bước xây dựng kế hoạch (Bước 1 luôn là Phân tích, đánh giá tình hình).",
          "★ Xây dựng tập thể HS (Mục 4.2.3, tr. 124): 3 giai đoạn (hình thành → phát triển → vững mạnh), giai đoạn VỮNG MẠNH gắn với DƯ LUẬN TẬP THỂ LÀNH MẠNH được hình thành & củng cố vững chắc + nhớ tên các biện pháp xây dựng tập thể.",
          "Nhớ đủ tên 7 nội dung công tác chủ nhiệm kèm các phương pháp tương ứng từng nội dung (vd: nội dung 6 là phối hợp các lực lượng GD trong & ngoài nhà trường)."
        ]
      },
      {
        chapterId: 5,
        title: "Chương 5: Tổ chức Hoạt động trải nghiệm, hướng nghiệp",
        highlights: [
          "★ Khái niệm Trải nghiệm & Hoạt động trải nghiệm (tr. 144–145): Học thuộc lòng từ khóa chuẩn vì rất dễ ra câu ĐIỀN KHUYẾT.",
          "★ Nội dung HĐTN (tr. 147–149): Gồm 04 MẠCH NỘI DUNG (Hướng vào bản thân – Hướng đến xã hội – Hướng đến tự nhiên – Hướng nghiệp); học kèm CT GDPT tổng thể & bảng tỷ trọng 3 cấp (60/20/10/10 • 40/25/15/20 • 30/25/15/30).",
          "★ Mục 5.3 Phương thức tổ chức HĐTN (tr. 150–168 — vẽ sơ đồ tư duy học hết): Hình thức Thể nghiệm, tương tác (4 PP: hội thảo, diễn đàn, trò chơi, sân khấu tương tác); Hình thức Khám phá (vd: tham quan); Hình thức Cống hiến (vd: lao động công ích, tình nguyện); Hình thức Nghiên cứu (khảo sát, NCKH, dự án).",
          "★ Trong từng phương pháp của Mục 5.3: Nắm rõ thứ tự CÁC BƯỚC THỰC HIỆN và YÊU CẦU ĐỐI VỚI NGƯỜI CHỦ TRÌ / QUẢN TRÒ (người chủ trì hội thảo, diễn đàn; quản trò trò chơi)."
        ]
      }
    ],
    priorities: [
      {
        tier: "Ưu tiên 1 — Chắc chắn ôn kỹ, học thuộc & nắm bẫy",
        badgeClass: "danger",
        items: [
          "Phân biệt Nhiệm vụ vs. Quyền hạn GV (đọc kỹ Luật GD, cảnh giác bẫy lược bỏ chữ “Được”).",
          "3 Nguyên lý giáo dục (mỗi năm ra 1–3 câu, cả lý thuyết lẫn tình huống thực hành).",
          "Khái niệm Hoạt động giáo dục (tr. 71) & Khái niệm Hoạt động trải nghiệm (tr. 144–145) — dạng điền khuyết.",
          "Mục tiêu GD phổ thông các cấp (tr. 55) & 6 bước xây dựng kế hoạch GD (sắp xếp thứ tự; Bước 1 = phân tích, đánh giá tình hình).",
          "3 yêu cầu kế hoạch GD (toàn diện, cụ thể, trọng tâm) + đặc trưng tập thể vững mạnh (tr. 124: dư luận tập thể lành mạnh).",
          "Bộ 'Đáp án cứng': Chuẩn GV cấp 1–3 = Đại học; Lớp 1–9 = cơ bản, Lớp 10–12 = định hướng nghề nghiệp; Tổ chức bị loại bỏ = Hội đồng trường; Công cụ quan trọng nhất HĐSP = nhân cách GV; 4 mạch nội dung HĐTN."
        ]
      },
      {
        tier: "Ưu tiên 2 — Vẽ sơ đồ tư duy & hiểu bản chất",
        badgeClass: "warning",
        items: [
          "5 thành tố đặc điểm HĐ sư phạm & 4 tính chất GD (đặc biệt tính giai cấp) + so sánh con người vs. động vật (sáng tạo).",
          "3 chức năng xã hội của GD (tr. 34–37) & 3 yếu tố phát triển cá nhân (tr. 39–40, 'Cha làm thầy, con đốt sách').",
          "Mục đích GD Việt Nam (phân biệt rõ bình diện xã hội vs. bình diện nhân cách/cá nhân).",
          "4 đặc điểm & 6 nguyên tắc HĐGD (đặc biệt trang 81: tôn trọng nhân cách + yêu cầu hợp lí không nhảy vọt).",
          "Bảng tỷ lệ số giờ HĐTN giữa các cấp (không giống nhau) & phân loại 3 nhóm phương pháp GD.",
          "7 nội dung công tác chủ nhiệm kèm phương pháp + 4 chức năng GVCN + 5 bước xử lí tình huống (tr. 109).",
          "Mục 5.3 Phương thức tổ chức HĐTN (hình thức → phương pháp → các bước thực hiện & yêu cầu người chủ trì)."
        ]
      },
      {
        tier: "Ưu tiên 3 — Đọc lướt củng cố & chuẩn bị trước giờ thi",
        badgeClass: "success",
        items: [
          "Xem lại số năm học hệ thống GD quốc dân, nhân cách GV (tr. 20–21), đánh giá KQ HĐGD (tr. 104), căn cứ lập kế hoạch chủ nhiệm (tr. 119).",
          "Chuẩn bị sẵn bút chì (vật dụng duy nhất mang vào phòng thi) + nhớ nộp lại cả tờ đề thi và giấy nháp khi ra về."
        ]
      }
    ]
  };
})();
