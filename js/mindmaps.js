/**
 * GDH Studio — Interactive Radial Mind Maps ("Sơ đồ tư duy tổng kết cuối mỗi chương")
 * True organic curved-branch radial SVG layout (left/right balanced) for Chapters 1–6.
 * Supports: focus-on-branch click, recall-mode collapse/expand, fullscreen lightbox & theme awareness.
 * 100% offline, zero CORS, classic script compatible with file://.
 */
(function () {
  "use strict";

  const CH_COLOR = {
    1: "#2563eb",
    2: "#7c3aed",
    3: "#0891b2",
    4: "#059669",
    5: "#d97706",
    6: "#e11d48"
  };

  function tint(hex, alpha) {
    const h = hex.replace("#", "");
    return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${alpha})`;
  }

  function esc(s) {
    return String(s).replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);)/gi, "&amp;");
  }

  /* 6 Comprehensive Chapter Mind Maps (Balanced Left / Right Radial Branches) */
  const MAPS = {
    1: {
      center: ["CHƯƠNG 1", "Nhập môn", "Nghề giáo"],
      left: [
        {
          id: "1-b1", color: "#2563eb", title: "Vai trò & Pháp lý",
          leaves: ["XH: lực lượng trực tiếp", "Trường: nòng cốt (chủ đạo)", "Luật GD 2019 • TT 32/2020"],
          note: "Chú ý bẫy tráo 1 từ trong Luật: “nghĩa vụ công dân” (≠ pháp lý), “tinh thần trách nhiệm” (≠ xung kích), “chuyên môn đào tạo” (≠ của bản thân)."
        },
        {
          id: "1-b2", color: "#7c3aed", title: "4 Danh ngôn tủ",
          leaves: ["Cômenxki: sợi dây chuyền", "Đixtecvec: dạy đi tìm chân lí", "Phạm Văn Đồng: sáng tạo bậc nhất", "Bác Hồ: anh hùng vô danh • Tagore: XH"],
          note: "Mẹo 1 giây: cứ bắt đúng 1 từ khóa vàng cho từng tác giả để không nhầm câu trích dẫn."
        },
        {
          id: "1-b3", color: "#0891b2", title: "Rèn luyện suốt đời",
          leaves: ["Tự đánh giá theo Chuẩn NNGV", "Sinh hoạt tổ chuyên môn ★", "Tập huấn, kết nối & CNTT"],
          note: "Loại trừ nhanh: xem thời sự TV hay làm công ích không phải định hướng chuyên biệt phát triển nghề nghiệp GV."
        }
      ],
      right: [
        {
          id: "1-b4", color: "#e11d48", title: "Đặc điểm HĐSP",
          leaves: ["Lao động phi vật chất", "Khoa học (tri thức hệ thống)", "Nghệ thuật (ứng xử khéo léo)"],
          note: "Tình huống nhấn mạnh thiết kế quy trình dựa trên TLH/GDH → Khoa học; nhấn mạnh linh hoạt ứng xử → Nghệ thuật."
        },
        {
          id: "1-b5", color: "#059669", title: "5 Thành tố đặc trưng",
          leaves: ["Mục đích: nhân cách toàn diện", "Đối tượng: con người (đang PT)", "Công cụ ★: nhân cách GV", "SP: nhân cách HS • MT sư phạm"],
          note: "Câu tủ Chương 1: Công cụ quan trọng nhất là nhân cách GV; sản phẩm quý giá nhất là nhân cách toàn diện của người học."
        },
        {
          id: "1-b6", color: "#d97706", title: "Nhân cách & TT 20/2018",
          leaves: ["Phẩm chất: lòng yêu người nhất", "5 NL (bẫy: NCKH sư phạm ứng dụng)", "Chuẩn: 5 tiêu chuẩn • 15 tiêu chí", "Đánh giá: Đạt • Khá • Tốt"],
          note: "Bẫy kinh điển: GV phổ thông cần năng lực “NCKH sư phạm ứng dụng”, không phải NCKH tự nhiên/xã hội thuần túy."
        }
      ]
    },

    2: {
      center: ["CHƯƠNG 2", "Những vấn đề", "chung của GDH"],
      left: [
        {
          id: "2-b1", color: "#7c3aed", title: "Bản chất & 4 Tính chất",
          leaves: ["Bản chất: XH hóa con người", "Phổ biến & vĩnh hằng (mọi thời)", "Nhân văn • XH–lịch sử (5 nền GD)", "Giai cấp ★ (áp đặt, cai trị)"],
          note: "Thấy từ khóa “cai trị / ép học chữ Hán, Pháp / công cụ chuyên chính” → chọn ngay Tính giai cấp!"
        },
        {
          id: "2-b2", color: "#d97706", title: "3 Chức năng xã hội",
          leaves: ["KT–SX: nhân lực, năng suất", "CT–TT: Mác–Lênin, TT HCM", "VH–XH: dân trí, văn hóa, 1945"],
          note: "Đối với cá nhân, giáo dục giữ vai trò CHỦ ĐẠO (không phải tiền đề = di truyền hay điều kiện = môi trường)."
        },
        {
          id: "2-b3", color: "#059669", title: "GDH là một khoa học",
          leaves: ["Tách khỏi Triết học (TK XVII)", "Ông tổ: J.A. Cômenxki", "PPL: Triết • TN: Sinh lý • UD: TLH"],
          note: "Đại hội VII (1991) xác định giáo dục là “Quốc sách hàng đầu”."
        }
      ],
      right: [
        {
          id: "2-b4", color: "#2563eb", title: "Nghĩa rộng & 6 Thành tố",
          leaves: ["Rộng ⊃ Dạy học + Nghĩa hẹp", "Chủ thể • Đối tượng • Mục đích", "Nội dung • HT–PP–PT • Kết quả", "Bẫy: “Tiêu chí GD” ≠ thành tố!"],
          note: "Phân biệt: Dạy học trội về tri thức KH, KN, KX; GD nghĩa hẹp trội về phẩm chất, thái độ, thói quen đạo đức."
        },
        {
          id: "2-b5", color: "#e11d48", title: "Mục đích ⊃ Mục tiêu",
          leaves: ["MĐ (vĩ mô) bao hàm MT (vi mô)", "Rộng: Nâng cao Dân trí", "Kinh tế: Đào tạo Nhân lực", "Sâu: Bồi dưỡng Nhân tài"],
          note: "Bẫy: “Giáo dục phẩm chất” thuộc bình diện CÁ NHÂN, không phải bình diện xã hội. Định nghĩa dân trí luôn có “trong từng thời kỳ lịch sử nhất định”."
        },
        {
          id: "2-b6", color: "#0891b2", title: "Nguyên lí & Đổi mới",
          leaves: ["Học đi đôi với hành (thao tác)", "Lí luận gắn thực tiễn (lí giải)", "Nhà trường + Gia đình + Xã hội", "NQ 29 (04/11/2013) • NQ 88/2014"],
          note: "NQ 88/2014/QH13 (không phải 2013!): chuyển từ nặng “truyền thụ kiến thức” sang phát triển toàn diện phẩm chất, năng lực."
        }
      ]
    },

    3: {
      center: ["CHƯƠNG 3", "HĐGD ở trường", "phổ thông"],
      left: [
        {
          id: "3-b1", color: "#0891b2", title: "Hệ thống GD & 3 Cấp",
          leaves: ["Chính quy & Thường xuyên (Đ4)", "ThS: 1–2 năm • Thực học: 35 tuần", "TH: cơ sở ban đầu (5n)", "THCS: kĩ thuật/HN • THPT: bản lề"],
          note: "Cập nhật Luật sửa đổi 123/2025/QH15: thêm trung học nghề, xác nhận học bạ THCS. Tiểu học không có chữ “và hướng nghiệp” ở HĐTN."
        },
        {
          id: "3-b2", color: "#7c3aed", title: "Cơ cấu nhà trường",
          leaves: ["HĐ trường: lẻ 7–15 (TT 32/2020)", "Hiệu trưởng: trách nhiệm cao nhất", "Tổ CM (dạy/ngoại khóa) • Tổ VP", "GV: Công đoàn • HS: Đoàn / Đội"],
          note: "Hội đồng thi đua khen thưởng lập vào đầu năm học. Tài liệu K49 cũ ghi 9–13 người, hiện hành Điều 10 TT 32/2020 là số lẻ 7–15."
        },
        {
          id: "3-b3", color: "#059669", title: "4 Đặc điểm & 6 NT",
          leaves: ["Đặc điểm: MĐ, Phức hợp, Cá biệt", "NT1–3: MĐ • Thực tiễn • Tập thể", "NT4–5: Tôn trọng+YC • Lứa tuổi", "NT6: Hệ thống, liên tục (xoáy ốc)"],
          note: "HS vừa là đối tượng vừa là chủ thể! Macarencô nhắc giáo dục trong và bằng tập thể nhưng không cực đoan."
        }
      ],
      right: [
        {
          id: "3-b4", color: "#2563eb", title: "Mục tiêu CT 2018 (5–3–7)",
          leaves: ["5 PC: Yêu, Nhân, Chăm, Trung, Trách", "3 NLC: Tự chủ, GT–HT, GQVĐ", "7 NLĐT: Ngôn, Toán, KH, CN, Tin..."],
          note: "Bẫy nguyên văn: phải ghi “Giao tiếp và hợp tác” (không phải “làm việc nhóm”), dùng đúng 5 phẩm chất chuẩn TT 32/2018."
        },
        {
          id: "3-b5", color: "#d97706", title: "Phương pháp & Đánh giá",
          leaves: ["Ngôn ngữ: Thuyết trình, Đàm thoại", "Trải nghiệm: GQVĐ (4b), Dự án", "Không trách phạt tập thể HS!", "TH: TT 27/2020 • THCS/PT: TT 22/2021"],
          note: "Muốn phát triển tư duy phản biện → Đàm thoại. Muốn tạo sản phẩm thực tế kết hợp LT–TH → Tổ chức dự án."
        },
        {
          id: "3-b6", color: "#e11d48", title: "5 Bước xử lí tình huống",
          leaves: ["B1: Phân tích dữ kiện", "B2: Biểu đạt vấn đề cốt lõi", "B3: Giả thuyết & chọn tối ưu", "B4: Chứng minh • B5: Kết luận SP"],
          note: "Nguyên tắc vàng: Bình tĩnh → Tìm nguyên nhân trước → Không làm mất mặt HS trước lớp → Tôn trọng + yêu cầu hợp lí."
        }
      ]
    },

    4: {
      center: ["CHƯƠNG 4", "Công tác", "Chủ nhiệm lớp"],
      left: [
        {
          id: "4-b1", color: "#059669", title: "4 Chức năng GVCN",
          leaves: ["Đầu tiên: quản lí – GD toàn diện", "Đặc trưng ★: cố vấn tự quản", "Cầu nối: Tập thể HS ↔ BGH", "Phối hợp ngoài: GĐ & cộng đồng"],
          note: "Rất hay hỏi phân biệt: ĐẦU TIÊN = quản lí–GD toàn diện; ĐẶC TRƯNG = cố vấn tự quản. GVCN không làm thay, không khoán trắng."
        },
        {
          id: "4-b2", color: "#0891b2", title: "Tìm hiểu HS (5 cách)",
          leaves: ["Hồ sơ: lí lịch, học bạ, sổ LL", "Trò chuyện tâm tình • Quan sát", "Sản phẩm HĐ • Phiếu khảo sát", "Bẫy: đơn chuyển lớp ≠ tìm hiểu!"],
          note: "Đây là công việc ĐẦU TIÊN khi nhận lớp mới và phải thực hiện thường xuyên suốt năm học."
        },
        {
          id: "4-b3", color: "#2563eb", title: "Kế hoạch 6 bước",
          leaves: ["P–M: Phân tích → Mục tiêu", "N–B: Nội dung → Biện pháp", "P–Đ: Phân công → Định hướng KT", "3 tính chất: TD • Cụ thể • TT"],
          note: "Đề rất hay đảo thứ tự Mục tiêu/Nội dung hoặc Nội dung/Biện pháp — nhớ thần chú P–M–N–B–P–Đ!"
        }
      ],
      right: [
        {
          id: "4-b4", color: "#d97706", title: "Tập thể HS & 4 ĐT",
          leaves: ["Cộng đồng XH đặc biệt", "Mục đích • Hoạt động chung", "Quan hệ phức hợp • Tự quản", "Bẫy: “tiêu chí chung” ≠ đặc trưng"],
          note: "Chức năng quan trọng nhất của tập thể là chức năng giáo dục. Ban cán sự lớp là lực lượng hỗ trợ GVCN đắc lực nhất (bầu dân chủ)."
        },
        {
          id: "4-b5", color: "#e11d48", title: "3 Giai đoạn phát triển",
          leaves: ["GĐ1: Rời rạc (GV trực tiếp)", "GĐ2: Phân hóa 3 nhóm (dựa tích cực)", "GĐ3 ★: Dư luận tập thể lành mạnh", "GV giai đoạn 3 chỉ định hướng"],
          note: "Yếu tố điều chỉnh hành vi mạnh nhất trong tập thể là DƯ LUẬN TẬP THỂ lành mạnh."
        },
        {
          id: "4-b6", color: "#7c3aed", title: "Môi trường & Đánh giá",
          leaves: ["2 MT: Vật chất + Tâm lí–XH", "Giữ nề nếp ổn định (≠ đổi liên tục)", "TH: Điều 16 TT 27/2020", "THCS/PT: Điều 20 TT 22/2021"],
          note: "GVCN đánh giá kết quả rèn luyện từng học kì và cả năm học (không tự ý giữ tài chính lớp!)."
        }
      ]
    },

    5: {
      center: ["CHƯƠNG 5", "Hoạt động", "trải nghiệm"],
      left: [
        {
          id: "5-b1", color: "#d97706", title: "Bản chất & Điểm mới",
          leaves: ["Bắt buộc như 1 môn học (2018)", "105 tiết/năm (3t × 35 tuần)", "Trội: giá trị chuẩn mực & KNS", "GV: định hướng, tổ chức, thiết kế"],
          note: "Tên gọi chuẩn: Tiểu học chỉ gọi là “Hoạt động trải nghiệm”; THCS/THPT gọi “Hoạt động trải nghiệm, hướng nghiệp”."
        },
        {
          id: "5-b2", color: "#2563eb", title: "4 Mạch & Tỷ trọng %",
          leaves: ["Bản thân: 60 → 40 → 30%", "Xã hội: 20 → 25 → 25% (GĐ!)", "Tự nhiên: 10 → 15 → 15%", "Hướng nghiệp: 10 → 20 → 30%"],
          note: "Mọi cột đều tổng 100%! Nhớ 2 bẫy cực độc: “chăm sóc gia đình” = Xã hội; “khám phá bản thân” = Bản thân (không phải Hướng nghiệp)."
        }
      ],
      right: [
        {
          id: "5-b3", color: "#059669", title: "4 Loại hình tổ chức",
          leaves: ["BB1: Sinh hoạt dưới cờ", "BB2: Chủ đề (TX & Định kỳ)", "BB3: Sinh hoạt lớp (HC + HĐTN)", "Tự chọn ★: Câu lạc bộ (năng khiếu)"],
          note: "Hỏi loại hình KHÔNG bắt buộc → chọn ngay Hoạt động Câu lạc bộ!"
        },
        {
          id: "5-b4", color: "#0891b2", title: "4 Nhóm phương thức",
          leaves: ["Khám phá: tham quan, dã ngoại", "Thể nghiệm–TT: diễn đàn, trò chơi", "Cống hiến: tình nguyện, công ích", "Nghiên cứu ★: đề tài, DỰ ÁN"],
          note: "Dự án thuộc Nghiên cứu (KHÔNG phải Thể nghiệm, tương tác). Tiến trình hợp tác nhóm theo Đề tổng ôn 2 gồm 3 bước cơ bản."
        },
        {
          id: "5-b5", color: "#7c3aed", title: "Mục tiêu & 4 PP ĐG",
          leaves: ["Quan sát: thang đo, phiếu ghi chép", "Trao đổi: bảng khảo sát (≠ hồ sơ)", "Sản phẩm: hồ sơ học tập (≠ khảo sát)", "Viết: TNKQ, tự luận ngắn, KWLH"],
          note: "Đánh giá nhằm đo tiến bộ & điều chỉnh tổ chức — KHÔNG phải để “hạn chế bớt việc tổ chức thường xuyên”."
        }
      ]
    },

    6: {
      center: ["PHỤ LỤC ĐỀ CŨ", "Lý luận dạy học", "Đại cương"],
      left: [
        {
          id: "6-b1", color: "#e11d48", title: "4 Yếu tố & Chữ “Tài”",
          leaves: ["Di truyền: tiền đề vật chất", "Môi trường: điều kiện", "Hoạt động: quyết định trực tiếp", "GD: chủ đạo • NK→NL→TN→TT"],
          note: "4 tầng phát triển của “Tài” đi từ thấp đến cao: Năng khiếu → Năng lực → Tài năng → Thiên tài (bẫy bảng gốc hay ghi “Thiên bẩm”)."
        },
        {
          id: "6-b2", color: "#2563eb", title: "Bản chất & Động lực DH",
          leaves: ["Nhận thức độc đáo của HS", "3 NV: Giáo dưỡng • GD • Phát triển", "ĐL: MT bên trong (yêu cầu ↔ TĐ)", "5 khâu (KT–ĐG: thông tin ngược)"],
          note: "Mâu thuẫn bên ngoài = KH-KT vs nội dung/PP lạc hậu; mâu thuẫn bên trong cơ bản = yêu cầu cao hơn vs trình độ HS hạn chế."
        }
      ],
      right: [
        {
          id: "6-b3", color: "#059669", title: "Nguyên tắc & Nội dung",
          leaves: ["6 NT: KH–GD, LT–TT, cụ thể–TT...", "Vừa sức chung & riêng (Cômenxki)", "4 TP nội dung: tri thức, KN, ST, thái độ", "3 VB: Kế hoạch • CT • SGK (GA)"],
          note: "Văn bản khung môn/số tiết/tuần = Kế hoạch dạy học; chi tiết mục tiêu từng chương bài = Chương trình dạy học."
        },
        {
          id: "6-b4", color: "#7c3aed", title: "PPDH, Lớp–Bài & KTĐG",
          leaves: ["TT: Giảng thuật, giải, DIỄN ★", "Đàm thoại • Trực quan • Nhóm", "Lên lớp: Cômenxki sáng lập", "ĐG: ý nghĩa nhất với HỌC SINH"],
          note: "Trình bày vấn đề phức tạp, trừu tượng, dài = Giảng diễn! Đổi mới PPDH trọng tâm: thụ động (GV) → tích cực (HS)."
        }
      ]
    }
  };

  /* Organic radial SVG generator */
  function buildSvg(chId, opts) {
    const m = MAPS[chId];
    if (!m) return "";
    const cColor = CH_COLOR[chId] || "#2563eb";
    const focused = (opts && opts.focusedId) || null;
    const collapsed = (opts && opts.collapsed) || false;
    const uid = `mm-${chId}-${Math.floor(Math.random() * 99999)}`;

    const W = 1280, H = 560;
    const cx = W / 2, cy = H / 2;

    const renderSide = (branches, dir) => {
      // dir = -1 (left), +1 (right)
      const count = branches.length;
      const topPad = 44, botPad = 44;
      const span = H - topPad - botPad;
      const slot = span / count;

      return branches.map((b, i) => {
        const by = Math.round(topPad + slot * i + slot / 2);
        const bw = 194, bh = 42;
        const bx = dir < 0 ? cx - 135 - bw : cx + 135;
        const bCenterX = bx + bw / 2;
        const active = !focused || focused === b.id;
        const opacity = active ? "1" : "0.26";

        // Smooth cubic curve from center hub edge to main branch card edge
        const sx = dir < 0 ? cx - 97 : cx + 97;
        const ex = dir < 0 ? bx + bw : bx;
        const cp1x = sx + dir * 20;
        const cp2x = ex - dir * 20;
        const mainPath = `M${sx},${cy} C${cp1x},${cy} ${cp2x},${by} ${ex},${by}`;

        // Sub-leaves on outer side
        let leavesSvg = "";
        if (!collapsed) {
          const lCount = b.leaves.length;
          const lGap = lCount >= 4 ? 30 : 35;
          const lStartY = by - ((lCount - 1) * lGap) / 2;
          const lxStart = dir < 0 ? bx : bx + bw;
          const lxEnd = dir < 0 ? bx - 24 : bx + bw + 24;
          const leafW = 270;
          const leafX = dir < 0 ? lxEnd - leafW : lxEnd;

          leavesSvg = b.leaves.map((txt, li) => {
            const ly = Math.round(lStartY + li * lGap);
            const path = `M${lxStart},${by} C${lxStart + dir * 12},${by} ${lxEnd - dir * 12},${ly} ${lxEnd},${ly}`;
            const tx = dir < 0 ? leafX + leafW - 14 : leafX + 14;
            const anchor = dir < 0 ? "end" : "start";
            return `
              <path d="${path}" fill="none" stroke="${tint(b.color, 0.55)}" stroke-width="1.8" stroke-linecap="round"/>
              <rect x="${leafX}" y="${ly - 12}" width="${leafW}" height="24" rx="7" fill="var(--bg-surface)" stroke="${tint(b.color, 0.38)}" stroke-width="1.15"/>
              <circle cx="${dir < 0 ? leafX + leafW - 7 : leafX + 7}" cy="${ly}" r="2.6" fill="${b.color}"/>
              <text x="${tx}" y="${ly + 4}" text-anchor="${anchor}" font-size="11.2" font-weight="600" fill="var(--text-primary)">${esc(txt)}</text>
            `;
          }).join("");
        } else {
          // Collapsed recall badge
          const qx = dir < 0 ? bx - 54 : bx + bw + 8;
          leavesSvg = `
            <rect x="${qx}" y="${by - 12}" width="46" height="24" rx="12" fill="${tint(b.color, 0.14)}" stroke="${b.color}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <text x="${qx + 23}" y="${by + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${b.color}">? (${b.leaves.length})</text>
          `;
        }

        return `
          <g class="mm-branch" data-mm-branch="${b.id}" style="opacity:${opacity};transition:opacity .2s ease;cursor:pointer;">
            <path d="${mainPath}" fill="none" stroke="${b.color}" stroke-width="${focused === b.id ? 4.2 : 3.1}" stroke-linecap="round"/>
            ${leavesSvg}
            <rect x="${bx}" y="${by - bh / 2}" width="${bw}" height="${bh}" rx="12" fill="${tint(b.color, focused === b.id ? 0.2 : 0.12)}" stroke="${b.color}" stroke-width="${focused === b.id ? 2.6 : 1.9}"/>
            <text x="${bCenterX}" y="${by + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="${b.color}">${esc(b.title)}</text>
          </g>
        `;
      }).join("");
    };

    return `<svg viewBox="0 0 ${W} ${H}" class="gdh-mm-svg" role="img" aria-label="Sơ đồ tư duy tổng kết Chương ${chId}">
      <defs>
        <pattern id="${uid}" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="${tint(cColor, 0.14)}"/>
        </pattern>
      </defs>
      <rect x="0" y="0" width="${W}" height="${H}" fill="var(--bg-subtle)" opacity="0.45"/>
      <rect x="0" y="0" width="${W}" height="${H}" fill="url(#${uid})"/>
      <circle cx="${cx}" cy="${cy}" r="220" fill="${tint(cColor, 0.045)}"/>
      <circle cx="${cx}" cy="${cy}" r="142" fill="${tint(cColor, 0.055)}"/>
      <g font-family="Be Vietnam Pro, Plus Jakarta Sans, system-ui, sans-serif">
        ${renderSide(m.left, -1)}
        ${renderSide(m.right, 1)}
        <g data-mm-reset="1" style="cursor:pointer;">
          <rect x="${cx - 97}" y="${cy - 54}" width="194" height="108" rx="28" fill="${cColor}" stroke="var(--bg-surface)" stroke-width="5"/>
          <text x="${cx}" y="${cy - 22}" text-anchor="middle" font-size="12" font-weight="800" fill="rgba(255,255,255,0.85)" letter-spacing="0.06em">${esc(m.center[0])}</text>
          <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="18.5" font-weight="900" fill="#ffffff">${esc(m.center[1])}</text>
          <text x="${cx}" y="${cy + 29}" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff">${esc(m.center[2])}</text>
        </g>
      </g>
    </svg>`;
  }

  function findBranch(chId, branchId) {
    const m = MAPS[chId];
    if (!m || !branchId) return null;
    return m.left.concat(m.right).find((b) => b.id === branchId) || null;
  }

  function ico(name, size) {
    return window.GDH_ICON ? window.GDH_ICON(name, size) : "";
  }

  /* Mount interactive mind map widget into any container */
  function mount(container, chId, opts) {
    if (!container || !MAPS[chId]) return;
    const chColor = CH_COLOR[chId] || "#2563eb";
    const state = { focusedId: null, collapsed: !!(opts && opts.startCollapsed) };
    const title = (opts && opts.title) || `Sơ đồ tư duy tổng kết Chương ${chId}`;
    const showFullscreenBtn = !(opts && opts.inModal);

    const draw = () => {
      const fb = findBranch(chId, state.focusedId);
      container.innerHTML = `
        <section class="mm-card" aria-label="${esc(title)}">
          <div class="mm-card-bar">
            <div class="mm-card-meta">
              <span class="slide-projector-dot" style="background:${chColor};"></span>
              <span>${esc(title)}</span>
              <span class="tag" style="font-size:0.74rem;padding:2px 8px;">${MAPS[chId].left.length + MAPS[chId].right.length} nhánh chính</span>
            </div>
            <div class="mm-card-actions">
              <button class="btn btn-ghost btn-sm" data-mm-toggle-collapse title="Ẩn/hiện nhánh phụ để tự kiểm tra trí nhớ">
                ${ico(state.collapsed ? "eye" : "layers", 14)} ${state.collapsed ? "Mở tất cả nhánh" : "Thu gọn tự dò bài"}
              </button>
              ${state.focusedId ? `<button class="btn btn-ghost btn-sm" data-mm-show-all>Hiện toàn bộ</button>` : ""}
              ${showFullscreenBtn ? `<button class="btn btn-primary btn-sm" data-mm-fullscreen>${ico("maximize", 14)} Phóng to</button>` : ""}
            </div>
          </div>
          <div class="mm-stage">
            ${buildSvg(chId, state)}
          </div>
          <div class="mm-detail-strip" style="border-top:1px solid var(--border-color);">
            ${fb ? `
              <div style="display:flex;align-items:flex-start;gap:12px;flex-wrap:wrap;">
                <span class="tag" style="background:${tint(fb.color, 0.14)};color:${fb.color};font-weight:800;flex-shrink:0;">${esc(fb.title)}</span>
                <div style="flex:1;min-width:220px;font-size:0.94rem;line-height:1.55;color:var(--text-primary);">
                  <strong>Lưu ý &amp; Bẫy thi:</strong> ${esc(fb.note)}
                </div>
              </div>
            ` : `
              <span class="muted-sm" style="font-size:0.88rem;">
                ${state.collapsed
                  ? "<strong>Chế độ tự dò bài:</strong> Thử nhớ lại nội dung từng nhánh rồi bấm vào nhánh (hoặc <em>Mở tất cả nhánh</em>) để đối chiếu!"
                  : "<strong>Mẹo học:</strong> Bấm vào bất kỳ <strong>nhánh chính</strong> nào để làm nổi bật và xem ghi chú bẫy thi • Bấm <strong>Thu gọn tự dò bài</strong> để ôn thuộc lòng!"}
              </span>
            `}
          </div>
        </section>
      `;

      container.querySelectorAll("[data-mm-branch]").forEach((g) => {
        g.addEventListener("click", () => {
          const bid = g.dataset.mmBranch;
          state.focusedId = state.focusedId === bid ? null : bid;
          if (state.collapsed && state.focusedId) state.collapsed = false;
          draw();
        });
      });
      const resetEl = container.querySelector("[data-mm-reset]");
      if (resetEl) resetEl.addEventListener("click", () => { state.focusedId = null; draw(); });
      const showAll = container.querySelector("[data-mm-show-all]");
      if (showAll) showAll.addEventListener("click", () => { state.focusedId = null; draw(); });
      const colBtn = container.querySelector("[data-mm-toggle-collapse]");
      if (colBtn) colBtn.addEventListener("click", () => {
        state.collapsed = !state.collapsed;
        if (state.collapsed) state.focusedId = null;
        draw();
      });
      const fsBtn = container.querySelector("[data-mm-fullscreen]");
      if (fsBtn) fsBtn.addEventListener("click", () => openModal(chId, title));
    };

    draw();
  }

  /* Fullscreen Mind Map Lightbox */
  function openModal(chId, title) {
    const backdrop = document.createElement("div");
    backdrop.className = "slide-deck-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="slide-deck-top">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="padding:4px 10px;border-radius:999px;background:${CH_COLOR[chId] || "#2563eb"};color:#fff;font-size:0.78rem;font-weight:800;">${Number(chId) === 6 ? "Phụ lục Đề cũ" : `Chương ${chId}`}</span>
          <span style="font-weight:700;font-size:1.02rem;">${esc(title || `Sơ đồ tư duy Chương ${chId}`)}</span>
        </div>
        <button class="slide-deck-btn" data-mm-close>${ico("x", 16)} Đóng (ESC)</button>
      </div>
      <div id="mm-modal-mount" style="width:100%;max-width:1260px;"></div>
    `;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const onBg = (e) => { if (e.target === backdrop) close(); };
    const close = () => {
      document.removeEventListener("keydown", onKey);
      backdrop.removeEventListener("click", onBg);
      backdrop.remove();
    };
    document.addEventListener("keydown", onKey);
    backdrop.addEventListener("click", onBg);
    document.body.appendChild(backdrop);
    backdrop.querySelector("[data-mm-close]").addEventListener("click", close);
    mount(backdrop.querySelector("#mm-modal-mount"), chId, { title, inModal: true });
  }

  window.GDH_MINDMAPS = {
    has: (chId) => !!MAPS[chId],
    buildSvg,
    mount,
    openModal,
    count: () => Object.keys(MAPS).length
  };
})();
