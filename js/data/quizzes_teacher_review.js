/**
 * GDH Studio — Ngân hàng 100 Câu Trắc Nghiệm Mức Độ Khó & Đánh Đố (Phòng Thi Thử Trọng Tâm Chương 1–5)
 * Chuẩn thi kết thúc học phần ĐHSP TP.HCM:
 * - Không chú thích thừa (không nêu số trang, tên mục, "theo giáo trình..." trong thân câu hỏi hay phương án).
 * - Cân bằng độ dài & cấu trúc ngữ pháp giữa 4 phương án A/B/C/D; loại bỏ hoàn toàn nhiễu cực đoan lộ liễu.
 * - Khai thác sâu từng chi tiết tinh vi của cả 5 chương + 5 dạng bẫy trọng tâm và cập nhật bỏ Hội đồng trường.
 * Chia thành 2 Đề Thi Thử Chuẩn Thi Thật 50 câu (teacherExam1 & teacherExam2) không trùng lặp.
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
      "tk-001", 1, "1.1", "hard", 1,
      "Xét trong mối quan hệ với xã hội và với hoạt động giáo dục của nhà trường phổ thông, hai vị thế cốt lõi của người giáo viên được xác định lần lượt là:",
      [
        "Lực lượng trực tiếp tham gia đào tạo thế hệ trẻ và lực lượng nòng cốt giữ vai trò chủ đạo trong nhà trường.",
        "Lực lượng gián tiếp chuyển giao di sản văn hóa và lực lượng cố vấn độc lập bên cạnh hệ thống quản trị trường.",
        "Lực lượng quyết định trực tiếp sự hình thành nhân cách và lực lượng trung tâm điều phối các đoàn thể xã hội.",
        "Lực lượng tổ chức tái sản xuất sức lao động và lực lượng chịu trách nhiệm quản lí hành chính cao nhất ở lớp."
      ],
      0,
      [
        "Chính xác: Đối với xã hội, giáo viên là lực lượng trực tiếp đào tạo thế hệ trẻ; đối với nhà trường, đội ngũ giáo viên là lực lượng nòng cốt (chủ đạo) quyết định chất lượng giáo dục.",
        "Sai ở cả hai vế: Giáo viên là lực lượng trực tiếp chứ không phải gián tiếp, và là lực lượng nòng cốt bên trong quá trình GD nhà trường chứ không phải cố vấn đứng bên cạnh.",
        "Bẫy cực tinh vi: Yếu tố 'quyết định trực tiếp' sự hình thành nhân cách là hoạt động tích cực của cá nhân người học, còn giáo dục/nhà giáo giữ vai trò chủ đạo!",
        "Sai ở vế sau: Chức năng quản lí hành chính chỉ là một phần trong công tác chủ nhiệm, không khái quát hết vai trò chủ đạo về chuyên môn sư phạm của đội ngũ giáo viên."
      ],
      "Trong lí luận về nghề dạy học, cần tách bạch rạch ròi vai trò của nhà giáo trên hai bình diện: đối với <strong>xã hội</strong> là <strong>lực lượng trực tiếp</strong> đào tạo thế hệ trẻ; đối với <strong>nhà trường</strong> là <strong>lực lượng chủ đạo (nòng cốt)</strong> quyết định trực tiếp chất lượng giáo dục.",
      "Xã hội = Lực lượng TRỰC TIẾP • Nhà trường = Lực lượng CHỦ ĐẠO (nòng cốt). Tránh nhầm với 'quyết định trực tiếp' của hoạt động cá nhân!",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-002", 1, "1.1", "medium", 2,
      "Nhận định <em>“Không một hệ thống giáo dục nào có thể vươn cao hơn tầm vóc của những người thầy làm việc trong hệ thống đó”</em> gắn liền với tác giả hoặc nhà giáo dục nào sau đây?",
      [
        "Raja Roy Singh (UNESCO).",
        "J.A. Cômenxki (Comenius).",
        "A.F. Đixtecvec (Diesterweg).",
        "V.A. Xukhômlinxki."
      ],
      0,
      [
        "Chính xác: Đây là luận điểm nổi tiếng của Raja Roy Singh (UNESCO, 1994) khẳng định chất lượng đội ngũ nhà giáo là trần giới hạn của mọi hệ thống giáo dục.",
        "J.A. Cômenxki gắn với hình ảnh 'người chuyển giao ngọn đuốc của nền văn minh' và 'dưới ánh mặt trời không có chức vụ nào ưu việt cho bằng'.",
        "A.F. Đixtecvec gắn với câu nói phân biệt người giáo viên bình thường mang chân lí đến và người giáo viên giỏi dạy trò đi tìm chân lí.",
        "V.A. Xukhômlinxki gắn với cảnh báo sai lầm trong lao động của người giáo viên gây hậu quả nặng nề nhất và ví tâm hồn trẻ thơ như cánh hoa hồng."
      ],
      "Chuyên gia giáo dục <strong>Raja Roy Singh (UNESCO)</strong> khẳng định tầm vóc của đội ngũ nhà giáo quyết định trực tiếp chất lượng và giới hạn phát triển của cả nền giáo dục — qua đó nhấn mạnh vai trò nòng cốt không thể thay thế của người thầy.",
      "Raja Roy Singh = Hệ thống GD không vươn cao hơn tầm vóc người thầy • Cômenxki = Ngọn đuốc văn minh • Đixtecvec = Dạy trò tìm chân lí.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-003", 1, "1.1", "hard", 1,
      "Theo Luật Giáo dục năm 2019, nội dung nào dưới đây là <strong>QUYỀN</strong> của nhà giáo chứ <strong>KHÔNG</strong> phải nhiệm vụ của nhà giáo?",
      [
        "Giảng dạy theo chuyên môn đào tạo.",
        "Giảng dạy, giáo dục theo mục tiêu, nguyên lí giáo dục.",
        "Thực hiện đầy đủ và có chất lượng chương trình giáo dục.",
        "Học tập, rèn luyện để nâng cao trình độ chuyên môn, nghiệp vụ."
      ],
      0,
      [
        "Chính xác: Khoản 1 Điều 70 Luật Giáo dục 2019 quy định '(Được) giảng dạy theo chuyên môn đào tạo' — đây là quyền lợi chuyên môn nhà giáo được bảo đảm thụ hưởng.",
        "Đây là khoản 1 Điều 69 (Nhiệm vụ của nhà giáo): trách nhiệm phải giảng dạy, giáo dục đúng mục tiêu và nguyên lí giáo dục.",
        "Đây cũng thuộc khoản 1 Điều 69 (Nhiệm vụ của nhà giáo): bổn phận thực hiện đầy đủ và có chất lượng chương trình giáo dục.",
        "Bẫy rất dễ nhầm! Khoản 4 Điều 69 quy định 'Học tập, rèn luyện để nâng cao phẩm chất đạo đức, trình độ chính trị, chuyên môn, nghiệp vụ...' là NHIỆM VỤ tự rèn luyện; còn quyền ở Điều 70 là '(Được) đào tạo, bồi dưỡng nâng cao trình độ...'."
      ],
      "Khi lược bỏ chữ <em>“Được”</em> ở đầu câu, cả bốn phương án đều rất gần nhau về từ vựng chuyên môn. Điểm phân ranh theo Luật Giáo dục 2019: <strong>“Giảng dạy theo chuyên môn đào tạo”</strong> là <strong>QUYỀN</strong> (khoản 1 Điều 70), còn 3 phương án còn lại đều thuộc <strong>NHIỆM VỤ</strong> tại Điều 69.",
      "Phân biệt cực kỹ cặp dễ dính bẫy: 'Giảng dạy theo chuyên môn đào tạo' + 'Đào tạo, bồi dưỡng...' = QUYỀN • 'Giảng dạy theo mục tiêu/nguyên lí' + 'Học tập, rèn luyện nâng cao trình độ...' = NHIỆM VỤ.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-004", 1, "1.1", "hard", 1,
      "Đối chiếu quy định tại Điều 69 và Điều 70 Luật Giáo dục năm 2019, nội dung nào sau đây thuộc về <strong>NHIỆM VỤ</strong> của nhà giáo?",
      [
        "Học tập, rèn luyện để nâng cao phẩm chất đạo đức, trình độ chính trị, chuyên môn, nghiệp vụ và đổi mới phương pháp.",
        "Đào tạo, bồi dưỡng nâng cao trình độ chính trị, chuyên môn, nghiệp vụ và hưởng nguyên lương khi được cử đi học.",
        "Hợp đồng thỉnh giảng, nghiên cứu khoa học tại cơ sở giáo dục khác khi bảo đảm hoàn thành nhiệm vụ nơi công tác.",
        "Tôn trọng, bảo vệ nhân phẩm, danh dự, thân thể và nghỉ hè cùng các ngày nghỉ khác theo quy định của pháp luật."
      ],
      0,
      [
        "Chính xác: 'Học tập, rèn luyện để nâng cao phẩm chất đạo đức, trình độ chính trị, chuyên môn, nghiệp vụ, đổi mới phương pháp, nêu gương tốt' là Nhiệm vụ tại khoản 4 Điều 69.",
        "Đây là Quyền tại khoản 2 Điều 70 Luật GD 2019 & Điều 29 TT 32/2020: nhà giáo được đào tạo, bồi dưỡng và hưởng nguyên lương, phụ cấp khi cơ quan có thẩm quyền cử đi học.",
        "Đây là Quyền tại khoản 3 Điều 70: nhà giáo được hợp đồng thỉnh giảng, NCKH tại cơ sở khác khi hoàn thành nhiệm vụ và được Hiệu trưởng đồng ý bằng văn bản.",
        "Đây là Quyền tại khoản 4 và khoản 5 Điều 70: nhà giáo được tôn trọng, bảo vệ nhân phẩm, danh dự, thân thể và được nghỉ hè theo quy định."
      ],
      "Cần phân biệt sắc nét cặp từ khóa <strong>“Học tập, rèn luyện để nâng cao...”</strong> (bổn phận tự thân phải làm → <strong>Nhiệm vụ</strong>, Điều 69) với <strong>“Đào tạo, bồi dưỡng nâng cao trình độ...”</strong> (chế độ nhà nước/nhà trường bảo đảm cho GV thụ hưởng → <strong>Quyền</strong>, Điều 70).",
      "Học tập, rèn luyện + đổi mới phương pháp + nêu gương = Nhiệm vụ • Đào tạo, bồi dưỡng + thỉnh giảng + bảo vệ thân thể + nghỉ hè = Quyền.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-005", 1, "1.1", "hard", 2,
      "Xét bốn mệnh đề quy định đối với nhà giáo phổ thông dưới đây, mệnh đề nào <strong>KHÔNG</strong> phải là quyền của nhà giáo theo Luật Giáo dục năm 2019 và Điều lệ trường trung học hiện hành?",
      [
        "Tôn trọng nhân cách, đối xử công bằng và bảo vệ các quyền, lợi ích chính đáng của người học.",
        "Tôn trọng, bảo vệ nhân phẩm, danh dự và thân thể trong quá trình thực hiện hoạt động nghề nghiệp.",
        "Hưởng nguyên lương, phụ cấp theo lương khi cơ quan có thẩm quyền cử đi đào tạo, bồi dưỡng nâng chuẩn.",
        "Hợp đồng thỉnh giảng, nghiên cứu khoa học tại cơ sở khác khi hoàn thành nhiệm vụ và được Hiệu trưởng đồng ý bằng văn bản."
      ],
      0,
      [
        "Chính xác: Hành vi tôn trọng nhân cách, đối xử công bằng và bảo vệ lợi ích chính đáng của NGƯỜI HỌC là trách nhiệm pháp lí mà nhà giáo phải thực hiện — tức NHIỆM VỤ (khoản 3 Điều 69).",
        "Đây là QUYỀN của nhà giáo (khoản 4 Điều 70): nhà giáo là đối tượng được pháp luật và xã hội tôn trọng, bảo vệ nhân phẩm, danh dự và thân thể.",
        "Đây là QUYỀN của nhà giáo (Điều 29 TT 32/2020) khi được cơ quan có thẩm quyền cử đi học tập, bồi dưỡng nâng cao trình độ.",
        "Đây là QUYỀN của nhà giáo (khoản 3 Điều 70 Luật GD 2019 & Điều 29 TT 32/2020)."
      ],
      "Hai phương án đầu sử dụng gần như cùng một hệ từ ngữ về sự tôn trọng và bảo vệ nhưng đối tượng hưởng lợi trái ngược nhau: bảo vệ nhân phẩm, danh dự, thân thể của <strong>nhà giáo</strong> là <strong>Quyền</strong>; còn tôn trọng nhân cách, bảo vệ lợi ích chính đáng của <strong>người học</strong> là <strong>Nhiệm vụ</strong>.",
      "Đọc kỹ chủ ngữ – tân ngữ khi đề bỏ chữ 'Được': Bảo vệ cho GV = Quyền • Tôn trọng & bảo vệ cho người học = Nhiệm vụ.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-006", 1, "1.1", "hard", 2,
      "Cho các nhận định sau về nhiệm vụ và quyền hạn của giáo viên trường trung học theo Thông tư 32/2020/TT-BGDĐT và Luật Giáo dục năm 2019:<br/>(1) Gương mẫu thực hiện nghĩa vụ pháp lí, điều lệ nhà trường và quy tắc ứng xử.<br/>(2) Trau dồi đạo đức, nêu cao tinh thần trách nhiệm, giữ gìn phẩm chất, danh dự, uy tín nhà giáo.<br/>(3) Hợp đồng thỉnh giảng tại cơ sở giáo dục khác phải có sự đồng ý của Hiệu trưởng bằng văn bản.<br/>(4) Giảng dạy theo chuyên môn sở trường cá nhân không phụ thuộc bằng cấp đào tạo.<br/>Những nhận định nào là <strong>CHÍNH XÁC</strong>?",
      [
        "(2) và (3).",
        "(1) và (2).",
        "(1), (2) và (3).",
        "(2), (3) và (4)."
      ],
      0,
      [
        "Chính xác: Chỉ có (2) ('nêu cao tinh thần trách nhiệm') và (3) ('được sự đồng ý của Hiệu trưởng bằng văn bản' khi thỉnh giảng) là đúng nguyên văn quy định pháp lí.",
        "Sai vì (1) đã bị tráo từ: văn bản quy định 'nghĩa vụ công dân', không phải 'nghĩa vụ pháp lí'.",
        "Sai vì (1) dùng sai cụm từ 'nghĩa vụ pháp lí' thay cho 'nghĩa vụ công dân'.",
        "Sai vì (4) đã bị tráo từ: Điều 70 quy định 'Được giảng dạy theo chuyên môn đào tạo', không phải 'chuyên môn sở trường cá nhân không phụ thuộc bằng cấp'."
      ],
      "Đề thi thường cài bẫy tráo 1–2 từ ngữ pháp lí rất sát nghĩa: chuẩn văn bản là <strong>“nghĩa vụ công dân”</strong> (≠ nghĩa vụ pháp lí), <strong>“tinh thần trách nhiệm”</strong> (≠ tinh thần xung kích), <strong>“chuyên môn đào tạo”</strong> (≠ chuyên môn yêu thích/sở trường), và hợp đồng thỉnh giảng phải <strong>“được sự đồng ý của Hiệu trưởng bằng văn bản”</strong>.",
      "Kiểm tra 3 cụm pháp lý chuẩn từng chữ: Nghĩa vụ CÔNG DÂN • Tinh thần TRÁCH NHIỆM • Chuyên môn ĐÀO TẠO • Thỉnh giảng có đồng ý của Hiệu trưởng BẰNG VĂN BẢN.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-007", 1, "1.2", "hard", 1,
      "Điểm khác biệt căn bản giữa <strong>hoạt động sư phạm</strong> theo nghĩa khoa học giáo dục học với hoạt động giáo dục diễn ra trong đời sống gia đình và cộng đồng là gì?",
      [
        "Là hoạt động nghề nghiệp chuyên biệt do nhà giáo được đào tạo thực hiện có mục đích, kế hoạch và phương pháp khoa học tại các cơ sở giáo dục.",
        "Là quá trình tương tác giáo dục phát sinh tự phát trong mọi hoàn cảnh giao tiếp xã hội nhằm truyền đạt kinh nghiệm ứng xử hằng ngày cho trẻ.",
        "Là hoạt động tổ chức lao động sản xuất vật chất kết hợp với bồi dưỡng đạo đức nghề nghiệp do các tổ chức đoàn thể xã hội trực tiếp đảm nhận.",
        "Là quá trình tự học và tự điều chỉnh hành vi hoàn toàn độc lập của từng cá nhân người học dưới sự tác động gián tiếp của môi trường xã hội."
      ],
      0,
      [
        "Chính xác: Theo nghĩa khoa học, hoạt động sư phạm mang tính nghề nghiệp chuyên biệt của người thầy được đào tạo bài bản tại thiết chế trường học, diễn ra có mục đích, kế hoạch, chương trình và phương pháp khoa học.",
        "Đây là đặc điểm của giáo dục tự phát / giáo dục theo nghĩa xã hội rộng trong đời sống thường nhật, chưa phải hoạt động sư phạm chuyên nghiệp.",
        "Sai ở bản chất loại hình lao động: hoạt động sư phạm thuộc lĩnh vực sản xuất phi vật chất do nhà giáo đảm nhận tại cơ sở giáo dục.",
        "Đây là khái niệm tự giáo dục của cá nhân, tách khỏi vai trò tổ chức nghề nghiệp chủ đạo của nhà sư phạm."
      ],
      "Trong đời sống xã hội ai cũng có thể tham gia giáo dục theo kinh nghiệm tự phát, nhưng <strong>hoạt động sư phạm</strong> là <strong>hoạt động nghề nghiệp chuyên biệt</strong> do đội ngũ nhà giáo được đào tạo bài bản tiến hành một cách có mục đích, kế hoạch, nội dung và phương pháp khoa học trong cơ sở giáo dục.",
      "Sư phạm (nghĩa khoa học) = Hoạt động NGHỀ NGHIỆP CHUYÊN BIỆT + được đào tạo bài bản + có mục đích, kế hoạch tại cơ sở GD.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-008", 1, "1.2", "hard", 2,
      "Xuất phát từ đặc thù của <strong>đối tượng hoạt động sư phạm</strong> là con người đang phát triển có tâm lí và ý thức riêng, hệ quả tất yếu nào đặt ra đối với quá trình tác động của người giáo viên?",
      [
        "Hoạt động sư phạm chỉ đạt kết quả bền vững khi chuyển hóa được quá trình giáo dục của người thầy thành quá trình tự học, tự giáo dục của người học.",
        "Hoạt động sư phạm đòi hỏi người thầy xây dựng một khuôn mẫu tác động thống nhất tuyệt đối để giảm thiểu sự khác biệt tâm lí giữa các học sinh.",
        "Hoạt động sư phạm tập trung ưu tiên việc kiểm soát chặt chẽ hành vi bên ngoài của người học trước khi cần quan tâm đến động cơ và nhu cầu nội tâm.",
        "Hoạt động sư phạm có thể dự báo chính xác tuyệt đối kết quả đầu ra như quy trình kĩ thuật nếu người giáo viên tuân thủ nghiêm ngặt giáo án đã soạn."
      ],
      0,
      [
        "Chính xác: Vì người học là chủ thể có ý thức, tình cảm, vốn sống riêng và tiếp nhận tác động có chọn lọc, nên mọi tác động bên ngoài của thầy chỉ kết trái khi kích hoạt và thống nhất được với quá trình tự giáo dục của trò.",
        "Sai: Không thể và không được xóa bỏ sự khác biệt cá nhân của người học bằng khuôn mẫu đồng loạt; trái lại phải cá biệt hóa tác động.",
        "Sai: Tác động sư phạm phải đi từ thấu hiểu nhu cầu, động cơ bên trong để chuyển hóa thành hành vi tự giác thay vì thuần túy kiểm soát hình thức bên ngoài.",
        "Sai: Đặc thù của đối tượng con người sống động khiến hoạt động sư phạm không thể vận hành theo cơ chế máy móc nhân – quả tuyến tính như sản xuất kĩ thuật."
      ],
      "Khác với vật liệu vô tri trong sản xuất công nghiệp, <strong>đối tượng của hoạt động sư phạm</strong> là <strong>con người đang trưởng thành có ý thức, tình cảm và thái độ chọn lọc</strong>. Do đó, hoạt động sư phạm chỉ thực sự thành công khi thống nhất biện chứng giữa <em>giáo dục của thầy</em> và <em>tự giáo dục, tự hoàn thiện của trò</em>.",
      "Đối tượng là con người có ý thức → Hệ quả cốt tử: Phải chuyển hóa GIÁO DỤC thành TỰ GIÁO DỤC của người học!",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-009", 1, "1.2", "medium", 1,
      "Nhà giáo dục Nga K.D. Usinxki khẳng định: <em>“Không một sách giáo khoa, một lời khuyên răn hay một hình phạt, khen thưởng nào có thể thay thế được ảnh hưởng cá nhân của người thầy đối với học sinh”</em>. Luận điểm này chứng minh trực tiếp vai trò của thành tố nào trong cấu trúc hoạt động sư phạm?",
      [
        "Nhân cách của người giáo viên với tư cách là công cụ lao động quan trọng nhất, chủ yếu nhất.",
        "Hệ thống tri thức khoa học bộ môn với tư cách là nội dung cốt lõi của chương trình giáo dục.",
        "Nhân cách toàn diện của người học với tư cách là sản phẩm tinh thần cao quý nhất của nghề giáo.",
        "Bầu không khí văn hóa nhà trường với tư cách là điều kiện môi trường sư phạm có chọn lọc."
      ],
      0,
      [
        "Chính xác: Sách giáo khoa, lời khuyên răn, thưởng – phạt đều là phương tiện/công cụ bổ trợ, nhưng K.D. Usinxki khẳng định sức mạnh giáo dục sâu sắc nhất bắt nguồn từ nhân cách sống của người thầy — công cụ quan trọng nhất của HĐSP.",
        "Sai: Câu trích dẫn đặt sách giáo khoa (tri thức) xuống dưới ảnh hưởng cá nhân (nhân cách) của người thầy.",
        "Sai: Ở đây đang nói về 'ảnh hưởng cá nhân của người thầy' (phương tiện tác động = công cụ), không phải sản phẩm ở phía người học.",
        "Sai: Không đề cập đến không gian hay bầu không khí môi trường vật chất/văn hóa cấp trường."
      ],
      "Hệ thống công cụ của hoạt động sư phạm gồm tri thức – kĩ năng nghề nghiệp, các dạng hoạt động – giao lưu, thiết bị dạy học và <strong>nhân cách của người giáo viên</strong>. Trong đó, <strong>nhân cách của người giáo viên là công cụ quan trọng nhất, chủ yếu nhất và không thể thay thế</strong>.",
      "K.D. Usinxki: dùng nhân cách giáo dục nhân cách → Công cụ quan trọng nhất của HĐSP = NHÂN CÁCH NGƯỜI GIÁO VIÊN.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-010", 1, "1.2", "hard", 2,
      "Xét cấu trúc các thành tố của hoạt động sư phạm, nhận định nào sau đây là <strong>KHÔNG ĐÚNG</strong> khi phân tích về <strong>công cụ</strong> và <strong>môi trường</strong> của hoạt động sư phạm?",
      [
        "Môi trường sư phạm được tổ chức có chọn lọc khoa học nên phải tách biệt hoàn toàn với những biến động của đời sống xã hội bên ngoài để bảo vệ học sinh.",
        "Công cụ của hoạt động sư phạm bao gồm hệ thống tri thức – kĩ năng nghề nghiệp, các dạng hoạt động giao lưu, thiết bị kĩ thuật và nhân cách người thầy.",
        "Môi trường sư phạm không chỉ bảo đảm tính an toàn, nhân văn trong hiện tại mà còn luôn mang tính định hướng tới tương lai của người học.",
        "Hoạt động sư phạm thuộc lĩnh vực lao động sản xuất phi vật chất nên kết quả của nó không tạo ra hàng hóa hữu hình trực tiếp trên thị trường."
      ],
      0,
      [
        "Chính xác (đây là nhận định KHÔNG ĐÚNG cần chọn): Giáo trình khẳng định môi trường sư phạm được tổ chức có chọn lọc trên cơ sở khoa học, NHƯNG KHÔNG tách rời, KHÔNG xa lạ với đời sống thực tiễn xã hội!",
        "Nhận định này ĐÚNG: phản ánh đủ cấu trúc các nhóm công cụ của hoạt động sư phạm.",
        "Nhận định này ĐÚNG: môi trường sư phạm luôn định hướng tới tương lai (đào tạo thế hệ hôm nay cho xã hội 5–20 năm sau).",
        "Nhận định này ĐÚNG: lao động sư phạm là lao động trí óc đặc biệt thuộc lĩnh vực sản xuất phi vật chất, tạo ra nhân cách con người."
      ],
      "Một chi tiết rất tinh vi trong phần <strong>môi trường và điều kiện của hoạt động sư phạm</strong>: môi trường nhà trường có tính <strong>chọn lọc khoa học</strong> (lọc bỏ yếu tố độc hại, tổ chức chuẩn mực) nhưng tuyệt đối <strong>không đóng kín tách biệt khỏi đời sống thực tiễn xã hội</strong>, đồng thời luôn mang tính <strong>định hướng tới tương lai</strong>.",
      "Môi trường HĐSP: Có chọn lọc khoa học + KHÔNG tách rời thực tiễn xã hội + Định hướng tới TƯƠNG LAI.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-011", 1, "1.2", "hard", 1,
      "Khi phân tích đặc trưng của <strong>sản phẩm hoạt động sư phạm</strong>, điểm khác biệt mang tính nguyên tắc giữa sản phẩm của nghề dạy học với sản phẩm trong các ngành sản xuất vật chất là gì?",
      [
        "Là sản phẩm tinh thần kết tinh trong nhân cách người học do nhiều lực lượng đồng kiến tạo và không cho phép xuất hiện 'phế phẩm' để hủy bỏ làm lại.",
        "Là kết quả chuyển biến tức thời về điểm số học tập của học sinh được đo lường đầy đủ ngay khi kết thúc một học kì hoặc một năm học nhất định.",
        "Là thành quả lao động độc lập do một mình người giáo viên trực tiếp tạo hình trên đối tượng người học thông qua hệ thống thiết bị dạy học hiện đại.",
        "Là hệ thống chuẩn mực đạo đức và tri thức khoa học mới do đội ngũ giáo viên phổ thông sáng tạo ra để bổ sung vào kho tàng văn hóa nhân loại."
      ],
      0,
      [
        "Chính xác: Sản phẩm HĐSP là nhân cách người học (sản phẩm phi vật chất), có độ trễ thời gian, là kết quả tổng hợp của tập thể sư phạm – gia đình – xã hội – tự giáo dục, và không được phép tạo 'phế phẩm' như sản xuất công nghiệp.",
        "Sai ở chữ 'tức thời' và 'điểm số': nhân cách hình thành lâu dài có độ trễ, không thu gọn vào điểm số một học kì.",
        "Sai: Không bao giờ do một mình giáo viên đơn phương tạo hình mà là kết tinh cộng hưởng của nhiều giáo viên, gia đình, xã hội và chính nỗ lực của người học.",
        "Sai: Tri thức và chuẩn mực là nội dung/công cụ truyền thụ, còn sản phẩm cuối cùng của HĐSP là nhân cách phát triển ở người học."
      ],
      "Sản phẩm của hoạt động sư phạm là <strong>nhân cách toàn diện của người học</strong> (sản phẩm tinh thần, phi vật chất). Chính vì mang tính <strong>đồng kiến tạo lâu dài</strong> và gắn liền với số phận một con người, nên sai lầm trong lao động sư phạm gây hậu quả nặng nề, không thể coi như phế phẩm vật chất để bỏ đi làm lại (V.A. Xukhômlinxki).",
      "Sản phẩm HĐSP = Nhân cách người học (phi vật chất • đồng kiến tạo nhiều lực lượng • có độ trễ • không được phép tạo 'phế phẩm').",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-012", 1, "1.2", "hard", 2,
      "Trong tiết thực hành Vật lí tại phòng thí nghiệm đạt chuẩn ánh sáng và thông gió, cô giáo dùng bộ thí nghiệm quang học kết hợp phong thái điềm đạm, chuẩn mực để hướng dẫn học sinh lớp 11 tự đo chiết suất và hình thành tác phong trung thực khoa học. Hãy xác định đúng vị trí của: <em>(I) Phòng thí nghiệm đạt chuẩn</em>; <em>(II) Phong thái chuẩn mực của cô giáo và bộ dụng cụ quang học</em>; <em>(III) Tác phong trung thực khoa học hình thành ở học sinh</em>.",
      [
        "(I) Môi trường/điều kiện — (II) Công cụ — (III) Sản phẩm.",
        "(I) Công cụ vật chất — (II) Mục đích — (III) Đối tượng.",
        "(I) Môi trường/điều kiện — (II) Đối tượng — (III) Công cụ.",
        "(I) Sản phẩm vật chất — (II) Công cụ — (III) Mục đích."
      ],
      0,
      [
        "Chính xác: Không gian phòng thí nghiệm đạt chuẩn là điều kiện/môi trường sư phạm; nhân cách (phong thái chuẩn mực) của GV cùng thiết bị thí nghiệm là công cụ tác động; phẩm chất trung thực hình thành nơi người học là sản phẩm.",
        "Sai: Phòng thí nghiệm là điều kiện không gian, không phải công cụ; phong thái cô giáo là công cụ chứ không phải mục đích; học sinh mới là đối tượng.",
        "Sai: Phong thái cô giáo và dụng cụ là công cụ (không phải đối tượng); tác phong hình thành ở HS là sản phẩm kết quả (không phải công cụ).",
        "Sai: Phòng thí nghiệm là điều kiện có sẵn trước tiết dạy chứ không phải sản phẩm của hoạt động sư phạm; phẩm chất đã hình thành thực tế ở HS là sản phẩm."
      ],
      "Trong tình huống sư phạm cụ thể, cần tách bạch 5 thành tố: <strong>Mục đích</strong> (dự kiến trước khi dạy) • <strong>Đối tượng</strong> (học sinh) • <strong>Công cụ</strong> (nhân cách GV, tri thức, ngôn ngữ, thiết bị dùng để tác động) • <strong>Điều kiện/Môi trường</strong> (không gian lớp/phòng thí nghiệm, bầu không khí) • <strong>Sản phẩm</strong> (phẩm chất, năng lực thực tế hình thành ở HS).",
      "Không gian diễn ra = Môi trường/Điều kiện • Cái GV dùng tác động = Công cụ • Cái kết tinh thực tế ở HS = Sản phẩm.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-013", 1, "1.2", "hard", 1,
      "Khi thiết kế bài dạy, thầy Nam vận dụng lí thuyết vùng phát triển gần của Vưgốtxki để phân tầng nhiệm vụ vừa sức cho học sinh (Hành động 1). Trong giờ học, thấy một em lơ đãng buồn bã vì chuyện gia đình, thầy không phê bình ngay mà tế nhị đổi cách gọi nhóm và hẹn trò chuyện riêng cuối buổi (Hành động 2). Hai hành động trên lần lượt phản ánh rõ nét cặp tính chất nào của hoạt động sư phạm?",
      [
        "Hành động 1: Tính khoa học — Hành động 2: Tính nghệ thuật.",
        "Hành động 1: Tính nghệ thuật — Hành động 2: Tính khoa học.",
        "Hành động 1: Tính mục đích — Hành động 2: Tính hành chính.",
        "Hành động 1: Tính phổ biến — Hành động 2: Tính giai cấp."
      ],
      0,
      [
        "Chính xác: Vận dụng hệ thống quy luật tâm lí học – giáo dục học để thiết kế nhiệm vụ dạy học là Tính khoa học; nhạy cảm thấu hiểu tâm lí cá biệt và khéo léo ứng xử sư phạm tế nhị trong tình huống bất ngờ là Tính nghệ thuật.",
        "Sai vì đảo ngược hoàn toàn hai tính chất khoa học và nghệ thuật.",
        "Sai: Hành động 2 là ứng xử sư phạm tinh tế, nhân văn chứ không phải biện pháp hành chính.",
        "Sai: Tính phổ biến và tính giai cấp là các tính chất xã hội của giáo dục nói chung, không phải cặp đặc trưng nghiệp vụ của hoạt động sư phạm."
      ],
      "Hoạt động sư phạm thống nhất biện chứng giữa <strong>tính khoa học</strong> (dựa trên tri thức chuẩn xác và các quy luật Tâm lí học, Sinh lí học, Giáo dục học) và <strong>tính nghệ thuật</strong> (sự nhạy bén, sáng tạo và khéo léo ứng xử sư phạm tài tình trước từng tình huống và cá nhân học sinh cụ thể).",
      "Dựa quy luật TLH/GDH để thiết kế = Tính khoa học • Ứng xử tế nhị, cảm hóa linh hoạt từng tình huống = Tính nghệ thuật.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-014", 1, "1.3", "hard", 1,
      "Trong cấu trúc hệ thống phẩm chất nghề nghiệp của người giáo viên phổ thông, yếu tố nào được xác định là <strong>phẩm chất tình cảm cốt lõi, quan trọng bậc nhất</strong> tạo nên sức cảm hóa bền vững của nhà giáo?",
      [
        "Lòng yêu người, đặc biệt là lòng yêu thương học sinh gắn liền với sự tôn trọng và yêu cầu hợp lí.",
        "Sự say mê nghiên cứu hàn lâm đối với tri thức chuyên sâu của bộ môn khoa học mình phụ trách.",
        "Tính nghiêm khắc, quyết đoán trong việc duy trì tuyệt đối kỉ luật và trật tự hành chính lớp học.",
        "Ý thức tuân thủ chặt chẽ các quy định chế độ làm việc, hồ sơ chuyên môn và tiến độ chương trình."
      ],
      0,
      [
        "Chính xác: Trong các phẩm chất nhân cách nhà giáo (thế giới quan, lí tưởng nghề, tình cảm nghề, đạo đức ý chí), lòng yêu người — trước hết là lòng yêu thương học sinh chân thành đi cùng tôn trọng và yêu cầu hợp lí — là hạt nhân tình cảm cốt lõi nhất.",
        "Say mê chuyên môn là một mặt quan trọng của lòng yêu nghề, nhưng chưa phải hạt nhân tình cảm hướng tới đối tượng con người (học sinh).",
        "Nghiêm khắc hành chính nếu tách rời tình yêu thương và tôn trọng sẽ dễ rơi vào độc đoán, khô cứng.",
        "Ý thức kỉ luật và trách nhiệm hành chính thuộc nhóm phẩm chất ý chí – tác phong, không phải hạt nhân tình cảm nghề nghiệp."
      ],
      "Nghề dạy học là nghề tương tác trực tiếp với tâm hồn con người, nên trong cấu trúc phẩm chất nghề nghiệp (thế giới quan khoa học, lí tưởng nghề nghiệp, tình cảm nghề nghiệp, đạo đức – ý chí), <strong>lòng yêu người, đặc biệt là lòng yêu thương học sinh</strong> là phẩm chất tình cảm nền tảng và quan trọng bậc nhất.",
      "Hạt nhân tình cảm nghề giáo = LÒNG YÊU NGƯỜI, đặc biệt là LÒNG YÊU THƯƠNG HỌC SINH.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-015", 1, "1.3", "hard", 2,
      "Trong hệ thống 05 nhóm năng lực nghề nghiệp của giáo viên phổ thông, kĩ năng <em>“phát hiện vấn đề nảy sinh từ thực tiễn lớp học, lập đề cương, triển khai giải pháp tác động và đánh giá hiệu quả cải tiến”</em> thuộc nhóm năng lực nào sau đây?",
      [
        "Năng lực nghiên cứu khoa học sư phạm ứng dụng.",
        "Năng lực nghiên cứu khoa học cơ bản liên ngành.",
        "Năng lực tìm hiểu và nắm vững đặc điểm học sinh.",
        "Năng lực tự học, tự bồi dưỡng và phát triển bản thân."
      ],
      0,
      [
        "Chính xác: Đây là 4 kĩ năng thành phần đầy đủ của Nhóm năng lực nghiên cứu khoa học sư phạm ứng dụng (nhóm 3/5 nhóm năng lực GVPT).",
        "Bẫy từ khóa! Giáo viên phổ thông cần năng lực 'Nghiên cứu khoa học SƯ PHẠM ỨNG DỤNG' nhằm cải tiến trực tiếp thực tiễn dạy học – giáo dục, không phải nghiên cứu khoa học cơ bản hàn lâm.",
        "Nhóm tìm hiểu HS gồm tìm hiểu tâm sinh lí, hoàn cảnh, nhu cầu, tập thể lớp và dự báo phát triển của HS.",
        "Nhóm tự học, tự bồi dưỡng gồm thích ứng đổi mới, tự bồi dưỡng suốt đời, quản trị bản thân và ứng dụng ngoại ngữ/CNTT."
      ],
      "Năm nhóm năng lực nghề nghiệp của GV phổ thông gồm: (1) Tìm hiểu và nắm vững đặc điểm HS; (2) Tổ chức dạy học và giáo dục; (3) <strong>Nghiên cứu khoa học sư phạm ứng dụng</strong>; (4) Hoạt động xã hội (giao tiếp, phối hợp, tham vấn, xử lí tình huống); (5) Tự học, tự bồi dưỡng và phát triển bản thân.",
      "Nhớ chính xác từng chữ Nhóm 3: Năng lực NGHIÊN CỨU KHOA HỌC SƯ PHẠM ỨNG DỤNG (≠ NCKH cơ bản!).",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-016", 1, "1.3", "hard", 2,
      "Đối chiếu 05 nhóm năng lực nghề nghiệp của giáo viên phổ thông, bộ kĩ năng gồm: <em>giao tiếp sư phạm thuyết phục; phối hợp các lực lượng trong và ngoài nhà trường; tham vấn tâm lí – hướng nghiệp; xử lí tình huống sư phạm</em> được xếp chung vào nhóm năng lực nào?",
      [
        "Năng lực hoạt động xã hội.",
        "Năng lực tổ chức dạy học và giáo dục.",
        "Năng lực tìm hiểu và nắm vững đặc điểm học sinh.",
        "Năng lực tự học, tự bồi dưỡng và phát triển bản thân."
      ],
      0,
      [
        "Chính xác: Trong phân loại 5 nhóm năng lực nghề nghiệp của GVPT, cả 4 kĩ năng (giao tiếp sư phạm, phối hợp lực lượng, tham vấn/hỗ trợ và xử lí tình huống) hợp thành Nhóm năng lực hoạt động xã hội.",
        "Bẫy rất dễ chọn nhầm! Nhóm tổ chức dạy học và giáo dục gồm 3 kĩ năng lõi: xây dựng kế hoạch DH–GD; vận dụng sáng tạo PP/hình thức tổ chức; kiểm tra đánh giá vì sự tiến bộ của HS.",
        "Nhóm tìm hiểu HS tập trung vào chẩn đoán đặc điểm tâm – sinh lí, nhu cầu, hoàn cảnh cá nhân, tập thể lớp và dự báo xu hướng phát triển.",
        "Nhóm tự học, tự bồi dưỡng tập trung vào thích ứng đổi mới, tự rèn luyện, kĩ năng sống, ngoại ngữ và CNTT."
      ],
      "Đây là chi tiết dễ nhầm nếu không học kỹ bảng 5 nhóm năng lực nghề nghiệp GVPT: các kĩ năng mang tính tương tác liên cá nhân rộng như <strong>giao tiếp sư phạm, phối hợp lực lượng, tham vấn và xử lí tình huống</strong> được xếp vào <strong>Nhóm 4 — Năng lực hoạt động xã hội</strong>.",
      "Nhóm 4 (Hoạt động xã hội) = Giao tiếp SP + Phối hợp lực lượng + Tham vấn/tư vấn + Xử lí tình huống SP.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-017", 1, "1.3", "medium", 1,
      "Theo Điều 72 Luật Giáo dục năm 2019, trường hợp một môn học ở cấp THCS hoặc THPT chưa đủ giáo viên có bằng cử nhân thuộc ngành đào tạo giáo viên thì điều kiện <strong>trình độ chuẩn được đào tạo</strong> của người được tuyển giảng dạy môn học đó là gì?",
      [
        "Có bằng cử nhân chuyên ngành phù hợp và có chứng chỉ bồi dưỡng nghiệp vụ sư phạm.",
        "Có bằng cao đẳng sư phạm đúng chuyên ngành và có ít nhất 02 năm kinh nghiệm trợ giảng.",
        "Có bằng cử nhân chuyên ngành phù hợp và cam kết hoàn thành tập sự 12 tháng tại trường.",
        "Có bằng thạc sĩ chuyên ngành phù hợp trở lên và được miễn chứng chỉ nghiệp vụ sư phạm."
      ],
      0,
      [
        "Chính xác: Khoản 1 Điều 72 Luật GD 2019 quy định GV Tiểu học, THCS, THPT phải có bằng cử nhân ngành đào tạo GV trở lên; trường hợp môn học chưa đủ GV có bằng cử nhân ngành đào tạo GV thì phải có bằng cử nhân chuyên ngành phù hợp VÀ có chứng chỉ bồi dưỡng nghiệp vụ sư phạm.",
        "Sai: Trình độ chuẩn của GV cả 3 cấp Tiểu học, THCS, THPT đều là trình độ Đại học (cử nhân), không còn tuyển bằng Cao đẳng sư phạm (chỉ áp dụng cho bậc Mầm non).",
        "Sai: Thiếu điều kiện bắt buộc là 'chứng chỉ bồi dưỡng nghiệp vụ sư phạm' theo chương trình của Bộ GD&ĐT.",
        "Sai: Không có quy định miễn chứng chỉ bồi dưỡng nghiệp vụ sư phạm cho người tốt nghiệp chuyên ngành ngoài sư phạm khi dạy phổ thông."
      ],
      "Theo <strong>Điều 72 Luật Giáo dục 2019</strong>, trình độ chuẩn của giáo viên <strong>cả 3 cấp Tiểu học, THCS và THPT đều là Đại học</strong> (bằng cử nhân thuộc ngành đào tạo giáo viên trở lên; hoặc trong trường hợp môn học thiếu nguồn tuyển thì có <strong>bằng cử nhân chuyên ngành phù hợp kèm chứng chỉ bồi dưỡng nghiệp vụ sư phạm</strong>).",
      "Chuẩn GV cấp 1, 2, 3 = ĐẠI HỌC (Cử nhân SP; hoặc Cử nhân chuyên ngành phù hợp + Chứng chỉ NVSP). Mầm non = Cao đẳng SP.",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-018", 1, "1.3", "hard", 2,
      "Đối chiếu chuẩn trình độ được đào tạo của nhà giáo tại Điều 72 Luật Giáo dục năm 2019 đối với bốn bậc học <strong>Mầm non – Tiểu học – THCS – Đại học</strong>, dãy trình độ chuẩn tối thiểu tương ứng lần lượt là:",
      [
        "Cao đẳng sư phạm — Cử nhân — Cử nhân — Thạc sĩ.",
        "Trung cấp sư phạm — Cao đẳng sư phạm — Cử nhân — Thạc sĩ.",
        "Cao đẳng sư phạm — Cao đẳng sư phạm — Cử nhân — Tiến sĩ.",
        "Cử nhân — Cử nhân — Cử nhân — Thạc sĩ."
      ],
      0,
      [
        "Chính xác: Điều 72 Luật GD 2019 quy định: Mầm non = Cao đẳng sư phạm trở lên; Tiểu học, THCS, THPT = Cử nhân (Đại học) trở lên; Giảng viên giảng dạy trình độ đại học = Thạc sĩ trở lên (giảng dạy/hướng dẫn luận văn thạc sĩ, luận án tiến sĩ = Tiến sĩ).",
        "Sai: Đây là các mốc chuẩn cũ từ Luật Giáo dục 2005 đã bị bãi bỏ.",
        "Sai ở hai vị trí: Tiểu học đã nâng lên Cử nhân (Đại học) và giảng dạy trình độ đại học có chuẩn tối thiểu từ Thạc sĩ trở lên.",
        "Sai ở vị trí đầu tiên: Mầm non có trình độ chuẩn tối thiểu là Cao đẳng sư phạm, không phải Cử nhân đại học."
      ],
      "Cần ghi nhớ trọn bộ 4 nấc trình độ chuẩn đào tạo nhà giáo theo <strong>Điều 72 Luật Giáo dục 2019</strong>: <strong>Mầm non</strong> (Cao đẳng sư phạm) • <strong>Tiểu học, THCS, THPT</strong> (đều là Đại học / Cử nhân) • <strong>Giảng dạy đại học</strong> (Thạc sĩ trở lên) • <strong>Giảng dạy thạc sĩ/tiến sĩ</strong> (Tiến sĩ).",
      "Bậc thang Điều 72: Mầm non (CĐSP) → Cấp 1, 2, 3 (Cử nhân/ĐH) → Giảng viên ĐH (Thạc sĩ) → Sau ĐH (Tiến sĩ).",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-019", 1, "1.3", "hard", 1,
      "Theo Chuẩn nghề nghiệp giáo viên cơ sở giáo dục phổ thông (Thông tư 20/2018/TT-BGDĐT), hai tiêu chí <strong>“Tư vấn và hỗ trợ học sinh”</strong> và <strong>“Thực hiện quyền dân chủ trong nhà trường”</strong> lần lượt thuộc các tiêu chuẩn nào?",
      [
        "Tiêu chuẩn 2 (Phát triển chuyên môn, nghiệp vụ) và Tiêu chuẩn 3 (Xây dựng môi trường giáo dục).",
        "Tiêu chuẩn 1 (Phẩm chất nhà giáo) và Tiêu chuẩn 4 (Phát triển mối quan hệ nhà trường, gia đình và xã hội).",
        "Tiêu chuẩn 3 (Xây dựng môi trường giáo dục) và Tiêu chuẩn 4 (Phát triển mối quan hệ nhà trường, gia đình và xã hội).",
        "Tiêu chuẩn 4 (Phát triển mối quan hệ nhà trường, gia đình và xã hội) và Tiêu chuẩn 2 (Phát triển chuyên môn, nghiệp vụ)."
      ],
      0,
      [
        "Chính xác: Theo cấu trúc 5 tiêu chuẩn – 15 tiêu chí (2–5–3–3–2) của TT 20/2018, 'Tư vấn và hỗ trợ học sinh' là Tiêu chí 7 thuộc Tiêu chuẩn 2; 'Thực hiện quyền dân chủ trong nhà trường' là Tiêu chí 9 thuộc Tiêu chuẩn 3.",
        "Sai: Tiêu chuẩn 1 chỉ gồm 2 tiêu chí (Đạo đức nhà giáo & Phong cách nhà giáo); Tiêu chuẩn 4 gồm 3 tiêu chí về phối hợp gia đình – xã hội.",
        "Bẫy rất dễ nhầm: nhiều người tưởng 'Tư vấn hỗ trợ HS' thuộc Môi trường giáo dục (TC3), nhưng TT 20/2018 xếp nó là tiêu chí nghiệp vụ cuối cùng (Tiêu chí 7) của Tiêu chuẩn 2!",
        "Sai ở cả hai vị trí ghép nối."
      ],
      "Thông tư 20/2018/TT-BGDĐT gồm <strong>05 Tiêu chuẩn – 15 Tiêu chí</strong> theo tỷ lệ <code>2 – 5 – 3 – 3 – 2</code>:<br/>• TC1 (1–2): Đạo đức, Phong cách.<br/>• TC2 (3–7): Phát triển CM, Kế hoạch DH-GD, PPDH-GD, KTĐG, <strong>Tư vấn và hỗ trợ HS</strong>.<br/>• TC3 (8–10): Văn hóa nhà trường, <strong>Thực hiện quyền dân chủ</strong>, Trường học an toàn/phòng chống bạo lực.<br/>• TC4 (11–13): Hợp tác CMHS, Phối hợp dạy học, Phối hợp GD đạo đức.<br/>• TC5 (14–15): Ngoại ngữ/tiếng DT, Ứng dụng CNTT.",
      "Mẹo nhớ TT 20/2018 (2–5–3–3–2): Tư vấn hỗ trợ HS = TC2 (Tiêu chí 7) • Quyền dân chủ = TC3 (Tiêu chí 9).",
      "Phòng thi thử • Chương 1"
    ],
    [
      "tk-020", 1, "1.4", "hard", 2,
      "Xét các hình thức phát triển nghề nghiệp giáo viên theo phân loại của OECD (2009) và mô hình <strong>sinh hoạt chuyên môn theo nghiên cứu bài học (Lesson Study)</strong>, cặp nhận định nào sau đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Tự đọc nghiên cứu và thảo luận đồng nghiệp thuộc kênh không chính thức; nghiên cứu bài học lấy quan sát hoạt động học của học sinh làm trọng tâm.",
        "Hội thảo khoa học có cấu trúc và các mô-đun bồi dưỡng thường xuyên thuộc kênh không chính thức; sinh hoạt theo nghiên cứu bài học lấy việc chấm điểm, xếp loại tiết dạy của giáo viên làm trọng tâm.",
        "Quan sát dự giờ tự nguyện với đồng nghiệp thuộc kênh chính thức bắt buộc; sinh hoạt theo nghiên cứu bài học yêu cầu mỗi giáo viên soạn và giảng dạy độc lập để so sánh năng lực cá nhân.",
        "Các khóa đào tạo nâng chuẩn cấp văn bằng thuộc kênh không chính thức; sinh hoạt theo nghiên cứu bài học chỉ áp dụng cho tổ chức chuyên môn các môn Khoa học tự nhiên ở bậc THPT."
      ],
      0,
      [
        "Chính xác: OECD (2009) chia 2 kênh: Chính thức (tập huấn mô-đun, hội thảo, khóa đào tạo có cấu trúc) và Không chính thức (thảo luận hằng ngày, tự đọc sách báo, dự giờ tự nguyện, tự phản tư); còn Lesson Study tập trung quan sát tiến trình và khó khăn HỌC của học sinh để cùng cải tiến bài học.",
        "Sai ở cả hai vế: Hội thảo/mô-đun thuộc kênh CHÍNH THỨC, và Lesson Study tuyệt đối không lấy chấm điểm, bắt lỗi GV làm trọng tâm.",
        "Sai ở cả hai vế: Dự giờ tự nguyện là kênh KHÔNG CHÍNH THỨC, và Lesson Study là quá trình hợp tác cùng thiết kế – cùng suy ngẫm của cả tổ chuyên môn.",
        "Sai ở cả hai vế: Đào tạo cấp bằng thuộc kênh CHÍNH THỨC, và Lesson Study áp dụng cho mọi môn học, mọi cấp học."
      ],
      "Phát triển nghề nghiệp giáo viên kết hợp cả <strong>hoạt động chính thức (Formal)</strong> và <strong>hoạt động không chính thức (Informal)</strong> (OECD, 2009); trong đó <strong>sinh hoạt chuyên môn theo nghiên cứu bài học (Lesson Study)</strong> tạo nên bước chuyển cốt lõi từ dự giờ 'đánh giá người dạy' sang <strong>quan sát, phân tích hoạt động học thực tế của học sinh</strong>.",
      "OECD: Tập huấn/hội thảo/cấp bằng = Chính thức • Tự đọc/thảo luận hằng ngày/tự phản tư = Không chính thức • Lesson Study = Quan sát việc HỌC của HS.",
      "Phòng thi thử • Chương 1"
    ],

    // =========================================================================
    // CHƯƠNG 2: BẢN CHẤT, CHỨC NĂNG & MỤC ĐÍCH GIÁO DỤC (22 CÂU: tk-021 .. tk-042)
    // =========================================================================
    [
      "tk-021", 2, "2.1", "hard", 1,
      "Khi phân tích bản chất của giáo dục với tư cách là một hiện tượng xã hội đặc biệt, điều gì phân biệt ranh giới giữa <strong>cơ chế kế thừa di sản xã hội thông qua giáo dục</strong> với <strong>cơ chế di truyền sinh học</strong> ở con người?",
      [
        "Di truyền sinh học truyền lại các đặc điểm giải phẫu và tư chất qua hệ gen, còn giáo dục truyền thụ và lĩnh hội có ý thức hệ thống kinh nghiệm lịch sử – xã hội tồn tại ngoài mã gen.",
        "Di truyền sinh học chỉ quyết định sự phát triển thể chất thời thơ ấu, còn giáo dục quyết định trực tiếp toàn bộ năng lực sáng tạo mà không cần đến hoạt động thực tiễn của cá nhân.",
        "Di truyền sinh học bảo tồn các tập quán văn hóa và ngôn ngữ dân tộc, còn giáo dục chỉ đảm nhiệm việc trang bị tri thức khoa học kĩ thuật hiện đại tại hệ thống nhà trường chính quy.",
        "Di truyền sinh học tạo nên bản năng thích nghi ổn định suốt đời, còn giáo dục chỉ xuất hiện ở những xã hội đã hình thành chữ viết và phân chia giai cấp đối kháng."
      ],
      0,
      [
        "Chính xác: Kinh nghiệm lịch sử – xã hội của nhân loại (tri thức, ngôn ngữ, đạo đức, văn hóa, công cụ lao động) không được mã hóa trong gen sinh học; thế hệ sau chỉ có thể chiếm lĩnh chúng thông qua cơ chế truyền thụ – lĩnh hội có ý thức là GIÁO DỤC.",
        "Sai ở vế sau: Hoạt động tích cực của cá nhân mới giữ vai trò quyết định trực tiếp, không thể tách giáo dục khỏi hoạt động thực tiễn của người học.",
        "Sai: Ngôn ngữ và tập quán văn hóa là di sản xã hội truyền qua giáo dục – giao tiếp, tuyệt đối không truyền qua di truyền sinh học.",
        "Sai: Giáo dục mang tính phổ biến, vĩnh hằng, xuất hiện ngay từ xã hội công xã nguyên thủy trước khi có chữ viết và giai cấp."
      ],
      "Mỗi cá thể người sinh ra chỉ thừa hưởng qua <strong>di truyền sinh học</strong> các cấu tạo cơ thể và tư chất tự nhiên; còn toàn bộ kho tàng <strong>kinh nghiệm lịch sử – xã hội</strong> (tồn tại ngoài gen) bắt buộc phải được chuyển giao giữa các thế hệ bằng <strong>giáo dục</strong>.",
      "Di truyền = truyền tư chất qua gen • Giáo dục = truyền thụ & lĩnh hội kinh nghiệm lịch sử – xã hội NGOÀI GEN.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-022", 2, "2.1", "hard", 1,
      "Trong giới tự nhiên, nhiều loài động vật bậc cao như sư tử, khỉ hay chim săn mồi có hành vi hướng dẫn con non rình mồi và tập bay. Quan điểm nào sau đây giải thích <strong>ĐÚNG</strong> về bản chất của hiện tượng này dưới góc độ Giáo dục học?",
      [
        "Không phải giáo dục vì là bản năng sinh học lặp lại nguyên mẫu; giáo dục chỉ có ở con người — có ý thức, mục đích và hoạt động sáng tạo.",
        "Đó là hình thức giáo dục sơ khai bậc thấp của giới sinh vật, có chung bản chất với giáo dục ở xã hội công xã nguyên thủy và chỉ khác ở chỗ động vật chưa sáng tạo ra hệ thống chữ viết.",
        "Đó là hoạt động giáo dục mang tính tự phát nhằm bảo tồn nòi giống, nhưng không được xem là hoạt động sư phạm vì thiếu chương trình, trường lớp và đội ngũ chuyên trách.",
        "Đó không phải là giáo dục đơn thuần vì động vật chỉ truyền đạt kĩ năng tìm thức ăn trong giai đoạn con non mới sinh mà không duy trì việc rèn luyện suốt vòng đời cá thể."
      ],
      0,
      [
        "Chính xác: Giáo dục là hiện tượng xã hội ĐẶC BIỆT chỉ có ở loài người! Ở động vật hoàn toàn KHÔNG có giáo dục (dù ở dạng sơ khai hay tự phát) vì động vật chỉ truyền bản năng/tập tính sinh tồn lặp lại nguyên mẫu, thiếu ý thức xã hội và năng lực SÁNG TẠO phát triển cái mới.",
        "Bẫy rất dễ mắc! Dù xã hội công xã nguyên thủy chưa có chữ viết hay trường lớp, con người vẫn có ý thức, ngôn ngữ, chế tạo công cụ và sáng tạo — nên có giáo dục; còn động vật thì tuyệt đối KHÔNG.",
        "Bẫy ngữ nghĩa cực khéo: phủ nhận 'hoạt động sư phạm' nhưng lại thừa nhận đó là 'hoạt động giáo dục tự phát' là SAI bản chất (ở động vật không có cả giáo dục tự phát!).",
        "Sai căn cứ: ranh giới không nằm ở độ dài thời gian kèm cặp con non mà nằm ở ý thức xã hội, ngôn ngữ, lao động và hoạt động SÁNG TẠO của con người."
      ],
      "<strong>Điểm chốt bản chất:</strong> Hành vi truyền tập tính ở động vật <strong>tuyệt đối không phải là giáo dục</strong> (kể cả dạng 'sơ khai' hay 'tự phát'). Giáo dục là hiện tượng xã hội đặc biệt chỉ có ở loài người nhờ <strong>ý thức, mục đích, ngôn ngữ – lao động và hoạt động sáng tạo</strong> làm phong phú thêm vốn kinh nghiệm qua từng thế hệ.",
      "Động vật truyền tập tính ≠ Giáo dục (không sơ khai, không tự phát!). Chìa khóa phân biệt: Con người có Ý THỨC và SÁNG TẠO.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-023", 2, "2.1", "hard", 2,
      "Bốn nhà nghiên cứu đưa ra bốn luận giải khác nhau về mối quan hệ giữa <strong>giáo dục</strong> và sự phát triển nền văn minh nhân loại. Luận giải nào thể hiện đúng nhất nguyên nhân khiến tri thức loài người liên tục tiến bộ vượt bậc qua các thế hệ?",
      [
        "Thế hệ sau không chỉ tiếp nhận nguyên xi vốn kinh nghiệm xã hội sẵn có mà còn lĩnh hội có chọn lọc, phê phán và sáng tạo thêm những giá trị mới cao hơn.",
        "Thế hệ trước chuyển giao toàn bộ tư chất trí tuệ đã tích lũy trong cuộc đời sang thế hệ sau thông qua cơ chế chọn lọc tự nhiên và di truyền sinh học.",
        "Mỗi thế hệ con người đều tự khám phá lại toàn bộ tri thức nhân loại từ điểm khởi đầu bằng trải nghiệm cá nhân độc lập để tránh lệ thuộc vào quá khứ.",
        "Hệ thống giáo dục nhà trường giữ nguyên một khuôn mẫu mục đích, nội dung và phương pháp bất biến qua mọi thời đại để bảo toàn di sản truyền thống."
      ],
      0,
      [
        "Chính xác: Tính kế thừa có chọn lọc gắn liền với năng lực tìm tòi, cải biến và SÁNG TẠO của thế hệ sau giúp kinh nghiệm xã hội loài người tích lũy theo cấp số nhân chứ không lặp lại đơn điệu như bản năng loài vật.",
        "Sai: Tri thức và kinh nghiệm văn hóa xã hội không truyền qua di truyền sinh học (chọn lọc tự nhiên chỉ tác động đặc điểm sinh học).",
        "Sai: Nếu mỗi thế hệ phải làm lại từ con số 0 mà không kế thừa di sản qua giáo dục thì văn minh nhân loại sẽ giậm chân tại chỗ.",
        "Sai: Trái ngược với tính xã hội – lịch sử của giáo dục (giáo dục luôn vận động, đổi mới theo trình độ phát triển xã hội)."
      ],
      "Nhờ giáo dục, thế hệ trẻ vừa <strong>rút ngắn con đường kế thừa</strong> kho tàng kinh nghiệm hàng nghìn năm của nhân loại, vừa phát huy <strong>hoạt động sáng tạo</strong> để bổ sung tri thức, công cụ và giá trị mới vượt lên thế hệ trước.",
      "Kế thừa có chọn lọc + Hoạt động SÁNG TẠO của thế hệ sau → Động lực giúp văn minh loài người không ngừng tiến lên.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-024", 2, "2.1", "hard", 1,
      "Khi phân tích <strong>tính giai cấp của giáo dục</strong> trong xã hội có giai cấp, nhận định nào sau đây phản ánh <strong>ĐÚNG</strong> biểu hiện tập trung nhất và bản chất của tính chất này?",
      [
        "Tính giai cấp biểu hiện tập trung nhất ở mục đích giáo dục, nhằm biến giáo dục thành công cụ tư tưởng phục vụ và bảo vệ quyền lợi của giai cấp cầm quyền.",
        "Tính giai cấp chỉ tồn tại trong các chế độ chiếm hữu nô lệ, phong kiến, tư bản và hoàn toàn biến mất khi chuyển sang nền giáo dục xã hội chủ nghĩa.",
        "Tính giai cấp biểu hiện tập trung nhất ở phương pháp dạy học và thiết bị kĩ thuật được trang bị trong từng nhà trường phổ thông ở mỗi giai đoạn lịch sử.",
        "Tính giai cấp quy định giáo dục phải trung lập về chính trị để mọi giai cấp đối kháng cùng sử dụng chung một mục đích đào tạo như nhau."
      ],
      0,
      [
        "Chính xác: Trong xã hội có giai cấp, giai cấp thống trị luôn nắm lấy giáo dục để bảo vệ quyền lợi và hệ tư tưởng của mình — thể hiện tập trung nhất ở MỤC ĐÍCH GIÁO DỤC (đào tạo ai, phục vụ chế độ nào).",
        "Bẫy rất sâu! Nền giáo dục xã hội chủ nghĩa VẪN mang tính giai cấp (đại diện lợi ích giai cấp công nhân và nhân dân lao động), điểm khác là tính giai cấp ấy thống nhất với tính dân chủ, nhân dân và nhân đạo!",
        "Sai: Phương pháp và thiết bị kĩ thuật chịu chi phối mạnh bởi trình độ khoa học – công nghệ (tính xã hội – lịch sử), còn tính giai cấp tập trung cao nhất ở MỤC ĐÍCH và nội dung tư tưởng.",
        "Sai: Trong xã hội có giai cấp không bao giờ tồn tại một nền giáo dục phi chính trị hay trung lập về mục đích giai cấp."
      ],
      "Hai điểm cốt lõi dễ dính bẫy nhất của <strong>tính giai cấp của giáo dục</strong>: (1) Đặc trưng cơ bản là làm công cụ phục vụ và <strong>bảo vệ quyền lợi của giai cấp cầm quyền</strong>, biểu hiện <strong>tập trung nhất ở mục đích giáo dục</strong>; (2) Nền giáo dục XHCN <strong>vẫn mang tính giai cấp</strong> nhưng mang bản chất dân chủ, bình đẳng, nhân đạo vì đại diện cho đa số nhân dân lao động.",
      "Tính giai cấp: Bảo vệ quyền lợi giai cấp cầm quyền • Tập trung nhất ở MỤC ĐÍCH GD • XHCN vẫn có tính giai cấp (dân chủ, nhân đạo).",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-025", 2, "2.1", "hard", 2,
      "Xét hai sự kiện giáo dục sau:<br/>(I) Thời kì Pháp thuộc, thực dân Pháp hạn chế mở trường đại học và triển khai chính sách giáo dục 'ngu dân' nhằm đào tạo lớp công chức bản xứ phục vụ bộ máy cai trị thuộc địa.<br/>(II) Trước tác động của Cách mạng công nghiệp 4.0 và trí tuệ nhân tạo, Việt Nam cải cách Chương trình GDPT 2018 theo hướng phát triển năng lực số, ngoại ngữ và giải quyết vấn đề.<br/>Hai sự kiện (I) và (II) lần lượt biểu hiện nổi bật nhất tính chất cơ bản nào của giáo dục?",
      [
        "(I) Tính giai cấp — (II) Tính xã hội – lịch sử.",
        "(I) Tính xã hội – lịch sử — (II) Tính phổ biến, vĩnh hằng.",
        "(I) Tính giai cấp — (II) Tính nhân văn.",
        "(I) Tính phổ biến, vĩnh hằng — (II) Tính xã hội – lịch sử."
      ],
      0,
      [
        "Chính xác: (I) dùng giáo dục làm công cụ cai trị, bảo vệ quyền lợi của thế lực thống trị thuộc địa → Tính giai cấp; (II) cải cách mục tiêu, nội dung giáo dục để thích ứng bước tiến lực lượng sản xuất và thời đại mới ('không nhất thành bất biến') → Tính xã hội – lịch sử.",
        "Sai ở cả hai vế: (I) nhấn mạnh sự nô dịch phục vụ bộ máy cai trị (Tính giai cấp); (II) nhấn mạnh sự thay đổi theo thời đại (Tính xã hội – lịch sử, không phải Tính vĩnh hằng).",
        "Sai ở (II): sự điều chỉnh chương trình thích ứng CMCN 4.0 là biểu hiện trực tiếp của Tính xã hội – lịch sử.",
        "Sai ở (I): chính sách 'ngu dân' là biểu hiện điển hình nhất của Tính giai cấp trong xã hội thuộc địa."
      ],
      "Phân biệt sắc bén hai tính chất hay bị trộn nhất: <strong>Tính giai cấp</strong> trả lời câu hỏi giáo dục <em>phục vụ lợi ích giai cấp/bộ máy cai trị nào</em>; <strong>Tính xã hội – lịch sử</strong> nhấn mạnh giáo dục <em>không nhất thành bất biến</em> mà luôn biến đổi tương ứng trình độ phát triển kinh tế – kĩ thuật của từng thời đại và đặc thù dân tộc.",
      "Công cụ cai trị/quyền lợi giai cấp thống trị = Tính giai cấp • Cải cách theo thời đại, kinh tế, CMCN 4.0 = Tính xã hội – lịch sử.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-026", 2, "2.2", "hard", 1,
      "Cả bốn nhận định dưới đây đều đúng về vai trò của giáo dục đối với sự phát triển xã hội. Nhận định nào thể hiện <strong>đặc trưng riêng cốt lõi nhất</strong> của <strong>chức năng kinh tế – sản xuất</strong>?",
      [
        "Tái sản xuất sức lao động xã hội, đào tạo nguồn nhân lực có trình độ chuyên môn cao thay thế lực lượng lao động cũ và thúc đẩy tăng năng suất lao động.",
        "Truyền bá hệ tư tưởng chính thống, củng cố niềm tin vào đường lối phát triển quốc gia và nâng cao ý thức tuân thủ pháp luật của mọi công dân.",
        "Xóa mù chữ, nâng cao mặt bằng học vấn chung của toàn dân và tạo cơ hội bình đẳng để các tầng lớp xã hội xích lại gần nhau hơn.",
        "Bảo tồn bản sắc văn hóa truyền thống, tiếp thu tinh hoa nghệ thuật nhân loại và định hình lối sống văn minh trong đời sống cộng đồng."
      ],
      0,
      [
        "Chính xác: Cả 4 phương án đều là giá trị có thật của giáo dục đối với xã hội, nhưng đặc trưng trực tiếp của chức năng KINH TẾ – SẢN XUẤT là tái sản xuất sức lao động / đào tạo nguồn nhân lực nâng cao năng suất và tăng trưởng kinh tế.",
        "Đúng về vai trò xã hội nhưng đây là đặc trưng riêng của chức năng CHÍNH TRỊ – TƯ TƯỞNG.",
        "Đúng về vai trò xã hội nhưng đây là đặc trưng riêng của chức năng VĂN HÓA – XÃ HỘI (dân trí & cải biến cấu trúc xã hội).",
        "Đúng về vai trò xã hội nhưng đây cũng là đặc trưng riêng của chức năng VĂN HÓA – XÃ HỘI."
      ],
      "Trong 3 chức năng xã hội của giáo dục, khi tất cả phương án đều viết tích cực và chuẩn học thuật, cần bám sát đích tác động trực tiếp: <strong>Kinh tế – sản xuất</strong> = <em>tái sản xuất sức lao động, đào tạo nguồn nhân lực, vốn con người chủ thể, tăng năng suất và GDP</em>.",
      "4 phương án đều đúng về GD → Hỏi Kinh tế – sản xuất thì chốt cụm 'tái sản xuất sức lao động / đào tạo nguồn nhân lực / năng suất lao động'.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-027", 2, "2.2", "hard", 2,
      "Trong bốn luận điểm về các chức năng xã hội của giáo dục sau đây, luận điểm nào phản ánh chính xác <strong>đặc trưng của chức năng chính trị – tư tưởng</strong>?",
      [
        "Tác động trực tiếp đến ý thức hệ, phổ biến đường lối chính sách của Đảng và pháp luật Nhà nước nhằm tạo sự đồng thuận xã hội và ổn định chế độ.",
        "Thực hiện chiến dịch phổ cập học vấn, xóa mù chữ và giảm bớt sự chênh lệch hưởng thụ tri thức giữa các vùng miền trong cấu trúc xã hội.",
        "Đào tạo lại lực lượng lao động tại các khu công nghiệp nhằm nâng cao năng lực làm chủ công nghệ mới và gia tăng giá trị thặng dư.",
        "Phát huy vai trò của hoạt động dạy học như con đường cơ bản nhất để bảo tồn và phát triển các giá trị văn hóa vật thể lẫn phi vật thể."
      ],
      0,
      [
        "Chính xác: Truyền bá hệ tư tưởng (chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh), đường lối chính sách, nâng cao giác ngộ chính trị và giữ vững ổn định chế độ là đặc trưng riêng của chức năng CHÍNH TRỊ – TƯ TƯỞNG.",
        "Đây là đặc trưng của chức năng VĂN HÓA – XÃ HỘI (xóa mù chữ, phổ cập dân trí, thu hẹp khoảng cách cấu trúc xã hội).",
        "Đây là đặc trưng của chức năng KINH TẾ – SẢN XUẤT (đào tạo lại nhân lực, gia tăng năng suất & sản phẩm thặng dư).",
        "Đây là đặc trưng của chức năng VĂN HÓA – XÃ HỘI (bảo tồn và phát triển giá trị văn hóa qua con đường dạy học)."
      ],
      "Đừng bị nhiễu bởi câu văn học thuật ở các phương án khác: <strong>Chức năng chính trị – tư tưởng</strong> tác động trực diện vào <strong>hệ tư tưởng, đường lối chính trị, ý thức pháp luật và sự ổn định của thể chế nhà nước</strong>.",
      "Hệ tư tưởng + Đường lối, pháp luật + Đồng thuận & ổn định chế độ = Chức năng CHÍNH TRỊ – TƯ TƯỞNG.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-028", 2, "2.2", "hard", 1,
      "Khi phân tích <strong>chức năng văn hóa – xã hội</strong> và chiến lược phát triển giáo dục ở Việt Nam, tập hợp thông tin nào dưới đây là <strong>HOÀN TOÀN CHÍNH XÁC</strong>?",
      [
        "Dạy học là con đường cơ bản nhất để bảo tồn, phát triển văn hóa; giáo dục góp phần cải biến cấu trúc xã hội bình đẳng hơn; Đại hội Đảng VII (1991) xác lập giáo dục là quốc sách hàng đầu.",
        "Hoạt động ngoại khóa là con đường duy nhất để bảo tồn văn hóa; giáo dục giữ nguyên cấu trúc phân tầng xã hội cũ; Đại hội Đảng VI (1986) xác lập giáo dục là quốc sách hàng đầu.",
        "Dạy học là con đường cơ bản nhất để bảo tồn văn hóa; giáo dục làm phân hóa sâu sắc hơn các tầng lớp dân cư; Đại hội Đảng VIII (1996) lần đầu nêu giáo dục là quốc sách hàng đầu.",
        "Lao động sản xuất là con đường cơ bản nhất để truyền bá văn hóa; giáo dục không tác động tới cấu trúc xã hội; Hiến pháp 1992 mới lần đầu đề cập giáo dục là quốc sách hàng đầu."
      ],
      0,
      [
        "Chính xác: Khớp cả 3 mốc chi tiết trong sách: (1) dạy học là con đường cơ bản nhất truyền bá, phát triển văn hóa; (2) giáo dục XHCN tác động tích cực vào cấu trúc xã hội làm các giai cấp, tầng lớp xích lại gần nhau; (3) từ Đại hội Đảng VII (1991) xác định GD&ĐT là quốc sách hàng đầu.",
        "Sai cả 3 vế: con đường cơ bản là dạy học, giáo dục XHCN cải biến cấu trúc xã hội theo hướng bình đẳng và mốc quốc sách hàng đầu là Đại hội VII (1991).",
        "Sai ở vế giữa (giáo dục XHCN thu hẹp phân hóa chứ không đào sâu) và vế cuối (Đại hội VII năm 1991 chứ không phải Đại hội VIII).",
        "Sai cả 3 vế: dạy học mới là con đường cơ bản nhất, giáo dục tác động mạnh đến cấu trúc xã hội và mốc khởi đầu là Đại hội VII năm 1991."
      ],
      "Chức năng <strong>văn hóa – xã hội</strong> gồm 3 mảng lớn: nâng cao trình độ dân trí (xóa mù chữ), bảo tồn – sáng tạo giá trị văn hóa (trong đó <strong>dạy học là con đường cơ bản nhất</strong>) và cải biến <strong>cấu trúc xã hội</strong> theo hướng dân chủ, công bằng. Từ <strong>Đại hội Đảng lần thứ VII (1991)</strong>, quan điểm <em>“Giáo dục và đào tạo là quốc sách hàng đầu”</em> được xác lập nhất quán.",
      "Chức năng VH–XH: Con đường cơ bản = Dạy học • Tác động tích cực Cấu trúc XH • Quốc sách hàng đầu = Đại hội VII (1991).",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-029", 2, "2.2", "hard", 1,
      "Trong bốn yếu tố tác động đến sự hình thành và phát triển nhân cách cá nhân, việc đồng nhất vai trò của <strong>yếu tố bẩm sinh – di truyền</strong> thành nhân tố quyết định trước số phận và tài năng con người là sai lầm của khuynh hướng nào, và theo quan điểm duy vật biện chứng thì vai trò đúng của <strong>di truyền – môi trường – hoạt động cá nhân – giáo dục</strong> lần lượt là gì?",
      [
        "Thuyết tiền định — Tiền đề vật chất; Điều kiện; Quyết định trực tiếp; Chủ đạo.",
        "Thuyết duy cảm — Điều kiện; Tiền đề vật chất; Chủ đạo; Quyết định trực tiếp.",
        "Thuyết tiền định — Điều kiện tự nhiên; Quyết định trực tiếp; Tiền đề; Chủ đạo.",
        "Thuyết giáo dục vạn năng — Tiền đề vật chất; Điều kiện; Chủ đạo; Quyết định trực tiếp."
      ],
      0,
      [
        "Chính xác: Tuyệt đối hóa di truyền là Thuyết tiền định (sinh học hóa); còn 4 từ khóa vai trò chuẩn theo thứ tự Di truyền – Môi trường – Hoạt động cá nhân – Giáo dục là: Tiền đề vật chất → Điều kiện → Quyết định trực tiếp → Chủ đạo.",
        "Sai: Thuyết duy cảm tuyệt đối hóa môi trường/tác động bên ngoài ('tờ giấy trắng'), và bị đảo ngược toàn bộ thứ tự 4 vai trò.",
        "Sai thứ tự vai trò của cả 3 yếu tố đầu tiên.",
        "Sai ở vế đầu (Thuyết giáo dục vạn năng tuyệt đối hóa giáo dục chứ không phải di truyền) và tráo ngược vai trò của Hoạt động cá nhân với Giáo dục!"
      ],
      "Cần nắm chắc cả hai trường phái bị phê phán (<strong>Thuyết tiền định</strong> tuyệt đối hóa di truyền; <strong>Thuyết duy cảm / Giáo dục vạn năng</strong> xem trẻ như <em>tờ giấy trắng</em>) và 4 từ khóa bất biến: <strong>Di truyền = Tiền đề vật chất</strong> • <strong>Môi trường = Điều kiện</strong> • <strong>Hoạt động cá nhân = Quyết định trực tiếp</strong> • <strong>Giáo dục = Chủ đạo</strong>.",
      "Đừng bao giờ tráo Hoạt động cá nhân (QUYẾT ĐỊNH TRỰC TIẾP) với Giáo dục (CHỦ ĐẠO)!",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-030", 2, "2.2", "hard", 2,
      "Hai trường hợp thực tiễn thường được đem ra phản biện lí luận phát triển nhân cách là hiện tượng <em>“Cha làm thầy, con đốt sách”</em> và trường hợp <em>hai anh em song sinh cùng trứng sống chung gia đình nhưng có phẩm chất, nghề nghiệp khác hẳn nhau</em>. Cả hai trường hợp này cùng khẳng định mạnh mẽ luận điểm khoa học nào?",
      [
        "Tư chất di truyền và môi trường gia đình chỉ tạo tiền đề, điều kiện; chính hoạt động cá nhân tự giác gắn với định hướng giáo dục đúng đắn mới trực tiếp quyết định nhân cách.",
        "Yếu tố bẩm sinh di truyền giữ vai trò điều kiện thứ yếu, còn môi trường bạn bè và xã hội bên ngoài nhà trường giữ vai trò quyết định tuyệt đối sự phát triển cá nhân.",
        "Môi trường giáo dục gia đình là nhân tố giữ vai trò chủ đạo trong suốt cuộc đời, còn hoạt động tự rèn luyện của cá nhân chỉ có tác dụng điều chỉnh khi đến tuổi trưởng thành.",
        "Khi tiền đề di truyền và điều kiện kinh tế gia đình càng thuận lợi thì vai trò chủ đạo của giáo dục nhà trường càng giảm sút trước quy luật phát triển tâm lí tự phát."
      ],
      0,
      [
        "Chính xác: Cả 'Cha làm thầy, con đốt sách' lẫn song sinh cùng trứng đều chứng minh không thể tiền định nhân cách từ gen hay môi trường sẵn có — yếu tố chuyển hóa trực tiếp thành nhân cách là hoạt động tích cực, tự giác của chính cá nhân đó đặt dưới tác động giáo dục phù hợp.",
        "Sai vì rơi vào cực đoan tuyệt đối hóa môi trường xã hội bên ngoài ('quyết định tuyệt đối').",
        "Sai: Giáo dục nhà trường (chứ không phải gia đình) giữ vai trò chủ đạo, và hoạt động cá nhân luôn quyết định trực tiếp từ nhỏ chứ không đợi đến tuổi trưởng thành.",
        "Sai: Thuận lợi về di truyền hay gia đình là nền tảng tốt để giáo dục phát huy mạnh hơn chứ không làm giảm vai trò chủ đạo của giáo dục."
      ],
      "Ví dụ <em>“Cha làm thầy, con đốt sách”</em> và <em>trẻ song sinh cùng trứng</em> cùng bác bỏ thuyết tiền định di truyền và thuyết hoàn cảnh máy móc: dù chung bộ gen hay sống trong gia đình trí thức, nếu cá nhân lựa chọn hướng hoạt động khác nhau hoặc thiếu rèn luyện tự giác thì nhân cách sẽ phát triển hoàn toàn khác biệt.",
      "“Cha làm thầy, con đốt sách” & Song sinh cùng trứng → Bác bỏ thuyết tiền định/môi trường máy móc; chốt vai trò quyết định trực tiếp của Hoạt động cá nhân!",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-031", 2, "2.2", "hard", 2,
      "Theo quan điểm của nhà tâm lí học L.X. Vưgốtxki về mối quan hệ giữa giáo dục và sự phát triển tâm lí, giáo dục thể hiện <strong>vai trò chủ đạo “đi trước đón đầu”</strong> khi nào?",
      [
        "Khi giáo dục tác động vào vùng phát triển gần bằng những yêu cầu cao hơn vừa sức với mức hiện tại để dẫn dắt, kéo sự phát triển nhân cách đi lên.",
        "Khi giáo dục điều chỉnh toàn bộ nội dung ngang bằng hoàn toàn với trình độ hiện có của trẻ để trẻ hoàn thành nhiệm vụ mà không cần nỗ lực hay hỗ trợ.",
        "Khi giáo dục đặt ra mục tiêu vượt xa giới hạn phát triển tâm – sinh lí lứa tuổi nhằm rút ngắn tối đa thời gian trưởng thành tự nhiên của học sinh.",
        "Khi giáo dục tập trung củng cố những kĩ năng trẻ đã thành thạo ổn định trước khi chờ đợi quá trình chín muồi sinh học tự nhiên diễn ra xong."
      ],
      0,
      [
        "Chính xác: Vưgốtxki khẳng định giáo dục tốt phải đi trước sự phát triển bằng cách tác động vào 'vùng phát triển gần' — tức giao những nhiệm vụ cao hơn mức hiện có nhưng học sinh có thể chinh phục được nhờ sự gợi mở, dẫn dắt của nhà giáo.",
        "Sai: Chạy ngang bằng với mức hiện tại là 'theo đuôi sự phát triển' (vùng phát triển hiện tại), không tạo động lực phát triển mới.",
        "Sai: Vượt xa quá khả năng là đốt cháy giai đoạn, vi phạm tính vừa sức và nguyên tắc yêu cầu hợp lí.",
        "Sai: Chờ đợi chín muồi sinh học tự nhiên mới dạy là quan điểm thụ động theo đuôi sự phát triển sinh học."
      ],
      "Vai trò <strong>chủ đạo</strong> của giáo dục thể hiện qua 2 phương diện lớn: (1) Định hướng mục đích và dẫn dắt sự phát triển đi trước đón đầu bằng cách tác động vào <strong>“vùng phát triển gần” (L.X. Vưgốtxki)</strong>; (2) Chủ động phát hiện/bù đắp di truyền, chọn lọc/cải tạo môi trường và kích hoạt năng lực <strong>tự giáo dục</strong> ở cá nhân.",
      "Đi trước đón đầu (Vưgốtxki) = Tác động vào VÙNG PHÁT TRIỂN GẦN (cao hơn mức hiện tại nhưng vừa sức khi có hướng dẫn).",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-032", 2, "2.3", "hard", 1,
      "Trong hệ thống 06 thành tố cấu trúc của quá trình giáo dục (đối tượng nghiên cứu của Giáo dục học), cặp khẳng định nào sau đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Người được giáo dục vừa là đối tượng của giáo dục vừa là chủ thể của quá trình tự giáo dục; 'Tiêu chí giáo dục' không phải là một trong 6 thành tố cấu trúc.",
        "Nhà giáo dục là chủ thể duy nhất của quá trình giáo dục; 6 thành tố cấu trúc gồm mục đích, chủ thể, nội dung, phương pháp, tiêu chí giáo dục và kết quả.",
        "Người được giáo dục giữ vai trò chủ thể chủ đạo định hướng quá trình; môi trường kinh tế – xã hội bên ngoài được tính là thành tố thứ 6 bên trong cấu trúc.",
        "Cấu trúc quá trình giáo dục gồm 6 thành tố cố định vận hành khép kín bên trong nhà trường mà không chịu sự chi phối của môi trường xã hội bên ngoài."
      ],
      0,
      [
        "Chính xác: 6 thành tố nội tại gồm (1) Mục đích–mục tiêu, (2) Chủ thể GD (nhà GD), (3) Đối tượng GD (người được GD — vừa là đối tượng vừa là chủ thể tự GD), (4) Nội dung, (5) Phương pháp–hình thức–phương tiện, (6) Kết quả. 'Tiêu chí giáo dục' là bẫy kinh điển, không nằm trong 6 thành tố!",
        "Sai cả 2 vế: Người học cũng là chủ thể (chủ thể tự giáo dục), và 'Tiêu chí giáo dục' không phải 1 trong 6 thành tố cấu trúc.",
        "Sai cả 2 vế: Nhà giáo dục mới giữ vai trò chủ đạo định hướng; môi trường bên ngoài là bối cảnh tương tác xung quanh chứ không phải thành tố thứ 6 nội tại.",
        "Sai: Quá trình giáo dục là hệ thống mở luôn tương tác chặt chẽ với môi trường bên trong (nhà trường, gia đình) và môi trường bên ngoài (KT-CT-VH-XH)."
      ],
      "Ghi nhớ chính xác cấu trúc <strong>6 thành tố quá trình giáo dục</strong>: <em>Mục đích/mục tiêu – Chủ thể (Nhà GD) – Đối tượng (Người được GD: vừa là đối tượng vừa là chủ thể) – Nội dung – Phương pháp/hình thức/phương tiện – Kết quả</em>. (Không có 'Tiêu chí giáo dục'!).",
      "6 thành tố = Mục đích + Nhà GD + Người học (vừa đối tượng vừa chủ thể) + Nội dung + PP/HT/PT + Kết quả. Loại ngay 'Tiêu chí GD'!",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-033", 2, "2.3", "hard", 2,
      "Xét mối quan hệ giữa Giáo dục học với các khoa học liên ngành và mốc ra đời của Giáo dục học với tư cách một khoa học độc lập, tổ hợp khẳng định nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Tách khỏi Triết học đầu thế kỉ XVII (J.A. Cômenxki); Triết học Mác – Lênin là cơ sở phương pháp luận, Sinh lí học là cơ sở tự nhiên, Tâm lí học là cơ sở trực tiếp nhất.",
        "Giáo dục học tách khỏi Tâm lí học vào đầu thế kỉ XIX gắn với J.H. Pextalôgi; Sinh lí học là cơ sở phương pháp luận, Triết học là cơ sở xã hội và Xã hội học là cơ sở khoa học tự nhiên.",
        "Giáo dục học tách khỏi Triết học vào cuối thế kỉ XVIII gắn với J.J. Rútxô; Tâm lí học là cơ sở phương pháp luận chung, Đạo đức học là cơ sở khoa học tự nhiên của Giáo dục học.",
        "Giáo dục học tách khỏi Xã hội học vào đầu thế kỉ XVII gắn với A.X. Macarencô; Triết học Mác – Lênin là cơ sở tự nhiên và Sinh lí học là cơ sở phương pháp luận của Giáo dục học."
      ],
      0,
      [
        "Chính xác: Đầu thế kỉ XVII, J.A. Cômenxki (với 'Phép giảng dạy vĩ đại' 1632) đưa Giáo dục học tách khỏi Triết học thành khoa học độc lập; 3 nền tảng liên ngành khớp 100%: Triết học Mác – Lênin (phương pháp luận), Sinh lí học (tự nhiên), Tâm lí học (tâm lí ứng dụng trực tiếp nhất).",
        "Sai mốc thế kỉ, sai tác giả và tráo hoàn toàn vai trò các khoa học liên ngành.",
        "Sai mốc thế kỉ, sai tác giả và tráo vai trò của Tâm lí học với Đạo đức học.",
        "Sai tác giả (Macarencô ở thế kỉ XX) và tráo ngược vai trò Triết học với Sinh lí học."
      ],
      "Ghi nhớ nhanh 4 điểm cốt lõi của mục <strong>Giáo dục học là một khoa học độc lập</strong>: (1) Mốc tách khỏi Triết học: <strong>đầu thế kỉ XVII — J.A. Cômenxki</strong> (*Didactica Magna*, 1632); (2) Cơ sở phương pháp luận = <strong>Triết học Mác – Lênin</strong>; (3) Cơ sở khoa học tự nhiên = <strong>Sinh lí học người</strong>; (4) Cơ sở tâm lí trực tiếp = <strong>Tâm lí học đại cương, lứa tuổi và sư phạm</strong>.",
      "Tách khỏi Triết học: Đầu TK XVII (Cômenxki) • PPL = Triết học • Tự nhiên = Sinh lí học • Trực tiếp = Tâm lí học.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-034", 2, "2.4", "hard", 1,
      "Khi phân tích mục đích giáo dục Việt Nam trên <strong>bình diện xã hội</strong>, phát biểu nào sau đây phản ánh <strong>KHÔNG ĐÚNG</strong> bản chất của ba mục tiêu chiến lược và mối quan hệ giữa chúng?",
      [
        "Bồi dưỡng nhân tài là mục tiêu đại trà theo chiều rộng nhằm nâng mặt bằng học vấn chung cho mọi tầng lớp dân cư, còn nâng cao dân trí là mục tiêu mũi nhọn theo chiều sâu.",
        "Dân trí được hiểu là trình độ hiểu biết và trình độ văn hóa chung của người dân trong từng thời kì lịch sử nhất định, tạo nền tảng cho dân chủ và văn minh xã hội.",
        "Đào tạo nhân lực gắn trực tiếp với chức năng kinh tế – sản xuất, cung ứng lực lượng lao động có chuyên môn, kĩ năng và tác phong công nghiệp đáp ứng thời đại mới.",
        "Trong cấu trúc phát triển của 'Tài', các bậc thang nâng cao tuần tự từ thấp đến cao gồm: Khiếu (năng khiếu) → Năng lực → Tài năng → Thiên tài."
      ],
      0,
      [
        "Chính xác (đây là phát biểu KHÔNG ĐÚNG cần tìm): Bị đảo ngược hoàn toàn chiều rộng và chiều sâu! 'Nâng cao dân trí' mới là phát triển theo CHIỀU RỘNG cho toàn dân, còn 'Bồi dưỡng nhân tài' là phát triển mũi nhọn theo CHIỀU SÂU!",
        "Phát biểu này ĐÚNG nguyên ý giáo trình: dân trí luôn gắn với chuẩn mực của từng thời kì lịch sử nhất định.",
        "Phát biểu này ĐÚNG: đào tạo nhân lực đáp ứng trực tiếp nhu cầu kinh tế – sản xuất và CMCN 4.0.",
        "Phát biểu này ĐÚNG chuẩn cấu trúc 4 tầng của 'Tài': Khiếu → Năng lực → Tài năng → Thiên tài."
      ],
      "Trên <strong>bình diện xã hội</strong>, mục đích giáo dục Việt Nam gồm 3 mục tiêu gắn kết: (1) <strong>Nâng cao dân trí</strong> (nền tảng phát triển theo <em>chiều rộng</em>); (2) <strong>Đào tạo nhân lực</strong> (trụ cột trực tiếp cho sản xuất, kinh tế); (3) <strong>Bồi dưỡng nhân tài</strong> (đột phá theo <em>chiều sâu</em>, với 4 tầng: <em>Khiếu → Năng lực → Tài năng → Thiên tài</em>).",
      "Dân trí = CHIỀU RỘNG (trong từng thời kì lịch sử) • Nhân tài = CHIỀU SÂU (Khiếu → Năng lực → Tài năng → Thiên tài).",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-035", 2, "2.4", "hard", 2,
      "Xét mục đích giáo dục Việt Nam trên <strong>hai bình diện xã hội và cá nhân</strong>, đồng thời đối chiếu vai trò các thành tố trong cấu trúc nhân cách hành động của cá nhân, nhận định nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Xã hội: nâng cao dân trí, đào tạo nhân lực, bồi dưỡng nhân tài; Cá nhân: phát triển phẩm chất và năng lực, trong đó thái độ giữ vai trò định hướng – tạo động cơ, còn tri thức và kĩ năng là phương tiện.",
        "Bình diện xã hội hướng tới hình thành 5 phẩm chất và 10 năng lực cốt lõi; bình diện cá nhân hướng tới nâng cao dân trí, đào tạo nhân lực, trong đó tri thức giữ vai trò định hướng động cơ, còn thái độ là phương tiện thực hiện.",
        "Bình diện xã hội và bình diện cá nhân cùng hướng tới phát triển 4 tầng của 'Tài', trong đó kĩ năng thực hành giữ vai trò định hướng giá trị đạo đức, còn thái độ là điều kiện vật chất của hoạt động.",
        "Bình diện cá nhân chỉ nhấn mạnh phát triển năng lực trí tuệ và nghề nghiệp, còn phẩm chất đạo đức và ý thức công dân thuộc phạm vi mục đích trên bình diện xã hội."
      ],
      0,
      [
        "Chính xác: Khớp trọn vẹn cả 2 bình diện (Xã hội = Dân trí – Nhân lực – Nhân tài; Cá nhân = Phẩm chất & Năng lực) lẫn cấu trúc 3 thành tố hành động (Thái độ/phẩm chất = định hướng, tạo động cơ; Tri thức & Kĩ năng = điều kiện, phương tiện thực hiện).",
        "Sai vì tráo ngược hoàn toàn bình diện xã hội với bình diện cá nhân, đồng thời đảo vai trò của thái độ với tri thức.",
        "Sai ở cả ranh giới 2 bình diện lẫn vai trò của kĩ năng và thái độ.",
        "Sai: Cả phẩm chất (đạo đức, ý thức công dân) và năng lực đều thuộc bình diện cá nhân (phát triển toàn diện con người Việt Nam theo Điều 2 Luật GD 2019)."
      ],
      "Ghi nhớ bảng đối chiếu cực hay bị gài bẫy: <strong>Bình diện xã hội</strong> = <em>Dân trí – Nhân lực – Nhân tài</em> • <strong>Bình diện cá nhân (nhân cách)</strong> = <em>Phẩm chất & Năng lực</em> (trong đó <strong>Thái độ</strong> = <em>định hướng, tạo động cơ</em>; <strong>Tri thức & Kĩ năng</strong> = <em>điều kiện, phương tiện</em>).",
      "Xã hội = Dân trí, Nhân lực, Nhân tài • Cá nhân = Phẩm chất & Năng lực (Thái độ = định hướng/động cơ; Tri thức & Kĩ năng = điều kiện/phương tiện).",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-036", 2, "2.4", "hard", 1,
      "Theo Điều 29 Luật Giáo dục năm 2019, cặp từ khóa phân biệt sự nâng bậc về định hướng kĩ thuật và hướng nghiệp giữa <strong>mục tiêu giáo dục THCS</strong> với <strong>mục tiêu giáo dục THPT</strong> là:",
      [
        "THCS: có hiểu biết ban đầu về kĩ thuật và hướng nghiệp — THPT: có hiểu biết thông thường về kĩ thuật, hướng nghiệp và hoàn thiện học vấn phổ thông.",
        "THCS: có hiểu biết thông thường về kĩ thuật và hướng nghiệp — THPT: có trình độ chuyên sâu về kĩ thuật nghề nghiệp tương đương bậc trung cấp.",
        "THCS: hình thành cơ sở ban đầu về kĩ thuật công nghiệp — THPT: trang bị kiến thức công dân và có hiểu biết ban đầu về kĩ thuật, hướng nghiệp.",
        "THCS: hoàn thiện học vấn phổ thông cơ sở và chọn phân ban — THPT: củng cố nền tảng tiểu học và có hiểu biết cơ bản về kĩ thuật, hướng nghiệp."
      ],
      0,
      [
        "Chính xác: Điều 29 Luật GD 2019 dùng đúng hai cặp từ nâng bậc rất sát nhau: THCS là 'học vấn phổ thông nền tảng, có hiểu biết BAN ĐẦU về kĩ thuật và hướng nghiệp'; THPT là 'trang bị kiến thức công dân, hoàn thiện học vấn phổ thông và có hiểu biết THÔNG THƯỜNG về kĩ thuật, hướng nghiệp'.",
        "Sai: Đảo 'thông thường' xuống THCS và gán sai trình độ trung cấp cho THPT.",
        "Sai vì tráo chữ 'hiểu biết ban đầu' sang cấp THPT (cụm 'cơ sở ban đầu' lại là mục tiêu của Tiểu học!).",
        "Sai hoàn toàn mốc kế thừa giữa các cấp học."
      ],
      "Bẫy từ khóa kinh điển của <strong>Điều 29 Luật Giáo dục 2019</strong> chỉ khác nhau đúng 2 chữ:<br/>• <strong>Tiểu học:</strong> hình thành <strong>cơ sở ban đầu</strong>.<br/>• <strong>THCS:</strong> học vấn phổ thông nền tảng, <strong>hiểu biết ban đầu</strong> về kĩ thuật và hướng nghiệp.<br/>• <strong>THPT:</strong> trang bị kiến thức công dân, hoàn thiện học vấn phổ thông, <strong>hiểu biết thông thường</strong> về kĩ thuật, hướng nghiệp.",
      "So sánh 3 chữ khóa Điều 29: Tiểu học = CƠ SỞ ban đầu • THCS = hiểu biết BAN ĐẦU • THPT = kiến thức công dân + hiểu biết THÔNG THƯỜNG.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-037", 2, "2.4", "hard", 2,
      "Cho ba đoạn trích rút gọn từ mục tiêu các cấp học phổ thông theo Luật Giáo dục năm 2019:<br/>(1) Củng cố, phát triển kết quả của cấp học trước; bảo đảm học vấn phổ thông nền tảng, có hiểu biết ban đầu về kĩ thuật và hướng nghiệp.<br/>(2) Trang bị kiến thức công dân; củng cố, phát triển kết quả cấp học trước, hoàn thiện học vấn phổ thông và có hiểu biết thông thường về kĩ thuật, hướng nghiệp.<br/>(3) Hình thành cơ sở ban đầu cho sự phát triển về đạo đức, trí tuệ, thể chất, thẩm mĩ, năng lực của học sinh.<br/>Thứ tự đúng tương ứng với <strong>Tiểu học → THCS → THPT</strong> và nhận diện vị trí <strong>“cấp học bản lề”</strong> là:",
      [
        "(3) → (1) → (2); cấp học giữ vị trí bản lề là THPT.",
        "(3) → (2) → (1); cấp học giữ vị trí bản lề là THCS.",
        "(1) → (3) → (2); cấp học giữ vị trí bản lề là THPT.",
        "(3) → (1) → (2); cấp học giữ vị trí bản lề là THCS."
      ],
      0,
      [
        "Chính xác: (3) Cơ sở ban đầu = Tiểu học → (1) Học vấn nền tảng, hiểu biết ban đầu = THCS → (2) Kiến thức công dân, hoàn thiện học vấn PT, hiểu biết thông thường = THPT; và THPT giữ vị trí 'bản lề' trước ngưỡng cửa đại học, giáo dục nghề nghiệp hoặc tham gia lao động.",
        "Sai thứ tự (2) và (1) và nhầm cấp học bản lề.",
        "Sai thứ tự khi đặt mục tiêu THCS (1) lên trước Tiểu học (3).",
        "Bẫy ở vế thứ hai! Thứ tự (3) → (1) → (2) đúng nhưng cấp học giữ vị trí 'bản lề' chuyển tiếp từ học vấn phổ thông sang nghề nghiệp/đại học là THPT, không phải THCS."
      ],
      "Nắm chắc thứ tự kế thừa mục tiêu 3 cấp phổ thông <strong>Tiểu học (3) → THCS (1) → THPT (2)</strong>, trong đó giáo dục <strong>THPT</strong> giữ vị trí <strong>“bản lề”</strong> hoàn thiện học vấn phổ thông để người học lựa chọn tiếp tục lên đại học, học nghề hoặc tham gia đời sống lao động.",
      "Thứ tự 3 cấp: (3) Cơ sở ban đầu → (1) Nền tảng/hiểu biết ban đầu → (2) Công dân/hoàn thiện/thông thường • Vị trí 'bản lề' = THPT.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-038", 2, "2.4", "hard", 1,
      "Khoản 1 và Khoản 2 Điều 3 Luật Giáo dục năm 2019 phân biệt rõ <strong>tính chất của nền giáo dục Việt Nam</strong> với <strong>nguyên lí giáo dục</strong>. Cặp ghép nối nào dưới đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Tính chất: nhân dân, dân tộc, khoa học, hiện đại — Nguyên lí: học đi đôi với hành, lí luận gắn liền với thực tiễn, giáo dục nhà trường kết hợp gia đình và xã hội.",
        "Tính chất: học đi đôi với hành, lí luận gắn liền với thực tiễn — Nguyên lí: nền giáo dục XHCN có tính nhân dân, dân tộc, khoa học, hiện đại lấy chủ nghĩa Mác – Lênin làm nền tảng.",
        "Tính chất: mở, liên thông gồm giáo dục chính quy và thường xuyên — Nguyên lí: đảm bảo tính mục đích, giáo dục trong tập thể và tôn trọng nhân cách kết hợp yêu cầu hợp lí.",
        "Tính chất: nâng cao dân trí, đào tạo nhân lực, bồi dưỡng nhân tài — Nguyên lí: phát triển toàn diện phẩm chất, năng lực kết hợp học đi đôi với hành và xã hội hóa giáo dục."
      ],
      0,
      [
        "Chính xác: Khoản 1 Điều 3 quy định Tính chất nền GDVN (XHCN, nhân dân, dân tộc, khoa học, hiện đại, nền tảng Mác – Lênin & TT HCM); Khoản 2 Điều 3 quy định Nguyên lí giáo dục gồm đúng 3 luận điểm: học đi đôi với hành; lí luận gắn liền với thực tiễn; GD nhà trường kết hợp với GD gia đình và GD xã hội.",
        "Sai vì tráo ngược hoàn toàn nội dung của Khoản 1 (Tính chất) với Khoản 2 (Nguyên lí).",
        "Bẫy rất dễ nhầm: 'mở, liên thông' là tính chất của Hệ thống GDQD (Điều 4); còn 'tính mục đích, trong tập thể, tôn trọng + yêu cầu hợp lí' là các NGUYÊN TẮC hoạt động giáo dục, không phải Nguyên lí giáo dục!",
        "Sai vì trộn Mục đích giáo dục (bình diện xã hội & cá nhân) vào Tính chất và Nguyên lí giáo dục."
      ],
      "Phải phân định rạch ròi ba khái niệm pháp lí dễ bị đánh tráo nhất: <strong>Tính chất nền GDVN</strong> (Khoản 1 Điều 3: nhân dân, dân tộc, khoa học, hiện đại) ≠ <strong>Nguyên lí giáo dục</strong> (Khoản 2 Điều 3: học đi đôi với hành; lí luận gắn thực tiễn; nhà trường kết hợp gia đình & xã hội) ≠ <strong>Nguyên tắc hoạt động giáo dục</strong> (6 nguyên tắc cụ thể chỉ đạo HĐGD ở trường phổ thông).",
      "Đừng nhầm: Tính chất (Khoản 1 Đ.3) ≠ Nguyên lí GD (Khoản 2 Đ.3: 3 luận điểm) ≠ 6 Nguyên tắc HĐGD (Chương 3)!",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-039", 2, "2.4", "hard", 1,
      "Xét hai hoạt động tổ chức dạy học sau đây:<br/>• <strong>Hoạt động A:</strong> Ngay sau khi tìm hiểu cấu trúc câu điều kiện trong tiết Tiếng Anh lớp 9, học sinh thực hành đặt câu và đóng vai hội thoại cặp đôi ngay tại lớp để sử dụng thành thạo mẫu câu.<br/>• <strong>Hoạt động B:</strong> Sau khi học chuyên đề Hiệu ứng nhà kính và bảo toàn năng lượng ở môn Khoa học tự nhiên, học sinh thực hiện khảo sát mức tiêu thụ điện và lượng rác thải nhựa tại khu dân cư nơi mình sống để đề xuất giải pháp tiết kiệm năng lượng cho địa phương.<br/>Hai hoạt động A và B lần lượt phản ánh nổi bật nhất nội dung nào của <strong>nguyên lí giáo dục</strong>?",
      [
        "Hoạt động A: Học đi đôi với hành — Hoạt động B: Lí luận gắn liền với thực tiễn.",
        "Hoạt động A: Lí luận gắn liền với thực tiễn — Hoạt động B: Học đi đôi với hành.",
        "Hoạt động A: Học đi đôi với hành — Hoạt động B: Giáo dục nhà trường kết hợp với giáo dục gia đình và xã hội.",
        "Hoạt động A: Lí luận gắn liền với thực tiễn — Hoạt động B: Giáo dục nhà trường kết hợp với giáo dục gia đình và xã hội."
      ],
      0,
      [
        "Chính xác: (A) chuyển hóa tri thức vừa học (cấu trúc ngữ pháp) thành thao tác luyện tập tạo kĩ năng nói ngay trong giờ học → Học đi đôi với hành; (B) dùng tri thức khoa học để khảo sát, giải thích và giải quyết bài toán sống động của đời sống kinh tế – môi trường địa phương → Lí luận gắn liền với thực tiễn.",
        "Bẫy phân biệt hai mặt rất gần nhau của Nguyên lí GD! Đảo ngược A và B làm mất ranh giới giữa 'luyện thao tác tạo kĩ năng' (Hành) và 'gắn tri thức với bài toán đời sống xã hội' (Thực tiễn).",
        "Sai ở B: trọng tâm tình huống B là kết nối tri thức khoa học với thực tiễn môi trường sống, chưa mô tả cơ chế phối hợp 3 chủ thể quản lí Nhà trường – Gia đình – Xã hội.",
        "Sai ở cả hai vế A và B."
      ],
      "Phân biệt tinh tế hai luận điểm hay bị nhầm nhất trong Nguyên lí giáo dục:<br/>• <strong>Học đi đôi với hành:</strong> nhấn mạnh quan hệ <em>nhận thức tri thức → luyện tập thao tác tạo kĩ năng, kĩ xảo</em>.<br/>• <strong>Lí luận gắn liền với thực tiễn:</strong> nhấn mạnh đưa <em>tri thức khoa học (lí luận) kết nối với bài toán thực tế đời sống, sản xuất, môi trường kinh tế – xã hội</em> (<em>“Thực tiễn không có lí luận thì mù quáng, lí luận không liên hệ thực tiễn là lí luận suông”</em> — Hồ Chí Minh).",
      "Tri thức → luyện thao tác tạo kĩ năng = Học đi đôi với hành • Kiến thức KH → giải quyết bài toán đời sống địa phương = Lí luận gắn với thực tiễn.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-040", 2, "2.4", "hard", 2,
      "Lời căn dặn của Chủ tịch Hồ Chí Minh: <em>“Thực tiễn không có lí luận hướng dẫn thì thành thực tiễn mù quáng. Lí luận mà không liên hệ với thực tiễn là lí luận suông”</em> trực tiếp khẳng định yêu cầu bản chất nào của <strong>nguyên lí giáo dục</strong>?",
      [
        "Lí luận gắn liền với thực tiễn — khắc phục lối dạy học kinh viện sách vở cũng như kinh nghiệm chủ nghĩa mò mẫm thiếu căn cứ khoa học.",
        "Học đi đôi với hành — yêu cầu phân bổ thời lượng thực hành thí nghiệm luôn chiếm tối thiểu 50% tổng số tiết của mọi môn học phổ thông.",
        "Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội — bảo đảm tính thống nhất giữa môi trường học đường và đời sống cộng đồng.",
        "Nguyên tắc đảm bảo tính hệ thống và tính liên tục — đòi hỏi các bài học phải sắp xếp theo cấu trúc đồng tâm, nâng cao dần qua từng khối lớp."
      ],
      0,
      [
        "Chính xác: Câu nói kinh điển của Chủ tịch Hồ Chí Minh chỉ rõ quan hệ hai chiều không thể tách rời giữa lí luận (soi đường khoa học) và thực tiễn (kiểm chứng, mục đích ứng dụng), chống cả hai thái cực 'lí luận suông' (kinh viện) lẫn 'thực tiễn mù quáng' (kinh nghiệm mò mẫm).",
        "Sai: Không có quy định cứng 'tối thiểu 50% số tiết thực hành ở mọi môn', và câu trích dẫn nói trực tiếp về cặp phạm trù Lí luận – Thực tiễn.",
        "Sai: Câu trích dẫn không đề cập trực tiếp đến cơ chế phối hợp 3 lực lượng Nhà trường – Gia đình – Xã hội.",
        "Sai: Tính hệ thống và liên tục là một trong 6 nguyên tắc HĐGD, không phải nội dung được câu trích dẫn nhấn mạnh."
      ],
      "<strong>Lí luận gắn liền với thực tiễn</strong> trong Nguyên lí giáo dục đòi hỏi chống đồng thời hai căn bệnh: <em>giáo điều kinh viện</em> (học lí thuyết suông xa rời cuộc sống) và <em>thực dụng mò mẫm</em> (làm theo thói quen kinh nghiệm thiếu nền tảng khoa học dẫn đường).",
      "Chống 'lí luận suông' + Chống 'thực tiễn mù quáng' = Nguyên lí LÍ LUẬN GẮN LIỀN VỚI THỰC TIỄN.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-041", 2, "2.4", "hard", 2,
      "Để ngăn chặn tình trạng học sinh bị lôi kéo vào các hội nhóm độc hại trên mạng xã hội và sử dụng chất kích thích ngoài cổng trường, Ban Giám hiệu cùng GVCN đã xây dựng quy chế phối hợp đồng bộ với cha mẹ học sinh và tổ chức Đoàn, Công an địa phương. Biện pháp này thực hiện luận điểm thứ ba của nguyên lí giáo dục theo cơ chế phân vai chuẩn nào?",
      [
        "Giáo dục nhà trường giữ vai trò chủ đạo định hướng nội dung, phương pháp phối hợp; giáo dục gia đình và giáo dục xã hội chủ động phối hợp đồng hành cùng nhà trường.",
        "Giáo dục gia đình giữ vai trò chủ đạo định hướng giá trị đạo đức; giáo dục nhà trường và giáo dục xã hội đóng vai trò hỗ trợ thực thi quy chế quản lí hành chính.",
        "Giáo dục xã hội giữ vai trò chủ đạo quyết định hành vi thực tế; giáo dục nhà trường và giáo dục gia đình giữ vai trò bổ trợ tuyên truyền nhận thức ban đầu.",
        "Ba môi trường giáo dục hoạt động độc lập theo chức năng riêng biệt, trong đó không có lực lượng nào giữ vai trò chủ đạo để bảo đảm tính khách quan."
      ],
      0,
      [
        "Chính xác: Cơ chế chuẩn trong cả Nguyên lí GD lẫn Nguyên tắc HĐGD số 2 là: Giáo dục nhà trường giữ vai trò CHỦ ĐẠO (chủ đạo phối hợp), còn Gia đình và Xã hội CHỦ ĐỘNG phối hợp thống nhất cùng nhà trường.",
        "Bẫy rất dễ mắc! Gia đình có vị trí nền tảng tình cảm rất quan trọng, nhưng vai trò CHỦ ĐẠO về chuyên môn sư phạm và định hướng phối hợp thuộc về NHÀ TRƯỜNG.",
        "Sai: Môi trường xã hội tác động đa chiều (có cả luồng tiêu cực tự phát) nên không thể giữ vai trò chủ đạo sư phạm.",
        "Sai: Nếu 3 môi trường hoạt động độc lập thiếu người cầm nhịp chủ đạo sẽ sinh ra tác động mâu thuẫn, triệt tiêu lẫn nhau."
      ],
      "Trong luận điểm <strong>Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội</strong>, nguyên tắc phân vai không thể nhầm lẫn là: <strong>Nhà trường = CHỦ ĐẠO phối hợp</strong> (nhờ có đội ngũ sư phạm chuyên nghiệp và chương trình khoa học); <strong>Gia đình & Xã hội = CHỦ ĐỘNG phối hợp</strong>.",
      "Cặp từ khóa vàng: Nhà trường = CHỦ ĐẠO phối hợp • Gia đình & Xã hội = CHỦ ĐỘNG phối hợp.",
      "Phòng thi thử • Chương 2"
    ],
    [
      "tk-042", 2, "2.4", "hard", 2,
      "Xét quan hệ giữa <strong>mục đích giáo dục</strong> và <strong>mục tiêu giáo dục</strong> cùng hệ thống ý nghĩa của chúng, nhận định nào sau đây là <strong>KHÔNG CHÍNH XÁC</strong>?",
      [
        "Mục tiêu giáo dục có phạm vi bao quát rộng hơn, bao hàm nhiều mục đích giáo dục bộ phận ứng với từng môn học hoặc tiết học cụ thể.",
        "Mục đích giáo dục là mô hình nhân cách dự kiến ở tầm vĩ mô cho toàn nền giáo dục quốc dân trong một giai đoạn lịch sử nhất định.",
        "Xác định đúng mục đích, mục tiêu giáo dục mang lại 3 chức năng: định hướng hoạt động, làm tiêu chuẩn đánh giá và kích thích động lực phấn đấu.",
        "Việc hoàn thành có hệ thống từng mục tiêu giáo dục ở các cấp học, môn học là con đường từng bước hiện thực hóa mục đích giáo dục."
      ],
      0,
      [
        "Chính xác (đây là nhận định KHÔNG CHÍNH XÁC cần chọn): Đã đảo ngược quan hệ bao hàm! MỤC ĐÍCH giáo dục (vĩ mô, toàn thể) mới rộng hơn và BAO HÀM các MỤC TIÊU giáo dục (vi mô, bộ phận), không phải ngược lại.",
        "Nhận định này ĐÚNG: phản ánh bản chất vĩ mô của khái niệm Mục đích giáo dục.",
        "Nhận định này ĐÚNG: đây là đúng 3 chức năng/ý nghĩa cốt lõi của mục đích, mục tiêu giáo dục (định hướng – tiêu chuẩn/thước đo đánh giá – kích thích động lực).",
        "Nhận định này ĐÚNG: phản ánh quan hệ biện chứng giữa cái bộ phận (mục tiêu) và cái toàn thể (mục đích)."
      ],
      "Luôn khóa chắc chiều quan hệ: <strong>Mục đích giáo dục (vĩ mô, toàn thể) ⊃ Mục tiêu giáo dục (vi mô, bộ phận)</strong>. Cả hai cùng thực hiện <strong>03 chức năng</strong>: (1) Định hướng; (2) Tiêu chuẩn đánh giá chất lượng; (3) Kích thích động lực cho thầy và trò.",
      "Mục đích (lớn, vĩ mô) BAO HÀM Mục tiêu (nhỏ, vi mô) • 3 chức năng: Định hướng – Tiêu chuẩn đánh giá – Động lực.",
      "Phòng thi thử • Chương 2"
    ],

    // =========================================================================
    // CHƯƠNG 3 (PHẦN ĐẦU): HỆ THỐNG GDQD, CƠ CẤU TRƯỜNG & HĐGD (tk-043 .. tk-050)
    // =========================================================================
    [
      "tk-043", 3, "3.1", "hard", 1,
      "Xét cơ cấu hệ thống giáo dục quốc dân Việt Nam theo Luật Giáo dục năm 2019 và Khung cơ cấu hệ thống giáo dục quốc dân, cặp khẳng định nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Hệ thống giáo dục quốc dân là hệ thống mở, liên thông gồm giáo dục chính quy và giáo dục thường xuyên; thời gian học chuẩn của Mẫu giáo, Tiểu học, THCS và THPT lần lượt là 3 – 5 – 4 – 3 năm.",
        "Hệ thống giáo dục quốc dân gồm hai loại hình chính là giáo dục công lập và giáo dục tư thục; thời gian học chuẩn của Mẫu giáo, Tiểu học, THCS và THPT lần lượt là 3 – 5 – 4 – 3 năm.",
        "Hệ thống giáo dục quốc dân là hệ thống mở, liên thông gồm giáo dục chính quy và giáo dục thường xuyên; độ tuổi vào lớp 1, lớp 6 và lớp 10 (tính theo năm) lần lượt là 6 – 12 – 15 tuổi.",
        "Hệ thống giáo dục quốc dân phân thành 3 bậc học chính là mầm non, phổ thông và đại học; thời gian học chuẩn của Tiểu học, THCS và THPT lần lượt là 6 – 3 – 3 năm."
      ],
      0,
      [
        "Chính xác: Điều 4 Luật GD 2019 xác định hệ thống GDQD là hệ thống mở, liên thông gồm giáo dục chính quy và giáo dục thường xuyên; khung thời gian chuẩn: Mẫu giáo 3 năm (3–6 tuổi), Tiểu học 5 năm, THCS 4 năm, THPT 3 năm.",
        "Bẫy rất tinh vi ở vế đầu! 'Công lập – Dân lập – Tư thục' là phân loại theo LOẠI HÌNH SỞ HỮU TRƯỜNG (Điều 47), còn hai phương thức cấu thành hệ thống GDQD (Điều 4) là 'Giáo dục chính quy' và 'Giáo dục thường xuyên'!",
        "Bẫy ở con số tuổi vào lớp 6: vào lớp 1 lúc 6 tuổi + 5 năm Tiểu học → vào lớp 6 lúc 11 tuổi (không phải 12 tuổi!), vào lớp 10 lúc 15 tuổi.",
        "Sai ở cả hai vế: có 4 bậc/trình độ (bỏ sót Giáo dục nghề nghiệp) và khung phổ thông Việt Nam là 5–4–3 chứ không phải 6–3–3."
      ],
      "Tổng hợp nhanh các mốc xương sống của <strong>Hệ thống GDQD (Điều 4, 6, 28 Luật GD 2019)</strong>:<br/>• Tính chất & bộ phận: <strong>Mở, liên thông</strong> gồm <strong>Giáo dục chính quy</strong> &amp; <strong>Giáo dục thường xuyên</strong> (4 bậc: Mầm non, Phổ thông, Nghề nghiệp, Đại học).<br/>• Số năm &amp; tuổi đầu cấp: <strong>Mẫu giáo 3n</strong> • <strong>Tiểu học 5n (6t)</strong> • <strong>THCS 4n (11t)</strong> • <strong>THPT 3n (15t)</strong>.",
      "Đừng lẫn: Chính quy + Thường xuyên (cơ cấu GDQD) ≠ Công lập + Tư thục (loại hình trường) • Tuổi đầu cấp: 6 – 11 – 15 • Năm học: 3 – 5 – 4 – 3.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-044", 3, "3.1", "hard", 2,
      "Đối chiếu Khung cơ cấu hệ thống giáo dục quốc dân và các yếu tố quy định cơ cấu hệ thống này, nhận định nào sau đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Thời gian đào tạo chuẩn trình độ Cao đẳng là 2–3 năm, Đại học 3–5 năm, Thạc sĩ 1–2 năm, Tiến sĩ 3–4 năm; xu thế thời đại và trình độ kinh tế – xã hội thuộc nhóm yếu tố khách quan quy định cơ cấu hệ thống.",
        "Thời gian đào tạo chuẩn trình độ Cao đẳng là 2–3 năm, Đại học 3–5 năm, Thạc sĩ 1–2 năm, Tiến sĩ 3–4 năm; quan điểm xác định mục đích và năng lực quản lí giáo dục thuộc nhóm yếu tố khách quan quy định cơ cấu hệ thống.",
        "Thời gian đào tạo chuẩn trình độ Cao đẳng là 3–4 năm, Đại học 4–5 năm, Thạc sĩ 2–3 năm, Tiến sĩ 3–4 năm; trình độ khoa học – công nghệ và chế độ chính trị thuộc nhóm yếu tố chủ quan.",
        "Trình độ Cao đẳng thuộc bậc giáo dục đại học với thời gian 2–3 năm; trình độ Trung cấp thuộc giáo dục phổ thông với thời gian đào tạo cố định là 3 năm."
      ],
      0,
      [
        "Chính xác: Khớp cả 4 khung số năm đào tạo (CĐ 2–3n; ĐH 3–5n; ThS 1–2n; TS 3–4n) lẫn phân nhóm yếu tố quy định cơ cấu GDQD (Khách quan: xu thế thời đại, KT–XH, KHCN, chính trị, truyền thống văn hóa; Chủ quan: mục đích, chương trình, tổ chức đào tạo, quản lí nhà nước về GD).",
        "Bẫy ở vế thứ hai! Khung số năm đúng nhưng 'quan điểm xác định mục đích và năng lực quản lí GD' thuộc nhóm yếu tố CHỦ QUAN, không phải khách quan.",
        "Sai ở cả khung số năm lẫn phân nhóm yếu tố (KHCN và chính trị thuộc nhóm khách quan).",
        "Bẫy pháp lí cực hay! Theo Luật GD 2019 và Luật GDNN, cả Trung cấp và Cao đẳng đều thuộc bậc GIÁO DỤC NGHỀ NGHIỆP (không thuộc GD đại học hay GD phổ thông!)."
      ],
      "Ghi nhớ hai chi tiết sâu của Hệ thống GDQD: (1) Thời gian chuẩn sau phổ thông: <strong>Cao đẳng 2–3 năm</strong> (thuộc GD nghề nghiệp), <strong>Đại học 3–5 năm</strong>, <strong>Thạc sĩ 1–2 năm</strong>, <strong>Tiến sĩ 3–4 năm</strong>; (2) Cơ cấu hệ thống chịu quy định của <em>nhóm yếu tố khách quan</em> (KT-XH, KHCN, chính trị, văn hóa, thời đại) và <em>nhóm yếu tố chủ quan</em> (mục đích, chương trình, quản lí GD).",
      "CĐ (2–3n, thuộc GDNN!) • ĐH (3–5n) • ThS (1–2n) • TS (3–4n) • Mục đích & Quản lí GD = Yếu tố CHỦ QUAN.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-045", 3, "3.1", "medium", 1,
      "Theo Luật Giáo dục năm 2019 và Chương trình giáo dục phổ thông năm 2018, 12 năm giáo dục phổ thông được phân chia thành hai giai đoạn nào, và cấp THCS thuộc giai đoạn nào?",
      [
        "Giai đoạn giáo dục cơ bản (lớp 1 đến lớp 9) và giai đoạn giáo dục định hướng nghề nghiệp (lớp 10 đến lớp 12); cấp THCS thuộc giai đoạn giáo dục cơ bản.",
        "Giai đoạn giáo dục cơ bản (lớp 1 đến lớp 5) và giai đoạn giáo dục định hướng nghề nghiệp (lớp 6 đến lớp 12); cấp THCS thuộc giai đoạn định hướng nghề nghiệp.",
        "Giai đoạn giáo dục nền tảng (lớp 1 đến lớp 9) và giai đoạn giáo dục chuyên sâu phân ban (lớp 10 đến lớp 12); cấp THCS thuộc giai đoạn nền tảng.",
        "Giai đoạn giáo dục phổ cập bắt buộc (lớp 1 đến lớp 8) và giai đoạn giáo dục hướng nghiệp phân luồng (lớp 9 đến lớp 12); cấp THCS nằm chuyển tiếp cả hai giai đoạn."
      ],
      0,
      [
        "Chính xác: CT GDPT 2018 phân rõ 9 năm đầu (Tiểu học + THCS, tức lớp 1–9) là Giai đoạn giáo dục cơ bản; 3 năm THPT (lớp 10–12) là Giai đoạn giáo dục định hướng nghề nghiệp.",
        "Bẫy rất hay gặp! Vì tên hoạt động trải nghiệm từ lớp 6 đã có thêm chữ ', hướng nghiệp' nên nhiều người nhầm lớp 6–9 sang giai đoạn định hướng nghề nghiệp; thực tế THCS vẫn thuộc giai đoạn GD CƠ BẢN!",
        "Bẫy đổi thuật ngữ: Chương trình quy định tên chính thức là 'giáo dục cơ bản' và 'giáo dục định hướng nghề nghiệp', không phải 'chuyên sâu phân ban'.",
        "Sai mốc lớp (ranh giới là hết lớp 9, không phải hết lớp 8)."
      ],
      "Ghi nhớ ranh giới tuyệt đối của 12 năm giáo dục phổ thông: <strong>Lớp 1 đến lớp 9 (Tiểu học + THCS) = Giai đoạn giáo dục cơ bản</strong>; <strong>Lớp 10 đến lớp 12 (THPT) = Giai đoạn giáo dục định hướng nghề nghiệp</strong>.",
      "Lớp 1–9 (kể cả THCS!) = GIÁO DỤC CƠ BẢN • Lớp 10–12 (THPT) = GIÁO DỤC ĐỊNH HƯỚNG NGHỀ NGHIỆP.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-046", 3, "3.2", "medium", 1,
      "Theo chủ trương cập nhật, đổi mới và tinh gọn bộ máy quản lí các cơ sở giáo dục công lập hiện nay (từ mầm non, phổ thông đến cao đẳng, đại học), thiết chế nào sau đây đã được <strong>loại bỏ</strong> khỏi cơ cấu bộ máy quản lí nhà trường công lập?",
      [
        "Hội đồng trường.",
        "Hội đồng thi đua và khen thưởng.",
        "Hội đồng kỉ luật học sinh.",
        "Hội đồng tư vấn."
      ],
      0,
      [
        "Chính xác: Theo chủ trương tinh gọn, đổi mới bộ máy quản lí nhà trường công lập mới nhất (từ mầm non, phổ thông đến CĐ, ĐH), Hội đồng trường là thiết chế đã bị loại bỏ khỏi cơ cấu quản lí nhà trường công lập.",
        "Hội đồng thi đua và khen thưởng vẫn do Hiệu trưởng thành lập vào đầu mỗi năm học và làm Chủ tịch.",
        "Hội đồng kỉ luật học sinh vẫn được thành lập theo từng vụ việc để xét hoặc xóa kỉ luật học sinh.",
        "Hội đồng tư vấn vẫn được Hiệu trưởng thành lập khi cần thiết theo yêu cầu công việc cụ thể."
      ],
      "<strong>Cập nhật thực tế quan trọng về cơ cấu tổ chức nhà trường công lập:</strong> Dù văn bản trước đây (TT 32/2020 và bản in 2023) có mô tả cơ quan quản trị là Hội đồng trường, nhưng theo chủ trương đổi mới bộ máy quản lí cơ sở giáo dục công lập hiện nay (từ mầm non, phổ thông đến cao đẳng, đại học), <strong>Hội đồng trường đã bị loại bỏ</strong> nhằm tăng cường vai trò lãnh đạo trực tiếp của tổ chức Đảng gắn với trách nhiệm người đứng đầu.",
      "★ Cập nhật thực tế bắt buộc nhớ: Tổ chức bị loại bỏ khỏi bộ máy quản lí trường công lập = HỘI ĐỒNG TRƯỜNG.",
      "Phòng thi thử • Chương 3",
      "Giáo trình in năm 2023 (tr. 67–68) vẫn còn mục Hội đồng trường; khi thi cần đặc biệt ghi nhớ cập nhật thực tế đã loại bỏ Hội đồng trường ở các cơ sở giáo dục công lập."
    ],
    [
      "tk-047", 3, "3.2", "hard", 2,
      "Cho các nhận định sau về cơ cấu tổ chức và quy chế hoạt động trong nhà trường phổ thông công lập (có tính đến cập nhật mới về bộ máy quản lí):<br/>(1) Tổ chuyên môn và Tổ văn phòng đều thực hiện sinh hoạt định kì ít nhất 02 tuần một lần.<br/>(2) Hội đồng thi đua khen thưởng được thành lập theo từng vụ việc, còn Hội đồng kỉ luật được thành lập vào đầu mỗi năm học.<br/>(3) Tổ chức Hội đồng trường hiện nay đã được loại bỏ khỏi bộ máy quản lí các cơ sở giáo dục công lập.<br/>(4) Sĩ số tối đa của lớp Tiểu học là 35 học sinh/lớp, của lớp THCS và THPT là 45 học sinh/lớp.<br/>Có bao nhiêu nhận định trên là <strong>CHÍNH XÁC</strong>?",
      [
        "3 nhận định: (1), (3) và (4).",
        "Cả 4 nhận định: (1), (2), (3) và (4).",
        "2 nhận định: (1) và (4).",
        "2 nhận định: (2) và (3)."
      ],
      0,
      [
        "Chính xác: (1) đúng (Tổ chuyên môn & Tổ văn phòng sinh hoạt ít nhất 2 tuần/lần); (3) đúng (cập nhật thực tế bỏ Hội đồng trường công lập); (4) đúng (TH ≤ 35 HS/lớp, THCS & THPT ≤ 45 HS/lớp). Riêng (2) SAI vì bị đảo ngược!",
        "Sai vì (2) bị tráo ngược: Hội đồng thi đua khen thưởng thành lập vào ĐẦU MỖI NĂM HỌC, còn Hội đồng kỉ luật mới thành lập THEO TỪNG VỤ VIỆC!",
        "Sai vì bỏ sót nhận định đúng (3) về cập nhật loại bỏ Hội đồng trường ở cơ sở giáo dục công lập.",
        "Sai vì chọn nhầm (2) và bỏ sót (1), (4)."
      ],
      "Đối chiếu 4 chi tiết cực hay bị gài bẫy trong cơ cấu nhà trường phổ thông: (1) Cả <strong>Tổ chuyên môn</strong> và <strong>Tổ văn phòng</strong> sinh hoạt ít nhất <strong>2 tuần/lần</strong>; (2) <strong>HĐ thi đua khen thưởng</strong> lập <em>đầu mỗi năm học</em> ≠ <strong>HĐ kỉ luật</strong> lập <em>theo từng vụ việc</em>; (3) Cập nhật thực tế: <strong>loại bỏ Hội đồng trường</strong> công lập; (4) Sĩ số: <strong>Tiểu học ≤ 35</strong>, <strong>THCS/THPT ≤ 45</strong>.",
      "HĐ thi đua = đầu năm học • HĐ kỉ luật = theo vụ việc • Tổ CM & Tổ VP = 2 tuần/lần • Bỏ Hội đồng trường công lập!",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-048", 3, "3.3", "hard", 1,
      "Chọn cặp cụm từ chính xác điền vào chỗ trống trong định nghĩa sau:<br/><em>“Hoạt động giáo dục là hoạt động tương tác, biện chứng, thống nhất giữa <strong>(1)....................</strong> và <strong>(2)....................</strong> nhằm hình thành và phát triển toàn diện phẩm chất, năng lực học sinh phù hợp với mục tiêu giáo dục và yêu cầu của xã hội.”</em>",
      [
        "(1) hoạt động chủ đạo của nhà giáo dục — (2) hoạt động tự giác, tích cực, chủ động của học sinh",
        "(1) hoạt động trung tâm của nhà giáo dục — (2) hoạt động tiếp nhận, lĩnh hội có định hướng của học sinh",
        "(1) hoạt động quyết định trực tiếp của nhà giáo dục — (2) hoạt động tự phát, sáng tạo của học sinh",
        "(1) hoạt động tổ chức quản lí của nhà trường — (2) hoạt động thực hành, rèn luyện kĩ năng của học sinh"
      ],
      0,
      [
        "Chính xác: Hai cụm từ nguyên văn trong định nghĩa Hoạt động giáo dục là '(1) hoạt động chủ đạo của nhà giáo dục' và '(2) hoạt động tự giác, tích cực, chủ động của học sinh'.",
        "Bẫy rất sát nghĩa! Giáo dục học hiện đại coi người học là trung tâm, còn nhà giáo dục giữ vai trò CHỦ ĐẠO (không dùng 'hoạt động trung tâm của nhà giáo dục').",
        "Sai ở cả hai vế: nhà giáo dục giữ vai trò chủ đạo (không phải quyết định trực tiếp), và hoạt động của HS mang tính tự giác chứ không phải tự phát.",
        "Thu hẹp phạm vi định nghĩa sang 'quản lí của nhà trường' và 'rèn luyện kĩ năng', thiếu cụm từ cốt lõi 'chủ đạo' và 'tự giác, tích cực, chủ động'."
      ],
      "Ghi nhớ chuẩn từng từ khóa của định nghĩa <strong>Hoạt động giáo dục</strong>: sự tương tác, biện chứng, thống nhất giữa <strong>(1) hoạt động chủ đạo của nhà giáo dục</strong> và <strong>(2) hoạt động tự giác, tích cực, chủ động của học sinh</strong> nhằm phát triển toàn diện phẩm chất, năng lực học sinh.",
      "Điền khuyết HĐGD: (1) hoạt động CHỦ ĐẠO của nhà giáo dục ↔ (2) hoạt động TỰ GIÁC, TÍCH CỰC, CHỦ ĐỘNG của học sinh.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-049", 3, "3.3", "hard", 2,
      "Chọn cặp cụm từ chính xác điền vào chỗ trống khi khái quát <strong>bản chất của hoạt động giáo dục</strong> ở nhà trường phổ thông:<br/><em>“Bản chất của hoạt động giáo dục là hoạt động trong đó, nhà giáo dục tổ chức khoa học các hoạt động học tập, rèn luyện, giao tiếp, các hoạt động xã hội – thực tiễn phong phú, đa dạng... nhằm định hướng, thúc đẩy học sinh chuyển hóa những <strong>(1)....................</strong> thành <strong>(2)....................</strong> của học sinh.”</em>",
      [
        "(1) kinh nghiệm, giá trị, chuẩn mực xã hội — (2) ý thức, thái độ, phẩm chất, năng lực thực tiễn",
        "(1) tri thức, định lí, công thức khoa học — (2) kĩ năng, kĩ xảo, thói quen tư duy logic",
        "(1) yêu cầu, nội quy, quy định của nhà trường — (2) kỉ luật, nề nếp, thành tích thi đua",
        "(1) tư chất, năng khiếu, bản năng vốn có — (2) nhận thức, tình cảm, năng lực thẩm mĩ"
      ],
      0,
      [
        "Chính xác: Cơ chế nội tâm hóa trong bản chất của hoạt động giáo dục là chuyển hóa từ cái khách quan bên ngoài '(1) kinh nghiệm, giá trị, chuẩn mực xã hội' thành cái chủ quan bên trong '(2) ý thức, thái độ, phẩm chất, năng lực thực tiễn' của học sinh.",
        "Bẫy cực dễ nhầm! Tri thức, định lí, công thức → kĩ năng, kĩ xảo tư duy là chức năng trội thiên về quá trình DẠY HỌC, không phải toàn bộ bản chất chuyển hóa giá trị xã hội của Hoạt động giáo dục.",
        "Thu hẹp bản chất HĐGD thành chấp hành nội quy hành chính và thành tích thi đua bên ngoài.",
        "Sai bản chất nguồn chuyển hóa: HĐGD chuyển hóa kinh nghiệm, giá trị, chuẩn mực xã hội chứ không phải bản năng sinh học."
      ],
      "Điểm cốt tử của <strong>bản chất hoạt động giáo dục</strong> là quá trình chuyển hóa cái khách quan (<strong>kinh nghiệm, giá trị, chuẩn mực xã hội</strong>) thành cái chủ quan bên trong nhân cách học sinh (<strong>ý thức, thái độ, phẩm chất, năng lực thực tiễn</strong>) thông qua tổ chức các hoạt động và giao tiếp phong phú.",
      "Bản chất HĐGD: Chuyển hóa [kinh nghiệm, giá trị, chuẩn mực xã hội] → [ý thức, thái độ, phẩm chất, năng lực thực tiễn].",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-050", 3, "3.3", "hard", 1,
      "Một học sinh lớp 9 đã hiểu rõ tác hại của việc nói tục và trốn tiết, thậm chí từng hứa sửa đổi sau khi trò chuyện với giáo viên, nhưng hai tuần sau em lại tái phạm khi chịu tác động từ nhóm bạn xấu và sự bất hòa trong gia đình. Hiện tượng này minh họa sâu sắc nhất cho <strong>đặc điểm nào của hoạt động giáo dục</strong> và đặt ra yêu cầu gì?",
      [
        "Tính phức hợp, lâu dài và liên tục — đòi hỏi nhà giáo dục phải kiên nhẫn, bền bỉ tiến hành 'giáo dục lại' và chủ động kiểm soát các 'lực nhiễu' tiêu cực.",
        "Tính cá biệt — đòi hỏi nhà giáo dục thiết kế riêng một bộ nội quy đặc thù cho từng cá nhân mà không cần phối hợp với các tác động tập thể.",
        "Tính mục đích — đòi hỏi nhà giáo dục xác định lại chuẩn đầu ra phẩm chất của chương trình phổ thông để hạ thấp yêu cầu phù hợp với học sinh đó.",
        "Tính thống nhất với hoạt động dạy học — đòi hỏi nhà giáo dục tăng cường thời lượng kiểm tra viết lí thuyết đạo đức cho đến khi học sinh thuộc bài."
      ],
      0,
      [
        "Chính xác: Học sinh đồng thời chịu tác động đan xen của nhiều nguồn ('lực nhiễu' từ bạn xấu, gia đình bất hòa → tính phức hợp) và quá trình xóa nếp cũ, tạo thói quen mới ('giáo dục lại') dễ trồi sụt tái phạm → tính lâu dài, liên tục, đòi hỏi sự kiên nhẫn bền bỉ!",
        "Sai: Tính cá biệt nhấn mạnh sự khác biệt khí chất/tâm lí giữa các cá nhân trước cùng một tác động, không giải thích hiện tượng 'lực nhiễu' đa nguồn và sự tái phát thói quen cũ.",
        "Sai: Không được hạ thấp chuẩn mực mục đích giáo dục khi gặp học sinh chậm tiến.",
        "Sai: Đề bài đã nêu rõ học sinh 'đã hiểu rõ tác hại' (nhận thức đã biết) nhưng hành vi vẫn tái phạm, nên tăng kiểm tra viết lí thuyết không giải quyết gốc rễ."
      ],
      "Trong <strong>04 đặc điểm của hoạt động giáo dục</strong>, đặc điểm <strong>tính phức hợp, lâu dài và liên tục</strong> chỉ rõ hai thách thức lớn: (1) Học sinh chịu tác động đa chiều dễ xuất hiện <strong>“lực nhiễu”</strong> làm suy giảm ảnh hưởng của nhà trường; (2) Việc thay đổi hành vi lệch chuẩn (<strong>“giáo dục lại”</strong>) diễn ra gian nan, dễ tái phát, đòi hỏi người thầy <strong>kiên trì, bền bỉ, không nóng vội</strong>.",
      "Nhiều nguồn tác động ('lực nhiễu') + Hành vi dễ tái phát + 'Giáo dục lại' cần kiên nhẫn = Tính PHỨC HỢP, LÂU DÀI VÀ LIÊN TỤC.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-051", 3, "3.3", "hard", 2,
      "Cùng nhận một lời phê bình nhẹ của giáo viên về việc chưa hoàn thành bài tập nhóm, em A tiếp thu tích cực và chủ động sửa chữa, trong khi em B lại tự ái thu mình và có xu hướng né tránh giao tiếp với thầy cô. Hiện tượng trên đòi hỏi người giáo viên phải đặc biệt quán triệt <strong>đặc điểm nào của hoạt động giáo dục</strong>?",
      [
        "Tính cá biệt của hoạt động giáo dục.",
        "Tính mục đích của hoạt động giáo dục.",
        "Tính phức hợp và lâu dài của hoạt động giáo dục.",
        "Tính thống nhất giữa dạy học và tự giáo dục."
      ],
      0,
      [
        "Chính xác: Mỗi học sinh có khí chất, hoàn cảnh, tổn thương tâm lí và ngưỡng nhạy cảm khác nhau nên cùng một tác động giáo dục lại tạo ra phản ứng khác biệt — đó là biểu hiện trực tiếp của Tính cá biệt trong hoạt động giáo dục.",
        "Tính mục đích đề cập đến việc mọi tác động giáo dục đều phải hướng tới chuẩn phẩm chất, năng lực đã định.",
        "Tính phức hợp, lâu dài nhấn mạnh việc học sinh chịu đa nguồn ảnh hưởng đan xen ('lực nhiễu') và thói quen cần thời gian dài bền bỉ mới định hình.",
        "Tính thống nhất nhấn mạnh mối liên hệ biện chứng giữa dạy học, hoạt động trải nghiệm và tự giáo dục."
      ],
      "Trong 04 đặc điểm của hoạt động giáo dục, <strong>tính cá biệt</strong> chỉ rõ mọi tác động giáo dục luôn diễn ra với từng cá nhân cụ thể trong những tình huống cụ thể có tâm lí, khí chất và hoàn cảnh riêng biệt — do đó giáo viên phải tránh lối ứng xử rập khuôn, đồng loạt.",
      "Cùng 1 lời nhắc, hai HS phản ứng tâm lí hoàn toàn khác nhau → Tính CÁ BIỆT của HĐGD.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-052", 3, "3.3", "hard", 1,
      "Khi vận dụng nguyên tắc <strong>“Tôn trọng nhân cách học sinh kết hợp với yêu cầu hợp lí đối với học sinh”</strong>, cách thức định chuẩn yêu cầu nào sau đây của người giáo viên là <strong>CHÍNH XÁC NHẤT</strong>?",
      [
        "Đề ra hệ thống yêu cầu rõ ràng, nâng dần từng bước theo sự phát triển năng lực thực tế của học sinh, không vượt quá khả năng hoặc nhảy vọt đột ngột.",
        "Đề ra hệ thống yêu cầu luôn cao hơn nhiều so với năng lực hiện có của học sinh nhằm tạo áp lực tối đa kích thích ý chí vượt khó trong thời gian ngắn.",
        "Điều chỉnh giảm dần các yêu cầu kỉ luật xuống mức tối thiểu theo mong muốn cá nhân của học sinh để bảo toàn lòng tự trọng và không khí thân thiện.",
        "Áp dụng đồng nhất một khung yêu cầu cố định không thay đổi trong suốt năm học để bảo đảm sự công bằng tuyệt đối giữa học sinh giỏi và học sinh yếu."
      ],
      0,
      [
        "Chính xác: Yêu cầu hợp lí đòi hỏi vừa bảo đảm tính nghiêm túc hướng tới chuẩn mực, vừa phải vừa sức và nâng dần từng bậc theo năng lực thực tế — tuyệt đối không vượt quá khả năng hoặc tăng nhảy vọt đột ngột khiến học sinh bất lực bỏ cuộc.",
        "Bẫy rất hay gặp! Đề cao yêu cầu đến mức vượt quá khả năng hoặc nhảy vọt đột ngột sẽ gây quá tải, thất bại liên tiếp và triệt tiêu động lực tự tin của học sinh.",
        "Sai: Giảm yêu cầu xuống mức dễ dãi, buông lỏng là biến tôn trọng nhân cách thành nuông chiều phi sư phạm.",
        "Sai: Cố định một khung yêu cầu cứng nhắc cho mọi đối tượng vừa bỏ qua sự phát triển tăng tiến, vừa vi phạm nguyên tắc phù hợp đặc điểm cá nhân."
      ],
      "Tinh thần của A.X. Macarencô và nguyên tắc <strong>Tôn trọng nhân cách kết hợp yêu cầu hợp lí</strong> đòi hỏi tránh hai thái cực (độc đoán hà khắc và dễ dãi nuông chiều), đặc biệt khi đề ra yêu cầu phải <strong>nâng dần vừa sức theo năng lực, không vượt quá hoặc nhảy vọt</strong> khiến học sinh không thực hiện được.",
      "Yêu cầu hợp lí = Rõ ràng + Vừa sức + Nâng dần theo năng lực (KHÔNG vượt quá, KHÔNG nhảy vọt, KHÔNG dễ dãi nuông chiều).",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-053", 3, "3.3", "hard", 2,
      "Em M (lớp 8) từng hai lần vi phạm nội quy ở học kì I. Sang học kì II, biết M có năng khiếu hội họa và muốn tham gia vẽ báo tường, cô chủ nhiệm đã tin tưởng giao M phụ trách mảng minh họa kèm mốc tiến độ rõ ràng, bất chấp lời xầm xì nghi ngại từ vài bạn trong lớp. Cô chủ nhiệm đã vận dụng nổi bật nhất nguyên tắc hoạt động giáo dục nào?",
      [
        "Tôn trọng nhân cách học sinh kết hợp với yêu cầu hợp lí.",
        "Đảm bảo tính hệ thống và tính liên tục trong hoạt động giáo dục.",
        "Đảm bảo hoạt động giáo dục gắn với thực tiễn đời sống xã hội.",
        "Đảm bảo tính mục đích trong tổ chức hoạt động giáo dục."
      ],
      0,
      [
        "Chính xác: Không mang định kiến với quá khứ sai phạm, tin tưởng vào mặt tốt/năng khiếu của HS (tôn trọng nhân cách) đi kèm giao nhiệm vụ cụ thể có mốc tiến độ vừa sức (yêu cầu hợp lí) là biểu hiện mẫu mực của nguyên tắc này.",
        "Tính hệ thống, liên tục nhấn mạnh sự kế thừa vòng xoáy ốc và sự nhất quán không gian – thời gian của tác động giáo dục.",
        "Nguyên tắc gắn với đời sống xã hội nhấn mạnh kết nối nội dung GD với thực tiễn cộng đồng và phối hợp 3 lực lượng NT–GĐ–XH.",
        "Tính mục đích là nguyên tắc định hướng chung cho mọi HĐGD, chưa phản ánh đúng sắc thái cốt lõi của cách ứng xử với HS từng vi phạm trong tình huống."
      ],
      "Một biểu hiện sâu sắc của nguyên tắc <strong>Tôn trọng nhân cách kết hợp yêu cầu hợp lí</strong> là <strong>không định kiến với lỗi lầm cũ</strong> của học sinh, biết phát hiện điểm mạnh để gửi gắm niềm tin kèm nhiệm vụ có yêu cầu, tiến độ rõ ràng, vừa sức giúp các em khẳng định giá trị bản thân.",
      "Không định kiến lỗi cũ + Tin tưởng giao việc theo sở trường + Mốc tiến độ rõ ràng vừa sức = Tôn trọng nhân cách kết hợp yêu cầu hợp lí.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-054", 3, "3.3", "hard", 1,
      "Theo lí luận của A.X. Macarencô về nguyên tắc <strong>“Giáo dục trong tập thể và bằng tập thể”</strong>, yêu cầu sư phạm nào dưới đây thể hiện đúng <strong>cơ chế tác động song song</strong> và giúp tránh sai lầm cực đoan khi vận dụng nguyên tắc này?",
      [
        "Qua hoạt động chung và dư luận tập thể lành mạnh để tác động cá nhân, đồng thời tôn trọng sở trường, cá tính chính đáng của mỗi em.",
        "Tác động trực tiếp và biệt lập vào từng cá nhân học sinh trước, sau khi tất cả cá nhân đã hoàn thiện đạo đức thì mới cho phép thành lập tập thể lớp tự quản.",
        "Đặt lợi ích và kỉ luật đồng loạt của tập thể lên trên tuyệt đối, yêu cầu mọi học sinh điều chỉnh sở thích và năng khiếu cá nhân sao cho thống nhất giống nhau.",
        "Sử dụng biện pháp chịu trách nhiệm liên đới của cả tập thể mỗi khi có cá nhân vi phạm để buộc các thành viên tạo sức ép kiểm soát lẫn nhau."
      ],
      0,
      [
        "Chính xác: Nguyên tắc tác động song song của Macarencô nhấn mạnh tác động vào tập thể đồng thời là tác động vào cá nhân qua hoạt động chung và dư luận lành mạnh, nhưng phải tránh thái cực cực đoan lấy tập thể chèn ép cá tính, năng khiếu tích cực của từng em.",
        "Sai: Ngược với tinh thần giáo dục TRONG tập thể — cá nhân được giáo dục và trưởng thành ngay trong quá trình sống và hoạt động chung của tập thể.",
        "Sai: Rơi vào thái cực cực đoan hóa tập thể, triệt tiêu sự đa dạng cá tính và sở trường chính đáng của từng học sinh.",
        "Sai: Lí luận Macarencô kiên quyết chống lại việc trách phạt liên đới cả tập thể vì dễ làm phát sinh tâm lí bao che hoặc xung đột tiêu cực."
      ],
      "Khi vận dụng nguyên tắc <strong>Giáo dục trong tập thể và bằng tập thể</strong>, nhà giáo cần tránh đồng thời hai thái cực: (1) buông lỏng tách rời cá nhân khỏi tập thể; (2) cực đoan hóa tập thể đến mức bóp nghẹt sở trường riêng hoặc dùng hình phạt liên đới cả tập thể.",
      "Tác động song song (Macarencô) = Dư luận tập thể lành mạnh + Tôn trọng cá tính, sở trường tích cực + KHÔNG phạt tập thể.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-055", 3, "3.3", "hard", 2,
      "Xét hai yêu cầu sư phạm khi triển khai hoạt động giáo dục ở trường phổ thông:<br/>• <strong>Yêu cầu (I):</strong> Khi học sinh mắc sai phạm, việc quan trọng trước hết là bình tĩnh tìm hiểu rõ nguyên nhân tâm lí – hoàn cảnh đằng sau hành vi thay vì phán xét vội vàng.<br/>• <strong>Yêu cầu (II):</strong> Thiết kế tác động giáo dục kế thừa, nâng dần mức độ phức tạp theo cấu trúc đồng tâm – vòng xoáy ốc, bảo đảm không đứt quãng về thời gian và thống nhất về không gian.<br/>Hai yêu cầu (I) và (II) lần lượt thuộc những <strong>nguyên tắc hoạt động giáo dục</strong> nào?",
      [
        "(I) Phù hợp đặc điểm tâm – sinh lí lứa tuổi và cá nhân — (II) Đảm bảo tính hệ thống và tính liên tục.",
        "(I) Đảm bảo tính mục đích trong hoạt động giáo dục — (II) Giáo dục trong tập thể và bằng tập thể.",
        "(I) Tôn trọng nhân cách học sinh kết hợp yêu cầu hợp lí — (II) Phối hợp nhà trường, gia đình và xã hội.",
        "(I) Đảm bảo tính hệ thống và tính liên tục — (II) Đảm bảo phù hợp với đặc điểm lứa tuổi và cá nhân."
      ],
      0,
      [
        "Chính xác: Tìm hiểu rõ nguyên nhân cá biệt và đặc điểm tâm lí lứa tuổi trước khi xử lí sai phạm là yêu cầu vàng của Nguyên tắc 5 (Phù hợp đặc điểm tâm – sinh lí lứa tuổi & cá nhân); cấu trúc đồng tâm – vòng xoáy ốc và nhất quán không gian – thời gian là bản chất của Nguyên tắc 6 (Tính hệ thống & tính liên tục).",
        "Sai ở cả hai vế: không khớp nội hàm của Nguyên tắc 1 và Nguyên tắc 3.",
        "Bẫy rất sát ở cả hai vế! Nhiều người nhầm (I) sang NT Tôn trọng nhân cách và (II) sang NT Phối hợp, nhưng cụm 'tìm hiểu nguyên nhân tâm lí – hoàn cảnh' nằm chuẩn ở NT Phù hợp đặc điểm lứa tuổi & cá nhân, còn 'đồng tâm – vòng xoáy ốc, liên tục thời gian – nhất quán không gian' là định nghĩa trực tiếp của NT Hệ thống & liên tục!",
        "Sai vì đảo ngược hoàn toàn (I) và (II)."
      ],
      "Ghi nhớ hai dấu hiệu nhận diện rất sâu của Nguyên tắc 5 và Nguyên tắc 6: <strong>Nguyên tắc phù hợp đặc điểm lứa tuổi &amp; cá nhân</strong> (quy tắc đầu tiên khi HS sai phạm là <em>bình tĩnh tìm hiểu nguyên nhân</em>); <strong>Nguyên tắc đảm bảo tính hệ thống và tính liên tục</strong> (thiết kế theo <em>vòng xoáy ốc đồng tâm</em>, liên tục thời gian – nhất quán không gian).",
      "Tìm hiểu nguyên nhân đằng sau sai phạm = NT Phù hợp lứa tuổi & cá nhân • Đồng tâm, vòng xoáy ốc, nhất quán = NT Hệ thống & liên tục.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-056", 3, "3.4", "hard", 1,
      "Đối chiếu Kế hoạch giáo dục của ba cấp Tiểu học, THCS và THPT trong Chương trình GDPT năm 2018 (đã cập nhật Thông tư 13/2022/TT-BGDĐT), nhận định nào dưới đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Mọi khối lớp đều có 105 tiết/năm cho hoạt động trải nghiệm, nhưng tỷ lệ thời lượng so với tổng tiết cả năm và tỷ trọng 4 mạch ở các cấp học là không giống nhau.",
        "Tổng số tiết thực học trong 35 tuần của cấp THPT (997 tiết/năm) cao hơn cấp THCS (1015–1032 tiết/năm) và tỷ lệ thời lượng các mạch Hoạt động trải nghiệm ở ba cấp học được phân chia đồng đều như nhau.",
        "Ở cấp Tiểu học, Hoạt động trải nghiệm, hướng nghiệp chiếm 105 tiết/năm và Nội dung giáo dục của địa phương được tách riêng thành một hoạt động độc lập 35 tiết/năm như ở THCS và THPT.",
        "Ở cấp THPT hiện hành, học sinh học 05 môn học bắt buộc, chọn 05 môn lựa chọn trong 09 môn học và môn Lịch sử nằm trong nhóm các môn học lựa chọn."
      ],
      0,
      [
        "Chính xác: Mọi khối lớp đều học 105 tiết/năm, nhưng tổng tiết cả năm khác nhau (Tiểu học 875/980/1050t; THCS 1015/1032t; THPT 997t) nên tỷ lệ % trên tổng chương trình khác nhau, và tỷ trọng 4 mạch cũng hoàn toàn khác nhau giữa 3 cấp (60/20/10/10 ≠ 40/25/15/20 ≠ 30/25/15/30)!",
        "Sai cả 2 vế: 997 tiết (THPT) thấp hơn 1015–1032 tiết (THCS), và tỷ lệ thời lượng các mạch HĐTN ở 3 cấp không hề đồng đều.",
        "Bẫy rất sâu ở cấp Tiểu học! Ở Tiểu học tên chính xác chỉ là 'Hoạt động trải nghiệm' (không có ', hướng nghiệp') và Nội dung GD địa phương được TÍCH HỢP trong HĐTN chứ không tách riêng 35 tiết như THCS/THPT!",
        "Sai theo Thông tư 13/2022/TT-BGDĐT: THPT hiện nay có 06 môn bắt buộc (Lịch sử 52 tiết là môn BẮT BUỘC!) và chọn 04 trong 09 môn lựa chọn."
      ],
      "Tổng hợp các bẫy số liệu và tên gọi hay ra nhất của Kế hoạch GDPT 2018:<br/>• Tỷ lệ thời lượng HĐTN giữa 3 cấp học là <strong>KHÔNG giống nhau</strong>.<br/>• Tiểu học gọi là <em>Hoạt động trải nghiệm</em> (tích hợp GD địa phương); THCS &amp; THPT gọi là <em>Hoạt động trải nghiệm, hướng nghiệp</em> (105t) + <em>GD địa phương</em> (35t riêng).<br/>• THPT (TT 13/2022): <strong>997 tiết/năm</strong> = <strong>6 môn bắt buộc (có Lịch sử 52t)</strong> + chọn <strong>4/9 môn lựa chọn</strong> + 3 cụm chuyên đề (105t) + HĐTN-HN + GDĐP.",
      "Tỷ lệ HĐTN các cấp = KHÔNG giống nhau • Tiểu học không có ', hướng nghiệp' & tích hợp GDĐP • THPT = 6 BB (có Sử) + 4/9 lựa chọn = 997t.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-057", 3, "3.4", "hard", 2,
      "Xét hệ thống mục tiêu <strong>5 Phẩm chất chủ yếu – 3 Năng lực chung – 7 Năng lực đặc thù</strong> và nội dung Kế hoạch giáo dục phổ thông năm 2018, phát biểu nào sau đây là <strong>KHÔNG ĐÚNG</strong>?",
      [
        "Ba năng lực chung gồm: Tự chủ và tự học; Làm việc nhóm và ứng xử; Giải quyết vấn đề và sáng tạo.",
        "Năm phẩm chất chủ yếu cần hình thành ở học sinh phổ thông gồm: Yêu nước, Nhân ái, Chăm chỉ, Trung thực và Trách nhiệm.",
        "Bảy năng lực đặc thù gồm: Ngôn ngữ, Tính toán, Khoa học, Công nghệ, Tin học, Thẩm mĩ và Thể chất.",
        "Tỷ trọng phân bổ thời lượng giữa bốn mạch nội dung của Hoạt động trải nghiệm không giữ nguyên mà biến đổi khác nhau qua ba cấp Tiểu học, THCS và THPT."
      ],
      0,
      [
        "Chính xác (đây là phát biểu KHÔNG ĐÚNG cần chọn): Bẫy tráo chữ siêu tinh vi! Tên chuẩn của năng lực chung thứ hai theo TT 32/2018 là 'Giao tiếp và hợp tác', tuyệt đối KHÔNG phải 'Làm việc nhóm và ứng xử'!",
        "Phát biểu này ĐÚNG nguyên văn 5 phẩm chất chủ yếu (Yêu – Nhân – Chăm – Trung – Trách).",
        "Phát biểu này ĐÚNG nguyên văn đủ 7 năng lực đặc thù của CT GDPT 2018.",
        "Phát biểu này ĐÚNG: tỷ trọng 4 mạch thay đổi mạnh giữa Tiểu học (60/20/10/10), THCS (40/25/15/20) và THPT (30/25/15/30)."
      ],
      "Công thức <strong>5 – 3 – 7</strong> đòi hỏi thuộc chính xác từng từ khóa nguyên văn: 03 năng lực chung là <em>Tự chủ và tự học</em>; <strong>Giao tiếp và hợp tác</strong> (rất hay bị đổi thành <em>làm việc nhóm</em> hay <em>ứng xử</em>); <em>Giải quyết vấn đề và sáng tạo</em>.",
      "Bắt lỗi 1 chữ trong công thức 5–3–7: Năng lực chung số 2 là GIAO TIẾP VÀ HỢP TÁC (≠ làm việc nhóm!).",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-058", 3, "3.4", "hard", 1,
      "Trong phân loại ba nhóm phương pháp giáo dục ở trường phổ thông, những phương pháp nào sau đây cùng thuộc <strong>Nhóm phương pháp sử dụng ngôn ngữ</strong>?",
      [
        "Phương pháp thuyết trình – giảng giải và Phương pháp đàm thoại.",
        "Phương pháp thuyết trình – giảng giải, Phương pháp đàm thoại và Phương pháp hợp tác trong nhóm.",
        "Phương pháp đàm thoại, Phương pháp giải quyết vấn đề và Phương pháp đóng vai.",
        "Phương pháp thuyết trình – giảng giải, Phương pháp nêu gương và Phương pháp khen thưởng."
      ],
      0,
      [
        "Chính xác: Trong hệ thống 3 nhóm phương pháp giáo dục ở Chương 3, Nhóm 1 (Các phương pháp sử dụng ngôn ngữ) chỉ gồm đúng 02 phương pháp: Thuyết trình – giảng giải và Đàm thoại (trong đó Đàm thoại đặc biệt mạnh về rèn tư duy phản biện).",
        "Bẫy gài thêm 1 phương pháp sai nhóm: 'Hợp tác trong nhóm' thuộc Nhóm 2 (Khám phá, thực hành, trải nghiệm), không thuộc Nhóm sử dụng ngôn ngữ!",
        "Sai: 'Giải quyết vấn đề' thuộc Nhóm 2 (Khám phá, thực hành, trải nghiệm).",
        "Sai: 'Khen thưởng' thuộc Nhóm 3 (Kích thích và điều chỉnh hành vi)."
      ],
      "Phân ranh chính xác <strong>03 nhóm phương pháp giáo dục</strong>:<br/>1. <strong>Nhóm PP sử dụng ngôn ngữ:</strong> <em>Thuyết trình – giảng giải; Đàm thoại</em>.<br/>2. <strong>Nhóm PP khám phá, thực hành, trải nghiệm:</strong> <em>Giải quyết vấn đề; Thực hành (rèn luyện); Hợp tác trong nhóm; Tổ chức dự án</em>.<br/>3. <strong>Nhóm PP kích thích và điều chỉnh hành vi:</strong> <em>Thi đua; Khen thưởng; Trách phạt</em>.",
      "Nhóm 1 (Ngôn ngữ) chỉ có 2 PP: Thuyết trình – giảng giải & Đàm thoại. Thấy Hợp tác nhóm / GQVĐ / Khen thưởng là loại ngay!",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-059", 3, "3.4", "hard", 2,
      "Xét các phương pháp thuộc <strong>Nhóm phương pháp khám phá, thực hành, trải nghiệm</strong> ở trường phổ thông, tổ hợp khẳng định nào sau đây là <strong>HOÀN TOÀN CHÍNH XÁC</strong>?",
      [
        "Gồm Giải quyết vấn đề (4 bước), Thực hành – rèn luyện, Hợp tác trong nhóm (3 bước) và Tổ chức dự án (3 định hướng: thực tiễn, học sinh, sản phẩm).",
        "Nhóm này gồm Đàm thoại (3 bước), Giải quyết vấn đề (4 bước), Thực hành – rèn luyện và Thi đua (với 3 định hướng: thực tiễn, học sinh, sản phẩm).",
        "Nhóm này gồm Giải quyết vấn đề (3 bước), Hợp tác trong nhóm (4 bước), Tổ chức dự án (3 định hướng: lí thuyết, giáo viên, điểm số) và Khen thưởng.",
        "Nhóm này gồm Thuyết trình – giảng giải, Hợp tác trong nhóm (3 bước), Thực hành – rèn luyện và Trách phạt nhằm củng cố thói quen hành vi."
      ],
      0,
      [
        "Chính xác: Hội tụ trọn vẹn 4 phương pháp cùng thông số quy trình chuẩn của Nhóm 2: Giải quyết vấn đề (4 bước: Nhận biết vấn đề → Lập kế hoạch → Tổ chức thực hiện → Kiểm tra đánh giá), Thực hành – rèn luyện, Hợp tác trong nhóm (3 bước), và Tổ chức dự án (3 định hướng: Thực tiễn – Học sinh – Sản phẩm).",
        "Sai vì gài 'Đàm thoại' (Nhóm 1) và 'Thi đua' (Nhóm 3) vào Nhóm 2.",
        "Sai cả số bước của GQVĐ/Hợp tác nhóm, sai 3 định hướng của Dự án và gài nhầm 'Khen thưởng' (Nhóm 3).",
        "Sai vì gài 'Thuyết trình – giảng giải' (Nhóm 1) và 'Trách phạt' (Nhóm 3) vào Nhóm 2."
      ],
      "Ghi nhớ chính xác thông số chi tiết của <strong>Nhóm 2 (Khám phá, thực hành, trải nghiệm)</strong>: <em>Giải quyết vấn đề</em> (<strong>4 bước</strong>) • <em>Thực hành – rèn luyện</em> (5 yêu cầu tập thói quen) • <em>Hợp tác trong nhóm</em> (<strong>3 bước</strong>) • <em>Tổ chức dự án</em> (<strong>3 định hướng: Thực tiễn – Học sinh – Sản phẩm</strong>).",
      "Nhóm 2: GQVĐ (4B) + Thực hành + Hợp tác nhóm (3B) + Tổ chức dự án (3 định hướng: Thực tiễn – Học sinh – Sản phẩm).",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-060", 3, "3.4", "hard", 2,
      "Cho các nhận định về <strong>Nhóm phương pháp kích thích và điều chỉnh hành vi</strong> (Thi đua, Khen thưởng, Trách phạt):<br/>(1) Thi đua tạo động lực vươn lên và tương trợ nhau cùng tiến bộ nếu được tổ chức công khai, công bằng, tránh bệnh thành tích.<br/>(2) Khen thưởng cần ưu tiên khuyến khích ngay cả sự nỗ lực tiến bộ từng bước của học sinh yếu hoặc học sinh cá biệt.<br/>(3) Khi không xác định được đích danh học sinh vi phạm trong lớp, giáo viên có thể trách phạt chung cả tập thể để đề cao tính liên đới.<br/>(4) Mọi hình thức trách phạt đều phải tôn trọng nhân phẩm, thân thể học sinh và có sự đồng tình của dư luận tập thể lành mạnh.<br/>Tổ hợp những nhận định <strong>CHÍNH XÁC</strong> là:",
      [
        "(1), (2) và (4).",
        "(1), (2), (3) và (4).",
        "(1) và (4).",
        "(2), (3) và (4)."
      ],
      0,
      [
        "Chính xác: (1), (2) và (4) phản ánh đúng các yêu cầu sư phạm của Thi đua, Khen thưởng và Trách phạt; riêng (3) SAI nghiêm trọng nguyên tắc không trách phạt tập thể học sinh!",
        "Sai vì chọn cả (3): lí luận A.X. Macarencô và nguyên tắc sư phạm nghiêm cấm trách phạt cả tập thể học sinh ngay cả khi chưa tìm ra cá nhân vi phạm.",
        "Sai vì bỏ sót nhận định rất đúng (2): khen thưởng không chỉ dành cho HS giỏi đứng đầu mà đặc biệt cần ghi nhận sự nỗ lực tiến bộ của HS yếu/cá biệt.",
        "Sai vì chọn nhầm (3) và bỏ sót (1)."
      ],
      "Nhóm 3 (<strong>Thi đua – Khen thưởng – Trách phạt</strong>) có hai lưu ý hay kiểm tra nhất: (1) <strong>Khen thưởng</strong> cần công bằng, kịp thời và chú trọng ghi nhận nỗ lực tiến bộ của học sinh chậm tiến; (2) <strong>Trách phạt</strong> tuyệt đối <strong>không xâm phạm thân thể/nhân phẩm</strong> và <strong>không trách phạt cả tập thể học sinh</strong>.",
      "Nhóm 3 = Thi đua + Khen thưởng (ghi nhận cả tiến bộ của HS chậm tiến) + Trách phạt (KHÔNG phạt tập thể!).",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-061", 3, "3.4", "hard", 1,
      "Đối chiếu hệ thống văn bản pháp lí hiện hành về <strong>đánh giá học sinh phổ thông</strong> giữa cấp Tiểu học (Thông tư 27/2020/TT-BGDĐT) và cấp THCS, THPT (Thông tư 22/2021/TT-BGDĐT), cặp thông tin nào dưới đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Tiểu học: PC–NL xếp 3 mức (Tốt, Đạt, Cần cố gắng) và cuối năm xếp 4 mức hoàn thành — THCS/THPT: rèn luyện xếp 4 mức (Tốt, Khá, Đạt, Chưa đạt).",
        "Tiểu học: đánh giá phẩm chất, năng lực theo 4 mức (Tốt, Khá, Đạt, Chưa đạt) và kết quả GD cuối năm theo 3 mức — THCS/THPT: đánh giá hạnh kiểm theo 4 mức (Tốt, Khá, Trung bình, Yếu).",
        "Tiểu học: đánh giá định kì chủ yếu bằng điểm số thang 10 ở mọi môn học và hoạt động giáo dục — THCS/THPT: đánh giá kết quả rèn luyện theo 3 mức (Hoàn thành tốt, Hoàn thành, Chưa hoàn thành).",
        "Cả ba cấp Tiểu học, THCS và THPT đều áp dụng thống nhất một hệ thống 04 mức xếp loại kết quả rèn luyện là Tốt, Khá, Đạt và Chưa đạt theo Thông tư 22/2021/TT-BGDĐT."
      ],
      0,
      [
        "Chính xác: TT 27/2020 (Tiểu học) đánh giá phẩm chất/năng lực theo 3 mức (Tốt – Đạt – Cần cố gắng) và tổng hợp KQGD cuối năm theo 4 mức (HT xuất sắc – HT tốt – HT – Chưa HT); TT 22/2021 (THCS & THPT) đánh giá kết quả rèn luyện theo 4 mức (Tốt – Khá – Đạt – Chưa đạt).",
        "Sai ở cả hai cấp: Tiểu học không có mức 'Khá' cho phẩm chất/năng lực, và TT 22/2021 đã bỏ tên gọi 'Hạnh kiểm Trung bình, Yếu'.",
        "Sai ở cả hai cấp: Tiểu học kết hợp nhận xét thường xuyên (không chấm điểm số mọi môn/HĐGD); 3 mức 'Hoàn thành tốt/Hoàn thành/Chưa hoàn thành' là xếp loại môn đánh giá bằng nhận xét ở Tiểu học, không phải KQ rèn luyện THCS/THPT.",
        "Sai: TT 22/2021 chỉ áp dụng cho THCS và THPT, còn Tiểu học áp dụng riêng TT 27/2020."
      ],
      "Ghi nhớ rạch ròi 2 Thông tư đánh giá học sinh đang có hiệu lực:<br/>• <strong>Tiểu học (TT 27/2020):</strong> Phẩm chất/năng lực (3 mức: <em>Tốt – Đạt – Cần cố gắng</em>); Môn/HĐ đánh giá nhận xét (<em>HT tốt – HT – Chưa HT</em>); KQGD cuối năm (<em>HT xuất sắc – HT tốt – HT – Chưa HT</em>).<br/>• <strong>THCS &amp; THPT (TT 22/2021):</strong> Kết quả học tập &amp; Kết quả rèn luyện (4 mức: <em>Tốt – Khá – Đạt – Chưa đạt</em>); môn/HĐ nhận xét gồm HĐTN-HN (2 mức: <em>Đạt – Chưa đạt</em>).",
      "TT 27/2020 (TH): PC-NL = Tốt/Đạt/Cần cố gắng • TT 22/2021 (THCS, THPT): Rèn luyện = Tốt/Khá/Đạt/Chưa đạt.",
      "Phòng thi thử • Chương 3"
    ],
    [
      "tk-062", 3, "3.5", "hard", 2,
      "Trong quy trình 05 bước giải quyết một tình huống giáo dục ở nhà trường phổ thông, thứ tự tiến hành nào dưới đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Phân tích các dữ kiện đã cho → Biểu đạt vấn đề cần giải quyết → Nêu giả thuyết các phương án và chọn phương án tối ưu → Chứng minh giả thuyết → Rút ra kết luận sư phạm.",
        "Phân tích các dữ kiện đã cho → Nêu giả thuyết các phương án và chọn phương án tối ưu → Biểu đạt vấn đề cần giải quyết → Chứng minh giả thuyết → Rút ra kết luận sư phạm.",
        "Phân tích các dữ kiện đã cho → Biểu đạt vấn đề cần giải quyết → Chứng minh giả thuyết bằng cơ sở tâm lí học → Nêu giả thuyết phương án tối ưu → Rút ra kết luận sư phạm.",
        "Biểu đạt vấn đề cần giải quyết → Phân tích các dữ kiện đã cho → Nêu giả thuyết các phương án và chọn phương án tối ưu → Chứng minh giả thuyết → Rút ra kết luận sư phạm."
      ],
      0,
      [
        "Chính xác: Trình tự chuẩn 5 bước xử lí tình huống sư phạm: (1) Phân tích dữ kiện (xác định dữ kiện chủ yếu) → (2) Biểu đạt vấn đề → (3) Nêu giả thuyết & chọn phương án tối ưu → (4) Chứng minh giả thuyết (bằng nguyên tắc GD, tâm lí lứa tuổi, điều lệ) → (5) Rút ra kết luận sư phạm.",
        "Bẫy đảo Bước 2 và Bước 3: phải biểu đạt chính xác vấn đề/mâu thuẫn sư phạm cốt lõi trước (B2) thì mới xây dựng đúng giả thuyết phương án giải quyết (B3)!",
        "Bẫy đảo Bước 3 và Bước 4: phải nêu giả thuyết và lựa chọn phương án tối ưu (B3) thì mới có đối tượng để chứng minh tính đúng đắn (B4)!",
        "Bẫy đảo Bước 1 và Bước 2: phải phân tích dữ kiện (B1) trước khi biểu đạt vấn đề (B2)."
      ],
      "Cả 4 phương án đều dùng đúng thuật ngữ chuẩn, chỉ tráo đổi các bước liền kề! Hãy nhớ mạch lôgíc bất biến 5 bước: <strong>(1) Phân tích dữ kiện → (2) Biểu đạt vấn đề → (3) Nêu giả thuyết &amp; chọn tối ưu → (4) Chứng minh giả thuyết → (5) Kết luận sư phạm</strong>.",
      "5 bước tình huống: Dữ kiện (1) → Vấn đề (2) → Giả thuyết & chọn tối ưu (3) → Chứng minh (4) → Kết luận (5).",
      "Phòng thi thử • Chương 3"
    ],

    // =========================================================================
    // CHƯƠNG 4: CÔNG TÁC CHỦ NHIỆM LỚP (18 CÂU: tk-063 .. tk-080)
    // =========================================================================
    [
      "tk-063", 4, "4.1", "hard", 1,
      "Trong bốn chức năng cơ bản của giáo viên chủ nhiệm lớp ở nhà trường phổ thông, cặp định danh nào sau đây xác định đúng <strong>chức năng đầu tiên</strong> và <strong>chức năng đặc trưng nghề nghiệp độc đáo nhất</strong> của người giáo viên chủ nhiệm?",
      [
        "Chức năng đầu tiên: Quản lí – giáo dục toàn diện học sinh một lớp — Chức năng đặc trưng nhất: Cố vấn cho hoạt động tự quản của tập thể học sinh.",
        "Chức năng đầu tiên: Cố vấn cho hoạt động tự quản của tập thể học sinh — Chức năng đặc trưng nhất: Đại diện và làm cầu nối hai chiều trong nhà trường.",
        "Chức năng đầu tiên: Đại diện và làm cầu nối giữa lớp với Ban Giám hiệu — Chức năng đặc trưng nhất: Phối hợp thống nhất các lực lượng giáo dục ngoài nhà trường.",
        "Chức năng đầu tiên: Quản lí – giáo dục toàn diện học sinh một lớp — Chức năng đặc trưng nhất: Phối hợp thống nhất với Ban đại diện cha mẹ học sinh."
      ],
      0,
      [
        "Chính xác: Trong 4 chức năng GVCN, chức năng đầu tiên (nền tảng) là Quản lí – giáo dục toàn diện học sinh lớp chủ nhiệm; nét đặc trưng nghề nghiệp độc đáo nhất phân biệt GVCN với người quản lí hành chính đơn thuần là Cố vấn cho hoạt động tự quản của tập thể HS (không làm thay, không khoán trắng).",
        "Sai vì tráo vị trí chức năng đầu tiên và chức năng đặc trưng nhất.",
        "Sai: Cầu nối là chức năng thứ 3 và Phối hợp ngoài trường là chức năng thứ 4.",
        "Sai ở vế sau: Phối hợp với gia đình/CMHS không phải chức năng đặc trưng nhất (mà là Cố vấn cho hoạt động tự quản của tập thể HS)."
      ],
      "Cần tách bạch rõ 4 chức năng của GVCN: (1) <strong>Quản lí – giáo dục toàn diện</strong> (<em>chức năng đầu tiên</em>); (2) <strong>Cố vấn cho hoạt động tự quản của tập thể HS</strong> (<em>chức năng đặc trưng nhất</em> — hướng dẫn phương pháp, không bao biện làm thay và không khoán trắng); (3) <strong>Cầu nối đại diện hai chiều</strong> trong nhà trường; (4) <strong>Phối hợp các lực lượng giáo dục</strong> ngoài nhà trường.",
      "Chức năng ĐẦU TIÊN = Quản lí – GD toàn diện • Chức năng ĐẶC TRƯNG NHẤT = Cố vấn hoạt động tự quản (không làm thay, không khoán trắng).",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-064", 4, "4.1", "hard", 2,
      "Theo Khoản 2 Điều 29 Điều lệ trường trung học (Thông tư 32/2020/TT-BGDĐT), trong các quyền hạn sau đây, quyền hạn nào thuộc về <strong>quyền hạn riêng của giáo viên chủ nhiệm</strong> được quy định <strong>CHÍNH XÁC</strong> nhất?",
      [
        "Cho cá nhân học sinh có lí do chính đáng nghỉ học không quá 03 ngày liên tục; được dự họp Hội đồng khen thưởng và Hội đồng kỉ luật liên quan lớp mình.",
        "Được quyền cho phép cá nhân học sinh có lí do chính đáng nghỉ học không quá 05 ngày liên tục; được tự quyết định hình thức kỉ luật đình chỉ học tập có thời hạn đối với học sinh lớp mình.",
        "Được quyền trực tiếp thu giữ và chi tiêu quỹ hoạt động của Ban đại diện cha mẹ học sinh lớp mà không cần thông qua cuộc họp thống nhất với phụ huynh.",
        "Được quyền phê duyệt kế hoạch hoạt động giáo dục năm học của lớp chủ nhiệm và miễn hoàn toàn định mức tiết dạy bộ môn theo quy định hiện hành."
      ],
      0,
      [
        "Chính xác: Khoản 2 Điều 29 TT 32/2020 quy định 5 quyền riêng của GVCN, trong đó nổi bật là quyền cho phép cá nhân HS có lí do chính đáng nghỉ học không quá 03 ngày liên tục, dự giờ lớp mình, dự họp HĐ khen thưởng/kỉ luật liên quan HS lớp mình, dự bồi dưỡng chủ nhiệm và được giảm định mức giờ dạy (4 tiết/tuần).",
        "Bẫy số ngày & thẩm quyền! GVCN chỉ được cho nghỉ KHÔNG QUÁ 03 NGÀY liên tục (không phải 5 ngày), và GVCN không có quyền tự quyết định đình chỉ học tập HS.",
        "Sai pháp lí (TT 55/2011): GVCN không tự ý thu giữ hay chi tiêu quỹ Ban đại diện CMHS.",
        "Sai cả 2 vế: Kế hoạch lớp chủ nhiệm phải trình HIỆU TRƯỞNG PHÊ DUYỆT, và GVCN chỉ được giảm định mức giờ dạy (4 tiết/tuần) chứ không miễn toàn bộ tiết dạy bộ môn."
      ],
      "Ghi nhớ 5 quyền riêng của GVCN trung học (Khoản 2 Điều 29 TT 32/2020) và 2 mốc pháp lí cực hay bẫy: (1) Cho cá nhân HS có lí do chính đáng nghỉ học <strong>không quá 03 ngày liên tục</strong>; (2) Kế hoạch công tác chủ nhiệm do GVCN xây dựng phải trình <strong>Hiệu trưởng phê duyệt</strong>; (3) Được <strong>dự họp Hội đồng khen thưởng và Hội đồng kỉ luật</strong> khi liên quan đến HS lớp mình (thể hiện chức năng cầu nối hai chiều bảo vệ quyền lợi chính đáng của HS).",
      "Quyền riêng GVCN (TT 32/2020): Cho HS nghỉ ≤ 03 ngày liên tục • Dự họp HĐ khen thưởng/kỉ luật • Giảm 4 tiết/tuần • KH phải trình Hiệu trưởng duyệt!",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-065", 4, "4.2", "hard", 1,
      "Khi thực hiện nội dung <strong>Tìm hiểu và phân loại học sinh lớp chủ nhiệm</strong>, cặp nhận định nào dưới đây là <strong>CHÍNH XÁC</strong> về thời điểm tiến hành và bộ hồ sơ cơ bản cần nghiên cứu?",
      [
        "Làm đầu tiên khi nhận lớp và thường xuyên cả năm; bộ hồ sơ cơ bản gồm sơ yếu lí lịch, học bạ và sổ liên lạc (không gồm đơn xin chuyển lớp).",
        "Là công việc đầu tiên được hoàn thành dứt điểm trong hai tuần đầu năm học để chốt phân loại cố định; bộ hồ sơ cơ bản gồm sơ yếu lí lịch, học bạ, sổ liên lạc và đơn xin chuyển lớp.",
        "Là công việc thực hiện định kì vào cuối mỗi học kì nhằm phục vụ xếp loại rèn luyện; bộ hồ sơ cơ bản gồm học bạ, sổ đầu bài, bảng tổng hợp điểm và biên bản họp hội đồng kỉ luật.",
        "Là công việc đầu tiên thực hiện thường xuyên suốt năm học; phương pháp duy nhất bảo đảm tính khách quan tuyệt đối là nghiên cứu hồ sơ học bạ kết hợp phiếu khảo sát đầu năm."
      ],
      0,
      [
        "Chính xác: Tìm hiểu HS là khâu mở đầu khi nhận lớp VÀ phải làm thường xuyên, liên tục cả năm vì tâm sinh lí HS luôn biến đổi; trong 5 cách tìm hiểu HS, bộ hồ sơ cơ bản để tìm hiểu toàn lớp gồm sơ yếu lí lịch, học bạ, sổ liên lạc/theo dõi (đơn xin chuyển lớp là văn bản cá biệt, bẫy kinh điển!).",
        "Sai cả hai vế: không được chỉ làm một lần đầu năm rồi chốt cố định, và 'đơn xin chuyển lớp' không thuộc bộ hồ sơ cơ bản.",
        "Sai thời điểm: tìm hiểu HS phải bắt đầu ngay từ khi mới nhận lớp (công việc đầu tiên) chứ không chờ đến cuối học kì.",
        "Sai ở chữ 'phương pháp duy nhất': phải kết hợp đồng bộ cả 5 phương pháp (nghiên cứu hồ sơ, quan sát sư phạm, đàm thoại trò chuyện, nghiên cứu sản phẩm hoạt động và phiếu khảo sát/ankét)."
      ],
      "Ghi nhớ trọn bộ 3 chốt chặn chống bẫy của nội dung <strong>Tìm hiểu học sinh</strong>: (1) Thời điểm: <strong>đầu tiên khi nhận lớp + thường xuyên, liên tục cả năm</strong>; (2) <strong>5 phương pháp</strong>: Hồ sơ, Quan sát, Đàm thoại, Sản phẩm hoạt động, Phiếu hỏi; (3) Loại ngay <strong>“Đơn xin chuyển lớp”</strong> khỏi bộ hồ sơ cơ bản tìm hiểu toàn lớp!",
      "Tìm hiểu HS = Đầu tiên + Thường xuyên cả năm • 5 phương pháp • Hồ sơ cơ bản KHÔNG gồm 'Đơn xin chuyển lớp'!",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-066", 4, "4.2", "medium", 1,
      "Trong công tác chủ nhiệm lớp, <strong>ý nghĩa quan trọng nhất</strong> của việc xây dựng bản <strong>Kế hoạch giáo dục của giáo viên chủ nhiệm</strong> là gì?",
      [
        "Mang tính định hướng cho toàn bộ hoạt động của cô và trò theo lộ trình thống nhất, giúp chủ động triển khai và có cơ sở điều chỉnh.",
        "Tạo căn cứ pháp lí bắt buộc để giáo viên chủ nhiệm xử lí kỉ luật hành chính những học sinh không hoàn thành chỉ tiêu thi đua đề ra từ đầu năm học.",
        "Cố định hóa toàn bộ lịch trình sinh hoạt của lớp trong 35 tuần học để giáo viên và cán bộ lớp không phải điều chỉnh hay thay đổi nội dung giữa chừng.",
        "Giảm tải tối đa khối lượng phối hợp giữa giáo viên chủ nhiệm với giáo viên bộ môn và cha mẹ học sinh nhờ mọi công việc đã được phân bổ sẵn trên văn bản."
      ],
      0,
      [
        "Chính xác: Giá trị cốt lõi hàng đầu của kế hoạch giáo dục lớp chủ nhiệm là MANG TÍNH ĐỊNH HƯỚNG cho hoạt động đi lên của cô và trò, bảo đảm tính chủ động, đồng bộ và có căn cứ kiểm tra – điều chỉnh kịp thời.",
        "Sai: Kế hoạch chủ nhiệm nhằm định hướng giáo dục, phát triển tập thể chứ không phải công cụ pháp lí để xử phạt hành chính.",
        "Sai: Kế hoạch luôn mở khả năng điều chỉnh linh hoạt (Bước 6) trước những biến động thực tế của lớp học.",
        "Sai: Ngược lại, bản kế hoạch giúp tăng cường sự phối hợp nhịp nhàng, rõ trách nhiệm hơn với GVBM và CMHS chứ không làm giảm sự phối hợp."
      ],
      "Ý nghĩa hàng đầu của bản <strong>Kế hoạch giáo dục lớp chủ nhiệm</strong> là <strong>mang tính định hướng</strong> cho toàn bộ hoạt động giáo dục của giáo viên chủ nhiệm và tập thể học sinh, khắc phục tình trạng làm việc tự phát, bị động, chồng chéo.",
      "Ý nghĩa quan trọng nhất của Kế hoạch GVCN = MANG TÍNH ĐỊNH HƯỚNG cho hoạt động của cô và trò.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-067", 4, "4.2", "hard", 2,
      "Khi xây dựng kế hoạch công tác chủ nhiệm lớp, giáo viên chủ nhiệm cần dựa trên hệ thống <strong>05 căn cứ cơ bản</strong>. Yếu tố nào dưới đây <strong>KHÔNG</strong> thuộc hệ thống 05 căn cứ xây dựng kế hoạch chủ nhiệm chuẩn?",
      [
        "Kết quả bình xét danh hiệu thi đua và mức đóng góp quỹ khuyến học của Ban đại diện cha mẹ học sinh năm học trước.",
        "Mục tiêu cấp học, nhiệm vụ năm học của ngành cùng kế hoạch giáo dục chung của nhà trường và tổ chức Đoàn – Đội.",
        "Kết quả khảo sát, phân tích đặc điểm thực tế của tập thể lớp và từng cá nhân học sinh lớp chủ nhiệm.",
        "Điều kiện cơ sở vật chất, nguồn lực của trường – lớp, đặc điểm địa phương cùng năng lực, kinh nghiệm của bản thân giáo viên chủ nhiệm."
      ],
      0,
      [
        "Chính xác (đây là yếu tố KHÔNG thuộc 5 căn cứ chuẩn): Mức đóng góp quỹ của hội CMHS năm trước tuyệt đối không phải căn cứ thiết kế mục tiêu, nội dung kế hoạch giáo dục lớp chủ nhiệm!",
        "Thuộc căn cứ (1) và (2): mục tiêu cấp học, nhiệm vụ năm học và kế hoạch chung của nhà trường, Đoàn – Đội.",
        "Thuộc căn cứ (3): đặc điểm tình hình thực tế của tập thể và cá nhân học sinh lớp mình phụ trách.",
        "Thuộc căn cứ (4) và (5): điều kiện CSVC/nguồn lực trường lớp, bối cảnh gia đình – địa phương và năng lực, kinh nghiệm của chính GVCN."
      ],
      "Năm căn cứ xây dựng kế hoạch chủ nhiệm lớp gồm: (1) Mục tiêu cấp học &amp; nhiệm vụ năm học; (2) Kế hoạch năm học của nhà trường &amp; Đoàn/Đội; (3) Kết quả khảo sát đặc điểm thực tế của HS và lớp chủ nhiệm; (4) Điều kiện CSVC, nguồn lực trường lớp &amp; bối cảnh địa phương; (5) Năng lực, kinh nghiệm của bản thân GVCN.",
      "5 căn cứ lập KH chủ nhiệm: Mục tiêu/Nhiệm vụ năm học • Kế hoạch trường/Đoàn-Đội • Đặc điểm lớp CN • Điều kiện CSVC/địa phương • Năng lực bản thân GVCN.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-068", 4, "4.2", "medium", 1,
      "Một bản kế hoạch giáo dục của giáo viên chủ nhiệm lớp đạt chuẩn khoa học và khả thi cần bảo đảm <strong>03 yêu cầu (tính chất) cơ bản</strong> nào dưới đây?",
      [
        "Tính toàn diện, tính cụ thể và tính trọng tâm.",
        "Tính toàn diện, tính khái quát và tính ổn định bất biến.",
        "Tính cụ thể, tính đồng loạt giữa các lớp và tính độc lập.",
        "Tính trọng tâm, tính ngắn hạn và tính bảo mật nội bộ."
      ],
      0,
      [
        "Chính xác: Ba yêu cầu cốt lõi của bản kế hoạch giáo dục lớp chủ nhiệm là: (1) Tính toàn diện (đủ mọi mặt nội dung & đối tượng HS); (2) Tính cụ thể (rõ mục tiêu, việc làm, thời gian, biện pháp, lực lượng phối hợp, kết quả); (3) Tính trọng tâm (xác định khâu đột phá ưu tiên theo từng giai đoạn và đặc điểm riêng của lớp).",
        "Sai ở 'tính khái quát' (kế hoạch cần cụ thể chứ không chung chung) và 'ổn định bất biến' (kế hoạch cần linh hoạt điều chỉnh).",
        "Sai ở 'đồng loạt giữa các lớp' (mỗi lớp có đặc điểm riêng) và 'tính độc lập' (phải bám sát kế hoạch trường và phối hợp nhiều lực lượng).",
        "Sai: kế hoạch có cả tầm nhìn cả năm học và phải thảo luận công khai dân chủ trong lớp chứ không bảo mật nội bộ."
      ],
      "Thuộc lòng bộ 3 yêu cầu bắt buộc của bản <strong>Kế hoạch giáo dục lớp chủ nhiệm</strong>: <strong>(1) Tính toàn diện</strong> • <strong>(2) Tính cụ thể (khả thi)</strong> • <strong>(3) Tính trọng tâm</strong>.",
      "3 yêu cầu Kế hoạch GD lớp CN: TOÀN DIỆN – CỤ THỂ – TRỌNG TÂM.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-069", 4, "4.2", "hard", 2,
      "Khi rà soát bản kế hoạch chủ nhiệm tháng 10 của lớp 11A3, Tổ trưởng chuyên môn nhận xét: <em>“Bản kế hoạch đã bao quát đầy đủ các mặt đạo đức, học tập, thể chất, thẩm mĩ, hướng nghiệp; đồng thời phân rõ mốc tuần, người phụ trách và sản phẩm đầu ra cho từng hoạt động. Tuy nhiên, tất cả 12 đầu việc đều được đặt ngang hàng nhau, chưa làm rõ đâu là mũi nhọn ưu tiên cần giải quyết dứt điểm cho tình trạng đi học muộn và mất tập trung hiện nay của lớp”</em>. Bản kế hoạch trên đã bảo đảm và còn thiếu những yêu cầu nào?",
      [
        "Đã bảo đảm Tính toàn diện và Tính cụ thể; còn thiếu Tính trọng tâm.",
        "Đã bảo đảm Tính toàn diện và Tính trọng tâm; còn thiếu Tính cụ thể.",
        "Đã bảo đảm Tính cụ thể và Tính trọng tâm; còn thiếu Tính toàn diện.",
        "Đã bảo đảm đủ cả ba yêu cầu nhưng thiếu khâu phê duyệt của Ban đại diện cha mẹ học sinh."
      ],
      0,
      [
        "Chính xác: Đủ 5 mặt giáo dục → đạt Tính toàn diện; rõ mốc tuần, người phụ trách, sản phẩm đầu ra → đạt Tính cụ thể; dàn đều 12 việc ngang hàng không chỉ rõ mũi nhọn ưu tiên theo thực trạng lớp → thiếu Tính trọng tâm!",
        "Sai: Bản kế hoạch đã rất cụ thể về thời gian, nhân sự, sản phẩm nhưng lại dàn trải thiếu mũi nhọn ưu tiên (thiếu Tính trọng tâm).",
        "Sai: Đã bao quát đủ cả đạo đức, học tập, thể chất, thẩm mĩ, hướng nghiệp nên đã đạt Tính toàn diện.",
        "Sai: Bản kế hoạch thiếu Tính trọng tâm và người phê duyệt kế hoạch lớp chủ nhiệm là Hiệu trưởng chứ không phải Ban đại diện CMHS."
      ],
      "Nhận diện sắc nét 3 yêu cầu kế hoạch chủ nhiệm qua tình huống thực tế: <strong>Tính toàn diện</strong> (đủ mọi mặt nội dung &amp; mọi đối tượng HS) • <strong>Tính cụ thể</strong> (rõ việc, rõ giờ, rõ người, rõ biện pháp, rõ kết quả) • <strong>Tính trọng tâm</strong> (có mũi nhọn ưu tiên sát thời điểm và đặc thù yếu/mạnh của lớp, không dàn trải ngang bằng).",
      "Đủ các mặt = Toàn diện • Rõ tuần, rõ người, rõ sản phẩm = Cụ thể • Có mũi nhọn ưu tiên, không dàn trải = Trọng tâm.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-070", 4, "4.2", "hard", 1,
      "Trong quy trình 06 bước xây dựng kế hoạch giáo dục của giáo viên chủ nhiệm lớp, trình tự sắp xếp nào sau đây là <strong>HOÀN TOÀN CHÍNH XÁC</strong>?",
      [
        "Phân tích đặc điểm tình hình lớp → Xác định mục tiêu cần đạt → Xây dựng nội dung HĐGD cụ thể → Xác định biện pháp và điều kiện thực hiện → Phân công lực lượng và tiến độ thời gian → Định hướng kiểm tra, đánh giá và điều chỉnh kế hoạch.",
        "Phân tích đặc điểm tình hình lớp → Xác định mục tiêu cần đạt → Xác định biện pháp và điều kiện thực hiện → Xây dựng nội dung HĐGD cụ thể → Phân công lực lượng và tiến độ thời gian → Định hướng kiểm tra, đánh giá và điều chỉnh kế hoạch.",
        "Phân tích đặc điểm tình hình lớp → Xác định mục tiêu cần đạt → Xây dựng nội dung HĐGD cụ thể → Phân công lực lượng và tiến độ thời gian → Xác định biện pháp và điều kiện thực hiện → Định hướng kiểm tra, đánh giá và điều chỉnh kế hoạch.",
        "Xác định mục tiêu chung của lớp → Phân tích đặc điểm tình hình lớp → Xây dựng nội dung HĐGD cụ thể → Xác định biện pháp và điều kiện thực hiện → Phân công lực lượng và tiến độ thời gian → Định hướng kiểm tra, đánh giá và điều chỉnh kế hoạch."
      ],
      0,
      [
        "Chính xác: Khớp trọn vẹn chuỗi 6 bước P – M – N – B – P – Đ: (1) Phân tích đặc điểm tình hình → (2) Xác định mục tiêu → (3) Xây dựng nội dung HĐGD cụ thể → (4) Xác định biện pháp & điều kiện → (5) Phân công lực lượng & tiến độ → (6) Định hướng kiểm tra, đánh giá & điều chỉnh.",
        "Bẫy siêu tinh vi (đảo Bước 3 và Bước 4)! Phải xác định làm NỘI DUNG gì (B3) trước rồi mới chọn BIỆN PHÁP và điều kiện để thực hiện nội dung đó (B4).",
        "Bẫy siêu tinh vi (đảo Bước 4 và Bước 5)! Phải xác định BIỆN PHÁP & điều kiện thực hiện (B4) rồi mới PHÂN CÔNG lực lượng và lịch tiến độ triển khai cụ thể (B5).",
        "Sai ngay Bước 1: luôn phải Phân tích, đánh giá đặc điểm tình hình lớp trước khi đặt Mục tiêu."
      ],
      "Chú ý có tới 3 phương án đều bắt đầu đúng bằng <em>Phân tích đặc điểm tình hình lớp</em>! Để không sập bẫy đảo bước ở giữa, hãy thuộc lòng thần chú <strong>P – M – N – B – P – Đ</strong>: <strong>(1) Phân tích → (2) Mục tiêu → (3) Nội dung → (4) Biện pháp &amp; điều kiện → (5) Phân công &amp; tiến độ → (6) Định hướng kiểm tra, đánh giá &amp; điều chỉnh</strong>.",
      "Thần chú 6 bước P–M–N–B–P–Đ: Nội dung (B3) luôn đi trước Biện pháp (B4) và Biện pháp (B4) đi trước Phân công (B5)!",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-071", 4, "4.2", "hard", 2,
      "Cho sơ đồ quy trình 6 bước xây dựng kế hoạch giáo dục lớp chủ nhiệm bị khuyết hai vị trí <strong>[ X ]</strong> và <strong>[ Y ]</strong>:<br/>Bước 1: Phân tích, đánh giá tình hình, đặc điểm lớp học → Bước 2: Xác định mục tiêu, chỉ tiêu cần đạt → <strong>[ X ]</strong> → Bước 4: Xác định các biện pháp và điều kiện thực hiện → <strong>[ Y ]</strong> → Bước 6: Định hướng kiểm tra, đánh giá và điều chỉnh.<br/>Cặp bước tương ứng với <strong>[ X ]</strong> và <strong>[ Y ]</strong> là:",
      [
        "[ X ]: Xây dựng nội dung các hoạt động giáo dục cụ thể — [ Y ]: Phân công lực lượng thực hiện và lập tiến độ thời gian.",
        "[ X ]: Phân công lực lượng thực hiện và lập tiến độ thời gian — [ Y ]: Xây dựng nội dung các hoạt động giáo dục cụ thể.",
        "[ X ]: Thảo luận phê duyệt kế hoạch với Ban đại diện CMHS — [ Y ]: Tổng hợp đánh giá xếp loại rèn luyện cuối kì.",
        "[ X ]: Tìm hiểu hoàn cảnh gia đình học sinh cá biệt — [ Y ]: Kí duyệt kế hoạch năm học với Tổ trưởng chuyên môn."
      ],
      0,
      [
        "Chính xác: Theo đúng mạch P – M – N – B – P – Đ, vị trí Bước 3 [X] là Xây dựng nội dung các hoạt động giáo dục cụ thể; vị trí Bước 5 [Y] là Phân công lực lượng thực hiện và lập tiến độ thời gian.",
        "Sai vì tráo ngược Bước 3 (Nội dung) và Bước 5 (Phân công & tiến độ).",
        "Sai: Không phải tên các bước chuẩn của quy trình 6 bước lập kế hoạch chủ nhiệm.",
        "Sai: Tìm hiểu học sinh là tiền đề dẫn vào Bước 1, và người phê duyệt kế hoạch chủ nhiệm là Hiệu trưởng chứ không phải Tổ trưởng chuyên môn."
      ],
      "Lôgíc nhân quả chặt chẽ của 6 bước lập kế hoạch chủ nhiệm (<strong>P – M – N – B – P – Đ</strong>): sau khi xác định <em>Mục tiêu</em> (B2) phải cụ thể hóa thành <strong>Nội dung HĐGD</strong> (B3), chọn <em>Biện pháp &amp; điều kiện</em> (B4), rồi mới <strong>Phân công lực lượng &amp; tiến độ thời gian</strong> (B5) trước khi <em>Định hướng kiểm tra, điều chỉnh</em> (B6).",
      "Vị trí B3 = Nội dung HĐGD cụ thể • Vị trí B5 = Phân công lực lượng & tiến độ thời gian.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-072", 4, "4.3", "hard", 1,
      "Xét <strong>04 đặc trưng bản chất của tập thể học sinh</strong> và dấu mốc của <strong>03 giai đoạn phát triển tập thể</strong>, cặp khẳng định nào sau đây là <strong>CHÍNH XÁC</strong>?",
      [
        "'Có tiêu chí chung' không phải là một trong 4 đặc trưng của tập thể học sinh; đặc trưng cơ bản nhất của tập thể ở giai đoạn phát triển vững mạnh (GĐ 3) là dư luận tập thể lành mạnh được hình thành và củng cố vững chắc.",
        "'Có cơ quan tự quản bầu chọn dân chủ' không phải là một trong 4 đặc trưng của tập thể học sinh; đặc trưng cơ bản nhất của giai đoạn phát triển vững mạnh là giáo viên chủ nhiệm trực tiếp nêu yêu cầu kỉ luật hằng ngày.",
        "4 đặc trưng của tập thể gồm mục đích chung, hoạt động chung, tiêu chí chung và cán bộ tự quản; ở giai đoạn 3 lớp bắt đầu phân hóa mạnh thành ba nhóm tích cực, trung gian và cá biệt.",
        "4 đặc trưng của tập thể gồm mục đích chung, hoạt động chung, quan hệ phức hợp và cơ quan tự quản; ở giai đoạn 2 dư luận tập thể lành mạnh đã hoàn toàn chi phối tự giác mọi thành viên."
      ],
      0,
      [
        "Chính xác: 4 đặc trưng chuẩn gồm (1) Mục đích chung thống nhất, (2) Hoạt động chung đa dạng, (3) Hệ thống quan hệ phức hợp có trách nhiệm, (4) Cơ quan tự quản do HS bầu chọn dân chủ ('Có tiêu chí chung' là bẫy kinh điển!); và GĐ 3 vững mạnh gắn liền với 'Dư luận tập thể lành mạnh được hình thành và củng cố vững chắc'.",
        "Sai cả hai vế: cơ quan tự quản là đặc trưng số 4 bắt buộc, và GVCN trực tiếp nêu yêu cầu hằng ngày là đặc trưng của Giai đoạn 1 (mới hình thành).",
        "Sai cả hai vế: nhầm 'tiêu chí chung' vào 4 đặc trưng và nhầm hiện tượng phân hóa 3 nhóm (của Giai đoạn 2) sang Giai đoạn 3.",
        "Bẫy ở vế thứ hai! 4 đặc trưng viết đúng hoàn toàn nhưng dư luận tập thể lành mạnh chi phối tự giác mọi thành viên là đặc trưng của GIAI ĐOẠN 3 (không phải Giai đoạn 2!)."
      ],
      "Ghi nhớ đồng thời hai trọng tâm của mục <strong>Xây dựng tập thể học sinh</strong>:<br/>• <strong>4 đặc trưng:</strong> Mục đích chung – Hoạt động chung – Hệ thống quan hệ phức hợp – Cơ quan tự quản dân chủ (loại <em>“Có tiêu chí chung”</em>).<br/>• <strong>3 giai đoạn:</strong> GĐ1 rời rạc (GV trực tiếp) → GĐ2 phân hóa 3 nhóm tích cực/trung gian/cá biệt (dựa vào cốt cán) → GĐ3 vững mạnh (<strong>dư luận tập thể lành mạnh</strong> được hình thành &amp; củng cố vững chắc).",
      "4 đặc trưng KHÔNG có 'tiêu chí chung' • GĐ2 = phân hóa 3 nhóm • GĐ3 (vững mạnh) = DƯ LUẬN TẬP THỂ LÀNH MẠNH.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-073", 4, "4.3", "hard", 2,
      "Lớp 7C sau hai tháng đầu năm học bắt đầu xuất hiện sự phân hóa rõ rệt: khoảng 10 học sinh hăng hái hưởng ứng mọi yêu cầu của cô chủ nhiệm và sẵn sàng nhắc nhở bạn; khoảng 25 em ở mức trung gian còn thụ động chờ nhắc; và 5 em cá biệt hay vi phạm nề nếp, thậm chí lôi kéo nhau nói chuyện riêng. Lớp 7C đang ở giai đoạn phát triển nào và chiến lược tác động cốt lõi của GVCN lúc này là gì?",
      [
        "Giai đoạn 2 (phân hóa 3 nhóm) — GVCN tác động song song qua đội ngũ cốt cán để lôi cuốn nhóm trung gian và cảm hóa nhóm cá biệt.",
        "Giai đoạn 1 (mới hình thành, rời rạc) — GVCN chưa sử dụng đội ngũ cán bộ lớp mà một mình trực tiếp áp đặt toàn bộ yêu cầu hành chính đối với từng cá nhân trong lớp.",
        "Giai đoạn 3 (phát triển vững mạnh) — GVCN lùi hẳn về phía sau để dư luận tập thể tự phát điều chỉnh 5 học sinh cá biệt mà không cần can thiệp định hướng.",
        "Giai đoạn 2 (phân hóa 3 nhóm) — GVCN tổ chức tách riêng 5 học sinh cá biệt sang một tổ độc lập ở cuối lớp để ngăn ngừa ảnh hưởng tới 10 học sinh cốt cán."
      ],
      0,
      [
        "Chính xác: Xuất hiện 3 nhóm (tích cực/hạt nhân cốt cán – trung gian/thụ động – cá biệt) là dấu hiệu chuẩn mực của Giai đoạn 2; chiến lược đúng của GVCN là bồi dưỡng quyền uy đội ngũ cốt cán để mở rộng ảnh hưởng lôi cuốn nhóm trung gian và cảm hóa nhóm cá biệt.",
        "Sai giai đoạn: lớp đã hình thành hạt nhân tích cực (10 HS) nên đã vượt qua Giai đoạn 1 rời rạc.",
        "Sai giai đoạn: lớp vẫn còn đa số ở mức trung gian thụ động và nhóm cá biệt chống đối nên chưa đạt Giai đoạn 3 vững mạnh.",
        "Bẫy rất hay ở vế giải pháp! Xác định đúng GĐ2 nhưng việc gom riêng 5 HS cá biệt thành một tổ cuối lớp sẽ làm củng cố nhóm tự phát tiêu cực, trái nguyên tắc giáo dục trong tập thể."
      ],
      "Ở <strong>Giai đoạn 2</strong> (lớp phân hóa 3 nhóm: <em>tích cực – trung gian – cá biệt</em>), sai lầm phổ biến nhất là cô lập nhóm cá biệt vào một góc hoặc làm thay cán bộ lớp. Chiến lược sư phạm chuẩn là <strong>dựa vào lực lượng cốt cán tích cực</strong> để chuyển hóa nhóm trung gian về phía tập thể và cảm hóa nhóm cá biệt.",
      "Phân hóa 3 nhóm (tích cực – trung gian – cá biệt) = GĐ 2 → GVCN dựa vào đội ngũ cốt cán để lôi cuốn nhóm trung gian & cảm hóa nhóm cá biệt.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-074", 4, "4.3", "hard", 1,
      "Trong biện pháp <strong>“Xây dựng hệ thống mục tiêu phấn đấu (hệ thống viễn cảnh)”</strong> của tập thể học sinh, để các yêu cầu đề ra không bị học sinh thực hiện một cách <strong>“chiếu lệ”</strong>, yêu cầu sư phạm nào sau đây <strong>KHÔNG</strong> nằm trong bộ 04 điều kiện bảo đảm?",
      [
        "Thay đổi liên tục nội quy và mục tiêu phấn đấu hằng tuần để tạo sự mới mẻ cho học sinh.",
        "Yêu cầu đề ra phải rõ ràng, cụ thể và phù hợp khả năng thực hiện của tập thể học sinh.",
        "Phải có lí do thuyết phục giúp học sinh hiểu rõ ý nghĩa và tự giác đồng thuận với yêu cầu.",
        "Phải tổ chức kiểm tra, đánh giá công tâm đến nơi đến chốn kèm khen chê kịp thời, thỏa đáng."
      ],
      0,
      [
        "Chính xác (đây là phương án KHÔNG đúng cần chọn): Nội quy và mục tiêu viễn cảnh cần tính ổn định, kế thừa rõ ràng theo chặng (gần – trung – xa); việc thay đổi liên tục hằng tuần gây rối loạn nền nếp và khiến học sinh làm đối phó, chiếu lệ!",
        "Là điều kiện 1 trong 4 điều kiện chống 'chiếu lệ': yêu cầu phải rõ ràng, cụ thể, khả thi.",
        "Là điều kiện 2 trong 4 điều kiện chống 'chiếu lệ': phải có lí do thuyết phục để HS hiểu và tự nguyện thực hiện.",
        "Là điều kiện 3 và 4 trong 4 điều kiện chống 'chiếu lệ': kiểm tra đánh giá đến nơi đến chốn và khen chê công tâm, kịp thời."
      ],
      "Khi vận dụng <strong>hệ thống viễn cảnh</strong> (gần – trung bình – xa) của A.X. Macarencô, để tránh tình trạng học sinh thực hiện <strong>“chiếu lệ”</strong>, GVCN phải bảo đảm 04 điều kiện: (1) rõ ràng, khả thi; (2) có lí do thuyết phục; (3) kiểm tra đánh giá đến nơi đến chốn; (4) khen chê kịp thời, công tâm — đồng thời duy trì <strong>nền nếp, nội quy ổn định</strong>.",
      "Chống làm 'chiếu lệ': Rõ ràng khả thi + Lí do thuyết phục + Kiểm tra đến nơi đến chốn + Khen chê kịp thời (KHÔNG đổi nội quy liên tục!).",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-075", 4, "4.4", "hard", 1,
      "Xét hệ thống <strong>07 nội dung công tác chủ nhiệm lớp</strong> ở trường phổ thông, thứ tự tiến trình logic từ khâu đầu tiên đến khâu cuối cùng trong cặp các nội dung trọng yếu nào dưới đây là <strong>ĐÚNG</strong>?",
      [
        "Tìm hiểu HS → Lập kế hoạch GD → Xây dựng tập thể HS → Tổ chức học tập/HĐGD → Xây dựng môi trường GD → Phối hợp lực lượng trong & ngoài trường → Đánh giá KQ rèn luyện.",
        "Xây dựng kế hoạch giáo dục → Tìm hiểu học sinh → Xây dựng tập thể HS → Phối hợp các lực lượng GD → Tổ chức hoạt động học tập → Xây dựng môi trường GD an toàn → Đánh giá kết quả rèn luyện của học sinh.",
        "Tìm hiểu học sinh → Xây dựng tập thể HS → Xây dựng kế hoạch giáo dục → Xây dựng môi trường GD an toàn → Đánh giá kết quả rèn luyện → Tổ chức hoạt động học tập → Phối hợp các lực lượng GD.",
        "Tìm hiểu học sinh → Xây dựng kế hoạch giáo dục → Tổ chức hoạt động học tập → Đánh giá kết quả rèn luyện → Xây dựng tập thể HS → Xây dựng môi trường GD an toàn → Phối hợp các lực lượng GD."
      ],
      0,
      [
        "Chính xác: Khớp trọn vẹn đủ tên và đúng thứ tự 7 nội dung công tác chủ nhiệm (4.2.1 → 4.2.7): (1) Tìm hiểu HS → (2) Xây dựng KH giáo dục → (3) Xây dựng tập thể HS → (4) Tổ chức hoạt động học tập/HĐGD toàn diện → (5) Xây dựng môi trường GD lành mạnh, dân chủ, an toàn → (6) Phối hợp lực lượng GD trong & ngoài nhà trường → (7) Đánh giá KQ rèn luyện HS.",
        "Sai vị trí mở đầu: luôn phải Tìm hiểu học sinh trước khi Xây dựng kế hoạch giáo dục.",
        "Sai vị trí của Xây dựng kế hoạch (ND2), Xây dựng tập thể (ND3) và đẩy Đánh giá (ND7) lên giữa.",
        "Sai: Đánh giá kết quả rèn luyện là nội dung số 7 ở cuối chuỗi, không thể đứng giữa nội dung học tập và xây dựng tập thể."
      ],
      "Thuộc trọn sơ đồ <strong>7 nội dung công tác chủ nhiệm</strong>: <em>(1) Tìm hiểu HS → (2) Xây dựng kế hoạch GD → (3) Xây dựng tập thể HS → (4) Tổ chức hoạt động học tập &amp; HĐGD toàn diện → (5) Xây dựng môi trường GD an toàn, lành mạnh, dân chủ → (6) Phối hợp các lực lượng GD trong &amp; ngoài nhà trường → (7) Đánh giá kết quả giáo dục/rèn luyện HS</em>.",
      "7 nội dung GVCN: 1.Tìm hiểu → 2.Kế hoạch → 3.Tập thể → 4.Học tập/HĐGD → 5.Môi trường → 6.Phối hợp trong & ngoài trường → 7.Đánh giá.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-076", 4, "4.4", "hard", 2,
      "Trong 05 biện pháp nâng cao chất lượng học tập của lớp chủ nhiệm, biện pháp nào dưới đây là <strong>KHÔNG PHÙ HỢP</strong> về mặt lí luận và thực tiễn sư phạm?",
      [
        "Thường xuyên thay đổi, đổi mới toàn bộ hệ thống nội quy học tập của lớp theo từng tháng để liên tục thử thách khả năng thích ứng của học sinh.",
        "Giáo dục động cơ, thái độ học tập đúng đắn kết hợp hướng dẫn học sinh phương pháp tự học, ghi chép và quản lí thời gian khoa học.",
        "Tổ chức phong trào đôi bạn cùng tiến, nhóm học tập hợp tác tự quản và xây dựng góc học tập chia sẻ học liệu của lớp.",
        "Phối hợp thường xuyên với đội ngũ giáo viên bộ môn để kịp thời có kế hoạch phụ đạo học sinh hổng kiến thức và bồi dưỡng học sinh năng khiếu."
      ],
      0,
      [
        "Chính xác (đây là biện pháp KHÔNG PHÙ HỢP cần chọn): Một trong 5 biện pháp chuẩn là xây dựng và duy trì nền nếp, nội quy học tập ỔN ĐỊNH, nghiêm túc — việc 'đổi mới nội quy học tập liên tục' là bẫy phủ định làm xáo trộn thói quen của lớp!",
        "Là 2 trong 5 biện pháp cốt lõi (giáo dục động cơ đúng đắn & rèn phương pháp tự học).",
        "Là biện pháp số 5 trong 5 biện pháp tổ chức hoạt động học tập lớp chủ nhiệm.",
        "Là biện pháp số 4 trong 5 biện pháp tổ chức hoạt động học tập lớp chủ nhiệm."
      ],
      "Năm biện pháp nâng cao chất lượng học tập của lớp chủ nhiệm gồm: (1) Giáo dục động cơ, thái độ học tập; (2) Duy trì <strong>nền nếp, nội quy học tập ổn định</strong> (tuyệt đối không đổi mới nội quy liên tục!); (3) Rèn phương pháp tự học; (4) Phối hợp GVBM phụ đạo – bồi dưỡng; (5) Đôi bạn cùng tiến, nhóm học tập hợp tác.",
      "Bẫy cực dễ nhầm nếu đọc nhanh: Nội quy lớp học phải ỔN ĐỊNH, NHẤT QUÁN — thấy 'đổi mới nội quy liên tục' là phương án SAI!",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-077", 4, "4.4", "medium", 2,
      "Khi triển khai nội dung xây dựng <strong>môi trường giáo dục lớp học an toàn, lành mạnh, thân thiện và dân chủ</strong>, hai thành tố cơ bản bắt buộc phải được kiến tạo đồng bộ là:",
      [
        "Môi trường vật chất an toàn và môi trường tâm lí – xã hội an toàn.",
        "Môi trường tự nhiên sinh thái và môi trường kinh tế – gia đình.",
        "Môi trường học thuật cạnh tranh và môi trường hành chính kỉ luật.",
        "Môi trường truyền thông trực tuyến và môi trường lao động hướng nghiệp."
      ],
      0,
      [
        "Chính xác: Lớp học an toàn, lành mạnh, thân thiện được cấu thành từ 2 thành tố không thể tách rời: (1) Môi trường vật chất (phòng học thoáng sáng, bàn ghế đúng tầm vóc, thiết bị điện/vệ sinh an toàn, góc xanh) và (2) Môi trường tâm lí – xã hội (tôn trọng, dân chủ, sẻ chia, không bạo lực học đường hay bắt nạt qua mạng).",
        "Sai: Không phải cặp phân định hai thành tố cấu thành môi trường lớp học trong công tác chủ nhiệm.",
        "Sai: Cạnh tranh khốc liệt và kỉ luật hành chính cứng nhắc không tạo ra môi trường thân thiện, dân chủ.",
        "Sai: Không gian mạng chỉ là một khía cạnh phòng ngừa cyberbullying nằm trong môi trường tâm lí – xã hội."
      ],
      "Môi trường giáo dục lớp học an toàn, lành mạnh, thân thiện gồm đồng bộ <strong>02 thành tố</strong>: <strong>Môi trường vật chất an toàn</strong> và <strong>Môi trường tâm lí – xã hội an toàn</strong> (tôn trọng sự khác biệt, phòng ngừa bạo lực học đường trực tiếp và trực tuyến).",
      "2 thành tố Môi trường lớp học an toàn = Môi trường VẬT CHẤT + Môi trường TÂM LÍ – XÃ HỘI.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-078", 4, "4.4", "hard", 1,
      "Trong nội dung <strong>Phối hợp các lực lượng giáo dục trong và ngoài nhà trường</strong>, nguyên tắc ứng xử nào sau đây thể hiện đúng nhất vai trò của giáo viên chủ nhiệm khi phối hợp với <strong>giáo viên bộ môn</strong>, <strong>tổ chức Đoàn/Đội</strong> và <strong>Ban đại diện cha mẹ học sinh</strong>?",
      [
        "Với GVBM giữ tập thể sư phạm thống nhất; với Đoàn/Đội tôn trọng tính độc lập tự quản; với Ban đại diện CMHS phối hợp kế hoạch nhưng không giữ quỹ hội.",
        "Với GV bộ môn chỉ trao đổi khi có học sinh vi phạm kỉ luật nặng; với Đoàn/Đội trực tiếp điều hành thay mọi hoạt động phong trào; với Ban đại diện CMHS trực tiếp quản lí và quyết định chi tiêu kinh phí lớp.",
        "Với GV bộ môn công khai phê bình trước học sinh nếu đồng nghiệp dạy khó hiểu; với Đoàn/Đội để tổ chức tự hoạt động tách biệt hoàn toàn; với Ban đại diện CMHS ủy quyền chấm điểm rèn luyện học sinh.",
        "Coi giáo viên bộ môn và Ban đại diện CMHS là lực lượng bên ngoài nhà trường cần giám sát, còn tổ chức Đoàn/Đội là bộ phận hành chính trực thuộc quyền điều hành của giáo viên chủ nhiệm."
      ],
      0,
      [
        "Chính xác: Khớp đồng thời 3 nguyên tắc vàng phối hợp lực lượng: (1) Trong trường — GVBM: tập thể sư phạm thống nhất, không hạ uy tín nhau trước HS; (2) Trong trường — Đoàn/Đội: phối hợp nâng đỡ nhưng tôn trọng tính độc lập, tự quản; (3) Ngoài trường — Ban đại diện CMHS: phối hợp kế hoạch GD, GVCN không tự ý thu giữ quỹ hội CMHS.",
        "Sai cả 3 vế: phải phối hợp thường xuyên với GVBM, không làm thay Đoàn/Đội và không tự quản lí chi tiêu quỹ CMHS.",
        "Sai cả 3 vế: phê bình đồng nghiệp trước HS phá vỡ tập thể sư phạm thống nhất; không tách biệt Đoàn/Đội; CMHS chỉ tham gia phản hồi chứ không thay GVCN chấm điểm rèn luyện.",
        "Sai phân loại: GV bộ môn là lực lượng TRONG nhà trường; Đoàn/Đội là tổ chức chính trị – xã hội của HS có tính độc lập tự quản, không phải bộ phận hành chính dưới quyền GVCN."
      ],
      "Ghi nhớ 3 nguyên tắc phối hợp lực lượng của GVCN:<br/>• <strong>Trong trường (BGH, GVBM, Đoàn/Đội, Tư vấn tâm lí, Y tế...):</strong> giữ vững <em>tập thể sư phạm thống nhất</em> với GVBM và <em>tôn trọng tính độc lập tự quản</em> của Đoàn/Đội.<br/>• <strong>Ngoài trường (Gia đình, Ban đại diện CMHS, Chính quyền, Đoàn thể địa phương):</strong> đồng hành kế hoạch giáo dục, <em>GVCN không tự ý thu giữ quỹ hội CMHS</em>.",
      "GVBM = Tập thể sư phạm thống nhất • Đoàn/Đội = Tôn trọng tính độc lập tự quản • CMHS = Phối hợp GD, GVCN không giữ quỹ hội!",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-079", 4, "4.4", "hard", 2,
      "Đối chiếu trách nhiệm đánh giá học sinh của giáo viên chủ nhiệm tại <strong>Điều 16 Thông tư 27/2020/TT-BGDĐT (Tiểu học)</strong> và <strong>Điều 20 Thông tư 22/2021/TT-BGDĐT (THCS, THPT)</strong>, cặp nhiệm vụ đặc thù nào dưới đây được gán <strong>ĐÚNG</strong> cho từng cấp học?",
      [
        "Tiểu học: thông báo riêng kết quả đánh giá từng học sinh cho cha mẹ — THCS/THPT: xác nhận sửa điểm/mức đánh giá của GVBM và xếp rèn luyện 4 mức.",
        "Tiểu học: xác nhận việc sửa chữa điểm số của giáo viên bộ môn và xếp loại hạnh kiểm 4 mức — THCS/THPT: chỉ đánh giá bằng nhận xét miệng, không ghi nhận xét vào học bạ cuối năm.",
        "Tiểu học: công khai bảng xếp hạng điểm số tất cả học sinh trong cuộc họp phụ huynh chung để tạo động lực thi đua — THCS/THPT: đánh giá kết quả rèn luyện theo 3 mức (Hoàn thành tốt, Hoàn thành, Chưa hoàn thành).",
        "Tiểu học: bàn giao học bạ điện tử nhưng không phải theo dõi học sinh rèn luyện lại trong hè — THCS/THPT: một mình giáo viên chủ nhiệm tự quyết định mức rèn luyện không cần ý kiến giáo viên bộ môn."
      ],
      0,
      [
        "Chính xác: Điều 16 TT 27/2020 quy định rõ nhiệm vụ nhân văn của GVCN Tiểu học là 'thông báo riêng cho cha mẹ học sinh kết quả đánh giá của mỗi học sinh'; Điều 20 TT 22/2021 quy định GVCN THCS/THPT kiểm tra, xác nhận việc sửa chữa điểm/mức đánh giá của GVBM trong sổ theo dõi & học bạ và tổ chức đánh giá kết quả rèn luyện 4 mức Tốt – Khá – Đạt – Chưa đạt.",
        "Sai ở cả hai cấp: đảo ngược quy định xác nhận sửa điểm của TT 22/2021 sang Tiểu học và nói sai việc ghi nhận xét vào học bạ THCS/THPT.",
        "Sai ở cả hai cấp: TT 27/2020 nghiêm cấm bêu tên công khai điểm kém trước đám đông phụ huynh; 3 mức Hoàn thành tốt/Hoàn thành/Chưa hoàn thành thuộc Tiểu học.",
        "Sai cả 2 vế: Tiểu học vẫn lập danh sách HS chưa hoàn thành để rèn luyện trong hè; THCS/THPT phải tham khảo ý kiến GVBM, HS tự đánh giá, tập thể lớp và cha mẹ HS."
      ],
      "Ghi nhớ điểm phân biệt sắc nét giữa hai Điều luật đánh giá của GVCN: <strong>Điều 16 TT 27/2020 (Tiểu học)</strong> nhấn mạnh <em>thông báo riêng cho cha mẹ học sinh</em> kết quả của từng em; <strong>Điều 20 TT 22/2021 (THCS, THPT)</strong> giao GVCN <em>xác nhận việc sửa điểm/mức đánh giá của GVBM</em> và xếp loại kết quả rèn luyện theo 4 mức <strong>Tốt – Khá – Đạt – Chưa đạt</strong>.",
      "Điều 16 TT 27 (TH) = Thông báo RIÊNG cho cha mẹ từng HS • Điều 20 TT 22 (THCS/THPT) = Xác nhận sửa điểm GVBM + Xếp loại rèn luyện 4 mức.",
      "Phòng thi thử • Chương 4"
    ],
    [
      "tk-080", 4, "3.5", "hard", 2,
      "Khi trả bài kiểm tra giữa kì lớp 10, em K nhận điểm 3 liền đỏ mặt vò nát tờ giấy nhét vào hộc bàn trước sự sững sờ của cả lớp. Vận dụng quy trình xử lí tình huống sư phạm 05 bước gắn với cặp thao tác <strong>“xử lí nóng – xử lí nguội”</strong>, phương án tối ưu nào dưới đây bảo đảm đầy đủ nhất các nguyên tắc giáo dục?",
      [
        "Bình tĩnh không đôi co trước tập thể để giữ thể diện cho em và nhịp tiết học (xử lí nóng); cuối giờ gặp riêng tìm nguyên nhân và hướng dẫn sửa sai, gỡ điểm (xử lí nguội).",
        "Yêu cầu K lập tức mang tờ bài kiểm tra bị vò lên bảng trình bày lí do trước lớp nhằm tạo sức răn đe của dư luận tập thể (xử lí nóng); sau đó gửi thông báo mời phụ huynh ngay trong ngày (xử lí nguội).",
        "Tạm bỏ qua hoàn toàn hành vi vò bài và không nhắc lại cả trong lẫn sau giờ học để tôn trọng tuyệt đối cảm xúc tự ái nhất thời của học sinh, tránh tạo thêm áp lực tâm lí cho em.",
        "Cho cả lớp tạm dừng chữa bài trong 15 phút để tổ chức thảo luận phân tích đúng – sai về hành vi thiếu tôn trọng giáo viên của em K ngay tại chỗ nhằm biến sự cố thành bài học đạo đức chung."
      ],
      0,
      [
        "Chính xác: Đây là mẫu mực kết hợp 'xử lí nóng' (hạ nhiệt, không làm HS mất thể diện trước lớp, bảo vệ quyền học của tập thể) với 'xử lí nguội' (gặp riêng sau giờ học tìm hiểu nguyên nhân theo NT5 và yêu cầu sửa sai hợp lí theo NT4).",
        "Sai: Bắt đứng lên bảng giải trình lúc HS đang sốc và trọng sĩ diện sẽ đẩy em vào trạng thái chống đối cực đoan, vi phạm nguyên tắc tôn trọng nhân cách.",
        "Bẫy rất khéo! Bỏ qua hoàn toàn không nhắc lại sau giờ học là buông lỏng, dễ dãi — vi phạm vế 'yêu cầu hợp lí' (để HS tưởng vò bài là chuyện bình thường).",
        "Sai: Dùng 15 phút giờ học chung để mổ xẻ lỗi của một cá nhân trước đám đông vừa xâm phạm sĩ diện HS, vừa làm mất thời gian học tập của cả lớp."
      ],
      "Quy tắc vàng khi xử lí tình huống nóng trên lớp: (1) Làm chủ cảm xúc, không đôi co; (2) Bảo vệ an toàn và nhịp học của tập thể; (3) <strong>Không làm HS mất thể diện trước đám đông</strong>; (4) Gặp riêng sau giờ (<strong>xử lí nguội</strong>) để tìm hiểu nguyên nhân và <strong>mở lối thoát danh dự</strong> cho HS tự nhận lỗi, khắc phục.",
      "Tình huống nóng trên lớp: Hạ nhiệt + Bảo toàn sĩ diện & tiết học (Xử lí nóng) → Gặp riêng tìm nguyên nhân & hướng khắc phục (Xử lí nguội).",
      "Phòng thi thử • Chương 4"
    ],

    // =========================================================================
    // CHƯƠNG 5: HOẠT ĐỘNG TRẢI NGHIỆM, HƯỚNG NGHIỆP (20 CÂU: tk-081 .. tk-100)
    // =========================================================================
    [
      "tk-081", 5, "5.1", "hard", 1,
      "Chọn chuỗi từ khóa đúng nguyên văn điền vào chỗ trống trong định nghĩa sau:<br/><em>“Trải nghiệm (experience) là <strong>(....................)</strong> về một sự vật hay sự kiện nào đó.”</em>",
      [
        "trải qua, làm qua, cảm nhận, tích lũy, chiêm nghiệm",
        "quan sát, phân tích, thực hành, tổng hợp, đánh giá",
        "tiếp xúc, ghi nhớ, tái hiện, vận dụng, kiểm chứng",
        "tham gia, tương tác, thảo luận, hợp tác, báo cáo"
      ],
      0,
      [
        "Chính xác: Nguyên văn định nghĩa khái niệm Trải nghiệm là 'trải qua, làm qua, cảm nhận, tích lũy, chiêm nghiệm... về một sự vật hay sự kiện nào đó'.",
        "Bẫy rất dễ phân vân! 'Quan sát, phân tích, thực hành, tổng hợp, đánh giá' là các thao tác tư duy – học tập nói chung, thiếu yếu tố xúc cảm và chiêm nghiệm nội tâm của khái niệm trải nghiệm.",
        "Đây là chuỗi bước của quá trình ghi nhớ – lĩnh hội tri thức thông thường, không phải chuỗi từ nguyên văn định nghĩa Trải nghiệm.",
        "Đây là chuỗi hành vi trong phương pháp thảo luận nhóm, không phải nguyên văn định nghĩa Trải nghiệm."
      ],
      "Ghi nhớ chuẩn chuỗi 5 động từ nguyên văn định nghĩa <strong>Trải nghiệm (experience)</strong>: <strong>“trải qua, làm qua, cảm nhận, tích lũy, chiêm nghiệm”</strong> — thể hiện đủ cả mặt hành động trực tiếp, rung động cảm xúc và phản tư đúc kết.",
      "Chuỗi 5 từ khóa nguyên văn 'Trải nghiệm': Trải qua – Làm qua – Cảm nhận – Tích lũy – Chiêm nghiệm.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-082", 5, "5.1", "hard", 1,
      "Chọn cặp cụm từ đúng nguyên văn theo Chương trình GDPT 2018 điền vào chỗ trống trong định nghĩa <strong>Hoạt động trải nghiệm</strong> sau:<br/><em>“Hoạt động trải nghiệm là hoạt động giáo dục do nhà giáo dục <strong>(1)....................</strong>, tạo cơ hội cho học sinh tiếp cận thực tế, thể nghiệm các cảm xúc tích cực, khai thác những kinh nghiệm đã có và huy động tổng hợp kiến thức, kĩ năng của các môn học để thực hiện những nhiệm vụ được giao hoặc giải quyết những vấn đề của thực tiễn đời sống...; thông qua đó, <strong>(2)....................</strong> góp phần phát huy tiềm năng sáng tạo và khả năng thích ứng với cuộc sống, môi trường và nghề nghiệp tương lai.”</em>",
      [
        "(1) định hướng, thiết kế và hướng dẫn thực hiện — (2) chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới",
        "(1) xây dựng kế hoạch, tổ chức và trực tiếp điều hành — (2) tích lũy các tri thức khoa học cơ bản thành hệ thống lí luận, thái độ mới",
        "(1) định hướng, tổ chức và kiểm tra đánh giá — (2) chuyển hóa các kiến thức môn học thành phẩm chất đạo đức, năng lực nghề nghiệp",
        "(1) gợi mở, cố vấn và đồng hành hỗ trợ — (2) tổng hợp những kinh nghiệm xã hội thành thói quen hành vi, giá trị chuẩn mực"
      ],
      0,
      [
        "Chính xác: Khớp nguyên văn từng chữ của định nghĩa Hoạt động trải nghiệm trong CT GDPT 2018: nhà giáo dục '(1) định hướng, thiết kế và hướng dẫn thực hiện' và thông qua đó '(2) chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới'.",
        "Bẫy rất mượt về mặt ngữ nghĩa! Nhưng nguyên văn CT 2018 không dùng 'trực tiếp điều hành' ở vế (1) và nhấn mạnh 'chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới' ở vế (2).",
        "Bẫy sát nghĩa: vế (1) thiếu 'thiết kế' và vế (2) đánh tráo nguồn chuyển hóa (nguyên văn là chuyển hóa 'kinh nghiệm đã trải qua' chứ không chỉ 'kiến thức môn học').",
        "Cả hai vế đều diễn giải lại bằng từ đồng nghĩa nhưng không khớp nguyên văn định nghĩa trong Chương trình GDPT 2018."
      ],
      "Học thuộc chính xác hai cụm từ khóa cốt tử trong định nghĩa <strong>Hoạt động trải nghiệm (CT 2018)</strong>:<br/>• Vế (1) — Vai trò nhà giáo dục: <strong>định hướng, thiết kế và hướng dẫn thực hiện</strong>.<br/>• Vế (2) — Cơ chế chuyển hóa ở học sinh: <strong>chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới</strong>.",
      "Điền khuyết HĐTN: (1) định hướng, thiết kế và hướng dẫn thực hiện • (2) chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-083", 5, "5.1", "hard", 2,
      "Hoàn thành cặp cụm từ còn thiếu trong trình tự <strong>05 pha của cơ chế học qua trải nghiệm</strong> (kế thừa mô hình D. Kolb):<br/><em>“...nhằm huy động <strong>(1)....................</strong>, tạo cơ hội cho học sinh tiếp xúc (thông qua các giác quan), thực hiện thao tác (thực hành, thử nghiệm, luyện tập...) với đối tượng/nhiệm vụ học tập; khuyến khích học sinh <strong>(2)....................</strong> cho bản thân những kinh nghiệm mới; qua đó hình thành kiến thức, kĩ năng và thái độ, giá trị mới.”</em>",
      [
        "(1) kinh nghiệm sẵn có — (2) suy ngẫm, hình thành xúc cảm và đúc kết",
        "(1) kiến thức nền tảng — (2) ghi chép, phân loại và hệ thống hóa",
        "(1) kinh nghiệm sẵn có — (2) thảo luận, tranh biện và kiểm chứng",
        "(1) động cơ hứng thú — (2) suy ngẫm, khái quát và bảo vệ quan điểm"
      ],
      0,
      [
        "Chính xác: Chu trình 5 pha trải nghiệm khởi đầu bằng huy động '(1) kinh nghiệm sẵn có' → tiếp xúc giác quan → thao tác thực hành → '(2) suy ngẫm, hình thành xúc cảm và đúc kết' thành kinh nghiệm mới.",
        "Sai cả 2 vế: Pha 1 huy động vốn sống ('kinh nghiệm sẵn có'), và Pha 4–5 là phản tư nội tâm ('suy ngẫm, hình thành xúc cảm và đúc kết') chứ không chỉ ghi chép, phân loại.",
        "Bẫy rất sát vì giữ đúng vế (1) 'kinh nghiệm sẵn có', nhưng vế (2) thay yếu tố cốt lõi 'suy ngẫm, hình thành xúc cảm và đúc kết' bằng thao tác thảo luận bên ngoài!",
        "Sai ở vế (1) ('kinh nghiệm sẵn có' chứ không phải 'động cơ hứng thú') và sai ở cụm cuối vế (2)."
      ],
      "Ghi nhớ chính xác chu trình 5 pha của phương thức trải nghiệm: <strong>(1) Huy động kinh nghiệm sẵn có</strong> → <strong>(2) Tiếp xúc qua giác quan</strong> → <strong>(3) Thực hiện thao tác thực hành</strong> → <strong>(4) Suy ngẫm, hình thành xúc cảm (phản tư)</strong> → <strong>(5) Đúc kết kinh nghiệm, giá trị mới</strong>.",
      "5 pha trải nghiệm: Kinh nghiệm sẵn có → Tiếp xúc giác quan → Thao tác → Suy ngẫm, hình thành xúc cảm & đúc kết.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-084", 5, "5.2", "hard", 1,
      "Xét hệ thống mục tiêu và nội dung của chương trình Hoạt động trải nghiệm / Hoạt động trải nghiệm, hướng nghiệp, bộ ba <strong>Năng lực đặc thù</strong> và bộ bốn <strong>Mạch nội dung</strong> tương ứng chính xác là:",
      [
        "3 Năng lực đặc thù: Thích ứng với cuộc sống; Thiết kế và tổ chức hoạt động; Định hướng nghề nghiệp — 4 Mạch nội dung: Hướng vào bản thân; Hướng đến xã hội; Hướng đến tự nhiên; Hướng nghiệp.",
        "3 Năng lực đặc thù: Tự chủ và tự học; Giao tiếp và hợp tác; Giải quyết vấn đề và sáng tạo — 4 Mạch nội dung: Hướng vào bản thân; Hướng đến xã hội; Hướng đến tự nhiên; Hướng nghiệp.",
        "3 Năng lực đặc thù: Thích ứng với cuộc sống; Thiết kế và tổ chức hoạt động; Định hướng nghề nghiệp — 4 Mạch nội dung: Sinh hoạt dưới cờ; Sinh hoạt lớp; HĐGD theo chủ đề; Câu lạc bộ.",
        "3 Năng lực đặc thù: Khám phá bản thân; Thiết kế và tổ chức hoạt động; Lựa chọn nghề nghiệp — 4 Mạch nội dung: Khám phá; Thể nghiệm, tương tác; Cống hiến; Nghiên cứu."
      ],
      0,
      [
        "Chính xác: Khớp trọn vẹn cả 3 năng lực đặc thù riêng của HĐTN-HN (Thích ứng với cuộc sống; Thiết kế và tổ chức hoạt động; Định hướng nghề nghiệp) lẫn 4 mạch nội dung chính (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp).",
        "Bẫy rất hay dính! Vế 4 mạch nội dung đúng nhưng 3 năng lực nêu ở vế đầu lại là 3 NĂNG LỰC CHUNG của toàn CT GDPT 2018 chứ không phải 3 năng lực đặc thù của HĐTN-HN!",
        "Bẫy tráo loại hình sang mạch nội dung! Sinh hoạt dưới cờ, Sinh hoạt lớp, HĐGD theo chủ đề, Câu lạc bộ là 4 LOẠI HÌNH TỔ CHỨC chứ không phải 4 mạch nội dung!",
        "Sai cả 2 vế: vế đầu nhầm tiểu mạch thành tên năng lực, vế sau tráo 4 NHÓM PHƯƠNG THỨC sang 4 mạch nội dung!"
      ],
      "Không bao giờ trộn lẫn 4 bộ khung của Chương 5:<br/>• <strong>3 Năng lực đặc thù HĐTN:</strong> Thích ứng với cuộc sống • Thiết kế và tổ chức hoạt động • Định hướng nghề nghiệp.<br/>• <strong>4 Mạch nội dung:</strong> Hướng vào bản thân • Hướng đến xã hội • Hướng đến tự nhiên • Hướng nghiệp.<br/>• <strong>4 Loại hình tổ chức:</strong> Sinh hoạt dưới cờ • Sinh hoạt lớp • HĐGD theo chủ đề • Câu lạc bộ.<br/>• <strong>4 Nhóm phương thức:</strong> Thể nghiệm, tương tác • Khám phá • Cống hiến • Nghiên cứu.",
      "Tách bạch 4 bộ khung HĐTN: 3 NL đặc thù (≠ 3 NL chung!) • 4 Mạch ND ≠ 4 Loại hình ≠ 4 Phương thức.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-085", 5, "5.2", "hard", 2,
      "Với định mức 105 tiết/năm học ở mọi khối lớp, hãy tính tổng số tiết dành cho mạch <strong>Hoạt động hướng nghiệp</strong> trong toàn cấp THCS (4 năm học) và xác định tiểu mạch chứa nội dung <em>“thể hiện sự quan tâm, chăm sóc người thân và thực hiện trách nhiệm với các thành viên trong gia đình”</em>!",
      [
        "84 tiết (20% × 105 × 4 năm) — Tiểu nội dung Chăm sóc gia đình thuộc mạch Hoạt động hướng đến xã hội.",
        "84 tiết (20% × 105 × 4 năm) — Tiểu nội dung Chăm sóc gia đình thuộc mạch Hoạt động hướng vào bản thân.",
        "126 tiết (30% × 105 × 4 năm) — Tiểu nội dung Chăm sóc gia đình thuộc mạch Hoạt động hướng đến xã hội.",
        "63 tiết (15% × 105 × 4 năm) — Tiểu nội dung Chăm sóc gia đình thuộc mạch Hoạt động hướng đến tự nhiên."
      ],
      0,
      [
        "Chính xác: Ở THCS, tỷ trọng 4 mạch là 40% – 25% – 15% – 20%, nên mạch Hướng nghiệp chiếm 20% × 105 = 21 tiết/năm → toàn cấp THCS 4 năm = 21 × 4 = 84 tiết! Và 'Chăm sóc gia đình' thuộc mạch Hoạt động HƯỚNG ĐẾN XÃ HỘI (cùng Xây dựng nhà trường & Xây dựng cộng đồng).",
        "Bẫy kép siêu hiểm! Tính số tiết 84 tiết hoàn toàn đúng nhưng lại sập bẫy xếp 'Chăm sóc gia đình' vào mạch Hướng vào bản thân (gia đình là tế bào xã hội nên thuộc mạch HƯỚNG ĐẾN XÃ HỘI!).",
        "Sai tỷ trọng: 30% là tỷ trọng mạch Hướng nghiệp ở cấp THPT (3 năm = 94,5 tiết), không phải ở cấp THCS (20%).",
        "Sai cả tỷ trọng (15% là mạch Hướng đến tự nhiên) lẫn tiểu mạch."
      ],
      "Kiểm tra nhanh 2 bước:<br/>1. <strong>Tính số tiết:</strong> Bảng tỷ trọng THCS = <code>40% Bản thân – 25% Xã hội – 15% Tự nhiên – 20% Hướng nghiệp</code> → 1 năm Hướng nghiệp = <code>105 × 20% = 21 tiết</code> → 4 năm THCS = <strong>84 tiết</strong>.<br/>2. <strong>Phân loại tiểu mạch:</strong> Gia đình là tế bào đầu tiên của xã hội nên <em>Chăm sóc gia đình</em> thuộc mạch <strong>Hoạt động hướng đến xã hội</strong>.",
      "THCS (40-25-15-20): Hướng nghiệp = 20% × 105 × 4 = 84 tiết • 'Chăm sóc gia đình' → Mạch HƯỚNG ĐẾN XÃ HỘI!",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-086", 5, "5.3", "hard", 1,
      "Trong bốn nhóm phương thức (hình thức) tổ chức Hoạt động trải nghiệm, tập hợp các phương pháp/hình thức cụ thể nào sau đây thuộc trọn vẹn về <strong>Phương thức Thể nghiệm, tương tác</strong>?",
      [
        "Hội thảo/tọa đàm chuyên đề; Diễn đàn/giao lưu; Tổ chức trò chơi; Sân khấu tương tác.",
        "Hội thảo/tọa đàm chuyên đề; Diễn đàn/giao lưu; Tổ chức dự án; Sân khấu tương tác.",
        "Diễn đàn/giao lưu; Tổ chức trò chơi; Cắm trại tập thể; Sân khấu tương tác.",
        "Hội thảo/tọa đàm chuyên đề; Khảo sát điều tra; Tổ chức trò chơi; Sân khấu tương tác."
      ],
      0,
      [
        "Chính xác: Phương thức Thể nghiệm, tương tác gồm đúng 4 hình thức/phương pháp tiêu biểu: (1) Hội thảo, hội nghị, tọa đàm chuyên đề; (2) Diễn đàn, giao lưu; (3) Tổ chức trò chơi; (4) Sân khấu tương tác.",
        "Bẫy kinh điển nhất Chương 5! 'Tổ chức dự án' thuộc Phương thức NGHIÊN CỨU, không thuộc Thể nghiệm, tương tác!",
        "Bẫy rất dễ nhầm! 'Cắm trại' (dù có hoạt động tập thể vui chơi) được xếp vào Phương thức KHÁM PHÁ (cùng tham quan, thực địa, dã ngoại)!",
        "Sai vì 'Khảo sát điều tra' thuộc Phương thức NGHIÊN CỨU."
      ],
      "Ghi nhớ sạch bẫy ranh giới của <strong>Phương thức Thể nghiệm, tương tác</strong>: chỉ gồm <strong>Hội thảo/tọa đàm • Diễn đàn/giao lưu • Trò chơi • Sân khấu tương tác</strong>. Tuyệt đối loại ngay <em>Tổ chức dự án / Khảo sát</em> (Nghiên cứu) và <em>Cắm trại / Tham quan</em> (Khám phá).",
      "Thể nghiệm, tương tác (4 PP): Hội thảo + Diễn đàn + Trò chơi + Sân khấu tương tác (Loại Dự án & Cắm trại!).",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-087", 5, "5.3", "hard", 1,
      "Cùng đưa học sinh khối 10 tới Khu di tích lịch sử Địa đạo Củ Chi trong một chuyến đi ngoại khóa:<br/>• <strong>Lớp 10A</strong> tổ chức cho học sinh đi <em>quan sát hệ thống địa đạo, nghe thuyết minh lịch sử, phỏng vấn nhân chứng và ghi chép tư liệu</em> về cuộc sống chiến đấu của quân dân thời kháng chiến.<br/>• <strong>Lớp 10B</strong> phân công các tổ mang dụng cụ đến <em>quét dọn khuôn viên, thu gom rác thải nhựa và chăm sóc hàng cây xanh</em> quanh đền tưởng niệm liệt sĩ.<br/>Hoạt động của lớp 10A và lớp 10B lần lượt thuộc phương pháp và nhóm phương thức tổ chức nào?",
      [
        "Lớp 10A: Tham quan (Phương thức Khám phá) — Lớp 10B: Lao động công ích (Phương thức Cống hiến).",
        "Cả lớp 10A và lớp 10B đều là Thực địa (Phương thức Khám phá) vì cùng tổ chức trải nghiệm ngoài nhà trường tại một khu di tích lịch sử.",
        "Lớp 10A: Khảo sát điều tra (Phương thức Nghiên cứu) — Lớp 10B: Tham quan (Phương thức Khám phá).",
        "Lớp 10A: Lao động công ích (Phương thức Cống hiến) — Lớp 10B: Hoạt động tình nguyện (Phương thức Thể nghiệm, tương tác)."
      ],
      0,
      [
        "Chính xác: Phân định dựa trên mục đích và động từ hành động cốt lõi của học sinh chứ không dựa vào tên địa điểm: lớp 10A đến để quan sát, tìm hiểu, ghi chép tri thức lịch sử → Tham quan (Khám phá); lớp 10B đến để trực tiếp quét dọn, thu gom rác, trồng chăm sóc cây vì lợi ích chung → Lao động công ích (Cống hiến).",
        "Bẫy địa điểm! Không gian ngoài nhà trường chỉ là bối cảnh; cùng một địa điểm nhưng mục đích trải nghiệm khác nhau sẽ thuộc hai phương thức khác nhau.",
        "Sai cả 2 vế: lớp 10A là tham quan tìm hiểu di tích chứ không phải triển khai quy trình điều tra khoa học; lớp 10B trực tiếp lao động làm sạch môi trường chung nên là Lao động công ích (Cống hiến).",
        "Sai hoàn toàn cả lớp 10A lẫn nhóm phương thức của Hoạt động tình nguyện (thuộc Cống hiến, không thuộc Thể nghiệm, tương tác)."
      ],
      "Khi phân loại tình huống Hoạt động trải nghiệm, luôn xác định <strong>mục đích &amp; động từ hành động chủ đạo</strong>: đến địa điểm để <em>quan sát, tìm hiểu, mở rộng hiểu biết thực tế</em> → <strong>Tham quan / Thực địa (Khám phá)</strong>; đến địa điểm để <em>đóng góp sức lao động, tạo giá trị phục vụ cộng đồng</em> → <strong>Lao động công ích / Tình nguyện (Cống hiến)</strong>.",
      "Đừng nhìn địa điểm, hãy nhìn ĐỘNG TỪ & MỤC ĐÍCH: Quan sát/tìm hiểu = Tham quan (Khám phá) • Dọn dẹp/chăm sóc vì cộng đồng = Lao động công ích (Cống hiến).",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-088", 5, "5.3", "hard", 2,
      "Ba câu lạc bộ học sinh THPT cùng triển khai hoạt động hưởng ứng chủ đề bảo vệ môi trường ven sông:<br/>(I) Nhóm 1 lấy mẫu nước tại 4 đoạn kênh, đo chỉ số pH – độ đục trong phòng thí nghiệm để viết báo cáo đề xuất mô hình lọc nước sinh học.<br/>(II) Nhóm 2 tổ chức chuyến đi thực địa quan sát hệ thực vật ngập mặn và ghi nhật kí đa dạng sinh học ven sông.<br/>(III) Nhóm 3 ra quân thu gom rác thải nhựa ven bờ kè và tuyên truyền vận động các hộ tiểu thương giảm túi ni-lông.<br/>Thứ tự các nhóm phương thức tổ chức ứng với (I), (II), (III) lần lượt là:",
      [
        "(I) Nghiên cứu — (II) Khám phá — (III) Cống hiến.",
        "(I) Khám phá — (II) Thể nghiệm, tương tác — (III) Cống hiến.",
        "(I) Nghiên cứu — (II) Cống hiến — (III) Thể nghiệm, tương tác.",
        "(I) Thực nghiệm — (II) Nghiên cứu — (III) Khám phá."
      ],
      0,
      [
        "Chính xác: (I) lấy mẫu đo đạc phân tích khoa học và thiết kế mô hình giải pháp → Phương thức Nghiên cứu; (II) đi thực địa quan sát hệ sinh thái tự nhiên → Phương thức Khám phá; (III) thu gom rác công ích + tuyên truyền phục vụ cộng đồng → Phương thức Cống hiến.",
        "Sai ở (I) và (II): đo đạc thí nghiệm đề xuất mô hình là Nghiên cứu, còn đi thực địa quan sát tự nhiên là Khám phá chứ không phải Thể nghiệm, tương tác.",
        "Sai ở (II) và (III): ghi nhật kí thực địa là Khám phá; thu gom rác + tuyên truyền cộng đồng là Cống hiến.",
        "Sai: 'Thực nghiệm' không phải tên một trong 4 nhóm phương thức tổ chức HĐTN (4 nhóm chuẩn: Khám phá; Thể nghiệm, tương tác; Cống hiến; Nghiên cứu)."
      ],
      "Đối chiếu nhanh 4 động lực cốt lõi của 4 nhóm phương thức HĐTN: <strong>Nghiên cứu</strong> (khảo sát số liệu, thực nghiệm, đề tài NCKH, dự án tạo giải pháp) • <strong>Khám phá</strong> (tham quan, thực địa, cắm trại quan sát thế giới thực) • <strong>Cống hiến</strong> (tình nguyện, nhân đạo, lao động công ích, tuyên truyền cộng đồng) • <strong>Thể nghiệm, tương tác</strong> (hội thảo, diễn đàn, trò chơi, sân khấu tương tác).",
      "Đo mẫu viết báo cáo/mô hình = Nghiên cứu • Thực địa quan sát = Khám phá • Nhặt rác, tuyên truyền cộng đồng = Cống hiến.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-089", 5, "5.3", "hard", 1,
      "Trong phương pháp tổ chức <strong>Hội thảo chuyên đề</strong> và <strong>Diễn đàn</strong> ở trường phổ thông, vai trò và yêu cầu nghiệp vụ cốt lõi đối với <strong>người chủ trì (người điều khiển)</strong> là gì?",
      [
        "Nắm chắc chủ đề, ứng xử linh hoạt, khéo léo dẫn dắt khơi gợi học sinh tự nguyện tranh luận đa chiều, tôn trọng lắng nghe và đúc kết vấn đề.",
        "Nắm vững chủ đề, trực tiếp trình bày bài tham luận trung tâm chiếm phần lớn thời lượng rồi chỉ định lần lượt từng học sinh đứng lên nhắc lại thông điệp đã chuẩn bị sẵn.",
        "Duy trì trật tự nghiêm ngặt bằng cách chỉ mời những học sinh có quan điểm đồng nhất với định hướng chủ đề phát biểu, tránh phát sinh tranh luận trái chiều kéo dài.",
        "Đảm nhiệm vai trò người quan sát trung lập tuyệt đối, để học sinh hoàn toàn tự do phát biểu không giới hạn chủ đề và không cần thực hiện tổng kết đúc kết ở cuối buổi."
      ],
      0,
      [
        "Chính xác: Người chủ trì/điều khiển hội thảo, diễn đàn phải nắm chắc chủ đề, có khả năng ứng xử tốt, khéo léo dẫn dắt khơi gợi sự mạnh dạn – tự nguyện trao đổi của mọi thành viên (kết hợp mời đại diện nhóm), lắng nghe tôn trọng đa chiều và đúc kết tổng hợp (có cố vấn/GV hỗ trợ khi cần).",
        "Bẫy tinh vi! Nắm chắc chủ đề là đúng nhưng chiếm phần lớn thời lượng thuyết trình và cho HS nhắc lại thông điệp sẵn sẽ biến diễn đàn/hội thảo thành giờ thuyết giảng thụ động.",
        "Bẫy rất dễ lừa: nhiều người tưởng giữ trật tự là không cho ý kiến trái chiều, nhưng linh hồn của Diễn đàn/Hội thảo là khuyến khích đối thoại, phản biện đa chiều trên tinh thần tôn trọng!",
        "Sai: Người chủ trì phải biết điều tiết trọng tâm chủ đề, xử lí tình huống phát sinh và tổng kết đúc kết thông điệp giáo dục cuối buổi."
      ],
      "Thành công của <strong>Hội thảo và Diễn đàn</strong> phụ thuộc lớn vào kĩ năng của <strong>người điều khiển (chủ trì)</strong>: nắm chắc nội dung chủ đề, ứng xử linh hoạt, khéo léo gợi mở tạo không khí dân chủ để HS <strong>mạnh dạn, tự nguyện bày tỏ và tranh luận đa chiều</strong>, biết tôn trọng lắng nghe và đúc kết kết quả.",
      "Người chủ trì Hội thảo/Diễn đàn: Nắm chắc chủ đề + Ứng xử linh hoạt + Khơi gợi tự nguyện tranh luận đa chiều + Tôn trọng lắng nghe & đúc kết.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-090", 5, "5.3", "hard", 2,
      "Khi tổ chức phương pháp <strong>Trò chơi giáo dục</strong> trong Hoạt động trải nghiệm, yêu cầu kĩ thuật nào dưới đây đối với <strong>người quản trò</strong> và <strong>tiến trình 03 bước</strong> là <strong>CHÍNH XÁC NHẤT</strong>?",
      [
        "Chọn vị trí đứng bao quát hai chiều; nêu luật ngắn gọn; cho chơi thử 1–2 lần; điều hành công tâm, an toàn và đúc kết bài học sau cuộc chơi.",
        "Bỏ qua bước chơi thử để giữ yếu tố bất ngờ và tiết kiệm thời gian; phổ biến chi tiết toàn bộ ngoại lệ của luật chơi trong 10 phút đầu rồi chấm điểm loại trực tiếp ngay từ lượt đầu tiên.",
        "Đứng sát bên đội yếu thế nhất để trực tiếp hướng dẫn thao tác giành chiến thắng nhằm cân bằng tỉ số, sau đó kết thúc trò chơi ngay khi công bố đội về nhất.",
        "Giao toàn bộ việc soạn luật, làm trọng tài và đảm bảo an toàn cho một nhóm học sinh tự vận hành, còn giáo viên và quản trò không tham gia nhận xét hay đúc kết cuối hoạt động."
      ],
      0,
      [
        "Chính xác: Khớp trọn vẹn các yêu cầu kĩ thuật của người quản trò và 3 bước trò chơi (Chuẩn bị → Tiến hành → Kết thúc): vị trí đứng bao quát hai chiều, giới thiệu luật ngắn gọn hấp dẫn, cho chơi nháp/thử 1–2 lần, điều khiển công tâm an toàn và không bao giờ bỏ qua bước tổng kết rút bài học giáo dục!",
        "Sai: Không cho chơi thử và giải thích luật rườm rà làm giảm hứng thú và dễ gây tranh cãi phạm luật vì HS chưa kịp nắm luật.",
        "Sai: Quản trò phải giữ vị trí bao quát toàn sân và điều hành công tâm; đồng thời bỏ qua bước rút bài học giáo dục làm trò chơi biến thành giải trí đơn thuần.",
        "Sai: Thiếu vai trò kiểm soát an toàn và đúc kết thông điệp giáo dục ở Bước 3 (Kết thúc trò chơi)."
      ],
      "Phương pháp <strong>Tổ chức trò chơi (3 bước: Chuẩn bị → Tiến hành → Kết thúc)</strong> đòi hỏi <strong>quản trò</strong> thành thạo 5 kĩ năng: chọn vị trí đứng bao quát hai chiều • phổ biến tên, mục đích, luật ngắn gọn hấp dẫn • <strong>cho chơi thử (nháp) 1–2 lần</strong> • điều hành sôi nổi, an toàn, công tâm • dẫn dắt học sinh tự rút ra <strong>bài học ý nghĩa</strong> ở bước kết thúc.",
      "Quản trò: Vị trí bao quát hai chiều + Luật gọn dễ hiểu + Chơi thử 1–2 lần + Công tâm an toàn + Đúc kết bài học ở Bước 3.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-091", 5, "5.3", "hard", 1,
      "Xét quy trình tổ chức <strong>04 bước</strong> của phương pháp <strong>Hội thảo chuyên đề / Diễn đàn</strong> trong Hoạt động trải nghiệm, thứ tự tiến hành chuẩn xác là:",
      [
        "Xây dựng kế hoạch tổ chức → Chuẩn bị các điều kiện (nội dung, chủ trì, cố vấn, CSVC) → Tiến hành thực hiện đối thoại → Kết thúc, tổng kết đánh giá.",
        "Chuẩn bị các điều kiện cơ sở vật chất và khách mời → Xây dựng kế hoạch, mục tiêu chủ đề → Tiến hành thực hiện đối thoại tranh luận → Kết thúc, tổng kết đánh giá.",
        "Xây dựng kế hoạch và mục tiêu chủ đề → Khai mạc đề dẫn, trình bày tham luận → Chuẩn bị câu hỏi tương tác cho các nhóm → Kết thúc, tổng kết đánh giá.",
        "Xây dựng kế hoạch và mục tiêu chủ đề → Tiến hành khảo sát thực địa và viết báo cáo → Chuẩn bị hội trường tổ chức → Kết thúc, tổng kết đánh giá."
      ],
      0,
      [
        "Chính xác: Cả Hội thảo chuyên đề và Diễn đàn đều đi theo đúng 4 bước chuẩn: (1) Xây dựng/Lập kế hoạch → (2) Chuẩn bị các điều kiện nội dung, nhân sự (chủ trì/cố vấn) và CSVC → (3) Tiến hành thực hiện thảo luận/đối thoại tương tác → (4) Kết thúc, tổng kết đánh giá.",
        "Bẫy đảo Bước 1 và Bước 2: phải xác định chủ đề, mục tiêu, phân công trong bản Kế hoạch (B1) trước thì mới biết chuẩn bị nội dung, khách mời và CSVC gì cho phù hợp (B2)!",
        "Sai thứ tự: câu hỏi tương tác và tham luận phải được chuẩn bị ở Bước 2 trước khi bước vào khai mạc, tiến hành ở Bước 3.",
        "Sai: Khảo sát thực địa không phải bước bắt buộc của quy trình 4 bước Hội thảo/Diễn đàn."
      ],
      "Ghi nhớ mạch <strong>4 bước của Hội thảo &amp; Diễn đàn</strong>: <strong>B1: Lập kế hoạch</strong> (chủ đề, mục tiêu, phân công) → <strong>B2: Chuẩn bị điều kiện</strong> (tham luận/câu hỏi, chủ trì, cố vấn, CSVC) → <strong>B3: Tiến hành thực hiện</strong> (khai mạc, trình bày, thảo luận – đối thoại) → <strong>B4: Kết thúc, tổng kết đánh giá</strong>.",
      "Hội thảo / Diễn đàn (4 bước): Lập kế hoạch (1) → Chuẩn bị điều kiện (2) → Tiến hành đối thoại (3) → Tổng kết, đánh giá (4).",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-092", 5, "5.3", "hard", 2,
      "Trong quy trình <strong>05 bước tổ chức Sân khấu tương tác</strong>, đâu là <strong>Bước 3 và Bước 4</strong> tạo nên điểm khác biệt bản chất giữa Sân khấu tương tác với hoạt động diễn kịch sân khấu hóa thông thường?",
      [
        "Bước 3: Diễn phần mở đầu nêu tình huống xung đột rồi dừng lại — Bước 4: Tương tác với khán giả thảo luận, nhập vai diễn tiếp gỡ nút xung đột.",
        "Bước 3: Tập luyện diễn xuất chi tiết cho nhóm diễn viên học sinh — Bước 4: Biểu diễn trọn vẹn toàn bộ vở kịch có sẵn cái kết giáo dục mẫu mực cho khán giả theo dõi.",
        "Bước 3: Tổ chức cho khán giả lên sân khấu tự viết lại toàn bộ kịch bản mở đầu — Bước 4: Tập luyện diễn xuất và trình diễn tổng kết rút kinh nghiệm.",
        "Bước 3: Xây dựng kế hoạch, phân công vai diễn và chuẩn bị đạo cụ sân khấu — Bước 4: Biểu diễn văn nghệ đan xen kết hợp bình chọn diễn viên xuất sắc nhất."
      ],
      0,
      [
        "Chính xác: Trọn bộ 5 bước Sân khấu tương tác gồm: (1) Xây dựng kế hoạch, kịch bản mở & phân công → (2) Tập luyện diễn xuất → (3) Biểu diễn phần mở đầu nêu tình huống xung đột → (4) Tương tác với khán giả (khán giả nhập vai tháo gỡ xung đột) → (5) Tổng kết, đánh giá.",
        "Sai cả số bước lẫn bản chất: Tập luyện diễn xuất là Bước 2, và kịch bản có sẵn cái kết khép kín chỉ là sân khấu hóa thông thường, KHÔNG phải sân khấu tương tác!",
        "Sai thứ tự: Xây dựng kịch bản (B1) và Tập luyện diễn xuất (B2) phải diễn ra trước khi biểu diễn và tương tác khán giả.",
        "Sai hoàn toàn thứ tự các bước và làm mất yếu tố cốt lõi là tương tác khán giả giải quyết mâu thuẫn."
      ],
      "Linh hồn của <strong>Sân khấu tương tác (5 bước)</strong> nằm ở <strong>kịch bản mở</strong> dừng đúng cao trào xung đột (<strong>Bước 3</strong>) để <strong>khán giả học sinh trực tiếp đối thoại hoặc bước lên sân khấu hóa thân vào nhân vật</strong> thử nghiệm cách tháo gỡ vấn đề (<strong>Bước 4</strong>).",
      "5 bước Sân khấu tương tác: Kế hoạch & kịch bản mở (1) → Tập luyện (2) → Diễn mở đầu nêu xung đột (3) → Khán giả tương tác nhập vai gỡ nút (4) → Tổng kết (5).",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-093", 5, "5.3", "hard", 1,
      "Xét quy trình <strong>03 bước tổ chức Tham quan</strong> (thuộc Phương thức Khám phá), nội dung công việc trọng tâm nào phải được hoàn tất ngay trong <strong>Bước 1 (Chuẩn bị tham quan)</strong> để bảo đảm hiệu quả giáo dục và an toàn?",
      [
        "Xác định mục tiêu, khảo sát tiền trạm địa điểm, lập phương án an toàn – y tế, phối hợp phụ huynh và giao nhiệm vụ quan sát.",
        "Tổ chức cho học sinh tự di chuyển theo nhóm đến địa điểm tham quan, tiến hành quan sát ghi chép hiện trường, chụp ảnh minh chứng và phỏng vấn hướng dẫn viên.",
        "Xác định mục tiêu, đặt xe di chuyển ngay tới địa điểm mà không cần khảo sát tiền trạm trước để giữ cảm giác khám phá mới mẻ cho cả giáo viên và học sinh.",
        "Tổ chức cho các nhóm trình bày báo cáo thu hoạch sau chuyến đi, đánh giá mức độ hoàn thành nhiệm vụ và lưu sản phẩm vào hồ sơ trải nghiệm."
      ],
      0,
      [
        "Chính xác: Ở Bước 1 (Chuẩn bị tham quan), nhà trường và giáo viên bắt buộc xác định mục tiêu, tiến hành KHẢO SÁT TIỀN TRẠM thực địa, xây dựng phương án an toàn – y tế – hậu cần, phối hợp CMHS và giao rõ nhiệm vụ quan sát trước khi xuất phát.",
        "Đây là nội dung của Bước 2 (Tổ chức tham quan tại hiện trường), hơn nữa không để học sinh tự di chuyển riêng lẻ thiếu quản lí an toàn.",
        "Bẫy rất dễ đánh lừa! Khảo sát TIỀN TRẠM của giáo viên/ban tổ chức là yêu cầu nghiệp vụ bắt buộc ở Bước 1 để kiểm tra rủi ro an toàn, lộ trình và liên hệ tiếp đón trước khi đưa học sinh đi!",
        "Đây là nội dung của Bước 3 (Kết thúc, tổng kết và đánh giá sau chuyến tham quan)."
      ],
      "Quy trình <strong>3 bước Tham quan</strong> gồm: <strong>(1) Chuẩn bị tham quan</strong> (mục tiêu, <em>khảo sát tiền trạm</em>, phương án an toàn – y tế, phối hợp phụ huynh, phổ biến nhiệm vụ quan sát) → <strong>(2) Tổ chức tham quan tại hiện trường</strong> → <strong>(3) Kết thúc, báo cáo thu hoạch và đánh giá</strong>.",
      "Tham quan (3 bước): Bước 1 bắt buộc có KHẢO SÁT TIỀN TRẠM + phương án an toàn + giao nhiệm vụ quan sát trước!",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-094", 5, "5.3", "hard", 2,
      "Đối chiếu số bước và trình tự thực hiện của hai hoạt động tiêu biểu trong <strong>Phương thức Cống hiến</strong> là <strong>Hoạt động tình nguyện</strong> và <strong>Lao động công ích</strong>, phương án nào dưới đây là <strong>CHÍNH XÁC</strong>?",
      [
        "Tình nguyện (5 bước: Khảo sát nhu cầu → Kế hoạch → Huy động nguồn lực → Triển khai → Tổng kết); Lao động công ích (4 bước: Kế hoạch → Phổ biến an toàn → Thực hiện → Nghiệm thu).",
        "Hoạt động tình nguyện (4 bước): Lập kế hoạch → Huy động nguồn lực → Triển khai thực hiện → Tổng kết đánh giá; Lao động công ích (5 bước): Khảo sát nhu cầu địa bàn → Lập kế hoạch → Huy động nguồn lực → Thực hiện → Nghiệm thu.",
        "Hoạt động tình nguyện (5 bước): Lập kế hoạch → Khảo sát nhu cầu địa bàn → Triển khai thực hiện → Vận động nguồn lực → Tổng kết đánh giá; Lao động công ích (3 bước): Chuẩn bị dụng cụ → Thực hiện lao động → Nghiệm thu.",
        "Cả Hoạt động tình nguyện và Lao động công ích đều có quy trình 03 bước giống hệt Tham quan gồm: Chuẩn bị → Tổ chức thực hiện → Kết thúc, tổng kết đánh giá."
      ],
      0,
      [
        "Chính xác: Hoạt động tình nguyện gồm 5 bước (mở đầu bằng Khảo sát thực trạng nhu cầu địa bàn/tiền trạm và có Bước 3 Vận động, huy động nguồn lực); Lao động công ích gồm 4 bước (Xác định địa điểm, nội dung/lập KH → Chuẩn bị & phổ biến an toàn → Tổ chức thực hiện → Nghiệm thu, tổng kết đánh giá).",
        "Bẫy đảo ngược số bước của Tình nguyện (5 bước) và Lao động công ích (4 bước)!",
        "Sai thứ tự bước của Tình nguyện (phải khảo sát nhu cầu trước khi lập kế hoạch và huy động nguồn lực trước khi triển khai) và sai số bước của Lao động công ích.",
        "Sai: Tham quan và Trò chơi có 3 bước; còn Lao động công ích có 4 bước và Tình nguyện có 5 bước."
      ],
      "Ghi nhớ bảng đếm số bước quy trình của Mục 5.3 để chống mọi câu bẫy số bước:<br/>• <strong>3 bước:</strong> Trò chơi • Tham quan.<br/>• <strong>4 bước:</strong> Hội thảo/Tọa đàm • Diễn đàn • Lao động công ích.<br/>• <strong>5 bước:</strong> Sân khấu tương tác • Hoạt động tình nguyện • Tổ chức dự án.<br/>• <strong>3 giai đoạn – 8 bước:</strong> NCKH của học sinh.",
      "Phương thức Cống hiến: Tình nguyện = 5 bước (B1 Khảo sát nhu cầu → B3 Huy động nguồn lực) • Lao động công ích = 4 bước.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-095", 5, "5.3", "hard", 2,
      "Xét hai phương pháp cốt lõi của <strong>Phương thức Nghiên cứu</strong> trong Hoạt động trải nghiệm là <strong>Tổ chức dự án (5 bước)</strong> và <strong>Tổ chức nghiên cứu khoa học của học sinh (3 giai đoạn – 8 bước)</strong>, trình tự nào sau đây là <strong>ĐÚNG</strong>?",
      [
        "Dự án (5 bước): Chọn chủ đề, xác định mục tiêu → Xây dựng kế hoạch → Triển khai thực hiện → Giới thiệu, công bố sản phẩm → Đánh giá dự án; NCKH của HS gồm 3 giai đoạn: Chuẩn bị (B1–B3) → Tiến hành (B4–B6) → Hoàn thành (B7–B8).",
        "Dự án (5 bước): Xây dựng kế hoạch → Chọn chủ đề, xác định mục tiêu → Triển khai thực hiện → Đánh giá dự án → Giới thiệu, công bố sản phẩm; NCKH của HS gồm 3 giai đoạn: Chuẩn bị (B1–B2) → Tiến hành (B3–B6) → Hoàn thành (B7–B8).",
        "Dự án (4 bước): Chọn chủ đề → Lập kế hoạch → Triển khai thực hiện → Nghiệm thu công trình; NCKH của HS gồm 2 giai đoạn với 6 bước cơ bản từ chọn đề tài đến bảo vệ báo cáo.",
        "Dự án thuộc Phương thức Thể nghiệm, tương tác (5 bước); chỉ có Khảo sát điều tra và Đề tài NCKH của học sinh (3 giai đoạn – 8 bước) mới thuộc Phương thức Nghiên cứu."
      ],
      0,
      [
        "Chính xác: Tổ chức dự án (5 bước): Chọn chủ đề & mục tiêu → Xây dựng kế hoạch → Triển khai thực hiện → Giới thiệu sản phẩm → Đánh giá dự án; và NCKH của HS (3 giai đoạn – 8 bước): Chuẩn bị (B1 Xác định đề tài, B2 Đề cương, B3 Kế hoạch) → Tiến hành (B4 Tài liệu lí luận, B5 Khảo sát/thực nghiệm, B6 Đề xuất giải pháp) → Hoàn thành (B7 Viết báo cáo, B8 Nghiệm thu, công bố & ứng dụng).",
        "Bẫy đảo bước cực tinh vi! Đảo Bước 1↔2 và Bước 4↔5 của Tổ chức dự án, đồng thời chia sai phân đoạn B1–B2 của NCKH (GĐ Chuẩn bị gồm 3 bước B1–B3).",
        "Sai cả số bước của Tổ chức dự án (5 bước) lẫn số giai đoạn – số bước của NCKH học sinh (3 giai đoạn – 8 bước).",
        "Bẫy kinh điển! Tổ chức dự án thuộc Phương thức NGHIÊN CỨU, không thuộc Thể nghiệm, tương tác."
      ],
      "Nắm chắc hai cột trụ của <strong>Phương thức Nghiên cứu</strong>: (1) <strong>Tổ chức dự án (5 bước)</strong>: Chọn chủ đề/mục tiêu → Lập kế hoạch → Triển khai → Công bố sản phẩm → Đánh giá; (2) <strong>NCKH của học sinh (3 giai đoạn – 8 bước)</strong>: Chuẩn bị (B1–3) → Tiến hành (B4–6) → Hoàn thành (B7–8).",
      "Phương thức Nghiên cứu: Dự án = 5 bước (Công bố sản phẩm B4 → Đánh giá B5) • NCKH HS = 3 giai đoạn (3 + 3 + 2 = 8 bước).",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-096", 5, "5.3", "hard", 1,
      "Khi phân tích cấu trúc <strong>04 loại hình tổ chức Hoạt động trải nghiệm, hướng nghiệp</strong> trong nhà trường phổ thông, tập hợp nhận định nào sau đây là <strong>HOÀN TOÀN CHÍNH XÁC</strong>?",
      [
        "3 loại hình bắt buộc (Dưới cờ, Sinh hoạt lớp, HĐGD theo chủ đề gồm Thường xuyên & Định kì) và 1 tự chọn là Hoạt động Câu lạc bộ.",
        "Có 2 loại hình bắt buộc (Sinh hoạt dưới cờ, Sinh hoạt lớp) và 2 loại hình tự chọn (HĐGD theo chủ đề định kì và Hoạt động Câu lạc bộ); mỗi chủ đề thường xuyên kéo dài 1 học kì.",
        "Cả 4 loại hình đều bắt buộc và tính trọn trong định mức 105 tiết/năm học, trong đó Hoạt động Câu lạc bộ được tổ chức theo quy mô toàn trường vào sáng thứ Hai hằng tuần.",
        "Sinh hoạt dưới cờ và Sinh hoạt lớp chỉ thực hiện nhiệm vụ hành chính sơ kết thi đua, còn toàn bộ nội dung trải nghiệm được dồn riêng vào loại hình HĐGD theo chủ đề."
      ],
      0,
      [
        "Chính xác: Khớp trọn vẹn công thức 3 Bắt buộc + 1 Tự chọn (Câu lạc bộ ngoài giờ chính khóa) và phân định 2 dạng của HĐGD theo chủ đề: Thường xuyên (1 tiết/tuần theo TKB, mỗi chủ đề ~3–4 tuần) và Định kì (quy mô lớn theo khối/trường ~1–2 lần/học kì).",
        "Sai: Cả 2 dạng (Thường xuyên và Định kì) của HĐGD theo chủ đề đều nằm trong loại hình BẮT BUỘC; chỉ duy nhất Câu lạc bộ là tự chọn!",
        "Sai: Hoạt động Câu lạc bộ là loại hình tự chọn tổ chức ngoài giờ học chính khóa theo sở thích, không phải tiết chào cờ sáng thứ Hai.",
        "Sai: Cả Sinh hoạt dưới cờ và Sinh hoạt lớp trong CT 2018 đều gồm 2 phần gắn kết: phần nghi lễ/hành chính ngắn gọn + phần sinh hoạt trải nghiệm theo chủ đề."
      ],
      "Ghi nhớ chính xác cấu trúc <strong>4 loại hình tổ chức HĐTN-HN</strong>: (1) <strong>Sinh hoạt dưới cờ</strong> (bắt buộc, toàn trường: nghi lễ + chủ đề); (2) <strong>Sinh hoạt lớp</strong> (bắt buộc, GVCN: tự quản + chủ đề nhỏ); (3) <strong>HĐGD theo chủ đề</strong> (bắt buộc — loại hình chủ đạo, gồm <em>Thường xuyên 3–4 tuần/chủ đề</em> &amp; <em>Định kì 1–2 lần/học kì</em>); (4) <strong>Câu lạc bộ</strong> (<em>tự chọn duy nhất</em>, ngoài giờ chính khóa).",
      "3 Bắt buộc + 1 Tự chọn (CLB) • HĐGD theo chủ đề = Thường xuyên (3–4 tuần/chủ đề) + Định kì (1–2 lần/HK).",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-097", 5, "5.4", "hard", 2,
      "Xét quy định về <strong>mục đích, chủ thể và xếp loại đánh giá Hoạt động trải nghiệm, hướng nghiệp</strong> trong trường phổ thông, phát biểu nào sau đây là <strong>KHÔNG CHÍNH XÁC</strong>?",
      [
        "Một trong những mục đích quan trọng của đánh giá là giúp nhà trường hạn chế bớt việc tổ chức thường xuyên các hoạt động trải nghiệm tốn kém thời gian.",
        "Đánh giá kết hợp đa chủ thể gồm tự đánh giá của học sinh, đánh giá đồng đẳng của nhóm bạn, ý kiến cha mẹ/cộng đồng và tổng hợp cuối cùng của giáo viên.",
        "Ở cấp THCS và THPT, kết quả Hoạt động trải nghiệm, hướng nghiệp được đánh giá bằng nhận xét theo 02 mức là Đạt và Chưa đạt.",
        "Khi viết mục tiêu/yêu cầu cần đạt cho chủ đề trải nghiệm, giáo viên cần dùng các động từ hành động đo lường được thay cho những từ mơ hồ như 'nắm được, hiểu sâu sắc'."
      ],
      0,
      [
        "Chính xác (đây là phát biểu KHÔNG CHÍNH XÁC cần chọn): Đánh giá HĐTN nhằm xác định mức độ đạt YCCĐ, động viên khích lệ sự tiến bộ của học sinh và giúp GV, nhà trường điều chỉnh nâng cao hiệu quả tổ chức — tuyệt đối KHÔNG nhằm hạn chế bớt việc tổ chức thường xuyên HĐTN!",
        "Phát biểu này ĐÚNG: phản ánh tính đa diện của chủ thể đánh giá HĐTN-HN.",
        "Phát biểu này ĐÚNG theo Thông tư 22/2021/TT-BGDĐT (Tiểu học theo TT 27/2020 là Hoàn thành tốt / Hoàn thành / Chưa hoàn thành).",
        "Phát biểu này ĐÚNG nguyên tắc viết Yêu cầu cần đạt có thể quan sát, đo lường được."
      ],
      "Ghi nhớ 4 điểm cốt lõi của <strong>Đánh giá HĐTN-HN</strong>: (1) Mục đích: vì sự tiến bộ của HS và nâng cao chất lượng tổ chức (loại ngay ý 'hạn chế bớt việc tổ chức thường xuyên'); (2) Đa chủ thể (HS tự đánh giá + đồng đẳng + CMHS/cộng đồng + GV tổng hợp); (3) Xếp loại THCS &amp; THPT: nhận xét <strong>Đạt / Chưa đạt</strong>; (4) Viết YCCĐ bằng <strong>động từ hành động đo lường được</strong>.",
      "Đánh giá HĐTN: KHÔNG nhằm hạn chế tổ chức thường xuyên • Đa chủ thể • THCS/THPT = Đạt/Chưa đạt • YCCĐ dùng động từ đo lường được.",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-098", 5, "5.4", "hard", 1,
      "Đối chiếu ma trận <strong>06 phương pháp đánh giá và bộ công cụ tương ứng</strong> trong Hoạt động trải nghiệm, hướng nghiệp, phép ghép nào dưới đây bị <strong>GÀI SAI CÔNG CỤ</strong>?",
      [
        "Phương pháp quan sát ↔ Thang đo, Bảng kiểm và Bảng KWLH (hoặc Hồ sơ học tập minh chứng).",
        "Phương pháp trắc nghiệm ↔ Câu hỏi trắc nghiệm khách quan, câu hỏi tự luận ngắn và Bảng KWL / KWLH.",
        "Phương pháp đánh giá sản phẩm hoạt động ↔ Bảng kiểm, Thang đánh giá và Phiếu đánh giá theo tiêu chí (Rubric).",
        "Phương pháp trao đổi ý kiến của các bên liên quan ↔ Bảng khảo sát, Phiếu phỏng vấn, Thang đo và Phiếu đánh giá theo tiêu chí."
      ],
      0,
      [
        "Chính xác (đây là phép ghép bị GÀI SAI CÔNG CỤ cần chọn): Ba công cụ chuẩn của Phương pháp quan sát là 'Phiếu ghi chép sự kiện thường nhật, Thang đo và Bảng kiểm' — còn Bảng KWLH thuộc Phương pháp trắc nghiệm và Hồ sơ minh chứng thuộc Đánh giá hồ sơ (Portfolio)!",
        "Phép ghép này ĐÚNG chuẩn: Phương pháp trắc nghiệm gồm câu hỏi TNKQ, tự luận ngắn và bảng KWL/KWLH.",
        "Phép ghép này ĐÚNG chuẩn: Đánh giá sản phẩm dùng Bảng kiểm, Thang đánh giá và Rubric (phiếu đánh giá theo tiêu chí).",
        "Phép ghép này ĐÚNG chuẩn: Trao đổi ý kiến các bên liên quan (phụ huynh, cộng đồng, thầy cô khác) dùng Bảng khảo sát, Phiếu phỏng vấn, Thang đo, Phiếu đánh giá theo tiêu chí."
      ],
      "Khóa chặt cặp công cụ cực hay bị tráo chéo trong <strong>6 phương pháp đánh giá HĐTN</strong>:<br/>• <strong>Quan sát</strong> = <em>Phiếu ghi chép sự kiện thường nhật • Thang đo • Bảng kiểm</em> (KHÔNG có KWLH hay Hồ sơ minh chứng!).<br/>• <strong>Trắc nghiệm</strong> = <em>TNKQ • Tự luận ngắn • Bảng KWL/KWLH</em> (KHÔNG có Phiếu ghi chép sự kiện!).<br/>• <strong>Đánh giá sản phẩm / Hồ sơ</strong> = <em>Rubric • Bảng kiểm • Thang đánh giá • Portfolio</em>.<br/>• <strong>Trao đổi ý kiến các bên</strong> = <em>Bảng khảo sát • Phiếu phỏng vấn</em>.",
      "Quan sát = Phiếu ghi chép sự kiện + Thang đo + Bảng kiểm • Trắc nghiệm = TNKQ + Tự luận ngắn + KWLH!",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-099", 5, "5.5", "hard", 2,
      "Xét <strong>03 nhóm điều kiện bảo đảm tổ chức Hoạt động trải nghiệm</strong> và <strong>quy trình 05 bước thiết kế kế hoạch tổ chức chủ đề HĐTN</strong>, tổ hợp nhận định nào sau đây là <strong>HOÀN TOÀN CHÍNH XÁC</strong>?",
      [
        "Điều kiện hàng đầu là năng lực đội ngũ CBQL và GV; 5 bước: Chủ đề, mục tiêu → Nội dung → Hình thức, PP, phương tiện → Chuẩn bị (cả GV & HS) → Tiến trình tổ chức.",
        "Điều kiện giữ vai trò hàng đầu là cơ sở vật chất và nguồn tài chính xã hội hóa; thứ tự 5 bước thiết kế là: Xác định chủ đề, mục tiêu/YCCĐ → Chọn loại hình, phương thức → Thiết kế nội dung → Chuẩn bị (của riêng giáo viên) → Thiết kế tiến trình tổ chức.",
        "Điều kiện giữ vai trò hàng đầu là năng lực đội ngũ CBQL và GV; thứ tự 5 bước thiết kế là: Xác định chủ đề, mục tiêu/YCCĐ → Thiết kế nội dung → Chuẩn bị (cả GV và HS) → Chọn loại hình, phương thức, phương tiện → Thiết kế tiến trình tổ chức.",
        "Điều kiện giữ vai trò hàng đầu là sự đồng thuận của gia đình và cộng đồng; ở Bước 4 (Chuẩn bị) nhiệm vụ chuẩn bị học liệu, kịch bản được giao hoàn toàn cho phía giáo viên chủ nhiệm."
      ],
      0,
      [
        "Chính xác: Năng lực đội ngũ CBQL & GV là điều kiện quyết định hàng đầu; thứ tự 5 bước thiết kế chủ đề chuẩn tuyệt đối: (1) Chủ đề, mục tiêu/YCCĐ → (2) Nội dung hoạt động → (3) Loại hình, phương thức, PP, phương tiện → (4) Chuẩn bị (BẮT BUỘC từ CẢ HAI PHÍA GV & HS) → (5) Thiết kế tiến trình theo chuỗi 4 chặng (Khởi động/Kết nối → Khám phá → Rèn luyện → Vận dụng & đánh giá).",
        "Sai cả 3 điểm: sai điều kiện hàng đầu, đảo Bước 2↔3 và thiếu sự chuẩn bị của học sinh ở Bước 4.",
        "Bẫy siêu tinh vi (đảo Bước 3 và Bước 4)! Phải chọn Loại hình, phương thức, phương pháp, phương tiện (B3) trước rồi mới biết thầy và trò cần Chuẩn bị những gì tương ứng (B4)!",
        "Sai cả điều kiện hàng đầu lẫn nguyên tắc chuẩn bị từ hai phía (GV & HS) ở Bước 4."
      ],
      "Ghi nhớ 3 chốt chặn cuối Chương 5:<br/>1. <strong>Điều kiện hàng đầu:</strong> Năng lực đội ngũ CBQL &amp; giáo viên.<br/>2. <strong>5 bước thiết kế chủ đề:</strong> (1) Chủ đề, mục tiêu/YCCĐ → (2) Nội dung → (3) Loại hình, phương thức, PP, phương tiện → (4) <strong>Chuẩn bị (cả GV &amp; HS)</strong> → (5) Tiến trình tổ chức (4 chặng).<br/>3. Bước 3 (Chọn hình thức, PP, phương tiện) luôn đi trước Bước 4 (Chuẩn bị).",
      "Điều kiện hàng đầu = CBQL & GV • 5 bước thiết kế: Mục tiêu (1) → Nội dung (2) → Hình thức/PP/PT (3) → Chuẩn bị GV & HS (4) → Tiến trình (5).",
      "Phòng thi thử • Chương 5"
    ],
    [
      "tk-100", 5, "3.2", "hard", 2,
      "Xét năm nhận định tổng hợp xuyên suốt năm nội dung trọng yếu của học phần Giáo dục học:<br/>(1) Công cụ lao động quan trọng nhất của hoạt động sư phạm là nhân cách của người giáo viên.<br/>(2) Trình độ chuẩn được đào tạo của giáo viên Mầm non, Tiểu học, THCS và THPT hiện nay đều là trình độ Đại học.<br/>(3) Giáo dục phổ thông phân thành hai giai đoạn: lớp 1 đến lớp 9 là giáo dục cơ bản; lớp 10 đến lớp 12 là giáo dục định hướng nghề nghiệp.<br/>(4) Trong chủ trương tinh gọn bộ máy quản lí các cơ sở giáo dục công lập hiện nay (từ mầm non, phổ thông đến cao đẳng, đại học), tổ chức Hội đồng trường đã bị loại bỏ.<br/>(5) Nội dung chương trình Hoạt động trải nghiệm, hướng nghiệp gồm 04 mạch nội dung chính với tỷ trọng thời lượng phân bổ không giống nhau giữa ba cấp học.<br/>Có bao nhiêu nhận định trên là <strong>CHÍNH XÁC</strong>?",
      [
        "4 nhận định: (1), (3), (4) và (5).",
        "Cả 5 nhận định: (1), (2), (3), (4) và (5).",
        "3 nhận định: (1), (3) và (5).",
        "4 nhận định: (1), (2), (3) và (5)."
      ],
      0,
      [
        "Chính xác (Câu chốt bẫy cực gắt!): (1), (3), (4) và (5) đều ĐÚNG 100%; riêng (2) SAI vì đã cố tình gài thêm 'Mầm non' vào cùng nhóm Đại học — theo Điều 72 Luật GD 2019, chỉ giáo viên Tiểu học (cấp 1), THCS (cấp 2), THPT (cấp 3) đều là Đại học, còn giáo viên Mầm non có trình độ chuẩn là Cao đẳng sư phạm!",
        "Sập bẫy ở mệnh đề (2)! Đọc lướt rất dễ khoanh cả 5, nhưng chữ 'Mầm non' ở (2) là sai vì Mầm non chuẩn là Cao đẳng sư phạm (chỉ cấp 1, cấp 2, cấp 3 đều là Đại học).",
        "Sai vì bỏ sót mệnh đề đúng (4) về cập nhật loại bỏ Hội đồng trường ở các cơ sở giáo dục công lập.",
        "Sai vì chọn nhầm (2) và bỏ sót mệnh đề đúng (4)."
      ],
      "Câu hỏi kiểm tra độ tỉnh táo khi đọc từng chữ ở cả 5 chương:<br/>• <strong>(1) Đúng:</strong> Công cụ quan trọng nhất HĐSP = <strong>Nhân cách GV</strong>.<br/>• <strong>(2) Sai bẫy:</strong> Chỉ GV <strong>Tiểu học (cấp 1), THCS (cấp 2), THPT (cấp 3)</strong> đều là Đại học; còn <strong>Mầm non là Cao đẳng sư phạm</strong>!<br/>• <strong>(3) Đúng:</strong> Lớp 1–9 = GD cơ bản; Lớp 10–12 = GD định hướng nghề nghiệp.<br/>• <strong>(4) Đúng:</strong> Tổ chức bị loại bỏ khỏi bộ máy quản lí trường công lập = <strong>Hội đồng trường</strong>.<br/>• <strong>(5) Đúng:</strong> 4 mạch nội dung HĐTN có tỷ trọng khác nhau ở 3 cấp học.",
      "Đọc cực kỹ từng chữ trong câu đếm số phát biểu đúng: Cấp 1–2–3 = Đại học, NHƯNG Mầm non = Cao đẳng sư phạm!",
      "Phòng thi thử • Chương 5"
    ]
  ];

  // Deterministic balanced answer distribution across A/B/C/D (25 A, 25 B, 24 C, 26 D)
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
        trapAndTip: "Mẹo loại trừ nhanh: Ở 6 bước xây dựng kế hoạch GD của GVCN, BƯỚC 1 LUÔN LÀ “Phân tích, đánh giá tình hình, đặc điểm lớp học” → tuy nhiên đề khó sẽ đặt cả 3 đáp án bắt đầu bằng Bước 1 và đảo Bước 3↔4 hoặc 4↔5, nên cần thuộc trọn thần chú P–M–N–B–P–Đ!"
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
      "Chuẩn trình độ đào tạo giáo viên Tiểu học (cấp 1), THCS (cấp 2), THPT (cấp 3) hiện nay: ĐỀU LÀ ĐẠI HỌC (bằng cử nhân; riêng Mầm non là Cao đẳng sư phạm).",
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
          "2 vai trò của GV (tr. 10–11): (1) Lực lượng TRỰC TIẾP tham gia đào tạo thế hệ trẻ; (2) Lực lượng CHỦ ĐẠO (nòng cốt) trong hoạt động giáo dục của nhà trường.",
          "★ Nhiệm vụ vs. Quyền hạn GV (Luật GD, tr. 13–16 — rất hay ra): Quyền hạn = được thụ hưởng (nghỉ hè, dạy theo chuyên môn đào tạo, đào tạo bồi dưỡng nâng cao trình độ, thỉnh giảng...); Nhiệm vụ = trách nhiệm phải thực hiện. Cẩn thận bẫy đề BỎ CHỮ “ĐƯỢC”!",
          "5 thành tố Đặc điểm HĐSP (tr. 16–19 — hiểu bản chất): Mục đích cơ bản nhất; Đối tượng = con người có ý thức; Công cụ gồm những gì & ★ Công cụ quan trọng nhất = NHÂN CÁCH GV; Sản phẩm = nhân cách người học (phi vật chất); Phân biệt rõ Công cụ – Sản phẩm – Điều kiện/Môi trường.",
          "Nhân cách người GV (tr. 20–21): Nắm các yêu cầu về Phẩm chất và 5 nhóm Năng lực sư phạm.",
          "★ Chuẩn trình độ đào tạo & Chuẩn NNGV: Giáo viên cấp 1, cấp 2, cấp 3 hiện nay đều chuẩn ĐẠI HỌC (Mầm non = Cao đẳng SP); Chuẩn NNGV TT 20/2018 (5 tiêu chuẩn – 15 tiêu chí, phân bổ 2–5–3–3–2)."
        ]
      },
      {
        chapterId: 2,
        title: "Chương 2: Bản chất, Chức năng & Mục đích giáo dục",
        highlights: [
          "Bản chất GD (tr. 29): Truyền thụ & lĩnh hội kinh nghiệm XH giữa người với người. ★ Động vật dạy con KHÔNG phải là giáo dục vì con người có hoạt động SÁNG TẠO, động vật thì không.",
          "4 tính chất cơ bản của GD: Phổ biến vĩnh hằng • Nhân văn • Xã hội – lịch sử • Tính giai cấp (★ đặc trưng cơ bản nhất: bảo vệ quyền lợi của giai cấp cầm quyền, tập trung nhất ở mục đích GD).",
          "★ 3 chức năng xã hội của GD (tr. 34–37 — nhiều câu bẫy): Kinh tế – sản xuất (đặc trưng nhất = đào tạo nguồn nhân lực); Chính trị – tư tưởng; Văn hóa – xã hội (dạy học là con đường cơ bản nhất, cải biến cấu trúc XH).",
          "Vai trò GD với nhân cách (tr. 39–40): GD giữ vai trò CHỦ ĐẠO (vùng phát triển gần Vưgốtxki); trong 3 yếu tố Di truyền – Môi trường – Hoạt động cá nhân thì Hoạt động cá nhân quyết định trực tiếp (phản biện câu “Cha làm thầy, con đốt sách”).",
          "Chủ thể & Đối tượng GD (tr. 45): Chủ thể = nhà giáo dục; Người được giáo dục = VỪA LÀ ĐỐI TƯỢNG, VỪA LÀ CHỦ THỂ.",
          "★ Mục đích GD = mô hình nhân cách. Đọc kỹ đề hỏi bình diện nào: Bình diện XÃ HỘI (Dân trí – Nhân lực – Nhân tài, 4 tầng của Tài) vs Bình diện NHÂN CÁCH/CÁ NHÂN (Phẩm chất & Năng lực).",
          "★ Mục tiêu GDPT các cấp (tr. 55 — TH: cơ sở ban đầu; THCS: hiểu biết ban đầu về kĩ thuật & hướng nghiệp; THPT: kiến thức công dân, hoàn thiện học vấn PT, hiểu biết thông thường về kĩ thuật & hướng nghiệp) & ★ 3 Nguyên lý giáo dục (mỗi năm ra 1–3 câu)."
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
          "★ 4 Chức năng của GVCN (tr. 114–116): Quản lí – GD toàn diện (đầu tiên) • Cố vấn tự quản (đặc trưng nhất — không làm thay, không khoán trắng) • Cầu nối (hai chiều) • Tổ chức phối hợp.",
          "★ Kế hoạch giáo dục của GVCN (tr. 119–122): Ý nghĩa quan trọng nhất = mang TÍNH ĐỊNH HƯỚNG; 5 căn cứ xây dựng (tr. 119–120); ★ 3 yêu cầu rất dễ ra = Tính toàn diện – Tính cụ thể – Tính trọng tâm; ★ 6 bước xây dựng kế hoạch (P–M–N–B–P–Đ).",
          "★ Xây dựng tập thể HS (Mục 4.2.3, tr. 124): 4 đặc trưng (không có 'tiêu chí chung') • 3 giai đoạn (hình thành → phân hóa 3 nhóm → vững mạnh với DƯ LUẬN TẬP THỂ LÀNH MẠNH được hình thành & củng cố vững chắc) • 4 biện pháp xây dựng tập thể.",
          "Nhớ đủ tên 7 nội dung công tác chủ nhiệm kèm các phương pháp tương ứng từng nội dung (nề nếp học tập ổn định, 2 thành tố môi trường an toàn, phối hợp trong & ngoài trường, đánh giá Điều 16 TT 27 & Điều 20 TT 22)."
        ]
      },
      {
        chapterId: 5,
        title: "Chương 5: Tổ chức Hoạt động trải nghiệm, hướng nghiệp",
        highlights: [
          "★ Khái niệm Trải nghiệm & Hoạt động trải nghiệm (tr. 144–145): Học thuộc lòng từ khóa chuẩn vì rất dễ ra câu ĐIỀN KHUYẾT.",
          "★ Nội dung HĐTN (tr. 147–149): Gồm 04 MẠCH NỘI DUNG (Hướng vào bản thân – Hướng đến xã hội – Hướng đến tự nhiên – Hướng nghiệp); học kèm 3 năng lực đặc thù & bảng tỷ trọng 3 cấp (60/20/10/10 • 40/25/15/20 • 30/25/15/30).",
          "★ Mục 5.3 Phương thức tổ chức HĐTN (tr. 150–168 — vẽ sơ đồ tư duy học hết): Hình thức Thể nghiệm, tương tác (4 PP: hội thảo, diễn đàn, trò chơi, sân khấu tương tác); Hình thức Khám phá (tham quan, thực địa, cắm trại); Hình thức Cống hiến (lao động công ích, tình nguyện); Hình thức Nghiên cứu (khảo sát, NCKH, dự án).",
          "★ Trong từng phương pháp của Mục 5.3: Nắm rõ thứ tự CÁC BƯỚC THỰC HIỆN, YÊU CẦU ĐỐI VỚI NGƯỜI CHỦ TRÌ / QUẢN TRÒ, 4 loại hình (3 bắt buộc + 1 tự chọn CLB), 6 PP–công cụ đánh giá và 5 bước thiết kế chủ đề HĐTN."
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
          "Mục tiêu GD phổ thông các cấp (tr. 55) & 6 bước xây dựng kế hoạch GD (P–M–N–B–P–Đ; Bước 1 = phân tích, đánh giá tình hình).",
          "3 yêu cầu kế hoạch GD (toàn diện, cụ thể, trọng tâm) + đặc trưng tập thể vững mạnh (tr. 124: dư luận tập thể lành mạnh).",
          "Bộ 'Đáp án cứng': Chuẩn GV cấp 1–3 = Đại học (Mầm non = CĐSP); Lớp 1–9 = cơ bản, Lớp 10–12 = định hướng nghề nghiệp; Tổ chức bị loại bỏ = Hội đồng trường; Công cụ quan trọng nhất HĐSP = nhân cách GV; 4 mạch nội dung HĐTN."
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
