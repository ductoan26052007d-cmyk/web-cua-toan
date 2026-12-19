/**
 * GDH Studio — 6-Chapter Core Curriculum (Giáo dục học 4 tín chỉ — HCMUE)
 * Chapters 1–5 mirror the exact HCMUE syllabus (Lý thuyết C1–C4 + HĐTN C5).
 * Chapter 6 consolidates Lý luận dạy học & Sự phát triển nhân cách (from 101 câu GDH).
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {};

  window.GDH_DATA.chapters = [
    // =========================================================================
    // CHƯƠNG 1: NHẬP MÔN NGHỀ GIÁO
    // =========================================================================
    {
      id: 1,
      code: "Chương 1",
      shortTitle: "Nhập môn nghề giáo",
      title: "Nhập môn nghề giáo",
      subtitle: "Vai trò, đặc điểm lao động sư phạm, nhân cách & rèn luyện nghề giáo viên",
      estimatedMinutes: 25,
      examWeight: "Rất cao (18–22% đề tổng ôn)",
      relatedVisualizer: "elements",
      overview: "Nền tảng về sứ mệnh người giáo viên, 5 thành tố đặc thù của hoạt động sư phạm, phẩm chất – 5 nhóm năng lực nghề nghiệp và chuẩn nghề nghiệp GV phổ thông.",
      sections: [
        {
          id: "1.1",
          title: "1.1. Vai trò, nhiệm vụ & quyền hạn giáo viên",
          contentHtml: `
            <p><strong>Giáo viên</strong> là người giữ vai trò trung tâm trong quá trình chuyển giao nền văn minh nhân loại:</p>
            <ul>
              <li><strong>Đối với xã hội:</strong> Là lực lượng <em>trực tiếp</em> giáo dục và đào tạo thế hệ trẻ theo mục đích giáo dục.</li>
              <li><strong>Đối với nhà trường:</strong> Giáo dục nhà trường giữ vai trò <em>chủ đạo</em>, còn giáo viên là lực lượng <em>nòng cốt</em> (chủ đạo trong hoạt động giáo dục ở nhà trường).</li>
              <li><strong>Nghĩa thông thường của "Sư phạm":</strong> Người thầy khuôn phép, mẫu mực, tấm gương sáng.</li>
              <li><strong>Nhiệm vụ &amp; Quyền hạn (Luật GD 2019 &amp; Điều lệ trường trung học 2020 — TT 32/2020):</strong> Giáo viên giảng dạy, giáo dục đúng mục tiêu/chương trình; giữ gìn phẩm chất, danh dự, uy tín; tôn trọng, đối xử công bằng với người học; gương mẫu chấp hành pháp luật, điều lệ, quy tắc ứng xử. Được bảo vệ nhân phẩm/danh dự/thân thể, hưởng lương/phụ cấp, nghỉ hè, bồi dưỡng chuyên môn, thỉnh giảng/NCKH hợp pháp.</li>
            </ul>
          `,
          concepts: [
            { title: "Cômenxki (Comenius)", body: "“Sợi dây chuyền giữa các thế hệ”, “chuyển giao ngọn đuốc nền văn minh”." },
            { title: "F. Đixtecvec", body: "“Người GV bình thường mang chân lí đến cho trò, người GV giỏi biết dạy cho trò đi tìm chân lí.”" },
            { title: "Phạm Văn Đồng &amp; Bác Hồ", body: "“Nghề sáng tạo bậc nhất trong các nghề sáng tạo” • “Người thầy giáo tốt là những anh hùng vô danh.”" },
            { title: "Tagore (Ấn Độ)", body: "“Giáo dục một người thầy được cả một xã hội.”" }
          ],
          workedExample: {
            title: "Phân biệt câu hỏi gài về quyền & nhiệm vụ GV",
            problem: "Trong Điều lệ trường THCS/THPT (TT 32/2020), câu: “Trau dồi đạo đức, nêu cao tinh thần xung kích, giữ gìn phẩm chất, danh dự, uy tín của nhà giáo” có phải là nhiệm vụ chính xác?",
            steps: [
              "Đối chiếu nguyên văn nhiệm vụ giáo viên trong Thông tư 32/2020/TT-BGDĐT (Điều 27): “Trau dồi đạo đức, nêu cao tinh thần trách nhiệm, giữ gìn phẩm chất, danh dự, uy tín của nhà giáo...”.",
              "Từ bị tráo là “tinh thần xung kích” (thường gắn với Đoàn thanh niên) thay vì “tinh thần trách nhiệm”.",
              "Tương tự, “Được thay đổi chức danh nghề nghiệp” không phải quyền đương nhiên mà phải xét/thi thăng hạng theo quy định."
            ],
            answer: "KHÔNG phải nhiệm vụ đúng nguyên văn — chú ý bẫy tráo 1 cụm từ trong các câu hỏi luật."
          }
        },
        {
          id: "1.2",
          title: "1.2. Đặc điểm hoạt động sư phạm",
          contentHtml: `
            <p><strong>Hoạt động sư phạm</strong> là hoạt động được tổ chức có mục đích, có kế hoạch khoa học hướng vào hình thành, phát triển toàn diện nhân cách người học. Đây là dạng lao động sản xuất <strong>“phi vật chất”</strong> nhưng tạo ra hiệu quả kinh tế – xã hội to lớn.</p>
            <p>Hoạt động sư phạm <strong>vừa mang tính khoa học, vừa mang tính nghệ thuật, vừa có tính đặc biệt</strong>:</p>
            <ul>
              <li><strong>Tính khoa học:</strong> Nắm vững và vận dụng tri thức khoa học môn học, tâm lý học, giáo dục học có hệ thống; cập nhật nghiên cứu và đổi mới phương pháp.</li>
              <li><strong>Tính nghệ thuật:</strong> Linh hoạt, sáng tạo, không áp dụng máy móc; <em>khéo léo trong ứng xử sư phạm</em>, dùng ngôn ngữ/cử chỉ truyền cảm hứng, tạo bầu không khí thân thiện.</li>
              <li><strong>5 thành tố đặc trưng:</strong> (1) <em>Mục đích:</em> phát triển toàn diện nhân cách người học; (2) <em>Đối tượng:</em> con người (người học đang phát triển); (3) <em>Công cụ:</em> tri thức/KN/KX, hoạt động giao lưu, phương tiện — trong đó <strong>nhân cách người giáo viên là công cụ quan trọng nhất</strong>; (4) <em>Sản phẩm:</em> nhân cách toàn diện của người học (sản phẩm tinh thần quý giá nhất); (5) <em>Môi trường:</em> môi trường sư phạm — không gian, hoàn cảnh, phương tiện đáp ứng yêu cầu chuẩn mực sư phạm và hướng tới tương lai.</li>
            </ul>
          `,
          concepts: [
            { title: "Công cụ quan trọng nhất", body: "Nhân cách của người giáo viên (dùng chính nhân cách mình để tác động vào người học)." },
            { title: "Sản phẩm đặc biệt", body: "Nhân cách toàn diện của người học — dạng lao động sản xuất phi vật chất." },
            { title: "Sai lầm nghiêm trọng", body: "Xukhômlinxki: Không có lao động nào mà sai lầm lại gây hậu quả nặng nề như lao động của GV." }
          ],
          workedExample: {
            title: "Nhận diện Tính khoa học vs Tính nghệ thuật",
            problem: "Tình huống A: GV nắm vững tâm lý lứa tuổi, thiết kế quy trình dạy học hợp lý. Tình huống B: GV khéo léo xử lý học sinh mất trật tự bằng câu hỏi gợi mở nhẹ nhàng.",
            steps: [
              "Xét xem tình huống nhấn mạnh vào hệ thống tri thức/nguyên lý hay vào sự linh hoạt/ứng xử khéo léo.",
              "Tình huống A dựa trên cơ sở khoa học tâm lý – giáo dục → Tính khoa học.",
              "Tình huống B vận dụng ứng xử sư phạm mềm dẻo, không rập khuôn → Tính nghệ thuật."
            ],
            answer: "A = Tính khoa học • B = Tính nghệ thuật."
          }
        },
        {
          id: "1.3",
          title: "1.3. Nhân cách & Chuẩn nghề nghiệp giáo viên",
          contentHtml: `
            <p>Nhân cách người giáo viên phổ thông là sự thống nhất giữa <strong>Phẩm chất nghề nghiệp</strong> và <strong>Năng lực nghề nghiệp</strong>:</p>
            <ul>
              <li><strong>Phẩm chất nghề nghiệp:</strong> Thế giới quan khoa học, lập trường tư tưởng chính trị vững vàng; <em>tình cảm trong sáng, cao thượng</em> (<strong>quan trọng nhất: lòng yêu người / yêu thương học sinh</strong>); phẩm chất đặc thù (gương mẫu, trách nhiệm, tận tâm, công bằng).</li>
              <li><strong>5 nhóm Năng lực nghề nghiệp:</strong> (1) Tìm hiểu &amp; nắm chắc đặc điểm HS; (2) Tổ chức dạy học và giáo dục; (3) Nghiên cứu khoa học <em>sư phạm ứng dụng</em> (bẫy: KHÔNG phải NCKH tự nhiên/xã hội thuần túy!); (4) Hoạt động xã hội (phối hợp lực lượng, giao tiếp, tham vấn, xử lí tình huống); (5) Tự học, tự bồi dưỡng, phát triển bản thân.</li>
              <li><strong>Chuẩn NNGV phổ thông (TT 20/2018/TT-BGDĐT — 5 tiêu chuẩn, 15 tiêu chí):</strong> (1) Phẩm chất nhà giáo; (2) Phát triển chuyên môn, nghiệp vụ; (3) Xây dựng môi trường giáo dục; (4) Phát triển mối quan hệ nhà trường – gia đình – xã hội; (5) Sử dụng ngoại ngữ/tiếng dân tộc &amp; ứng dụng CNTT. Đánh giá 3 mức: <em>Đạt, Khá, Tốt</em>.</li>
            </ul>
          `,
          concepts: [
            { title: "Phẩm chất cốt lõi nhất", body: "Tình cảm nghề nghiệp — quan trọng nhất là lòng yêu người, yêu thương học sinh." },
            { title: "Năng lực nghề nghiệp là gì?", body: "Khả năng thực hiện công việc, nhiệm vụ dạy học, giáo dục trên cơ sở vận dụng hệ thống kiến thức & kỹ năng sư phạm cần thiết." },
            { title: "Luật GD mới nhất", body: "Nền tảng đề cương dùng Luật GD 2019 (43/2019/QH14). Bản sửa đổi mới nhất: Luật 123/2025/QH15 (HL 01/01/2026) & Luật Nhà giáo 2025." }
          ],
          workedExample: {
            title: "Phân tích năng lực qua tình huống GV",
            problem: "Thầy Viktor có 20 năm giảng dạy, luôn chủ động học ngoại ngữ và CNTT để áp dụng sáng tạo vào bài giảng. Thầy thể hiện nhóm năng lực nào?",
            steps: [
              "Xác định hành vi trọng tâm: 'chủ động học ngoại ngữ và CNTT', 'không ngừng nâng cao năng lực bản thân'.",
              "So sánh với 5 nhóm năng lực nghề nghiệp của GV phổ thông.",
              "Khớp chính xác với nhóm (5): Tự học, tự bồi dưỡng, phát triển bản thân."
            ],
            answer: "Nhóm năng lực: Tự học, tự bồi dưỡng, phát triển bản thân."
          }
        },
        {
          id: "1.4",
          title: "1.4. Rèn luyện để trở thành GV hiệu quả",
          contentHtml: `
            <p>Phát triển nghề nghiệp giáo viên phổ thông là quá trình suốt đời, bao gồm 5 định hướng cốt lõi:</p>
            <ol>
              <li><strong>Tự định hướng bồi dưỡng:</strong> Tự đánh giá điểm mạnh/yếu theo Chuẩn NNGV để lập kế hoạch học tập cá nhân.</li>
              <li><strong>Tham gia sinh hoạt tổ, nhóm chuyên môn:</strong> Dự giờ, nghiên cứu bài học, góp ý đồng nghiệp (<em>đây là định hướng trực tiếp hay xuất hiện trong đề thi!</em>).</li>
              <li><strong>Tham gia chương trình tập huấn, bồi dưỡng:</strong> Cập nhật chương trình GDPT mới, phương pháp và kiểm tra đánh giá.</li>
              <li><strong>Kết nối, chia sẻ, hợp tác, bổ trợ:</strong> Xây dựng cộng đồng học tập nghề nghiệp với đồng nghiệp, nhà trường.</li>
              <li><strong>Ứng dụng CNTT trong phát triển nghề nghiệp:</strong> Khai thác học liệu số, công cụ dạy học tương tác và chuyển đổi số giáo dục.</li>
            </ol>
          `,
          concepts: [
            { title: "Mẹo loại trừ", body: "Xem thời sự TV hay làm công ích không phải định hướng chuyên biệt phát triển nghề nghiệp bằng sinh hoạt tổ chuyên môn." },
            { title: "Từ khóa câu tình huống", body: "Nếu GV hay quát mắng/nóng nảy → cần rèn khả năng kiểm soát cảm xúc & tiếp thu trong giao tiếp ứng xử sư phạm." }
          ],
          workedExample: {
            title: "Tình huống cô A không muốn làm GVCN",
            problem: "Cô A thường bị học sinh góp ý vì hay nói lớn tiếng, ngữ điệu đe dọa do vốn không thích làm chủ nhiệm lớp 10A1. Cô A nên rèn luyện điều gì?",
            steps: [
              "Phân tích nguyên nhân: thái độ chưa tích cực và cách giao tiếp lớn tiếng, thiếu kiềm chế.",
              "Học sinh đã góp ý nhưng tình trạng vẫn lặp lại → cô cần lắng nghe, điều chỉnh phong thái giao tiếp.",
              "Chọn giải pháp trực tiếp gắn với giao tiếp sư phạm thay vì hoạch định chính sách."
            ],
            answer: "Rèn luyện khả năng tiếp thu và điều chỉnh trong giao tiếp ứng xử sư phạm."
          }
        }
      ],
      mindset: {
        approach: [
          "Tách bạch rõ 3 cặp dễ nhầm: Đối tượng (con người/người học) — Công cụ quan trọng nhất (nhân cách GV) — Sản phẩm (nhân cách toàn diện của người học).",
          "Với câu hỏi trích dẫn câu nói: ghi nhớ đúng 1 từ khóa vàng của mỗi tác giả (Cômenxki = sợi dây chuyền/ngọn đuốc; Đixtecvec = đi tìm; Phạm Văn Đồng = sáng tạo; Hồ Chí Minh = anh hùng vô danh; Tagore = xã hội).",
          "Câu hỏi có từ KHÔNG PHẢI về Luật GD 2019 / TT 32/2020: soi kỹ 1 từ bị thay thế (vd: 'xung kích' thay 'trách nhiệm', 'khá' thay 'tốt/đạt')."
        ],
        examTips: [
          "Hỏi 'Năng lực nghề nghiệp gồm...' → chú ý bẫy 'NCKH tự nhiên, xã hội' (SAI! Đúng là 'NCKH sư phạm ứng dụng').",
          "Hỏi 'Khả năng thực hiện' vs 'Khả năng hoàn thành' trong định nghĩa năng lực nghề nghiệp GV → ưu tiên từ khóa 'thực hiện' trong đề gốc HCMUE K49.",
          "Khi gặp tình huống GV 'tự học ngoại ngữ, tin học' → gắn ngay với năng lực 'Tự học, tự bồi dưỡng, phát triển bản thân'."
        ],
        commonTraps: [
          { trap: "Nhầm công cụ của HĐSP với giáo trình / cơ sở vật chất", fix: "Công cụ quan trọng nhất, chủ yếu nhất của hoạt động sư phạm luôn là NHÂN CÁCH CỦA NGƯỜI GIÁO VIÊN." },
          { trap: "Nhầm Năng lực NCKH sư phạm ứng dụng với NCKH cơ bản", fix: "GV phổ thông cần nhóm năng lực NCKH sư phạm ứng dụng, không phải nghiên cứu KHTN/KHXH hàn lâm." },
          { trap: "Bỏ quên tính 'phi vật chất' của lao động sư phạm", fix: "Lao động sư phạm là lao động sản xuất phi vật chất tạo ra giá trị tinh thần quý giá nhất." },
          { trap: "Nhầm Điều lệ 2020 với Luật GD 2019", fix: "Điều lệ trường THCS/THPT là Thông tư 32/2020/TT-BGDĐT; Chuẩn NNGV là TT 20/2018; Đánh giá HS là TT 27/2020 (TH) & TT 22/2021 (THCS/THPT)." }
        ]
      }
    },

    // =========================================================================
    // CHƯƠNG 2: NHỮNG VẤN ĐỀ CHUNG CỦA GIÁO DỤC HỌC
    // =========================================================================
    {
      id: 2,
      code: "Chương 2",
      shortTitle: "Những vấn đề chung",
      title: "Những vấn đề chung của Giáo dục học",
      subtitle: "Bản chất, 4 tính chất, 3 chức năng xã hội, mục đích – mục tiêu & 3 nguyên lí giáo dục",
      estimatedMinutes: 30,
      examWeight: "Rất cao (22–26% đề tổng ôn)",
      relatedVisualizer: "properties",
      overview: "Nắm chắc bản chất giáo dục là hiện tượng xã hội đặc biệt, phân biệt rạch ròi 4 tính chất & 3 chức năng xã hội, hiểu GDH là khoa học độc lập và thuộc lòng nguyên lí giáo dục VN.",
      sections: [
        {
          id: "2.1",
          title: "2.1. Bản chất & 4 tính chất của giáo dục",
          contentHtml: `
            <p><strong>Giáo dục là một hiện tượng xã hội đặc biệt</strong> vì chỉ có trong xã hội loài người nó mới nảy sinh, phát triển và tồn tại vĩnh hằng (xuất hiện từ thời <em>công xã nguyên thủy</em>, gắn với lao động, ngôn ngữ, tư duy, ý thức).</p>
            <p><strong>Bản chất của hiện tượng giáo dục:</strong> Là hoạt động <em>truyền thụ và lĩnh hội kinh nghiệm lịch sử – xã hội</em> từ thế hệ trước cho thế hệ sau nhằm chuẩn bị cho thế hệ sau tham gia lao động sản xuất và đời sống xã hội. Chức năng trọng yếu là <strong>hình thành và phát triển nhân cách con người</strong>.</p>
            <ul>
              <li><strong>Tính phổ biến và vĩnh hằng:</strong> Có con người là có giáo dục; tồn tại ở mọi thời đại, mọi chế độ xã hội.</li>
              <li><strong>Tính nhân văn:</strong> Hướng con người đến cái hay, cái đẹp, cái tốt; vì con người và cho con người.</li>
              <li><strong>Tính xã hội – lịch sử:</strong> Sinh ra trên cơ sở kinh tế – xã hội nhất định; <em>không nhất thành bất biến</em>, luôn cải cách theo từng giai đoạn (5 nền GD: Công xã nguyên thủy → Chiếm hữu nô lệ → Phong kiến → TBCN → XHCN).</li>
              <li><strong>Tính giai cấp:</strong> Phản ánh lợi ích của giai cấp cầm quyền (GD cho ai? Mục đích gì? Cái gì? Ở đâu?). Thể hiện tập trung nhất ở <strong>mục đích giáo dục</strong>. Ví dụ: Thực dân Pháp xóa bỏ Nho học, Bắc thuộc ép học chữ Hán, nhà trường XHCN là công cụ chuyên chính vô sản.</li>
            </ul>
          `,
          concepts: [
            { title: "Tính phổ biến – vĩnh hằng", body: "Thời nào, chế độ nào cũng dạy điều hay lẽ phải, duy trì xã hội." },
            { title: "Tính lịch sử", body: "Chịu quy định bởi KT-XH từng thời kỳ; cải cách GD là tất yếu khách quan." },
            { title: "Tính giai cấp", body: "Gắn với lợi ích chính trị / sự áp đặt / công cụ thống trị của một giai cấp." },
            { title: "Bản chất chung", body: "Quá trình xã hội hóa con người (truyền thụ & lĩnh hội kinh nghiệm lịch sử – XH)." }
          ],
          workedExample: {
            title: "Phân biệt nhanh Tính giai cấp vs Tính xã hội – lịch sử",
            problem: "Ví dụ: Thực dân Pháp hủy diệt nền Nho học, thay bằng chữ Pháp và hệ thống thi cử mới để phục vụ guồng máy cai trị. Đây là tính chất nào?",
            steps: [
              "Tìm từ khóa động cơ: 'phục vụ guồng máy cai trị', 'ép buộc', 'hủy diệt chữ Hán/Nôm'.",
              "Nếu nhấn mạnh sự biến đổi tự nhiên theo trình độ kinh tế – KH-KT qua các thời kỳ → Xã hội – lịch sử.",
              "Nếu nhấn mạnh lợi ích thống trị/cai trị của giai cấp hoặc thế lực cầm quyền → Tính giai cấp."
            ],
            answer: "Tính giai cấp."
          }
        },
        {
          id: "2.2",
          title: "2.2. Chức năng (Vai trò) của GD đối với xã hội & cá nhân",
          contentHtml: `
            <p><strong>Đối với xã hội — 3 chức năng lớn:</strong></p>
            <ul>
              <li><strong>Chức năng Kinh tế – sản xuất:</strong> Thể hiện tập trung nhất qua việc <em>đào tạo nhân lực</em>, tái sản xuất sức lao động mới có chất lượng cao hơn, làm tăng năng suất lao động. Giáo dục phải đi trước sự phát triển KT-XH; nguồn vốn nhân lực là quan trọng nhất vì giữ vai trò <em>chủ thể</em> đối với mọi nguồn vốn khác.</li>
              <li><strong>Chức năng Chính trị – tư tưởng:</strong> Tuyên truyền chủ trương, đường lối, hệ tư tưởng của giai cấp/chính đảng cầm quyền. Ví dụ: Điều 3 Luật GD 2019 (nền tảng Mác–Lênin, tư tưởng Hồ Chí Minh).</li>
              <li><strong>Chức năng Văn hóa – xã hội:</strong> Nâng cao dân trí, bảo tồn và phát triển văn hóa dân tộc/nhân loại (dạy học là con đường cơ bản nhất), xóa mù chữ (Bình dân học vụ 1945), tác động vào cấu trúc xã hội (làm xã hội thuần nhất hơn bằng cách xóa bỏ sự phân chia giai cấp). Đại hội VII (1991) xác định GD là <strong>“quốc sách hàng đầu”</strong>.</li>
            </ul>
            <p><strong>Đối với cá nhân:</strong> Giáo dục giữ vai trò <strong>chủ đạo</strong> — định hướng và tổ chức dẫn dắt, can thiệp điều chỉnh các yếu tố khác, <em>đi trước đón đầu</em> sự phát triển nhân cách, tạo tiền đề cho <em>tự giáo dục</em>.</p>
          `,
          concepts: [
            { title: "Kinh tế – sản xuất", body: "Từ khóa: nhân lực, năng suất, đào tạo lại, tái sản xuất sức lao động." },
            { title: "Chính trị – tư tưởng", body: "Từ khóa: Mác–Lênin, tư tưởng HCM, đường lối, chế độ chính trị." },
            { title: "Văn hóa – xã hội", body: "Từ khóa: dân trí, Bình dân học vụ, bánh chưng/múa dân gian, bảo tồn truyền thống." },
            { title: "Đối với cá nhân", body: "Chủ đạo (KHÔNG phải tiền đề = di truyền, KHÔNG phải điều kiện = môi trường)." }
          ],
          workedExample: {
            title: "Nhận diện 3 chức năng qua tình huống thực tế",
            problem: "(1) Công nhân xưởng may được đào tạo kỹ năng → sản lượng tăng. (2) Nha Bình dân học vụ 1945 xóa mù chữ cho 2,5 triệu người. (3) Lấy CN Mác–Lênin làm nền tảng.",
            steps: [
              "(1) Tăng năng suất lao động, chất lượng sản phẩm → Kinh tế – sản xuất.",
              "(2) Nâng cao trình độ dân trí chung toàn xã hội → Văn hóa – xã hội.",
              "(3) Định hướng hệ tư tưởng của chế độ chính trị → Chính trị – tư tưởng."
            ],
            answer: "(1) Kinh tế – sản xuất • (2) Văn hóa – xã hội • (3) Chính trị – tư tưởng."
          }
        },
        {
          id: "2.3",
          title: "2.3. Khái niệm cơ bản & GDH là một khoa học",
          contentHtml: `
            <ul>
              <li><strong>Hoạt động giáo dục tổng thể (nghĩa rộng):</strong> Quá trình hình thành toàn vẹn nhân cách có mục đích, có hệ thống thông qua <em>2 hoạt động: dạy học và giáo dục (nghĩa hẹp)</em>.</li>
              <li><strong>Giáo dục nghĩa hẹp:</strong> Hoạt động chuyên biệt nhằm hình thành phẩm chất, quan điểm, niềm tin, thái độ, thói quen đạo đức, thể chất, thẩm mỹ, lao động.</li>
              <li><strong>Dạy học:</strong> Hệ thống hành động tương tác giữa GV (chủ đạo) và HS (tự giác, tích cực) để lĩnh hội tri thức khoa học, kỹ năng, kỹ xảo và phát triển năng lực nhận thức.</li>
            </ul>
            <p><strong>Sự hình thành GDH:</strong> Tách khỏi Triết học vào <strong>đầu thế kỉ XVII</strong>, gắn với tên tuổi <strong>J.A. Cômenxki (Comenius)</strong> — “ông tổ” ngành Giáo dục học với tác phẩm <em>Lý luận dạy học vĩ đại</em>.</p>
            <p><strong>Cơ sở khoa học của GDH:</strong> Triết học Mác–Lênin là <em>cơ sở phương pháp luận</em>; Sinh lý học là <em>cơ sở tự nhiên</em>; Tâm lý học lứa tuổi &amp; sư phạm là cơ sở ứng dụng hợp lý nội dung/phương pháp.</p>
            <p><strong>Đối tượng nghiên cứu GDH:</strong> <em>Hoạt động giáo dục tổng thể</em> (hiện tượng giáo dục tổng thể) được tổ chức có mục đích, kế hoạch nhằm phát triển toàn diện nhân cách — gồm <strong>6 thành tố + môi trường</strong> (Chủ thể, Đối tượng, Mục đích, Nội dung, Hình thức–PP–PT, Kết quả + Môi trường trong/ngoài).</p>
          `,
          concepts: [
            { title: "Bẫy câu hỏi thành tố", body: "“Tiêu chí giáo dục” KHÔNG phải thành tố của hoạt động giáo dục!" },
            { title: "Cơ sở của GDH", body: "Triết học Mác–Lênin (phương pháp luận) • Sinh lý học (tự nhiên) • Tâm lý học (ứng dụng)." }
          ],
          workedExample: {
            title: "Phân biệt GD nghĩa rộng vs nghĩa hẹp",
            problem: "Cô giáo tổ chức buổi sinh hoạt chuyên đề về lòng trung thực và rèn thói quen đúng giờ cho lớp. Đây là hoạt động nào?",
            steps: [
              "Xét mục tiêu chính: hình thành phẩm chất, thái độ, thói quen hành vi đạo đức.",
              "Không phải chuyên biệt truyền thụ hệ thống tri thức khoa học môn học (Dạy học).",
              "Do đó thuộc Giáo dục nghĩa hẹp (một bộ phận của GD tổng thể / nghĩa rộng)."
            ],
            answer: "Giáo dục theo nghĩa hẹp."
          }
        },
        {
          id: "2.4",
          title: "2.4. Mục đích, mục tiêu & 3 nguyên lí giáo dục",
          contentHtml: `
            <p><strong>Mục đích giáo dục</strong> là <em>mô hình nhân cách</em> của cá nhân người được giáo dục đáp ứng yêu cầu xã hội trong một giai đoạn lịch sử cụ thể (cấp độ vĩ mô). <strong>Mục tiêu giáo dục</strong> là cụ thể hóa mục đích ở từng cấp học, bậc học, ngành học, tiết dạy (cấp độ vi mô). <strong>Quan hệ:</strong> Mục đích <em>bao hàm</em> mục tiêu.</p>
            <p><strong>Mục đích GD Việt Nam (bình diện xã hội — “3 nâng–đào–bồi”):</strong></p>
            <ol>
              <li><strong>Nâng cao dân trí</strong> (xét theo chiều rộng — trình độ hiểu biết, văn hóa chung của người dân trong từng thời kỳ lịch sử nhất định).</li>
              <li><strong>Đào tạo nhân lực</strong> (gắn trực tiếp nhất với chức năng kinh tế – sản xuất).</li>
              <li><strong>Bồi dưỡng nhân tài</strong> (xét theo chiều sâu — đỉnh cao trí tuệ, sáng tạo).</li>
            </ol>
            <p><strong>3 thành tố Nguyên lí giáo dục Việt Nam (Điều 3 Luật GD 2019):</strong></p>
            <ol>
              <li><strong>Học đi đôi với hành</strong> (thực hành, vận dụng kiến thức đã học).</li>
              <li><strong>Lí luận gắn liền với thực tiễn</strong> (dùng tri thức khoa học giải thích hiện tượng đời sống thực tiễn).</li>
              <li><strong>Giáo dục nhà trường kết hợp với giáo dục gia đình và giáo dục xã hội.</strong></li>
            </ol>
          `,
          concepts: [
            { title: "Chiều rộng vs Chiều sâu", body: "Chiều rộng = Nâng cao dân trí • Chiều sâu = Bồi dưỡng nhân tài." },
            { title: "Dân trí là gì?", body: "Trình độ hiểu biết, trình độ văn hóa của người dân trong TỪNG thời kỳ lịch sử nhất định." },
            { title: "Mẹo NQ 29 &amp; NQ 88", body: "NQ 29-NQ/TW (04/11/2013) đổi mới căn bản toàn diện • NQ 88/2014/QH13 chuyển từ nặng truyền thụ kiến thức → phát triển toàn diện phẩm chất, năng lực." }
          ],
          workedExample: {
            title: "Phân biệt Học đi đôi với hành vs Lí luận gắn thực tiễn",
            problem: "Trong giờ Vật lí, cô A thường xuyên dùng tri thức khoa học để lí giải các hiện tượng tự nhiên, xã hội xung quanh trường học cho học sinh hiểu rõ. Đây là nguyên lí nào?",
            steps: [
              "Tìm động tác sư phạm: GV dùng lý thuyết khoa học ('tri thức khoa học') để 'lí giải hiện tượng tự nhiên, xã hội'.",
              "Nếu học sinh trực tiếp thao tác/làm sản phẩm/rèn kỹ năng → Học đi đôi với hành.",
              "Nếu kết nối tri thức sách vở để giải thích hiện tượng thực tế → Lí luận gắn liền với thực tiễn."
            ],
            answer: "Lí luận gắn liền với thực tiễn."
          }
        }
      ],
      mindset: {
        approach: [
          "Đọc kỹ VÍ DỤ trong đề rồi bắt từ khóa: 'cai trị/áp đặt/giai cấp' → Tính giai cấp; 'mọi thời đại/mọi chế độ' → Phổ biến & vĩnh hằng; 'từng thời kỳ/thay đổi/cải cách' → Xã hội – lịch sử.",
          "Với 3 chức năng: tiền bạc/năng suất/xưởng may → KT-SX; đường lối/Mác-Lênin → CT-TT; dân trí/văn hóa/bánh chưng/xóa mù chữ → VH-XH.",
          "Gặp câu 'Mục đích GD xét theo chiều rộng/sâu': nhớ công thức Dân trí (rộng) → Nhân lực (kinh tế) → Nhân tài (sâu)."
        ],
        examTips: [
          "Đề hỏi 'Đâu KHÔNG PHẢI mục đích giáo dục trên bình diện xã hội?' → chọn ngay 'Giáo dục phẩm chất' (vì đó là bình diện cá nhân!).",
          "Đề hỏi 'Cấp độ vi mô' → chọn mục tiêu một cấp học cụ thể (vd: Mục tiêu GD mầm non).",
          "Nhớ đúng số văn bản: Điều 3 (Nguyên lí), Điều 4 (Chính quy & Thường xuyên), NQ 29 ngày 04/11/2013."
        ],
        commonTraps: [
          { trap: "Nhầm Tính giai cấp với Tính xã hội – lịch sử", fix: "Cứ có 'chính quyền/cai trị/áp bức/ép học chữ Hán/chữ Pháp/công cụ chuyên chính' → CHẮC CHẮN là Tính giai cấp!" },
          { trap: "Nhầm Giáo dục là 'quyết định' phát triển nhân cách", fix: "Theo duy vật biện chứng: Di truyền = Tiền đề; Môi trường = Điều kiện; Hoạt động cá nhân = Quyết định trực tiếp; Giáo dục = CHỦ ĐẠO." },
          { trap: "Nhầm 'dân trí' thiếu cụm 'từng thời kỳ lịch sử nhất định'", fix: "Định nghĩa chuẩn luôn có cụm 'trong từng thời kỳ lịch sử nhất định', không phải 'các thời kỳ' chung chung." }
        ]
      }
    },

    // =========================================================================
    // CHƯƠNG 3: HOẠT ĐỘNG GIÁO DỤC Ở NHÀ TRƯỜNG PHỔ THÔNG
    // =========================================================================
    {
      id: 3,
      code: "Chương 3",
      shortTitle: "HĐGD ở trường phổ thông",
      title: "Hoạt động giáo dục ở nhà trường phổ thông",
      subtitle: "Hệ thống GD quốc dân, CT GDPT 2018, 6 nguyên tắc, PP giáo dục & xử lí tình huống 5 bước",
      estimatedMinutes: 35,
      examWeight: "Rất cao (20–24% đề tổng ôn)",
      relatedVisualizer: "school",
      overview: "Toàn cảnh hệ thống GD quốc dân & cơ cấu nhà trường (Hội đồng trường, Hiệu trưởng, Tổ CM), bản chất & 6 nguyên tắc HĐGD, 5 phẩm chất – 10 năng lực CT 2018, nhóm phương pháp và quy trình 5 bước xử lí tình huống.",
      sections: [
        {
          id: "3.1",
          title: "3.1. Hệ thống GD quốc dân & Mục tiêu GDPT",
          contentHtml: `
            <p>Theo <strong>Điều 4 Luật Giáo dục 2019</strong>, hệ thống GD quốc dân gồm 2 loại hình: <strong>Giáo dục chính quy</strong> và <strong>Giáo dục thường xuyên</strong>.</p>
            <ul>
              <li><strong>Các cấp học (Luật GD 2019):</strong> GD mầm non (nhà trẻ, mẫu giáo) → GD phổ thông (Tiểu học, THCS, THPT) → GD nghề nghiệp (sơ cấp, trung cấp, cao đẳng) → GD đại học (đại học, thạc sĩ <em>1–2 năm</em>, tiến sĩ).</li>
              <li><strong>Cập nhật Luật sửa đổi 2025 (123/2025/QH15):</strong> Bổ sung cấp <em>trung học nghề</em> trong GDNN; học hết THCS được hiệu trưởng <em>xác nhận học bạ</em> hoàn thành chương trình (thay cho bằng tốt nghiệp THCS trước đây); công nhận văn bằng/chứng chỉ số.</li>
              <li><strong>Mục tiêu GDPT từng cấp (Điều 27–28 Luật GD 2019):</strong>
                <ul>
                  <li><em>Tiểu học (5 năm, vào lớp 1: 6 tuổi):</em> Cấp học đầu tiên, nền móng; hình thành <strong>cơ sở ban đầu</strong> cho sự phát triển đúng đắn, lâu dài.</li>
                  <li><em>THCS (4 năm, vào lớp 6: 11 tuổi):</em> Học vấn cơ sở + <strong>hiểu biết ban đầu về kĩ thuật và hướng nghiệp</strong>.</li>
                  <li><em>THPT (3 năm, vào lớp 10: 15 tuổi):</em> Cấp học <strong>bản lề</strong>; phát triển năng lực <strong>lựa chọn nghề nghiệp</strong> &amp; <strong>ý thức học tập suốt đời</strong>.</li>
                </ul>
              </li>
            </ul>
          `,
          concepts: [
            { title: "2 giai đoạn CT GDPT 2018", body: "GD cơ bản (Lớp 1–9) & GD định hướng nghề nghiệp (Lớp 10–12). Thực học: 35 tuần/năm." },
            { title: "Đào tạo Thạc sĩ", body: "Thời gian đào tạo thạc sĩ theo định hướng nghiên cứu chuẩn: 1–2 năm." },
            { title: "Văn bản quy định môn bắt buộc", body: "Kế hoạch giáo dục phổ thông (quy định môn bắt buộc, lựa chọn định hướng nghề nghiệp, thời lượng)." }
          ],
          workedExample: {
            title: "Phân biệt từ khóa mục tiêu 3 cấp phổ thông",
            problem: "Đề trích: “có những hiểu biết ban đầu về kĩ thuật và hướng nghiệp” — đây là cấp học nào?",
            steps: [
              "Tìm từ khóa đặc trưng: 'cơ sở ban đầu' = Tiểu học; 'hiểu biết ban đầu về kĩ thuật và hướng nghiệp' = THCS; 'lựa chọn nghề nghiệp/định hướng nghề nghiệp' = THPT.",
              "Khớp ngay với câu trích dẫn trong Điều 29 Luật GD 2019."
            ],
            answer: "Trung học cơ sở (THCS)."
          }
        },
        {
          id: "3.2",
          title: "3.2. Chương trình, Kế hoạch GDPT & Cơ cấu nhà trường",
          contentHtml: `
            <p><strong>Chương trình GDPT</strong> là văn bản quy phạm pháp luật do Bộ trưởng Bộ GD&amp;ĐT ban hành, gồm: (1) <em>Chương trình tổng thể</em> (mục tiêu, phẩm chất, năng lực cốt lõi, định hướng chung); (2) <em>Chương trình môn học / HĐGD</em> (yêu cầu cần đạt từng lớp/cấp); (3) <em>Kế hoạch giáo dục phổ thông</em> (môn bắt buộc, môn lựa chọn, thời lượng, <strong>35 tuần thực học</strong>).</p>
            <p><strong>Cơ cấu tổ chức nhà trường phổ thông (Thông tư 32/2020/TT-BGDĐT):</strong></p>
            <ul>
              <li><strong>Hội đồng trường (Điều 10):</strong> Số lẻ từ <strong>7–15 người</strong> (nhiệm kỳ 5 năm). <em>Thành phần:</em> Bí thư cấp ủy, Hiệu trưởng, Chủ tịch Công đoàn, Bí thư Đoàn TN, đại diện Tổ chuyên môn, đại diện Tổ văn phòng, đại diện chính quyền địa phương, đại diện cha mẹ HS, đại diện HS.</li>
              <li><strong>Hiệu trưởng:</strong> Người chịu trách nhiệm <em>cao nhất</em> về tổ chức, quản lí các hoạt động và chất lượng giáo dục nhà trường.</li>
              <li><strong>Phó Hiệu trưởng:</strong> Thực hiện và chịu trách nhiệm trước Hiệu trưởng về nhiệm vụ được phân công, cùng Hiệu trưởng chịu trách nhiệm trước cấp trên.</li>
              <li><strong>Tổ chuyên môn:</strong> Tập hợp GV cùng môn/liên môn (VD: Ngữ văn &amp; Tiếng Anh), phụ trách giảng dạy &amp; ngoại khóa môn học.</li>
              <li><strong>Tổ chức đoàn thể gắn với GV:</strong> <strong>Công đoàn</strong> (đoàn thể gắn với HS: Đoàn TNCS HCM, Đội TNTP HCM).</li>
              <li><strong>Hội đồng thi đua khen thưởng:</strong> Thành lập vào <strong>đầu năm học</strong>.</li>
            </ul>
          `,
          concepts: [
            { title: "Môn KHÔNG có ở Tiểu học", body: "Hoạt động trải nghiệm VÀ HƯỚNG NGHIỆP (ở Tiểu học chỉ gọi là 'Hoạt động trải nghiệm', không có 'và hướng nghiệp'!)." },
            { title: "Số thành viên HĐ trường", body: "TT 32/2020 (hiện hành): số lẻ 7–15 người. Tài liệu cũ K49 ghi khoảng 9–13 người." }
          ],
          workedExample: {
            title: "Nhận diện tổ chức trong trường THPT",
            problem: "Các thầy cô dạy Ngữ Văn và Tiếng Anh được bố trí sinh hoạt chung, tổ chức ngoại khóa môn học. Đây là thành phần nào?",
            steps: [
              "Đặc điểm: gồm giáo viên các môn học liên quan chịu trách nhiệm giảng dạy và ngoại khóa bộ môn.",
              "Tổ văn phòng phụ trách hành chính, thiết bị, kế toán, y tế.",
              "Vậy đây chính là Tổ chuyên môn."
            ],
            answer: "Tổ chuyên môn."
          }
        },
        {
          id: "3.3",
          title: "3.3. Bản chất, Đặc điểm & 6 Nguyên tắc HĐGD",
          contentHtml: `
            <p><strong>Hoạt động giáo dục</strong> là hoạt động tương tác, biện chứng, thống nhất giữa vai trò <em>chủ đạo</em> của nhà giáo dục và hoạt động <em>tự giác, tích cực, chủ động</em> của học sinh. <strong>Học sinh vừa là đối tượng, vừa là chủ thể</strong> của hoạt động giáo dục.</p>
            <p><strong>4 đặc điểm của HĐGD:</strong> (1) <em>Tính mục đích</em> (luôn định rõ phẩm chất/năng lực cần đạt); (2) <em>Tính phức hợp, lâu dài, liên tục</em> (chịu tác động nhiều nguồn như gia đình, MXH, Internet 4.0, không thể nóng vội ngày một ngày hai); (3) <em>Tính cá biệt</em> (mỗi HS phản ứng rất riêng); (4) <em>Tính thống nhất biện chứng</em> giữa dạy học, giáo dục, trải nghiệm và tự giáo dục.</p>
            <p><strong>6 Nguyên tắc của hoạt động giáo dục:</strong></p>
            <ol>
              <li>Đảm bảo tính <strong>mục đích</strong> của hoạt động giáo dục.</li>
              <li>Đảm bảo HĐGD gắn với <strong>thực tiễn đời sống</strong>, phối hợp nhà trường (chủ đạo) – gia đình &amp; xã hội (chủ động phối hợp).</li>
              <li>Đảm bảo giáo dục <strong>trong tập thể và bằng tập thể</strong> (Macarencô; tránh cực đoan hóa cá nhân hoặc tập thể).</li>
              <li>Đảm bảo <strong>tôn trọng nhân cách kết hợp yêu cầu hợp lí</strong> (vừa sức, khả thi, khích lệ).</li>
              <li>Đảm bảo phù hợp <strong>đặc điểm lứa tuổi và đặc điểm cá nhân</strong> HS.</li>
              <li>Đảm bảo tính <strong>hệ thống, tính liên tục</strong> (theo vòng xoáy ốc – đồng tâm; thường xuyên ôn củng cố nối tiếp).</li>
            </ol>
          `,
          concepts: [
            { title: "Con số vàng", body: "6 nguyên tắc giáo dục trong hoạt động giáo dục ở trường phổ thông." },
            { title: "Dạy học vs HĐTN", body: "Dạy học trội về tri thức KH, KN, KX • HĐTN trội về giá trị chuẩn mực XH, kỹ năng sống." },
            { title: "Cực đoan hóa (bẫy)", body: "Giáo dục trong tập thể KHÔNG được chèn ép nguyện vọng chính đáng của cá nhân." }
          ],
          workedExample: {
            title: "Phân biệt 4 đặc điểm qua tình huống thực tế",
            problem: "Học sinh thời 4.0 vừa nghe cha mẹ, thầy cô vừa tiếp xúc quan điểm trái chiều trên mạng xã hội → Đây là đặc điểm nào?",
            steps: [
              "Xác định yếu tố nổi bật: nhiều nguồn tác động đan xen, tích cực lẫn tiêu cực.",
              "Điều này khiến HĐGD chịu chi phối đa chiều, khó khăn, kéo dài.",
              "Khớp chính xác với Tính phức hợp (lâu dài, liên tục)."
            ],
            answer: "Tính phức hợp (trong nhóm phức hợp, lâu dài, liên tục)."
          }
        },
        {
          id: "3.4",
          title: "3.4. Mục tiêu CT 2018, Phương pháp & Đánh giá",
          contentHtml: `
            <p><strong>Mục tiêu CT GDPT 2018 (5–3–7):</strong></p>
            <ul>
              <li><strong>5 Phẩm chất chủ yếu:</strong> Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm.</li>
              <li><strong>3 Năng lực chung:</strong> Tự chủ và tự học • Giao tiếp và hợp tác • Giải quyết vấn đề và sáng tạo.</li>
              <li><strong>7 Năng lực đặc thù:</strong> Ngôn ngữ, Tính toán, Khoa học, Công nghệ, Tin học, Thẩm mĩ, Thể chất.</li>
            </ul>
            <p><strong>3 nhóm phương pháp giáo dục phổ biến:</strong></p>
            <ul>
              <li><strong>Sử dụng ngôn ngữ:</strong> Thuyết trình – giảng giải, Đàm thoại.</li>
              <li><strong>Khám phá, thực hành, trải nghiệm:</strong> Giải quyết vấn đề (4 bước: Nhận biết vấn đề → Lập kế hoạch → Tổ chức giải quyết → Kiểm tra, đánh giá &amp; kết luận), Thực hành, Hợp tác trong nhóm, Tổ chức dự án (sản phẩm tuyên truyền/áp dụng thực tiễn).</li>
              <li><strong>Kích thích &amp; điều chỉnh hoạt động:</strong> Thi đua, Khen thưởng, Trách phạt (lưu ý Macarencô: <em>không bao giờ trách phạt tập thể HS!</em>).</li>
            </ul>
            <p><strong>Văn bản đánh giá HS:</strong> Tiểu học = <strong>Thông tư 27/2020/TT-BGDĐT</strong> • THCS &amp; THPT = <strong>Thông tư 22/2021/TT-BGDĐT</strong>.</p>
          `,
          concepts: [
            { title: "Nhớ nhanh 5 Phẩm chất", body: "Y – N – C – T – T: Yêu nước, Nhân ái, Chăm chỉ, Trung thực, Trách nhiệm." },
            { title: "4 bước PP giải quyết vấn đề", body: "Nhận biết → Lập kế hoạch → Tổ chức thực hiện → Kiểm tra, đánh giá & kết luận." },
            { title: "Bẫy TT 27/2020 vs TT 22/2021", body: "Tóm tắt cũ C1–C4 trang 14 ghi nhầm 27/2021 & 22/2022; số đúng là 27/2020 (TH) & 22/2021 (THCS/THPT)." }
          ],
          workedExample: {
            title: "Chọn phương pháp tối ưu",
            problem: "Sau bài học về tiết kiệm chi tiêu, muốn HS kết hợp lý thuyết và thực hành tạo sản phẩm áp dụng thực tế, GV nên dùng PP nào?",
            steps: [
              "Đọc mục tiêu: kết hợp lý thuyết + thực hành + có sản phẩm thực tế (quỹ tiết kiệm, kế hoạch chi tiêu).",
              "Thuyết trình chỉ truyền đạt lý thuyết; thực hành đơn lẻ thiếu tính dự án phức hợp.",
              "Tổ chức dự án (Project) là tối ưu nhất."
            ],
            answer: "Phương pháp tổ chức dự án."
          }
        },
        {
          id: "3.5",
          title: "3.5. Quy trình 5 bước xử lí tình huống giáo dục",
          contentHtml: `
            <p>Trong mọi bài tập tình huống và đề thi tự luận/trắc nghiệm sư phạm, giáo viên giải quyết theo đúng <strong>5 bước chuẩn</strong>:</p>
            <ol>
              <li><strong>Phân tích dữ kiện đã cho</strong> và xác định các dữ kiện quan trọng, chủ yếu (tránh bỏ sót ngữ cảnh, tâm lý HS).</li>
              <li><strong>Biểu đạt vấn đề cần giải quyết:</strong> Nêu rõ nhiệm vụ cốt lõi, cái gì đã xong và cái gì cần xử lý thỏa đáng.</li>
              <li><strong>Nêu giả thuyết các phương án giải quyết &amp; chọn phương án tối ưu:</strong> Liệt kê nhiều cách khả thi, phân tích ưu–nhược và chọn phương án phù hợp nhất.</li>
              <li><strong>Chứng minh giả thuyết:</strong> Dùng lí luận sư phạm, tâm lý học và quy định pháp lý để giải thích vì sao chọn phương án đó.</li>
              <li><strong>Rút ra kết luận sư phạm:</strong> Bài học kinh nghiệm cho bản thân GV và biện pháp giáo dục lâu dài, phòng ngừa.</li>
            </ol>
          `,
          concepts: [
            { title: "Nguyên tắc vàng xử lí tình huống", body: "Bình tĩnh → Tìm nguyên nhân trước → Không làm mất mặt HS trước tập thể → Kết hợp tôn trọng & yêu cầu hợp lí." }
          ],
          workedExample: {
            title: "Vận dụng 5 bước với HS vò nát bài kiểm tra",
            problem: "Khi trả bài kiểm tra, một học sinh vò nát bài ném ngay xuống sàn lớp. GV xử lí thế nào?",
            steps: [
              "Bước 1 (Dữ kiện): HS vừa nhận bài → có phản ứng cảm xúc mạnh tức thời (bực bội, thất vọng, bất ngờ...).",
              "Bước 2 (Vấn đề): Vừa giữ kỷ luật lớp vừa giúp HS ổn định tâm lý và hiểu nguyên nhân.",
              "Bước 3 (Chọn phương án tối ưu): Không mắng/phạt/viết kiểm điểm ngay trước lớp; bình tĩnh tiếp tục tiết học và gặp riêng HS để tìm hiểu lý do.",
              "Bước 4 (Chứng minh): Tôn trọng nhân cách kết hợp yêu cầu hợp lí, tránh kích động phản kháng tâm lý tuổi dậy thì.",
              "Bước 5 (Kết luận): Rút bài học về cách trả bài, hỗ trợ HS điều chỉnh cảm xúc và học tập."
            ],
            answer: "Tìm hiểu nguyên nhân phía sau hành vi để có biện pháp giáo dục thích hợp."
          }
        }
      ],
      mindset: {
        approach: [
          "Nhớ 2 nhóm số liệu cốt lõi: 6 nguyên tắc HĐGD • 5 bước xử lí tình huống • 5 phẩm chất – 3 NL chung – 7 NL đặc thù • 35 tuần thực học.",
          "Với câu hỏi tình huống chọn nguyên tắc: gắn từ khóa (ôn lặp lại sau mỗi phần → Tính hệ thống, liên tục; nhắc hành vi sai có mục tiêu rõ → Tính mục đích; ảnh hưởng từ MXH → Tính phức hợp; mỗi HS mỗi khác → Tính cá biệt).",
          "Đọc kỹ số Thông tư — đề K49 rất hay tráo TT 27/2020 (Tiểu học) và TT 22/2021 (THCS/THPT)."
        ],
        examTips: [
          "Ở câu 'Xác định công việc đầu tiên/PP tối ưu', ưu tiên phương án có từ 'dân chủ', 'tìm hiểu nguyên nhân', 'tạo sản phẩm thực tiễn'.",
          "Trong câu PP đàm thoại vs thuyết trình: yêu cầu 'tư duy phản biện' → chọn Đàm thoại (tương tác, gợi mở, tranh luận)."
        ],
        commonTraps: [
          { trap: "Nhầm 5 phẩm chất dùng từ đồng nghĩa ('Yêu Tổ quốc', 'Thương người', 'Cần cù')", fix: "Thuộc chính xác nguyên văn TT 32/2018: Yêu nước – Nhân ái – Chăm chỉ – Trung thực – Trách nhiệm." },
          { trap: "Nhầm 'Năng lực làm việc nhóm' là năng lực chung CT 2018", fix: "Nguyên văn là 'Giao tiếp và hợp tác' (không phải 'Làm việc nhóm')." },
          { trap: "Nhầm môn 'HĐTN và hướng nghiệp' có ở Tiểu học", fix: "Tiểu học chỉ có 'Hoạt động trải nghiệm' (chưa có phần 'và hướng nghiệp')." },
          { trap: "Nhầm 'tình huống bất ngờ trên lớp → phê bình ngay trước lớp'", fix: "Luôn ưu tiên giải pháp tôn trọng HS, xử lý nhẹ nhàng khéo léo và tìm hiểu nguyên nhân riêng." }
        ]
      }
    },

    // =========================================================================
    // CHƯƠNG 4: CÔNG TÁC CHỦ NHIỆM LỚP
    // =========================================================================
    {
      id: 4,
      code: "Chương 4",
      shortTitle: "Công tác chủ nhiệm lớp",
      title: "Công tác chủ nhiệm lớp ở trường phổ thông",
      subtitle: "4 chức năng GVCN, kế hoạch chủ nhiệm 6 bước, 3 giai đoạn tập thể HS & đánh giá rèn luyện",
      estimatedMinutes: 28,
      examWeight: "Rất cao (22–26% đề tổng ôn)",
      relatedVisualizer: "collective",
      overview: "Nắm trọn vai trò đặc trưng 'người cố vấn' của GVCN, quy trình 6 bước lập kế hoạch, 3 giai đoạn phát triển tập thể HS, 4 biện pháp xây dựng tập thể và trách nhiệm đánh giá theo Điều 16 TT 27/2020 & Điều 20 TT 22/2021.",
      sections: [
        {
          id: "4.1",
          title: "4.1. Vị trí, 4 chức năng & nhiệm vụ GVCN",
          contentHtml: `
            <p>Theo Điều lệ trường phổ thông 2020, mỗi lớp học do <strong>một giáo viên chủ nhiệm</strong> phụ trách. Giáo viên chủ nhiệm có <strong>4 chức năng cơ bản</strong>:</p>
            <ol>
              <li><strong>Quản lí – giáo dục toàn diện</strong> HS một lớp (thay mặt Hiệu trưởng; chức năng đầu tiên, quản lí và giáo dục thống nhất biện chứng).</li>
              <li><strong>Cố vấn cho hoạt động tự quản</strong> của tập thể HS — <em>đây là chức năng ĐẶC TRƯNG của GVCN!</em> GVCN không làm thay, cũng không “khoán trắng” thả lỏng.</li>
              <li><strong>Cầu nối</strong> giữa tập thể HS với Ban giám hiệu và các lực lượng giáo dục <em>trong</em> nhà trường (vừa đại diện nhà trường truyền đạt chủ trương, vừa đại diện HS bảo vệ quyền lợi chính đáng).</li>
              <li><strong>Tổ chức phối hợp các lực lượng giáo dục ngoài nhà trường</strong> (gia đình, ban đại diện CMHS, cộng đồng xã hội).</li>
            </ol>
            <p><strong>Nhiệm vụ theo Điều lệ:</strong> Tiểu học = 4 nhiệm vụ; Trung học = 4 nhiệm vụ (lưu ý: <em>chịu trách nhiệm về chất lượng, hiệu quả giáo dục và đào tạo</em>, KHÔNG tự ý quản lý tài chính lớp).</p>
          `,
          concepts: [
            { title: "Chức năng ĐẶC TRƯNG", body: "Cố vấn cho hoạt động tự quản của tập thể học sinh." },
            { title: "Chức năng ĐẦU TIÊN", body: "Thay mặt Hiệu trưởng quản lí – giáo dục toàn diện học sinh một lớp." },
            { title: "Cầu nối chủ yếu", body: "Giữa Tập thể học sinh ↔ Ban giám hiệu nhà trường." }
          ],
          workedExample: {
            title: "Phân tích tình huống thầy D liên hệ phụ huynh em H",
            problem: "Em H lớp 10/5 hay ra quán net trước cổng trường. Thầy D chủ nhiệm đã liên hệ phụ huynh em H để cùng hỗ trợ em học tập. Đây là vai trò nào?",
            steps: [
              "Xác định đối tượng phối hợp: phụ huynh học sinh (lực lượng giáo dục NGOÀI nhà trường).",
              "Đối chiếu 4 chức năng GVCN: (1) Quản lí-GD; (2) Cố vấn tự quản; (3) Cầu nối trong trường; (4) Phối hợp lực lượng ngoài nhà trường."
            ],
            answer: "Phối hợp với các lực lượng giáo dục ngoài nhà trường."
          }
        },
        {
          id: "4.2",
          title: "4.2. Tìm hiểu HS & Xây dựng kế hoạch chủ nhiệm 6 bước",
          contentHtml: `
            <p>Khi nhận lớp mới, công việc <strong>đầu tiên</strong> và phải làm <strong>thường xuyên, liên tục suốt năm học</strong> là <strong>tìm hiểu học sinh</strong> (cả tập thể lẫn cá nhân).</p>
            <ul>
              <li><strong>5 cách thức tìm hiểu HS:</strong> (1) Nghiên cứu hồ sơ (<em>lí lịch, học bạ, sổ liên lạc</em> — bẫy: KHÔNG phải đơn xin chuyển lớp hay bài kiểm tra lấy điểm quá trình!); (2) Trao đổi, trò chuyện tâm tình; (3) Quan sát có chủ định hoặc ngẫu nhiên; (4) Nghiên cứu sản phẩm hoạt động (bài làm, báo tường, nhật kí); (5) Phiếu hỏi, phiếu khảo sát.</li>
              <li><strong>3 tính chất kế hoạch chủ nhiệm:</strong> Tính toàn diện (mọi mặt GD), Tính cụ thể (ai làm, khi nào, nội dung gì), Tính trọng tâm (nhấn mạnh ưu tiên từng giai đoạn).</li>
              <li><strong>6 bước xây dựng kế hoạch chủ nhiệm (theo thứ tự!):</strong>
                <ol>
                  <li>Phân tích, đánh giá tình hình, đặc điểm lớp học.</li>
                  <li>Xác định mục tiêu, chỉ tiêu cần đạt.</li>
                  <li>Xây dựng nội dung hoạt động giáo dục cụ thể.</li>
                  <li>Xây dựng các biện pháp, điều kiện thực hiện phù hợp.</li>
                  <li>Phân công lực lượng tham gia, thể hiện tiến độ thực hiện.</li>
                  <li>Định hướng kiểm tra, đánh giá và điều chỉnh kế hoạch.</li>
                </ol>
              </li>
            </ul>
          `,
          concepts: [
            { title: "Bẫy câu hỏi thứ tự 6 bước", body: "Phân tích tình hình → Mục tiêu → Nội dung → Biện pháp/điều kiện → Phân công/tiến độ → Kiểm tra/điều chỉnh. (Đề hay đảo Nội dung trước Mục tiêu hoặc Biện pháp trước Nội dung!)" },
            { title: "Mẹo tìm hiểu tập thể", body: "Ưu tiên 'Trao đổi, trò chuyện tâm tình với HS'; tránh 'hỏi sâu quá mức thông tin cá nhân'." }
          ],
          workedExample: {
            title: "Mới nhận lớp chủ nhiệm làm gì đầu tiên?",
            problem: "Bạn được phân công chủ nhiệm lớp 10 mới. Công việc đầu tiên phải làm trong 4 việc: lập kế hoạch, bầu cán bộ lớp, tìm hiểu tình hình HS, họp phụ huynh?",
            steps: [
              "Muốn lập kế hoạch khả thi hay chọn cán bộ lớp phù hợp đều phải dựa vào hiểu biết thực tế về đối tượng.",
              "Theo bước 1 của kế hoạch 6 bước: phân tích đặc điểm, tình hình lớp học."
            ],
            answer: "Tìm hiểu tình hình học sinh một cách toàn diện."
          }
        },
        {
          id: "4.3",
          title: "4.3. Xây dựng & giáo dục tập thể học sinh",
          contentHtml: `
            <p><strong>Tập thể học sinh</strong> là <em>một cộng đồng xã hội đặc biệt</em>, có kỷ luật chặt chẽ, nguyên tắc hoạt động nhất định. <strong>4 đặc trưng chủ yếu:</strong> (1) Có mục đích chung; (2) Có hoạt động chung; (3) Có hệ thống các quan hệ phức hợp; (4) Có đội ngũ cán bộ tự quản do tập thể bầu chọn. (<em>Bẫy: 'Có tiêu chí chung' KHÔNG phải đặc trưng!</em>).</p>
            <p><strong>3 giai đoạn phát triển tập thể HS:</strong></p>
            <ul>
              <li><strong>Giai đoạn 1 (Hình thành):</strong> Tính tổ chức, kỷ luật còn rời rạc. GVCN trực tiếp tổ chức, đưa yêu cầu rõ ràng.</li>
              <li><strong>Giai đoạn 2 (Phát triển):</strong> Phân hóa thành <strong>3 nhóm</strong>: nhóm tích cực (hạt nhân nòng cốt) • nhóm chậm tiến • nhóm cá biệt (không tuân kỷ luật). GVCN cần dựa vào nhóm tích cực.</li>
              <li><strong>Giai đoạn 3 (Phát triển vững mạnh):</strong> Đặc trưng cơ bản là <strong>dư luận tập thể lành mạnh</strong> được hình thành vững chắc; kỷ luật tự giác. GVCN <em>chỉ đóng vai trò chỉ đạo, định hướng</em>.</li>
            </ul>
            <p><strong>4 biện pháp xây dựng tập thể:</strong> (1) Tổ chức mạng lưới tự quản vững mạnh (Ban cán sự lớp — lực lượng hỗ trợ đắc lực nhất, bầu chọn dân chủ bởi toàn thể HS); (2) Đề ra mục tiêu ngắn hạn &amp; dài hạn; (3) Giáo dục kỷ luật tích cực (tự giác, không cưỡng bức); (4) Giáo dục truyền thống &amp; dư luận tập thể lành mạnh.</p>
          `,
          concepts: [
            { title: "Yếu tố điều chỉnh hành vi mạnh nhất", body: "DƯ LUẬN CỦA TẬP THỂ (ủy quyền phán xét tích cực của đa số thành viên)." },
            { title: "Chức năng quan trọng nhất", body: "Chức năng giáo dục (của tập thể học sinh)." },
            { title: "Lực lượng hỗ trợ GVCN đắc lực nhất", body: "Ban cán sự lớp (tổ chức tự quản)." }
          ],
          workedExample: {
            title: "Phân biệt mục tiêu ngắn hạn vs dài hạn",
            problem: "Trong các mục tiêu: (A) Tổ chức thực địa môn học; (B) Cắm trại cuối năm; (C) Hoàn thành bài tập về nhà môn Vật Lý; (D) Thi tốt nghiệp THPT.",
            steps: [
              "Xét khung thời gian thực hiện của từng mục tiêu đối với tập thể lớp.",
              "Thi tốt nghiệp / Cắm trại cuối năm mang tính trung/dài hạn.",
              "Hoàn thành bài tập về nhà diễn ra trong ngày/tuần — ngắn hạn nhất (lưu ý: trong đề K49 có tranh cãi câu này giữa A và C — xem ghi chú chi tiết trong ngân hàng câu hỏi!)."
            ],
            answer: "Mục tiêu càng gần về thời gian, cụ thể trong ngày/tuần = ngắn hạn; cuối kỳ/cuối năm/cuối cấp = dài hạn."
          }
        },
        {
          id: "4.4",
          title: "4.4. Môi trường an toàn, Phối hợp & Đánh giá HS",
          contentHtml: `
            <ul>
              <li><strong>Môi trường giáo dục lớp học an toàn</strong> gồm <strong>2 thành tố</strong>: (1) <em>Môi trường vật chất</em> (bàn ghế, ánh sáng, vệ sinh, trang trí an toàn); (2) <em>Môi trường tâm lí – xã hội</em> (vui tươi, thân thiện, không bạo lực học đường).</li>
              <li><strong>Tổ chức HĐGD toàn diện:</strong> Duy trì nề nếp, đổi mới PPDH, phát động thi đua, phụ đạo HS yếu &amp; bồi dưỡng HS giỏi (<em>bẫy: KHÔNG "đổi mới nội quy liên tục"!</em>). GVCN phụ trách chính tiết <strong>Sinh hoạt lớp</strong> theo CT HĐTN-HN.</li>
              <li><strong>Trách nhiệm đánh giá của GVCN:</strong>
                <ul>
                  <li><em>Tiểu học:</em> Điều 16 <strong>Thông tư 27/2020/TT-BGDĐT</strong> (4 trách nhiệm).</li>
                  <li><em>THCS &amp; THPT:</em> Điều 20 <strong>Thông tư 22/2021/TT-BGDĐT</strong> — Giúp Hiệu trưởng quản lí đánh giá; xác nhận sửa điểm/tổng hợp học bạ; <strong>đánh giá kết quả rèn luyện từng học kì và cả năm học</strong>; lập danh sách lên lớp/khen thưởng; thông báo riêng cho cha mẹ HS.</li>
                </ul>
              </li>
              <li><strong>Phẩm chất hàng đầu của GVCN:</strong> Yêu thương học sinh, yêu nghề, gương mẫu lời nói đi đôi việc làm, giản dị, năng lực giao tiếp – cảm hóa – thuyết phục – giải quyết tình huống.</li>
            </ul>
          `,
          concepts: [
            { title: "2 thành tố môi trường an toàn", body: "Vật chất lớp học + Tâm lí – xã hội." },
            { title: "Điều luật hay thi nhất C4", body: "Điều 16 TT 27/2020 (Tiểu học) & Điều 20 TT 22/2021 (THCS & THPT)." }
          ],
          workedExample: {
            title: "Tình huống cô H chủ nhiệm lớp 12A4",
            problem: "Thầy G dạy Toán buồn chuyện gia đình nên hay nghỉ dạy khi chỉ còn 2 tháng thi tốt nghiệp. Cô H (GVCN) chủ động liên hệ hỏi rõ nguyên nhân và động viên thầy cùng ôn thi cho lớp.",
            steps: [
              "Cô H đứng ra quan tâm vì quyền lợi học tập của HS → Bảo vệ lợi ích chính đáng của người học.",
              "Cô H liên hệ, động viên GV bộ môn Toán → Phối hợp với lực lượng GD trong nhà trường.",
              "Cô H thể hiện giao tiếp khéo léo, đồng cảm → Khả năng thuyết phục và thiết lập mối quan hệ tốt đẹp."
            ],
            answer: "Không phải 'tinh thần trách nhiệm với công việc' (câu này nói về phẩm chất chung của cô H chứ không thể hiện rõ nhất vai trò cầu nối/bảo vệ người học)."
          }
        }
      ],
      mindset: {
        approach: [
          "Phân biệt rạch ròi 3 giai đoạn tập thể: GĐ1 = rời rạc (GV trực tiếp) → GĐ2 = phân hóa 3 nhóm (dựa vào tích cực) → GĐ3 = dư luận tập thể & tự giác (GV chỉ định hướng).",
          "Nhớ đúng thứ tự 6 bước lập kế hoạch chủ nhiệm bằng mẹo: P – M – N – B – P – Đ (Phân tích → Mục tiêu → Nội dung → Biện pháp → Phân công → Định hướng kiểm tra)."
        ],
        examTips: [
          "Hỏi 'đặc trưng tập thể HS KHÔNG PHẢI là gì' → chọn 'Có tiêu chí chung' (đúng là mục đích, hoạt động, quan hệ phức hợp, cán bộ tự quản).",
          "Hỏi 'nghiên cứu hồ sơ HS gồm gì' → Lí lịch, học bạ, sổ liên lạc (loại ngay 'Đơn xin chuyển lớp').",
          "Hỏi 'công cụ hỗ trợ đắc lực nhất' → Ban cán sự lớp; 'cách bầu dân chủ nhất' → Bầu chọn của tất cả học sinh trong lớp."
        ],
        commonTraps: [
          { trap: "Nhầm chức năng 'cố vấn' với 'quản lí toàn diện'", fix: "Cố vấn tự quản = chức năng ĐẶC TRƯNG; Quản lí – GD toàn diện = chức năng ĐẦU TIÊN." },
          { trap: "Nghĩ GVCN phải tự làm hết việc của lớp", fix: "GVCN không làm thay học sinh, cũng không 'khoán trắng' thả lỏng." },
          { trap: "Nhầm 'Môi trường tinh thần / văn hóa' trong câu môi trường GD an toàn", fix: "Hai thành tố chuẩn trong giáo trình: Môi trường vật chất & Môi trường tâm lí – xã hội." }
        ]
      }
    },

    // =========================================================================
    // CHƯƠNG 5: TỔ CHỨC HOẠT ĐỘNG TRẢI NGHIỆM (HĐTN & HĐTN-HN 2018)
    // =========================================================================
    {
      id: 5,
      code: "Chương 5",
      shortTitle: "Hoạt động trải nghiệm",
      title: "Tổ chức Hoạt động trải nghiệm ở trường phổ thông",
      subtitle: "Bản chất, 4 mạch nội dung & tỷ trọng, 4 loại hình, 4 nhóm phương thức & kiểm tra đánh giá",
      estimatedMinutes: 28,
      examWeight: "Rất cao (22–25% đề tổng ôn)",
      relatedVisualizer: "hdtn",
      overview: "Tập trung toàn bộ kiến thức Thông tư 32/2018/TT-BGDĐT về HĐTN (Tiểu học) & HĐTN-HN (THCS/THPT) — phần có cực nhiều câu hỏi số liệu, phần trăm, loại hình và công cụ đánh giá!",
      sections: [
        {
          id: "5.1",
          title: "5.1. Bản chất & điểm mới HĐTN-HN 2018",
          contentHtml: `
            <p><strong>Hoạt động trải nghiệm</strong> (Tiểu học) và <strong>Hoạt động trải nghiệm, hướng nghiệp</strong> (THCS, THPT) là <strong>hoạt động giáo dục bắt buộc</strong> trong CT GDPT 2018, tổ chức <strong>105 tiết/năm học</strong> (3 tiết/tuần × 35 tuần).</p>
            <ul>
              <li><strong>Điểm khác biệt cốt lõi so với HĐNGLL (2006):</strong> HĐTN-HN (2018) có vị trí, thời lượng, yêu cầu cần đạt và đánh giá <strong>như một môn học</strong> (thuộc chương trình GDPT bắt buộc).</li>
              <li><strong>Chức năng trội:</strong> Tổ chức, hướng dẫn học sinh lĩnh hội hệ thống giá trị chuẩn mực xã hội, rèn luyện kĩ năng sống, phát triển năng lực tâm lí – xã hội.</li>
              <li><strong>Vai trò của nhà giáo dục:</strong> Người <em>định hướng, tổ chức, thiết kế</em> các hoạt động (không “cầm tay chỉ việc”).</li>
              <li><strong>Nội dung được tiến hành theo:</strong> <strong>mạch nội dung</strong> (xuyên suốt từ lớp 1 đến lớp 12 theo vòng xoáy ốc đồng tâm).</li>
            </ul>
          `,
          concepts: [
            { title: "Thời lượng chuẩn", body: "105 tiết / năm học (3 tiết/tuần × 35 tuần thực học)." },
            { title: "Vai trò của GV", body: "Người định hướng, tổ chức, thiết kế các hoạt động." },
            { title: "Khác biệt với HĐNGLL 2006", body: "Được xây dựng và đánh giá như một môn học bắt buộc trong chương trình." }
          ],
          workedExample: {
            title: "Phân biệt tên gọi theo cấp học",
            problem: "Ở cấp Tiểu học, hoạt động này có tên gọi chính thức là gì?",
            steps: [
              "Tiểu học: 'Hoạt động trải nghiệm' (chưa gắn 'và hướng nghiệp' vào tên môn).",
              "THCS & THPT: 'Hoạt động trải nghiệm, hướng nghiệp'."
            ],
            answer: "Hoạt động trải nghiệm (chỉ từ THCS mới có 'hướng nghiệp')."
          }
        },
        {
          id: "5.2",
          title: "5.2. 4 mạch nội dung & tỷ trọng theo cấp học",
          contentHtml: `
            <p>Cấu trúc nội dung gồm <strong>4 mạch chính</strong> (phân biệt thật kỹ tỷ trọng từng cấp — câu hỏi tủ mọi đề thi!):</p>
            <div class="gdh-table-wrap" style="margin:12px 0;">
              <table class="gdh-table">
                <thead>
                  <tr><th>Mạch nội dung</th><th>Tiểu học</th><th>THCS</th><th>THPT</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Hướng vào bản thân</strong></td><td class="mono">60%</td><td class="mono">40%</td><td class="mono"><strong>30%</strong></td></tr>
                  <tr><td><strong>Hướng đến xã hội</strong></td><td class="mono">20%</td><td class="mono">25%</td><td class="mono">25%</td></tr>
                  <tr><td><strong>Hướng đến tự nhiên</strong></td><td class="mono">10%</td><td class="mono"><strong>15%</strong></td><td class="mono">15%</td></tr>
                  <tr><td><strong>Hướng nghiệp</strong></td><td class="mono">10%</td><td class="mono">20%</td><td class="mono"><strong>30%</strong></td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Hướng vào bản thân:</strong> Chủ động bản thân, sự trưởng thành, tuân thủ kỷ luật, tư duy phản biện, quản lý cảm xúc, tài chính. (<em>Bẫy: 'chăm sóc gia đình' thuộc Hướng đến xã hội!</em>).</li>
              <li><strong>Hướng đến xã hội:</strong> Chăm sóc thành viên gia đình, thu hút bạn bè vào hoạt động chung, cộng đồng.</li>
              <li><strong>Hướng đến tự nhiên:</strong> Khám phá, bảo vệ môi trường tự nhiên.</li>
              <li><strong>Hướng nghiệp (3 thành tố chính):</strong> Tìm hiểu nghề nghiệp • Rèn luyện phẩm chất, năng lực phù hợp định hướng nghề • Lựa chọn nghề và lập kế hoạch học tập theo định hướng nghề nghiệp. (<em>Bẫy: 'Khám phá bản thân' thuộc mạch Hướng vào bản thân!</em>).</li>
            </ul>
          `,
          concepts: [
            { title: "Mẹo nhớ dọc 3 cấp", body: "Bản thân: 60 → 40 → 30 • Xã hội: 20 → 25 → 25 • Tự nhiên: 10 → 15 → 15 • Hướng nghiệp: 10 → 20 → 30." },
            { title: "Chăm sóc gia đình thuộc mạch nào?", body: "Hướng đến XÃ HỘI (không phải Hướng vào bản thân!)." }
          ],
          workedExample: {
            title: "Phân loại yêu cầu cần đạt vào mạch nội dung",
            problem: "Yêu cầu: “Đề xuất và tham gia các giải pháp bảo vệ môi trường tự nhiên” vs “Biết cách thu hút các bạn vào hoạt động chung” vs “Thể hiện sự chăm sóc gia đình”.",
            steps: [
              "'môi trường tự nhiên' → Hướng đến tự nhiên.",
              "'thu hút các bạn vào hoạt động chung' → Hướng đến xã hội.",
              "'chăm sóc thành viên gia đình' → Hướng đến xã hội."
            ],
            answer: "Tự nhiên • Xã hội • Xã hội."
          }
        },
        {
          id: "5.3",
          title: "5.3. 4 loại hình tổ chức & 4 nhóm phương thức",
          contentHtml: `
            <p><strong>4 loại hình tổ chức HĐTN-HN:</strong></p>
            <ul>
              <li><strong>3 loại hình BẮT BUỘC:</strong> (1) <em>Sinh hoạt dưới cờ</em>; (2) <em>Hoạt động giáo dục theo chủ đề</em> (gồm <strong>2 dạng: thường xuyên &amp; định kỳ</strong>); (3) <em>Sinh hoạt lớp</em> (kết hợp <strong>tổng kết hành chính lớp học</strong> + HĐTN).</li>
              <li><strong>1 loại hình TỰ CHỌN (không bắt buộc):</strong> (4) <em>Hoạt động Câu lạc bộ</em> — phát triển năng khiếu đặc biệt, chia sẻ hiểu biết &amp; kinh nghiệm.</li>
            </ul>
            <p><strong>4 nhóm phương thức tổ chức:</strong></p>
            <ul>
              <li><strong>Khám phá:</strong> Tham quan, dã ngoại, thực địa, cắm trại, khảo sát.</li>
              <li><strong>Thể nghiệm, tương tác:</strong> Diễn đàn, giao lưu, tọa đàm, hội nghị/hội thảo chuyên đề, sân khấu tương tác, trò chơi (<em>bẫy: Dự án thuộc Nghiên cứu! Tình nguyện/lao động công ích thuộc Cống hiến!</em>).</li>
              <li><strong>Cống hiến:</strong> Tình nguyện, nhân đạo, lao động công ích.</li>
              <li><strong>Nghiên cứu:</strong> Đề tài nghiên cứu khoa học, tổ chức dự án (Project), khảo sát phân hóa.</li>
            </ul>
            <p><strong>Lưu ý tiến trình hợp tác nhóm:</strong> gồm <strong>3 bước</strong> tổ chức cơ bản (trong Đề tổng ôn 2: giao nhiệm vụ/chia nhóm → thực hiện → báo cáo &amp; nhận xét; một số sách chia 4 bước).</p>
          `,
          concepts: [
            { title: "Câu lạc bộ = Không bắt buộc", body: "Hỏi 'loại hình KHÔNG bắt buộc' → chọn ngay Hoạt động Câu lạc bộ!" },
            { title: "Phân loại Dự án vs Trò chơi", body: "Dự án = Nghiên cứu • Trò chơi / Diễn đàn / Sân khấu hóa / Hội thảo = Thể nghiệm, tương tác • Tình nguyện = Cống hiến." }
          ],
          workedExample: {
            title: "Phân biệt nhanh 4 phương thức",
            problem: "Trong 4 phương pháp: (A) Tổ chức dự án; (B) Sân khấu tương tác; (C) Trò chơi; (D) Tọa đàm, hội thảo. Cái nào KHÔNG thuộc Thể nghiệm, tương tác?",
            steps: [
              "Thể nghiệm, tương tác nhấn mạnh giao lưu, diễn đạt, đối thoại, nhập vai, chơi trò chơi.",
              "Tổ chức dự án hướng đến điều tra, tạo sản phẩm giải quyết vấn đề thực tiễn → thuộc nhóm Nghiên cứu."
            ],
            answer: "A. Phương pháp tổ chức dự án."
          }
        },
        {
          id: "5.4",
          title: "5.4. Thiết kế mục tiêu & Kiểm tra đánh giá HĐTN-HN",
          contentHtml: `
            <p><strong>Động từ thiết kế mục tiêu theo mức độ nhận thức:</strong></p>
            <ul>
              <li><em>Nhận biết:</em> kể được, nêu được, nhận diện được, làm quen được.</li>
              <li><em>Thông hiểu:</em> miêu tả được, mô tả được, giải thích được, so sánh được.</li>
              <li><em>Vận dụng:</em> thực hiện được, áp dụng được, khảo sát được, xây dựng được kế hoạch.</li>
              <li><em>Phân tích / Đánh giá:</em> phân tích được, đánh giá được, phản biện được, đề xuất giải pháp.</li>
            </ul>
            <p><strong>4 nhóm phương pháp &amp; công cụ đánh giá HĐTN-HN:</strong></p>
            <div class="gdh-table-wrap" style="margin:12px 0;">
              <table class="gdh-table">
                <thead><tr><th>Phương pháp</th><th>Công cụ chuẩn</th><th>KHÔNG thuộc nhóm này</th></tr></thead>
                <tbody>
                  <tr><td><strong>Quan sát</strong></td><td>Thang đo, Bảng kiểm, Phiếu ghi chép</td><td>Các phương tiện minh chứng</td></tr>
                  <tr><td><strong>Trao đổi ý kiến các bên</strong></td><td>Bảng khảo sát, Thang đo, Phiếu đánh giá theo tiêu chí</td><td>Hồ sơ học tập</td></tr>
                  <tr><td><strong>Đánh giá sản phẩm HS</strong></td><td>Thang đánh giá, Bảng kiểm, Phiếu đánh giá, Hồ sơ học tập</td><td>Bảng khảo sát</td></tr>
                  <tr><td><strong>Trắc nghiệm (viết)</strong></td><td>Trắc nghiệm khách quan, Tự luận ngắn, Bảng KWLH</td><td>Phiếu ghi chép</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Mục đích đánh giá:</strong> Thu thập thông tin về sự tiến bộ &amp; mức độ đáp ứng yêu cầu cần đạt, định hướng rèn luyện — KHÔNG phải để "hạn chế bớt việc tổ chức thường xuyên".</p>
          `,
          concepts: [
            { title: "Mẹo chống bẫy công cụ đánh giá", body: "Phiếu ghi chép = Quan sát (KHÔNG phải trắc nghiệm) • Bảng khảo sát = Trao đổi ý kiến (KHÔNG phải đánh giá sản phẩm) • Hồ sơ học tập = Sản phẩm (KHÔNG phải trao đổi ý kiến)!" }
          ],
          workedExample: {
            title: "Loại trừ công cụ đánh giá trong đề thi",
            problem: "Công cụ nào KHÔNG thuộc phương pháp đánh giá sản phẩm của học sinh: Bảng khảo sát, Thang đánh giá, Bảng kiểm, Phiếu đánh giá?",
            steps: [
              "Sản phẩm HS cần đo mức độ đạt tiêu chí qua Thang đánh giá, Bảng kiểm hoặc Phiếu đánh giá.",
              "Bảng khảo sát dùng để thu thập ý kiến phản hồi của các bên liên quan (phương pháp trao đổi ý kiến)."
            ],
            answer: "Bảng khảo sát."
          }
        }
      ],
      mindset: {
        approach: [
          "Thuộc như lòng bàn tay bảng tỷ trọng 4 mạch (TH: 60–20–10–10 • THCS: 40–25–15–20 • THPT: 30–25–15–30). Chú ý tổng mỗi cột luôn bằng 100%!",
          "Dùng mẹo 3 loại bắt buộc (Dưới cờ, Chủ đề, SH lớp) vs 1 tự chọn (CLB) và bảng 4 PP đánh giá trước khi bước vào phòng thi."
        ],
        examTips: [
          "Chú ý 'Sinh hoạt lớp' gồm 2 phần: Tổng kết hành chính lớp học + Hoạt động trải nghiệm, hướng nghiệp.",
          "Trong câu 'HĐGD theo chủ đề gồm 2 dạng' → Thường xuyên – Định kỳ."
        ],
        commonTraps: [
          { trap: "Nhầm tỷ trọng Bản thân THPT là 40%", fix: "40% là THCS! Ở THPT là 30% Bản thân – 25% Xã hội – 15% Tự nhiên – 30% Hướng nghiệp." },
          { trap: "Nhầm 'Khám phá bản thân' thuộc mạch Hướng nghiệp", fix: "Khám phá bản thân thuộc mạch Hướng vào bản thân (nhưng đề K49 có lưu ý nhỏ — xem ghi chú giải thích trong ngân hàng câu hỏi!)." },
          { trap: "Nhầm 'Tổ chức dự án' thuộc Thể nghiệm tương tác", fix: "Dự án thuộc nhóm Nghiên cứu; Diễn đàn/Hội thảo/Trò chơi/Sân khấu hóa mới thuộc Thể nghiệm, tương tác." },
          { trap: "Nhầm công cụ KWLH không thuộc trắc nghiệm", fix: "Theo tài liệu HCMUE K49, câu 'KHÔNG thuộc trắc nghiệm' chọn Phiếu ghi chép (thuộc Quan sát)." }
        ]
      }
    },

    // =========================================================================
    // CHƯƠNG 6: LÝ LUẬN DẠY HỌC & PHÁT TRIỂN NHÂN CÁCH (101 CÂU GDH)
    // =========================================================================
    {
      id: 6,
      code: "Chương 6",
      shortTitle: "Lý luận dạy học & NC",
      title: "Lý luận dạy học & Sự phát triển nhân cách",
      subtitle: "4 yếu tố phát triển nhân cách, cấu trúc 'Tài', quá trình dạy học, nguyên tắc & PPDH",
      estimatedMinutes: 35,
      examWeight: "Cao (Trọng tâm bộ 101 câu GDH)",
      relatedVisualizer: "talent",
      overview: "Hệ thống hóa đầy đủ kiến thức từ bộ 101 câu GDH & Trắc nghiệm GDH (153 câu): di truyền–môi trường–hoạt động–giáo dục, 4 tầng của 'Tài', bản chất/động lực/lôgíc dạy học, nguyên tắc & PPDH cổ điển.",
      sections: [
        {
          id: "6.1",
          title: "6.1. Phát triển nhân cách & Cấu trúc của 'Tài'",
          contentHtml: `
            <p>Nhân cách con người <em>bắt đầu hình thành ở lứa tuổi mầm non</em>, phát triển trên 3 phương diện: Thể chất, Tâm lý (nhận thức, tình cảm, ý chí, nhu cầu), Xã hội. Con người là một nhân cách khi là <strong>chủ thể hoạt động và giao lưu</strong>.</p>
            <p><strong>4 yếu tố ảnh hưởng đến sự hình thành và phát triển nhân cách:</strong></p>
            <ul>
              <li><strong>Di truyền (bẩm sinh):</strong> Vai trò <strong>tiền đề</strong> vật chất (tư chất, năng khiếu vốn có).</li>
              <li><strong>Môi trường (tự nhiên &amp; xã hội):</strong> Vai trò <strong>điều kiện</strong> (câu tục ngữ: <em>“Ở chọn nơi, chơi chọn bạn”</em>).</li>
              <li><strong>Hoạt động cá nhân (và giao lưu):</strong> Vai trò <strong>quyết định trực tiếp</strong> (tổ chức đúng đắn hoạt động &amp; giao lưu để HS chiếm lĩnh kinh nghiệm lịch sử – XH).</li>
              <li><strong>Giáo dục:</strong> Vai trò <strong>chủ đạo</strong> (điều tiết di truyền, chọn lọc/tổ chức môi trường, định hướng hoạt động cá nhân).</li>
            </ul>
            <p><strong>Cấu trúc 4 tầng phát triển của “Tài”:</strong> <strong>Năng khiếu → Năng lực → Tài năng → Thiên tài</strong>.</p>
          `,
          concepts: [
            { title: "Mẹo nhớ 4 vai trò", body: "Di truyền = Tiền đề • Môi trường = Điều kiện • Hoạt động = Quyết định trực tiếp • Giáo dục = Chủ đạo." },
            { title: "4 tầng của 'Tài'", body: "Năng khiếu (mầm mống bẩm sinh) → Năng lực (qua hoạt động) → Tài năng (sáng tạo độc đáo) → Thiên tài (tầm thời đại)." }
          ],
          workedExample: {
            title: "Rút kết luận sư phạm từ 4 yếu tố",
            problem: "“Nhà giáo dục phải quan tâm đúng mức đến việc phát huy những tư chất, năng lực vốn có ở học sinh” → rút ra từ yếu tố nào?",
            steps: [
              "Tìm từ khóa: 'tư chất, năng lực vốn có' = yếu tố bẩm sinh di truyền.",
              "Khớp với vai trò tiền đề của di truyền."
            ],
            answer: "Di truyền."
          }
        },
        {
          id: "6.2",
          title: "6.2. Quá trình dạy học: Bản chất, Nhiệm vụ, Động lực & Lôgíc",
          contentHtml: `
            <ul>
              <li><strong>Bản chất quá trình dạy học:</strong> Là <em>quá trình nhận thức độc đáo</em> của học sinh (theo con đường khám phá lại, trong điều kiện sư phạm nhất định) dưới sự tổ chức, hướng dẫn chủ đạo của giáo viên. Mối quan hệ phản ánh bản chất: <strong>Hoạt động của GV và hoạt động của HS</strong> (quy luật cơ bản: thống nhất biện chứng giữa dạy và học).</li>
              <li><strong>3 nhiệm vụ dạy học:</strong> (1) <em>Giáo dưỡng</em> (truyền thụ tri thức KH, kỹ năng, kỹ xảo); (2) <em>Giáo dục</em> (hình thành thế giới quan, phẩm chất đạo đức — vừa là mục đích, kết quả, vừa là cơ sở tư tưởng/động cơ); (3) <em>Phát triển</em> (phát triển năng lực trí tuệ, tư duy — vừa là kết quả lĩnh hội tri thức, vừa là điều kiện lĩnh hội ở mức cao hơn).</li>
              <li><strong>Động lực chủ yếu:</strong> Giải quyết <strong>mâu thuẫn bên trong cơ bản</strong> giữa <em>yêu cầu nhiệm vụ học tập ngày càng cao</em> với <em>trình độ nhận thức, tự học còn hạn chế</em> của HS. (Mâu thuẫn bên ngoài: sự phát triển mạnh mẽ của KH-KT với nội dung/PP lạc hậu).</li>
              <li><strong>Lôgíc quá trình dạy học:</strong> Trình tự vận động hợp quy luật gồm <em>lôgíc môn học + lôgíc nhận thức của HS</em>.</li>
              <li><strong>Các khâu cơ bản:</strong> (1) Kích thích thái độ tích cực (đưa vào tình huống có vấn đề); (2) Tổ chức lĩnh hội tri thức mới (tri giác hình thành biểu tượng); (3) Củng cố tri thức (ghi nhớ có chủ định); (4) Rèn luyện kỹ năng, kỹ xảo; (5) Kiểm tra – đánh giá (thu <em>thông tin ngược</em> để tự hoàn thiện!).</li>
            </ul>
          `,
          concepts: [
            { title: "Nhiệm vụ Giáo dưỡng vs Giáo dục vs Phát triển", body: "Tri thức/KN/KX = Giáo dưỡng • Thế giới quan/đạo đức = Giáo dục • Năng lực trí tuệ = Phát triển." },
            { title: "Khâu thu thông tin ngược", body: "Kiểm tra, đánh giá tri thức, kỹ năng, kỹ xảo." }
          ],
          workedExample: {
            title: "Phân biệt khâu của quá trình dạy học",
            problem: "GV hướng dẫn học sinh ghi nhớ có chủ định tài liệu học tập vs khéo léo đưa HS vào tình huống có vấn đề.",
            steps: [
              "Ghi nhớ có chủ định = giữ vững kiến thức đã học → Khâu củng cố tri thức.",
              "Đưa vào tình huống có vấn đề, gây tâm thế = tạo hứng thú/động cơ → Khâu kích thích thái độ tích cực."
            ],
            answer: "Củng cố tri thức • Kích thích thái độ học tập tích cực."
          }
        },
        {
          id: "6.3",
          title: "6.3. Nguyên tắc dạy học & 4 thành phần nội dung dạy học",
          contentHtml: `
            <p><strong>Nguyên tắc dạy học</strong> là những luận điểm cơ bản có tính quy luật của lý luận dạy học (J.A. Cômenxki thế kỉ XVII là người đầu tiên đề xuất hệ thống nguyên tắc tương đối hoàn chỉnh):</p>
            <ul>
              <li><em>Tính khoa học &amp; tính giáo dục:</em> Kết hợp chặt chẽ <strong>dạy chữ và dạy người</strong>; cung cấp tri thức khoa học chân chính, hiện đại.</li>
              <li><em>Lý luận &amp; thực tiễn:</em> Kết hợp <strong>học với hành</strong>, giáo dục với lao động sản xuất.</li>
              <li><em>Cái cụ thể &amp; cái trừu tượng:</em> Phản ánh mối liên hệ giữa các giai đoạn (trình độ) nhận thức.</li>
              <li><em>Tính vừa sức chung &amp; riêng:</em> Phù hợp trình độ đại đa số và từng cá nhân (bẫy: thầy Sơn ra bài lớp 12 cho lớp 11 đầu năm vi phạm nguyên tắc vừa sức!).</li>
              <li><em>Vai trò chủ đạo của GV &amp; tính tích cực HS:</em> Phản ánh bản chất quá trình dạy học.</li>
              <li><em>Tính vững chắc của tri thức &amp; tính mềm dẻo tư duy:</em> Nắm vững + vận dụng linh hoạt kiến thức.</li>
            </ul>
            <p><strong>4 thành phần nội dung dạy học:</strong> (1) Hệ thống tri thức khoa học (cơ sở trí tuệ, thế giới quan); (2) Hệ thống kỹ năng, kỹ xảo (linh hoạt, vững chắc); (3) Kinh nghiệm hoạt động sáng tạo (giải quyết vấn đề mới); (4) Hệ thống chuẩn mực, thái độ (phương thức ứng xử, phản ánh tập trung tính giáo dục).</p>
            <p><strong>3 văn bản thể hiện nội dung dạy học:</strong> <em>Kế hoạch dạy học</em> (môn, thời lượng, số tiết/tuần, năm học) • <em>Chương trình dạy học</em> (mục tiêu, nội dung, số tiết từng phần/chương/bài) • <em>Sách giáo khoa</em>. Xây dựng kế hoạch từng tiết dạy = <strong>Soạn giáo án</strong>.</p>
          `,
          concepts: [
            { title: "Tính chất PPDH", body: "Tính mục đích • Tính nội dung • Tính hệ thống (do lôgíc dạy học quy định) • Tính hiệu quả (do lứa tuổi & năng lực GV)." },
            { title: "4 phẩm chất trí tuệ", body: "Tính định hướng • Bề rộng • Tính linh hoạt (nhanh chuyển đối tượng) • Tính độc lập (tự phát hiện & giải quyết)." }
          ],
          workedExample: {
            title: "Phân biệt Kế hoạch dạy học vs Chương trình dạy học",
            problem: "Văn bản quy định số tiết cho từng môn/tuần và cách tổ chức năm học khác gì văn bản quy định mục tiêu/nội dung từng chương, từng bài?",
            steps: [
              "Khung phân phối tổng thể môn học, thời lượng/tuần, tổ chức năm học → Kế hoạch dạy học.",
              "Chi tiết mục tiêu, nội dung, số tiết từng phần/chương/bài của môn → Chương trình dạy học."
            ],
            answer: "Kế hoạch dạy học (vĩ mô khung môn) • Chương trình dạy học (chi tiết môn học)."
          }
        },
        {
          id: "6.4",
          title: "6.4. Phương pháp, Hình thức tổ chức & Kiểm tra đánh giá",
          contentHtml: `
            <ul>
              <li><strong>Đổi mới PPDH cơ bản nhất:</strong> Chuyển từ dạy học thụ động hướng tập trung vào GV sang dạy học tích cực hướng tập trung vào HS.</li>
              <li><strong>Các PPDH kinh điển:</strong>
                <ul>
                  <li><em>Thuyết trình:</em> Dùng lời nói sinh động trình bày có hệ thống (nhược điểm: dễ làm HS thụ động). Gồm: <em>Giảng thuật</em> (kể sự kiện), <em>Giảng giải</em> (lý lẽ chứng minh), <em>Giảng diễn</em> (vấn đề phức tạp, trừu tượng, thời gian dài).</li>
                  <li><em>Đàm thoại (vấn đáp):</em> Giờ học sinh động, phát huy tính tích cực độc lập nhận thức.</li>
                  <li><em>Trực quan:</em> HS dễ hiểu, dễ nhớ, phát triển chú ý, quan sát, óc tò mò khoa học.</li>
                  <li><em>Luyện tập:</em> Lặp đi lặp lại hành động để hình thành KN, KX. <em>Ôn tập:</em> Hệ thống hóa, khái quát hóa, củng cố sâu.</li>
                  <li><em>Thảo luận nhóm:</em> Phát triển năng lực hợp tác, giao tiếp, tăng sự tự tin.</li>
                  <li><em>Quan sát:</em> Nhận thức cảm tính thu thập sự kiện, hình thành biểu tượng ban đầu.</li>
                </ul>
              </li>
              <li><strong>Hình thức tổ chức dạy học cơ bản:</strong> <strong>Lên lớp</strong> (hình thức lớp – bài do <em>J.A. Cômenxki</em> phát minh!).</li>
              <li><strong>Kiểm tra – đánh giá:</strong> Ý nghĩa lớn nhất đối với <em>Học sinh</em>. Yêu cầu: <em>Khách quan</em> (bộc lộ đúng khả năng), <em>Toàn diện</em> (cả tri thức &amp; kỹ năng, lý thuyết &amp; thực hành). Ưu điểm cơ bản nhất của trắc nghiệm khách quan: đánh giá khách quan kết quả học tập. Câu <em>tự luận</em> dùng câu hỏi mở để HS tự xây dựng câu trả lời. Hạn chế câu <em>điền thế</em>: dễ xây dựng nhưng giảm khách quan khi chấm.</li>
            </ul>
          `,
          concepts: [
            { title: "3 dạng thuyết trình", body: "Giảng thuật (kể) • Giảng giải (lập luận) • Giảng diễn (phức tạp, dài, trừu tượng)." },
            { title: "Công thức so sánh KT-ĐG", body: "Vấn đáp = kiểm tra thường xuyên • Tự luận = câu hỏi mở • Điền thế = dễ soạn nhưng khó chấm khách quan." }
          ],
          workedExample: {
            title: "Phân biệt ưu điểm Trực quan vs Đàm thoại vs Thảo luận",
            problem: "PPDH nào: (1) Dễ hiểu, dễ nhớ, rèn quan sát? (2) Rèn hợp tác, giao tiếp, tự tin? (3) Sinh động, tích cực độc lập nhận thức?",
            steps: [
              "(1) Gắn với quan sát giác quan → Trình bày trực quan.",
              "(2) Gắn với hợp tác, làm việc cùng bạn → Thảo luận nhóm.",
              "(3) Gắn với hỏi – đáp gợi mở → Đàm thoại."
            ],
            answer: "(1) Trực quan • (2) Thảo luận nhóm • (3) Đàm thoại."
          }
        }
      ],
      mindset: {
        approach: [
          "Chương 6 là kho kiến thức từ bộ 101 câu GDH truyền thống — chú ý nắm các định nghĩa song song với CT 2018 (ví dụ: Mục tiêu 4 cấp, 4 thành phần nội dung dạy học, 3 nhiệm vụ dạy học).",
          "Nhớ rõ các cặp tác giả kinh điển: Cômenxki (tách GDH khỏi Triết học, hệ thống nguyên tắc DH, hình thức lớp–bài) • Macarencô (GD trong tập thể và bằng tập thể; không trách phạt tập thể)."
        ],
        examTips: [
          "Câu hỏi 'nhiệm vụ dạy học': cứ thấy 'thế giới quan, đạo đức' → Giáo dục; 'tri thức KH, KN, KX' → Giáo dưỡng; 'trí tuệ, điều kiện học cao hơn' → Phát triển.",
          "Khi bộ 101 câu có sai lệch đáp án (do lỗi đánh máy bảng cuối), app sẽ tự gắn khung Cảnh báo & Giải thích chuẩn học thuật để bạn không học nhầm!"
        ],
        commonTraps: [
          { trap: "Nhầm câu 'Đánh giá có ý nghĩa quan trọng nhất đối với ai?'", fix: "Với HỌC SINH (người học là trung tâm, thông tin phản hồi trực tiếp thúc đẩy phát triển)." },
          { trap: "Nhầm 'Trình bày vấn đề phức tạp, trừu tượng, dài' là Giảng giải", fix: "Đó là GIẢNG DIỄN! Giảng giải là dùng lý lẽ giải thích khái niệm/đạo đức." },
          { trap: "Nhầm mâu thuẫn bên trong vs bên ngoài của quá trình dạy học", fix: "Bên ngoài = tiến bộ KH-KT vs nội dung/PP lạc hậu; Bên trong cơ bản = yêu cầu cao hơn vs trình độ HS còn hạn chế." }
        ]
      }
    }
  ];
})();
