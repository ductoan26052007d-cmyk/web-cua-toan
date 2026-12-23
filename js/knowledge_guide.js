/**
 * GDH Studio — Knowledge Locator & Quick Review Modal (Xem lại kiến thức khi làm sai)
 * Maps every MCQ (all 685+ questions across Ch.1–Ch.6) to its exact syllabus section (1.1..6.4),
 * renders an inline "Xem lại kiến thức" panel on wrong answers, and opens an in-place
 * Knowledge Peek modal (or jumps directly to that lesson in Tự học).
 */
(function () {
  "use strict";

  function data() { return window.GDH_DATA || {}; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  // Weighted keyword rules per chapter to pinpoint exact section (1.1..6.4)
  const SECTION_RULES = {
    1: [
      {
        secId: "1.4",
        patterns: [
          [/phát triển nghề nghiệp|oecd|định hướng.*phát triển|rèn luyện.*hiệu quả|tự định hướng bồi dưỡng|sinh hoạt.*tổ.*nhóm chuyên môn|tập huấn.*bồi dưỡng|ứng dụng cntt trong phát triển|không chính thức.*chính thức|chính thức.*không chính thức/i, 10],
          [/góp ý.*lớn tiếng|ngữ điệu đe dọa|tiếp thu trong giao tiếp|ứng xử sư phạm|kiểm soát cảm xúc|dạy sai kiến thức|khen em.*phát hiện|đồng nghiệp góp ý/i, 8]
        ]
      },
      {
        secId: "1.3",
        patterns: [
          [/chuẩn nghề nghiệp|tt 20\/2018|20\/2018|15 tiêu chí|5 tiêu chuẩn|tiêu chí \d+|tiêu chuẩn [1-5]|mức đạt.*khá.*tốt|đạt.*khá.*tốt/i, 12],
          [/5 nhóm năng lực|nhóm năng lực|năng lực nghề nghiệp|nckh sư phạm ứng dụng|nghiên cứu khoa học sư phạm|tự học, tự bồi dưỡng|tìm hiểu và nắm.*đặc điểm hs|năng lực hoạt động xã hội|năng lực tổ chức dạy học/i, 11],
          [/phẩm chất nghề nghiệp|nhân cách.*giáo viên|lòng yêu người|yêu thương học sinh|tình cảm.*trong sáng|thế giới quan khoa học|lập trường.*tư tưởng|trình độ chuẩn đào tạo|chứng chỉ.*nghiệp vụ sư phạm|cử nhân.*sư phạm/i, 10]
        ]
      },
      {
        secId: "1.2",
        patterns: [
          [/tính khoa học|tính nghệ thuật|tính đặc biệt|phi vật chất|5 thành tố|thành tố.*hoạt động sư phạm/i, 11],
          [/công cụ quan trọng nhất|công cụ.*hoạt động sư phạm|sản phẩm.*hoạt động sư phạm|sản phẩm tinh thần|đối tượng.*hoạt động sư phạm|mục đích.*hoạt động sư phạm|môi trường sư phạm|xu-?khôm-?lin-?xki|xukhômlinxki|sai lầm.*hậu quả nặng nề/i, 10],
          [/hoạt động sư phạm là gì|đặc điểm.*hoạt động sư phạm/i, 9]
        ]
      },
      {
        secId: "1.1",
        patterns: [
          [/điều 67|điều 69|điều 70|điều 27|điều 29|điều lệ trường trung học|tt 32\/2020|luật nhà giáo|thỉnh giảng|cử đi học|nguyên lương|phổ cập.*thcs|nhiệm vụ của nhà giáo|quyền của nhà giáo|quyền hạn của giáo viên|tiêu chuẩn chung của giáo viên|nghĩa vụ công dân|tinh thần trách nhiệm.*xung kích/i, 12],
          [/cômenxki|comenius|ngọn đuốc|sợi dây chuyền|đixtecvec|đi tìm chân lí|phạm văn đồng|sáng tạo bậc nhất|anh hùng vô danh|tagore|cả một xã hội|sư phạm.*nghĩa thông thường|khuôn phép.*mẫu mực/i, 11],
          [/vai trò.*giáo viên|vai trò.*nhà giáo dục|lực lượng trực tiếp|lực lượng nòng cốt|chất lượng giáo dục.*quyết định|chức năng của giáo viên|đối với xã hội.*nhà trường|nhận biết – học – dạy|cần giáo dục cho thế hệ trẻ/i, 10]
        ]
      }
    ],
    2: [
      {
        secId: "2.4",
        patterns: [
          [/nguyên lí giáo dục|nguyên lý giáo dục|học đi đôi với hành|lí luận gắn.*thực tiễn|lý luận gắn.*thực tiễn|nhà trường kết hợp.*gia đình|điều 3.*luật|nhân dân, dân tộc, khoa học, hiện đại/i, 12],
          [/mục đích giáo dục|mục tiêu giáo dục|bao hàm|vĩ mô|vi mô|nâng cao dân trí|đào tạo nhân lực|bồi dưỡng nhân tài|chiều rộng|chiều sâu|dân trí.*được hiểu|bình diện xã hội|bình diện cá nhân|thái độ.*tri thức.*kĩ năng|mô hình nhân cách|vừa hồng.*vừa chuyên|ý nghĩa.*xác định mục đích/i, 11],
          [/điều 28|tính theo năm|06 tuổi|6 tuổi|11 tuổi|15 tuổi|cmcn 4\.0|cách mạng công nghiệp 4\.0|chiến lược con người|nguyên tắc phối hợp|3 lực lượng giáo dục|chủ đạo phối hợp.*chủ động/i, 9]
        ]
      },
      {
        secId: "2.3",
        patterns: [
          [/cômenxki|comenius|đầu thế kỉ xvii|thế kỉ 17|tách khỏi triết học|lý luận dạy học vĩ đại|khoa học độc lập|đối tượng nghiên cứu của giáo dục học|phương pháp nghiên cứu|nghiên cứu lý luận|nghiên cứu thực tiễn|ankét|ý kiến chuyên gia|thực nghiệm sư phạm/i, 12],
          [/cơ sở phương pháp luận|cơ sở tự nhiên|triết học mác|sinh lý học|tâm lý học lứa tuổi|6 thành tố|thành tố của hoạt động giáo dục|tiêu chí giáo dục|môi trường.*bên trong|môi trường.*bên ngoài|đặc trưng chung.*riêng biệt|đặc trưng riêng biệt/i, 11],
          [/nghĩa rộng|nghĩa hẹp|giáo dục tổng thể|hoạt động dạy học là|chủ thể.*quá trình giáo dục|tính hai mặt|thành tố.*hđgd|phương pháp giáo dục.*cách thức/i, 10]
        ]
      },
      {
        secId: "2.2",
        patterns: [
          [/chức năng kinh tế|kinh tế – sản xuất|tái sản xuất sức lao động|năng suất lao động|đào tạo lại|xưởng may|nguồn vốn nhân lực/i, 12],
          [/chức năng chính trị|chính trị – tư tưởng|chủ nghĩa mác|tư tưởng hồ chí minh|tuyên truyền.*đường lối|bảo vệ chế độ/i, 12],
          [/chức năng văn hóa|văn hóa – xã hội|bình dân học vụ|xóa mù chữ|bánh chưng|múa dân gian|bảo tồn.*văn hóa|cấu trúc xã hội|thuần nhất|quốc sách hàng đầu|đại hội.*vii|1991/i, 12],
          [/vai trò.*cá nhân|vai trò chủ đạo|đi trước đón đầu|can thiệp.*điều chỉnh|tiền đề.*tự giáo dục|động lực thúc đẩy.*tiến bộ/i, 10]
        ]
      },
      {
        secId: "2.1",
        patterns: [
          [/tính phổ biến|tính vĩnh hằng|tính nhân văn|tính xã hội – lịch sử|tính lịch sử|tính giai cấp|không nhất thành bất biến|5 nền giáo dục|công xã nguyên thủy|chiếm hữu nô lệ|phong kiến|pháp.*nho học|bắc thuộc.*chữ hán|chuyên chính|dân chủ.*nhân đạo/i, 12],
          [/hiện tượng xã hội đặc biệt|hiện tượng xã hội khách quan|bản chất.*giáo dục|truyền thụ và lĩnh hội|kinh nghiệm lịch sử|xã hội hóa con người|xã hội hóa giáo dục|tính kế thừa|rutherford|bohr|hiện tượng tất yếu|ý thức.*ngôn ngữ.*tư duy.*lao động|tự phát|bản sắc dân tộc|4 tính chất cơ bản|chức năng trọng yếu|đặc trưng của giáo dục/i, 11]
        ]
      }
    ],
    3: [
      {
        secId: "3.5",
        patterns: [
          [/5 bước|quy trình.*tình huống|xử lí tình huống|xử lý tình huống|phân tích dữ kiện|biểu đạt vấn đề|nêu giả thuyết|chứng minh giả thuyết|rút ra kết luận sư phạm/i, 13],
          [/vò nát bài|huýt sáo|mất trật tự|nói chuyện riêng|bật khóc|tình huống.*lớp học|ứng xử sư phạm.*lớp/i, 10]
        ]
      },
      {
        secId: "3.4",
        patterns: [
          [/5 phẩm chất|năm phẩm chất|yêu nước.*nhân ái|3 năng lực chung|7 năng lực đặc thù|10 năng lực|5–3–7|năng lực chung|năng lực đặc thù|giao tiếp và hợp tác|tự chủ và tự học|giải quyết vấn đề và sáng tạo|thẩm mĩ/i, 12],
          [/3 nhóm phương pháp|nhóm phương pháp|phương pháp sử dụng ngôn ngữ|thuyết trình.*giảng giải|giảng giải|đàm thoại|đóng vai|tư duy phản biện|giải quyết vấn đề|4 bước.*giải quyết vấn đề|phương pháp thực hành|hợp tác trong nhóm|tổ chức dự án|định hướng sản phẩm|định hướng học sinh|thi đua|khen thưởng|trách phạt|tập thói quen|hình thành hành vi mới|hình thức tổ chức.*hoạt động giáo dục|hình thức tổ chức giáo dục/i, 11],
          [/thông tư 27\/2020|thông tư 22\/2021|tt 27\/2020|tt 22\/2021|đánh giá kết quả.*giáo dục|4 điều kiện|điều kiện tổ chức hoạt động giáo dục|100% giáo viên|xã hội hóa giáo dục/i, 10]
        ]
      },
      {
        secId: "3.3",
        patterns: [
          [/6 nguyên tắc|nguyên tắc.*hoạt động giáo dục|vòng xoáy ốc|tính hệ thống.*liên tục|giáo dục trong tập thể|tôn trọng nhân cách.*yêu cầu hợp lí|phù hợp.*lứa tuổi.*cá nhân|cực đoan hóa|bệnh thành tích|chủ đạo phối hợp.*chủ động phối hợp/i, 12],
          [/4 đặc điểm|đặc điểm của hoạt động giáo dục|đặc trưng riêng biệt|đặc trưng chung|tính mục đích|tính phức hợp|tính phức tạp|tính lâu dài|tính cụ thể|tính biện chứng|tính cá biệt|tính thống nhất biện chứng|bạo lực gia đình|mạng xã hội|thời đại 4\.0|chức năng trội|tính hai mặt|vừa là đối tượng.*chủ thể|đối tượng.*chủ thể|tự giác, chủ động|tương tác biện chứng|mâu thuẫn cơ bản.*quá trình giáo dục|khâu.*chuẩn mực|kết quả của quá trình giáo dục|tác động qua lại/i, 11]
        ]
      },
      {
        secId: "3.2",
        patterns: [
          [/hội đồng trường|hội đồng quản trị|7–15|9–13|nhiệm kỳ 5 năm|hiệu trưởng|phó hiệu trưởng|tổ chuyên môn|tổ văn phòng|2 tuần.*lần|hai tuần một lần|công đoàn|đoàn tncs|đội tntp|hội đồng thi đua khen thưởng|hội đồng kỉ luật|hội đồng kỷ luật|sĩ số|35 học sinh|45 học sinh|ban cán sự|lớp trưởng|lớp phó|2 học kỳ|tổ học sinh|lớp học là tổ chức/i, 12],
          [/chương trình giáo dục phổ thông|chương trình tổng thể|chương trình môn học|kế hoạch giáo dục phổ thông|35 tuần|nghị quyết 29|29-nq\/tw|nghị quyết 88|88\/2014|tt 32\/2018|32\/2018|tự học suốt đời|môn học bắt buộc|truyền thụ kiến thức/i, 11]
        ]
      },
      {
        secId: "3.1",
        patterns: [
          [/hệ thống giáo dục quốc dân|cơ cấu hệ thống|nghĩa rộng.*nghĩa hẹp|yếu tố khách quan|yếu tố chủ quan|điều 4.*luật|chính quy.*thường xuyên|thạc sĩ|tiến sĩ|cao đẳng|giáo dục nghề nghiệp|trung học nghề/i, 12],
          [/123\/2025|luật.*2025|xác nhận.*học bạ|văn bằng.*số|phổ cập mầm non|2 giai đoạn|giáo dục cơ bản|định hướng nghề nghiệp|điều 27|điều 28|điều 29|mục tiêu.*mầm non|mục tiêu.*tiểu học|mục tiêu.*thcs|mục tiêu.*thpt|cơ sở ban đầu|hiểu biết ban đầu.*kĩ thuật|bản lề|lựa chọn nghề nghiệp|giáo dục phổ thông gồm.*cấp|nền móng/i, 11]
        ]
      }
    ],
    4: [
      {
        secId: "4.4",
        patterns: [
          [/môi trường.*an toàn|môi trường vật chất|tâm lí – xã hội|tâm lý – xã hội|uống nước giẻ lau/i, 12],
          [/điều 16|tt 27\/2020|điều 20|tt 22\/2021|thông báo riêng|sửa.*điểm|học bạ|đánh giá.*rèn luyện|nghiệm thu.*bàn giao|ở lại lớp|đề nghị khen thưởng/i, 12],
          [/hoạt động giáo dục toàn diện|nâng cao.*học tập|xây dựng và thực hiện nề nếp|nề nếp, nội quy|phụ đạo.*bồi dưỡng|đổi mới nội quy liên tục|sinh hoạt lớp.*phụ trách chính|phối hợp.*trong nhà trường|phối hợp.*ngoài nhà trường|phối hợp.*gvbm|phối hợp.*gia đình|giám thị|bảo vệ.*thư viện.*y tế|ban đại diện cha mẹ|phẩm chất hàng đầu|yêu thương học sinh|lời nói đi đôi.*việc làm|lối sống giản dị/i, 10]
        ]
      },
      {
        secId: "4.3",
        patterns: [
          [/tập thể học sinh|cộng đồng xã hội đặc biệt|4 đặc trưng|đặc trưng.*tập thể|tiêu chí chung|3 giai đoạn|giai đoạn 1|giai đoạn 2|giai đoạn 3|phân hóa.*3 nhóm|nhóm cá biệt|hạt nhân nòng cốt|đầy đủ ý nghĩa.*giáo dục học/i, 12],
          [/dư luận.*tập thể|kỉ luật tích cực|kỷ luật tích cực|đặt trên quyền lợi cá nhân|thái độ văn minh|macarencô|trách phạt.*tập thể|mục tiêu ngắn hạn|mục tiêu dài hạn|chiếu lệ|ban cán sự lớp|bầu chọn.*dân chủ|mạng lưới tự quản|truyền thống.*tập thể|chức năng giáo dục.*tập thể/i, 11]
        ]
      },
      {
        secId: "4.2",
        patterns: [
          [/6 bước|thứ tự.*kế hoạch|kế hoạch chủ nhiệm|kế hoạch giáo dục.*lớp|tính toàn diện|tính cụ thể|tính trọng tâm|5 căn cứ|căn cứ.*kế hoạch|hiệu trưởng phê duyệt/i, 12],
          [/tìm hiểu.*học sinh|tìm hiểu tập thể|tìm hiểu nguyên nhân|5 cách thức|hồ sơ học sinh|lí lịch.*học bạ.*sổ liên lạc|đơn xin chuyển lớp|sản phẩm hoạt động|phiếu khảo sát|trò chuyện tâm tình|tình huống nhân tạo|công việc đầu tiên|thường xuyên, liên tục suốt năm học|nhận công tác chủ nhiệm|hòa nhập.*mục tiêu|mục tiêu.*hòa nhập/i, 12]
        ]
      },
      {
        secId: "4.1",
        patterns: [
          [/4 chức năng|chức năng đặc trưng|chức năng đầu tiên|cố vấn.*tự quản|không làm thay|khoán trắng|cầu nối|đại diện.*nhà trường|đại diện.*học sinh|truyền đạt chủ trương|bảo vệ quyền lợi|quán net|lớp 12a4|thầy g|xin đổi giáo viên|một giáo viên chủ nhiệm|4 nhiệm vụ|tài chính lớp|quản lí và giáo dục.*biện chứng/i, 12],
          [/vai trò.*gvcn|vai trò.*giáo viên chủ nhiệm|nhiệm vụ.*giáo viên chủ nhiệm|vị trí.*gvcn|quản lí.*giáo dục toàn diện.*lớp|quản lí và giáo dục toàn diện/i, 10]
        ]
      }
    ],
    5: [
      {
        secId: "5.5",
        patterns: [
          [/quy trình thiết kế.*chủ đề|thiết kế kế hoạch.*chủ đề|5 bước thiết kế|xác định chủ đề, mục tiêu|thiết kế tiến trình|chuẩn bị tổ chức chủ đề|điều kiện tổ chức.*trải nghiệm|sự đồng thuận.*lực lượng xã hội/i, 13]
        ]
      },
      {
        secId: "5.4",
        patterns: [
          [/đánh giá.*hđtn|kiểm tra.*đánh giá|mục đích.*đánh giá|hạn chế bớt|công cụ đánh giá|phương pháp quan sát|trao đổi ý kiến|đánh giá sản phẩm|trắc nghiệm|phiếu ghi chép|bảng khảo sát|hồ sơ học tập|hồ sơ hoạt động|portfolio|kwlh|thang đo|bảng kiểm|phương tiện minh chứng|tự chọn sản phẩm|viết cảm nghĩ/i, 12],
          [/động từ|thang bloom|cấp độ nhận thức|nhận biết|thông hiểu|vận dụng|kể được|miêu tả được|đánh giá được|thiết kế mục tiêu|sự thụ động/i, 11]
        ]
      },
      {
        secId: "5.3",
        patterns: [
          [/4 loại hình|loại hình tổ chức|bắt buộc|tự chọn|sinh hoạt dưới cờ|sinh hoạt lớp|tổng kết hành chính|đầu tuần.*cuối tuần|trong.*ngoài lớp|hđgd theo chủ đề|theo chủ đề|thường xuyên.*định k[ìỳ]|3–4 tuần|1–2 hoạt động|câu lạc bộ|ngoài giờ.*chính khóa|năng khiếu đặc biệt/i, 12],
          [/4 nhóm phương thức|phương thức tổ chức|khám phá|thể nghiệm.*tương tác|cống hiến|nghiên cứu|diễn đàn|sân khấu tương tác|tọa đàm|tình nguyện|lao động công ích|tổ chức dự án|trò chơi|hợp tác trong nhóm|3 bước|kết nối kinh nghiệm/i, 12]
        ]
      },
      {
        secId: "5.2",
        patterns: [
          [/tỷ trọng|tỉ trọng|%|60%|40%|30%|25%|20%|15%|10%|63 tiết|42 tiết|31–32|26 tiết|21 tiết|16 tiết|10–11|quy đổi.*tiết|525 tiết|315 tiết/i, 12],
          [/4 mạch nội dung|mạch nội dung|10 tiểu nội dung|tiểu nội dung|hướng vào bản thân|hướng đến bản thân|hướng đến xã hội|hướng đến tự nhiên|hướng nghiệp|chăm sóc.*gia đình|xây dựng nhà trường|cảnh quan thiên nhiên|bảo vệ môi trường|thu hút.*bạn|tư duy phản biện|rèn luyện phẩm chất.*nghề nghiệp|khám phá bản thân/i, 11]
        ]
      },
      {
        secId: "5.1",
        patterns: [
          [/105 tiết|3 tiết\/tuần|35 tuần|hđngll|2006|như một môn học|chức năng trội|giá trị chuẩn mực|kĩ năng sống|định hướng, tổ chức, thiết kế|cầm tay chỉ việc|3 năng lực đặc thù|thích ứng với cuộc sống|thiết kế và tổ chức hoạt động|định hướng nghề nghiệp|tên gọi.*tiểu học|không có.*tiểu học|mục tiêu.*thcs|mục tiêu.*thpt|tổ chức công việc.*khoa học|tổ chức cuộc sống|chất lượng việc làm|vòng xoáy ốc|tham gia hoạt động trải nghiệm/i, 11]
        ]
      }
    ],
    6: [
      {
        secId: "6.4",
        patterns: [
          [/phương pháp dạy học|ppdh|thuyết trình|giảng thuật|giảng giải|giảng diễn|đàm thoại|vấn đáp|trực quan|luyện tập|ôn tập|thảo luận nhóm|quan sát|điều khiển học|4 tính chất.*ppdh|tính hiệu quả|đổi mới ppdh|lấy.*học sinh làm trung tâm|lên lớp|lớp – bài|cômenxki.*phát minh/i, 12],
          [/kiểm tra.*đánh giá|khách quan|toàn diện|hệ thống|công khai|tự luận|trắc nghiệm khách quan|tnkq|điền thế|cặp đôi|nhiều lựa chọn|đúng – sai|ý nghĩa quan trọng nhất đối với.*học sinh/i, 12]
        ]
      },
      {
        secId: "6.3",
        patterns: [
          [/nguyên tắc dạy học|dạy chữ.*dạy người|tính khoa học và tính giáo dục|lý luận.*thực tiễn|cái cụ thể.*cái trừu tượng|vừa sức chung.*vừa sức riêng|thầy sơn|vùng phát triển gần|tính vững chắc.*tính mềm dẻo|vai trò chủ đạo.*tích cực.*hs|cômenxki.*nguyên tắc/i, 12],
          [/4 thành phần.*nội dung|thành phần.*nội dung dạy học|nội dung dạy học|tri thức khoa học|kỹ năng.*kỹ xảo|kinh nghiệm.*sáng tạo|chuẩn mực.*thái độ|kế hoạch dạy học|chương trình dạy học|sách giáo khoa|soạn giáo án|nguyên tắc khả thi|toàn diện, cân đối/i, 12]
        ]
      },
      {
        secId: "6.2",
        patterns: [
          [/bản chất.*quá trình dạy học|nhận thức độc đáo|khám phá lại|quy luật cơ bản|thống nhất biện chứng giữa dạy và học|mối quan hệ.*quá trình dạy học|3 nhiệm vụ|nhiệm vụ dạy học|nhiệm vụ gì của dạy học|giáo dưỡng|phát triển.*điều kiện|cơ sở tư tưởng.*động cơ|thế giới quan và phẩm chất đạo đức/i, 12],
          [/động lực.*quá trình dạy học|mâu thuẫn bên trong|mâu thuẫn bên ngoài|lôgíc.*quá trình dạy học|lôgíc môn học|5 khâu|khâu.*quá trình dạy học|thông tin ngược|kích thích thái độ|tình huống có vấn đề|tri giác.*biểu tượng|ghi nhớ có chủ định|phẩm chất.*trí tuệ|tính linh hoạt|tính độc lập|tính định hướng|bề rộng/i, 12]
        ]
      },
      {
        secId: "6.1",
        patterns: [
          [/phát triển nhân cách|xem là một nhân cách|3 phương diện|phương diện.*nhân cách|nhận thức, tình cảm, ý chí|thể chất.*tâm lý.*xã hội|mầm non|chủ thể.*hoạt động và giao lưu|4 yếu tố|di truyền|tiền đề|tư chất|môi trường|điều kiện|ở chọn nơi|hoạt động cá nhân|quyết định trực tiếp|giáo dục.*chủ đạo|thuyết tiền định|song sinh|cấu trúc.*tài|năng khiếu|tài năng|thiên tài/i, 12]
        ]
      }
    ]
  };

  function allChapters() {
    return (data().chapters || []).concat(data().bonusChapters || []);
  }

  function resolveSection(q) {
    const chapters = allChapters();
    const ch = chapters.find((c) => Number(c.id) === Number(q && q.chapterId)) || chapters[0];
    if (!ch || !ch.sections || !ch.sections.length) return null;

    // 1. Explicit sectionId or "(Mục X.Y)" tag inside source
    let targetId = q && q.sectionId ? String(q.sectionId) : "";
    if (!targetId && q && q.source) {
      const m = String(q.source).match(/Mục\s+(\d+\.\d+)/i);
      if (m) targetId = m[1];
    }
    if (targetId) {
      const idx = ch.sections.findIndex((s) => s.id === targetId);
      if (idx !== -1) return { ch, sec: ch.sections[idx], secIdx: idx };
    }

    // 2. Weighted keyword matching across question, explanation, tip & source
    const hay = [
      q && q.questionHtml,
      q && q.explanationHtml,
      q && q.tip,
      q && q.source
    ].filter(Boolean).join(" ").replace(/<[^>]+>/g, " ");

    const rules = SECTION_RULES[Number(ch.id)] || [];
    let bestSecId = ch.sections[0].id;
    let bestScore = -1;

    rules.forEach((rule) => {
      let score = 0;
      rule.patterns.forEach(([re, weight]) => {
        if (re.test(hay)) score += weight;
      });
      if (score > bestScore) {
        bestScore = score;
        bestSecId = rule.secId;
      }
    });

    const secIdx = Math.max(0, ch.sections.findIndex((s) => s.id === bestSecId));
    return { ch, sec: ch.sections[secIdx], secIdx };
  }

  // Render inline "Xem lại kiến thức" block right below a wrong answer's explanation
  function renderReviewBoxHtml(q) {
    const loc = resolveSection(q);
    if (!loc) return "";
    const { ch, sec, secIdx } = loc;
    const ss = (data().selfStudy && data().selfStudy[sec.id]) || {};
    const takeaways = Array.isArray(ss.takeaways) ? ss.takeaways.slice(0, 2) : [];
    const cleanTitle = sec.title.replace(/^\d+\.\d+\.\s*/, "");

    return `
      <div class="gdh-review-box">
        <div class="gdh-review-top">
          <div style="min-width:0;flex:1;">
            <div class="gdh-review-kicker">${ico("book", 14)} Xem lại kiến thức liên quan</div>
            <div class="gdh-review-loc"><strong>${escHtml(ch.code)}:</strong> ${escHtml(ch.shortTitle || ch.title)} <span style="opacity:0.55;margin:0 4px;">→</span> <strong>Mục ${escHtml(sec.id)}:</strong> ${escHtml(cleanTitle)}</div>
          </div>
          <div class="gdh-review-actions">
            <button type="button" class="btn btn-soft btn-sm" data-peek-ch="${ch.id}" data-peek-sec="${escHtml(sec.id)}">${ico("eye", 14)} Xem nhanh ${escHtml(sec.id)}</button>
            <button type="button" class="btn btn-outline btn-sm" data-goto-ch="${ch.id}" data-goto-sec-idx="${secIdx}">${ico("arrowRight", 14)} Mở bài học</button>
          </div>
        </div>
        ${takeaways.length ? `
          <ul class="gdh-review-points">
            ${takeaways.map((t) => `<li>${t}</li>`).join("")}
          </ul>
        ` : ""}
      </div>
    `;
  }

  // Open an in-place Knowledge Peek modal without losing quiz/exam state
  function openPeekModal(chId, secId) {
    const chapters = allChapters();
    const ch = chapters.find((c) => Number(c.id) === Number(chId));
    if (!ch) return;
    const secIdx = Math.max(0, (ch.sections || []).findIndex((s) => s.id === String(secId)));
    const sec = (ch.sections || [])[secIdx];
    if (!sec) return;
    const ss = (data().selfStudy && data().selfStudy[sec.id]) || {};

    // Remove existing modal if any
    const prev = document.getElementById("gdh-kpeek-backdrop");
    if (prev) prev.remove();

    const backdrop = document.createElement("div");
    backdrop.id = "gdh-kpeek-backdrop";
    backdrop.className = "kpeek-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", `Xem lại kiến thức mục ${sec.id}`);

    backdrop.innerHTML = `
      <div class="kpeek-modal">
        <div class="kpeek-head">
          <div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
              <span class="tag accent mono">${escHtml(ch.code)} • Mục ${escHtml(sec.id)}</span>
              <span class="muted-sm" style="font-size:0.8rem;">${escHtml(ch.title)}</span>
            </div>
            <h3 style="margin:0;font-size:1.22rem;">${escHtml(sec.title)}</h3>
          </div>
          <button type="button" class="icon-btn" id="kpeek-close" aria-label="Đóng">${ico("x", 18)}</button>
        </div>

        <div class="kpeek-body">
          ${ss.intuition ? `
            <div class="callout callout-tip" style="margin:0 0 14px;">
              <div class="callout-title">${ico("lightbulb", 15)} Hiểu nhanh bản chất</div>
              <div>${ss.intuition}</div>
            </div>
          ` : ""}

          <div class="editorial-prose" style="font-size:1rem;">${sec.contentHtml || ""}</div>

          ${(sec.concepts && sec.concepts.length) ? `
            <div style="margin-top:16px;">
              <div style="font-weight:800;font-size:0.86rem;text-transform:uppercase;letter-spacing:0.04em;color:var(--text-secondary);margin-bottom:8px;">Điểm chốt cần nhớ</div>
              <div class="grid-2" style="gap:10px;">
                ${sec.concepts.map((c) => `
                  <div class="card-subtle" style="padding:12px 14px;">
                    <div style="font-weight:700;font-size:0.88rem;color:var(--accent);margin-bottom:3px;">${c.title}</div>
                    <div style="font-size:0.88rem;line-height:1.5;">${c.body}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          ${sec.workedExample ? `
            <div class="card-subtle" style="margin-top:16px;padding:14px 16px;border-left:3px solid var(--success);">
              <div style="font-weight:700;font-size:0.9rem;color:var(--success);margin-bottom:6px;">Ví dụ phân biệt: ${sec.workedExample.title}</div>
              <p style="margin:0 0 8px;font-size:0.92rem;"><strong>Đề:</strong> ${sec.workedExample.problem}</p>
              <div style="font-size:0.9rem;"><strong>Chốt:</strong> ${sec.workedExample.answer}</div>
            </div>
          ` : ""}
        </div>

        <div class="kpeek-foot">
          <span class="muted-sm" style="font-size:0.82rem;">Đóng cửa sổ này để làm tiếp ngay — tiến độ làm bài vẫn được giữ nguyên.</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="kpeek-open-lesson">${ico("book", 14)} Học đầy đủ bài ${escHtml(sec.id)}</button>
            <button type="button" class="btn btn-primary btn-sm" id="kpeek-done">${ico("check", 14)} Đã hiểu, làm tiếp</button>
          </div>
        </div>
      </div>
    `;

    const close = () => {
      document.removeEventListener("keydown", onEsc);
      backdrop.remove();
    };
    const onEsc = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onEsc);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    backdrop.querySelector("#kpeek-close").addEventListener("click", close);
    backdrop.querySelector("#kpeek-done").addEventListener("click", close);
    backdrop.querySelector("#kpeek-open-lesson").addEventListener("click", () => {
      close();
      if (window.GDH_NAVIGATE) {
        window.GDH_NAVIGATE("theory", {
          chapterId: Number(chId),
          theorySubTab: "lessons",
          selfStudyScreen: "lesson",
          sectionIdx: secIdx
        });
      }
    });

    document.body.appendChild(backdrop);
  }

  // Render compact Star Bookmark button for any quiz card across all views
  function renderBookmarkBtnHtml(qId, compact) {
    const starred = !!(window.GDH_GAMIFICATION && window.GDH_GAMIFICATION.isQuizBookmarked && window.GDH_GAMIFICATION.isQuizBookmarked(qId));
    return `<button type="button" class="gdh-star-btn ${starred ? "is-starred" : ""} ${compact ? "compact" : ""}" data-bookmark-qid="${escHtml(qId)}" aria-pressed="${starred ? "true" : "false"}" title="${starred ? "Bỏ đánh dấu Sao" : "Đánh dấu Sao để ôn kỹ câu này (Phím S)"}">${ico(starred ? "starFill" : "star", 14)}<span>${starred ? "Đã lưu" : "Lưu sao"}</span></button>`;
  }

  // Global delegated click handler so every [data-peek-sec], [data-goto-ch] and [data-bookmark-qid] button works across all views
  document.addEventListener("click", (e) => {
    const starBtn = e.target.closest("[data-bookmark-qid]");
    if (starBtn && window.GDH_GAMIFICATION && window.GDH_GAMIFICATION.toggleQuizBookmark) {
      e.preventDefault();
      e.stopPropagation();
      const qid = starBtn.dataset.bookmarkQid;
      const nowStarred = window.GDH_GAMIFICATION.toggleQuizBookmark(qid);
      document.querySelectorAll(`[data-bookmark-qid="${CSS && CSS.escape ? CSS.escape(qid) : qid}"]`).forEach((btn) => {
        btn.classList.toggle("is-starred", nowStarred);
        btn.setAttribute("aria-pressed", nowStarred ? "true" : "false");
        btn.setAttribute("title", nowStarred ? "Bỏ đánh dấu Sao" : "Đánh dấu Sao để ôn kỹ câu này (Phím S)");
        btn.innerHTML = `${ico(nowStarred ? "starFill" : "star", 14)}<span>${nowStarred ? "Đã lưu" : "Lưu sao"}</span>`;
      });
      window.dispatchEvent(new CustomEvent("gdh:bookmark-changed", { detail: { qid, starred: nowStarred } }));
      return;
    }
    const peekBtn = e.target.closest("[data-peek-sec]");
    if (peekBtn) {
      e.preventDefault();
      openPeekModal(Number(peekBtn.dataset.peekCh), peekBtn.dataset.peekSec);
      return;
    }
    const gotoBtn = e.target.closest("[data-goto-ch][data-goto-sec-idx]");
    if (gotoBtn) {
      e.preventDefault();
      if (window.GDH_NAVIGATE) {
        window.GDH_NAVIGATE("theory", {
          chapterId: Number(gotoBtn.dataset.gotoCh),
          theorySubTab: "lessons",
          selfStudyScreen: "lesson",
          sectionIdx: Number(gotoBtn.dataset.gotoSecIdx)
        });
      }
    }
  });

  window.GDH_KNOWLEDGE = { resolveSection, renderReviewBoxHtml, renderBookmarkBtnHtml, openPeekModal };
})();
