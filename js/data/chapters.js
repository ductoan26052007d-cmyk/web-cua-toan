/**
 * GDH Studio — Giáo trình Lý thuyết Chuyên sâu (5 Chương Chính Thức + Phụ lục Đề cũ)
 * Biên soạn đầy đủ, chi tiết và chuẩn xác 100% theo Giáo trình chính thức:
 *   "GIÁO DỤC HỌC" — Trần Thị Hương, Nguyễn Đắc Thanh, Võ Thị Hồng Trước
 *   NXB Đại học Sư phạm TP. Hồ Chí Minh, 2023 (QĐ 201/QĐ-ĐHSP, 185 trang, 5 chương)
 * Đối chiếu đồng bộ: Luật Giáo dục 2019, Luật sửa đổi 123/2025/QH15, Luật Nhà giáo 2025,
 * TT 20/2018, TT 32/2018 (cập nhật TT 13/2022), TT 28/2020, TT 32/2020, TT 27/2020, TT 22/2021.
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {};

  window.GDH_DATA.chapters = [
    // =========================================================================
    // CHƯƠNG 1: NHẬP MÔN NGHỀ GIÁO (Giáo trình tr. 9 – 28)
    // =========================================================================
    {
      id: 1,
      code: "Chương 1",
      shortTitle: "Nhập môn nghề giáo",
      title: "Nhập môn nghề giáo",
      subtitle: "Giáo trình tr. 9–28 • Hoạt động sư phạm của giáo viên (1.1) & Nhân cách, Chuẩn nghề nghiệp, Phát triển nghề nghiệp giáo viên phổ thông (1.2)",
      examWeight: "Trọng tâm pháp lý nhà giáo, 5 thành tố HĐSP & 5 tiêu chuẩn – 15 tiêu chí TT 20/2018",
      relatedVisualizer: "competencies",
      overview:
        "Chương 1 trang bị nền tảng nhập môn cho sinh viên sư phạm theo đúng cấu trúc 2 phần lớn của Giáo trình Giáo dục học (ĐHSP TP.HCM, 2023): (1.1) Hoạt động sư phạm của người giáo viên — từ nguồn gốc khái niệm 'sư phạm', vai trò đối với xã hội và nhà trường, hệ thống nhiệm vụ – quyền hạn theo Luật Giáo dục 2019 và Điều lệ trường học 2020, đến đặc điểm lao động khoa học – nghệ thuật và 5 thành tố cấu trúc đặc trưng; (1.2) Nhân cách của người giáo viên phổ thông — phẩm chất và 5 nhóm năng lực nghề nghiệp, Chuẩn nghề nghiệp 5 tiêu chuẩn – 15 tiêu chí (TT 20/2018) và 5 định hướng phát triển nghề nghiệp suốt đời.",
      mindset: {
        approach: [
          "Phân biệt rạch ròi 2 bình diện vai trò của giáo viên: đối với XÃ HỘI là 'lực lượng trực tiếp' (cầu nối tái sản xuất văn hóa & nhân lực); đối với NHÀ TRƯỜNG thì giáo dục nhà trường giữ vai trò 'chủ đạo' và giáo viên là 'lực lượng nòng cốt' quyết định trực tiếp chất lượng giáo dục.",
          "Khi đọc câu hỏi về 5 thành tố của hoạt động sư phạm, luôn gạch chân từ hỏi: hỏi CÔNG CỤ quan trọng nhất → chọn 'Nhân cách người giáo viên'; hỏi SẢN PHẨM → chọn 'Nhân cách toàn diện của người học' (lao động sản xuất phi vật chất); hỏi ĐỐI TƯỢNG → chọn 'Con người đang lớn lên, có ý thức chủ quan'.",
          "Với câu hỏi trích dẫn điều luật (Điều 67, 69, 70, 72 Luật GD 2019; TT 28/2020; TT 32/2020), đọc kỹ từng cụm từ định danh vì đề thi thường chỉ tráo 1–2 từ khóa pháp lý."
        ],
        examTips: [
          "Bắt nhanh 5 danh ngôn kinh điển Chương 1: 'sợi dây chuyền / ngọn đuốc văn minh' → J.A. Cômenxki; 'dạy cho trò đi tìm chân lí' → A.F. Đixtecvec; 'nghề sáng tạo bậc nhất trong các nghề sáng tạo' → Phạm Văn Đồng; 'những anh hùng vô danh' → Chủ tịch Hồ Chí Minh; 'giáo dục một người thầy được cả một xã hội' → R. Tagore; 'tất cả phải dựa vào nhân cách người giáo dục' → K.D. Usinxki.",
          "Trong 5 nhóm năng lực nghề nghiệp của GV phổ thông (tr. 21), nhóm thứ 3 bắt buộc phải có cụm từ 'nghiên cứu khoa học SƯ PHẠM ỨNG DỤNG' — mọi phương án ghi 'NCKH tự nhiên / xã hội' đều là bẫy.",
          "Trong Thông tư 20/2018/TT-BGDĐT (5 tiêu chuẩn, 15 tiêu chí): Tiêu chuẩn 1 có 2 tiêu chí (1–2), Tiêu chuẩn 2 có 5 tiêu chí (3–7), Tiêu chuẩn 3 có 3 tiêu chí (8–10), Tiêu chuẩn 4 có 3 tiêu chí (11–13), Tiêu chuẩn 5 có 2 tiêu chí (14–15)."
        ],
        commonTraps: [
          { trap: "Nhầm công cụ quan trọng nhất của hoạt động sư phạm là 'sách giáo khoa, ngôn ngữ hoặc thiết bị dạy học hiện đại'", fix: "Công cụ quan trọng nhất, chủ yếu nhất và không thể thay thế trong HĐSP là NHÂN CÁCH của chính người giáo viên." },
          { trap: "Chọn 'Năng lực nghiên cứu khoa học tự nhiên / khoa học xã hội' trong 5 nhóm năng lực nghề nghiệp GVPT", fix: "Đáp án chuẩn giáo trình trang 21 là: 'Năng lực nghiên cứu khoa học sư phạm ứng dụng'." },
          { trap: "Bị lừa bởi các câu chép gần giống Điều lệ trường trung học: 'nghĩa vụ pháp lý' (thay vì công dân), 'tinh thần xung kích' (thay vì trách nhiệm), 'tự ý ký hợp đồng thỉnh giảng'", fix: "Chuẩn pháp lý TT 32/2020: 'nghĩa vụ công dân', 'tinh thần trách nhiệm', và hợp đồng thỉnh giảng phải 'được sự đồng ý của Hiệu trưởng bằng văn bản'." },
          { trap: "Nhầm trình độ chuẩn đào tạo của GV Tiểu học vẫn là Trung cấp / Cao đẳng sư phạm như Luật cũ", fix: "Theo Điều 72 Luật GD 2019 (và TT 28/2020, TT 32/2020): GV cả 3 cấp Tiểu học, THCS, THPT đều có chuẩn là bằng CỬ NHÂN ngành đào tạo giáo viên trở lên (hoặc cử nhân chuyên ngành phù hợp + chứng chỉ bồi dưỡng NVSP)." }
        ]
      },
      sections: [
        {
          id: "1.1",
          title: "1.1. Khái niệm Sư phạm, Vai trò, Nhiệm vụ & Quyền hạn của Giáo viên (Mục 1.1.1 – 1.1.2)",
          contentHtml: `
            <h4>1. Giải nghĩa khái niệm “Sư phạm” và “Hoạt động sư phạm” (Giáo trình tr. 9–12)</h4>
            <p>Xét theo từ nguyên Hán – Việt, <strong>“sư”</strong> là thầy dạy học, người truyền đạt đạo lí và tri thức; <strong>“phạm”</strong> là khuôn thước, phép tắc, mẫu mực cho người khác noi theo. Trong khoa học giáo dục, thuật ngữ này được tiếp cận ở hai cấp độ:</p>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>Theo nghĩa thông thường:</strong> Sư phạm gắn liền với công việc dạy học, truyền thụ tri thức và cốt cách mẫu mực, khuôn phép của nhà giáo trong đời sống xã hội.
              </div>
              <div class="theory-box">
                <strong>Theo nghĩa khoa học (Giáo dục học):</strong> <strong>Hoạt động sư phạm</strong> là hoạt động nghề nghiệp chuyên biệt của người giáo viên được đào tạo bài bản tại các cơ sở giáo dục, tổ chức quá trình dạy học và giáo dục có mục đích, có kế hoạch nhằm hình thành và phát triển toàn diện nhân cách người học.
              </div>
            </div>

            <h4>2. Vai trò và chức năng của người giáo viên (Mục 1.1.1, tr. 9–12)</h4>
            <ul>
              <li><strong>Đối với sự tồn tại và phát triển của xã hội:</strong>
                <ul>
                  <li>Giáo viên là <strong>lực lượng trực tiếp</strong> thực hiện sự nghiệp đào tạo thế hệ trẻ, là <em>“đầu nối”</em> giữa nền văn hóa nhân loại – dân tộc với việc tái sản xuất văn hóa ở thế hệ đang lớn lên.</li>
                  <li>Nhà giáo được tôn vinh là <em>“kĩ sư thiết kế tâm hồn con người”</em>: kế thừa tinh hoa quá khứ, kiến tạo nguồn nhân lực hiện tại và gieo mầm tương lai.</li>
                  <li><strong>J.A. Cômenxki (1592–1670):</strong> xem nghề dạy học là nghề cao quý nhất dưới ánh mặt trời, ví người thầy như <em>“người chuyển giao ngọn đuốc của nền văn minh”</em>, <em>“sợi dây chuyền nối liền giữa các thế hệ”</em>.</li>
                  <li><strong>R. Tagore (nhà thơ, triết gia Ấn Độ):</strong> <em>“Giáo dục một người đàn ông thì được một con người; giáo dục một người đàn bà thì được một gia đình; giáo dục một người thầy giáo thì được cả một xã hội (một thế hệ)”</em>.</li>
                </ul>
              </li>
              <li><strong>Đối với nhà trường phổ thông và chất lượng giáo dục:</strong>
                <ul>
                  <li>Trong hệ thống các lực lượng giáo dục, <strong>giáo dục nhà trường giữ vai trò chủ đạo</strong> và đội ngũ giáo viên là <strong>lực lượng nòng cốt</strong> quyết định trực tiếp chất lượng giáo dục (Raja Roy Singh, UNESCO, 1994: không một hệ thống giáo dục nào có thể vươn cao hơn tầm vóc của những người thầy làm việc trong hệ thống đó).</li>
                  <li>Trong bối cảnh bùng nổ thông tin và chuyển đổi số, giáo viên không còn là nguồn phát thông tin duy nhất mà chuyển sang chức năng <strong>định hướng, thiết kế, tổ chức, dẫn dắt và cố vấn</strong> phương pháp tự học cho học sinh.</li>
                  <li><strong>A.F. Đixtecvec:</strong> <em>“Người giáo viên bình thường mang chân lí đến cho trò, người giáo viên giỏi biết dạy cho trò đi tìm chân lí”</em>.</li>
                  <li><strong>Chủ tịch Hồ Chí Minh:</strong> khẳng định <em>“Không có thầy giáo thì không có giáo dục”</em> và ca ngợi những thầy cô giáo tốt là <em>“những anh hùng vô danh”</em> chăm lo đào tạo thế hệ <em>“vừa hồng, vừa chuyên”</em>.</li>
                </ul>
              </li>
            </ul>

            <h4>3. Hệ thống Nhiệm vụ và Quyền hạn của người giáo viên (Mục 1.1.2, tr. 12–17)</h4>
            <div class="theory-law-box">
              <strong>A. Quy định chung tại Luật Giáo dục 2019 (Luật số 43/2019/QH14):</strong>
              <ul>
                <li><strong>5 Nhiệm vụ của nhà giáo (Điều 69):</strong> (1) Giảng dạy, giáo dục theo đúng mục tiêu, nguyên lí giáo dục, thực hiện đầy đủ và có chất lượng chương trình giáo dục; (2) Gương mẫu thực hiện <strong>nghĩa vụ công dân</strong>, điều lệ nhà trường, quy tắc ứng xử của nhà giáo; (3) Giữ gìn phẩm chất, uy tín, danh dự của nhà giáo; tôn trọng, đối xử công bằng với người học, bảo vệ các quyền và lợi ích chính đáng của người học; (4) Học tập, rèn luyện để nâng cao phẩm chất đạo đức, trình độ chính trị, chuyên môn, nghiệp vụ, đổi mới phương pháp, nêu gương tốt cho người học; (5) Thực hiện các nhiệm vụ khác theo quy định của pháp luật.</li>
                <li><strong>5 Quyền của nhà giáo (Điều 70):</strong> (1) Được giảng dạy theo <strong>chuyên môn đào tạo</strong>; (2) Được đào tạo, bồi dưỡng nâng cao trình độ chính trị, chuyên môn, nghiệp vụ; (3) Được hợp đồng thỉnh giảng, nghiên cứu khoa học tại cơ sở giáo dục khác hoặc cơ sở nghiên cứu khoa học với điều kiện bảo đảm thực hiện đầy đủ nhiệm vụ nơi mình công tác và <strong>được sự đồng ý của người đứng đầu cơ sở giáo dục (Hiệu trưởng) bằng văn bản</strong>; (4) Được tôn trọng, bảo vệ nhân phẩm, danh dự và thân thể; (5) Được nghỉ hè theo quy định của Chính phủ và các ngày nghỉ khác theo quy định của pháp luật.</li>
              </ul>
            </div>

            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Tiêu chí đối chiếu</th>
                    <th>GV Tiểu học (TT 28/2020/TT-BGDĐT)</th>
                    <th>GV THCS &amp; THPT (TT 32/2020/TT-BGDĐT)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Nhiệm vụ chuyên môn (Điều 27)</strong></td>
                    <td>Thực hiện CT GDPT cấp Tiểu học; xây dựng kế hoạch bài dạy; kiểm tra, đánh giá theo <strong>TT 27/2020</strong>; tham gia phổ cập GD tiểu học và GD hòa nhập.</td>
                    <td>Tổ chức dạy học, giáo dục theo kế hoạch GD nhà trường; đổi mới PPDH và kiểm tra đánh giá theo <strong>TT 22/2021</strong>; tham gia phổ cập GD THCS tại địa phương.</td>
                  </tr>
                  <tr>
                    <td><strong>Phẩm chất &amp; phối hợp</strong></td>
                    <td>Trau dồi đạo đức, <strong>tinh thần trách nhiệm</strong>, giữ gìn phẩm chất danh dự nhà giáo; tuyệt đối không xúc phạm danh dự, thân thể HS; phối hợp chặt chẽ với gia đình và Đội TNTP.</td>
                    <td>Gương mẫu thực hiện nghĩa vụ công dân, quy tắc ứng xử; tôn trọng, đối xử công bằng, tư vấn tâm lí – hướng nghiệp; phối hợp Ban đại diện CMHS, Đoàn TN, Đội TNTP.</td>
                  </tr>
                  <tr>
                    <td><strong>Quyền khi đi học nâng chuẩn (Điều 29)</strong></td>
                    <td colspan="2">Khi được cơ quan có thẩm quyền cử đi học tập, bồi dưỡng nâng cao trình độ chuyên môn, nghiệp vụ thì được <strong>hưởng nguyên lương, phụ cấp theo lương</strong> và các chế độ chính sách khác theo quy định. <em>(Cập nhật Luật Nhà giáo 2025, hiệu lực 01/01/2026: lương nhà giáo được xếp cao nhất trong hệ thống thang bậc lương hành chính sự nghiệp).</em></td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "Nghĩa từ nguyên “Sư phạm”", body: "“Sư” = thầy dạy học • “Phạm” = khuôn thước, phép tắc, mẫu mực cho người học noi theo." },
            { title: "Hai vị thế cốt lõi của GV", body: "Đối với XÃ HỘI: lực lượng trực tiếp • Đối với NHÀ TRƯỜNG: lực lượng nòng cốt (giáo dục nhà trường giữ vai trò chủ đạo)." },
            { title: "Điều kiện hợp đồng thỉnh giảng", body: "Bảo đảm hoàn thành đầy đủ nhiệm vụ nơi công tác VÀ có sự đồng ý của Hiệu trưởng bằng văn bản (Điều 70 Luật GD 2019 & Điều 29 TT 32/2020)." },
            { title: "Quyền lợi khi được cử đi học", body: "Được hưởng nguyên lương, phụ cấp theo lương và thời gian đi học được tính vào thâm niên công tác." }
          ],
          workedExample: {
            title: "Phân tích bẫy tráo từ trong câu hỏi pháp lý về nhiệm vụ giáo viên",
            problem: "Đề thi trích: “Theo Điều lệ trường trung học (TT 32/2020), giáo viên có nhiệm vụ trau dồi đạo đức, nêu cao tinh thần xung kích, gương mẫu thực hiện nghĩa vụ pháp lý...”. Nhận định trên đúng hay sai ở đâu?",
            steps: [
              "<strong>Bước 1 — Đối chiếu cụm từ thứ nhất:</strong> Điều 27 TT 32/2020 quy định nhà giáo phải <em>“nêu cao tinh thần trách nhiệm”</em> nghề nghiệp, không phải cụm từ phong trào <em>“tinh thần xung kích”</em>.",
              "<strong>Bước 2 — Đối chiếu cụm từ thứ hai:</strong> Điều 69 Luật GD 2019 và TT 32/2020 ghi rõ <em>“gương mẫu thực hiện nghĩa vụ công dân”</em>, không viết là <em>“nghĩa vụ pháp lý”</em>.",
              "<strong>Bước 3 — Kiểm tra tương tự ở câu hỏi về Quyền:</strong> Điều 70 quy định <em>“Được giảng dạy theo chuyên môn đào tạo”</em> (bẫy hay đổi thành <em>“chuyên môn yêu thích của bản thân”</em>)."
            ],
            answer: "Nhận định SAI do bị tráo 2 từ khóa pháp lý. Cụm từ chuẩn phải là “nêu cao tinh thần trách nhiệm” và “gương mẫu thực hiện nghĩa vụ công dân”."
          }
        },

        {
          id: "1.2",
          title: "1.2. Đặc điểm của Hoạt động sư phạm & 5 Thành tố cấu trúc (Mục 1.1.3)",
          contentHtml: `
            <h4>1. Tính chất kép: Tính khoa học – Tính nghệ thuật – Lao động đặc biệt (Giáo trình tr. 17–19)</h4>
            <p>Hoạt động sư phạm của người giáo viên là một loại hình lao động xã hội <strong>đặc biệt</strong> (lao động trí óc chuyên sâu thuộc lĩnh vực <strong>sản xuất phi vật chất</strong>), kết tinh sự thống nhất biện chứng giữa tính khoa học và tính nghệ thuật:</p>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>Tính khoa học của hoạt động sư phạm:</strong><br/>
                Người giáo viên không thể dạy học bằng cảm tính tùy tiện mà phải nắm vững hệ thống tri thức khoa học bộ môn chính xác, đồng thời tuân thủ nghiêm ngặt các quy luật khách quan của <strong>Tâm lí học lứa tuổi, Sinh lí học và Giáo dục học</strong> (thiết kế mục tiêu, lựa chọn nội dung, phương pháp, kiểm tra đánh giá có căn cứ khoa học).
              </div>
              <div class="theory-box">
                <strong>Tính nghệ thuật của hoạt động sư phạm:</strong><br/>
                Con người và tình huống lớp học luôn biến động sinh động, không có công thức cứng nhắc cho mọi học sinh. Tính nghệ thuật biểu hiện ở sự nhạy bén, giàu cảm xúc, sáng tạo và đặc biệt là <strong>sự khéo léo ứng xử sư phạm (sư phạm tài tình)</strong> để cảm hóa, khơi dậy nội lực ở từng cá nhân học sinh.
              </div>
            </div>

            <h4>2. Phân tích chuyên sâu 5 thành tố đặc trưng của Hoạt động sư phạm (tr. 17–19)</h4>
            <ol class="step-pill-list">
              <li>
                <strong>(1) Mục đích của hoạt động sư phạm:</strong> Hình thành và phát triển toàn diện nhân cách người học (phẩm chất và năng lực), chuẩn bị cho thế hệ trẻ hành trang bước vào cuộc sống và lao động sáng tạo. Cố Thủ tướng <strong>Phạm Văn Đồng</strong> khẳng định: <em>“Nghề dạy học là một nghề sáng tạo bậc nhất trong các nghề sáng tạo... vì nó sáng tạo ra những con người sáng tạo”</em>.
              </li>
              <li>
                <strong>(2) Đối tượng của hoạt động sư phạm:</strong> Là <strong>con người (người học) đang trong thời kì trưởng thành và phát triển nhanh chóng về tâm – sinh lí</strong>. Khác hẳn với vật liệu vô tri của người thợ cơ khí, người học là chủ thể có ý thức, có tình cảm, nhu cầu, vốn sống riêng và tiếp nhận tác động có chọn lọc. Vì vậy, hoạt động sư phạm <strong>chỉ đạt hiệu quả khi thống nhất được quá trình giáo dục của thầy với quá trình tự giáo dục, tự học, tự hoàn thiện của trò</strong>.
              </li>
              <li>
                <strong>(3) Công cụ của hoạt động sư phạm:</strong> Bao gồm: (a) Hệ thống tri thức khoa học, kĩ năng, kĩ xảo nghề nghiệp; (b) Các dạng hoạt động học tập, lao động, trải nghiệm và giao lưu sư phạm; (c) Hệ thống phương tiện, thiết bị dạy học – giáo dục. Trong tất cả các công cụ đó, <strong>nhân cách của chính người giáo viên là công cụ lao động quan trọng nhất, chủ yếu nhất và đặc trưng nhất</strong>. Nhà giáo dục Nga <strong>K.D. Usinxki</strong> nhấn mạnh: <em>“Trong giáo dục, tất cả phải dựa vào nhân cách của người giáo dục, bởi vì sức mạnh của giáo dục chỉ bắt nguồn từ nhân cách sống của con người; không một sách giáo khoa, một lời khuyên răn hay một hình phạt, khen thưởng nào có thể thay thế được ảnh hưởng cá nhân của người thầy đối với học sinh”</em>.
              </li>
              <li>
                <strong>(4) Sản phẩm của hoạt động sư phạm:</strong> Là <strong>nhân cách toàn diện của người học</strong> — sản phẩm tinh thần cao quý nhất, kết tinh của cả đội ngũ nhà giáo, gia đình, xã hội và nỗ lực tự thân của người học (thuộc lĩnh vực lao động <strong>sản xuất phi vật chất</strong>). Trong sản xuất vật chất, sản phẩm lỗi có thể hủy bỏ làm lại; còn trong hoạt động sư phạm, <strong>mọi sai lầm của người giáo viên đều để lại hậu quả nặng nề, lâu dài trong tâm hồn và cuộc đời con người</strong> (<strong>V.A. Xukhômlinxki</strong> ví tâm hồn trẻ thơ mong manh như cánh hoa hồng đọng giọt sương mai, người thầy phải nâng niu thận trọng).
              </li>
              <li>
                <strong>(5) Môi trường và điều kiện của hoạt động sư phạm:</strong> Diễn ra trong <strong>môi trường sư phạm được tổ chức có chọn lọc</strong> trên cơ sở khoa học, bảo đảm an toàn, nhân văn nhưng <strong>không tách rời, không xa lạ với đời sống thực tiễn xã hội</strong>. Đặc biệt, môi trường sư phạm luôn mang <strong>sự định hướng tới tương lai</strong> (đào tạo con người ở hiện tại để sống và làm việc hiệu quả trong xã hội tương lai 5–10–20 năm tới).
              </li>
            </ol>
          `,
          concepts: [
            { title: "Tính khoa học vs Tính nghệ thuật", body: "Khoa học = nắm vững tri thức hệ thống & quy luật TLH/GDH • Nghệ thuật = linh hoạt, sáng tạo, khéo léo ứng xử sư phạm trong từng tình huống cụ thể." },
            { title: "Đặc thù của Đối tượng HĐSP", body: "Người học là chủ thể năng động, có ý thức → Giáo dục bắt buộc phải chuyển hóa thành TỰ GIÁO DỤC của người học." },
            { title: "Công cụ quan trọng nhất ★", body: "NHÂN CÁCH CỦA NGƯỜI GIÁO VIÊN (dùng nhân cách tác động đến nhân cách — K.D. Usinxki)." },
            { title: "Sản phẩm & Môi trường HĐSP", body: "Sản phẩm phi vật chất (nhân cách người học, không được phép tạo 'phế phẩm') • Môi trường sư phạm có chọn lọc và định hướng tới tương lai." }
          ],
          workedExample: {
            title: "Phân biệt tính khoa học và tính nghệ thuật qua tình huống lớp học",
            problem: "Cô H thiết kế bài giảng dựa trên lý thuyết vùng phát triển gần của Vygotsky và thang nhận thức Bloom (Hành động 1). Khi lên lớp, thấy một học sinh gục mặt buồn bã vì biến cố gia đình, cô H không quát mắng mà khéo léo chuyển hoạt động nhóm và nhẹ nhàng hỏi thăm riêng (Hành động 2). Hãy xác định tính chất tương ứng của hai hành động.",
            steps: [
              "<strong>Phân tích Hành động 1:</strong> Cô H vận dụng có hệ thống các học thuyết và quy luật của Tâm lí học – Giáo dục học vào thiết kế bài dạy → Biểu hiện rõ <strong>tính khoa học</strong> của hoạt động sư phạm.",
              "<strong>Phân tích Hành động 2:</strong> Trước tình huống cá biệt bất ngờ, cô H nhạy cảm đọc được tâm trạng học sinh và ứng xử tinh tế, nhân văn, không rập khuôn mệnh lệnh → Biểu hiện rõ <strong>tính nghệ thuật</strong> (sự khéo léo ứng xử sư phạm).",
              "<strong>Mối liên hệ:</strong> Tính khoa học là nền tảng vững chắc để tính nghệ thuật thăng hoa đúng hướng; ngược lại tính nghệ thuật giúp tri thức khoa học chạm tới trái tim học sinh."
            ],
            answer: "Hành động 1 thể hiện Tính khoa học; Hành động 2 thể hiện Tính nghệ thuật của hoạt động sư phạm."
          }
        },

        {
          id: "1.3",
          title: "1.3. Nhân cách Giáo viên phổ thông & Chuẩn nghề nghiệp TT 20/2018 (Mục 1.2.1 – 1.2.2)",
          contentHtml: `
            <h4>1. Tiêu chuẩn pháp lý & Cấu trúc Phẩm chất nghề nghiệp của GV phổ thông (Giáo trình tr. 20–21)</h4>
            <p>Theo <strong>Điều 67 Luật Giáo dục 2019</strong>, nhà giáo phải đáp ứng <strong>04 tiêu chuẩn chung</strong>: (1) Có phẩm chất, tư tưởng, đạo đức tốt; (2) Đáp ứng chuẩn nghề nghiệp theo vị trí việc làm; (3) Có kĩ năng cập nhật, nâng cao năng lực chuyên môn, nghiệp vụ; (4) Bảo đảm sức khỏe theo yêu cầu nghề nghiệp. Trong cấu trúc nhân cách, <strong>phẩm chất nghề nghiệp</strong> là nền tảng đạo đức – tư tưởng (“chữ Tâm”) gồm 3 lớp cốt lõi:</p>
            <ul>
              <li><strong>Thế giới quan khoa học và lí tưởng nghề nghiệp:</strong> Nắm vững thế giới quan duy vật biện chứng Mác – Lênin, tư tưởng Hồ Chí Minh; có niềm tin sâu sắc vào lí tưởng đào tạo thế hệ trẻ, yêu nghề, gắn bó trọn vẹn với sự nghiệp trồng người.</li>
              <li><strong>Tình cảm nghề nghiệp trong sáng, cao thượng:</strong> Trong đó <strong>phẩm chất tình cảm quan trọng nhất, cốt lõi nhất là LÒNG YÊU NGƯỜI, đặc biệt là lòng yêu thương học sinh</strong> (yêu thương đi liền với tôn trọng, công bằng, bao dung và đặt yêu cầu nghiêm túc vì sự tiến bộ của trò).</li>
              <li><strong>Các phẩm chất đạo đức – ý chí đặc thù của lao động sư phạm:</strong> Tính gương mẫu về lối sống; tinh thần trách nhiệm cao, tận tụy, kiên trì, tự chủ kiềm chế cảm xúc; tính kỉ luật, trung thực, khiêm tốn học hỏi và tác phong làm việc khoa học.</li>
            </ul>

            <h4>2. Hệ thống 5 Nhóm năng lực nghề nghiệp của Giáo viên phổ thông (Giáo trình tr. 21)</h4>
            <p>Giáo trình Giáo dục học (ĐHSP TP.HCM, 2023, tr. 21) xác lập đầy đủ <strong>05 nhóm năng lực nghề nghiệp</strong> với <strong>19 kĩ năng thành phần</strong> mà mọi sinh viên sư phạm phải nắm chắc (đề thi rất hay hỏi chi tiết từng nhóm):</p>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Nhóm năng lực nghề nghiệp</th>
                    <th>Các năng lực / kĩ năng thành phần cụ thể (Chuẩn giáo trình tr. 21)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Năng lực tìm hiểu và nắm vững đặc điểm học sinh</strong></td>
                    <td>(1) Tìm hiểu đặc điểm tâm – sinh lí lứa tuổi &amp; cá nhân HS; (2) Nhận diện nhu cầu, sở trường, hoàn cảnh sống, khó khăn của HS; (3) Phân tích đặc điểm tập thể lớp; (4) Dự báo xu hướng phát triển nhân cách của người học.</td>
                  </tr>
                  <tr>
                    <td><strong>2. Năng lực tổ chức dạy học và giáo dục</strong></td>
                    <td>(1) Xây dựng kế hoạch dạy học và giáo dục theo hướng phát triển phẩm chất, năng lực; (2) Vận dụng sáng tạo các phương pháp, kĩ thuật, hình thức tổ chức dạy học và HĐGD; (3) Kiểm tra, đánh giá vì sự tiến bộ của học sinh.</td>
                  </tr>
                  <tr>
                    <td><strong>3. Năng lực nghiên cứu khoa học sư phạm ứng dụng ★</strong></td>
                    <td>(1) Phát hiện vấn đề nảy sinh từ thực tiễn dạy học – giáo dục ở trường phổ thông; (2) Lập đề cương nghiên cứu; (3) Tổ chức triển khai giải pháp tác động/thực nghiệm; (4) Trình bày báo cáo, công bố và ứng dụng kết quả để cải tiến chất lượng sư phạm. <em>(Bẫy thi: tuyệt đối KHÔNG phải “NCKH tự nhiên / xã hội cơ bản”!).</em></td>
                  </tr>
                  <tr>
                    <td><strong>4. Năng lực hoạt động xã hội</strong></td>
                    <td>(1) Giao tiếp sư phạm chuẩn mực, thuyết phục; (2) Phối hợp các lực lượng giáo dục trong và ngoài nhà trường (cha mẹ HS, đoàn thể, cộng đồng); (3) Tham vấn, tư vấn tâm lí, hướng nghiệp và hỗ trợ HS; (4) Xử lí hiệu quả các tình huống sư phạm.</td>
                  </tr>
                  <tr>
                    <td><strong>5. Năng lực tự học, tự bồi dưỡng, phát triển bản thân</strong></td>
                    <td>(1) Thích ứng linh hoạt với sự đổi mới chương trình và bối cảnh xã hội; (2) Tự học, tự bồi dưỡng nâng cao chuyên môn nghiệp vụ suốt đời; (3) Rèn luyện kĩ năng sống, quản trị bản thân; (4) Sử dụng ngoại ngữ (hoặc tiếng dân tộc) và ứng dụng CNTT, học liệu số.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4>3. Trình độ chuẩn được đào tạo & Chuẩn nghề nghiệp Giáo viên cơ sở GDPT (Mục 1.2.2, tr. 22–24)</h4>
            <div class="theory-law-box">
              <strong>Trình độ chuẩn được đào tạo (Khoản 1 Điều 72 Luật GD 2019; TT 28/2020 &amp; TT 32/2020):</strong><br/>
              Giáo viên <strong>Tiểu học, THCS và THPT</strong> đều phải <strong>có bằng cử nhân thuộc ngành đào tạo giáo viên trở lên</strong> (trường hợp môn học chưa đủ giáo viên có bằng cử nhân ngành đào tạo giáo viên thì phải có <strong>bằng cử nhân chuyên ngành phù hợp và có chứng chỉ bồi dưỡng nghiệp vụ sư phạm</strong>). <em>(Lưu ý: giáo viên mầm non có chuẩn từ bằng cao đẳng sư phạm trở lên).</em>
            </div>

            <p>Theo <strong>Thông tư số 20/2018/TT-BGDĐT</strong> (ngày 22/8/2018), Chuẩn nghề nghiệp giáo viên cơ sở giáo dục phổ thông gồm <strong>05 Tiêu chuẩn và 15 Tiêu chí</strong>, mỗi tiêu chí được đánh giá theo <strong>03 mức: Đạt – Khá – Tốt</strong> (giáo viên tự đánh giá theo chu kì 01 năm/lần; người đứng đầu cơ sở GDPT tổ chức đánh giá theo chu kì 02 năm/lần):</p>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>5 Tiêu chuẩn (TT 20/2018/TT-BGDĐT)</th>
                    <th>Nguyên văn toàn bộ 15 Tiêu chí (Rất hay hỏi ghép tiêu chí vào tiêu chuẩn)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Tiêu chuẩn 1: Phẩm chất nhà giáo</strong> <em>(2 tiêu chí)</em></td>
                    <td><strong>Tiêu chí 1:</strong> Đạo đức nhà giáo • <strong>Tiêu chí 2:</strong> Phong cách nhà giáo.</td>
                  </tr>
                  <tr>
                    <td><strong>Tiêu chuẩn 2: Phát triển chuyên môn, nghiệp vụ</strong> <em>(5 tiêu chí)</em></td>
                    <td><strong>Tiêu chí 3:</strong> Phát triển chuyên môn bản thân • <strong>Tiêu chí 4:</strong> Xây dựng kế hoạch dạy học và giáo dục theo hướng phát triển phẩm chất, năng lực HS • <strong>Tiêu chí 5:</strong> Sử dụng phương pháp dạy học và giáo dục theo hướng phát triển phẩm chất, năng lực HS • <strong>Tiêu chí 6:</strong> Kiểm tra, đánh giá theo hướng phát triển phẩm chất, năng lực HS • <strong>Tiêu chí 7:</strong> Tư vấn và hỗ trợ học sinh.</td>
                  </tr>
                  <tr>
                    <td><strong>Tiêu chuẩn 3: Xây dựng môi trường giáo dục</strong> <em>(3 tiêu chí)</em></td>
                    <td><strong>Tiêu chí 8:</strong> Xây dựng văn hóa nhà trường • <strong>Tiêu chí 9:</strong> Thực hiện quyền dân chủ trong nhà trường • <strong>Tiêu chí 10:</strong> Thực hiện và xây dựng trường học an toàn, phòng chống bạo lực học đường.</td>
                  </tr>
                  <tr>
                    <td><strong>Tiêu chuẩn 4: Phát triển mối quan hệ giữa nhà trường, gia đình và xã hội</strong> <em>(3 tiêu chí)</em></td>
                    <td><strong>Tiêu chí 11:</strong> Tạo dựng mối quan hệ hợp tác với cha mẹ hoặc người giám hộ của HS và các bên liên quan • <strong>Tiêu chí 12:</strong> Phối hợp giữa nhà trường, gia đình, xã hội để thực hiện hoạt động dạy học cho HS • <strong>Tiêu chí 13:</strong> Phối hợp giữa nhà trường, gia đình, xã hội để thực hiện giáo dục đạo đức, lối sống cho HS.</td>
                  </tr>
                  <tr>
                    <td><strong>Tiêu chuẩn 5: Sử dụng ngoại ngữ hoặc tiếng dân tộc, ứng dụng CNTT, khai thác và sử dụng thiết bị công nghệ trong dạy học, giáo dục</strong> <em>(2 tiêu chí)</em></td>
                    <td><strong>Tiêu chí 14:</strong> Sử dụng ngoại ngữ hoặc tiếng dân tộc • <strong>Tiêu chí 15:</strong> Ứng dụng công nghệ thông tin, khai thác và sử dụng thiết bị công nghệ trong dạy học, giáo dục.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "Hạt nhân tình cảm nghề giáo", body: "LÒNG YÊU NGƯỜI — đặc biệt là lòng yêu thương học sinh kết hợp sự tôn trọng và yêu cầu hợp lí." },
            { title: "Trình độ chuẩn GV phổ thông", body: "Cả 3 cấp Tiểu học, THCS, THPT đều yêu cầu bằng CỬ NHÂN ngành đào tạo GV trở lên (hoặc cử nhân chuyên ngành phù hợp + chứng chỉ bồi dưỡng NVSP)." },
            { title: "Cấu trúc TT 20/2018 (2–5–3–3–2)", body: "5 Tiêu chuẩn • 15 Tiêu chí (TC1: 2; TC2: 5; TC3: 3; TC4: 3; TC5: 2) • 3 mức xếp loại: Đạt – Khá – Tốt." },
            { title: "Bẫy Năng lực nghiên cứu", body: "GV phổ thông cần năng lực “Nghiên cứu khoa học sư phạm ứng dụng” (4 kĩ năng từ phát hiện vấn đề thực tiễn đến ứng dụng cải tiến)." }
          ],
          workedExample: {
            title: "Định vị chính xác Tiêu chí trong 5 Tiêu chuẩn của Thông tư 20/2018/TT-BGDĐT",
            problem: "Đề bài hỏi: “Tiêu chí ‘Tư vấn và hỗ trợ học sinh’ và tiêu chí ‘Thực hiện quyền dân chủ trong nhà trường’ lần lượt thuộc những tiêu chuẩn nào trong Chuẩn nghề nghiệp giáo viên cơ sở GDPT (TT 20/2018)?”.",
            steps: [
              "<strong>Bước 1 — Nhớ công thức phân bổ 15 tiêu chí (2 – 5 – 3 – 3 – 2):</strong> TC1 Phẩm chất (1–2); TC2 Chuyên môn nghiệp vụ (3–7); TC3 Môi trường giáo dục (8–10); TC4 Quan hệ NT–GĐ–XH (11–13); TC5 Ngoại ngữ &amp; CNTT (14–15).",
              "<strong>Bước 2 — Xác định ‘Tư vấn và hỗ trợ học sinh’:</strong> Đây là Tiêu chí số 7 — mắt xích nghiệp vụ trực tiếp hỗ trợ người học bên cạnh lập kế hoạch, PPDH và KTĐG → thuộc <strong>Tiêu chuẩn 2 (Phát triển chuyên môn, nghiệp vụ)</strong>.",
              "<strong>Bước 3 — Xác định ‘Thực hiện quyền dân chủ trong nhà trường’:</strong> Đây là Tiêu chí số 9 (cùng nhóm với Văn hóa nhà trường [TC8] và Trường học an toàn, phòng chống bạo lực [TC10]) → thuộc <strong>Tiêu chuẩn 3 (Xây dựng môi trường giáo dục)</strong>."
            ],
            answer: "“Tư vấn và hỗ trợ học sinh” thuộc Tiêu chuẩn 2; “Thực hiện quyền dân chủ trong nhà trường” thuộc Tiêu chuẩn 3."
          }
        },

        {
          id: "1.4",
          title: "1.4. Phát triển nghề nghiệp giáo viên phổ thông (Mục 1.2.3)",
          contentHtml: `
            <h4>1. Khái niệm và tính tất yếu của phát triển nghề nghiệp giáo viên (Giáo trình tr. 24–25)</h4>
            <p><strong>Phát triển nghề nghiệp giáo viên (Teacher Professional Development)</strong> là quá trình học tập, rèn luyện, tích lũy và làm mới liên tục hệ thống phẩm chất, tri thức, kĩ năng chuyên môn – nghiệp vụ của người giáo viên trong suốt cuộc đời hành nghề nhằm đáp ứng ngày càng tốt hơn nhu cầu học tập của học sinh.</p>
            <ul>
              <li><strong>Hai yêu cầu bức thiết hiện nay:</strong> (1) Đáp ứng yêu cầu đổi mới căn bản, toàn diện của Chương trình GDPT 2018 chuyển từ truyền thụ kiến thức sang phát triển phẩm chất và năng lực người học; (2) Bắt kịp sự bùng nổ tri thức khoa học – công nghệ, chuyển đổi số và hội nhập chuẩn giáo dục khu vực, quốc tế.</li>
              <li><strong>Phân loại theo OECD (2009):</strong> Phát triển nghề nghiệp giáo viên không chỉ giới hạn ở các khóa đào tạo có cấp bằng/chứng chỉ mà bao gồm hai kênh bổ trợ nhau:
                <ul>
                  <li><strong>Hoạt động chính thức (Formal):</strong> Các khóa bồi dưỡng thường xuyên theo mô-đun, hội nghị, hội thảo khoa học, chương trình đào tạo nâng chuẩn được tổ chức có kế hoạch, cấu trúc rõ ràng.</li>
                  <li><strong>Hoạt động không chính thức (Informal):</strong> Thảo luận chuyên môn hằng ngày với đồng nghiệp, tự đọc sách báo và công trình nghiên cứu, tự nguyện dự giờ – quan sát đồng nghiệp giảng dạy và tự suy ngẫm (phản tư) sau mỗi tiết dạy.</li>
                </ul>
              </li>
            </ul>

            <h4>2. Năm định hướng và hình thức phát triển nghề nghiệp cốt lõi (Giáo trình tr. 24–27)</h4>
            <ol class="step-pill-list">
              <li>
                <strong>a) Tự định hướng, tự học và tự bồi dưỡng (khâu nền tảng nhất):</strong> Giáo viên chủ động tự đánh giá năng lực bản thân đối chiếu với <em>Chuẩn nghề nghiệp giáo viên (TT 20/2018)</em> → nhận diện rõ điểm mạnh và khoảng trống năng lực → xây dựng kế hoạch tự bồi dưỡng cá nhân hằng năm và kiên trì thực hiện, tự phản tư rút kinh nghiệm.
              </li>
              <li>
                <strong>b) Sinh hoạt chuyên môn tại tổ, nhóm chuyên môn (hình thức trực tiếp và bền vững nhất tại trường):</strong> Đổi mới từ dự giờ “bắt lỗi, chấm điểm giáo viên” sang <strong>sinh hoạt chuyên môn theo nghiên cứu bài học (Lesson Study)</strong> và sinh hoạt theo chuyên đề: cùng thiết kế bài học → dạy minh họa và <strong>tập trung quan sát, phân tích hoạt động học thực tế của học sinh</strong> → cùng suy ngẫm điều chỉnh, xây dựng <em>cộng đồng học tập chuyên môn (Professional Learning Community)</em> (Bautista &amp; Ortega-Ruiz, 2015).
              </li>
              <li>
                <strong>c) Tham gia các chương trình bồi dưỡng, tập huấn thường xuyên:</strong> Hoàn thành đầy đủ các mô-đun bồi dưỡng thường xuyên của Bộ/Sở GD&amp;ĐT về chương trình mới, phương pháp dạy học tích cực, kiểm tra đánh giá theo định hướng năng lực và tham vấn học đường.
              </li>
              <li>
                <strong>d) Kết nối, hợp tác, chia sẻ và hỗ trợ đồng nghiệp:</strong> Tham gia mô hình cố vấn – dẫn dắt nghề nghiệp (<em>mentoring &amp; coaching</em>) giữa giáo viên cốt cán giàu kinh nghiệm với giáo viên trẻ tập sự; kết nối mạng lưới giáo viên cùng môn hoặc liên môn giữa các trường.
              </li>
              <li>
                <strong>e) Ứng dụng công nghệ thông tin và khai thác học liệu số:</strong> Làm chủ hệ thống quản lí học tập trực tuyến (LMS), tập huấn qua mạng (TEMIS), thiết kế giáo trình/bài giảng điện tử, sách giáo khoa điện tử, phần mềm thí nghiệm ảo – mô phỏng và công cụ số hỗ trợ cá nhân hóa việc học.
              </li>
            </ol>

            <h4>3. Bản lĩnh kiểm soát cảm xúc và văn hóa ứng xử sư phạm trong rèn luyện nghề</h4>
            <p>Phát triển nghề nghiệp luôn gắn liền với tu dưỡng phong cách và giao tiếp sư phạm hằng ngày: giữ thái độ cầu thị khi đồng nghiệp góp ý; khi lỡ nhầm lẫn kiến thức trên lớp thì <strong>trung thực nhận trách nhiệm, đính chính khoa học và biểu dương tinh thần phản biện của học sinh</strong>; tuyệt đối không dùng lời lẽ mỉa mai, ngữ điệu đe dọa hay xúc phạm danh dự học sinh.</p>
          `,
          concepts: [
            { title: "Phân loại OECD (2009)", body: "Gồm cả kênh CHÍNH THỨC (tập huấn, hội thảo có cấu trúc) và KHÔNG CHÍNH THỨC (thảo luận đồng nghiệp, tự đọc nghiên cứu, quan sát tiết dạy)." },
            { title: "5 định hướng phát triển nghề", body: "1. Tự bồi dưỡng theo Chuẩn • 2. Sinh hoạt tổ/nhóm chuyên môn • 3. Tập huấn thường xuyên • 4. Kết nối, cố vấn đồng nghiệp • 5. Ứng dụng CNTT & học liệu số." },
            { title: "Nghiên cứu bài học (Lesson Study)", body: "Trọng tâm dự giờ mới là quan sát thái độ, khó khăn và kết quả HỌC của học sinh để cải tiến bài dạy, không phải săm soi bắt lỗi người dạy." },
            { title: "Ứng xử khi gặp sai sót chuyên môn", body: "Cầu thị, trung thực đính chính kiến thức và khen ngợi học sinh phát hiện — cách giữ uy tín sư phạm bền vững nhất." }
          ],
          workedExample: {
            title: "Xử lí tình huống học sinh phát hiện giáo viên nhầm số liệu trên bảng",
            problem: "Đang giảng bài cho lớp 11, một học sinh giơ tay chỉ ra thầy giáo vừa ghi nhầm mốc năm ban hành Nghị quyết trên bảng. Nếu là người giáo viên có văn hóa sư phạm chuyên nghiệp, thầy nên xử lí thế nào?",
            steps: [
              "<strong>Bước 1 — Bình tĩnh và kiểm chứng ngay dữ kiện:</strong> Tuyệt đối không tự ái, không lấp liếm nói “thầy cố tình viết sai để thử lớp” (học sinh THPT nhận ra sự thiếu trung thực ngay và sẽ giảm kính trọng).",
              "<strong>Bước 2 — Khen ngợi tinh thần tập trung và tư duy phản biện của học sinh:</strong> Cảm ơn và biểu dương em trước lớp vì đã lắng nghe chủ động, nắm bài chắc.",
              "<strong>Bước 3 — Trung thực đính chính thông tin chuẩn xác lên bảng:</strong> Sửa lại mốc năm đúng, nhấn mạnh để cả lớp ghi nhớ chính xác và tự rút kinh nghiệm trong khâu chuẩn bị bài."
            ],
            answer: "Thẳng thắn ghi nhận, khen ngợi học sinh phát hiện đúng và đính chính kiến thức chuẩn xác ngay trên bảng."
          }
        }
      ]
    },

    // =========================================================================
    // CHƯƠNG 2: NHỮNG VẤN ĐỀ CHUNG CỦA GIÁO DỤC HỌC (Giáo trình tr. 29 – 58)
    // =========================================================================
    {
      id: 2,
      code: "Chương 2",
      shortTitle: "Những vấn đề chung của GDH",
      title: "Những vấn đề chung của Giáo dục học",
      subtitle: "Giáo trình tr. 29–58 • Hiện tượng xã hội đặc biệt & vai trò đối với xã hội – cá nhân (2.1), Khoa học Giáo dục học (2.2), Mục đích & Nguyên lí giáo dục (2.3)",
      examWeight: "Mật độ câu hỏi trắc nghiệm cao nhất: 4 tính chất, 3 chức năng XH, 4 yếu tố nhân cách, 6 thành tố, 3 nhóm PPNC & Nguyên lí GD",
      relatedVisualizer: "properties",
      overview:
        "Chương 2 giải quyết những vấn đề lí luận nền tảng nhất của Giáo dục học theo đúng 3 trụ cột trong Giáo trình ĐHSP TP.HCM (2023): (2.1) Giáo dục là một hiện tượng xã hội đặc biệt — bản chất truyền thụ và lĩnh hội kinh nghiệm lịch sử – xã hội, 4 tính chất cơ bản, 3 chức năng xã hội và vai trò chủ đạo của giáo dục trong 4 yếu tố phát triển nhân cách cá nhân; (2.2) Giáo dục học là một khoa học độc lập — lịch sử tách khỏi Triết học gắn với J.A. Cômenxki, 5 tiêu chuẩn khoa học, đối tượng nghiên cứu (6 thành tố HĐGD), 7 nhiệm vụ và 3 nhóm phương pháp nghiên cứu; (2.3) Mục đích, mục tiêu giáo dục trên 2 bình diện xã hội – cá nhân (kèm cấu trúc 4 tầng của 'Tài') và 3 nội dung Nguyên lí giáo dục Việt Nam.",
      mindset: {
        approach: [
          "Phân biệt cực nhanh Tính xã hội – lịch sử và Tính giai cấp: nếu tình huống chỉ nói giáo dục biến đổi, cải cách theo trình độ kinh tế – xã hội từng thời kì ('không nhất thành bất biến') → chọn TÍNH XÃ HỘI – LỊCH SỬ; nếu tình huống nhắc tới lợi ích giai cấp thống trị, công cụ cai trị/chuyên chính, độc quyền trường học, ép học chữ Hán/chữ Pháp để nô dịch → chọn ngay TÍNH GIAI CẤP.",
          "Với 3 chức năng xã hội của giáo dục, hãy nhìn vào ĐÍCH TÁC ĐỘNG trực tiếp: tạo nguồn nhân lực, tăng năng suất lao động, chất lượng sản phẩm, GDP → KINH TẾ – SẢN XUẤT; tuyên truyền hệ tư tưởng, đường lối Đảng, Mác – Lênin, tư tưởng Hồ Chí Minh (Điều 3) → CHÍNH TRỊ – TƯ TƯỞNG; xóa mù chữ (Bình dân học vụ 1945), nâng cao dân trí, giữ gìn phong tục/văn hóa, thu hẹp khoảng cách tầng lớp xã hội → VĂN HÓA – XÃ HỘI.",
          "Với 4 yếu tố phát triển nhân cách (Mục 2.1.3b, tr. 38–41), khóa chặt 4 từ khóa bất biến: Bẩm sinh – di truyền = TIỀN ĐỀ vật chất; Môi trường = ĐIỀU KIỆN; Giáo dục = CHỦ ĐẠO; Hoạt động & giao tiếp cá nhân = QUYẾT ĐỊNH TRỰC TIẾP."
        ],
        examTips: [
          "Mục đích giáo dục (vĩ mô, tổng quát) luôn BAO HÀM mục tiêu giáo dục (vi mô, cụ thể từng bậc/cấp/môn/bài). Bất kỳ đáp án nào viết 'mục tiêu bao hàm mục đích' đều loại ngay.",
          "Khi hỏi mục đích GDVN trên BÌNH DIỆN XÃ HỘI: chỉ gồm 3 nhiệm vụ 'Nâng cao dân trí (chiều rộng) – Đào tạo nhân lực (kinh tế) – Bồi dưỡng nhân tài (chiều sâu)'. Phương án 'Giáo dục phẩm chất / phát triển năng lực cá nhân' thuộc BÌNH DIỆN CÁ NHÂN!",
          "Định nghĩa 'Dân trí' chuẩn giáo trình trang 50 bắt buộc có cụm từ giới hạn lịch sử: 'trong từng thời kỳ lịch sử nhất định'. Và cấu trúc 4 tầng của chữ 'Tài' (trang 51) đi từ thấp lên cao: Khiếu (năng khiếu) → Năng lực → Tài năng → Thiên tài."
        ],
        commonTraps: [
          { trap: "Tưởng rằng nền giáo dục XHCN Việt Nam bình đẳng, dân chủ nên KHÔNG còn mang tính giai cấp", fix: "Mọi nền giáo dục trong xã hội có giai cấp đều mang tính giai cấp. Giáo dục XHCN Việt Nam vẫn mang tính giai cấp (phục vụ lợi ích giai cấp công nhân và nhân dân lao động), nhưng khác bản chất ở chỗ dân chủ, bình đẳng, nhân đạo sâu sắc." },
          { trap: "Nhầm Giáo dục giữ vai trò 'quyết định' hoặc 'vạn năng' đối với sự phát triển nhân cách", fix: "Giáo dục giữ vai trò CHỦ ĐẠO (không phải vạn năng — phê phán Thuyết duy cảm); yếu tố giữ vai trò QUYẾT ĐỊNH TRỰC TIẾP là Hoạt động và giao tiếp tích cực của chính cá nhân." },
          { trap: "Chọn 'Tiêu chí giáo dục' là một trong các thành tố cấu trúc của quá trình giáo dục", fix: "6 thành tố chuẩn gồm: Mục đích/mục tiêu, Chủ thể GD, Đối tượng GD, Nội dung GD, Phương pháp–Hình thức–Phương tiện GD, và Kết quả GD (đặt trong môi trường trong & ngoài). 'Tiêu chí giáo dục' là phương án nhiễu!" },
          { trap: "Nhầm lẫn giữa 'Học đi đôi với hành' và 'Lí luận gắn liền với thực tiễn' trong Nguyên lí giáo dục", fix: "Học đi đôi với hành nhấn mạnh cặp Nhận thức tri thức ↔ Luyện tập thao tác hình thành kĩ năng, kĩ xảo; còn Lí luận gắn với thực tiễn nhấn mạnh cặp Khái quát lí thuyết khoa học ↔ Liên hệ, giải thích và giải quyết các vấn đề của đời sống kinh tế – xã hội." }
        ]
      },
      sections: [
        {
          id: "2.1",
          title: "2.1. Bản chất của Giáo dục & 4 Tính chất cơ bản (Mục 2.1.1 – 2.1.2)",
          contentHtml: `
            <h4>1. Giáo dục là một hiện tượng xã hội đặc biệt — Bản chất “Di sản xã hội” (Giáo trình tr. 29–31)</h4>
            <p>Trong quá trình lao động và giao tiếp bằng ngôn ngữ, con người không chỉ thích nghi với tự nhiên mà còn cải tạo tự nhiên, tích lũy nên kho tàng <strong>kinh nghiệm lịch sử – xã hội</strong> đồ sộ (tri thức khoa học, kĩ năng lao động, chuẩn mực đạo đức, giá trị thẩm mĩ, lối sống). Khác hẳn với loài vật chỉ lưu giữ bản năng qua cơ chế <em>di truyền sinh học (mã gen)</em>, những kinh nghiệm xã hội của loài người nằm ngoài gen — muốn xã hội không bị đứt gãy mà ngày càng văn minh, thế hệ trước tất yếu phải truyền lại cho thế hệ sau.</p>
            <div class="theory-law-box">
              <strong>Kết luận về bản chất của giáo dục:</strong><br/>
              Giáo dục là hiện tượng xã hội <strong>đặc biệt chỉ có ở xã hội loài người</strong>, bản chất là <strong>quá trình truyền thụ (của thế hệ trước) và lĩnh hội có chọn lọc, sáng tạo (của thế hệ sau) hệ thống kinh nghiệm lịch sử – xã hội</strong> nhằm chuẩn bị cho thế hệ trẻ tham gia đời sống xã hội và lao động sản xuất. Quá trình ấy vừa thực hiện sự <strong>xã hội hóa cá nhân</strong>, vừa thúc đẩy sự <strong>cá nhân hóa</strong> và làm giàu thêm văn hóa nhân loại (tính kế thừa phát triển: từ mô hình nguyên tử Rutherford đến Niels Bohr...).
            </div>
            <p>Về mặt lịch sử, giáo dục phát triển từ trình độ <strong>tự phát</strong> (trẻ học trực tiếp qua bắt chước người lớn trong lao động săn bắt, hái lượm thời nguyên thủy) sang trình độ <strong>tự giác, có mục đích, có kế hoạch, có chương trình và thiết chế chuyên biệt (nhà trường)</strong>.</p>

            <h4>2. Phân tích chuyên sâu 4 tính chất cơ bản của giáo dục (Mục 2.1.2, tr. 31–35)</h4>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Tính chất</th>
                    <th>Luận giải bản chất học thuật (Giáo trình tr. 31–35)</th>
                    <th>Dấu hiệu nhận diện &amp; Ý nghĩa sư phạm</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Tính phổ biến và vĩnh hằng</strong></td>
                    <td>Giáo dục xuất hiện ngay khi xã hội loài người hình thành, tồn tại ở mọi không gian, mọi dân tộc, mọi chế độ xã hội và <strong>chỉ mất đi khi xã hội loài người không còn tồn tại</strong>.</td>
                    <td>Chế độ chính trị hay phương thức sản xuất có thể thay đổi, nhưng hoạt động truyền thụ kinh nghiệm giữa các thế hệ là bất diệt (vĩnh hằng).</td>
                  </tr>
                  <tr>
                    <td><strong>2. Tính nhân văn</strong></td>
                    <td>Giáo dục luôn lấy con người làm gốc, hướng con người tới các giá trị <strong>Chân – Thiện – Mĩ</strong> (cái đúng, cái tốt, cái đẹp), đánh thức tiềm năng tích cực, lòng nhân ái và phẩm giá con người.</td>
                    <td>Kết hợp hài hòa giữa <strong>giá trị nhân văn chung của nhân loại</strong> (hòa bình, quyền trẻ em, khoan dung) với <strong>bản sắc văn hóa truyền thống dân tộc</strong>.</td>
                  </tr>
                  <tr>
                    <td><strong>3. Tính xã hội – lịch sử</strong></td>
                    <td>Ở mỗi giai đoạn lịch sử khác nhau, trình độ phát triển kinh tế, khoa học – công nghệ và chế độ chính trị sẽ quy định mục đích, nội dung, phương pháp và tổ chức nhà trường tương ứng. Lịch sử nhân loại trải qua <strong>05 nền giáo dục</strong> tương ứng 5 hình thái KT–XH: <em>Công xã nguyên thủy → Chiếm hữu nô lệ → Phong kiến → Tư bản chủ nghĩa → Xã hội chủ nghĩa</em>.</td>
                    <td>Giáo dục <strong>“không nhất thành bất biến”</strong>: đổi mới, cải cách giáo dục là quy luật tất yếu khách quan; đồng thời <strong>không được sao chép rập khuôn, máy móc</strong> nguyên bản mô hình giáo dục nước ngoài áp đặt vào Việt Nam.</td>
                  </tr>
                  <tr>
                    <td><strong>4. Tính giai cấp ★</strong></td>
                    <td>Trong xã hội có giai cấp, giai cấp nắm quyền thống trị về kinh tế và chính trị luôn nắm lấy giáo dục làm <strong>công cụ chuyên chính, phương thức và trận địa đấu tranh giai cấp</strong> để duy trì trật tự và hệ tư tưởng của mình. Tính giai cấp trả lời 4 câu hỏi: <em>Giáo dục cho ai? Nhằm mục đích gì? Giáo dục cái gì? Giáo dục ở đâu/như thế nào?</em></td>
                    <td>Biểu hiện <strong>tập trung nhất ở MỤC ĐÍCH GIÁO DỤC</strong>. Trong XH có giai cấp đối kháng (nô lệ, phong kiến, thuộc địa): đặc quyền bất bình đẳng, chia rẽ lao động trí óc với chân tay. Trong XH XHCN Việt Nam: vẫn mang tính giai cấp (lợi ích giai cấp công nhân &amp; nhân dân lao động) nhưng <strong>dân chủ, bình đẳng cơ hội học tập và nhân đạo sâu sắc</strong>.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "Di sản xã hội ≠ Di truyền sinh học", body: "Động vật truyền bản năng qua mã gen sinh học; con người truyền kinh nghiệm lịch sử – xã hội ngoài gen thông qua GIÁO DỤC." },
            { title: "5 nền giáo dục trong lịch sử", body: "Công xã nguyên thủy (chưa có giai cấp, bình đẳng tự phát) → Chiếm hữu nô lệ → Phong kiến → Tư bản chủ nghĩa → Xã hội chủ nghĩa." },
            { title: "Ý nghĩa của Tính xã hội – lịch sử", body: "Giáo dục không nhất thành bất biến → Cải cách GD là tất yếu khách quan và không thể sao chép máy móc mô hình nước khác." },
            { title: "Tâm điểm của Tính giai cấp ★", body: "Biểu hiện tập trung nhất ở MỤC ĐÍCH GIÁO DỤC (đào tạo mẫu người phục vụ lợi ích giai cấp và chế độ nào)." }
          ],
          workedExample: {
            title: "Phân biệt Tính xã hội – lịch sử và Tính giai cấp trong đề thi",
            problem: "Tình huống A: “Thời Bắc thuộc, chính quyền đô hộ mở một số trường dạy chữ Hán nhằm đào tạo tầng lớp quan lại tay sai phục vụ bộ máy cai trị”. Tình huống B: “Bước sang thời đại Cách mạng công nghiệp 4.0, Việt Nam ban hành CT GDPT 2018 chú trọng năng lực tin học, ngoại ngữ và giải quyết vấn đề”. Mỗi tình huống thể hiện tính chất nào?",
            steps: [
              "<strong>Phân tích Tình huống A:</strong> Có từ khóa <em>“chính quyền đô hộ”, “đào tạo tay sai phục vụ bộ máy cai trị”</em> — giáo dục bị sử dụng làm công cụ thống trị chính trị và đồng hóa văn hóa → <strong>Tính giai cấp</strong>.",
              "<strong>Phân tích Tình huống B:</strong> Nhấn mạnh sự biến đổi của chương trình giáo dục để thích ứng với bước tiến mới của lực lượng sản xuất và khoa học – công nghệ (CMCN 4.0) → <strong>Tính xã hội – lịch sử</strong>."
            ],
            answer: "Tình huống A: Tính giai cấp của giáo dục • Tình huống B: Tính xã hội – lịch sử của giáo dục."
          }
        },

        {
          id: "2.2",
          title: "2.2. Vai trò của Giáo dục đối với Xã hội & Sự phát triển nhân cách cá nhân (Mục 2.1.3)",
          contentHtml: `
            <h4>1. Vai trò của giáo dục đối với sự phát triển xã hội — 3 Chức năng xã hội (Giáo trình tr. 35–38)</h4>
            <ul>
              <li><strong>(1) Chức năng kinh tế – sản xuất:</strong>
                <ul>
                  <li>Giáo dục <strong>tái sản xuất sức lao động xã hội</strong>: đào tạo mới và đào tạo lại đội ngũ nhân lực có trình độ chuyên môn, tay nghề cao thay thế sức lao động đã hao mòn, già cỗi.</li>
                  <li>Trong các nguồn vốn phát triển (tài nguyên, tài chính, công nghệ, nhân lực), <strong>nguồn vốn con người (vốn nhân lực) giữ vai trò chủ thể</strong> quyết định hiệu quả khai thác mọi nguồn vốn còn lại.</li>
                  <li>Nâng cao năng suất lao động, chất lượng sản phẩm, tạo ra nhiều <em>“sản phẩm thặng dư”</em> và đóng góp trực tiếp vào tăng trưởng GDP. Do chu kì đào tạo con người kéo dài, <strong>đầu tư cho giáo dục là đầu tư phát triển và giáo dục phải đi trước một bước</strong> so với phát triển kinh tế – xã hội.</li>
                </ul>
              </li>
              <li><strong>(2) Chức năng chính trị – tư tưởng:</strong>
                <ul>
                  <li>Giáo dục truyền bá hệ tư tưởng chính trị, đường lối, chủ trương của Đảng và pháp luật của Nhà nước vào ý thức thế hệ trẻ, tạo sự đồng thuận xã hội và góp phần giữ vững ổn định chính trị.</li>
                  <li><strong>Điều 3 Luật Giáo dục 2019:</strong> <em>“Nền giáo dục Việt Nam là nền giáo dục xã hội chủ nghĩa có tính nhân dân, dân tộc, khoa học, hiện đại, lấy chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh làm nền tảng”</em>.</li>
                </ul>
              </li>
              <li><strong>(3) Chức năng văn hóa – xã hội:</strong>
                <ul>
                  <li>Xóa mù chữ, nâng cao trình độ <strong>dân trí</strong> toàn dân (điển hình là chiến dịch <em>Bình dân học vụ</em> ngay sau Cách mạng tháng Tám 1945 giúp hơn 2,5 triệu đồng bào biết chữ).</li>
                  <li>Bảo tồn, chọn lọc, truyền bá và phát triển các giá trị văn hóa truyền thống dân tộc cùng tinh hoa văn hóa nhân loại — trong đó <strong>dạy học là con đường cơ bản nhất</strong>.</li>
                  <li>Tác động cải biến <strong>cấu trúc xã hội</strong>: nếu giáo dục phong kiến/tư sản đào sâu hố ngăn cách đẳng cấp, thì giáo dục XHCN Việt Nam mở rộng bình đẳng cơ hội học tập (<em>“của dân, do dân, vì dân”</em>), thúc đẩy dịch chuyển xã hội tích cực và làm cho các giai cấp, tầng lớp xã hội ngày càng xích lại gần nhau.</li>
                  <li>Từ <strong>Đại hội Đảng lần thứ VII (năm 1991)</strong> đến Hiến pháp 2013 đều nhất quán khẳng định: <strong>“Phát triển giáo dục và đào tạo là quốc sách hàng đầu”</strong>.</li>
                </ul>
              </li>
            </ul>

            <h4>2. Vai trò của giáo dục đối với sự phát triển nhân cách cá nhân (Mục 2.1.3b, tr. 38–42)</h4>
            <p><strong>Sự phát triển nhân cách</strong> là quá trình biến đổi tổng thể về lượng và chất trên cả 3 phương diện: <em>thể chất, tâm lí (nhận thức – tình cảm – ý chí) và xã hội</em> (vị thế, quan hệ xã hội; nhân cách bắt đầu hình thành từ lứa tuổi mầm non). Trước hết, Giáo dục học Mác – Lênin phê phán hai quan điểm phiến diện trong lịch sử:</p>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>Phê phán Thuyết tiền định (Sinh học hóa):</strong><br/>
                Tuyệt đối hóa yếu tố <em>di truyền bẩm sinh</em>, cho rằng tài năng và đạo đức con người đã được định đoạt sẵn trong gen từ khi lọt lòng, phủ nhận vai trò của môi trường và giáo dục.
              </div>
              <div class="theory-box">
                <strong>Phê phán Thuyết duy cảm &amp; “Giáo dục vạn năng”:</strong><br/>
                Xem trẻ em sinh ra như <em>“tờ giấy trắng” (tabula rasa)</em> thụ động, tuyệt đối hóa hoàn cảnh môi trường hoặc coi giáo dục là “vạn năng” muốn nhào nặn thành ai cũng được, bỏ qua tư chất và tính tích cực cá nhân.
              </div>
            </div>

            <p>Theo quan điểm <strong>duy vật biện chứng</strong>, sự hình thành và phát triển nhân cách chịu sự tác động tổng hợp của <strong>04 yếu tố</strong> với vị trí, vai trò không ngang bằng nhau:</p>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>4 Yếu tố tác động</th>
                    <th>Từ khóa vai trò chuẩn ★</th>
                    <th>Nội dung &amp; giới hạn tác động (Giáo trình tr. 39–41)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Bẩm sinh – di truyền</strong></td>
                    <td><strong>TIỀN ĐỀ vật chất</strong></td>
                    <td>Truyền lại cấu tạo giải phẫu sinh lí, kiểu hoạt động thần kinh, các <em>tư chất</em> và mầm mống năng khiếu. Chỉ tạo khả năng/tiền đề sinh học chứ <strong>không định trước</strong> nhân cách hay phẩm chất đạo đức.</td>
                  </tr>
                  <tr>
                    <td><strong>2. Môi trường</strong> <em>(tự nhiên &amp; xã hội lớn/nhỏ)</em></td>
                    <td><strong>ĐIỀU KIỆN</strong></td>
                    <td>Tạo nguồn tri thức, chuẩn mực và hoàn cảnh thuận lợi hoặc cản trở (<em>“Ở chọn nơi, chơi chọn bạn”</em>). Nhưng con người không tiếp nhận thụ động mà tác động cải tạo lại môi trường.</td>
                  </tr>
                  <tr>
                    <td><strong>3. Hoạt động &amp; giao tiếp cá nhân</strong></td>
                    <td><strong>QUYẾT ĐỊNH TRỰC TIẾP</strong></td>
                    <td>Thông qua học tập, lao động, vui chơi, hoạt động xã hội và giao lưu, cá nhân mới tự mình chuyển hóa kinh nghiệm xã hội bên ngoài thành phẩm chất, năng lực bên trong của bản thân.</td>
                  </tr>
                  <tr>
                    <td><strong>4. Giáo dục</strong> <em>(đặc biệt là GD nhà trường)</em></td>
                    <td><strong>Vai trò CHỦ ĐẠO ★</strong></td>
                    <td>Tác động tự giác, có mục đích, có kế hoạch, có phương pháp khoa học do đội ngũ nhà giáo chuyên trách thực hiện — định hướng và điều tiết cả 3 yếu tố trên (nhưng <strong>không “vạn năng”</strong>).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h5>Hai biểu hiện cụ thể khẳng định vai trò CHỦ ĐẠO của giáo dục (tr. 40–41):</h5>
            <ul>
              <li><strong>Thứ nhất — Định hướng và tổ chức dẫn dắt sự phát triển nhân cách “đi trước đón đầu”:</strong> Giáo dục vạch ra mô hình nhân cách tương lai phù hợp xu thế phát triển gia tốc của xã hội; tác động vào <strong>“vùng phát triển gần” (L.X. Vưgốtxki)</strong> bằng các yêu cầu cao hơn vừa sức với mức hiện tại để kéo sự phát triển đi lên.</li>
              <li><strong>Thứ hai — Can thiệp, điều chỉnh và phối hợp các yếu tố khác theo hướng tích cực:</strong>
                <ul>
                  <li><em>Đối với bẩm sinh – di truyền:</em> Phát hiện sớm tư chất, năng khiếu để bồi dưỡng kịp thời; đồng thời tổ chức giáo dục đặc biệt/phục hồi chức năng giúp người khuyết tật bù đắp khiếm khuyết cơ thể (như thầy Nguyễn Ngọc Ký, chữ nổi Braille).</li>
                  <li><em>Đối với môi trường:</em> Chọn lọc, phát huy tác động tốt của môi trường; liên kết gia đình – nhà trường – xã hội cải tạo môi trường vi mô, phòng ngừa và gột rửa các ảnh hưởng độc hại.</li>
                  <li><em>Đối với hoạt động cá nhân:</em> Tổ chức các hoạt động chủ đạo phù hợp từng lứa tuổi, hình thành ở người học <strong>năng lực tự học, tự giáo dục</strong> và <em>“sức đề kháng tinh thần”</em> trước cám dỗ tiêu cực, sửa chữa các hành vi lệch chuẩn (giáo dục lại).</li>
                </ul>
              </li>
            </ul>

            <div class="theory-law-box">
              <strong>4 Điều kiện để giáo dục thực sự phát huy được vai trò chủ đạo (Giáo trình tr. 41):</strong><br/>
              (1) Công tác dự báo xu hướng phát triển xã hội và thiết kế mục đích, chương trình giáo dục phải đúng đắn, khoa học; (2) Các yếu tố bẩm sinh – di truyền, môi trường và đặc điểm tâm sinh lí cá nhân phải được tôn trọng và khai thác đồng bộ; (3) Nhà giáo dục phải có phẩm chất và năng lực sư phạm vững vàng; (4) Phải khơi dậy được tính tích cực, tự giác <strong>tự giáo dục</strong> của chính người được giáo dục.
            </div>
          `,
          concepts: [
            { title: "3 Chức năng xã hội của GD", body: "Kinh tế – sản xuất (nhân lực, năng suất, GDP) • Chính trị – tư tưởng (hệ tư tưởng, đường lối) • Văn hóa – xã hội (dân trí, bảo tồn văn hóa, cấu trúc XH)." },
            { title: "4 Từ khóa vàng phát triển nhân cách ★", body: "Di truyền = TIỀN ĐỀ • Môi trường = ĐIỀU KIỆN • Hoạt động cá nhân = QUYẾT ĐỊNH TRỰC TIẾP • Giáo dục = CHỦ ĐẠO." },
            { title: "Vùng phát triển gần (Vưgốtxki)", body: "Giáo dục không theo đuôi sự phát triển mà phải đi trước đón đầu, đưa ra nhiệm vụ vừa sức cao hơn mức hiện có để kéo học sinh phát triển." },
            { title: "Quốc sách hàng đầu (1991)", body: "Đại hội Đảng toàn quốc lần thứ VII (1991) chính thức xác lập: Giáo dục và đào tạo là quốc sách hàng đầu; đầu tư cho GD là đầu tư phát triển." }
          ],
          workedExample: {
            title: "Phân tích vai trò các yếu tố qua trường hợp hai trẻ song sinh cùng trứng",
            problem: "Hai anh em song sinh cùng trứng (có bộ gen di truyền giống hệt nhau), cùng sống trong một gia đình và học chung một trường, nhưng người anh trở thành bác sĩ tận tâm, còn người em lại đam mê hội họa và trở thành họa sĩ thiết kế. Hiện tượng này bác bỏ học thuyết nào và khẳng định vai trò quyết định trực tiếp của yếu tố nào?",
            steps: [
              "<strong>Bước 1 — Bác bỏ Thuyết tiền định:</strong> Cùng bộ gen di truyền bẩm sinh nhưng hai anh em lại hình thành hai xu hướng năng lực và nghề nghiệp khác hẳn nhau → Di truyền chỉ là <em>tiền đề vật chất</em>, không tiền định sẵn nhân cách.",
              "<strong>Bước 2 — Xét yếu tố môi trường &amp; giáo dục:</strong> Dù chung môi trường gia đình và trường học, mỗi người lại tự lựa chọn tham gia các nhóm giao lưu, đọc sách, rèn luyện và theo đuổi đam mê riêng.",
              "<strong>Bước 3 — Chốt yếu tố quyết định trực tiếp:</strong> Chính <strong>hoạt động và giao tiếp cá nhân tự giác, tích cực</strong> của mỗi người đã trực tiếp chuyển hóa các điều kiện bên ngoài thành cấu trúc nhân cách riêng biệt."
            ],
            answer: "Bác bỏ Thuyết tiền định; khẳng định Hoạt động và giao tiếp cá nhân giữ vai trò QUYẾT ĐỊNH TRỰC TIẾP đối với sự phát triển nhân cách."
          }
        },

        {
          id: "2.3",
          title: "2.3. Giáo dục học là một khoa học: Lịch sử, Đối tượng, Nhiệm vụ & Phương pháp nghiên cứu (Mục 2.2)",
          contentHtml: `
            <h4>1. Lịch sử hình thành & 5 Tiêu chuẩn của một khoa học độc lập (Giáo trình tr. 42–44)</h4>
            <ul>
              <li><strong>Giai đoạn tiền khoa học &amp; nằm trong Triết học:</strong> Tri thức giáo dục ban đầu đúc kết trong ca dao, tục ngữ dân gian; sang thời cổ đại nằm hòa lẫn trong các học thuyết Triết học – Đạo đức học của Phương Đông (<strong>Khổng Tử</strong>: <em>“Hữu giáo vô loại”</em>, <em>“Tiên học lễ, hậu học văn”</em>) và Phương Tây (<strong>Socrates</strong> với phép đàm thoại đỡ đẻ tinh thần, <strong>Démocrite, Plato, Aristotle</strong>).</li>
              <li><strong>Bước ngoặt đầu thế kỉ XVII — Tách khỏi Triết học trở thành khoa học độc lập:</strong> Gắn liền với tên tuổi nhà giáo dục vĩ đại người Tiệp Khắc <strong>J.A. Cômenxki (Jan Amos Comenius, 1592–1670)</strong> cùng tác phẩm kinh điển <em>“Phép giảng dạy vĩ đại” (Didactica Magna, 1632)</em> — lần đầu tiên hệ thống hóa lí luận dạy học, các nguyên tắc trực quan – vừa sức, năm học và phát minh <strong>hình thức dạy học theo lớp – bài</strong>.</li>
              <li><strong>Phát triển cận – hiện đại:</strong> Tiếp nối bởi J. Lốccơ (Locke), J.J. Rútxô (Rousseau — giáo dục tự nhiên), Đ. Đidơrô, J.H. Pextalôgi (Pestalozzi), A.F. Đixtecvec, K.D. Usinxki; và đạt bước nhảy vọt về phương pháp luận khoa học từ giữa thế kỉ XIX nhờ <strong>học thuyết Mác – Lênin</strong> (A.X. Macarencô, N.K. Crupxcaia, V.A. Xukhômlinxki...).</li>
            </ul>
            <div class="theory-box">
              <strong>5 Tiêu chuẩn khẳng định Giáo dục học là một khoa học độc lập (tr. 43):</strong> (1) Có <strong>đối tượng nghiên cứu</strong> riêng biệt; (2) Có <strong>nhiệm vụ nghiên cứu</strong> xác định; (3) Có hệ thống <strong>phương pháp nghiên cứu</strong> khoa học chuyên biệt; (4) Có <strong>hệ thống khái niệm, phạm trù, quy luật và lí thuyết</strong> riêng; (5) Kết quả nghiên cứu được <strong>ứng dụng hiệu quả vào thực tiễn</strong> giáo dục.
            </div>

            <h4>2. Hệ thống khái niệm cơ bản & Đối tượng nghiên cứu của Giáo dục học (tr. 44–46)</h4>
            <p><strong>Đối tượng nghiên cứu của Giáo dục học</strong> là <strong>quá trình giáo dục tổng thể (hoạt động giáo dục theo nghĩa rộng)</strong> được tổ chức có mục đích, có kế hoạch trong các thiết chế giáo dục xã hội (trung tâm là nhà trường):</p>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>Giáo dục (nghĩa rộng — Quá trình GD tổng thể):</strong><br/>
                Quá trình tác động toàn diện nhằm hình thành cả phẩm chất lẫn năng lực nhân cách; <strong>bao hàm trong nó 2 quá trình bộ phận</strong> là <em>Quá trình dạy học</em> và <em>Quá trình giáo dục (nghĩa hẹp)</em>.
              </div>
              <div class="theory-box">
                <strong>Phân biệt chức năng trội của 2 quá trình bộ phận:</strong><br/>
                • <strong>Dạy học:</strong> chức năng trội là trang bị hệ thống <em>tri thức khoa học, kĩ năng, kĩ xảo</em> và phát triển năng lực nhận thức, trí tuệ.<br/>
                • <strong>Giáo dục (nghĩa hẹp):</strong> chức năng trội là hình thành <em>ý thức, tình cảm, niềm tin, thái độ và thói quen hành vi đạo đức</em>, lối sống, giá trị văn hóa.
              </div>
            </div>

            <p>Xét theo lí thuyết hệ thống, quá trình giáo dục vận hành gồm <strong>06 thành tố cấu trúc nội tại</strong> đặt trong sự tương tác với <strong>môi trường bên trong</strong> (nhà trường, gia đình) và <strong>môi trường bên ngoài</strong> (kinh tế, chính trị, văn hóa – xã hội, khoa học công nghệ):</p>
            <ol class="step-pill-list">
              <li><strong>1. Mục đích và mục tiêu giáo dục:</strong> Dự kiến trước mô hình nhân cách cần hình thành; chỉ đạo toàn bộ các thành tố còn lại.</li>
              <li><strong>2. Chủ thể giáo dục (Nhà giáo dục):</strong> Đội ngũ giáo viên, tập thể sư phạm giữ vai trò tổ chức, định hướng, điều khiển chủ đạo. <em>(Lưu ý biện chứng: ở cấp độ tương tác, cả nhà giáo dục và người được giáo dục cùng là chủ thể hoạt động).</em></li>
              <li><strong>3. Đối tượng giáo dục (Người được giáo dục):</strong> Cá nhân và tập thể học sinh — mang tính hai mặt độc đáo: <strong>vừa là đối tượng tiếp nhận tác động sư phạm, vừa là chủ thể tự giáo dục</strong>.</li>
              <li><strong>4. Nội dung giáo dục:</strong> Hệ thống kinh nghiệm lịch sử – xã hội được chọn lọc sư phạm thành chương trình, sách giáo khoa, chủ đề giáo dục.</li>
              <li><strong>5. Phương pháp, hình thức tổ chức và phương tiện giáo dục:</strong> Cách thức, quy mô không gian – thời gian và công cụ vật chất/tinh thần để chuyển tải nội dung từ chủ thể đến đối tượng.</li>
              <li><strong>6. Kết quả giáo dục:</strong> Mức độ biến đổi thực tế về phẩm chất và năng lực của người học đối chiếu với mục tiêu đề ra. <em>(Bẫy thi kinh điển: “Tiêu chí giáo dục” KHÔNG phải là một trong 6 thành tố cấu trúc!).</em></li>
            </ol>

            <h4>3. Nhiệm vụ nghiên cứu, Quan hệ liên ngành & 3 Nhóm phương pháp nghiên cứu (tr. 46–48)</h4>
            <ul>
              <li><strong>7 Nhiệm vụ nghiên cứu cơ bản của GDH (tr. 46–47):</strong> (1) Bản chất giáo dục và mối quan hệ giữa GD với KT-XH; (2) Các quy luật của quá trình GD; (3) Cấu trúc và sự vận hành các thành tố HĐGD; (4) Phương pháp luận và phương pháp nghiên cứu KHGD; (5) Giải quyết mâu thuẫn giữa yêu cầu phát triển nhanh quy mô với nâng cao chất lượng khi nguồn lực còn hạn chế; (6) Các vấn đề lí luận &amp; thực tiễn đổi mới GD trong bối cảnh mới; (7) Đổi mới hệ thống GD quốc dân và quản lí giáo dục.</li>
              <li><strong>Mối quan hệ với các khoa học liên ngành:</strong>
                <ul>
                  <li><strong>Triết học Mác – Lênin:</strong> là <strong>cơ sở phương pháp luận</strong> chung của Giáo dục học.</li>
                  <li><strong>Sinh lí học người (đặc biệt sinh lí thần kinh cấp cao):</strong> là <strong>cơ sở khoa học tự nhiên</strong> của Giáo dục học (xây dựng chế độ học tập, thời khóa biểu, vệ sinh học đường vừa sức).</li>
                  <li><strong>Tâm lí học (đại cương, lứa tuổi và sư phạm):</strong> là <strong>cơ sở tâm lí ứng dụng trực tiếp nhất</strong> giúp hiểu quy luật nhận thức, tình cảm, nhân cách từng độ tuổi.</li>
                  <li><strong>Xã hội học, Đạo đức học, Mỹ học, Điều khiển học:</strong> cung cấp cơ sở xã hội, chuẩn giá trị và cơ chế điều khiển – thu nhận thông tin phản hồi trong giáo dục.</li>
                </ul>
              </li>
            </ul>

            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>3 Nhóm phương pháp nghiên cứu GDH</th>
                    <th>Các phương pháp cụ thể &amp; Bản chất vận dụng (Giáo trình tr. 47–48)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Nhóm PP nghiên cứu lí luận</strong></td>
                    <td><strong>Phân tích và tổng hợp lí thuyết</strong>; <strong>Phân loại và hệ thống hóa</strong> các văn bản, công trình khoa học, tài liệu lịch sử để xây dựng khung khái niệm và giả thuyết khoa học.</td>
                  </tr>
                  <tr>
                    <td><strong>2. Nhóm PP nghiên cứu thực tiễn ★</strong></td>
                    <td>
                      • <strong>Quan sát sư phạm:</strong> tri giác có mục đích, có kế hoạch các biểu hiện tự nhiên của HS/GV.<br/>
                      • <strong>Điều tra giáo dục:</strong> thu thập thông tin diện rộng qua <em>trò chuyện/phỏng vấn</em> hoặc <em>phiếu hỏi (ankét)</em>.<br/>
                      • <strong>Nghiên cứu sản phẩm hoạt động:</strong> phân tích bài kiểm tra, vở ghi, nhật ký, sản phẩm dự án của HS.<br/>
                      • <strong>Tổng kết kinh nghiệm giáo dục:</strong> đúc kết sáng kiến từ các điển hình sư phạm tiên tiến.<br/>
                      • <strong>Lấy ý kiến chuyên gia (PP chuyên gia):</strong> tham vấn các nhà khoa học, nhà quản lí giàu kinh nghiệm.<br/>
                      • <strong>Thực nghiệm sư phạm:</strong> chủ động tạo ra tác động sư phạm mới trên nhóm thực nghiệm (có đối chiếu nhóm đối chứng) để kiểm chứng tính hiệu quả của giả thuyết.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>3. Nhóm PP thống kê toán học</strong></td>
                    <td>Sử dụng công cụ xác suất – thống kê và phần mềm xử lí số liệu định lượng để đánh giá độ tin cậy, kiểm định sự khác biệt có ý nghĩa khoa học của kết quả điều tra và thực nghiệm.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "Mốc ra đời GDH độc lập", body: "Đầu thế kỉ XVII — J.A. Cômenxki (1592–1670) với tác phẩm “Phép giảng dạy vĩ đại” (1632) tách GDH khỏi Triết học." },
            { title: "GD nghĩa rộng ⊃ Dạy học + GD hẹp", body: "Dạy học trội về tri thức KH, kĩ năng, trí tuệ • Giáo dục nghĩa hẹp trội về ý thức, tình cảm, niềm tin, hành vi đạo đức." },
            { title: "3 Nền tảng khoa học liên ngành", body: "Phương pháp luận = Triết học Mác–Lênin • Tự nhiên = Sinh lí học • Tâm lí ứng dụng trực tiếp = Tâm lí học lứa tuổi & sư phạm." },
            { title: "3 Nhóm PP nghiên cứu GDH", body: "1. Nghiên cứu lí luận • 2. Nghiên cứu thực tiễn (Quan sát, Điều tra ankét/phỏng vấn, Sản phẩm, Tổng kết KN, Chuyên gia, Thực nghiệm SP) • 3. Thống kê toán học." }
          ],
          workedExample: {
            title: "Nhận diện chính xác phương pháp nghiên cứu Giáo dục học",
            problem: "Để kiểm tra xem việc áp dụng kĩ thuật 'Sân khấu tương tác' có làm tăng mức độ tự tin giao tiếp của học sinh lớp 10 hay không, nhóm sinh viên chọn lớp 10A1 áp dụng phương pháp mới và giữ lớp 10A2 học bình thường (hai lớp có đầu vào tương đương), sau 8 tuần đo lường so sánh sự chênh lệch. Nhóm sinh viên đã dùng phương pháp nghiên cứu chính nào?",
            steps: [
              "<strong>Bước 1 — Phân tích thao tác nghiên cứu:</strong> Nhóm nghiên cứu không chỉ quan sát thụ động hay phát phiếu hỏi một lần, mà <em>chủ động đưa một tác động sư phạm mới</em> vào lớp 10A1 (lớp thực nghiệm) và so sánh với lớp 10A2 (lớp đối chứng).",
              "<strong>Bước 2 — Đối chiếu 3 nhóm PPNC:</strong> Đây là đặc trưng chuẩn xác của <strong>Thực nghiệm sư phạm</strong> thuộc nhóm phương pháp nghiên cứu thực tiễn (kết hợp thống kê toán học khi xử lí điểm chênh lệch)."
            ],
            answer: "Phương pháp Thực nghiệm sư phạm (thuộc nhóm phương pháp nghiên cứu thực tiễn)."
          }
        },

        {
          id: "2.4",
          title: "2.4. Mục đích, Mục tiêu & Nguyên lí Giáo dục Việt Nam (Mục 2.3)",
          contentHtml: `
            <h4>1. Phân biệt Mục đích giáo dục và Mục tiêu giáo dục & 3 Ý nghĩa (Giáo trình tr. 49–50)</h4>
            <p>Cả mục đích và mục tiêu giáo dục đều là <strong>sự dự kiến trước kết quả mong muốn đạt được (mô hình nhân cách người học)</strong>, nhưng khác nhau về cấp độ khái quát và phạm vi tác động:</p>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>Mục đích giáo dục (Cấp độ VĨ MÔ):</strong><br/>
                Là mô hình nhân cách tổng quát nhất của cả một nền giáo dục quốc gia trong một giai đoạn lịch sử nhất định, phản ánh yêu cầu của toàn xã hội. Mục đích mang tính lí tưởng, lâu dài và <strong>BAO HÀM các mục tiêu giáo dục</strong>.
              </div>
              <div class="theory-box">
                <strong>Mục tiêu giáo dục (Cấp độ VI MÔ):</strong><br/>
                Là sự cụ thể hóa mục đích giáo dục thành các yêu cầu cần đạt xác định, đo lường được ở từng bậc học, cấp học, ngành học, môn học, chủ đề hay từng tiết học (quan hệ giữa <em>cái bộ phận</em> với <em>cái toàn thể</em>).
              </div>
            </div>
            <p><strong>Ba chức năng / ý nghĩa của việc xác định đúng mục đích, mục tiêu giáo dục (tr. 49):</strong> (1) <em>Định hướng</em> cho toàn bộ việc chọn nội dung, phương pháp, hình thức tổ chức; (2) Là <em>tiêu chuẩn, thước đo</em> khách quan để đánh giá chất lượng đầu ra của quá trình giáo dục; (3) <em>Kích thích động lực</em> phấn đấu của cả người dạy và người học.</p>

            <h4>2. Nội dung Mục đích giáo dục Việt Nam hiện nay trên 2 bình diện (Mục 2.3.1, tr. 50–54)</h4>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Bình diện tiếp cận</th>
                    <th>Các thành tố cấu thành &amp; Luận giải chuẩn giáo trình (tr. 50–54)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>A. Trên bình diện XÃ HỘI</strong><br/><em>(Chiến lược 3 mục tiêu lớn)</em></td>
                    <td>
                      <strong>1. Nâng cao dân trí (phát triển theo chiều rộng):</strong> <em>Dân trí</em> là trình độ hiểu biết, trình độ văn hóa chung của người dân <strong>trong từng thời kỳ lịch sử nhất định</strong> (đo bằng tỉ lệ biết chữ, số năm đi học trung bình, phổ cập GD). Dân trí là nền tảng dân chủ và văn minh xã hội.<br/>
                      <strong>2. Đào tạo nhân lực (gắn trực tiếp với kinh tế – sản xuất):</strong> Đào tạo lực lượng lao động có kiến thức chuyên môn, kĩ năng nghề nghiệp, ngoại ngữ, công nghệ và tác phong công nghiệp thích ứng Cách mạng công nghiệp 4.0.<br/>
                      <strong>3. Bồi dưỡng nhân tài (phát triển theo chiều sâu):</strong> Phát hiện và ươm mầm những cá nhân xuất sắc dẫn dắt đột phá khoa học, văn hóa, quản trị. Theo giáo trình (tr. 51), cấu trúc của <strong>“Tài” phát triển qua 4 tầng từ thấp lên cao</strong>: <strong>Khiếu (Năng khiếu) → Năng lực → Tài năng → Thiên tài</strong> (trong đó gia đình và nhà trường giữ vai trò đặc biệt quan trọng ở giai đoạn phát hiện sớm và bồi dưỡng nền tảng).
                    </td>
                  </tr>
                  <tr>
                    <td><strong>B. Trên bình diện CÁ NHÂN</strong><br/><em>(Điều 2 Luật GD 2019)</em></td>
                    <td>
                      Phát triển toàn diện con người Việt Nam có đạo đức, tri thức, văn hóa, sức khỏe, thẩm mĩ và nghề nghiệp; có phẩm chất, năng lực và ý thức công dân; có lòng yêu nước, tinh thần dân tộc, trung thành với lí tưởng độc lập dân tộc và CNXH; phát huy tiềm năng, khả năng sáng tạo của mỗi cá nhân. Cấu trúc năng lực hành động của cá nhân kết tinh <strong>03 thành phần thống nhất</strong>:<br/>
                      • <strong>Thái độ (Phẩm chất, giá trị):</strong> giữ vai trò <strong>định hướng và tạo động cơ</strong> thúc đẩy hoạt động.<br/>
                      • <strong>Tri thức &amp; Kĩ năng:</strong> là <strong>điều kiện, phương tiện</strong> cần thiết để thực hiện hoạt động đạt kết quả.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4>3. Nguyên lí giáo dục Việt Nam (Mục 2.3.2 — Khoản 2 Điều 3 Luật Giáo dục 2019, tr. 54–58)</h4>
            <p><strong>Khái niệm nguyên lí giáo dục:</strong> Là những luận điểm chung nhất, cốt lõi nhất có tính quy luật của lí luận giáo dục, được Nhà nước thể chế hóa thành quy phạm pháp luật có hiệu lực bắt buộc để chỉ đạo toàn bộ việc xác định nội dung, phương pháp và tổ chức hoạt động giáo dục trên phạm vi cả nước.</p>
            <div class="theory-law-box">
              <strong>Nguyên văn Khoản 2 Điều 3 Luật Giáo dục 2019:</strong><br/>
              <em>“Hoạt động giáo dục phải được thực hiện theo nguyên lí <strong>học đi đôi với hành</strong>, <strong>lí luận gắn liền với thực tiễn</strong>, <strong>giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội</strong>.”</em>
            </div>
            <ol class="step-pill-list">
              <li>
                <strong>a) Học đi đôi với hành:</strong> <em>“Học”</em> là quá trình nhận thức, chiếm lĩnh hệ thống tri thức khoa học; <em>“Hành”</em> là quá trình luyện tập, vận dụng tri thức vào thao tác thực hành để hình thành kĩ năng, kĩ xảo. Học mà không hành thì tri thức chết cứng, sách vở; hành mà không học thì mò mẫm, thiếu cơ sở khoa học. Hai mặt này xuyên thấm, kiểm chứng và nâng cao lẫn nhau.
              </li>
              <li>
                <strong>b) Lí luận gắn liền với thực tiễn:</strong> Khắc phục bệnh kinh viện, giáo điều tách rời nhà trường khỏi cuộc sống. Chủ tịch Hồ Chí Minh căn dặn: <em>“Thực tiễn không có lí luận hướng dẫn thì thành thực tiễn mù quáng. Lí luận mà không liên hệ với thực tiễn là lí luận suông”</em>. Mọi kiến thức giảng dạy trong nhà trường phải bắt nguồn từ thực tiễn và quay về giải thích, cải tạo thực tiễn kinh tế – xã hội của đất nước và địa phương.
              </li>
              <li>
                <strong>c) Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội:</strong> Con người lớn lên trong cả 3 môi trường nên giáo dục chỉ thành công khi tạo được <em>sức mạnh tổng hợp đồng hướng</em> giữa Nhà trường – Gia đình – Xã hội; trong đó <strong>giáo dục nhà trường giữ vai trò chủ đạo</strong> định hướng nội dung và phương pháp sư phạm cho sự phối hợp.
              </li>
            </ol>
          `,
          concepts: [
            { title: "Mục đích (vĩ mô) ⊃ Mục tiêu (vi mô)", body: "Mục đích là cái toàn thể bao hàm các mục tiêu cụ thể; hoàn thành từng mục tiêu là bậc thang tiến tới mục đích." },
            { title: "3 Trụ cột Bình diện xã hội", body: "Nâng cao DÂN TRÍ (chiều rộng) • Đào tạo NHÂN LỰC (kinh tế) • Bồi dưỡng NHÂN TÀI (chiều sâu)." },
            { title: "Cấu trúc 4 tầng của “Tài” (tr. 51) ★", body: "Khiếu (Năng khiếu bẩm sinh) → Năng lực (qua hoạt động) → Tài năng (sáng tạo độc đáo) → Thiên tài (kiệt xuất thời đại)." },
            { title: "3 Nội dung Nguyên lí GD (Điều 3)", body: "1. Học đi đôi với hành • 2. Lí luận gắn liền với thực tiễn • 3. GD nhà trường kết hợp với GD gia đình và GD xã hội." }
          ],
          workedExample: {
            title: "Phân biệt 'Học đi đôi với hành' và 'Lí luận gắn liền với thực tiễn'",
            problem: "Ví dụ 1: Học xong quy tắc phát âm tiếng Anh, học sinh luyện nói đối thoại theo cặp ngay tại lớp để phát âm chuẩn. Ví dụ 2: Học xong định luật bảo toàn năng lượng và hiệu ứng nhà kính, giáo viên tổ chức cho học sinh khảo sát tình trạng tiêu thụ điện và rác thải nhựa tại khu dân cư nơi các em sinh sống để đề xuất giải pháp tiết kiệm năng lượng. Hãy gắn đúng nội dung Nguyên lí giáo dục cho từng ví dụ.",
            steps: [
              "<strong>Phân tích Ví dụ 1:</strong> Học sinh trực tiếp chuyển tri thức quy tắc vừa nhận thức (Học) thành thao tác luyện tập để hình thành kĩ năng nói (Hành) → Thể hiện trực tiếp <strong>Học đi đôi với hành</strong>.",
              "<strong>Phân tích Ví dụ 2:</strong> Đưa hệ thống khái niệm, quy luật khoa học trong sách vở (Lí luận) gắn kết trực tiếp với bài toán môi trường sống thực tế tại cộng đồng địa phương (Thực tiễn) → Thể hiện rõ nét <strong>Lí luận gắn liền với thực tiễn</strong>."
            ],
            answer: "Ví dụ 1: Học đi đôi với hành • Ví dụ 2: Lí luận gắn liền với thực tiễn."
          }
        }
      ]
    },

    // =========================================================================
    // CHƯƠNG 3: HOẠT ĐỘNG GIÁO DỤC Ở NHÀ TRƯỜNG PHỔ THÔNG (Giáo trình tr. 59 – 111)
    // =========================================================================
    {
      id: 3,
      code: "Chương 3",
      shortTitle: "HĐGD ở trường phổ thông",
      title: "Hoạt động giáo dục ở nhà trường phổ thông",
      subtitle: "Giáo trình tr. 59–111 • Khái quát GDPT & Cơ cấu nhà trường (3.1), Bản chất – Đặc điểm – Nguyên tắc HĐGD (3.2), Cấu trúc thành tố & Xử lí tình huống 5 bước (3.3)",
      examWeight: "Chương dài nhất giáo trình (53 trang): Hệ thống GDQD, Bảng tiết 3 cấp, 7 bộ phận nhà trường, 6 nguyên tắc, 5–3–7, 3 nhóm PPGD & 5 bước tình huống",
      relatedVisualizer: "school",
      overview:
        "Chương 3 là chương có dung lượng lớn nhất của Giáo trình Giáo dục học (ĐHSP TP.HCM, 2023, tr. 59–111), bao quát toàn diện bức tranh nhà trường phổ thông Việt Nam: từ hệ thống giáo dục quốc dân, mục tiêu và kế hoạch giáo dục 3 cấp học (Tiểu học – THCS – THPT), bộ máy 7 bộ phận trong nhà trường phổ thông, đến bản chất hai mặt, 4 đặc điểm, 6 nguyên tắc, hệ thống 5 phẩm chất – 10 năng lực (CT 2018), 3 nhóm phương pháp giáo dục, 4 điều kiện tổ chức và quy trình 5 bước xử lí tình huống sư phạm.",
      mindset: {
        approach: [
          "Khi gặp câu hỏi về mục tiêu 3 cấp phổ thông (Điều 29 Luật GD 2019), dùng bộ 3 từ khóa phân tầng: Tiểu học = 'cơ sở ban đầu'; THCS = 'học vấn phổ thông cơ sở, hiểu biết BAN ĐẦU về kĩ thuật và hướng nghiệp'; THPT = vị trí 'BẢN LỀ', 'hiểu biết THÔNG THƯỜNG về kĩ thuật và hướng nghiệp, lựa chọn hướng phát triển'.",
          "Trong bộ máy 7 bộ phận của trường phổ thông, tách rõ: Hiệu trưởng là người quản lí chịu trách nhiệm cao nhất; Hội đồng trường công lập quyết nghị quản trị (số lẻ 7–15 người, nhiệm kỳ 5 năm theo Điều 10 TT 32/2020); Công đoàn là đoàn thể của GIÁO VIÊN; Đoàn TN & Đội TNTP là đoàn thể của HỌC SINH.",
          "Khi nhận diện 4 đặc điểm hay 6 nguyên tắc HĐGD qua tình huống lớp học: thấy 'nhiều luồng ảnh hưởng mạng xã hội / gia đình mâu thuẫn kéo dài' → Tính phức hợp, lâu dài; thấy 'mỗi em phản ứng khác nhau' → Tính cá biệt; thấy 'củng cố nối tiếp nâng dần độ khó' → Nguyên tắc hệ thống & liên tục (vòng xoáy ốc)."
        ],
        examTips: [
          "Thuộc lòng 3 con số tổng tiết thực học/năm (35 tuần) trong Bảng kế hoạch GD giáo trình tr. 87–90: Tiểu học (875 / 980 / 1050 tiết); THCS (1015 / 1032 tiết); THPT (997 tiết = 28,5 tiết/tuần, gồm 6 môn bắt buộc + chọn 4/9 môn lựa chọn + 3 cụm chuyên đề + HĐTN-HN + GD địa phương).",
          "Kiểm tra từng chữ của 3 Năng lực chung CT 2018: (1) Tự chủ và tự học; (2) GIAO TIẾP VÀ HỢP TÁC (đề rất hay bẫy thành 'làm việc nhóm' hoặc 'ứng xử'); (3) Giải quyết vấn đề và sáng tạo.",
          "Quy trình 5 bước xử lí tình huống giáo dục: Phân tích dữ kiện (1) → Biểu đạt vấn đề (2) → Nêu giả thuyết & chọn phương án tối ưu (3) → Chứng minh giả thuyết (4) → Rút kết luận sư phạm (5)."
        ],
        commonTraps: [
          { trap: "Nhầm cấp Tiểu học có hoạt động bắt buộc tên là 'Hoạt động trải nghiệm, hướng nghiệp'", fix: "Ở Tiểu học tên chính xác chỉ là 'Hoạt động trải nghiệm' (105 tiết/năm). Từ cấp THCS và THPT mới mang tên 'Hoạt động trải nghiệm, hướng nghiệp'." },
          { trap: "Nhầm ngày ban hành Nghị quyết 29-NQ/TW là 07/11/2013 hoặc nhầm Nghị quyết đổi mới CT, SGK là 88/2013/QH13", fix: "Chuẩn xác: Nghị quyết 29-NQ/TW ban hành ngày 04/11/2013; Nghị quyết của Quốc hội về đổi mới CT, SGK là 88/2014/QH13 (ngày 28/11/2014)." },
          { trap: "Nhầm Hội đồng trường THPT công lập có 9–13 người như giáo trình cũ trước 2020 hoặc nhầm sĩ số lớp Tiểu học/Trung học", fix: "Theo Điều 10 TT 32/2020 hiện hành: Hội đồng trường có số lẻ từ 7 đến 15 thành viên (nhiệm kỳ 5 năm). Sĩ số lớp: Tiểu học không quá 35 HS/lớp (TT 28/2020); THCS & THPT không quá 45 HS/lớp (TT 32/2020)." },
          { trap: "Áp dụng hình thức trách phạt cả tập thể lớp khi không tìm ra cá nhân vi phạm", fix: "Theo lí luận A.X. Macarencô và nguyên tắc phương pháp trách phạt: tuyệt đối KHÔNG bao giờ được trách phạt cả tập thể học sinh và không xâm phạm thân thể, nhân phẩm người học." }
        ]
      },
      sections: [
        {
          id: "3.1",
          title: "3.1. Hệ thống Giáo dục quốc dân & Mục tiêu các cấp học phổ thông (Mục 3.1.1 – 3.1.2)",
          contentHtml: `
            <h4>1. Hệ thống giáo dục quốc dân Việt Nam (Giáo trình tr. 59–63)</h4>
            <p><strong>Hệ thống giáo dục quốc dân</strong> là chỉnh thể các cơ sở và loại hình giáo dục – đào tạo của một quốc gia được tổ chức chặt chẽ theo pháp luật nhằm thực hiện mục đích giáo dục. Theo Nguyễn Xuân Thanh (2012, trích trong giáo trình tr. 59–60), cơ cấu hệ thống GDQD được hiểu theo hai nghĩa: <em>nghĩa hẹp</em> là hệ thống các bậc học, cấp học từ mầm non đến sau đại học; <em>nghĩa rộng</em> bao gồm cả mạng lưới cơ sở giáo dục chính quy, không chính quy và các thiết chế quản lí, bảo đảm chất lượng.</p>
            <ul>
              <li><strong>Các yếu tố quy định cơ cấu hệ thống GDQD:</strong>
                <ul>
                  <li><em>Nhóm yếu tố khách quan:</em> Xu thế thời đại và kinh nghiệm giáo dục thế giới; trình độ phát triển kinh tế – xã hội, khoa học – công nghệ; chế độ chính trị – pháp luật; truyền thống văn hóa – lịch sử dân tộc.</li>
                  <li><em>Nhóm yếu tố chủ quan:</em> Quan điểm xác định mục đích, nội dung chương trình giáo dục; phương thức tổ chức đào tạo và năng lực quản lí nhà nước về giáo dục.</li>
                </ul>
              </li>
              <li><strong>Theo Điều 4 &amp; Điều 6 Luật Giáo dục 2019:</strong> Hệ thống giáo dục quốc dân là hệ thống giáo dục <strong>mở, liên thông</strong> gồm <strong>giáo dục chính quy</strong> và <strong>giáo dục thường xuyên</strong>, phân thành <strong>04 bậc/trình độ lớn</strong>: (1) Giáo dục mầm non (nhà trẻ, mẫu giáo); (2) Giáo dục phổ thông (Tiểu học, THCS, THPT); (3) Giáo dục nghề nghiệp (sơ cấp, trung cấp, cao đẳng); (4) Giáo dục đại học (đại học, thạc sĩ, tiến sĩ).</li>
              <li><strong>Tinh thần Nghị quyết 29-NQ/TW (ngày 04/11/2013):</strong> Đổi mới căn bản, toàn diện GD&amp;ĐT theo hướng chuẩn hóa, hiện đại hóa, xã hội hóa, dân chủ hóa và hội nhập quốc tế; phân luồng mạnh sau THCS và liên thông linh hoạt giữa các trình độ.</li>
            </ul>

            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Cấp học / Trình độ (QĐ 1981/QĐ-TTg &amp; Điều 28 Luật GD 2019)</th>
                    <th>Thời gian đào tạo chuẩn</th>
                    <th>Tuổi đầu cấp &amp; Đặc điểm mục tiêu cốt lõi (Điều 29 Luật GD 2019)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Giáo dục Tiểu học</strong> <em>(Lớp 1 – Lớp 5)</em></td>
                    <td><strong>05 năm học</strong></td>
                    <td>Vào lớp 1 lúc <strong>06 tuổi</strong> (tính theo năm). Cấp học nền móng: hình thành <strong>cơ sở ban đầu</strong> cho sự phát triển về đạo đức, trí tuệ, thể chất, thẩm mĩ, năng lực của HS; chuẩn bị tiếp tục học THCS.</td>
                  </tr>
                  <tr>
                    <td><strong>Giáo dục THCS</strong> <em>(Lớp 6 – Lớp 9)</em></td>
                    <td><strong>04 năm học</strong></td>
                    <td>Vào lớp 6 lúc <strong>11 tuổi</strong>. Củng cố kết quả Tiểu học; bảo đảm cho HS có <strong>học vấn phổ thông nền tảng</strong>, <strong>hiểu biết ban đầu về kĩ thuật và hướng nghiệp</strong> để tiếp tục học THPT hoặc học nghề.</td>
                  </tr>
                  <tr>
                    <td><strong>Giáo dục THPT</strong> <em>(Lớp 10 – Lớp 12)</em></td>
                    <td><strong>03 năm học</strong></td>
                    <td>Vào lớp 10 lúc <strong>15 tuổi</strong>. Giữ vị trí <strong>“bản lề”</strong> trước ngưỡng cửa lao động/đại học: trang bị kiến thức công dân; hoàn chỉnh học vấn phổ thông, có <strong>hiểu biết thông thường về kĩ thuật và hướng nghiệp</strong>, có điều kiện phát huy năng lực cá nhân để lựa chọn hướng phát triển.</td>
                  </tr>
                  <tr>
                    <td><strong>GD Nghề nghiệp &amp; Đại học / Sau đại học</strong></td>
                    <td>TC: 1–3 năm • CĐ: 2–3 năm • <strong>ĐH: 3–5 năm</strong> • <strong>Thạc sĩ: 1–2 năm</strong> • <strong>Tiến sĩ: 3–4 năm</strong></td>
                    <td>Đào tạo nhân lực trực tiếp cho sản xuất, dịch vụ (định hướng ứng dụng/thực hành) và nhân lực trình độ cao, chuyên gia nghiên cứu khoa học công nghệ (định hướng nghiên cứu &amp; ứng dụng).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="theory-law-box">
              <strong>Cập nhật mới nhất — Luật sửa đổi, bổ sung một số điều của Luật Giáo dục 2025 (Luật số 123/2025/QH15, có hiệu lực từ 01/01/2026):</strong><br/>
              (1) Học sinh học hết chương trình THCS đủ điều kiện thì được Hiệu trưởng trường THCS <strong>xác nhận hoàn thành chương trình THCS trong học bạ</strong> (thay cho cấp bằng tốt nghiệp THCS giấy trước đây); (2) Bổ sung loại hình <strong>Trung học nghề</strong> ngang cấp THPT trong giáo dục nghề nghiệp để đẩy mạnh phân luồng sau lớp 9; (3) Pháp điển hóa <strong>văn bằng, chứng chỉ số</strong> có giá trị pháp lí như bản giấy; (4) Tiến tới phổ cập giáo dục mầm non cho trẻ em từ 3 đến 5 tuổi.
            </div>
          `,
          concepts: [
            { title: "2 Loại hình trong Hệ thống GDQD", body: "Giáo dục chính quy và Giáo dục thường xuyên — vận hành theo nguyên tắc mở, liên thông (Điều 4 Luật GD 2019)." },
            { title: "2 Giai đoạn của 12 năm phổ thông", body: "Giai đoạn GD cơ bản (9 năm: Tiểu học 5 năm + THCS 4 năm) & Giai đoạn GD định hướng nghề nghiệp (3 năm THPT)." },
            { title: "Cặp từ khóa bẫy THCS vs THPT ★", body: "THCS = hiểu biết BAN ĐẦU về kĩ thuật và hướng nghiệp • THPT = vị trí BẢN LỀ, hiểu biết THÔNG THƯỜNG về kĩ thuật và hướng nghiệp." },
            { title: "Điểm mới Luật sửa đổi 123/2025", body: "Hết lớp 9 xác nhận hoàn thành CT trong học bạ (bỏ bằng TN THCS); thêm Trung học nghề; công nhận văn bằng số (từ 01/01/2026)." }
          ],
          workedExample: {
            title: "Phân biệt chuẩn xác mục tiêu 3 cấp học phổ thông theo Điều 29 Luật GD 2019",
            problem: "Đề bài trích: “Giáo dục [...] nhằm trang bị kiến thức công dân; bảo đảm cho học sinh củng cố, phát triển kết quả của giáo dục trung học cơ sở, hoàn thiện học vấn phổ thông và có hiểu biết thông thường về kĩ thuật, hướng nghiệp...”. Đoạn trích trên quy định mục tiêu của cấp học nào?",
            steps: [
              "<strong>Bước 1 — Bắt các từ khóa định danh trong câu trích:</strong> <em>“trang bị kiến thức công dân”</em>, <em>“phát triển kết quả của GD THCS”</em>, <em>“hoàn thiện học vấn phổ thông”</em>, <em>“hiểu biết thông thường về kĩ thuật, hướng nghiệp”</em>.",
              "<strong>Bước 2 — Đối chiếu với Điều 29 Luật GD 2019:</strong> Tiểu học là <em>“cơ sở ban đầu”</em>; THCS là <em>“hiểu biết ban đầu về kĩ thuật và hướng nghiệp”</em>; chỉ có THPT mới là hoàn thiện học vấn phổ thông và có <em>“hiểu biết thông thường về kĩ thuật, hướng nghiệp”</em> để chọn ngành nghề."
            ],
            answer: "Mục tiêu của Giáo dục Trung học phổ thông (THPT)."
          }
        },

        {
          id: "3.2",
          title: "3.2. Chương trình, Kế hoạch GDPT 2018 & Cơ cấu tổ chức trường phổ thông (Mục 3.1.3 – 3.1.4 & 3.3.2)",
          contentHtml: `
            <h4>1. Chương trình và Kế hoạch giáo dục phổ thông 2018 ở cả 3 cấp học (Giáo trình tr. 65–66 & 86–90)</h4>
            <p>Thực hiện <strong>Nghị quyết 88/2014/QH13</strong> (ngày 28/11/2014) của Quốc hội, Bộ GD&amp;ĐT ban hành Chương trình GDPT mới kèm theo <strong>Thông tư 32/2018/TT-BGDĐT</strong> (ngày 26/12/2018, được sửa đổi bổ sung môn Lịch sử cấp THPT bởi <strong>Thông tư 13/2022/TT-BGDĐT</strong>). Chương trình gồm <em>Chương trình tổng thể</em> và các <em>chương trình môn học, hoạt động giáo dục</em>, chuyển mạnh từ tiếp cận nội dung (nặng truyền thụ kiến thức) sang <strong>phát triển toàn diện phẩm chất và năng lực người học</strong>, kết hợp hài hòa <em>dạy chữ – dạy người – định hướng nghề nghiệp</em>. Năm học ở cả 3 cấp đều có <strong>35 tuần thực học</strong>:</p>

            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Cấp học</th>
                    <th>Các môn học &amp; Hoạt động giáo dục (Bắt buộc / Lựa chọn / Tự chọn)</th>
                    <th>Tổng thời lượng thực học / năm (35 tuần)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Tiểu học</strong><br/><em>(Bảng 3.2, tr. 87)</em><br/>Dạy học 2 buổi/ngày</td>
                    <td>
                      • <strong>10 môn học bắt buộc:</strong> Tiếng Việt, Toán, Đạo đức, Ngoại ngữ 1 (lớp 3, 4, 5), Tự nhiên và Xã hội (lớp 1, 2, 3), Lịch sử và Địa lí (lớp 4, 5), Khoa học (lớp 4, 5), Tin học và Công nghệ (lớp 3, 4, 5), Giáo dục thể chất, Nghệ thuật (Âm nhạc, Mĩ thuật).<br/>
                      • <strong>01 HĐGD bắt buộc:</strong> <strong>Hoạt động trải nghiệm</strong> (105 tiết/năm, tích hợp nội dung GD địa phương).<br/>
                      • <strong>Môn tự chọn:</strong> Tiếng dân tộc thiểu số, Ngoại ngữ 1 (ở lớp 1, 2).
                    </td>
                    <td>
                      • Lớp 1, 2: <strong>875 tiết</strong> (25 tiết/tuần)<br/>
                      • Lớp 3: <strong>980 tiết</strong> (28 tiết/tuần)<br/>
                      • Lớp 4, 5: <strong>1050 tiết</strong> (30 tiết/tuần)<br/>
                      <em>(Mỗi tiết Tiểu học ~35 phút)</em>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>THCS</strong><br/><em>(Bảng 3.3, tr. 88)</em></td>
                    <td>
                      • <strong>10 môn học bắt buộc:</strong> Ngữ văn (140t), Toán (140t), Ngoại ngữ 1 (105t), Giáo dục công dân (35t), Lịch sử và Địa lí (105t), Khoa học tự nhiên (140t), Công nghệ (35t ở lớp 6,7; 52t ở lớp 8,9), Tin học (35t), Giáo dục thể chất (70t), Nghệ thuật (70t).<br/>
                      • <strong>02 HĐGD/Nội dung bắt buộc:</strong> <strong>Hoạt động trải nghiệm, hướng nghiệp</strong> (105t) &amp; <strong>Nội dung giáo dục của địa phương</strong> (35t).<br/>
                      • <strong>Môn tự chọn:</strong> Tiếng dân tộc thiểu số, Ngoại ngữ 2.
                    </td>
                    <td>
                      • Lớp 6, 7: <strong>1015 tiết</strong> (29 tiết/tuần)<br/>
                      • Lớp 8, 9: <strong>1032 tiết</strong> (29,5 tiết/tuần)<br/>
                      <em>(Mỗi tiết Trung học 45 phút)</em>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>THPT</strong><br/><em>(Bảng 3.4, tr. 89 — TT 13/2022)</em></td>
                    <td>
                      • <strong>06 môn học bắt buộc:</strong> Ngữ văn (105t), Toán (105t), Ngoại ngữ 1 (105t), <strong>Lịch sử (52t)</strong>, Giáo dục thể chất (70t), Giáo dục quốc phòng và an ninh (35t).<br/>
                      • <strong>Chọn 04 môn học lựa chọn</strong> trong 09 môn (Địa lí, GDKT&amp;PL, Vật lí, Hóa học, Sinh học, Công nghệ, Tin học, Âm nhạc, Mĩ thuật — mỗi môn 70 tiết/năm).<br/>
                      • <strong>03 cụm chuyên đề học tập lựa chọn:</strong> 35 tiết/cụm → tổng 105 tiết/năm.<br/>
                      • <strong>HĐGD/ND bắt buộc:</strong> <strong>HĐTN, hướng nghiệp (105t)</strong> &amp; <strong>NDGD địa phương (35t)</strong>.<br/>
                      • <strong>Môn tự chọn:</strong> Tiếng dân tộc thiểu số, Ngoại ngữ 2.
                    </td>
                    <td>
                      • Lớp 10, 11, 12: <strong>997 tiết / năm</strong><br/>
                      (Trung bình <strong>28,5 tiết/tuần</strong>, chưa kể môn tự chọn)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4>2. Cơ cấu tổ chức bộ máy nhà trường phổ thông — 7 Bộ phận (Mục 3.1.4, tr. 67–70)</h4>
            <p>Theo Điều lệ trường Tiểu học (<strong>TT 28/2020/TT-BGDĐT</strong>) và Điều lệ trường THCS, THPT và trường phổ thông có nhiều cấp học (<strong>TT 32/2020/TT-BGDĐT</strong>), cơ cấu tổ chức nhà trường phổ thông gồm <strong>07 bộ phận</strong> thống nhất:</p>
            <ol class="step-pill-list">
              <li>
                <strong>(1) Bộ máy lãnh đạo, quản lí nhà trường:</strong> Tổ chức <strong>Đảng Cộng sản Việt Nam</strong> trong nhà trường lãnh đạo nhà trường và hoạt động trong khuôn khổ Hiến pháp, pháp luật. <strong>Hiệu trưởng</strong> là người chịu trách nhiệm quản lí, điều hành các hoạt động và chất lượng giáo dục cao nhất của nhà trường (nhiệm kì 05 năm, bổ nhiệm lại không quá 02 nhiệm kì liên tiếp tại một trường công lập); giúp việc cho Hiệu trưởng có các <strong>Phó Hiệu trưởng</strong>.
              </li>
              <li>
                <strong>(2) Hội đồng trường (đối với trường công lập trong sách 2023) / Hội đồng quản trị (trường tư thục):</strong>
                <div class="theory-law-box" style="margin:8px 0 10px;border-left:4px solid var(--danger);">
                  <strong>★ CẬP NHẬT THỰC TẾ SỐNG CÒN CÔ DẶN KHI ĐI THI (Buổi tổng kết):</strong><br/>
                  Theo chủ trương đổi mới, tinh gọn bộ máy quản lí giáo dục thực tế được giảng viên nhấn mạnh bắt buộc nhớ, <strong>Hội đồng trường đã bị loại bỏ khỏi bộ máy quản lí các cơ sở giáo dục công lập</strong> (từ mầm non, phổ thông đến cao đẳng, đại học). Khi đề thi hỏi <em>“Tổ chức nào đã bị loại bỏ khỏi bộ máy quản lí nhà trường?”</em>, đáp án cứng bắt buộc chọn là <strong>Hội đồng trường</strong>!
                </div>
                <em>(Ghi chú đối chiếu văn bản cũ trong giáo trình tr. 67–68 &amp; Điều 10 TT 32/2020 khi luyện bộ đề cũ: sách mô tả Hội đồng trường là tổ chức quản trị trường công lập với số lượng thành viên theo Điều 10 TT 32/2020 là số lẻ từ 07 đến 15 người, nhiệm kì 05 năm, họp ít nhất 03 lần/năm).</em>
              </li>
              <li>
                <strong>(3) Tổ chuyên môn:</strong> Gồm Hiệu trưởng, Phó Hiệu trưởng, giáo viên, viên chức làm công tác thư viện, thiết bị giáo dục, tư vấn học sinh được biên chế theo môn học hoặc nhóm môn học. Mỗi tổ có Tổ trưởng và từ 1–2 Tổ phó do Hiệu trưởng bổ nhiệm đầu năm học; <strong>sinh hoạt chuyên môn định kì ít nhất 02 tuần một lần</strong>.
              </li>
              <li>
                <strong>(4) Tổ văn phòng:</strong> Gồm nhân viên văn thư, kế toán, thủ quỹ, y tế trường học, bảo vệ, phục vụ... Có tổ trưởng (và tổ phó nếu cần), <strong>sinh hoạt định kì ít nhất 02 tuần một lần</strong>.
              </li>
              <li>
                <strong>(5) Các hội đồng khác trong nhà trường:</strong> <strong>Hội đồng thi đua và khen thưởng</strong> (do Hiệu trưởng thành lập vào <strong>đầu mỗi năm học</strong> và làm Chủ tịch); <strong>Hội đồng kỉ luật học sinh</strong> (thành lập theo từng vụ việc để xét hoặc xóa kỉ luật HS, Hiệu trưởng làm Chủ tịch); <strong>Hội đồng tư vấn</strong> (do Hiệu trưởng thành lập theo yêu cầu công việc cụ thể).
              </li>
              <li>
                <strong>(6) Các tổ chức đoàn thể trong nhà trường:</strong> <strong>Công đoàn cơ sở</strong> (tổ chức chính trị – xã hội gắn liền trực tiếp với đội ngũ <strong>giáo viên và người lao động</strong>); <strong>Đoàn TNCS Hồ Chí Minh</strong>, <strong>Đội TNTP Hồ Chí Minh</strong> (tổ chức rèn luyện của thanh niên, thiếu niên học sinh) và Hội Chữ thập đỏ...
              </li>
              <li>
                <strong>(7) Tổ chức của học sinh (Lớp học, tổ học sinh, câu lạc bộ):</strong> Lớp học là đơn vị cơ sở trực tiếp tổ chức dạy học và giáo dục. Sĩ số quy định: <strong>lớp Tiểu học không quá 35 học sinh/lớp</strong>; <strong>lớp THCS và THPT không quá 45 học sinh/lớp</strong>. Mỗi lớp có 01 lớp trưởng và 01–02 lớp phó do tập thể học sinh ứng cử hoặc bầu chọn dân chủ vào đầu mỗi học kì <em>(giáo trình tr. 70 nêu nguyên tắc luân phiên rèn luyện lãnh đạo: mỗi HS đảm nhận không quá 02 học kì trong một cấp học)</em>; lớp chia thành các tổ học sinh (mỗi tổ có tổ trưởng, tổ phó), các câu lạc bộ học thuật/năng khiếu, đội Cờ đỏ, đội Công tác xã hội.
              </li>
            </ol>
          `,
          concepts: [
            { title: "Kế hoạch THPT (997 tiết/năm)", body: "6 môn bắt buộc (Văn, Toán, NN1, Lịch sử, GDTC, GDQP-AN) + chọn 4/9 môn lựa chọn + 3 cụm chuyên đề + HĐTN-HN (105t) + GD địa phương (35t)." },
            { title: "★ Cập nhật Hội đồng trường", body: "Đáp án cứng cô dặn: HỘI ĐỒNG TRƯỜNG đã bị loại bỏ khỏi bộ máy quản lí trường công lập (mầm non → phổ thông → CĐ, ĐH) • Đề cũ TT 32/2020: số lẻ 7–15 người." },
            { title: "Chu kỳ sinh hoạt & Hội đồng", body: "Tổ chuyên môn & Tổ văn phòng đều sinh hoạt ít nhất 2 tuần/lần • HĐ thi đua khen thưởng lập ĐẦU NĂM HỌC • HĐ kỉ luật lập THEO VỤ VIỆC." },
            { title: "Sĩ số lớp & Đoàn thể ★", body: "Tiểu học ≤ 35 HS/lớp • THCS & THPT ≤ 45 HS/lớp • Đoàn thể của Giáo viên = Công đoàn • Đoàn thể của Học sinh = Đoàn TN / Đội TNTP." }
          ],
          workedExample: {
            title: "Nhận diện bẫy môn học trong Kế hoạch giáo dục Tiểu học và THPT",
            problem: "Câu hỏi 1: “Hoạt động/môn học nào KHÔNG có tên trong Kế hoạch giáo dục cấp Tiểu học: A. Tin học và Công nghệ | B. Tự nhiên và Xã hội | C. Hoạt động trải nghiệm, hướng nghiệp | D. Đạo đức?”. Câu hỏi 2: “Môn Lịch sử ở cấp THPT hiện nay thuộc nhóm môn học nào?”.",
            steps: [
              "<strong>Giải Câu hỏi 1:</strong> Ở cấp Tiểu học (Bảng 3.2 tr. 87), hoạt động giáo dục bắt buộc 105 tiết chỉ mang tên <em>“Hoạt động trải nghiệm”</em> (không có cụm <em>“, hướng nghiệp”</em>). Do đó phương án C là phương án KHÔNG có tên ở Tiểu học.",
              "<strong>Giải Câu hỏi 2:</strong> Theo Thông tư 13/2022/TT-BGDĐT (và Bảng 3.4 tr. 89 giáo trình 2023), môn <strong>Lịch sử (52 tiết/năm)</strong> là một trong <strong>06 môn học bắt buộc</strong> ở cấp THPT (cùng với Ngữ văn, Toán, Ngoại ngữ 1, GDTC, GDQP-AN)."
            ],
            answer: "Câu 1: Chọn C (Hoạt động trải nghiệm, hướng nghiệp) • Câu 2: Môn học bắt buộc (52 tiết/năm)."
          }
        },

        {
          id: "3.3",
          title: "3.3. Bản chất, 4 Đặc điểm & 6 Nguyên tắc của Hoạt động giáo dục (Mục 3.2)",
          contentHtml: `
            <h4>1. Khái niệm và Bản chất hai mặt của Hoạt động giáo dục ở trường phổ thông (Giáo trình tr. 71–73)</h4>
            <p>Ở nhà trường phổ thông, bên cạnh quá trình dạy học các môn văn hóa (giữ chức năng trội phát triển trí tuệ, tri thức khoa học), <strong>hoạt động giáo dục (theo nghĩa chuyên biệt)</strong> là quá trình tổ chức cuộc sống, hoạt động trải nghiệm và giao lưu phong phú nhằm chuyển hóa các chuẩn mực đạo đức, pháp luật, thẩm mĩ, giá trị văn hóa từ yêu cầu khách quan của xã hội thành <strong>ý thức, tình cảm, niềm tin và thói quen hành vi chủ quan</strong> của người học.</p>
            <div class="theory-law-box">
              <strong>★ Nguyên văn Khái niệm &amp; Bản chất Hoạt động giáo dục dễ ra Điền khuyết (Giáo trình tr. 71):</strong><br/>
              • <strong>Khái niệm:</strong> <em>“Hoạt động giáo dục là hoạt động tương tác, biện chứng, thống nhất giữa <strong>hoạt động chủ đạo của nhà giáo dục</strong> và <strong>hoạt động tự giác, tích cực, chủ động của học sinh</strong> nhằm hình thành và phát triển toàn diện phẩm chất, năng lực học sinh phù hợp với mục tiêu giáo dục và yêu cầu của xã hội.”</em><br/>
              • <strong>Bản chất:</strong> Nhà giáo dục tổ chức khoa học các hoạt động học tập, rèn luyện, giao tiếp, hoạt động xã hội – thực tiễn... nhằm định hướng, thúc đẩy học sinh <strong>chuyển hóa những kinh nghiệm, giá trị, chuẩn mực xã hội thành ý thức, thái độ, phẩm chất, năng lực thực tiễn</strong> của học sinh (học sinh vừa là <em>đối tượng</em> của giáo dục, vừa là <em>chủ thể</em> của quá trình tự giáo dục).
            </div>

            <h4>2. Bốn đặc điểm đặc thù của Hoạt động giáo dục (Mục 3.2.2, tr. 73–76)</h4>
            <ol class="step-pill-list">
              <li>
                <strong>(1) Hoạt động giáo dục mang tính mục đích rõ rệt:</strong> Mọi nội dung, hình thức sinh hoạt ở nhà trường đều hướng đích tới chuẩn phẩm chất và năng lực đã xác định, khắc phục lối tổ chức phong trào tùy hứng, hình thức.
              </li>
              <li>
                <strong>(2) Hoạt động giáo dục mang tính phức hợp, lâu dài và liên tục ★:</strong>
                <ul>
                  <li><em>Tính phức hợp (đa chiều):</em> Học sinh cùng lúc chịu sự tác động đan xen từ rất nhiều nguồn (thầy cô, gia đình, nhóm bạn đồng trang lứa, phim ảnh, trò chơi điện tử, mạng xã hội thời 4.0...). Những tác động tự phát tiêu cực tạo thành <strong>“lực nhiễu”</strong> có thể làm suy giảm, thậm chí vô hiệu hóa tác động của nhà trường nếu thiếu sự phối hợp đồng bộ.</li>
                  <li><em>Tính lâu dài và liên tục:</em> Hình thành một thói quen tốt đã cần thời gian lặp đi lặp lại bền bỉ; việc <strong>“giáo dục lại”</strong> đối với học sinh có hành vi lệch chuẩn (<em>“khó giáo dục”</em>) còn gian nan gấp bội vì phải đồng thời đấu tranh xóa bỏ nếp cũ sai lệch và gây dựng động cơ, thói quen mới, không thể nôn nóng đốt cháy giai đoạn.</li>
                </ul>
              </li>
              <li>
                <strong>(3) Hoạt động giáo dục mang tính cá biệt (cụ thể theo từng cá nhân và tình huống):</strong> Mỗi học sinh có khí chất, hoàn cảnh gia đình, tổn thương tâm lí và động cơ riêng nên cùng một lời nhắc nhở, có em tiếp thu tích cực, có em lại tự ái khép mình. Do đó HĐGD luôn diễn ra trong những tình huống cụ thể, kị nhất là lối áp đặt rập khuôn, máy móc một khuôn mẫu cho mọi học sinh.
              </li>
              <li>
                <strong>(4) Hoạt động giáo dục thống nhất biện chứng với Hoạt động dạy học và Hoạt động tự giáo dục:</strong><em>“Dạy chữ”</em> là cơ sở nhận thức để <em>“dạy người”</em> (dạy học thông qua giáo dục và giáo dục thông qua dạy học); và mọi tác động sư phạm từ bên ngoài chỉ kết trái khi kích hoạt được nhu cầu <strong>tự giáo dục</strong> từ bên trong của học sinh.
              </li>
            </ol>

            <h4>3. Sáu nguyên tắc của Hoạt động giáo dục ở trường phổ thông (Mục 3.2.3, tr. 76–83)</h4>
            <p><strong>Nguyên tắc giáo dục</strong> là những luận điểm cơ bản có tính quy luật của lí luận giáo dục, chỉ đạo việc lựa chọn nội dung, phương pháp và cách thức ứng xử của nhà giáo dục:</p>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>6 Nguyên tắc HĐGD (tr. 76–83)</th>
                    <th>Yêu cầu sư phạm cốt lõi &amp; Lưu ý chống bẫy đề thi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Đảm bảo tính mục đích trong HĐGD</strong></td>
                    <td>Mục đích giáo dục XHCN là <em>“sợi chỉ đỏ”</em> xuyên suốt mọi hoạt động từ tiết sinh hoạt lớp đến ngoại khóa; giáo dục lí tưởng sống, lòng yêu nước và trách nhiệm công dân gắn liền hành động thiết thực.</td>
                  </tr>
                  <tr>
                    <td><strong>2. HĐGD gắn với đời sống xã hội &amp; phối hợp Nhà trường – Gia đình – Xã hội</strong></td>
                    <td>Đưa hơi thở thực tiễn cộng đồng vào nhà trường; kết nối thống nhất 3 lực lượng theo đúng cơ chế: <strong>Nhà trường giữ vai trò CHỦ ĐẠO phối hợp</strong>, còn <strong>Gia đình và Xã hội CHỦ ĐỘNG phối hợp</strong> cùng nhà trường.</td>
                  </tr>
                  <tr>
                    <td><strong>3. Giáo dục trong tập thể và bằng tập thể</strong></td>
                    <td>Kế thừa lí luận <strong>A.X. Macarencô</strong> (<em>nguyên tắc tác động song song</em>): thông qua hoạt động chung và dư luận tập thể lành mạnh để giáo dục cá nhân. <strong>Lưu ý:</strong> Tránh hai thái cực cực đoan — hoặc buông lỏng cá nhân, hoặc lấy danh nghĩa tập thể chèn ép sở trường, cá tính chính đáng của học sinh.</td>
                  </tr>
                  <tr>
                    <td><strong>4. Tôn trọng nhân cách học sinh kết hợp với yêu cầu hợp lí</strong></td>
                    <td>A.X. Macarencô: <em>“Yêu cầu càng nhiều đối với con người bao nhiêu thì càng phải tôn trọng họ bấy nhiêu”</em>. Tin tưởng vào khả năng hướng thiện, không sỉ nhục hay định kiến với quá khứ sai lầm của HS; đồng thời đề ra yêu cầu nghiêm túc, rõ ràng, <strong>nâng dần vừa sức theo năng lực của học sinh — tuyệt đối không vượt quá khả năng hoặc tăng nhảy vọt đột ngột</strong> khiến học sinh không thực hiện được (tr. 81 ★).</td>
                  </tr>
                  <tr>
                    <td><strong>5. Đảm bảo phù hợp với đặc điểm tâm – sinh lí lứa tuổi và đặc điểm cá nhân</strong></td>
                    <td>Nắm chắc hoạt động chủ đạo và bước ngoặt tâm lí từng cấp (Tiểu học hồn nhiên; THCS tuổi dậy thì muốn khẳng định mình; THPT định hình lí tưởng &amp; nghề nghiệp). <strong>Quy tắc vàng (tr. 81):</strong> Khi học sinh mắc sai phạm, <em>điều quan trọng trước hết là phải bình tĩnh tìm hiểu rõ nguyên nhân</em> đằng sau hành vi để tác động trúng đích.</td>
                  </tr>
                  <tr>
                    <td><strong>6. Đảm bảo tính hệ thống và tính liên tục (nhất quán)</strong></td>
                    <td>Các tác động giáo dục phải được thiết kế kế thừa, nâng dần mức độ phức tạp theo cấu trúc <strong>đồng tâm – vòng xoáy ốc</strong>; đảm bảo liên tục về <em>thời gian</em> (không “đánh trống bỏ dùi”) và thống nhất về <em>không gian</em> (thầy cô – cha mẹ – đoàn thể không trống đánh xuôi, kèn thổi ngược).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "Tính hai mặt của HĐGD", body: "Vai trò chủ đạo của nhà giáo dục ↔ Tính tự giác, chủ động tự giáo dục của học sinh (HS vừa là đối tượng, vừa là chủ thể)." },
            { title: "4 Đặc điểm của HĐGD", body: "1. Tính mục đích • 2. Tính phức hợp, lâu dài & liên tục (có 'lực nhiễu' & 'giáo dục lại') • 3. Tính cá biệt • 4. Thống nhất với Dạy học & Tự giáo dục." },
            { title: "Cặp từ khóa Nguyên tắc 2 ★", body: "Nhà trường = CHỦ ĐẠO phối hợp • Gia đình và Xã hội = CHỦ ĐỘNG phối hợp." },
            { title: "Tinh thần Macarencô (NT3 & NT4)", body: "Giáo dục trong và bằng tập thể (tác động song song, không cực đoan hóa) + Tôn trọng nhân cách gắn liền yêu cầu hợp lí." }
          ],
          workedExample: {
            title: "Vận dụng Nguyên tắc 4 & Nguyên tắc 5 khi giáo dục học sinh cá biệt",
            problem: "Em M (lớp 8) từng hai lần vi phạm nội quy ở học kì I. Sang học kì II, thấy M có năng khiếu vẽ và muốn đăng kí vẽ báo tường 26/3 cho lớp, một số bạn xầm xì phản đối vì sợ M làm hỏng việc, nhưng cô chủ nhiệm đã mỉm cười động viên, tin tưởng giao mảng minh họa cho M kèm mốc thời gian hoàn thành rõ ràng. Cô chủ nhiệm đã vận dụng nổi bật nguyên tắc giáo dục nào?",
            steps: [
              "<strong>Bước 1 — Phân tích thái độ của cô chủ nhiệm:</strong> Cô không mang định kiến với lỗi lầm cũ của M, tin tưởng vào mặt tốt và năng khiếu hội họa của em ở lứa tuổi dậy thì THCS muốn được công nhận → <em>Tôn trọng nhân cách học sinh</em>.",
              "<strong>Bước 2 — Phân tích nhiệm vụ cô giao:</strong> Cô giao việc rõ ràng kèm mốc tiến độ cụ thể để em nỗ lực khẳng định mình trước tập thể → <em>Đề ra yêu cầu hợp lí, vừa sức</em>."
            ],
            answer: "Nguyên tắc Tôn trọng nhân cách học sinh kết hợp với yêu cầu hợp lí (phối hợp với nguyên tắc phù hợp đặc điểm cá nhân và giáo dục trong tập thể)."
          }
        },

        {
          id: "3.4",
          title: "3.4. Hệ thống 5–3–7, Hình thức, 3 Nhóm Phương pháp, Đánh giá & 4 Điều kiện tổ chức (Mục 3.3.1 – 3.3.5)",
          contentHtml: `
            <h4>1. Hệ thống Mục tiêu 5 Phẩm chất – 3 Năng lực chung – 7 Năng lực đặc thù (CT GDPT 2018, tr. 84–86)</h4>
            <p>Theo Thông tư 32/2018/TT-BGDĐT, mục tiêu phát triển nhân cách học sinh phổ thông được chuẩn hóa thành công thức <strong>5 Phẩm chất chủ yếu + 10 Năng lực cốt lõi (3 chung + 7 đặc thù)</strong>. Đề thi trắc nghiệm đòi hỏi nhớ <strong>nguyên văn chính xác từng tên gọi</strong>:</p>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>5 Phẩm chất chủ yếu:</strong><br/>
                1. <strong>Yêu nước</strong><br/>
                2. <strong>Nhân ái</strong><br/>
                3. <strong>Chăm chỉ</strong><br/>
                4. <strong>Trung thực</strong><br/>
                5. <strong>Trách nhiệm</strong><br/>
                <em>(Mẹo nhớ: Yêu – Nhân – Chăm – Trung – Trách)</em>
              </div>
              <div class="theory-box">
                <strong>10 Năng lực cốt lõi (3 Chung + 7 Đặc thù):</strong><br/>
                • <strong>03 Năng lực chung:</strong> (1) <strong>Tự chủ và tự học</strong>; (2) <strong>Giao tiếp và hợp tác</strong> <em>(bẫy: ≠ “làm việc nhóm”!)</em>; (3) <strong>Giải quyết vấn đề và sáng tạo</strong>.<br/>
                • <strong>07 Năng lực đặc thù:</strong> (1) Ngôn ngữ; (2) Tính toán; (3) Khoa học; (4) Công nghệ; (5) Tin học; (6) Thẩm mĩ; (7) Thể chất.
              </div>
            </div>

            <h4>2. Hình thức tổ chức và 3 Nhóm phương pháp giáo dục ở trường phổ thông (Mục 3.3.3, tr. 90–103)</h4>
            <p><strong>Hình thức tổ chức HĐGD</strong> rất đa dạng: phân theo <em>không gian</em> (trong lớp, ngoài lớp, ngoài nhà trường), theo <em>quy mô</em> (cá nhân, nhóm/tổ, lớp, khối, toàn trường), hoặc theo <em>tính chất nội dung</em> (sinh hoạt chủ đề, hội thi, câu lạc bộ, tham quan, chiến dịch tình nguyện). Để triển khai hiệu quả, giáo trình phân loại hệ thống phương pháp giáo dục thành <strong>03 nhóm lớn</strong> kèm quy trình từng bước cụ thể:</p>

            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>3 Nhóm phương pháp GD (tr. 92–103)</th>
                    <th>Các phương pháp thành phần &amp; Quy trình tổ chức chuẩn giáo trình</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Nhóm 1: Các phương pháp sử dụng ngôn ngữ</strong><br/><em>(Tác động vào nhận thức, lí trí &amp; tình cảm)</em></td>
                    <td>
                      • <strong>Thuyết trình – giảng giải:</strong> dùng lời nói mạch lạc, giàu sức thuyết phục và dẫn chứng thực tế để phân tích chuẩn mực đạo đức, pháp luật, giá trị sống (tránh thuyết giáo khô khan, dài dòng).<br/>
                      • <strong>Đàm thoại (trò chuyện, tranh luận):</strong> hệ thống câu hỏi gợi mở đối thoại hai chiều giữa GV – HS và HS – HS, đặc biệt hiệu quả để <strong>rèn tư duy phản biện</strong> và tự bộc lộ quan điểm giá trị.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Nhóm 2: Các phương pháp khám phá, thực hành, trải nghiệm ★</strong><br/><em>(Chuyển hóa nhận thức thành hành động &amp; thói quen)</em></td>
                    <td>
                      • <strong>Phương pháp giải quyết vấn đề (04 bước, tr. 96):</strong> (1) <em>Nhận biết, phát hiện vấn đề</em> → (2) <em>Lập kế hoạch giải quyết vấn đề</em> → (3) <em>Tổ chức thực hiện giải quyết vấn đề</em> → (4) <em>Kiểm tra, đánh giá và rút kết luận</em>.<br/>
                      • <strong>Phương pháp thực hành – rèn luyện (tập thói quen):</strong> tổ chức cho HS lặp lại hành vi chuẩn mực trong các hoàn cảnh thực tế (5 yêu cầu: làm mẫu rõ quy tắc → luyện tập thường xuyên → gắn tình huống sống → kiểm tra nhắc nhở → chuyển thành tự kiểm tra).<br/>
                      • <strong>Phương pháp hợp tác trong nhóm (03 bước cơ bản, tr. 99):</strong> (1) <em>Tổ chức nhóm và giao nhiệm vụ</em> → (2) <em>Tổ chức hoạt động hợp tác giải quyết nhiệm vụ</em> → (3) <em>Trình bày sản phẩm và đánh giá kết quả</em>.<br/>
                      • <strong>Phương pháp tổ chức dự án (03 định hướng cốt lõi, tr. 100–101):</strong> <em>Định hướng thực tiễn</em> (gắn vấn đề đời sống thật) – <em>Định hướng học sinh</em> (HS tự chủ lập kế hoạch, thực hiện) – <em>Định hướng sản phẩm</em> (tạo ra sản phẩm vật chất/tinh thần công bố được).
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Nhóm 3: Các phương pháp kích thích và điều chỉnh hành vi</strong><br/><em>(Củng cố hành vi tốt, uốn nắn lệch chuẩn)</em></td>
                    <td>
                      • <strong>Thi đua:</strong> khơi dậy nỗ lực vươn lên lành mạnh, tương trợ nhau cùng tiến bộ (chống bệnh thành tích, cay cú thắng thua).<br/>
                      • <strong>Khen thưởng:</strong> biểu dương kịp thời, công bằng, đúng mức, chú trọng khích lệ cả sự nỗ lực tiến bộ của HS yếu/cá biệt và có sự đồng thuận của dư luận tập thể.<br/>
                      • <strong>Trách phạt:</strong> biện pháp điều chỉnh khi HS vi phạm có ý thức nhằm giúp HS nhận ra lỗi và sửa chữa. <strong>Nguyên tắc bắt buộc:</strong> khách quan, thận trọng, tôn trọng nhân phẩm (không nhục mạ, không bạo lực thân thể) và <strong>tuyệt đối KHÔNG trách phạt cả tập thể học sinh</strong>.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4>3. Đánh giá kết quả giáo dục & 4 Điều kiện tổ chức HĐGD (Mục 3.3.4 – 3.3.5, tr. 104–108)</h4>
            <ul>
              <li><strong>Văn bản pháp lí đánh giá học sinh hiện hành:</strong>
                <ul>
                  <li><strong>Cấp Tiểu học — Thông tư 27/2020/TT-BGDĐT:</strong> Đánh giá vì sự tiến bộ của HS; kết hợp đánh giá thường xuyên (nhận xét, lời nói, biểu hiện) và đánh giá định kì; xếp loại sự hình thành phẩm chất, năng lực theo 3 mức: <em>Tốt – Đạt – Cần cố gắng</em>; kết quả giáo dục tổng hợp cuối năm: <em>Hoàn thành xuất sắc, Hoàn thành tốt, Hoàn thành, Chưa hoàn thành</em>.</li>
                  <li><strong>Cấp THCS &amp; THPT — Thông tư 22/2021/TT-BGDĐT:</strong> Kết hợp đánh giá bằng nhận xét và đánh giá bằng điểm số; kết quả rèn luyện (hạnh kiểm cũ) từng học kì và cả năm học của HS được đánh giá theo <strong>04 mức: Tốt – Khá – Đạt – Chưa đạt</strong> (không còn gọi là “Hạnh kiểm Yếu/Kém”).</li>
                </ul>
              </li>
              <li><strong>4 Điều kiện bảo đảm tổ chức HĐGD hiệu quả ở trường phổ thông (tr. 107–108):</strong> (1) Tổ chức và quản lí nhà trường dân chủ, khoa học theo đúng Điều lệ; (2) Đội ngũ cán bộ quản lí, giáo viên, nhân viên đủ số lượng, 100% đạt chuẩn đào tạo trở lên và đạt Chuẩn nghề nghiệp; (3) Nguồn lực tài chính, cơ sở vật chất, khối phòng học tập – phòng chức năng – thư viện – sân bãi đáp ứng chương trình; (4) Đẩy mạnh <strong>xã hội hóa giáo dục</strong>, huy động sức mạnh toàn xã hội cùng chăm lo giáo dục.</li>
            </ul>
          `,
          concepts: [
            { title: "Công thức vàng CT 2018 (5–3–7)", body: "5 Phẩm chất (Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm) • 3 Năng lực chung • 7 Năng lực đặc thù." },
            { title: "Quy trình các PP Nhóm 2 ★", body: "Giải quyết vấn đề: 4 bước • Hợp tác nhóm: 3 bước • Tổ chức dự án: 3 định hướng (Thực tiễn – Học sinh – Sản phẩm)." },
            { title: "Hai Thông tư đánh giá HS", body: "Tiểu học: Thông tư 27/2020/TT-BGDĐT • THCS & THPT: Thông tư 22/2021/TT-BGDĐT (4 mức rèn luyện: Tốt, Khá, Đạt, Chưa đạt)." },
            { title: "Giới hạn của Trách phạt", body: "Chỉ dùng khi cần thiết, đảm bảo công bằng, tôn trọng nhân cách và tuyệt đối KHÔNG trách phạt tập thể học sinh." }
          ],
          workedExample: {
            title: "Lựa chọn phương pháp giáo dục tối ưu theo mục tiêu sư phạm",
            problem: "Cô giáo muốn học sinh lớp 11 vừa rèn năng lực tự lập kế hoạch hợp tác dài ngày (3 tuần), vừa vận dụng kiến thức liên môn vào thực tế địa phương để tạo ra bộ ấn phẩm truyền thông 'Nói không với thuốc lá điện tử học đường' trưng bày tại sân trường. Phương pháp giáo dục nào trong Nhóm 2 là phù hợp nhất?",
            steps: [
              "<strong>Bước 1 — Đối chiếu 3 dấu hiệu trong đề bài:</strong> (1) Gắn vấn đề nóng của thực tiễn học đường (<em>định hướng thực tiễn</em>); (2) Học sinh tự chủ lập kế hoạch hợp tác trong 3 tuần (<em>định hướng học sinh</em>); (3) Kết thúc bằng bộ ấn phẩm trưng bày cụ thể (<em>định hướng sản phẩm</em>).",
              "<strong>Bước 2 — Kết luận phương pháp:</strong> Hội đủ cả 3 định hướng đặc trưng của <strong>Phương pháp tổ chức dự án</strong>."
            ],
            answer: "Phương pháp tổ chức dự án (thuộc nhóm phương pháp khám phá, thực hành, trải nghiệm)."
          }
        },

        {
          id: "3.5",
          title: "3.5. Quy trình 5 bước xử lí tình huống giáo dục ở trường phổ thông (Mục 3.3.6)",
          contentHtml: `
            <h4>1. Khái niệm Tình huống giáo dục và Kĩ năng giải quyết tình huống (Giáo trình tr. 108–109)</h4>
            <ul>
              <li><strong>Tình huống:</strong> Là những sự kiện, hoàn cảnh có vấn đề nảy sinh trong hoạt động và giao tiếp buộc chủ thể phải suy nghĩ, lựa chọn cách ứng xử để tháo gỡ.</li>
              <li><strong>Tình huống giáo dục (tình huống sư phạm):</strong> Là hoàn cảnh cụ thể xuất hiện trong quá trình dạy học – giáo dục có chứa đựng <strong>mâu thuẫn sư phạm</strong> (giữa yêu cầu giáo dục với nhận thức/hành vi hiện thời của học sinh, hoặc giữa các chủ thể giáo dục với nhau), đòi hỏi người giáo viên phải nhạy bén ra quyết định tác động kịp thời trên cơ sở khoa học và nhân văn nhằm biến tình huống ấy thành <em>cơ hội giáo dục</em>.</li>
              <li><strong>Kĩ năng giải quyết tình huống giáo dục:</strong> Là khả năng vận dụng tổng hợp tri thức Tâm lí học, Giáo dục học, pháp luật, kinh nghiệm sống và sự khéo léo ứng xử sư phạm để hóa giải mâu thuẫn đạt hiệu quả giáo dục cao nhất.</li>
            </ul>

            <h4>2. Phân tích chi tiết Quy trình 5 bước xử lí tình huống giáo dục chuẩn HCMUE (tr. 109–111)</h4>
            <ol class="step-pill-list">
              <li>
                <strong>Bước 1 — Phân tích các dữ kiện đã cho của tình huống:</strong> Thu thập khách quan và bóc tách đầy đủ các thông tin cốt lõi: <em>Ai là nhân vật chính/phụ? Độ tuổi, tâm lí, hoàn cảnh nào? Hành vi, lời nói, thái độ xảy ra ở đâu, lúc nào (giữa tiết học hay ngoài giờ)? Hậu quả/tác động tức thời đối với lớp học ra sao?</em> (Tuyệt đối không suy diễn chủ quan hay quy chụp ác ý khi chưa đủ dữ kiện).
              </li>
              <li>
                <strong>Bước 2 — Biểu đạt chính xác vấn đề cần giải quyết:</strong> Rút gọn tình huống về đúng <strong>mâu thuẫn sư phạm cốt lõi</strong> dưới dạng câu hỏi hoặc nhiệm vụ hành động kép: vừa xử lí ổn thỏa sự cố trước mắt (<em>xử lí nóng</em>), vừa cảm hóa, tháo gỡ nguyên nhân sâu xa để giáo dục nhân cách lâu dài (<em>xử lí nguội</em>).
              </li>
              <li>
                <strong>Bước 3 — Nêu giả thuyết các phương án giải quyết và lựa chọn phương án tối ưu:</strong> Phác thảo từ 2–3 phương án khả dĩ (tránh phương án độc đoán nóng nảy cũng như phương án buông xuôi làm ngơ), cân nhắc ưu – nhược điểm của từng cách rồi chốt <strong>phương án tối ưu nhất</strong> theo trình tự thao tác sư phạm cụ thể (tức thời trên lớp → gặp riêng tìm hiểu nguyên nhân → phối hợp hỗ trợ khắc phục).
              </li>
              <li>
                <strong>Bước 4 — Chứng minh tính đúng đắn của giả thuyết (phương án tối ưu đã chọn):</strong> Dùng hệ thống <strong>cơ sở lí luận và pháp lí</strong> làm điểm tựa bảo vệ phương án: viện dẫn các <em>Nguyên tắc giáo dục</em> (tôn trọng nhân cách kết hợp yêu cầu hợp lí, phù hợp tâm lí lứa tuổi &amp; cá biệt, giáo dục trong tập thể), quy luật tâm lí lứa tuổi và quy định Điều lệ trường học / Luật Giáo dục.
              </li>
              <li>
                <strong>Bước 5 — Rút ra kết luận và bài học kinh nghiệm sư phạm:</strong> Đúc kết thông điệp phòng ngừa lâu dài cho bản thân người giáo viên, cho tập thể lớp và công tác phối hợp gia đình – nhà trường để tình huống tương tự không tái diễn.
              </li>
            </ol>

            <div class="theory-box">
              <strong>5 Quy tắc vàng khi xử lí tình huống nóng ngay trên lớp học:</strong> (1) <em>Làm chủ cảm xúc bản thân</em> (hít sâu, giọng nói điềm tĩnh, không đôi co tay đôi với HS đang kích động); (2) <em>Ưu tiên an toàn của HS và bảo toàn thời gian học tập của cả lớp</em>; (3) <em>Không làm HS mất thể diện trước đám đông</em> (gặp riêng sau tiết học ở nơi kín đáo, tôn trọng); (4) <em>Tìm hiểu rõ nguyên nhân trước khi phán xét</em>; (5) <em>Mở lối thoát danh dự</em> để HS tự nhận lỗi và sửa sai.
            </div>
          `,
          concepts: [
            { title: "Hạt nhân của Tình huống GD", body: "Luôn chứa đựng MÂU THUẪN SƯ PHẠM cần nhà giáo dục hóa giải để biến sự cố thành cơ hội giáo dục nhân cách." },
            { title: "Thứ tự 5 Bước bất biến ★", body: "1. Phân tích dữ kiện → 2. Biểu đạt vấn đề → 3. Nêu giả thuyết & chọn tối ưu → 4. Chứng minh giả thuyết → 5. Kết luận sư phạm." },
            { title: "Xử lí nóng vs Xử lí nguội", body: "Xử lí nóng trên lớp: hạ nhiệt nhanh, giữ nhịp tiết học • Xử lí nguội sau giờ học: gặp riêng lắng nghe nguyên nhân, cảm hóa sâu." },
            { title: "Điểm tựa ở Bước 4 (Chứng minh)", body: "Luôn gắn với 6 Nguyên tắc HĐGD (đặc biệt NT4 Tôn trọng + yêu cầu hợp lí, NT5 Tâm lí lứa tuổi/cá biệt) và Điều lệ trường học." }
          ],
          workedExample: {
            title: "Áp dụng nhanh khung 5 bước vào tình huống học sinh vò nát bài kiểm tra",
            problem: "Khi trả bài kiểm tra giữa kì lớp 10, em K nhận bài điểm 3 liền đỏ mặt vò nát tờ giấy nhét vào hộc bàn và gục đầu xuống trước ánh mắt sững sờ của cả lớp. Hãy phác thảo 5 bước xử lí chuẩn của giáo viên.",
            steps: [
              "<strong>Bước 1 (Phân tích dữ kiện):</strong> K là HS lớp 10 (tuổi đầu THPT rất trọng sĩ diện trước bạn bè); điểm 3 gây sốc tâm lí dẫn tới phản ứng bộc phát vò bài, nhưng K chưa có lời lẽ hỗn láo thách thức và tiết học vẫn đang diễn ra.",
              "<strong>Bước 2 (Biểu đạt vấn đề):</strong> Làm sao vừa giữ bình tĩnh ổn định lớp để tiếp tục chữa bài chung, không đẩy K vào thế chống đối cực đoan, vừa giúp K nhận ra hành vi chưa đúng và tìm cách cải thiện học lực?",
              "<strong>Bước 3 (Giả thuyết &amp; chọn phương án tối ưu):</strong> Tạm thời không quát mắng hay bắt K đứng dậy xin lỗi ngay trước lớp; cô điềm tĩnh chuyển sang chữa các lỗi sai phổ biến của lớp và hẹn K cuối giờ ở lại trao đổi riêng 5 phút. Khi gặp riêng, cô lắng nghe lí do K làm bài kém, phân tích nhẹ nhàng để K tự nhận việc vò bài là thiếu tôn trọng công sức thầy trò, hướng dẫn cách ôn lại phần hổng và cho K cơ hội gỡ điểm.",
              "<strong>Bước 4 (Chứng minh giả thuyết):</strong> Đảm bảo nguyên tắc <em>Tôn trọng nhân cách kết hợp yêu cầu hợp lí</em>, phù hợp <em>đặc điểm tâm lí tuổi 15–16</em> giàu tự trọng và bảo vệ quyền học tập của tập thể lớp.",
              "<strong>Bước 5 (Kết luận sư phạm):</strong> Khi trả bài điểm thấp cần tế nhị (úp mặt điểm, kèm lời phê khích lệ hướng sửa) và theo sát hỗ trợ sớm học sinh hổng kiến thức."
            ],
            answer: "Hạ nhiệt trên lớp → Gặp riêng cuối giờ lắng nghe nguyên nhân → Giúp HS tự nhận lỗi và lập kế hoạch gỡ điểm."
          }
        }
      ]
    },

    // =========================================================================
    // CHƯƠNG 4: CÔNG TÁC CHỦ NHIỆM LỚP Ở NHÀ TRƯỜNG PHỔ THÔNG (Giáo trình tr. 112 – 143)
    // =========================================================================
    {
      id: 4,
      code: "Chương 4",
      shortTitle: "Công tác chủ nhiệm lớp",
      title: "Công tác chủ nhiệm lớp ở nhà trường phổ thông",
      subtitle: "Giáo trình tr. 112–143 • Vai trò, 4 Chức năng & Nhiệm vụ GVCN (4.1), 7 Nội dung & Phương pháp công tác chủ nhiệm (4.2), Phẩm chất & Năng lực của GVCN (4.3)",
      examWeight: "Tần suất rất cao cả lý thuyết lẫn tình huống: 4 chức năng GVCN, 6 bước kế hoạch, 3 giai đoạn tập thể HS & đánh giá TT 27/22",
      relatedVisualizer: "collective",
      overview:
        "Chương 4 đi sâu vào nghiệp vụ cốt lõi của người giáo viên phổ thông theo đúng 3 phần trong Giáo trình ĐHSP TP.HCM (2023, tr. 112–143): (4.1) Vị trí, 4 chức năng và hệ thống nhiệm vụ – quyền hạn của giáo viên chủ nhiệm lớp theo Điều lệ Tiểu học và Trung học 2020; (4.2) Bảy nội dung và phương pháp công tác chủ nhiệm — từ tìm hiểu phân loại học sinh (5 cách), xây dựng kế hoạch chủ nhiệm (6 bước), xây dựng tập thể học sinh tự quản (4 đặc trưng, 3 giai đoạn, 4 biện pháp), tổ chức HĐGD toàn diện, kiến tạo môi trường lớp học an toàn, phối hợp lực lượng trong – ngoài trường đến đánh giá kết quả rèn luyện; (4.3) Sáu yêu cầu về phẩm chất và năng lực đặc thù của người GVCN.",
      mindset: {
        approach: [
          "Đọc cực kỹ từ khóa định danh khi đề hỏi về 4 chức năng của GVCN: hỏi chức năng ĐẦU TIÊN → chọn 'Quản lí – giáo dục toàn diện học sinh một lớp'; hỏi chức năng ĐẶC TRƯNG → chọn 'Cố vấn cho hoạt động tự quản của tập thể học sinh'; hỏi CẦU NỐI trong nhà trường → chủ yếu giữa Tập thể HS ↔ Ban giám hiệu (& các GVBM); hỏi PHỐI HỢP ngoài trường → Gia đình, Ban đại diện CMHS, cộng đồng xã hội.",
          "Với 6 bước lập kế hoạch chủ nhiệm lớp, luôn nhẩm thần chú P – M – N – B – P – Đ: Phân tích tình hình (1) → Mục tiêu (2) → Nội dung HĐGD cụ thể (3) → Biện pháp & điều kiện (4) → Phân công & tiến độ (5) → Định hướng kiểm tra, điều chỉnh (6).",
          "Với 3 giai đoạn phát triển tập thể học sinh: GĐ1 Rời rạc (GVCN đôn đốc trực tiếp) → GĐ2 Phân hóa 3 nhóm tích cực / chậm tiến / cá biệt (GVCN dựa vào đội ngũ cốt cán) → GĐ3 Tự quản vững mạnh (DƯ LUẬN TẬP THỂ lành mạnh điều chỉnh hành vi mạnh nhất)."
        ],
        examTips: [
          "Tìm hiểu học sinh là công việc ĐẦU TIÊN khi nhận lớp mới nhưng phải tiến hành THƯỜNG XUYÊN, LIÊN TỤC suốt cả năm học (mọi đáp án nói 'chỉ làm một lần đầu năm' đều sai!).",
          "Trong 4 đặc trưng của tập thể học sinh, hễ thấy phương án 'Có tiêu chí chung' thì khoanh ngay khi đề hỏi 'Đâu KHÔNG phải đặc trưng' (chuẩn phải là: Mục đích chung, Hoạt động chung, Hệ thống quan hệ phức hợp, và Cán bộ tự quản bầu chọn).",
          "Trong các biện pháp nâng cao học tập của lớp chủ nhiệm, 'Đổi mới nội quy lớp học liên tục' là phương án SAI vì nội quy, nề nếp cần sự ổn định, nhất quán để tạo thói quen."
        ],
        commonTraps: [
          { trap: "Hiểu chức năng 'Cố vấn tự quản' là GVCN giao khoán hết mọi việc cho lớp trưởng hoặc ngược lại tự tay làm thay hết cho yên tâm", fix: "Cố vấn tự quản nghĩa là GVCN hướng dẫn phương pháp, gợi mở kế hoạch và đồng hành giám sát tinh tế — KHÔNG làm thay bao biện, cũng KHÔNG khoán trắng bỏ mặc." },
          { trap: "Chọn 'Đơn xin chuyển lớp' nằm trong bộ hồ sơ cơ bản để GVCN nghiên cứu tìm hiểu toàn lớp đầu năm", fix: "Hồ sơ cơ bản tìm hiểu HS gồm: sơ yếu lí lịch, học bạ, sổ liên lạc / sổ theo dõi học tập rèn luyện. Đơn xin chuyển lớp là giấy tờ hành chính cá biệt!" },
          { trap: "Tưởng rằng GVCN có nhiệm vụ trực tiếp đứng ra thu giữ, quản lí quỹ tiền của Ban đại diện cha mẹ học sinh lớp", fix: "Theo Thông tư 55/2011/TT-BGDĐT và Điều lệ trường học, kinh phí hoạt động của Ban đại diện CMHS do Ban đại diện CMHS quản lí theo nguyên tắc tự nguyện, công khai; GVCN không tự ý thu giữ tài chính này." },
          { trap: "Nhầm Thông tư đánh giá kết quả rèn luyện giữa Tiểu học và THCS/THPT", fix: "Tiểu học áp dụng Điều 16 TT 27/2020/TT-BGDĐT; THCS & THPT áp dụng Điều 20 TT 22/2021/TT-BGDĐT." }
        ]
      },
      sections: [
        {
          id: "4.1",
          title: "4.1. Vị trí, 4 Chức năng & Nhiệm vụ – Quyền hạn của Giáo viên chủ nhiệm (Mục 4.1)",
          contentHtml: `
            <h4>1. Vị trí và 4 Chức năng cốt lõi của Giáo viên chủ nhiệm lớp (Giáo trình tr. 112–116)</h4>
            <p>Ở trường phổ thông, <strong>giáo viên chủ nhiệm (GVCN)</strong> là người giáo viên bộ môn có phẩm chất, kinh nghiệm sư phạm và uy tín được Hiệu trưởng phân công phụ trách toàn diện một lớp học cụ thể; là <em>“linh hồn”</em> quy tụ các lực lượng sư phạm xoay quanh học sinh lớp mình. Giáo trình xác định <strong>04 chức năng cơ bản</strong> của GVCN:</p>
            <ol class="step-pill-list">
              <li>
                <strong>(1) Chức năng quản lí – giáo dục toàn diện học sinh một lớp (Chức năng ĐẦU TIÊN ★):</strong> GVCN thay mặt Hiệu trưởng quản lí toàn bộ hoạt động học tập, rèn luyện đạo đức, kỉ luật, chuyên cần, sức khỏe và đời sống tâm lí của học sinh trong lớp. Trong công tác chủ nhiệm, <em>quản lí</em> và <em>giáo dục</em> gắn bó biện chứng: quản lí bằng kỉ cương để tạo môi trường giáo dục, và giáo dục nâng cao ý thức tự giác để việc quản lí trở nên nhân văn, bền vững.
              </li>
              <li>
                <strong>(2) Chức năng cố vấn cho hoạt động tự quản của tập thể học sinh (Chức năng ĐẶC TRƯNG NHẤT ★):</strong> Khác với người quản lí hành chính ra mệnh lệnh một chiều, nét đặc trưng nghề nghiệp độc đáo nhất của GVCN là đóng vai trò <strong>nhà cố vấn sư phạm</strong> đứng sau nâng đỡ đội ngũ Ban cán sự lớp, Chi đoàn/Chi đội để học sinh tự tổ chức, tự điều hành và tự kiểm tra công việc của lớp. GVCN tuân thủ nguyên tắc kép: <strong>không bao biện làm thay</strong> (khiến HS ỷ lại, thụ động) và <strong>không khoán trắng bỏ mặc</strong> (khiến lớp tự phát, lệch hướng).
              </li>
              <li>
                <strong>(3) Chức năng đại diện và làm cầu nối hai chiều trong nhà trường:</strong> GVCN là nhịp cầu kết nối chủ yếu giữa <strong>Tập thể học sinh lớp chủ nhiệm ↔ Ban giám hiệu, các giáo viên bộ môn và tổ chức Đoàn/Đội</strong>:
                <ul>
                  <li><em>Chiều từ nhà trường xuống lớp:</em> Truyền đạt, cụ thể hóa chủ trương, kế hoạch, nội quy của Hiệu trưởng và nhà trường tới từng học sinh.</li>
                  <li><em>Chiều từ lớp lên nhà trường:</em> Đại diện phản ánh trung thực tâm tư, nguyện vọng và <strong>bảo vệ các quyền lợi chính đáng, hợp pháp</strong> của học sinh lớp mình trước Ban giám hiệu, Hội đồng kỉ luật, Hội đồng thi đua khen thưởng và giáo viên bộ môn.</li>
                </ul>
              </li>
              <li>
                <strong>(4) Chức năng phối hợp thống nhất các lực lượng giáo dục ngoài nhà trường:</strong> Chủ động kết nối thường xuyên với cha mẹ học sinh, Ban đại diện CMHS lớp, chính quyền, công an và các đoàn thể văn hóa – xã hội tại địa phương để tạo môi trường giáo dục đồng thuận, ngăn chặn tệ nạn và hỗ trợ học sinh có hoàn cảnh khó khăn.
              </li>
            </ol>

            <h4>2. Nhiệm vụ và Quyền hạn của GVCN theo Điều lệ trường học 2020 (tr. 116–117)</h4>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Cấp học</th>
                    <th>Hệ thống Nhiệm vụ &amp; Quyền hạn pháp lý trọng tâm của GVCN</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>GVCN Tiểu học</strong><br/><em>(Khoản 2 Điều 27 &amp; Điều 29 TT 28/2020/TT-BGDĐT)</em></td>
                    <td>
                      (a) Chủ động nắm bắt thông tin từng HS lớp được phân công; xây dựng kế hoạch các HĐGD thể hiện rõ mục tiêu, nội dung, phương pháp bảo đảm tính khả thi, phù hợp đặc điểm HS và hoàn cảnh thực tế;<br/>
                      (b) Thực hiện các HĐGD theo kế hoạch đã xây dựng và được <strong>Hiệu trưởng phê duyệt</strong>;<br/>
                      (c) Phối hợp chặt chẽ với cha mẹ HS hoặc người giám hộ, GV tổng phụ trách Đội, các GV bộ môn và tổ chức xã hội để hỗ trợ, giám sát việc học tập, rèn luyện của HS; tổng hợp nhận xét, đánh giá HS cuối kì I và cuối năm học;<br/>
                      (d) Báo cáo thường kì hoặc đột xuất về tình hình của lớp với Hiệu trưởng.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>GVCN THCS &amp; THPT</strong><br/><em>(Khoản 2 Điều 27 &amp; Khoản 2 Điều 29 TT 32/2020/TT-BGDĐT)</em></td>
                    <td>
                      Ngoài nhiệm vụ chung của GV bộ môn, GVCN thực hiện:<br/>
                      (a) Xây dựng và triển khai kế hoạch HĐGD của lớp phù hợp lứa tuổi;<br/>
                      (b) Phối hợp với các GV bộ môn, Đoàn TN, Đội TNTP, gia đình và Ban đại diện CMHS để giáo dục toàn diện, tư vấn tâm lí, hướng nghiệp cho HS;<br/>
                      (c) Tổ chức tiết Sinh hoạt lớp, HĐTN-HN và tổng hợp đánh giá kết quả rèn luyện học kì, cả năm theo <strong>TT 22/2021</strong>.<br/>
                      • <strong>5 Quyền hạn riêng của GVCN (Khoản 2 Điều 29 TT 32/2020):</strong> (1) Được dự các giờ học, hoạt động giáo dục khác của HS lớp mình chủ nhiệm; (2) Được dự các cuộc họp của Hội đồng khen thưởng và Hội đồng kỉ luật khi giải quyết những vấn đề có liên quan đến HS của lớp mình; (3) Được dự các lớp bồi dưỡng, hội nghị chuyên đề về công tác chủ nhiệm; (4) <strong>Được quyền cho phép cá nhân học sinh có lí do chính đáng nghỉ học không quá 03 ngày liên tục</strong>; (5) Được giảm định mức giờ dạy theo quy định (thường tính 04 tiết/tuần ở THCS, THPT).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "Chức năng ĐẦU TIÊN vs ĐẶC TRƯNG ★", body: "ĐẦU TIÊN = Quản lí – giáo dục toàn diện học sinh một lớp • ĐẶC TRƯNG = Cố vấn cho hoạt động tự quản của tập thể học sinh." },
            { title: "Cầu nối đại diện hai chiều", body: "Truyền đạt chủ trương BGH xuống lớp VÀ đại diện bảo vệ quyền lợi, phản ánh nguyện vọng chính đáng của HS lên nhà trường." },
            { title: "Quyền cho phép HS nghỉ học", body: "Theo Khoản 2 Điều 29 TT 32/2020: GVCN trung học được quyền cho phép cá nhân HS có lí do chính đáng nghỉ học không quá 03 ngày liên tục." },
            { title: "Phê duyệt Kế hoạch chủ nhiệm", body: "Kế hoạch hoạt động giáo dục của lớp do GVCN xây dựng phải trình và được HIỆU TRƯỞNG PHÊ DUYỆT trước khi triển khai." }
          ],
          workedExample: {
            title: "Phân tích chức năng cầu nối hai chiều của GVCN trong tình huống thực tế",
            problem: "Tập thể học sinh lớp 12A4 phản ánh với thầy chủ nhiệm G rằng một giáo viên bộ môn mới về trường giảng bài quá nhanh và dùng nhiều thuật ngữ khó hiểu khiến cả lớp không theo kịp, nhiều em định tự ý viết đơn tập thể xin đổi giáo viên. Thầy G nên thực hiện chức năng cầu nối như thế nào?",
            steps: [
              "<strong>Bước 1 — Tiếp nhận tâm tư học sinh và ổn định lớp:</strong> Lắng nghe nghiêm túc ý kiến của lớp 12A4, giải thích để các em không tự phát gửi đơn tập thể gây tổn thương quan hệ thầy trò, đồng thời hướng dẫn các em cách chuẩn bị bài trước khi lên lớp.",
              "<strong>Bước 2 — Trao đổi khéo léo, chân tình với giáo viên bộ môn (hoặc Tổ trưởng/BGH nếu cần):</strong> Với tư cách cầu nối đồng nghiệp trong tập thể sư phạm thống nhất, thầy G chia sẻ riêng tế nhị về đặc điểm mặt bằng nhận thức của lớp 12A4 để giáo viên bộ môn điều chỉnh tốc độ giảng và tăng ví dụ minh họa.",
              "<strong>Bước 3 — Theo dõi phản hồi hai chiều:</strong> Dự giờ hỗ trợ lớp và ghi nhận sự tiến bộ để cả thầy bộ môn lẫn học sinh gắn kết tốt hơn."
            ],
            answer: "Thực hiện chức năng cầu nối hai chiều: vừa bảo vệ nhu cầu học tập chính đáng của học sinh, vừa giữ gìn uy tín đồng nghiệp và sự thống nhất của tập thể sư phạm."
          }
        },

        {
          id: "4.2",
          title: "4.2. Tìm hiểu, phân loại học sinh & Kế hoạch chủ nhiệm 6 bước (Mục 4.2.1 – 4.2.2)",
          contentHtml: `
            <h4>1. Tìm hiểu và phân loại học sinh lớp chủ nhiệm (Mục 4.2.1, tr. 117–120)</h4>
            <p>K.D. Usinxki từng viết: <em>“Muốn giáo dục con người về mọi mặt thì phải hiểu con người về mọi mặt”</em>. Tìm hiểu học sinh là <strong>khâu mở đầu (công việc đầu tiên)</strong> ngay khi nhận lớp và phải được tiến hành <strong>thường xuyên, liên tục trong suốt cả năm học</strong> vì tâm sinh lí học sinh luôn biến đổi.</p>
            <ul>
              <li><strong>Nội dung cần tìm hiểu toàn diện trên 2 cấp độ:</strong>
                <ul>
                  <li><em>Ở cấp độ tập thể lớp:</em> Sĩ số, cơ cấu giới tính/địa bàn, truyền thống lớp những năm trước, bầu không khí tâm lí, mức độ đoàn kết, năng lực đội ngũ cán sự cũ và các nhóm nhỏ không chính thức trong lớp.</li>
                  <li><em>Ở cấp độ từng cá nhân học sinh:</em> Thể chất – sức khỏe; hoàn cảnh kinh tế và bầu không khí gia đình (cha mẹ li hôn, đi làm xa, mồ côi, hộ nghèo...); năng lực nhận thức, kết quả học tập từng môn; phẩm chất đạo đức, tính cách, khí chất, sở thích, năng khiếu, ước mơ nghề nghiệp và nhóm bạn thân.</li>
                </ul>
              </li>
              <li><strong>5 Phương pháp / cách thức tìm hiểu học sinh chuẩn giáo trình (tr. 118–119):</strong>
                <ol>
                  <li><strong>Nghiên cứu hồ sơ học sinh:</strong> Sơ yếu lí lịch, học bạ các năm trước, sổ liên lạc, sổ gọi tên ghi điểm, sổ đầu bài, hồ sơ y tế. <em>(Bẫy đề thi: “Đơn xin chuyển lớp” KHÔNG thuộc bộ hồ sơ cơ bản tìm hiểu toàn lớp!).</em></li>
                  <li><strong>Quan sát sư phạm có chủ đích:</strong> Quan sát biểu hiện tự nhiên của HS trong giờ học, giờ ra chơi, lao động, ngoại khóa và giao tiếp với bạn bè.</li>
                  <li><strong>Đàm thoại, trò chuyện tâm tình:</strong> Trao đổi trực tiếp cởi mở với cá nhân HS, hoặc trao đổi gián tiếp qua GVCN năm trước, GV bộ môn, cha mẹ HS và bạn cùng tổ.</li>
                  <li><strong>Nghiên cứu sản phẩm hoạt động của học sinh:</strong> Bài kiểm tra, vở ghi chép, bài văn, tranh vẽ, nhật ký chia sẻ, sản phẩm dự án/lao động.</li>
                  <li><strong>Điều tra bằng phiếu hỏi / phiếu khảo sát đầu năm (ankét):</strong> Thu thập nhanh thông tin tự bạch về sở trường, nguyện vọng chỗ ngồi, mục tiêu học tập, khó khăn cần GVCN hỗ trợ.</li>
                </ol>
              </li>
              <li><strong>Phân loại học sinh mang tính sư phạm – phát triển:</strong> Phân nhóm theo học lực, mức độ rèn luyện, năng khiếu, hoàn cảnh đặc biệt nhằm <strong>cá biệt hóa biện pháp hỗ trợ</strong> (tuyệt đối không phân loại để dán nhãn định kiến hay phân biệt đối xử!).</li>
            </ul>

            <h4>2. Xây dựng kế hoạch công tác chủ nhiệm lớp — 5 Căn cứ, 3 Tính chất & 6 Bước (Mục 4.2.2, tr. 120–122)</h4>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>5 Căn cứ xây dựng kế hoạch (tr. 120):</strong><br/>
                (1) Mục tiêu cấp học &amp; nhiệm vụ năm học của ngành;<br/>
                (2) Kế hoạch giáo dục chung của nhà trường &amp; Đoàn/Đội;<br/>
                (3) Kết quả khảo sát đặc điểm thực tế của tập thể &amp; cá nhân HS lớp chủ nhiệm;<br/>
                (4) Điều kiện CSVC, nguồn lực của trường &amp; hội CMHS;<br/>
                (5) Năng lực, kinh nghiệm của bản thân GVCN.
              </div>
              <div class="theory-box">
                <strong>3 Yêu cầu / Tính chất bắt buộc của kế hoạch:</strong><br/>
                • <strong>Tính toàn diện:</strong> Bao quát đủ các mặt Đức – Trí – Thể – Mĩ – Hướng nghiệp và mọi nhóm đối tượng HS.<br/>
                • <strong>Tính cụ thể, khả thi:</strong> Rõ việc, rõ người phụ trách, rõ mốc thời gian tuần/tháng/học kì và sản phẩm đầu ra.<br/>
                • <strong>Tính trọng tâm:</strong> Xác định đúng khâu đột phá ưu tiên của lớp trong từng giai đoạn, tránh dàn trải hình thức.
              </div>
            </div>

            <p><strong>Quy trình 6 bước xây dựng kế hoạch chủ nhiệm lớp (Thần chú: P – M – N – B – P – Đ, tr. 121–122):</strong></p>
            <ol class="step-pill-list">
              <li><strong>Bước 1 — Phân tích đặc điểm tình hình lớp học:</strong> Tổng hợp thuận lợi, khó khăn, điểm mạnh, hạn chế từ khâu tìm hiểu học sinh và bối cảnh nhà trường – gia đình.</li>
              <li><strong>Bước 2 — Xác định mục tiêu chung và các mục tiêu cụ thể cần đạt:</strong> Đặt chỉ tiêu phấn đấu thiết thực về học tập, rèn luyện phẩm chất, nề nếp chuyên cần và hoạt động phong trào.</li>
              <li><strong>Bước 3 — Xây dựng hệ thống nội dung các hoạt động giáo dục cụ thể:</strong> Thiết kế các chủ đề sinh hoạt theo từng tháng/học kì tương ứng với mục tiêu đã xác định.</li>
              <li><strong>Bước 4 — Xác định các biện pháp sư phạm và điều kiện thực hiện:</strong> Lựa chọn cách thức tổ chức, kinh phí, phương tiện đảm bảo cho từng nội dung hoạt động.</li>
              <li><strong>Bước 5 — Phân công lực lượng thực hiện và lập lịch trình tiến độ thời gian:</strong> Giao rõ vai trò cho GVCN, Ban cán sự lớp, Chi đoàn/Chi đội, GVBM, Ban đại diện CMHS theo mốc thời gian cụ thể.</li>
              <li><strong>Bước 6 — Định hướng kiểm tra, đánh giá và điều chỉnh kế hoạch:</strong> Xác định tiêu chí rà soát định kì để kịp thời bổ sung, điều chỉnh kế hoạch sát biến động thực tế (trình Hiệu trưởng phê duyệt và thảo luận dân chủ trước lớp).</li>
            </ol>
          `,
          concepts: [
            { title: "Nguyên tắc Tìm hiểu HS", body: "Là công việc ĐẦU TIÊN khi nhận lớp mới VÀ phải thực hiện THƯỜNG XUYÊN, LIÊN TỤC suốt cả năm học." },
            { title: "5 Cách tìm hiểu HS", body: "1. Nghiên cứu hồ sơ (lí lịch, học bạ, sổ LL) • 2. Quan sát • 3. Trò chuyện • 4. Sản phẩm HĐ • 5. Phiếu khảo sát." },
            { title: "3 Tính chất của Kế hoạch CN", body: "Tính TOÀN DIỆN • Tính CỤ THỂ (khả thi) • Tính TRỌNG TÂM." },
            { title: "Thần chú 6 Bước: P–M–N–B–P–Đ ★", body: "1. Phân tích tình hình → 2. Mục tiêu → 3. Nội dung cụ thể → 4. Biện pháp & điều kiện → 5. Phân công & tiến độ → 6. Định hướng kiểm tra, điều chỉnh." }
          ],
          workedExample: {
            title: "Tránh bẫy đảo thứ tự các bước trong quy trình xây dựng kế hoạch chủ nhiệm",
            problem: "Đề thi cho 4 phương án sắp xếp 6 bước lập kế hoạch chủ nhiệm lớp, trong đó Phương án A xếp 'Xây dựng biện pháp → Xây dựng nội dung', còn Phương án B xếp 'Xác định mục tiêu → Xây dựng nội dung HĐGD cụ thể → Xác định biện pháp, điều kiện'. Hãy giải thích vì sao Phương án B mới đúng.",
            steps: [
              "<strong>Bước 1 — Xét lôgíc hệ thống sư phạm:</strong> Phải biết lớp đang ở đâu (<em>Phân tích tình hình</em>) → muốn đưa lớp tới đích nào (<em>Mục tiêu</em>) → cần tổ chức những việc gì để đạt đích ấy (<em>Nội dung</em>) → làm bằng cách nào và cần nguồn lực gì (<em>Biện pháp &amp; điều kiện</em>).",
              "<strong>Bước 2 — Đối chiếu thần chú P – M – N – B – P – Đ:</strong> Chữ <strong>N (Nội dung)</strong> luôn đứng ngay sau <strong>M (Mục tiêu)</strong> và đứng trước <strong>B (Biện pháp)</strong>."
            ],
            answer: "Chọn Phương án B theo đúng thứ tự 6 bước chuẩn: Phân tích → Mục tiêu → Nội dung → Biện pháp/điều kiện → Phân công/tiến độ → Định hướng kiểm tra, điều chỉnh."
          }
        },

        {
          id: "4.3",
          title: "4.3. Xây dựng và giáo dục tập thể học sinh vững mạnh (Mục 4.2.3)",
          contentHtml: `
            <h4>1. Khái niệm và 4 Đặc trưng cơ bản của Tập thể học sinh (Giáo trình tr. 122–124)</h4>
            <p>Không phải bất kì đám đông học sinh nào ngồi chung một phòng học cũng nghiễm nhiên là một <em>tập thể</em> theo đúng nghĩa Giáo dục học. <strong>Tập thể học sinh</strong> là một cộng đồng xã hội có tổ chức chặt chẽ, thống nhất cao ở trường phổ thông, hội tụ đủ <strong>04 đặc trưng bản chất</strong>:</p>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>(1) Có mục đích chung thống nhất và mang giá trị xã hội:</strong> Mục tiêu học tập, rèn luyện của lớp hòa nhịp với mục tiêu chung của nhà trường và xã hội.<br/>
                <strong>(2) Có hoạt động chung đa dạng, thiết thực:</strong> Học tập, sinh hoạt chủ đề, lao động, văn nghệ, thể thao, tình nguyện đòi hỏi sự hiệp đồng của mọi thành viên.
              </div>
              <div class="theory-box">
                <strong>(3) Có hệ thống quan hệ phức hợp gắn bó trách nhiệm &amp; thân ái:</strong> Kết hợp quan hệ công việc – trách nhiệm bình đẳng (lệ thuộc có kỉ luật) với quan hệ tình bạn nhân ái, tương trợ.<br/>
                <strong>(4) Có cơ quan (hệ thống cán bộ) tự quản do chính tập thể học sinh bầu chọn dân chủ:</strong> Đại diện ý chí và điều hành nền nếp tự quản của lớp. <em>(Bẫy thi: “Có tiêu chí chung” KHÔNG phải là 1 trong 4 đặc trưng này!).</em>
              </div>
            </div>

            <h4>2. Ba giai đoạn phát triển của Tập thể học sinh & Chiến lược của GVCN (tr. 124–125)</h4>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Giai đoạn phát triển</th>
                    <th>Đặc điểm tâm lí – tổ chức của lớp học</th>
                    <th>Chiến lược tác động tương ứng của GVCN</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Giai đoạn 1: Tập thể mới hình thành (Rời rạc)</strong></td>
                    <td>HS mới tập hợp, chưa hiểu rõ nhau, chưa có đội ngũ cốt cán thực chất và chưa hình thành dư luận chung; kỉ luật chủ yếu do chấp hành bên ngoài.</td>
                    <td>GVCN là <strong>người trực tiếp đề ra các yêu cầu sư phạm rõ ràng, dứt khoát</strong>, tổ chức hoạt động làm quen gắn kết và quan sát phát hiện những hạt nhân tích cực đầu tiên.</td>
                  </tr>
                  <tr>
                    <td><strong>Giai đoạn 2: Phân hóa và hình thành hạt nhân tự quản</strong></td>
                    <td>Lớp bắt đầu <strong>phân hóa thành 03 nhóm</strong>: (1) <em>Nhóm tích cực (hạt nhân cốt cán)</em> ủng hộ GVCN; (2) <em>Nhóm trung gian / thụ động / chậm tiến</em>; (3) <em>Nhóm cá biệt</em> hay vi phạm nề nếp.</td>
                    <td>GVCN chuyển sang <strong>tác động song song thông qua đội ngũ cán bộ cốt cán</strong>: bồi dưỡng quyền uy cho Ban cán sự để lôi cuốn nhóm trung gian và cảm hóa nhóm cá biệt.</td>
                  </tr>
                  <tr>
                    <td><strong>Giai đoạn 3: Tập thể phát triển vững mạnh, tự quản cao ★</strong></td>
                    <td>Đa số tuyệt đối các thành viên đoàn kết, tự giác yêu cầu lẫn nhau; hình thành <strong>DƯ LUẬN TẬP THỂ lành mạnh, vững chắc</strong> — lực lượng tinh thần điều chỉnh hành vi cá nhân mạnh mẽ nhất.</td>
                    <td>Tập thể thực sự trở thành <em>chủ thể tự giáo dục</em>; GVCN lui về vị trí <strong>cố vấn tinh tế, định hướng chiến lược</strong> và khơi gợi các mục tiêu sáng tạo cao hơn.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4>3. Bốn biện pháp cơ bản xây dựng và giáo dục Tập thể học sinh (tr. 125–130)</h4>
            <ol class="step-pill-list">
              <li>
                <strong>a) Tổ chức và bồi dưỡng mạng lưới tự quản (Ban cán sự lớp — lực lượng hỗ trợ GVCN đắc lực nhất):</strong> Tổ chức bầu chọn dân chủ, công khai (tránh GVCN áp đặt cảm tính) và bồi dưỡng rõ chức trách cho <strong>05 nhóm vị trí cốt cán (tr. 125–126)</strong>:
                <ul>
                  <li><strong>Lớp trưởng:</strong> Phụ trách điều hành chung toàn diện hoạt động tự quản của lớp, chủ trì sinh hoạt lớp, giữ liên hệ trực tiếp với GVCN và BGH.</li>
                  <li><strong>Lớp phó học tập:</strong> Theo dõi nề nếp chuẩn bị bài, điều phối đôi bạn cùng tiến, nhóm học tập, tổng hợp thắc mắc học thuật với GVBM.</li>
                  <li><strong>Lớp phó kỉ luật / lao động – cơ sở vật chất:</strong> Theo dõi chuyên cần, nội quy, trực nhật vệ sinh, bảo quản tài sản – cây xanh lớp học.</li>
                  <li><strong>Lớp phó văn – thể – mĩ (phong trào):</strong> Phối hợp Bí thư Chi đoàn / Chi đội trưởng tổ chức văn nghệ, thể dục thể thao, báo tường, ngoại khóa.</li>
                  <li><strong>Các Tổ trưởng &amp; Cán sự bộ môn:</strong> Đôn đốc sát từng tổ nhỏ (8–12 HS) và làm đầu mối học liệu, bài tập của từng môn học.</li>
                </ul>
              </li>
              <li>
                <strong>b) Xây dựng hệ thống mục tiêu phấn đấu (“Hệ thống viễn cảnh” theo Macarencô, tr. 127):</strong> Thiết kế liên hoàn <em>mục tiêu ngắn hạn / viễn cảnh gần</em> (tuần lễ hoa điểm tốt, dã ngoại cuối tháng), <em>mục tiêu trung hạn</em> (kết quả học kì) và <em>mục tiêu dài hạn / viễn cảnh xa</em> (danh hiệu tập thể xuất sắc cuối năm, đỗ tốt nghiệp/đại học, trưởng thành công dân). Để học sinh không thực hiện yêu cầu một cách <strong>“chiếu lệ”</strong>, yêu cầu đề ra phải đảm bảo <strong>04 điều kiện</strong>: rõ ràng khả thi – có lí do thuyết phục – kiểm tra đánh giá công tâm đến nơi đến chốn – khen chê kịp thời.
              </li>
              <li>
                <strong>c) Giáo dục kỉ luật tích cực, tự giác:</strong> Giúp HS hiểu kỉ luật không phải sự trừng phạt gò bó mà là điều kiện bảo vệ tự do, an toàn học tập của mọi người; rèn thói quen tự kiềm chế, đặt danh dự và lợi ích chính đáng của tập thể lên trên sự ích kỉ cá nhân, ứng xử văn minh.
              </li>
              <li>
                <strong>d) Xây dựng truyền thống tốt đẹp của lớp và nuôi dưỡng dư luận tập thể lành mạnh (05 biện pháp tr. 129):</strong> (1) Đưa sự kiện thực tế ra thảo luận dân chủ để lớp tự phân biệt đúng – sai; (2) Biểu dương gương người tốt việc tốt ngay trong lớp; (3) Tổ chức sinh hoạt truyền thống tự hào về lớp/trường; (4) Đấu tranh phê bình và tự phê bình chân thành, xây dựng (không bêu riếu xúc phạm); (5) Giải tỏa sớm các tin đồn, định kiến lệch lạc của các nhóm nhỏ tiêu cực.
              </li>
            </ol>
          `,
          concepts: [
            { title: "4 Đặc trưng Tập thể HS", body: "1. Mục đích chung • 2. Hoạt động chung • 3. Hệ thống quan hệ phức hợp có trách nhiệm • 4. Cán bộ tự quản bầu chọn dân chủ." },
            { title: "Dấu mốc 3 Giai đoạn Tập thể", body: "GĐ1: Rời rạc (GV trực tiếp) → GĐ2: Phân hóa 3 nhóm (dựa cốt cán) → GĐ3: Tự quản cao với DƯ LUẬN TẬP THỂ lành mạnh." },
            { title: "Sức mạnh điều chỉnh lớn nhất ★", body: "DƯ LUẬN TẬP THỂ LÀNH MẠNH — khi tập thể đạt GĐ3, dư luận chung điều chỉnh hành vi cá nhân mạnh hơn mọi mệnh lệnh áp đặt." },
            { title: "Lực lượng hỗ trợ đắc lực nhất", body: "Đội ngũ BAN CÁN SỰ LỚP (Lớp trưởng, các Lớp phó, Tổ trưởng, Cán sự bộ môn) được bầu chọn dân chủ và bồi dưỡng kĩ năng." }
          ],
          workedExample: {
            title: "Chẩn đoán giai đoạn phát triển tập thể lớp để chọn cách tác động đúng",
            problem: "Lớp 10B3 vừa nhập trường được 2 tuần; học sinh đến từ 6 trường THCS khác nhau còn bỡ ngỡ, ai biết việc người nấy, cán sự tạm thời chưa dám nhắc bạn. Ở thời điểm này, nếu thầy chủ nhiệm giao trắng cho lớp tự họp tự xử lí nề nếp mà không trực tiếp hướng dẫn yêu cầu thì có phù hợp không?",
            steps: [
              "<strong>Bước 1 — Xác định giai đoạn phát triển của lớp 10B3:</strong> Mới nhập học 2 tuần, rời rạc, chưa hình thành cốt cán vững và chưa có dư luận chung → Lớp đang ở <strong>Giai đoạn 1 (mới hình thành)</strong>.",
              "<strong>Bước 2 — Đối chiếu chiến lược của GVCN ở Giai đoạn 1:</strong> Ở GĐ1, nếu GVCN khoán trắng ngay thì lớp sẽ hỗn loạn. Thầy cần <strong>trực tiếp đưa ra hệ thống yêu cầu, quy tắc nề nếp rõ ràng</strong>, đồng thời tổ chức hoạt động gắn kết để phát hiện, kèm cặp đội ngũ cán sự tiến lên GĐ2."
            ],
            answer: "Không phù hợp. Lớp đang ở Giai đoạn 1 nên GVCN phải trực tiếp đề ra yêu cầu rõ ràng và hướng dẫn sát sao để từng bước hình thành đội ngũ cốt cán."
          }
        },

        {
          id: "4.4",
          title: "4.4. Tổ chức HĐGD toàn diện, Môi trường an toàn, Phối hợp lực lượng, Đánh giá HS & Nhân cách GVCN (Mục 4.2.4 – 4.3)",
          contentHtml: `
            <h4>1. Tổ chức hoạt động giáo dục toàn diện & Xây dựng môi trường lớp học an toàn (Giáo trình tr. 130–135)</h4>
            <ul>
              <li><strong>5 Biện pháp trọng tâm nâng cao chất lượng học tập của lớp chủ nhiệm (tr. 130–132):</strong>
                <ol>
                  <li>Giáo dục động cơ, thái độ học tập đúng đắn, trung thực trong thi cử;</li>
                  <li>Xây dựng và duy trì <strong>nề nếp, nội quy học tập ổn định, nghiêm túc</strong> <em>(bẫy đề thi: tuyệt đối KHÔNG “đổi mới nội quy lớp học liên tục” gây xáo trộn!)</em>;</li>
                  <li>Hướng dẫn, rèn luyện phương pháp tự học, ghi chép, quản lí thời gian khoa học;</li>
                  <li>Phối hợp chặt chẽ với các giáo viên bộ môn để kịp thời phụ đạo học sinh yếu kém, hổng kiến thức và bồi dưỡng học sinh có năng khiếu;</li>
                  <li>Tổ chức phong trào học tập hợp tác: đôi bạn cùng tiến, nhóm học tập tự quản, câu lạc bộ môn học, góc học tập lớp.</li>
                </ol>
              </li>
              <li><strong>Tổ chức giáo dục toàn diện các mặt khác:</strong> Thiết kế sinh động tiết <em>Sinh hoạt lớp</em> hằng tuần (giảm hành chính khô khan, tăng sinh hoạt chủ đề trải nghiệm) và các hoạt động ngoại khóa theo đủ 5 lĩnh vực: đạo đức – pháp luật, trí tuệ, thể chất – sức khỏe, thẩm mĩ – văn nghệ và lao động – hướng nghiệp.</li>
              <li><strong>Xây dựng môi trường lớp học an toàn, lành mạnh, thân thiện (Mục 4.2.5, tr. 133–135) gồm 02 thành tố bắt buộc:</strong>
                <div class="theory-grid-2">
                  <div class="theory-box">
                    <strong>1. Môi trường vật chất an toàn:</strong><br/>
                    Phòng học thoáng mát, đủ ánh sáng, bàn ghế phù hợp tầm vóc, hệ thống điện/quạt/cửa sổ an toàn, vệ sinh sạch sẽ, có góc xanh thân thiện.
                  </div>
                  <div class="theory-box">
                    <strong>2. Môi trường tâm lí – xã hội an toàn:</strong><br/>
                    Bầu không khí tôn trọng, dân chủ, thấu cảm; phòng ngừa triệt để bạo lực học đường, cô lập tẩy chay, bắt nạt qua mạng (cyberbullying) và áp lực miệt thị tinh thần.
                  </div>
                </div>
              </li>
            </ul>

            <h4>2. Phối hợp các lực lượng giáo dục & Đánh giá kết quả giáo dục học sinh (Mục 4.2.6 – 4.2.7, tr. 135–141)</h4>
            <ul>
              <li><strong>Phối hợp các lực lượng TRONG nhà trường:</strong> (a) <em>Ban giám hiệu</em> (báo cáo, xin chỉ đạo kịp thời); (b) <em>Đội ngũ giáo viên bộ môn</em> (giữ vững nguyên tắc <strong>tập thể sư phạm thống nhất</strong> về yêu cầu và bảo vệ uy tín của nhau trước học sinh); (c) <em>Đoàn TNCS Hồ Chí Minh / Đội TNTP Hồ Chí Minh</em> (GVCN phối hợp hỗ trợ nhưng phải <strong>tôn trọng tính độc lập, tự quản</strong> của tổ chức Đoàn/Đội); (d) <em>Nhân viên tư vấn tâm lí, y tế, thư viện, giám thị, bảo vệ</em>.</li>
              <li><strong>Phối hợp các lực lượng NGOÀI nhà trường:</strong> Gia đình học sinh (họp CMHS đổi mới theo hướng đối thoại chia sẻ, sổ liên lạc điện tử, thăm gia đình HS đặc biệt), <em>Ban đại diện cha mẹ học sinh</em> (phối hợp kế hoạch giáo dục, GVCN không tự ý thu giữ quỹ hội CMHS) và chính quyền, đoàn thể địa phương.</li>
            </ul>

            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Nhiệm vụ đánh giá HS của GVCN</th>
                    <th>Cấp Tiểu học — Điều 16 TT 27/2020/TT-BGDĐT</th>
                    <th>Cấp THCS &amp; THPT — Điều 20 TT 22/2021/TT-BGDĐT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Trách nhiệm cốt lõi (tr. 140–141)</strong></td>
                    <td>
                      (1) Theo dõi, đánh giá quá trình hình thành phẩm chất, năng lực và tổng hợp kết quả đánh giá định kì;<br/>
                      (2) Hoàn thành hồ sơ đánh giá vào <em>Bảng tổng hợp kết quả đánh giá GD của lớp</em> và <em>Học bạ</em>;<br/>
                      (3) Đề nghị Hiệu trưởng khen thưởng HS; lập danh sách HS chưa hoàn thành để rèn luyện thêm trong hè;<br/>
                      (4) <strong>Thông báo riêng cho cha mẹ học sinh</strong> kết quả đánh giá quá trình học tập, rèn luyện của mỗi HS (không bêu riếu điểm kém công khai trước đám đông); nghiệm thu bàn giao chất lượng HS lên lớp sau.
                    </td>
                    <td>
                      (1) Giúp Hiệu trưởng quản lí việc đánh giá HS của lớp theo quy định; xác nhận việc <strong>sửa chữa điểm hoặc sửa chữa mức đánh giá</strong> của GV bộ môn trong sổ theo dõi và Học bạ;<br/>
                      (2) Tổ chức đánh giá, xếp loại <strong>kết quả rèn luyện</strong> từng học kì và cả năm học của mỗi HS (4 mức: <em>Tốt, Khá, Đạt, Chưa đạt</em>);<br/>
                      (3) Tổng hợp kết quả học tập và rèn luyện để đề nghị khen thưởng, lên lớp, đánh giá lại trong kì nghỉ hè hoặc không được lên lớp;<br/>
                      (4) Ghi nhận xét và kí xác nhận đầy đủ vào Học bạ học sinh; thông báo kết quả cho HS và cha mẹ HS.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4>3. Yêu cầu về Phẩm chất và Năng lực của người Giáo viên chủ nhiệm (Mục 4.3, tr. 141–142)</h4>
            <p>Để hoàn thành sứ mệnh “người dẫn đường tin cậy” của tập thể lớp, ngoài chuẩn chung của nhà giáo, GVCN cần hội tụ <strong>06 nhóm phẩm chất và năng lực chuyên biệt</strong>:</p>
            <ol>
              <li><strong>Tấm lòng nhân hậu, yêu thương, bao dung và công bằng với mọi học sinh</strong> (phẩm chất hàng đầu — đặc biệt kiên nhẫn với học sinh chậm tiến, hoàn cảnh thiệt thòi);</li>
              <li><strong>Tính gương mẫu toàn diện:</strong> <em>“Lời nói đi đôi với việc làm”</em>, lối sống giản dị, trung thực, kỉ luật và trách nhiệm;</li>
              <li><strong>Sự nhạy cảm và thấu hiểu sâu sắc tâm – sinh lí lứa tuổi</strong>, thế giới nội tâm và văn hóa giao tiếp của thế hệ học sinh mới;</li>
              <li><strong>Năng lực thiết kế kế hoạch, tổ chức hoạt động tập thể và cố vấn tự quản</strong> sinh động, cuốn hút;</li>
              <li><strong>Năng lực giao tiếp sư phạm, lắng nghe tích cực, tham vấn tâm lí – hướng nghiệp</strong> và xử lí khéo léo các xung đột học đường;</li>
              <li><strong>Năng lực vận động, thuyết phục và phối hợp hiệu quả</strong> các lực lượng trong trường, cha mẹ học sinh và cộng đồng xã hội.</li>
            </ol>
          `,
          concepts: [
            { title: "2 Thành tố Môi trường an toàn ★", body: "Môi trường VẬT CHẤT (phòng ốc, ánh sáng, thiết bị an toàn) + Môi trường TÂM LÍ – XÃ HỘI (thân thiện, không bạo lực, không bắt nạt)." },
            { title: "Bẫy nề nếp học tập", body: "Nội quy, nề nếp lớp học phải ỔN ĐỊNH, NHẤT QUÁN — phương án “đổi mới nội quy liên tục” là phương án sai!" },
            { title: "Đánh giá HS: Điều 16 vs Điều 20", body: "Tiểu học: Điều 16 TT 27/2020 (thông báo riêng kết quả cho cha mẹ HS) • THCS/THPT: Điều 20 TT 22/2021 (xếp loại rèn luyện 4 mức Tốt, Khá, Đạt, Chưa đạt)." },
            { title: "Phẩm chất hàng đầu của GVCN", body: "Lòng yêu thương học sinh chân thành, bao dung, công bằng gắn với sự gương mẫu “lời nói đi đôi với việc làm”." }
          ],
          workedExample: {
            title: "Xử lí đúng thẩm quyền và nguyên tắc sư phạm trong họp phụ huynh cuối kì",
            problem: "Trong buổi họp cha mẹ học sinh cuối học kì I lớp 6A, một giáo viên chủ nhiệm trẻ dự định chiếu bảng điểm từng môn và đọc to danh sách 4 em học lực Chưa đạt kèm các lỗi vi phạm lên màn chiếu trước 42 phụ huynh để 'răn đe làm gương'. Cách làm này vi phạm nguyên tắc nào?",
            steps: [
              "<strong>Bước 1 — Đối chiếu quy định pháp lí &amp; tâm lí sư phạm:</strong> Tinh thần của TT 27/2020 và TT 22/2021 yêu cầu đánh giá vì sự tiến bộ và tôn trọng quyền riêng tư, danh dự của học sinh.",
              "<strong>Bước 2 — Dự báo hậu quả tâm lí:</strong> Việc công khai bêu tên điểm kém trước toàn thể phụ huynh khiến cha mẹ xấu hổ trút giận đánh mắng con khi về nhà, làm học sinh mặc cảm, thù ghét trường lớp (phá vỡ môi trường tâm lí – xã hội an toàn).",
              "<strong>Bước 3 — Giải pháp chuẩn mực:</strong> Cuộc họp chung chỉ trao đổi bức tranh tổng quát và định hướng phối hợp của lớp; kết quả cụ thể và hạn chế riêng của từng em được gửi phiếu kín hoặc hẹn trao đổi riêng với cha mẹ em đó."
            ],
            answer: "Vi phạm nguyên tắc tôn trọng nhân cách học sinh và quy định bảo mật thông tin đánh giá cá nhân; cần gửi phiếu riêng và trao đổi riêng với phụ huynh từng em."
          }
        }
      ]
    },

    // =========================================================================
    // CHƯƠNG 5: TỔ CHỨC HOẠT ĐỘNG TRẢI NGHIỆM Ở NHÀ TRƯỜNG PHỔ THÔNG (Giáo trình tr. 144 – 184)
    // =========================================================================
    {
      id: 5,
      code: "Chương 5",
      shortTitle: "Tổ chức Hoạt động trải nghiệm",
      title: "Tổ chức hoạt động trải nghiệm ở nhà trường phổ thông",
      subtitle: "Giáo trình tr. 144–184 • Bản chất (5.1), Mục tiêu & 4 Mạch nội dung (5.2), Phương thức & 4 Loại hình (5.3), Đánh giá (5.4), Điều kiện & Quy trình 5 bước thiết kế chủ đề (5.5–5.6)",
      examWeight: "Trọng tâm số 1 đề thi HCMUE: Bảng tỷ trọng 4 mạch, 4 loại hình, quy trình các phương thức, 6 PP đánh giá & 5 bước thiết kế chủ đề",
      relatedVisualizer: "hdtn",
      overview:
        "Chương 5 trình bày trọn vẹn lí luận và nghiệp vụ tổ chức Hoạt động trải nghiệm (Tiểu học) và Hoạt động trải nghiệm, hướng nghiệp (THCS, THPT) theo Chương trình GDPT 2018 (Giáo trình ĐHSP TP.HCM, 2023, tr. 144–184): (5.1) Bản chất và chu trình cơ chế học qua trải nghiệm 5 pha; (5.2) Hệ thống mục tiêu 3 năng lực đặc thù, 4 mạch nội dung với 9 nhóm hoạt động thành phần và bảng tỷ trọng thời lượng 105 tiết/năm ở cả 3 cấp học; (5.3) Bốn loại hình tổ chức (3 bắt buộc + 1 tự chọn) và quy trình từng bước của 4 nhóm phương thức tổ chức; (5.4) Sáu phương pháp – công cụ đánh giá kết quả HĐTN; (5.5–5.6) Ba nhóm điều kiện đảm bảo và quy trình 5 bước thiết kế kế hoạch tổ chức chủ đề HĐTN.",
      mindset: {
        approach: [
          "Khắc cốt ghi tâm Bảng tỷ trọng 4 mạch nội dung theo quy luật lứa tuổi trên tổng 105 tiết/năm (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp): Tiểu học = 60% – 20% – 10% – 10%; THCS = 40% – 25% – 15% – 20%; THPT = 30% – 25% – 15% – 30% (tổng mỗi hàng luôn bằng 100%).",
          "Tách bạch 2 khái niệm rất dễ lẫn: 4 LOẠI HÌNH TỔ CHỨC (Sinh hoạt dưới cờ, Sinh hoạt lớp, HĐGD theo chủ đề, Câu lạc bộ — trong đó chỉ Câu lạc bộ là TỰ CHỌN) khác với 4 NHÓM PHƯƠNG THỨC TỔ CHỨC (Khám phá; Thể nghiệm, tương tác; Cống hiến; Nghiên cứu).",
          "Khi gặp câu hỏi về công cụ đánh giá HĐTN, luôn khóa đúng cặp Phương pháp ↔ Công cụ theo Mục 5.4.3 giáo trình (tr. 173–176) vì đề thi rất thích tráo chéo công cụ từ cột này sang cột kia."
        ],
        examTips: [
          "Hai bẫy phân loại mạch nội dung xuất hiện liên tục: (1) 'Chăm sóc các thành viên trong gia đình' thuộc mạch HƯỚNG ĐẾN XÃ HỘI (không phải Bản thân!); (2) 'Khám phá sở thích, khả năng của bản thân' thuộc mạch HƯỚNG VÀO BẢN THÂN (chỉ khi gắn trực tiếp chữ 'nghề nghiệp' mới thuộc mạch Hướng nghiệp!).",
          "Bẫy phân loại phương thức: 'Tổ chức dự án' thuộc nhóm phương thức NGHIÊN CỨU (tuyệt đối không xếp vào Thể nghiệm, tương tác!); 'Tình nguyện, nhân đạo, lao động công ích' thuộc nhóm CỐNG HIẾN.",
          "Nhớ nhanh số bước quy trình của các phương thức trong Chương 5: Trò chơi (3 bước), Tham quan (3 bước), Hội thảo/Tọa đàm (4 bước), Diễn đàn (4 bước), Lao động công ích (4 bước), Sân khấu tương tác (5 bước), Tình nguyện (5 bước), Dự án (5 bước), NCKH của học sinh (3 giai đoạn – 8 bước), Thiết kế kế hoạch chủ đề HĐTN (5 bước)."
        ],
        commonTraps: [
          { trap: "Chọn 'Hạn chế bớt việc tổ chức thường xuyên hoạt động trải nghiệm' làm mục đích của đánh giá HĐTN", fix: "Đây là phương án bẫy phủ định! Đánh giá HĐTN nhằm khích lệ sự tiến bộ của HS, xác định mức đạt YCCĐ và điều chỉnh nâng cao chất lượng tổ chức." },
          { trap: "Ghép 'Phiếu ghi chép sự kiện' vào Trắc nghiệm, 'Bảng khảo sát' vào Đánh giá sản phẩm, hoặc 'Hồ sơ học tập' vào Trao đổi ý kiến", fix: "Chuẩn xác: Phiếu ghi chép = Quan sát; Bảng KWLH = Trắc nghiệm; Bảng khảo sát = Trao đổi ý kiến các bên / Khảo sát phản hồi; Hồ sơ tham gia HĐTN = Đánh giá hồ sơ/sản phẩm." },
          { trap: "Nhầm ở Bước 4 thiết kế chủ đề HĐTN (Chuẩn bị) chỉ có một mình giáo viên chuẩn bị thiết bị, kịch bản", fix: "Theo giáo trình trang 181, Bước 4 bắt buộc phải chuẩn bị đồng bộ từ CẢ HAI PHÍA: chuẩn bị của giáo viên VÀ chuẩn bị trước của học sinh." },
          { trap: "Nhầm số liệu đáp án file .docx cũ ghi mạch Hướng vào bản thân cấp THPT là 40%", fix: "Theo Thông tư 32/2018/TT-BGDĐT và Bảng 5.1 trang 149 giáo trình 2023: cấp THPT có Bản thân = 30%, Xã hội = 25%, Tự nhiên = 15%, Hướng nghiệp = 30% (40% là của cấp THCS!)." }
        ]
      },
      sections: [
        {
          id: "5.1",
          title: "5.1. Bản chất, Cơ chế trải nghiệm & Mục tiêu HĐTN / HĐTN-HN (Mục 5.1 – 5.2.1)",
          contentHtml: `
            <h4>1. Khái niệm, Tên gọi và Bản chất của Hoạt động trải nghiệm trong CT GDPT 2018 (Giáo trình tr. 144–146)</h4>
            <div class="theory-law-box" style="margin-bottom:12px;">
              <strong>★ Nguyên văn Định nghĩa dễ ra Điền khuyết (Giáo trình tr. 144–145 — Cô dặn học thuộc):</strong><br/>
              • <strong>Trải nghiệm (tr. 144):</strong> <em>“Trải nghiệm (experience) là <strong>trải qua, làm qua, cảm nhận, tích lũy, chiêm nghiệm</strong>... về một sự vật hay sự kiện nào đó.”</em><br/>
              • <strong>Hoạt động trải nghiệm (CT 2018, tr. 145):</strong> <em>“Là hoạt động giáo dục do nhà giáo dục <strong>định hướng, thiết kế và hướng dẫn thực hiện</strong>, tạo cơ hội cho học sinh <strong>tiếp cận thực tế, thể nghiệm các cảm xúc tích cực, khai thác những kinh nghiệm đã có và huy động tổng hợp kiến thức, kĩ năng của các môn học</strong> để thực hiện những nhiệm vụ được giao hoặc giải quyết những vấn đề của thực tiễn đời sống...; thông qua đó, <strong>chuyển hóa những kinh nghiệm đã trải qua thành tri thức mới, hiểu biết mới, kĩ năng mới</strong> góp phần phát huy tiềm năng sáng tạo và khả năng thích ứng với cuộc sống, môi trường và nghề nghiệp tương lai.”</em>
            </div>
            <p><strong>Trải nghiệm (Experience)</strong> là quá trình cá nhân trực tiếp tham gia vào các hoạt động thực tiễn và giao tiếp xã hội, huy động vốn sống sẵn có để tương tác với đối tượng, qua đó nảy sinh rung động cảm xúc, suy ngẫm phản tư và tự kiến tạo nên tri thức, kĩ năng, thái độ, giá trị sống mới cho bản thân.</p>
            <p>Trong Chương trình GDPT 2018 (TT 32/2018/TT-BGDĐT), đây là <strong>hoạt động giáo dục bắt buộc</strong> được thiết kế xuyên suốt từ lớp 1 đến lớp 12 với tổng thời lượng thống nhất là <strong>105 tiết/năm học (3 tiết/tuần × 35 tuần thực học)</strong>, có tên gọi phân định rõ theo cấp học:</p>
            <ul>
              <li>Ở cấp <strong>Tiểu học</strong> (lớp 1 – lớp 5): gọi là <strong>Hoạt động trải nghiệm</strong>.</li>
              <li>Ở cấp <strong>THCS</strong> (lớp 6 – lớp 9) và cấp <strong>THPT</strong> (lớp 10 – lớp 12): gọi là <strong>Hoạt động trải nghiệm, hướng nghiệp</strong>.</li>
            </ul>

            <h5>Chu trình cơ chế tâm lí – sư phạm của phương thức học qua trải nghiệm (5 pha, tr. 145, kế thừa mô hình D. Kolb):</h5>
            <ol class="step-pill-list">
              <li><strong>Pha 1 — Huy động kinh nghiệm sẵn có:</strong> Đánh thức vốn hiểu biết, kí ức và trải nghiệm cũ của học sinh liên quan đến chủ đề.</li>
              <li><strong>Pha 2 — Tiếp xúc, tương tác trực tiếp qua các giác quan:</strong> Học sinh trực tiếp quan sát, lắng nghe, chạm vào bối cảnh, sự vật và con người thực.</li>
              <li><strong>Pha 3 — Thực hiện các thao tác, hành động thực tiễn:</strong> Học sinh trực tiếp thử nghiệm, giải quyết nhiệm vụ, hợp tác xử lí tình huống.</li>
              <li><strong>Pha 4 — Phản tư, suy ngẫm và rung động cảm xúc:</strong> Học sinh đối chiếu kết quả hành động, chia sẻ cảm xúc, phân tích điều làm được và chưa làm được.</li>
              <li><strong>Pha 5 — Đúc kết, khái quát hóa và vận dụng mới:</strong> Chuyển hóa kinh nghiệm vừa trải qua thành tri thức, kĩ năng sống, giá trị chuẩn mực bền vững và vận dụng vào bối cảnh mới.</li>
            </ol>

            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Tiêu chí so sánh</th>
                    <th>HĐGD Ngoài giờ lên lớp (CT GDPT 2006 cũ)</th>
                    <th>HĐTN / HĐTN, hướng nghiệp (CT GDPT 2018 hiện hành)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Vị thế trong Chương trình</strong></td>
                    <td>Hoạt động bổ trợ ngoài giờ học văn hóa, dễ bị xem nhẹ hoặc cắt xén.</td>
                    <td><strong>Hoạt động giáo dục bắt buộc ngang tầm một môn học</strong> (105 tiết/năm), bảo đảm cân đối giữa <em>“dạy chữ”</em> và <em>“dạy người”</em>.</td>
                  </tr>
                  <tr>
                    <td><strong>Cách tiếp cận thiết kế</strong></td>
                    <td>Thiết kế theo chủ điểm kỉ niệm từng tháng mang tính đồng loạt.</td>
                    <td>Thiết kế theo <strong>định hướng phát triển phẩm chất &amp; năng lực</strong> với hệ thống Yêu cầu cần đạt (YCCĐ) đồng tâm – xoáy ốc từ lớp 1 đến lớp 12.</td>
                  </tr>
                  <tr>
                    <td><strong>Vai trò của Giáo viên &amp; Học sinh</strong></td>
                    <td>GV thường đạo diễn sẵn kịch bản; một nhóm nhỏ HS năng khiếu biểu diễn, đa số còn lại ngồi xem.</td>
                    <td><strong>100% học sinh là chủ thể trực tiếp trải nghiệm</strong>; GV là người <strong>định hướng, thiết kế, tổ chức, cố vấn</strong> (không áp đặt, không “cầm tay chỉ việc” làm thay).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4>2. Mục tiêu chung, Mục tiêu theo 3 cấp học & 3 Năng lực đặc thù (Mục 5.2.1, tr. 146–147)</h4>
            <p>Bên cạnh việc góp phần hình thành <em>5 phẩm chất chủ yếu</em> và <em>3 năng lực chung</em> của CT GDPT 2018, HĐTN và HĐTN, hướng nghiệp có chức năng trội là hình thành và phát triển ở học sinh <strong>03 Năng lực đặc thù</strong>:</p>
            <div class="theory-law-box">
              <strong>3 Năng lực đặc thù của HĐTN / HĐTN, hướng nghiệp ★:</strong><br/>
              (1) <strong>Năng lực thích ứng với cuộc sống</strong> (hiểu bản thân, làm chủ cảm xúc, ứng phó biến đổi và rủi ro);<br/>
              (2) <strong>Năng lực thiết kế và tổ chức hoạt động</strong> (lập kế hoạch, thực hiện, hợp tác điều phối và đánh giá hoạt động cá nhân/tập thể);<br/>
              (3) <strong>Năng lực định hướng nghề nghiệp</strong> (nhận diện thế giới nghề, đánh giá sự phù hợp của bản thân và lập kế hoạch học tập định hướng nghề).
            </div>
            <ul>
              <li><strong>Trọng tâm mục tiêu cấp Tiểu học:</strong> Hình thành thói quen sinh hoạt tích cực hằng ngày, nền nếp tự phục vụ, kĩ năng giao tiếp lễ phép, biết yêu thương gia đình/bạn bè, bảo vệ môi trường và bước đầu nhận biết một số nghề gần gũi.</li>
              <li><strong>Trọng tâm mục tiêu cấp THCS:</strong> Củng cố thói quen tích cực, phát triển giá trị cá nhân, kiểm soát cảm xúc tuổi dậy thì, trách nhiệm cộng đồng và đánh giá sở thích – năng lực bản thân để định hướng phân luồng sau THCS.</li>
              <li><strong>Trọng tâm mục tiêu cấp THPT:</strong> Phát triển bản lĩnh công dân tự chủ, tư duy phản biện, tổ chức công việc khoa học và <strong>đưa ra quyết định lựa chọn ngành nghề, lộ trình đào tạo tương lai</strong> phù hợp năng lực và nhu cầu xã hội.</li>
            </ul>
          `,
          concepts: [
            { title: "Thời lượng chuẩn toàn cấp", body: "105 tiết / năm học (3 tiết/tuần × 35 tuần thực học) áp dụng bắt buộc cho mọi khối lớp từ lớp 1 đến lớp 12." },
            { title: "Phân biệt tên gọi theo cấp", body: "Tiểu học: “Hoạt động trải nghiệm” • THCS & THPT: “Hoạt động trải nghiệm, hướng nghiệp”." },
            { title: "Chu trình 5 pha trải nghiệm", body: "Kinh nghiệm sẵn có → Tiếp xúc giác quan → Thao tác hành động → Suy ngẫm, cảm xúc (phản tư) → Đúc kết giá trị mới." },
            { title: "3 Năng lực đặc thù HĐTN ★", body: "1. Thích ứng với cuộc sống • 2. Thiết kế và tổ chức hoạt động • 3. Định hướng nghề nghiệp." }
          ],
          workedExample: {
            title: "Phân biệt đúng vai trò của giáo viên khi tổ chức HĐTN",
            problem: "Để chuẩn bị cho diễn đàn 'Ứng xử văn minh trên mạng xã hội' của lớp 10, Cô A tự viết toàn bộ kịch bản lời thoại rồi bắt 4 học sinh học thuộc lòng đọc lại nguyên xi; ngược lại Cô B nêu mục tiêu cần đạt, gợi ý khung câu hỏi tranh biện và cố vấn để ban tổ chức học sinh tự thiết kế tiểu phẩm tình huống, tự dẫn chương trình và điều phối thảo luận. Cách làm nào đúng bản chất HĐTN 2018?",
            steps: [
              "<strong>Phân tích cách làm của Cô A:</strong> Biến học sinh thành người đọc lại kịch bản thụ động (“cầm tay chỉ việc”, làm thay), triệt tiêu cơ hội trải nghiệm thiết kế và suy ngẫm của học sinh.",
              "<strong>Phân tích cách làm của Cô B:</strong> Giữ đúng vị trí <em>người định hướng, thiết kế khung, tổ chức và cố vấn</em> để học sinh trực tiếp trải nghiệm rèn luyện năng lực thiết kế và tổ chức hoạt động."
            ],
            answer: "Cách làm của Cô B đúng bản chất HĐTN-HN (giáo viên định hướng, cố vấn; học sinh là chủ thể trực tiếp trải nghiệm)."
          }
        },

        {
          id: "5.2",
          title: "5.2. Cấu trúc 4 Mạch nội dung, 9 Tiểu mạch & Bảng tỷ trọng 3 cấp học (Mục 5.2.2)",
          contentHtml: `
            <h4>1. Cấu trúc 4 Mạch nội dung & Toàn bộ 9 Nhóm hoạt động thành phần (Giáo trình tr. 147–148)</h4>
            <p>Nội dung chương trình HĐTN và HĐTN, hướng nghiệp được cấu trúc xoay quanh mối quan hệ của cá nhân người học với chính mình, với cộng đồng xã hội, với môi trường tự nhiên và với thế giới nghề nghiệp thành <strong>04 mạch nội dung chính</strong> bao hàm <strong>09 mạch hoạt động cụ thể</strong> (đề thi rất hay trích 1 hoạt động nhỏ và hỏi thuộc mạch nào):</p>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>4 Mạch nội dung lớn</th>
                    <th>9 Mạch hoạt động thành phần &amp; Nội dung chi tiết (Chuẩn CT 2018, tr. 147–148)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Hoạt động hướng vào bản thân</strong><br/><em>(02 tiểu mạch)</em></td>
                    <td>
                      • <strong>(1) Hoạt động khám phá bản thân:</strong> Tìm hiểu hình ảnh, đặc điểm tính cách, sở thích, điểm mạnh, điểm hạn chế và giá trị của chính mình.<br/>
                      • <strong>(2) Hoạt động rèn luyện bản thân:</strong> Rèn nền nếp tự phục vụ, quản lí cảm xúc, tư duy phản biện, quản lí thời gian – tài chính cá nhân và kĩ năng tự bảo vệ, thích ứng biến đổi.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>2. Hoạt động hướng đến xã hội ★</strong><br/><em>(03 tiểu mạch)</em></td>
                    <td>
                      • <strong>(3) Hoạt động chăm sóc gia đình ★:</strong> Thể hiện sự quan tâm, chăm sóc người thân, chia sẻ việc nhà, xây dựng quan hệ gia đình hòa thuận <em>(Bẫy số 1: thuộc mạch XÃ HỘI, không phải mạch Bản thân!)</em>.<br/>
                      • <strong>(4) Hoạt động xây dựng nhà trường:</strong> Phát triển tình bạn, tình thầy trò, xây dựng văn hóa lớp học/nhà trường, giữ gìn truyền thống trường.<br/>
                      • <strong>(5) Hoạt động xây dựng cộng đồng:</strong> Giao tiếp văn hóa nơi công cộng, thiện nguyện nhân đạo, tìm hiểu truyền thống quê hương đất nước và hội nhập quốc tế.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>3. Hoạt động hướng đến tự nhiên</strong><br/><em>(02 tiểu mạch)</em></td>
                    <td>
                      • <strong>(6) Hoạt động tìm hiểu và bảo tồn cảnh quan thiên nhiên:</strong> Khám phá vẻ đẹp danh lam thắng cảnh, hệ sinh thái và hành động giữ gìn cảnh quan.<br/>
                      • <strong>(7) Hoạt động tìm hiểu và bảo vệ môi trường:</strong> Khảo sát thực trạng ô nhiễm, phân loại rác, tiết kiệm tài nguyên và ứng phó biến đổi khí hậu.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>4. Hoạt động hướng nghiệp</strong><br/><em>(03 tiểu mạch — luôn gắn với “nghề nghiệp”)</em></td>
                    <td>
                      • <strong>(8) Hoạt động tìm hiểu về nghề nghiệp:</strong> Khám phá ý nghĩa, đặc điểm, yêu cầu, điều kiện an toàn và xu hướng phát triển của các nhóm nghề trong xã hội.<br/>
                      • <strong>(9a) Hoạt động rèn luyện phẩm chất, năng lực phù hợp với định hướng nghề nghiệp:</strong> Tự đánh giá sự phù hợp và rèn tác phong, kỉ luật, kĩ năng gắn với nhóm nghề định chọn.<br/>
                      • <strong>(9b) Hoạt động lựa chọn hướng nghề nghiệp và lập kế hoạch học tập theo định hướng nghề nghiệp</strong> <em>(triển khai mạnh ở cuối THCS và suốt cấp THPT)</em>.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4>2. Bảng Tỷ trọng thời lượng (%) và Quy đổi số tiết ở 3 cấp học (Bảng 5.1, tr. 149)</h4>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>Mạch nội dung</th>
                    <th>Tiểu học (105 tiết/năm)</th>
                    <th>THCS (105 tiết/năm)</th>
                    <th>THPT (105 tiết/năm)</th>
                    <th>Quy luật biến thiên theo lứa tuổi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Hướng vào bản thân</strong></td>
                    <td><strong>60%</strong> <em>(~63 tiết)</em></td>
                    <td><strong>40%</strong> <em>(~42 tiết)</em></td>
                    <td><strong>30%</strong> <em>(~31,5 tiết)</em></td>
                    <td><strong>Giảm dần</strong> (60% → 40% → 30%) khi nền nếp tự phục vụ cá nhân đã định hình.</td>
                  </tr>
                  <tr>
                    <td><strong>2. Hướng đến xã hội</strong></td>
                    <td><strong>20%</strong> <em>(~21 tiết)</em></td>
                    <td><strong>25%</strong> <em>(~26,25 tiết)</em></td>
                    <td><strong>25%</strong> <em>(~26,25 tiết)</em></td>
                    <td>Tăng từ Tiểu học lên Trung học và <strong>giữ ổn định 25%</strong> ở cả THCS &amp; THPT.</td>
                  </tr>
                  <tr>
                    <td><strong>3. Hướng đến tự nhiên</strong></td>
                    <td><strong>10%</strong> <em>(~10,5 tiết)</em></td>
                    <td><strong>15%</strong> <em>(~15,75 tiết)</em></td>
                    <td><strong>15%</strong> <em>(~15,75 tiết)</em></td>
                    <td>Tăng từ Tiểu học lên Trung học và <strong>giữ ổn định 15%</strong> ở cả THCS &amp; THPT.</td>
                  </tr>
                  <tr>
                    <td><strong>4. Hướng nghiệp</strong></td>
                    <td><strong>10%</strong> <em>(~10,5 tiết)</em></td>
                    <td><strong>20%</strong> <em>(~21 tiết)</em></td>
                    <td><strong>30%</strong> <em>(~31,5 tiết)</em></td>
                    <td><strong>Tăng mạnh gấp 3 lần</strong> (10% → 20% → 30%) phục vụ phân luồng và chọn nghề.</td>
                  </tr>
                  <tr>
                    <td><strong>Tổng cộng</strong></td>
                    <td><strong>100% (105 tiết)</strong></td>
                    <td><strong>100% (105 tiết)</strong></td>
                    <td><strong>100% (105 tiết)</strong></td>
                    <td>Ở THPT, <strong>Bản thân (30%) = Hướng nghiệp (30%)</strong> cùng đạt mức cao nhất.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "Tiểu học: 60 – 20 – 10 – 10", body: "Bản thân 60% (63 tiết) • Xã hội 20% (21 tiết) • Tự nhiên 10% (10,5 tiết) • Hướng nghiệp 10% (10,5 tiết)." },
            { title: "THCS: 40 – 25 – 15 – 20", body: "Bản thân 40% (42 tiết) • Xã hội 25% (~26 tiết) • Tự nhiên 15% (~16 tiết) • Hướng nghiệp 20% (21 tiết)." },
            { title: "THPT: 30 – 25 – 15 – 30", body: "Bản thân 30% (~31–32 tiết) • Xã hội 25% (~26 tiết) • Tự nhiên 15% (~16 tiết) • Hướng nghiệp 30% (~31–32 tiết)." },
            { title: "Bẫy Chăm sóc gia đình ★", body: "Gia đình là tế bào đầu tiên của xã hội → “Chăm sóc gia đình” thuộc mạch HOẠT ĐỘNG HƯỚNG ĐẾN XÃ HỘI!" }
          ],
          workedExample: {
            title: "Tính nhanh số tiết theo tỷ trọng và tránh bẫy phân loại mạch nội dung",
            problem: "Câu 1: Trong toàn cấp Tiểu học (5 năm học, mỗi năm 105 tiết), tổng thời lượng dành cho mạch 'Hoạt động hướng vào bản thân' là bao nhiêu tiết? Câu 2: Yêu cầu cần đạt 'Nhận diện được khả năng điều chỉnh cảm xúc và tư duy phản biện của bản thân' thuộc mạch nào?",
            steps: [
              "<strong>Giải Câu 1:</strong> Tổng số tiết HĐTN 5 năm Tiểu học = 105 × 5 = 525 tiết. Tỷ trọng mạch Hướng vào bản thân ở Tiểu học là 60% → Số tiết = 525 × 60% = <strong>315 tiết</strong> (tương ứng 63 tiết/năm × 5 năm).",
              "<strong>Giải Câu 2:</strong> Điều chỉnh cảm xúc và tư duy phản biện là rèn luyện phẩm chất, kĩ năng nội tại của cá nhân (chưa gắn với lựa chọn nghề nghiệp) → Thuộc tiểu mạch <em>Rèn luyện bản thân</em> trong mạch <strong>Hoạt động hướng vào bản thân</strong>."
            ],
            answer: "Câu 1: 315 tiết (63 tiết/năm × 5 năm) • Câu 2: Mạch Hoạt động hướng vào bản thân."
          }
        },

        {
          id: "5.3",
          title: "5.3. Bốn Loại hình tổ chức & Quy trình chi tiết 4 Nhóm Phương thức HĐTN-HN (Mục 5.3)",
          contentHtml: `
            <h4>1. Bốn loại hình tổ chức HĐTN / HĐTN-HN: 3 Bắt buộc + 1 Tự chọn (Giáo trình tr. 168–171)</h4>
            <p>Chương trình quy định việc tổ chức HĐTN-HN thông qua <strong>04 loại hình hoạt động</strong>, trong đó có <strong>03 loại hình bắt buộc</strong> (tính trong 105 tiết chính khóa) và <strong>01 loại hình tự chọn</strong>:</p>
            <div class="theory-grid-2">
              <div class="theory-box">
                <strong>1. Sinh hoạt dưới cờ (Bắt buộc — Quy mô toàn trường):</strong><br/>
                Tổ chức 01 tiết đầu tuần, gồm 02 phần gắn kết: <em>Phần 1</em> nghi lễ chào cờ, nhận xét thi đua tuần &amp; <em>Phần 2</em> sinh hoạt theo chủ đề trải nghiệm (sân khấu hóa, giao lưu, diễn đàn toàn trường).
              </div>
              <div class="theory-box">
                <strong>2. Sinh hoạt lớp (Bắt buộc — Quy mô lớp học, GVCN phụ trách chính):</strong><br/>
                Tổ chức 01 tiết cuối tuần, gồm 02 phần: <em>Phần 1</em> hành chính tự quản sơ kết lớp &amp; <em>Phần 2</em> tổ chức hoạt động trải nghiệm theo chủ đề nhỏ phù hợp thực tế của lớp.
              </div>
              <div class="theory-box">
                <strong>3. Hoạt động giáo dục theo chủ đề (Bắt buộc — Loại hình chủ đạo):</strong><br/>
                Chia làm <strong>02 dạng</strong>: (a) <em>HĐGD theo chủ đề thường xuyên</em> (1 tiết/tuần theo TKB, mỗi chủ đề kéo dài khoảng <strong>3–4 tuần</strong>); và (b) <em>HĐGD theo chủ đề định kì</em> (tổ chức quy mô lớn theo khối/trường khoảng <strong>1–2 lần/học kì</strong> như tham quan, hội trại, ngày hội STEM/hướng nghiệp).
              </div>
              <div class="theory-box">
                <strong>4. Hoạt động Câu lạc bộ (TỰ CHỌN — KHÔNG BẮT BUỘC ★):</strong><br/>
                Tổ chức <strong>ngoài giờ học chính khóa</strong> trên tinh thần tự nguyện của những học sinh có cùng sở thích, đam mê, năng khiếu (CLB khoa học, âm nhạc, thể thao, truyền thông, thiện nguyện...).
              </div>
            </div>

            <h4>2. Bốn Nhóm Phương thức tổ chức & Quy trình từng bước chuẩn giáo trình (Mục 5.3.2, tr. 150–168)</h4>
            <p>Để học sinh trải nghiệm thực chất, giáo trình hướng dẫn <strong>04 nhóm phương thức tổ chức</strong> kèm <strong>quy trình các bước cụ thể</strong> cho từng hình thức điển hình:</p>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>4 Nhóm phương thức</th>
                    <th>Các hình thức cụ thể &amp; Quy trình từng bước chuẩn giáo trình (tr. 150–168)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Phương thức Thể nghiệm, tương tác</strong><br/><em>(Cọ xát quan điểm, nhập vai, bộc lộ cảm xúc)</em></td>
                    <td>
                      • <strong>Hội thảo / Tọa đàm chuyên đề (04 bước, tr. 151):</strong> (1) <em>Xây dựng kế hoạch hội thảo</em> (chọn chủ đề, mục tiêu, phân công) → (2) <em>Chuẩn bị hội thảo</em> (tham luận, người chủ trì, khách mời, CSVC) → (3) <em>Tiến hành thảo luận / trình bày – tranh luận</em> → (4) <em>Kết thúc, tổng kết đánh giá hội thảo</em>.<br/>
                      • <strong>Diễn đàn / Giao lưu (04 bước, tr. 153):</strong> (1) <em>Lập kế hoạch diễn đàn</em> → (2) <em>Chuẩn bị các điều kiện tổ chức</em> → (3) <em>Thực hiện diễn đàn (khai mạc, đối thoại – chia sẻ đa chiều)</em> → (4) <em>Tổng kết diễn đàn (đúc kết thông điệp &amp; đánh giá)</em>.<br/>
                      • <strong>★ Yêu cầu đối với Người chủ trì / điều khiển Hội thảo &amp; Diễn đàn (tr. 151–153, cô dặn học kỹ):</strong> Nắm chắc chủ đề, có khả năng ứng xử linh hoạt, khéo léo dẫn dắt – gợi mở để khích lệ mọi học sinh mạnh dạn, tự nguyện bày tỏ và tranh luận dân chủ (kết hợp mời đại diện nhóm), biết lắng nghe tôn trọng ý kiến đa chiều và tổng kết đúc kết vấn đề (có sự định hướng của cố vấn/GV).<br/>
                      • <strong>Tổ chức trò chơi giáo dục (03 bước, tr. 154–156):</strong> (1) <em>Chuẩn bị trò chơi</em> (mục đích, luật chơi, đạo cụ, an toàn) → (2) <em>Tiến hành trò chơi</em> (phổ biến luật ngắn gọn, cho chơi thử 1–2 lần, tổ chức chơi sôi nổi công bằng) → (3) <em>Kết thúc trò chơi (tổng kết, nhận xét và rút ra bài học ý nghĩa)</em>. <strong>★ Yêu cầu Quản trò:</strong> chọn vị trí đứng sao cho mọi HS đều nhìn – nghe rõ khẩu lệnh và bao quát phát hiện đúng/sai công tâm.<br/>
                      • <strong>Sân khấu tương tác (05 bước, tr. 156–158):</strong> (1) <em>Xây dựng kế hoạch, kịch bản mở &amp; phân công nhiệm vụ</em> → (2) <em>Tập luyện diễn xuất</em> → (3) <em>Thực hiện vở diễn phần mở đầu nêu tình huống xung đột</em> → (4) <em>Tổ chức tương tác với khán giả</em> (khán giả thảo luận, đề xuất hoặc trực tiếp lên sân khấu nhập vai diễn tiếp để tháo gỡ) → (5) <em>Tổng kết, đánh giá rút ra bài học</em>.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>2. Phương thức Khám phá</strong><br/><em>(Tiếp xúc thế giới tự nhiên – XH thực địa)</em></td>
                    <td>
                      • <strong>Tham quan, dã ngoại, thực địa, cắm trại (03 bước, tr. 159–160):</strong><br/>
                      (1) <em>Chuẩn bị tham quan:</em> xác định mục tiêu, <strong>khảo sát tiền trạm địa điểm</strong>, lập phương án an toàn – y tế – phương tiện, phổ biến nhiệm vụ quan sát cho HS;<br/>
                      (2) <em>Tổ chức tham quan, khám phá tại hiện trường:</em> HS quan sát, ghi chép, phỏng vấn, thu thập tư liệu theo nhóm dưới sự hướng dẫn an toàn;<br/>
                      (3) <em>Tổng kết, báo cáo thu hoạch và đánh giá</em> sau chuyến đi.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>3. Phương thức Cống hiến</strong><br/><em>(Tạo giá trị phục vụ cộng đồng xã hội)</em></td>
                    <td>
                      • <strong>Hoạt động tình nguyện, nhân đạo (05 bước, tr. 161–162):</strong> (1) <em>Khảo sát thực trạng nhu cầu địa bàn (tiền trạm)</em> → (2) <em>Xây dựng kế hoạch tình nguyện</em> → (3) <em>Vận động, huy động và chuẩn bị nguồn lực</em> → (4) <em>Tổ chức triển khai hoạt động tình nguyện</em> → (5) <em>Kết thúc, tổng kết rút kinh nghiệm và tri ân</em>.<br/>
                      • <strong>Lao động công ích (04 bước, tr. 163):</strong> (1) <em>Lập kế hoạch &amp; phân công khu vực/dụng cụ</em> → (2) <em>Phổ biến quy tắc kỉ luật, an toàn lao động</em> → (3) <em>Tổ chức thực hiện lao động</em> → (4) <em>Nghiệm thu kết quả &amp; đánh giá thái độ</em>.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>4. Phương thức Nghiên cứu ★</strong><br/><em>(Tìm tòi khoa học &amp; kiến tạo sản phẩm mới)</em></td>
                    <td>
                      • <strong>Tổ chức NCKH của học sinh (03 giai đoạn – 08 bước, tr. 164–166):</strong> <em>GĐ Chuẩn bị:</em> (B1) Xác định đề tài → (B2) Xây dựng đề cương → (B3) Lập kế hoạch NC; <em>GĐ Tiến hành:</em> (B4) Thu thập &amp; xử lí tài liệu lí luận → (B5) Khảo sát/thực nghiệm thu thập dữ liệu thực tiễn → (B6) Đề xuất giải pháp / kiểm chứng tác động; <em>GĐ Hoàn thành:</em> (B7) Viết báo cáo khoa học → (B8) Báo cáo nghiệm thu, công bố &amp; ứng dụng.<br/>
                      • <strong>Tổ chức dự án (05 bước, tr. 167–168):</strong> (1) <em>Chọn chủ đề &amp; xác định mục tiêu dự án</em> → (2) <em>Xây dựng kế hoạch thực hiện dự án</em> → (3) <em>Triển khai thực hiện dự án</em> → (4) <em>Giới thiệu, công bố sản phẩm dự án</em> → (5) <em>Đánh giá dự án</em>. <em>(Bẫy kinh điển: Tổ chức dự án thuộc phương thức NGHIÊN CỨU!).</em>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "3 Bắt buộc + 1 Tự chọn ★", body: "Bắt buộc: Sinh hoạt dưới cờ, Sinh hoạt lớp, HĐGD theo chủ đề (Thường xuyên & Định kì) • Tự chọn duy nhất: Hoạt động Câu lạc bộ." },
            { title: "Thể nghiệm, tương tác", body: "Hội thảo/Tọa đàm (4 bước) • Diễn đàn/Giao lưu (4 bước) • Trò chơi (3 bước) • Sân khấu tương tác (5 bước)." },
            { title: "Khám phá vs Cống hiến", body: "Khám phá = Tham quan, thực địa, dã ngoại, cắm trại (3 bước, có tiền trạm) • Cống hiến = Tình nguyện (5 bước), Lao động công ích (4 bước)." },
            { title: "Phương thức Nghiên cứu ★", body: "Gồm Khảo sát điều tra, NCKH của HS (3 giai đoạn – 8 bước) và TỔ CHỨC DỰ ÁN (5 bước — không thuộc Thể nghiệm tương tác!)." }
          ],
          workedExample: {
            title: "Phân biệt Sân khấu hóa thông thường và Sân khấu tương tác trong HĐTN",
            problem: "Trong buổi sinh hoạt chủ đề 'Phòng chống bạo lực học đường', đội kịch của lớp diễn một vở kịch chỉ dừng lại ở cao trào khi nhân vật chính bị nhóm bạn vây ép, sau đó người dẫn chương trình mời các bạn khán giả bên dưới thảo luận và lên sân khấu nhập vai diễn tiếp phương án tháo gỡ. Đây là hình thức cụ thể nào và thuộc nhóm phương thức nào?",
            steps: [
              "<strong>Bước 1 — Nhận diện đặc trưng kịch bản mở:</strong> Vở diễn không khép kín kết thúc sẵn mà dừng ở đỉnh điểm mâu thuẫn để khán giả trực tiếp can thiệp, nhập vai xoay chuyển tình huống (Bước 3 &amp; Bước 4 trong quy trình 5 bước).",
              "<strong>Bước 2 — Xác định tên hình thức &amp; nhóm phương thức:</strong> Đây là <strong>Sân khấu tương tác</strong>, thuộc nhóm <strong>Phương thức Thể nghiệm, tương tác</strong>."
            ],
            answer: "Hình thức Sân khấu tương tác — thuộc nhóm Phương thức Thể nghiệm, tương tác (quy trình 5 bước)."
          }
        },

        {
          id: "5.4",
          title: "5.4. Đánh giá kết quả HĐTN-HN: Hình thức, Động từ mục tiêu & 6 Phương pháp – Công cụ (Mục 5.4)",
          contentHtml: `
            <h4>1. Mục đích, Chủ thể, Hình thức và Xếp loại đánh giá HĐTN-HN (Giáo trình tr. 171–173)</h4>
            <ul>
              <li><strong>Mục đích đánh giá:</strong> Thu thập thông tin chính xác, kịp thời về mức độ đạt Yêu cầu cần đạt so với mục tiêu chương trình nhằm <strong>động viên, khích lệ sự tiến bộ của từng học sinh</strong> và giúp giáo viên, nhà trường điều chỉnh nâng cao hiệu quả tổ chức hoạt động. <em>(Bẫy đề thi: tuyệt đối KHÔNG phải để “hạn chế bớt việc tổ chức thường xuyên HĐTN” hay xếp hạng phán xét nhân cách!).</em></li>
              <li><strong>Chủ thể đánh giá đa diện:</strong> Kết hợp đánh giá của GVCN, giáo viên được phân công tổ chức với <strong>tự đánh giá của học sinh, đánh giá đồng đẳng của nhóm bạn</strong>, ý kiến phản hồi của cha mẹ học sinh và đại diện cộng đồng/cơ sở trải nghiệm (trong đó GVCN là người tổng hợp cuối cùng vào hồ sơ).</li>
              <li><strong>Hai hình thức đánh giá kết hợp:</strong> <em>Đánh giá thường xuyên (đánh giá quá trình)</em> qua từng hoạt động hằng tuần và <em>Đánh giá định kì</em> vào giữa kì, cuối học kì, cuối năm học.</li>
              <li><strong>Mức xếp loại theo quy định hiện hành:</strong> Ở Tiểu học (TT 27/2020): <em>Hoàn thành tốt, Hoàn thành, Chưa hoàn thành</em>; ở THCS và THPT (TT 22/2021): đánh giá bằng nhận xét theo <strong>02 mức: Đạt / Chưa đạt</strong>.</li>
            </ul>

            <h4>2. Thang động từ thiết kế Yêu cầu cần đạt (Mục tiêu hành động đo lường được)</h4>
            <div class="theory-box">
              Khi viết mục tiêu bài/chủ đề HĐTN, giáo viên không dùng các từ mơ hồ không đo được (như <em>“nắm được, hiểu được, thấu hiểu sâu sắc...”</em>) mà sử dụng <strong>động từ hành động quan sát, lượng hóa được</strong> theo bậc thang năng lực:<br/>
              • <strong>Nhận biết:</strong> <em>nêu được, kể tên được, nhận diện được, chỉ ra được, liệt kê được...</em><br/>
              • <strong>Thông hiểu:</strong> <em>mô tả được, giải thích được, phân biệt được, trình bày được, tóm tắt được...</em><br/>
              • <strong>Vận dụng:</strong> <em>thực hiện được, lập được kế hoạch, thiết kế được, xử lí được, hợp tác thực hành được...</em><br/>
              • <strong>Phân tích / Đánh giá / Sáng tạo:</strong> <em>phân tích được nguyên nhân, đánh giá được hiệu quả, phản biện được, đề xuất được giải pháp mới...</em>
            </div>

            <h4>3. Ma trận 6 Phương pháp đánh giá & Bộ công cụ tương ứng (Mục 5.4.3, tr. 173–176)</h4>
            <p>Giáo trình ĐHSP TP.HCM (tr. 173–176) trình bày đầy đủ <strong>06 phương pháp đánh giá HĐTN</strong> kèm bộ công cụ đặc trưng của từng phương pháp. Học thuộc bảng này giúp giải đúng 100% câu hỏi bẫy tráo công cụ:</p>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>6 Phương pháp đánh giá (tr. 173–176)</th>
                    <th>Bộ công cụ đánh giá chuẩn tương ứng ★</th>
                    <th>Bẫy gài chéo cần loại trừ ngay</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Phương pháp trắc nghiệm</strong> <em>(kiểm tra viết nhanh nhận thức, phản hồi)</em></td>
                    <td>Câu hỏi <strong>trắc nghiệm khách quan</strong>, câu hỏi <strong>tự luận ngắn</strong>, <strong>bảng KWL / KWLH</strong> <em>(Know – Want – Learned – How)</em>.</td>
                    <td><em>Phiếu ghi chép sự kiện thường nhật</em> KHÔNG thuộc phương pháp trắc nghiệm!</td>
                  </tr>
                  <tr>
                    <td><strong>2. Phương pháp quan sát</strong> <em>(quan sát hành vi, thái độ trong quá trình &amp; sản phẩm)</em></td>
                    <td><strong>Phiếu ghi chép sự kiện thường nhật</strong> (nhật kí quan sát), <strong>Thang đo</strong>, <strong>Bảng kiểm (Checklist)</strong>.</td>
                    <td><em>Các phương tiện minh chứng / Hồ sơ học tập</em> KHÔNG phải công cụ của phương pháp quan sát!</td>
                  </tr>
                  <tr>
                    <td><strong>3. Khảo sát phản hồi của học sinh</strong></td>
                    <td><strong>Bảng hỏi tự phản hồi</strong>, bảng khảo sát cảm nhận, phiếu điều tra thái độ và mức độ hài lòng của HS.</td>
                    <td>Dùng cho chính chủ thể học sinh tự phản hồi sau trải nghiệm.</td>
                  </tr>
                  <tr>
                    <td><strong>4. Đánh giá sản phẩm hoạt động của học sinh</strong></td>
                    <td><strong>Bảng kiểm</strong>, <strong>Thang đánh giá</strong>, <strong>Phiếu đánh giá theo tiêu chí (Rubric)</strong> áp cho poster, video, mô hình, báo cáo dự án.</td>
                    <td><em>Bảng khảo sát ý kiến</em> KHÔNG phải công cụ chấm sản phẩm!</td>
                  </tr>
                  <tr>
                    <td><strong>5. Đánh giá hồ sơ tham gia HĐTN (Portfolio)</strong></td>
                    <td>Bộ <strong>hồ sơ minh chứng hoạt động</strong> do HS tự lưu giữ, chọn lọc sản phẩm tiêu biểu kèm <strong>bài viết tự suy ngẫm/cảm nghĩ</strong>, đánh giá bằng Rubric / Bảng kiểm.</td>
                    <td>Hồ sơ HĐTN nhấn mạnh tiến trình trưởng thành tích lũy qua cả học kì/năm học.</td>
                  </tr>
                  <tr>
                    <td><strong>6. Trao đổi ý kiến của các bên liên quan</strong> <em>(cha mẹ, cộng đồng, thầy cô khác)</em></td>
                    <td><strong>Bảng khảo sát</strong> dành cho phụ huynh/cộng đồng, <strong>phiếu phỏng vấn</strong>, <strong>thang đo</strong>, <strong>phiếu đánh giá theo tiêu chí</strong>.</td>
                    <td><em>Hồ sơ học tập của học sinh</em> KHÔNG thuộc phương pháp trao đổi ý kiến các bên liên quan!</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "Xếp loại HĐTN-HN (TT 22/2021)", body: "Ở THCS & THPT đánh giá bằng nhận xét theo 2 mức: ĐẠT / CHƯA ĐẠT (ở Tiểu học TT 27/2020: Hoàn thành tốt / Hoàn thành / Chưa hoàn thành)." },
            { title: "Cặp công cụ Quan sát vs Trắc nghiệm", body: "Quan sát → Phiếu ghi chép sự kiện thường nhật, Thang đo, Bảng kiểm • Trắc nghiệm → TNKQ, Tự luận ngắn, Bảng KWLH." },
            { title: "Cặp Sản phẩm/Hồ sơ vs Trao đổi ý kiến", body: "Sản phẩm & Hồ sơ → Rubric, Thang đánh giá, Portfolio minh chứng • Trao đổi ý kiến các bên → Bảng khảo sát, Phiếu phỏng vấn." },
            { title: "Nguyên tắc viết YCCĐ chủ đề", body: "Bắt đầu bằng ĐỘNG TỪ HÀNH ĐỘNG quan sát, đo lường được (nêu, mô tả, lập kế hoạch, thực hiện, đánh giá...) — tránh động từ mơ hồ." }
          ],
          workedExample: {
            title: "Phá bẫy câu hỏi 'Công cụ nào KHÔNG thuộc phương pháp...' trong đề thi",
            problem: "Đề bài hỏi: “Khi sử dụng phương pháp quan sát để đánh giá học sinh trong Hoạt động trải nghiệm, hướng nghiệp, công cụ nào sau đây KHÔNG phù hợp: A. Thang đo | B. Bảng kiểm | C. Phiếu ghi chép sự kiện thường nhật | D. Các phương tiện minh chứng / Bảng KWLH?”.",
            steps: [
              "<strong>Bước 1 — Gọi đúng bộ 3 công cụ chuẩn của phương pháp Quan sát (Mục 5.4.3b, tr. 173–174):</strong> Gồm (1) Phiếu ghi chép sự kiện thường nhật, (2) Thang đo, và (3) Bảng kiểm.",
              "<strong>Bước 2 — Loại trừ phương án ngoại lai:</strong> “Các phương tiện minh chứng” thuộc nhóm lưu trữ Hồ sơ/Sản phẩm và “Bảng KWLH” thuộc phương pháp Trắc nghiệm viết."
            ],
            answer: "Chọn D — vì 3 công cụ chuẩn của phương pháp Quan sát chỉ gồm Thang đo, Bảng kiểm và Phiếu ghi chép sự kiện thường nhật."
          }
        },

        {
          id: "5.5",
          title: "5.5. Điều kiện tổ chức & Quy trình 5 bước thiết kế kế hoạch chủ đề HĐTN (Mục 5.5 – 5.6)",
          contentHtml: `
            <h4>1. Ba nhóm điều kiện đảm bảo tổ chức Hoạt động trải nghiệm hiệu quả (Mục 5.5, tr. 176–178)</h4>
            <p>Để chương trình HĐTN và HĐTN, hướng nghiệp vận hành thực chất tại trường phổ thông, cần bảo đảm đồng bộ <strong>03 nhóm điều kiện cốt lõi</strong>:</p>
            <ol class="step-pill-list">
              <li>
                <strong>(1) Năng lực của đội ngũ cán bộ quản lí và giáo viên (Điều kiện HÀNG ĐẦU ★, tr. 176):</strong> Hiệu trưởng phải có tư duy quản trị đổi mới, xây dựng kế hoạch nhà trường linh hoạt; đội ngũ giáo viên (đặc biệt là GVCN, Bí thư Đoàn, Tổng phụ trách Đội, tư vấn tâm lí) phải được bồi dưỡng vững vàng năng lực thiết kế chủ đề, tổ chức tương tác, cố vấn và đánh giá trải nghiệm.
              </li>
              <li>
                <strong>(2) Cơ sở vật chất, thiết bị, phương tiện và nguồn lực tài chính (tr. 177):</strong> Bảo đảm định mức phòng học (tiến tới 1 phòng/lớp để dạy 2 buổi/ngày hoặc sinh hoạt nhóm), hội trường đa năng, sân chơi bãi tập, thư viện mở, thiết bị âm thanh – CNTT và nguồn kinh phí chi thường xuyên kết hợp nguồn xã hội hóa minh bạch, đúng pháp luật.
              </li>
              <li>
                <strong>(3) Sự đồng thuận, tham gia phối hợp của gia đình và các lực lượng xã hội (tr. 177–178):</strong> Sự ủng hộ của cấp ủy Đảng, chính quyền địa phương; sự thấu hiểu, đồng hành của cha mẹ học sinh (nhất là trong các hoạt động ngoài khuôn viên trường, hướng nghiệp, thiện nguyện); sự phối hợp của Đoàn – Đội – Hội, các doanh nghiệp, nghệ nhân làng nghề, di tích lịch sử – văn hóa và chuyên gia tâm lí.
              </li>
            </ol>

            <h4>2. Quy trình 5 bước thiết kế kế hoạch tổ chức chủ đề Hoạt động trải nghiệm (Mục 5.6, tr. 178–184)</h4>
            <p>Phần kết của Chương 5 trong Giáo trình Giáo dục học (ĐHSP TP.HCM, 2023, tr. 178–184) chuẩn hóa quy trình thiết kế giáo án / kế hoạch tổ chức một chủ đề HĐTN gồm <strong>05 bước chặt chẽ</strong>:</p>
            <div class="gdh-table-wrap">
              <table class="gdh-table">
                <thead>
                  <tr>
                    <th>5 Bước thiết kế chủ đề (tr. 178–184)</th>
                    <th>Thao tác nghiệp vụ chi tiết &amp; Yêu cầu kỹ thuật sư phạm</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Bước 1: Xác định chủ đề, mục tiêu và yêu cầu cần đạt</strong></td>
                    <td>
                      • <strong>Đặt tên chủ đề:</strong> Bám sát mạch nội dung chương trình, ngắn gọn, rõ thông điệp, giàu cảm xúc và hấp dẫn lứa tuổi HS.<br/>
                      • <strong>Xác định mục tiêu / YCCĐ:</strong> Diễn đạt cụ thể, khả thi, đo lường được bằng động từ hành động trên cả 3 mặt: <em>Năng lực đặc thù HĐTN</em>, <em>Năng lực chung</em> và <em>Phẩm chất chủ yếu</em>.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Bước 2: Thiết kế nội dung các hoạt động của chủ đề</strong></td>
                    <td>Phân rã hệ thống Yêu cầu cần đạt ở Bước 1 thành một chuỗi các nội dung / tiểu hoạt động thành phần có tính logic, kế tiếp nhau và vừa sức với quỹ thời gian (1 tiết hoặc chuỗi 3–4 tiết).</td>
                  </tr>
                  <tr>
                    <td><strong>Bước 3: Lựa chọn loại hình, phương thức, phương pháp và phương tiện tổ chức</strong></td>
                    <td>Ứng với mỗi nội dung hoạt động, chọn <strong>01 phương thức/phương pháp chủ đạo</strong> (khám phá, diễn đàn, trò chơi, sân khấu tương tác, dự án...) kết hợp linh hoạt các kĩ thuật hỗ trợ, học liệu và công cụ kiểm tra đánh giá tương ứng.</td>
                  </tr>
                  <tr>
                    <td><strong>Bước 4: Chuẩn bị tổ chức chủ đề ★</strong></td>
                    <td>
                      Phải quy định rõ công việc chuẩn bị đồng bộ từ <strong>CẢ HAI PHÍA</strong>:<br/>
                      • <strong>Về phía giáo viên:</strong> Kế hoạch bài dạy, phiếu giao việc, rubric đánh giá, phương tiện kĩ thuật, liên hệ khách mời/địa điểm và phương án đảm bảo an toàn.<br/>
                      • <strong>Về phía học sinh:</strong> Khảo sát thông tin trước ở nhà, chuẩn bị tư liệu/đạo cụ nhóm, tập dượt tình huống, huy động kinh nghiệm sống liên quan.
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Bước 5: Thiết kế tiến trình tổ chức hoạt động trải nghiệm</strong></td>
                    <td>
                      Thiết kế kịch bản chi tiết từng hoạt động (Mục tiêu → Nội dung → Cách thức chuyển giao – thực hiện – báo cáo – nhận xét → Sản phẩm dự kiến) theo đúng <strong>chuỗi mạch trải nghiệm 4 chặng liên hoàn</strong>:<br/>
                      <strong>(1) Khởi động / Kết nối kinh nghiệm</strong> → <strong>(2) Khám phá / Chiếm lĩnh tri thức – cảm xúc</strong> → <strong>(3) Rèn luyện / Thực hành kĩ năng</strong> → <strong>(4) Vận dụng – Mở rộng vào đời sống &amp; Đánh giá tổng kết</strong>.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          concepts: [
            { title: "3 Điều kiện đảm bảo (Mục 5.5)", body: "1. Năng lực đội ngũ CBQL & GV (HÀNG ĐẦU) • 2. CSVC, thiết bị & tài chính • 3. Sự đồng thuận của gia đình & lực lượng xã hội." },
            { title: "5 Bước thiết kế chủ đề (Mục 5.6) ★", body: "1. Chủ đề, mục tiêu, YCCĐ → 2. Nội dung hoạt động → 3. Hình thức, PP, phương tiện → 4. Chuẩn bị (GV & HS) → 5. Thiết kế tiến trình tổ chức." },
            { title: "Nguyên tắc hai phía ở Bước 4", body: "Khâu chuẩn bị bắt buộc phải có cả sự chuẩn bị của GIÁO VIÊN lẫn sự chuẩn bị chủ động trước của HỌC SINH." },
            { title: "Mạch 4 pha trong Bước 5", body: "Khởi động (kết nối kinh nghiệm) → Khám phá (chiếm lĩnh) → Rèn luyện (thực hành) → Vận dụng, mở rộng & đánh giá." }
          ],
          workedExample: {
            title: "Kiểm tra tính chuẩn mực của một bản Kế hoạch tổ chức chủ đề HĐTN",
            problem: "Một sinh viên thực tập soạn kế hoạch chủ đề 'Quản lí chi tiêu cá nhân thông minh' (lớp 8): ở mục Mục tiêu viết 'Giúp học sinh nắm được và hiểu sâu sắc ý nghĩa tiết kiệm'; ở mục Chuẩn bị chỉ ghi 'Giáo viên chuẩn bị máy chiếu và phiếu học tập' (bỏ trống phần chuẩn bị của học sinh). Hãy chỉ ra 2 điểm cần chỉnh sửa theo Mục 5.6 giáo trình.",
            steps: [
              "<strong>Điểm sửa thứ nhất (ở Bước 1 — Mục tiêu/YCCĐ):</strong> Cụm từ <em>“nắm được, hiểu sâu sắc”</em> quá chung chung, không đo lường được. Cần đổi sang động từ hành động cụ thể: <em>“Phân biệt được khoản chi thiết yếu và không thiết yếu; lập được kế hoạch chi tiêu cá nhân trong 1 tháng phù hợp ngân sách gia đình”</em>.",
              "<strong>Điểm sửa thứ hai (ở Bước 4 — Chuẩn bị):</strong> Thiếu hẳn phần chuẩn bị của chủ thể học sinh. Cần bổ sung nhiệm vụ trước giờ học cho HS: <em>“Học sinh tự ghi chép lại nhật kí các khoản chi tiêu thực tế của bản thân trong 1 tuần qua để mang tới lớp phân tích”</em> (vừa đúng Bước 4, vừa phục vụ pha Kết nối kinh nghiệm ở Bước 5)."
            ],
            answer: "Sửa mục tiêu bằng động từ hành động đo lường được (Bước 1) và bổ sung đầy đủ phần chuẩn bị trải nghiệm trước của học sinh (Bước 4)."
          }
        }
      ]
    }
  ];

  // ===========================================================================
  // PHỤ LỤC THAM KHẢO TÙY CHỌN (NGOÀI 5 CHƯƠNG GIÁO TRÌNH 2023)
  // Dùng để tra cứu nhanh khi giải các câu hỏi Lý luận Dạy học Đại cương
  // còn xuất hiện trong bộ 101 câu GDH & 153 câu Trắc nghiệm GDH cũ.
  // ===========================================================================
  window.GDH_DATA.bonusChapters = [
    {
      id: 6,
      isBonus: true,
      code: "Phụ lục Đề cũ",
      shortTitle: "Lý luận dạy học (Đề cũ)",
      title: "Phụ lục Mở rộng: Lý luận Dạy học Đại cương (Bộ 101 & 153 câu cũ)",
      subtitle: "Tài liệu tham khảo thêm ngoài 5 chương giáo trình 2023 • Tóm tắt Quá trình dạy học, Nguyên tắc, Nội dung, PPDH cổ điển & KTĐG phục vụ giải ngân hàng đề cũ",
      examWeight: "Tham khảo bổ trợ khi luyện bộ đề cũ 101 câu & 153 câu",
      relatedVisualizer: "talent",
      overview:
        "Giáo trình Giáo dục học hiện hành của ĐHSP TP.HCM (NXB 2023) chỉ gồm đúng 5 chương chính thức ở trên (trong đó phần 4 yếu tố phát triển nhân cách và cấu trúc 4 tầng của 'Tài' nằm trong Chương 2). Phụ lục này được tách riêng nhằm giúp sinh viên vẫn có đầy đủ điểm tựa lý thuyết khi luyện tập các bộ đề trắc nghiệm cũ (101 câu, 153 câu) có hỏi thêm về Quá trình dạy học, Nguyên tắc – Nội dung – Phương pháp dạy học đại cương.",
      mindset: {
        approach: [
          "Phần 4 yếu tố phát triển nhân cách (Di truyền = Tiền đề, Môi trường = Điều kiện, Hoạt động cá nhân = Quyết định trực tiếp, Giáo dục = Chủ đạo) và 4 tầng của 'Tài' (Năng khiếu → Năng lực → Tài năng → Thiên tài) đã được tích hợp chi tiết ở Chương 2 (Mục 2.2 & 2.4) của giáo trình 2023.",
          "Với Quá trình dạy học trong bộ đề cũ: Bản chất là quá trình nhận thức ĐỘC ĐÁO của học sinh dưới vai trò chủ đạo của giáo viên; Động lực chủ yếu là giải quyết MÂU THUẪN BÊN TRONG cơ bản (giữa yêu cầu nhiệm vụ học tập ngày càng cao với trình độ nhận thức hiện có còn hạn chế của HS).",
          "Phân biệt 3 dạng thuyết trình: Giảng thuật (kể chuyện, mô tả sự kiện) • Giảng giải (dùng luận cứ chứng minh khái niệm, quy luật) • Giảng diễn (trình bày chuyên đề phức tạp, trừu tượng trong thời gian dài)."
        ],
        examTips: [
          "3 nhiệm vụ dạy học cổ điển: Giáo dưỡng (tri thức KH, kĩ năng, kĩ xảo) – Giáo dục (thế giới quan, đạo đức) – Phát triển (năng lực trí tuệ, phẩm chất tư duy).",
          "Trong 5 khâu của quá trình dạy học, khâu Kiểm tra – đánh giá giúp thu THÔNG TIN NGƯỢC (ngoài & trong) và mang ý nghĩa quan trọng nhất đối với HỌC SINH.",
          "Hình thức tổ chức dạy học cơ bản nhất là hình thức LÊN LỚP (hệ thống lớp – bài) do J.A. Cômenxki sáng lập ở thế kỉ XVII."
        ],
        commonTraps: [
          { trap: "Nhầm động lực chủ yếu của quá trình dạy học là mâu thuẫn giữa thầy và trò hoặc thiếu cơ sở vật chất", fix: "Động lực chủ yếu là giải quyết mâu thuẫn BÊN TRONG giữa yêu cầu học tập cao hơn vừa sức với trình độ nhận thức hiện tại của chính học sinh." },
          { trap: "Nhầm Kế hoạch dạy học với Chương trình dạy học", fix: "Kế hoạch dạy học quy định khung các môn, số tiết/năm/tuần; Chương trình dạy học quy định chi tiết mục tiêu, nội dung từng chương/bài của một môn." }
        ]
      },
      sections: [
        {
          id: "6.1",
          title: "6.1. Tóm tắt Sự phát triển nhân cách trong bộ đề cũ (Liên hệ Mục 2.2 & 2.4)",
          contentHtml: `
            <p><em>Lưu ý:</em> Toàn bộ nội dung học thuật chuyên sâu về <strong>4 yếu tố ảnh hưởng đến sự phát triển nhân cách</strong> và <strong>cấu trúc 4 tầng của “Tài”</strong> nằm chính thức tại <strong>Chương 2 (Mục 2.2 &amp; Mục 2.4)</strong> của Giáo trình 2023. Dưới đây là các điểm chốt nhanh hay gặp trong bộ đề 101 &amp; 153 câu cũ:</p>
            <ul>
              <li><strong>Ba phương diện phát triển nhân cách:</strong> Sự biến đổi thống nhất về lượng và chất trên cả 3 mặt: <em>Thể chất</em> (chiều cao, cân nặng, hệ thần kinh), <em>Tâm lí</em> (nhận thức, tình cảm, ý chí) và <em>Xã hội</em> (vị thế, vai trò và quan hệ xã hội). Nhân cách con người bắt đầu hình thành từ <strong>lứa tuổi mầm non</strong>.</li>
              <li><strong>4 Yếu tố tác động:</strong> Bẩm sinh – di truyền (<strong>Tiền đề vật chất</strong>) • Môi trường tự nhiên &amp; xã hội (<strong>Điều kiện</strong>) • Hoạt động và giao lưu cá nhân (<strong>Quyết định trực tiếp</strong>) • Giáo dục (<strong>Chủ đạo</strong>).</li>
              <li><strong>4 Tầng phát triển của “Tài”:</strong> <strong>Năng khiếu (khiếu) → Năng lực → Tài năng → Thiên tài</strong>.</li>
            </ul>
          `,
          concepts: [
            { title: "3 Phương diện phát triển", body: "Thể chất • Tâm lí (nhận thức, tình cảm, ý chí) • Xã hội. Bắt đầu hình thành nhân cách từ lứa tuổi mầm non." },
            { title: "4 Từ khóa vai trò", body: "Di truyền = Tiền đề • Môi trường = Điều kiện • Hoạt động cá nhân = Quyết định trực tiếp • Giáo dục = Chủ đạo." }
          ],
          workedExample: {
            title: "Nhận diện câu tục ngữ 'Ở chọn nơi, chơi chọn bạn'",
            problem: "Câu tục ngữ “Ở chọn nơi, chơi chọn bạn” khuyên con người coi trọng yếu tố nào trong 4 yếu tố ảnh hưởng đến sự phát triển nhân cách?",
            steps: [
              "<strong>Phân tích:</strong> “Nơi ở” và “nhóm bạn giao du” chính là hoàn cảnh <strong>môi trường xã hội vi mô</strong> xung quanh cá nhân — đóng vai trò <em>điều kiện</em> ảnh hưởng tốt hoặc xấu tới nhân cách."
            ],
            answer: "Yếu tố Môi trường (giữ vai trò điều kiện đối với sự phát triển nhân cách)."
          }
        },
        {
          id: "6.2",
          title: "6.2. Quá trình dạy học: Bản chất, 3 Nhiệm vụ, Động lực & 5 Khâu cơ bản",
          contentHtml: `
            <h4>1. Bản chất và 3 Nhiệm vụ của Quá trình dạy học</h4>
            <ul>
              <li><strong>Bản chất của quá trình dạy học:</strong> Là <strong>quá trình nhận thức độc đáo của học sinh</strong> dưới vai trò tổ chức, hướng dẫn, điều khiển chủ đạo của giáo viên. Tính “độc đáo” thể hiện ở chỗ học sinh không phải tìm ra chân lí mới cho nhân loại như nhà khoa học, mà <em>khám phá lại tri thức loài người đã tích lũy</em> trong thời gian ngắn thông qua con đường sư phạm đã được gia công vừa sức và luôn gắn liền với giáo dục nhân cách.</li>
              <li><strong>Quy luật cơ bản nhất của quá trình dạy học:</strong> Quy luật <strong>thống nhất biện chứng giữa hoạt động Dạy của giáo viên (vai trò chủ đạo) và hoạt động Học của học sinh (vai trò chủ động, tích cực)</strong>.</li>
              <li><strong>3 Nhiệm vụ dạy học thống nhất:</strong> (1) <strong>Giáo dưỡng</strong> (trang bị hệ thống tri thức khoa học, kĩ năng, kĩ xảo); (2) <strong>Giáo dục</strong> (hình thành thế giới quan khoa học, lí tưởng, phẩm chất đạo đức — cơ sở tư tưởng và động cơ của việc học); (3) <strong>Phát triển</strong> (phát triển năng lực nhận thức, các phẩm chất trí tuệ: tính định hướng, bề rộng, chiều sâu, tính linh hoạt, tính độc lập, tính phê phán).</li>
            </ul>

            <h4>2. Động lực và 5 Khâu (Lôgíc) của Quá trình dạy học</h4>
            <ul>
              <li><strong>Động lực chủ yếu của quá trình dạy học:</strong> Là việc phát hiện và giải quyết thành công <strong>mâu thuẫn bên trong cơ bản</strong> giữa <em>yêu cầu, nhiệm vụ học tập mới ngày càng cao (nhưng vừa sức) do giáo viên đề ra</em> với <em>trình độ tri thức, kĩ năng, phương pháp nhận thức hiện có còn hạn chế của học sinh</em>.</li>
              <li><strong>Lôgíc quá trình dạy học</strong> là sự kết hợp biện chứng giữa <em>lôgíc khoa học môn học</em> với <em>lôgíc tâm lí nhận thức của học sinh</em>, vận hành qua <strong>05 khâu cơ bản</strong>: (1) Kích thích thái độ học tập tích cực (tạo tình huống có vấn đề) → (2) Tổ chức lĩnh hội tri thức mới (từ trực quan sinh động đến tư duy trừu tượng hình thành khái niệm) → (3) Tổ chức củng cố, hệ thống hóa tri thức (ghi nhớ có chủ định) → (4) Tổ chức rèn luyện kĩ năng, kĩ xảo qua luyện tập thực hành → (5) Kiểm tra, đánh giá nhằm thu nhận <strong>thông tin ngược ngoài</strong> (cho GV) và <strong>thông tin ngược trong</strong> (cho HS tự điều chỉnh).</li>
            </ul>
          `,
          concepts: [
            { title: "Bản chất Quá trình dạy học", body: "Quá trình nhận thức ĐỘC ĐÁO của học sinh dưới vai trò tổ chức, điều khiển chủ đạo của giáo viên." },
            { title: "3 Nhiệm vụ dạy học", body: "Giáo dưỡng (tri thức, KN, KX) • Giáo dục (thế giới quan, đạo đức) • Phát triển (trí tuệ, tư duy)." },
            { title: "Động lực chủ yếu ★", body: "Giải quyết MÂU THUẪN BÊN TRONG cơ bản giữa yêu cầu nhiệm vụ học tập cao hơn với trình độ nhận thức hiện có của HS." },
            { title: "Vai trò Khâu Kiểm tra – Đánh giá", body: "Thu nhận THÔNG TIN NGƯỢC hai chiều để điều chỉnh hoạt động dạy của thầy và hoạt động tự học của trò." }
          ],
          workedExample: {
            title: "Phân biệt 3 nhiệm vụ dạy học qua mục tiêu bài giảng",
            problem: "Trong giáo án Sinh học, cô giáo xác định mục tiêu: 'Giúp học sinh rèn khả năng so sánh, khái quát hóa quy luật phân li và tính linh hoạt của tư duy'. Mục tiêu này thuộc nhiệm vụ nào trong 3 nhiệm vụ dạy học?",
            steps: [
              "<strong>Phân tích:</strong> Trang bị khái niệm quy luật thuộc Giáo dưỡng; bồi dưỡng lòng yêu thiên nhiên thuộc Giáo dục; còn rèn thao tác tư duy so sánh, khái quát hóa và tính linh hoạt của trí tuệ thuộc nhiệm vụ <strong>Phát triển</strong>."
            ],
            answer: "Nhiệm vụ Phát triển (phát triển năng lực nhận thức và phẩm chất trí tuệ)."
          }
        },
        {
          id: "6.3",
          title: "6.3. Nguyên tắc dạy học, 4 Thành phần nội dung & 3 Văn bản dạy học",
          contentHtml: `
            <h4>1. Hệ thống các nguyên tắc dạy học cổ điển (J.A. Cômenxki khởi xướng hệ thống hóa)</h4>
            <ul>
              <li><strong>Đảm bảo sự thống nhất giữa tính khoa học và tính giáo dục:</strong> Tri thức chính xác hiện đại gắn liền bồi dưỡng đạo đức (<em>“dạy chữ đi đôi với dạy người”</em>).</li>
              <li><strong>Đảm bảo sự thống nhất giữa lí luận và thực tiễn</strong> (học đi đôi với hành).</li>
              <li><strong>Đảm bảo sự thống nhất giữa cái cụ thể và cái trừu tượng</strong> (trực quan vật thật/mô hình/ngôn ngữ kết hợp tư duy khái quát).</li>
              <li><strong>Đảm bảo sự thống nhất giữa tính vừa sức chung và tính vừa sức riêng:</strong> Tác động đúng <em>“vùng phát triển gần” (L.X. Vưgốtxki)</em> của mặt bằng lớp đồng thời phân hóa theo nhịp độ cá nhân (không ra đề quá dễ gây nhàm chán hay quá tầm gây bất lực).</li>
              <li><strong>Đảm bảo sự thống nhất giữa vai trò chủ đạo của GV và tính tích cực, độc lập, sáng tạo của HS.</strong></li>
              <li><strong>Đảm bảo sự thống nhất giữa tính vững chắc của tri thức và tính mềm dẻo, linh hoạt của tư duy vận dụng.</strong></li>
            </ul>

            <h4>2. Bốn thành phần của Nội dung dạy học & Ba văn bản thể hiện</h4>
            <ul>
              <li><strong>4 Thành phần cấu trúc của nội dung dạy học (theo I.Ya. Lerner):</strong> (1) Hệ thống <em>tri thức khoa học</em> về tự nhiên, xã hội, tư duy; (2) Hệ thống <em>kĩ năng, kĩ xảo</em> hoạt động đã biết; (3) Kinh nghiệm <em>hoạt động tìm tòi sáng tạo</em> giải quyết vấn đề mới; (4) Hệ thống <em>chuẩn mực giá trị, thái độ</em> đối với thế giới và con người (thành phần phản ánh tập trung nhất tính giáo dục của nội dung dạy học).</li>
              <li><strong>3 Văn bản pháp quy thể hiện nội dung dạy học:</strong> (1) <strong>Kế hoạch dạy học</strong> (văn bản khung quy định danh mục môn học, số tiết theo tuần/năm của từng cấp); (2) <strong>Chương trình dạy học / Chương trình môn học</strong> (quy định chi tiết mục tiêu, yêu cầu cần đạt, nội dung từng chương/chủ đề của một môn); (3) <strong>Sách giáo khoa &amp; tài liệu dạy học</strong> (cụ thể hóa chương trình môn học làm căn cứ để GV thiết kế kế hoạch bài dạy / giáo án).</li>
            </ul>
          `,
          concepts: [
            { title: "6 Cặp nguyên tắc dạy học", body: "Khoa học–Giáo dục • Lí luận–Thực tiễn • Cụ thể–Trừu tượng • Vừa sức chung–riêng • Chủ đạo–Tích cực • Vững chắc–Mềm dẻo." },
            { title: "4 Thành phần Nội dung DH", body: "1. Tri thức KH • 2. Kĩ năng, kĩ xảo • 3. Kinh nghiệm hoạt động sáng tạo • 4. Chuẩn mực, thái độ (tính giáo dục)." },
            { title: "Phân biệt 3 Văn bản DH", body: "Kế hoạch DH (khung môn/số tiết/tuần) • Chương trình DH (chi tiết từng chương/bài 1 môn) • SGK (triển khai cụ thể nội dung bài học)." }
          ],
          workedExample: {
            title: "Phân tích lỗi vi phạm nguyên tắc vừa sức trong dạy học",
            problem: "Thầy Sơn thường xuyên đưa các bài toán cấp độ thi Học sinh giỏi Quốc gia bắt toàn bộ học sinh lớp đại trà giải ngay trên lớp, khiến đa số học sinh chán nản bỏ cuộc. Thầy Sơn đã vi phạm trực tiếp nguyên tắc dạy học nào?",
            steps: [
              "<strong>Phân tích:</strong> Nhiệm vụ vượt quá xa <em>vùng phát triển gần</em> của mặt bằng học sinh lớp đại trà làm triệt tiêu động lực nhận thức → Vi phạm <strong>Nguyên tắc đảm bảo sự thống nhất giữa tính vừa sức chung và vừa sức riêng</strong>."
            ],
            answer: "Vi phạm nguyên tắc đảm bảo tính vừa sức (thống nhất vừa sức chung và vừa sức riêng)."
          }
        },
        {
          id: "6.4",
          title: "6.4. Các phương pháp dạy học kinh điển, Hình thức Lớp – Bài & Kiểm tra đánh giá",
          contentHtml: `
            <h4>1. Hệ thống phương pháp dạy học truyền thống & Định hướng đổi mới</h4>
            <ul>
              <li><strong>Phương pháp thuyết trình (03 dạng cần phân biệt rõ):</strong>
                <ul>
                  <li><strong>Giảng thuật:</strong> Kể lại, mô tả sinh động các sự kiện lịch sử, hiện tượng tự nhiên, tiểu sử nhân vật.</li>
                  <li><strong>Giảng giải:</strong> Dùng luận cứ, suy luận lôgíc để giải thích, chứng minh các khái niệm, định lí, quy luật.</li>
                  <li><strong>Giảng diễn ★:</strong> Trình bày có hệ thống một chuyên đề có nội dung phức tạp, khái quát trừu tượng cao trong khoảng thời gian tương đối dài (phổ biến ở cuối THPT và đại học).</li>
                </ul>
              </li>
              <li><strong>Các PPDH khác:</strong> <em>Đàm thoại / vấn đáp</em> (phát huy tính tích cực độc lập nhận thức, thu phản hồi nhanh); <em>Trực quan</em> (quan sát, minh họa giúp dễ hiểu dễ nhớ); <em>Thảo luận nhóm</em> (rèn hợp tác, giao tiếp); <em>Thực hành – luyện tập</em> (hình thành kĩ năng, kĩ xảo); <em>Ôn tập</em> (hệ thống hóa tri thức).</li>
              <li><strong>Định hướng cốt lõi nhất trong đổi mới PPDH hiện nay:</strong> Chuyển từ lối dạy học truyền thụ một chiều, thụ động (tập trung vào giáo viên) sang <strong>dạy học tích cực hóa hoạt động nhận thức độc lập, sáng tạo, lấy học sinh làm trung tâm</strong>.</li>
            </ul>

            <h4>2. Hình thức tổ chức dạy học Lớp – Bài & Yêu cầu Kiểm tra – Đánh giá</h4>
            <ul>
              <li><strong>Hình thức lên lớp (hệ thống Lớp – Bài):</strong> Do <strong>J.A. Cômenxki</strong> phát minh vào đầu thế kỉ XVII và vẫn là <strong>hình thức tổ chức dạy học cơ bản nhất</strong> ở nhà trường phổ thông hiện nay (lớp có độ tuổi và trình độ tương đối đồng đều, học theo thời khóa biểu và đơn vị tiết học cố định), được bổ trợ bởi tự học, phụ đạo, tham quan, thảo luận ngoại khóa.</li>
              <li><strong>Kiểm tra – đánh giá kết quả học tập:</strong> Phải đảm bảo các yêu cầu <strong>Khách quan, Toàn diện, Hệ thống và Công khai</strong> (phối hợp tự luận mở với trắc nghiệm khách quan nhiều lựa chọn, đúng–sai, ghép đôi, điền khuyết). Trong các chủ thể, hoạt động kiểm tra – đánh giá mang <strong>ý nghĩa giáo dục và phát triển quan trọng nhất đối với chính HỌC SINH</strong>.</li>
            </ul>
          `,
          concepts: [
            { title: "3 Dạng Thuyết trình ★", body: "Giảng thuật = kể chuyện, mô tả • Giảng giải = lí lẽ chứng minh khái niệm/quy luật • Giảng diễn = chuyên đề phức tạp, trừu tượng, dài." },
            { title: "Cha đẻ hình thức Lớp – Bài", body: "J.A. Cômenxki (thế kỉ XVII) — hình thức lên lớp là hình thức tổ chức dạy học cơ bản nhất ở trường phổ thông." },
            { title: "Trọng tâm đổi mới PPDH", body: "Chuyển từ dạy học thụ động tập trung vào GIÁO VIÊN sang dạy học tích cực hóa hoạt động của HỌC SINH." },
            { title: "Ý nghĩa của Kiểm tra – Đánh giá", body: "Đảm bảo Khách quan – Toàn diện – Hệ thống – Công khai; mang ý nghĩa quan trọng nhất đối với HỌC SINH." }
          ],
          workedExample: {
            title: "Phân biệt 4 dạng câu hỏi trắc nghiệm khách quan",
            problem: "Trong các loại câu trắc nghiệm khách quan (Nhiều lựa chọn, Đúng – Sai, Ghép đôi, Điền khuyết/trả lời ngắn), loại nào dễ biên soạn câu hỏi nhưng khó đảm bảo tính khách quan tuyệt đối khi chấm máy tự động do học sinh có thể diễn đạt từ đồng nghĩa khác nhau?",
            steps: [
              "<strong>Phân tích:</strong> Câu <em>Điền thế / Điền khuyết (Supply-type)</em> yêu cầu học sinh tự viết từ hoặc cụm từ vào chỗ trống nên hạn chế được việc đoán mò, dễ soạn câu dẫn, nhưng đáp án tự viết có nhiều biến thể từ ngữ khiến việc chấm khó khách quan tự động bằng câu Nhiều lựa chọn."
            ],
            answer: "Loại câu Điền thế (Điền khuyết / Trả lời ngắn)."
          }
        }
      ]
    }
  ];
})();
