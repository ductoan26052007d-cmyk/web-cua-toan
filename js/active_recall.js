/**
 * GDH Studio — Active Recall & Cloze Fill-in-the-Blank Studio ("Điền khuyết Nhớ sâu")
 * 40 high-yield exam facts across Laws (2019–2025), Numbers & HĐTN Ratios, Famous Pedagogues,
 * and Core Trap Distinctions. Supports both 1-click Word-Chip Cloze (keys 1–4) and Pure Typing mode.
 */
(function () {
  "use strict";

  // [id, chapterId, secId, category, promptWithBlank, answer, distractors[3], note]
  const RAW_CLOZE = [
    // 1. PHÁP LÝ & THÔNG TƯ
    ["cz-01", 1, "1.3", "laws", "Thông tư 20/2018/TT-BGDĐT quy định Chuẩn nghề nghiệp giáo viên phổ thông gồm ___.", "5 tiêu chuẩn, 15 tiêu chí", ["4 tiêu chuẩn, 16 tiêu chí", "5 tiêu chuẩn, 20 tiêu chí", "6 tiêu chuẩn, 15 tiêu chí"], "5 tiêu chuẩn (Phẩm chất; Chuyên môn; Môi trường GD; Quan hệ NT–GĐ–XH; Ngoại ngữ & CNTT) và 15 tiêu chí."],
    ["cz-02", 2, "2.2", "laws", "Theo Điều 3 Luật Giáo dục 2019, nền giáo dục Việt Nam là nền giáo dục XHCN có tính ___.", "nhân dân, dân tộc, khoa học, hiện đại", ["dân tộc, khoa học, đại chúng, hiện đại", "nhân văn, dân tộc, khoa học, tiên tiến", "nhân dân, tiên tiến, đậm đà bản sắc"], "Thuộc lòng đúng 4 tính chất pháp lý tại Điều 3 Luật GD 2019: nhân dân – dân tộc – khoa học – hiện đại."],
    ["cz-03", 2, "2.4", "laws", "Nguyên lí giáo dục Việt Nam (Điều 3 Luật GD 2019): Học đi đôi với hành, lí luận gắn liền với thực tiễn, giáo dục nhà trường kết hợp với ___.", "giáo dục gia đình và giáo dục xã hội", ["giáo dục cộng đồng và tự giáo dục", "lao động sản xuất và hoạt động xã hội", "đoàn thể thanh niên và chính quyền"], "3 vế nguyên lí GD luôn đi liền nhau trong Điều 3 Luật Giáo dục 2019."],
    ["cz-04", 3, "3.1", "laws", "Theo Điều 4 Luật Giáo dục 2019, hệ thống giáo dục quốc dân là hệ thống giáo dục mở, liên thông gồm ___.", "giáo dục chính quy và giáo dục thường xuyên", ["giáo dục công lập và giáo dục tư thục", "giáo dục phổ thông và giáo dục đại học", "giáo dục bắt buộc và giáo dục tự chọn"], "Phân loại theo loại hình trong hệ thống GD quốc dân chỉ gồm 2 nhánh: Chính quy & Thường xuyên."],
    ["cz-05", 3, "3.1", "laws", "Luật sửa đổi Luật Giáo dục năm 2025 (123/2025/QH15) quy định học sinh học hết chương trình THCS đủ điều kiện thì được Hiệu trưởng ___.", "xác nhận hoàn thành chương trình trong học bạ", ["cấp bằng tốt nghiệp THCS", "cấp giấy chứng nhận tốt nghiệp tạm thời", "cấp bằng trung học nghề"], "Điểm mới cốt lõi có hiệu lực từ 01/01/2026: bỏ cấp bằng tốt nghiệp THCS, chuyển sang xác nhận trong học bạ."],
    ["cz-06", 3, "3.2", "laws", "Nghị quyết về đổi mới căn bản, toàn diện giáo dục và đào tạo là Nghị quyết số ___.", "29-NQ/TW ngày 04/11/2013", ["29-NQ/TW ngày 07/11/2013", "88/2014/QH13 ngày 28/11/2014", "27-NQ/TW ngày 04/11/2013"], "Đề thi rất hay gài bẫy ngày 07/11/2013 — ngày đúng của NQ 29-NQ/TW là 04/11/2013."],
    ["cz-07", 3, "3.2", "laws", "Theo Thông tư 32/2020/TT-BGDĐT (Điều 10), Hội đồng trường của trường trung học công lập có số lượng thành viên là số lẻ từ ___.", "7 đến 15 người (nhiệm kỳ 5 năm)", ["9 đến 13 người (nhiệm kỳ 4 năm)", "5 đến 11 người (nhiệm kỳ 5 năm)", "7 đến 13 người (nhiệm kỳ 5 năm)"], "Theo Điều 10 TT 32/2020 hiện hành: số lẻ từ 7 đến 15 thành viên, nhiệm kỳ 5 năm."],
    ["cz-08", 3, "3.4", "laws", "Hai văn bản quy định đánh giá học sinh Tiểu học và học sinh THCS – THPT hiện hành lần lượt là ___.", "TT 27/2020 (Tiểu học) và TT 22/2021 (THCS, THPT)", ["TT 22/2021 (Tiểu học) và TT 27/2020 (THCS, THPT)", "TT 30/2014 (Tiểu học) và TT 58/2011 (THCS, THPT)", "TT 32/2018 (Tiểu học) và TT 32/2020 (THCS, THPT)"], "Nhớ mẹo: Tiểu học đi trước (năm 2020 -> TT 27/2020), THCS & THPT đi sau (năm 2021 -> TT 22/2021)."],
    ["cz-09", 3, "3.2", "laws", "Nghị quyết của Quốc hội về đổi mới chương trình, sách giáo khoa giáo dục phổ thông mang số hiệu ___.", "88/2014/QH13", ["88/2013/QH13", "43/2019/QH14", "32/2018/QH14"], "Chú ý đính chính đề cũ: Quốc hội thông qua ngày 28/11/2014 nên số hiệu chuẩn là 88/2014/QH13."],
    ["cz-10", 3, "3.2", "laws", "Trong trường phổ thông, tổ chức đoàn thể gắn liền trực tiếp với đội ngũ GIÁO VIÊN và người lao động là ___.", "Công đoàn", ["Đoàn Thanh niên Cộng sản Hồ Chí Minh", "Hội Liên hiệp Thanh niên", "Hội đồng chuyên môn"], "Đoàn TN và Đội TNTP gắn với học sinh; Công đoàn là tổ chức đoàn thể gắn liền với giáo viên."],

    // 2. SỐ LIỆU & TỶ TRỌNG HĐTN-HN
    ["cz-11", 5, "5.1", "numbers", "Trong Chương trình GDPT 2018, tổng thời lượng của Hoạt động trải nghiệm / HĐTN, hướng nghiệp ở mỗi lớp là ___.", "105 tiết/năm (3 tiết/tuần × 35 tuần)", ["70 tiết/năm (2 tiết/tuần × 35 tuần)", "140 tiết/năm (4 tiết/tuần × 35 tuần)", "90 tiết/năm (3 tiết/tuần × 30 tuần)"], "Mọi lớp từ lớp 1 đến lớp 12 đều có thời lượng bắt buộc 105 tiết/năm học."],
    ["cz-12", 5, "5.2", "numbers", "Tỷ trọng 4 mạch nội dung HĐTN ở cấp TIỂU HỌC (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp) lần lượt là ___.", "60% – 20% – 10% – 10%", ["40% – 25% – 15% – 20%", "30% – 25% – 15% – 30%", "50% – 20% – 15% – 15%"], "Tiểu học tập trung mạnh nhất vào hình thành thói quen cá nhân nên mạch Bản thân chiếm tới 60%."],
    ["cz-13", 5, "5.2", "numbers", "Tỷ trọng 4 mạch nội dung HĐTN, hướng nghiệp ở cấp THCS (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp) là ___.", "40% – 25% – 15% – 20%", ["60% – 20% – 10% – 10%", "30% – 25% – 15% – 30%", "35% – 25% – 20% – 20%"], "Ở THCS, Bản thân giảm xuống 40% và Hướng nghiệp tăng lên 20% để chuẩn bị phân luồng sau lớp 9."],
    ["cz-14", 5, "5.2", "numbers", "Tỷ trọng 4 mạch nội dung HĐTN, hướng nghiệp ở cấp THPT (Bản thân – Xã hội – Tự nhiên – Hướng nghiệp) là ___.", "30% – 25% – 15% – 30%", ["40% – 25% – 15% – 20%", "30% – 20% – 20% – 30%", "25% – 25% – 15% – 35%"], "Ở THPT (giai đoạn định hướng nghề nghiệp), Hướng nghiệp tăng lên 30% ngang bằng mạch Bản thân (30%)."],
    ["cz-15", 3, "3.4", "numbers", "Chương trình GDPT 2018 hình thành và phát triển cho học sinh hệ thống gồm ___.", "5 phẩm chất chủ yếu, 3 năng lực chung và 7 năng lực đặc thù", ["5 phẩm chất chủ yếu, 5 năng lực chung và 7 năng lực đặc thù", "4 phẩm chất chủ yếu, 3 năng lực chung và 8 năng lực đặc thù", "6 phẩm chất chủ yếu, 3 năng lực chung và 7 năng lực đặc thù"], "Công thức vàng CT 2018: 5 Phẩm chất + 10 Năng lực cốt lõi (3 chung + 7 đặc thù)."],
    ["cz-16", 3, "3.1", "numbers", "Theo Khung cơ cấu hệ thống giáo dục quốc dân, thời gian đào tạo trình độ Thạc sĩ định hướng nghiên cứu là ___.", "1 – 2 năm", ["2 – 3 năm", "3 – 4 năm", "4 – 5 năm"], "Thạc sĩ: 1–2 năm • Tiến sĩ: 3–4 năm."],
    ["cz-17", 3, "3.1", "numbers", "Theo Điều 28 Luật Giáo dục 2019, số năm học và tuổi vào lớp đầu cấp của Tiểu học – THCS – THPT lần lượt là ___.", "5 năm (6 tuổi) – 4 năm (11 tuổi) – 3 năm (15 tuổi)", ["5 năm (6 tuổi) – 4 năm (12 tuổi) – 3 năm (16 tuổi)", "4 năm (6 tuổi) – 4 năm (10 tuổi) – 4 năm (14 tuổi)", "5 năm (7 tuổi) – 4 năm (12 tuổi) – 3 năm (16 tuổi)"], "Tổng 12 năm phổ thông: Tiểu học 5 năm (6t), THCS 4 năm (11t), THPT 3 năm (15t)."],
    ["cz-18", 5, "5.2", "numbers", "Với 30% thời lượng dành cho mạch Hướng nghiệp ở cấp THPT (trên tổng 105 tiết/năm), số tiết tương ứng là khoảng ___.", "31 – 32 tiết/năm", ["21 tiết/năm", "42 tiết/năm", "63 tiết/năm"], "30% × 105 tiết = 31,5 tiết (tương đương 31–32 tiết/năm; còn 60% ở Tiểu học là 63 tiết)."],

    // 3. TÁC GIẢ & DANH NGÔN SƯ PHẠM
    ["cz-19", 1, "1.1", "authors", "Nhà giáo dục Tiệp Khắc ___ đã ví giáo viên là “sợi dây chuyền giữa các thế hệ” và phát minh hình thức dạy học lớp – bài.", "J.A. Cômenxki (Comenius)", ["A.F. Đixtecvec", "K.D. Usinxki", "V.A. Xukhômlinxki"], "J.A. Cômenxki (1592–1670) là ông tổ ngành Giáo dục học cận đại, tác giả 'Lý luận dạy học vĩ đại'."],
    ["cz-20", 1, "1.1", "authors", "A.F. Đixtecvec viết: “Người giáo viên bình thường mang chân lí đến cho trò, người giáo viên giỏi biết ___.”", "dạy cho trò đi tìm chân lí", ["truyền cảm hứng yêu chân lí", "biến chân lí thành hành động", "làm gương sáng về chân lí"], "Câu nói kinh điển khẳng định vai trò tổ chức, hướng dẫn học sinh tự khám phá tri thức."],
    ["cz-21", 1, "1.1", "authors", "___ đã khẳng định: “Nghề dạy học là một nghề sáng tạo bậc nhất trong các nghề sáng tạo”.", "Cố Thủ tướng Phạm Văn Đồng", ["Chủ tịch Hồ Chí Minh", "Đại tướng Võ Nguyên Giáp", "GS. Nguyễn Cảnh Toàn"], "Phạm Văn Đồng nhấn mạnh tính sáng tạo độc đáo của lao động sư phạm vì đối tượng là con người."],
    ["cz-22", 1, "1.1", "authors", "Chủ tịch Hồ Chí Minh tôn vinh những người thầy giáo tốt là những ___.", "anh hùng vô danh", ["kỹ sư tâm hồn", "người chiến sĩ văn hóa", "người lái đò thầm lặng"], "Bác Hồ gọi thầy cô giáo tốt là 'những anh hùng vô danh' và căn dặn đào tạo thế hệ 'vừa hồng, vừa chuyên'."],
    ["cz-23", 1, "1.1", "authors", "Nhà thơ Ấn Độ R. Tagore viết: “Giáo dục một người đàn ông được một con người, giáo dục một người đàn bà được một gia đình, giáo dục một người thầy ___.”", "được cả một xã hội (một thế hệ)", ["được cả một ngôi trường", "được cả một dân tộc", "được hàng vạn nhân tài"], "Câu danh ngôn nhấn mạnh sức lan tỏa nhân cấp bội của lao động người thầy đối với xã hội."],
    ["cz-24", 4, "4.3", "authors", "Nhà giáo dục Xô Viết ___ là người xây dựng lý luận giáo dục trong tập thể, bằng tập thể và nguyên tắc tác động song song.", "A.X. Macarencô", ["K.D. Usinxki", "L.X. Vưgốtxki", "J. Piaget"], "Macarencô cũng khẳng định: không bao giờ được trách phạt cả tập thể học sinh."],
    ["cz-25", 1, "1.2", "authors", "K.D. Usinxki nhấn mạnh: “Trong giáo dục, tất cả phải dựa vào ___ của người giáo dục.”", "nhân cách", ["tri thức uyên bác", "phương pháp khoa học", "kỷ luật nghiêm minh"], "Nhân cách người thầy là sức mạnh không sách giáo khoa hay hình phạt, khen thưởng nào thay thế được."],
    ["cz-26", 6, "6.3", "authors", "Khái niệm “Vùng phát triển gần” (ZPD) làm cơ sở cho nguyên tắc dạy học vừa sức gắn liền với nhà tâm lý học ___.", "L.X. Vưgốtxki (Vygotsky)", ["J.A. Cômenxki", "B.F. Skinner", "J.B. Watson"], "Dạy học phải đi trước sự phát triển, tác động vào 'vùng phát triển gần' của học sinh."],

    // 4. KHÁI NIỆM CỐT LÕI & BẪY ĐỀ THI
    ["cz-27", 1, "1.2", "concepts", "Trong cấu trúc hoạt động sư phạm, CÔNG CỤ lao động quan trọng nhất và đặc trưng nhất của người giáo viên là ___.", "nhân cách của chính người giáo viên", ["sách giáo khoa và thiết bị dạy học", "hệ thống phương pháp sư phạm", "ngôn ngữ và giọng nói truyền cảm"], "GV dùng chính nhân cách của mình để tác động, cảm hóa và hình thành nhân cách người học."],
    ["cz-28", 1, "1.2", "concepts", "Xét theo tính chất sản phẩm (nhân cách toàn diện của người học), hoạt động sư phạm thuộc dạng lao động sản xuất ___.", "phi vật chất", ["vật chất đặc biệt", "gián tiếp", "tự động hóa"], "Sản phẩm là giá trị tinh thần – nhân cách con người nên thuộc lao động sản xuất phi vật chất."],
    ["cz-29", 1, "1.3", "concepts", "Trong 5 nhóm năng lực nghề nghiệp của GV phổ thông, nhóm năng lực nghiên cứu được gọi chính xác là năng lực ___.", "nghiên cứu khoa học sư phạm ứng dụng", ["nghiên cứu khoa học cơ bản", "nghiên cứu khoa học tự nhiên và xã hội", "nghiên cứu tâm sinh lý lứa tuổi"], "Bẫy đề thi rất hay tráo thành 'NCKH tự nhiên/xã hội' — đáp án chuẩn của GV phổ thông là NCKH sư phạm ứng dụng."],
    ["cz-30", 2, "2.1", "concepts", "Trong 4 tính chất cơ bản của giáo dục, tính giai cấp của giáo dục được biểu hiện TẬP TRUNG nhất ở ___.", "mục đích giáo dục", ["phương pháp dạy học", "hình thức tổ chức lớp học", "phương tiện kỹ thuật dạy học"], "Mục đích giáo dục trả lời câu hỏi: Giáo dục đào tạo con người phục vụ cho ai, giai cấp nào?"],
    ["cz-31", 2, "2.2", "concepts", "Khi giáo dục đào tạo nguồn nhân lực và giúp người lao động tái sản xuất sức lao động, tăng năng suất, đó là chức năng ___.", "kinh tế – sản xuất", ["văn hóa – xã hội", "chính trị – tư tưởng", "khoa học – công nghệ"], "Gắn với nhân lực, người lao động, năng suất, làm việc -> Chức năng Kinh tế – sản xuất."],
    ["cz-32", 4, "4.1", "concepts", "Chức năng ĐẶC TRƯNG của người giáo viên chủ nhiệm lớp ở trường phổ thông là ___.", "Cố vấn cho hoạt động tự quản của tập thể học sinh", ["Thay mặt Hiệu trưởng quản lí toàn diện lớp học", "Phối hợp các lực lượng giáo dục trong và ngoài trường", "Đánh giá kết quả rèn luyện cuối kỳ của học sinh"], "Quản lí toàn diện là chức năng đầu tiên, còn CỐ VẤN cho tự quản là chức năng ĐẶC TRƯNG của GVCN."],
    ["cz-33", 4, "4.3", "concepts", "Ở giai đoạn 3 của sự phát triển tập thể học sinh, yếu tố có sức mạnh lớn nhất điều chỉnh hành vi cá nhân là ___.", "dư luận tập thể lành mạnh, vững chắc", ["mệnh lệnh trực tiếp của giáo viên chủ nhiệm", "hình phạt kỷ luật của Hội đồng trường", "sổ đầu bài và bảng chấm điểm thi đua"], "Khi tập thể đạt giai đoạn 3, dư luận tập thể trở thành lực lượng giáo dục tự giác mạnh mẽ nhất."],
    ["cz-34", 5, "5.3", "concepts", "Trong 4 loại hình tổ chức HĐTN / HĐTN-HN (CT 2018), loại hình duy nhất mang tính TỰ CHỌN (không bắt buộc) là ___.", "Hoạt động Câu lạc bộ", ["Sinh hoạt dưới cờ", "Hoạt động giáo dục theo chủ đề", "Sinh hoạt lớp"], "3 loại hình bắt buộc là Dưới cờ, Theo chủ đề, Sinh hoạt lớp; riêng Câu lạc bộ là tự chọn theo năng khiếu/sở thích."],
    ["cz-35", 5, "5.2", "concepts", "Yêu cầu cần đạt “Thể hiện sự chăm sóc đến các thành viên trong gia đình” thuộc mạch nội dung ___ của HĐTN-HN.", "Hoạt động hướng đến xã hội", ["Hoạt động hướng vào bản thân", "Hoạt động hướng đến tự nhiên", "Hoạt động hướng nghiệp"], "Bẫy kinh điển Đề 1 K49: Quan hệ với gia đình, thầy cô, bạn bè, cộng đồng đều thuộc mạch Hướng đến XÃ HỘI!"],
    ["cz-36", 5, "5.4", "concepts", "Trong đánh giá HĐTN-HN, công cụ “Bảng khảo sát” thuộc phương pháp ___, còn “Hồ sơ học tập” thuộc đánh giá sản phẩm.", "trao đổi ý kiến của các bên liên quan", ["quan sát hành vi", "kiểm tra viết (trắc nghiệm)", "tự đánh giá nhật ký"], "Nhớ cặp chuẩn: Phiếu ghi chép = Quan sát • Bảng khảo sát = Trao đổi ý kiến • Hồ sơ học tập = Sản phẩm."],
    ["cz-37", 2, "2.2", "concepts", "Trong 4 yếu tố ảnh hưởng đến sự phát triển nhân cách, Giáo dục giữ vai trò ___, còn Hoạt động cá nhân giữ vai trò quyết định trực tiếp.", "chủ đạo", ["tiền đề vật chất", "điều kiện khách quan", "quyết định duy nhất"], "Bẩm sinh - di truyền = Tiền đề • Môi trường = Điều kiện • Giáo dục = Chủ đạo • Hoạt động cá nhân = Quyết định trực tiếp."],
    ["cz-38", 2, "2.4", "concepts", "Cấu trúc 4 mức độ phát triển của “Tài” (trong nhiệm vụ Bồi dưỡng nhân tài) theo thứ tự từ thấp đến cao là ___.", "Năng khiếu → Năng lực → Tài năng → Thiên tài", ["Tư chất → Năng khiếu → Tài năng → Thiên tài", "Năng lực → Năng khiếu → Tài năng → Thiên tài", "Năng khiếu → Kỹ xảo → Tài năng → Thiên tài"], "Theo Giáo trình GDH ĐHSP TP.HCM (tr. 51): Khiếu (năng khiếu) → Năng lực → Tài năng → Thiên tài."],
    ["cz-39", 6, "6.2", "concepts", "Động lực chủ yếu của quá trình dạy học là việc giải quyết mâu thuẫn bên trong giữa yêu cầu nhiệm vụ học tập ngày càng cao với ___.", "trình độ nhận thức, tự học hiện có còn hạn chế của học sinh", ["thời lượng tiết học trên lớp còn ít", "cơ sở vật chất nhà trường chưa đồng bộ", "trình độ chuyên môn của giáo viên"], "Mâu thuẫn bên trong bản thân hoạt động học tập của học sinh mới là động lực chủ yếu của QTDH."],
    ["cz-40", 6, "6.2", "concepts", "Trong 5 khâu của quá trình dạy học, khâu giúp giáo viên thu “thông tin ngược ngoài” và học sinh thu “thông tin ngược trong” là ___.", "kiểm tra, đánh giá tri thức, kỹ năng, kỹ xảo", ["kích thích thái độ học tập tích cực", "tổ chức lĩnh hội tri thức mới", "củng cố và hệ thống hóa bài học"], "Kiểm tra – đánh giá cung cấp thông tin ngược hai chiều và có ý nghĩa quan trọng nhất đối với HỌC SINH."]
  ];

  const CAT_LABELS = {
    all: "Tất cả (40 câu chốt)",
    laws: "Pháp lý & Thông tư",
    numbers: "Số liệu & Tỷ trọng",
    authors: "Tác giả & Danh ngôn",
    concepts: "Khái niệm & Bẫy thi"
  };

  const rState = {
    category: "all",
    chapter: "all",
    inputMode: "chips", // "chips" (chọn nhanh 1-4) | "typing" (tự gõ không gợi ý)
    order: [],
    idx: 0,
    answered: null,     // { ok, chosenText }
    typedValue: "",
    showHint: false,
    sessionOk: 0,
    sessionTotal: 0,
    combo: 0
  };

  function gamify() { return window.GDH_GAMIFICATION; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalizeVi(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[–—−]/g, "-")
      .replace(/[.,;:!?“”"()]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripDiacritics(s) {
    return normalizeVi(s)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function isTypedMatch(userRaw, answerRaw) {
    const u = normalizeVi(userRaw);
    const a = normalizeVi(answerRaw);
    if (!u || u.length < 2) return false;
    if (u === a) return true;
    const uPlain = stripDiacritics(userRaw);
    const aPlain = stripDiacritics(answerRaw);
    if (uPlain === aPlain) return true;
    // Allow matching primary core phrase before parenthetical clarification
    const aCore = stripDiacritics(answerRaw.replace(/\([^)]*\)/g, ""));
    if (aCore.length >= 3 && uPlain === aCore) return true;
    if (uPlain.length >= Math.max(5, Math.floor(aCore.length * 0.72)) && aCore.includes(uPlain)) return true;
    return false;
  }

  const ITEMS = RAW_CLOZE.map((r) => ({
    id: r[0],
    chapterId: r[1],
    secId: r[2],
    category: r[3],
    prompt: r[4],
    answer: r[5],
    distractors: r[6],
    note: r[7]
  }));

  function buildPool() {
    const filtered = ITEMS.filter((it) => {
      if (rState.category !== "all" && it.category !== rState.category) return false;
      if (rState.chapter !== "all" && String(it.chapterId) !== String(rState.chapter)) return false;
      return true;
    });
    rState.order = filtered.map((it) => ({
      item: it,
      choices: shuffle([it.answer, ...it.distractors])
    }));
    rState.idx = 0;
    rState.answered = null;
    rState.typedValue = "";
    rState.showHint = false;
  }

  function shuffleCurrentPool() {
    rState.order = shuffle(rState.order).map((entry) => ({
      item: entry.item,
      choices: shuffle([entry.item.answer, ...entry.item.distractors])
    }));
    rState.idx = 0;
    rState.answered = null;
    rState.typedValue = "";
    rState.showHint = false;
    rState.sessionOk = 0;
    rState.sessionTotal = 0;
    rState.combo = 0;
  }

  let currentMount = null;

  function render(container) {
    if (!container) return;
    currentMount = container;
    if (!rState.order.length) buildPool();

    const total = rState.order.length;
    if (rState.idx >= total) rState.idx = 0;
    const entry = rState.order[rState.idx];
    const st = gamify() ? gamify().getState() : { clozeSolvedCount: 0 };

    const toolbar = `
      <div class="card" style="margin-bottom:16px;padding:15px 18px;border-left:4px solid var(--accent);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;font-size:1.06rem;">Điền Từ Khuyết Nhớ Sâu (Active Recall)</h3>
            <p class="muted-sm" style="margin:2px 0 0;">Khắc sâu 40 mốc Pháp lý, Tỷ trọng HĐTN, Tác giả &amp; Cặp khái niệm dễ nhầm nhất trước giờ thi.</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag accent mono">Tích lũy: ${st.clozeSolvedCount || 0} đúng</span>
            ${rState.combo >= 2 ? `<span class="tag warning mono">${ico("flame", 12)} Combo ×${rState.combo}</span>` : ""}
            <span class="tag success mono">Phiên này: ${rState.sessionOk}/${rState.sessionTotal}</span>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="cz-cat" class="form-input" style="width:auto;padding:5px 10px;">
              ${Object.keys(CAT_LABELS).map((k) => `<option value="${k}" ${rState.category === k ? "selected" : ""}>${escHtml(CAT_LABELS[k])}</option>`).join("")}
            </select>
            <select id="cz-ch" class="form-input" style="width:auto;padding:5px 10px;">
              <option value="all" ${rState.chapter === "all" ? "selected" : ""}>Tất cả (5 chương + Phụ lục)</option>
              ${[1, 2, 3, 4, 5].map((c) => `<option value="${c}" ${String(rState.chapter) === String(c) ? "selected" : ""}>Chương ${c}</option>`).join("")}
              <option value="6" ${String(rState.chapter) === "6" ? "selected" : ""}>Phụ lục: Lý luận DH (đề cũ)</option>
            </select>
            <button type="button" class="btn btn-outline btn-sm" id="cz-shuffle">${ico("shuffle", 13)} Trộn ngẫu nhiên</button>
          </div>
          <div class="seg-tabs">
            <button type="button" class="seg-tab ${rState.inputMode === "chips" ? "active" : ""}" data-czmode="chips">${ico("grid", 13)} Chọn nhanh (1–4)</button>
            <button type="button" class="seg-tab ${rState.inputMode === "typing" ? "active" : ""}" data-czmode="typing">${ico("keyboard", 13)} Tự gõ nhớ sâu</button>
          </div>
        </div>
      </div>
    `;

    if (!entry) {
      container.innerHTML = toolbar + `
        <div class="card" style="text-align:center;padding:36px 24px;max-width:560px;margin:0 auto;">
          <h3>Không có câu điền khuyết trong bộ lọc này</h3>
          <button class="btn btn-primary btn-sm" id="cz-reset-f" style="margin-top:10px;">Xem toàn bộ 40 câu</button>
        </div>
      `;
      bindToolbar(container);
      const rf = container.querySelector("#cz-reset-f");
      if (rf) rf.addEventListener("click", () => { rState.category = "all"; rState.chapter = "all"; buildPool(); render(container); });
      return;
    }

    const it = entry.item;
    const ans = rState.answered;
    const blankHtml = ans
      ? `<span class="cloze-blank ${ans.ok ? "ok" : "bad"}">${escHtml(it.answer)}</span>`
      : `<span class="cloze-blank pending">____________</span>`;
    const renderedPrompt = escHtml(it.prompt).replace("___", blankHtml);

    container.innerHTML = toolbar + `
      <div class="card quiz-main-card" style="max-width:1120px;margin:0 auto;">
        <div class="quiz-card-head">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag accent mono">Câu ${rState.idx + 1}/${total}</span>
            <span class="tag">${it.chapterId === 6 ? "Phụ lục Đề cũ" : `Chương ${it.chapterId}`} • Mục ${escHtml(it.secId)}</span>
            <span class="tag warning">${escHtml(CAT_LABELS[it.category] || "Trọng tâm")}</span>
          </div>
          <button type="button" class="btn btn-soft btn-sm" data-peek-ch="${it.chapterId}" data-peek-sec="${escHtml(it.secId)}">
            ${ico("eye", 13)} Xem nhanh ${escHtml(it.secId)}
          </button>
        </div>

        <div class="cloze-stem">${renderedPrompt}</div>

        ${rState.inputMode === "chips" ? `
          <div class="cloze-chips-grid">
            ${entry.choices.map((choice, ci) => {
              let cls = "";
              if (ans) {
                if (choice === it.answer) cls = "correct";
                else if (choice === ans.chosenText) cls = "wrong";
              }
              return `
                <button type="button" class="quiz-option ${cls}" data-cz-pick="${ci}" ${ans ? "disabled" : ""} style="margin-bottom:0;">
                  <span class="opt-key">${ci + 1}</span>
                  <span class="opt-body"><span class="opt-text">${escHtml(choice)}</span></span>
                </button>
              `;
            }).join("")}
          </div>
        ` : `
          <form id="cz-type-form" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:8px;">
            <input type="text" id="cz-type-inp" class="form-input" placeholder="Gõ cụm từ còn thiếu (không bắt buộc gõ dấu đầy đủ)..." value="${escHtml(rState.typedValue)}" ${ans ? "disabled" : ""} autocomplete="off" style="flex:1;min-width:240px;font-size:1.02rem;padding:11px 14px;" />
            ${!ans ? `
              <button type="submit" class="btn btn-primary">${ico("check", 15)} Kiểm tra</button>
              <button type="button" class="btn btn-soft" id="cz-hint-btn">${ico("lightbulb", 15)} Gợi ý chữ đầu</button>
            ` : ""}
          </form>
          ${!ans && rState.showHint ? `
            <div class="muted-sm" style="margin-top:8px;font-size:0.88rem;">
              <strong>Gợi ý:</strong> Cụm đáp án bắt đầu bằng <code class="mono" style="padding:2px 6px;border-radius:6px;background:var(--bg-subtle);color:var(--accent);font-weight:700;">${escHtml(it.answer.slice(0, Math.min(8, Math.ceil(it.answer.length * 0.35))))}…</code> (${it.answer.split(/\s+/).length} từ)
            </div>
          ` : ""}
        `}

        ${ans ? `
          <div class="callout ${ans.ok ? "callout-tip" : "callout-warn"}" style="margin:16px 0 0;">
            <div class="callout-title">
              ${ans.ok ? ico("checkCircle", 16) + " Chính xác! (+5 XP)" : ico("alert", 16) + " Chưa khớp — Cụm từ chuẩn là: “" + escHtml(it.answer) + "”"}
            </div>
            <div>${escHtml(it.note)}</div>
          </div>
        ` : ""}

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="cz-prev">${ico("chevronLeft", 14)} Câu trước</button>
          <span class="muted-sm hide-md" style="font-size:0.82rem;">${rState.inputMode === "chips" ? "Phím tắt: <kbd class='kbd-hint'>1</kbd>–<kbd class='kbd-hint'>4</kbd> chọn • <kbd class='kbd-hint'>Enter</kbd> tiếp" : "Nhấn <kbd class='kbd-hint'>Enter</kbd> để kiểm tra / qua câu tiếp"}</span>
          <button type="button" class="btn ${ans ? "btn-primary" : "btn-outline"} btn-sm" id="cz-next">${rState.idx === total - 1 ? "Hoàn thành &amp; Qua lượt mới" : "Câu tiếp"} ${ico("chevronRight", 14)}</button>
        </div>
      </div>
    `;

    bindToolbar(container);

    container.querySelectorAll("[data-cz-pick]").forEach((b) => b.addEventListener("click", () => {
      if (rState.answered) return;
      const picked = entry.choices[Number(b.dataset.czPick)];
      submitCloze(picked === it.answer, picked, container);
    }));

    const form = container.querySelector("#cz-type-form");
    const inp = container.querySelector("#cz-type-inp");
    if (inp && !ans) {
      setTimeout(() => inp.focus(), 20);
      inp.addEventListener("input", () => { rState.typedValue = inp.value; });
    }
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (rState.answered) return;
        const val = (inp ? inp.value : "").trim();
        if (!val) return;
        submitCloze(isTypedMatch(val, it.answer), val, container);
      });
    }
    const hintBtn = container.querySelector("#cz-hint-btn");
    if (hintBtn) hintBtn.addEventListener("click", () => {
      rState.showHint = true;
      render(container);
    });

    container.querySelector("#cz-prev").addEventListener("click", () => {
      rState.idx = (rState.idx - 1 + total) % total;
      rState.answered = null;
      rState.typedValue = "";
      rState.showHint = false;
      render(container);
    });
    container.querySelector("#cz-next").addEventListener("click", () => {
      if (rState.idx === total - 1 && rState.sessionTotal >= 5 && gamify() && gamify().recordClozeSessionDone) {
        gamify().recordClozeSessionDone(rState.sessionOk, rState.sessionTotal);
        shuffleCurrentPool();
      } else {
        rState.idx = (rState.idx + 1) % total;
        rState.answered = null;
        rState.typedValue = "";
        rState.showHint = false;
      }
      render(container);
    });
  }

  function submitCloze(ok, chosenText, container) {
    rState.answered = { ok, chosenText };
    rState.sessionTotal++;
    if (ok) {
      rState.sessionOk++;
      rState.combo++;
    } else {
      rState.combo = 0;
    }
    if (gamify() && gamify().recordClozeAnswer) {
      gamify().recordClozeAnswer(ok);
    }
    render(container);
  }

  function bindToolbar(container) {
    const catSel = container.querySelector("#cz-cat");
    if (catSel) catSel.addEventListener("change", (e) => {
      rState.category = e.target.value;
      buildPool();
      render(container);
    });
    const chSel = container.querySelector("#cz-ch");
    if (chSel) chSel.addEventListener("change", (e) => {
      rState.chapter = e.target.value;
      buildPool();
      render(container);
    });
    const shuf = container.querySelector("#cz-shuffle");
    if (shuf) shuf.addEventListener("click", () => {
      shuffleCurrentPool();
      render(container);
    });
    container.querySelectorAll("[data-czmode]").forEach((b) => b.addEventListener("click", () => {
      rState.inputMode = b.dataset.czmode;
      rState.answered = null;
      rState.typedValue = "";
      rState.showHint = false;
      render(container);
    }));
  }

  // Keyboard support when Cloze Studio is visible in the DOM
  document.addEventListener("keydown", (e) => {
    if (!currentMount || !document.body.contains(currentMount)) return;
    if (document.getElementById("gdh-kpeek-backdrop") || !document.getElementById("cmd-modal").classList.contains("hidden")) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "SELECT" || tag === "TEXTAREA") return;
    if (tag === "INPUT") {
      if (e.key === "Enter" && rState.answered) {
        const nx = currentMount.querySelector("#cz-next");
        if (nx) { e.preventDefault(); nx.click(); }
      }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (rState.inputMode === "chips" && !rState.answered) {
      const ci = ["1", "2", "3", "4"].indexOf(e.key);
      if (ci !== -1) {
        const btn = currentMount.querySelector(`[data-cz-pick="${ci}"]`);
        if (btn) { e.preventDefault(); btn.click(); }
        return;
      }
    }
    if (e.key === "Enter" && rState.answered) {
      const nx = currentMount.querySelector("#cz-next");
      if (nx) { e.preventDefault(); nx.click(); }
    } else if (e.key === "ArrowRight" && rState.answered) {
      const nx = currentMount.querySelector("#cz-next");
      if (nx) { e.preventDefault(); nx.click(); }
    } else if (e.key === "ArrowLeft") {
      const pv = currentMount.querySelector("#cz-prev");
      if (pv) { e.preventDefault(); pv.click(); }
    }
  });

  window.GDH_RECALL = { render, getCount: () => ITEMS.length };
})();
