/**
 * GDH Studio — Visual Teaching Slide Deck ("Slide giảng bài trực quan")
 * 6 illustrated chapter banners + 25 bespoke lecture-slide SVGs (one per section 1.1–6.4).
 * 100% offline SVG, zero external images, theme-aware across all 7 themes (incl. dark & minecraft).
 */
(function () {
  "use strict";

  const CH_COLOR = {
    1: "#2563eb", // Blue — Nhập môn nghề giáo
    2: "#7c3aed", // Purple — Những vấn đề chung
    3: "#0891b2", // Cyan — HĐGD phổ thông
    4: "#059669", // Emerald — Chủ nhiệm lớp
    5: "#d97706", // Amber — HĐTN-HN 2018
    6: "#e11d48"  // Rose — Lý luận dạy học & Nhân cách
  };

  function tint(hex, alpha) {
    const h = hex.replace("#", "");
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  /* Reusable crisp vector helpers */
  function card(x, y, w, h, stroke, fill, rx = 14) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill || "var(--bg-surface)"}" stroke="${stroke || "var(--border-strong)"}" stroke-width="1.6"/>`;
  }

  function pill(x, y, w, text, color, h = 24) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${tint(color, 0.14)}" stroke="${tint(color, 0.35)}" stroke-width="1"/>
      <text x="${x + w / 2}" y="${y + h / 2 + 4.5}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${color}">${text}</text>`;
  }

  function arrowH(x1, x2, y, color) {
    const dir = x2 > x1 ? 1 : -1;
    return `<line x1="${x1}" y1="${y}" x2="${x2 - dir * 5}" y2="${y}" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="${x2},${y} ${x2 - dir * 10},${y - 5.5} ${x2 - dir * 10},${y + 5.5}" fill="${color}"/>`;
  }

  function arrowV(x, y1, y2, color) {
    const dir = y2 > y1 ? 1 : -1;
    return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - dir * 5}" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="${x},${y2} ${x - 5.5},${y2 - dir * 10} ${x + 5.5},${y2 - dir * 10}" fill="${color}"/>`;
  }

  function iconPerson(cx, cy, color, scale = 1) {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="0" cy="-12" r="9" fill="${tint(color, 0.2)}" stroke="${color}" stroke-width="2"/>
      <path d="M-15,15 C-15,3 -8,-1 0,-1 C8,-1 15,3 15,15 Z" fill="${tint(color, 0.16)}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
    </g>`;
  }

  function iconTeacherBoard(x, y, color) {
    return `<g transform="translate(${x},${y})">
      <rect x="28" y="0" width="96" height="58" rx="8" fill="${tint(color, 0.1)}" stroke="${color}" stroke-width="2"/>
      <line x1="40" y1="18" x2="96" y2="18" stroke="${color}" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
      <line x1="40" y1="31" x2="112" y2="31" stroke="${color}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      <line x1="40" y1="43" x2="82" y2="43" stroke="${color}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      ${iconPerson(16, 40, color, 0.92)}
      <line x1="27" y1="37" x2="50" y2="23" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>
    </g>`;
  }

  function iconBook(cx, cy, color, s = 1) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <path d="M0,-8 C-8,-14 -20,-13 -24,-9 L-24,13 C-19,9 -8,10 0,16 C8,10 19,9 24,13 L24,-9 C20,-13 8,-14 0,-8 Z" fill="${tint(color, 0.14)}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="0" y1="-8" x2="0" y2="16" stroke="${color}" stroke-width="1.8"/>
    </g>`;
  }

  function iconBulb(cx, cy, color, s = 1) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <circle cx="0" cy="-4" r="11" fill="${tint(color, 0.18)}" stroke="${color}" stroke-width="2"/>
      <path d="M-5,6 L-4,13 L4,13 L5,6" fill="${tint(color, 0.25)}" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="0" y1="-22" x2="0" y2="-18" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <line x1="-17" y1="-4" x2="-14" y2="-4" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <line x1="14" y1="-4" x2="17" y2="-4" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <line x1="-12" y1="-16" x2="-9" y2="-13" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <line x1="9" y1="-13" x2="12" y2="-16" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  }

  function iconShield(cx, cy, color, s = 1) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <path d="M0,-16 L14,-10 L14,2 C14,10 7,15 0,18 C-7,15 -14,10 -14,2 L-14,-10 Z" fill="${tint(color, 0.16)}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-5,1 L-1,5 L7,-4" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  }

  function iconHeart(cx, cy, color, s = 1) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <path d="M0,11 C-14,1 -16,-10 -8,-14 C-3,-16 0,-11 0,-11 C0,-11 3,-16 8,-14 C16,-10 14,1 0,11 Z" fill="${tint(color, 0.22)}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
    </g>`;
  }

  function iconStar(cx, cy, color, r = 11) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI / 5) * i - Math.PI / 2;
      const rad = i % 2 === 0 ? r : r * 0.45;
      pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${tint(color, 0.22)}" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>`;
  }

  function iconSchool(cx, cy, color, s = 1) {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <polygon points="0,-24 -28,-8 28,-8" fill="${tint(color, 0.22)}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="-22" y="-8" width="44" height="28" rx="3" fill="${tint(color, 0.1)}" stroke="${color}" stroke-width="2"/>
      <rect x="-7" y="4" width="14" height="16" rx="2" fill="${tint(color, 0.25)}" stroke="${color}" stroke-width="1.8"/>
      <line x1="0" y1="-24" x2="0" y2="-35" stroke="${color}" stroke-width="2"/>
      <polygon points="0,-35 12,-31 0,-27" fill="${color}"/>
    </g>`;
  }

  let patSeq = 0;
  function escAmp(s) {
    return String(s).replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);)/gi, "&amp;");
  }

  function slideWrap(secId, chId, headline, bodySvg) {
    const c = CH_COLOR[chId] || "#2563eb";
    const pid = `dots-${secId.replace(/\./g, "-")}-${++patSeq}`;
    const safeHead = escAmp(headline);
    return `<svg viewBox="0 0 920 350" class="gdh-slide-svg" role="img" aria-label="Slide minh họa mục ${secId}: ${safeHead}">
      <defs>
        <pattern id="${pid}" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="${tint(c, 0.16)}"/>
        </pattern>
      </defs>
      <rect x="0" y="0" width="920" height="350" fill="var(--bg-subtle)" opacity="0.55"/>
      <rect x="0" y="0" width="920" height="350" fill="url(#${pid})"/>
      <circle cx="885" cy="20" r="120" fill="${tint(c, 0.08)}"/>
      <circle cx="30" cy="340" r="95" fill="${tint(c, 0.06)}"/>
      <rect x="0" y="0" width="920" height="5" fill="${c}"/>
      <g font-family="Be Vietnam Pro, Plus Jakarta Sans, system-ui, sans-serif">
        <rect x="28" y="20" width="84" height="24" rx="12" fill="${c}"/>
        <text x="70" y="36" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff" letter-spacing="0.04em">SLIDE ${secId}</text>
        <text x="124" y="37" font-size="16.5" font-weight="800" fill="var(--text-primary)">${safeHead}</text>
        <line x1="28" y1="54" x2="892" y2="54" stroke="var(--border-color)" stroke-width="1.2"/>
        ${escAmp(bodySvg)}
      </g>
    </svg>`;
  }

  /* 25 Bespoke Teaching Slides (1.1 → 6.4) */
  const SLIDES = {
    // ===================== CHƯƠNG 1 =====================
    "1.1": {
      title: "Giáo viên — Trung tâm chuyển giao văn minh",
      caption: "Ghi nhớ vị trí GV đối với xã hội (lực lượng trực tiếp) và nhà trường (lực lượng nòng cốt), kèm 4 danh ngôn tủ.",
      svg: () => slideWrap("1.1", 1, "Vai trò, Nhiệm vụ & 4 Danh ngôn về Người thầy", `
        ${card(28, 74, 260, 124, tint("#2563eb", 0.55))}
        ${iconTeacherBoard(50, 92, "#2563eb")}
        <text x="158" y="176" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--text-primary)">Đối với Xã hội</text>
        <text x="158" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">Lực lượng TRỰC TIẾP GD thế hệ trẻ</text>

        ${card(322, 74, 276, 124, tint("#059669", 0.55))}
        ${iconSchool(460, 126, "#059669", 1.1)}
        <text x="460" y="176" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--text-primary)">Đối với Nhà trường</text>
        <text x="460" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">Nhà trường CHỦ ĐẠO • GV NÒNG CỐT</text>

        ${card(632, 74, 260, 124, tint("#7c3aed", 0.55))}
        ${iconShield(762, 118, "#7c3aed", 1.25)}
        <text x="762" y="162" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--text-primary)">Luật GD 2019 &amp; TT 32/2020</text>
        <text x="762" y="179" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Nghĩa vụ công dân • Trách nhiệm</text>
        <text x="762" y="192" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Bẫy: “xung kích” ≠ “trách nhiệm”</text>

        ${pill(28, 214, 180, "4 TÁC GIẢ HAY RA THI", "#2563eb")}
        ${card(28, 248, 204, 78, "var(--border-strong)")}
        <text x="44" y="272" font-size="12.5" font-weight="800" fill="#2563eb">J.A. Cômenxki</text>
        <text x="44" y="294" font-size="11.5" fill="var(--text-secondary)">“Sợi dây chuyền giữa</text>
        <text x="44" y="311" font-size="11.5" fill="var(--text-secondary)">các thế hệ”</text>

        ${card(248, 248, 204, 78, "var(--border-strong)")}
        <text x="264" y="272" font-size="12.5" font-weight="800" fill="#0891b2">F. Đixtecvec</text>
        <text x="264" y="294" font-size="11.5" fill="var(--text-secondary)">“Dạy cho trò</text>
        <text x="264" y="311" font-size="11.5" font-weight="800" fill="var(--text-primary)">ĐI TÌM chân lí”</text>

        ${card(468, 248, 204, 78, "var(--border-strong)")}
        <text x="484" y="272" font-size="12.5" font-weight="800" fill="#059669">Phạm Văn Đồng</text>
        <text x="484" y="294" font-size="11.5" fill="var(--text-secondary)">“Nghề sáng tạo bậc nhất</text>
        <text x="484" y="311" font-size="11.5" fill="var(--text-secondary)">trong các nghề sáng tạo”</text>

        ${card(688, 248, 204, 78, "var(--border-strong)")}
        <text x="704" y="272" font-size="12.5" font-weight="800" fill="#e11d48">Bác Hồ &amp; Tagore</text>
        <text x="704" y="294" font-size="11.5" fill="var(--text-secondary)">“Anh hùng vô danh” •</text>
        <text x="704" y="311" font-size="11.5" fill="var(--text-secondary)">“Được cả một xã hội”</text>
      `)
    },

    "1.2": {
      title: "Giải phẫu Hoạt động Sư phạm",
      caption: "Vừa là Khoa học, vừa là Nghệ thuật — lao động sản xuất phi vật chất với 5 thành tố đặc trưng.",
      svg: () => slideWrap("1.2", 1, "Hoạt động sư phạm: Khoa học • Nghệ thuật • 5 Thành tố", `
        ${card(28, 74, 412, 108, tint("#2563eb", 0.5))}
        ${iconBook(66, 128, "#2563eb", 1.15)}
        <text x="108" y="106" font-size="14.5" font-weight="800" fill="#2563eb">TÍNH KHOA HỌC</text>
        <text x="108" y="129" font-size="12" fill="var(--text-secondary)">• Nắm vững tri thức chuyên môn, TLH, GDH</text>
        <text x="108" y="149" font-size="12" fill="var(--text-secondary)">• Quy trình bài bản, có cơ sở &amp; hệ thống</text>
        <text x="108" y="168" font-size="11" font-weight="700" fill="#2563eb">VD: Thiết kế tiến trình dạy học hợp lý</text>

        <text x="460" y="134" text-anchor="middle" font-size="22" font-weight="900" fill="var(--text-muted)">+</text>

        ${card(480, 74, 412, 108, tint("#e11d48", 0.5))}
        ${iconHeart(518, 128, "#e11d48", 1.1)}
        <text x="556" y="106" font-size="14.5" font-weight="800" fill="#e11d48">TÍNH NGHỆ THUẬT</text>
        <text x="556" y="129" font-size="12" fill="var(--text-secondary)">• Linh hoạt, sáng tạo, không áp dụng máy móc</text>
        <text x="556" y="149" font-size="12" fill="var(--text-secondary)">• Khéo léo ứng xử sư phạm, truyền cảm hứng</text>
        <text x="556" y="168" font-size="11" font-weight="700" fill="#e11d48">VD: Xử lý HS mất trật tự bằng câu hỏi gợi mở</text>

        ${pill(28, 200, 356, "5 THÀNH TỐ ĐẶC TRƯNG (LAO ĐỘNG PHI VẬT CHẤT)", "#2563eb")}
        ${card(28, 236, 158, 92, "var(--border-strong)")}
        <text x="107" y="260" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0891b2">1. MỤC ĐÍCH</text>
        <text x="107" y="284" text-anchor="middle" font-size="11.5" fill="var(--text-primary)">Phát triển toàn diện</text>
        <text x="107" y="302" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">nhân cách HS</text>

        ${card(202, 236, 158, 92, "var(--border-strong)")}
        <text x="281" y="260" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">2. ĐỐI TƯỢNG</text>
        <text x="281" y="284" text-anchor="middle" font-size="11.5" fill="var(--text-primary)">Con người</text>
        <text x="281" y="302" text-anchor="middle" font-size="11" fill="var(--text-secondary)">(đang phát triển)</text>

        ${card(376, 236, 168, 92, "#2563eb", tint("#2563eb", 0.08))}
        <text x="460" y="259" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">3. CÔNG CỤ ★</text>
        <text x="460" y="282" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text-primary)">Nhân cách GV</text>
        <text x="460" y="301" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">(quan trọng nhất!)</text>

        ${card(560, 236, 158, 92, tint("#059669", 0.6), tint("#059669", 0.06))}
        <text x="639" y="260" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">4. SẢN PHẨM</text>
        <text x="639" y="284" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">Nhân cách toàn diện</text>
        <text x="639" y="302" text-anchor="middle" font-size="11" fill="var(--text-secondary)">của người học</text>

        ${card(734, 236, 158, 92, "var(--border-strong)")}
        <text x="813" y="260" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">5. MÔI TRƯỜNG</text>
        <text x="813" y="284" text-anchor="middle" font-size="11.5" fill="var(--text-primary)">Không gian đạt</text>
        <text x="813" y="302" text-anchor="middle" font-size="11.5" fill="var(--text-primary)">chuẩn mực sư phạm</text>
      `)
    },

    "1.3": {
      title: "Nhân cách & Chuẩn NNGV (TT 20/2018)",
      caption: "Phẩm chất (lòng yêu người) + 5 nhóm năng lực nghề nghiệp = Nền tảng đánh giá theo 5 tiêu chuẩn TT 20/2018.",
      svg: () => slideWrap("1.3", 1, "Cấu trúc Nhân cách GV & 5 Nhóm Năng lực Nghề nghiệp", `
        ${card(28, 76, 230, 250, tint("#e11d48", 0.55), tint("#e11d48", 0.04))}
        ${iconHeart(143, 120, "#e11d48", 1.3)}
        <text x="143" y="158" text-anchor="middle" font-size="14" font-weight="800" fill="#e11d48">PHẨM CHẤT</text>
        <text x="143" y="182" text-anchor="middle" font-size="11.5" fill="var(--text-primary)">• Thế giới quan khoa học</text>
        <text x="143" y="204" text-anchor="middle" font-size="11.5" fill="var(--text-primary)">• Lập trường chính trị vững</text>
        <rect x="46" y="220" width="194" height="44" rx="10" fill="${tint("#e11d48", 0.14)}"/>
        <text x="143" y="239" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">QUAN TRỌNG NHẤT</text>
        <text x="143" y="256" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">Lòng yêu người, yêu HS</text>
        <text x="143" y="294" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Gương mẫu • Trách nhiệm</text>
        <text x="143" y="311" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Công bằng • Tận tâm</text>

        <text x="281" y="206" text-anchor="middle" font-size="24" font-weight="900" fill="var(--text-muted)">+</text>

        ${pill(304, 72, 232, "5 NHÓM NĂNG LỰC NGHỀ NGHIỆP", "#2563eb")}
        ${[
          ["1", "Tìm hiểu & nắm vững đặc điểm HS", "#2563eb"],
          ["2", "Tổ chức dạy học & giáo dục", "#0891b2"],
          ["3", "NCKH sư phạm ứng dụng ★ (hay bẫy!)", "#dc2626"],
          ["4", "Hoạt động xã hội & phối hợp", "#059669"],
          ["5", "Tự học, tự bồi dưỡng, phát triển", "#7c3aed"]
        ].map((item, i) => `
          ${card(304, 108 + i * 44, 344, 36, tint(item[2], 0.45), "var(--bg-surface)", 10)}
          <circle cx="326" cy="${126 + i * 44}" r="11" fill="${item[2]}"/>
          <text x="326" y="${130.5 + i * 44}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${item[0]}</text>
          <text x="348" y="${130.5 + i * 44}" font-size="12" font-weight="700" fill="var(--text-primary)">${item[1]}</text>
        `).join("")}

        ${arrowH(652, 680, 200, "#2563eb")}

        ${card(682, 76, 210, 250, tint("#2563eb", 0.6), tint("#2563eb", 0.05))}
        ${iconStar(787, 114, "#2563eb", 15)}
        <text x="787" y="150" text-anchor="middle" font-size="13.5" font-weight="800" fill="#2563eb">CHUẨN NNGV</text>
        <text x="787" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">TT 20/2018/TT-BGDĐT</text>
        <text x="787" y="198" text-anchor="middle" font-size="28" font-weight="900" fill="var(--text-primary)">5 • 15</text>
        <text x="787" y="218" text-anchor="middle" font-size="11" fill="var(--text-secondary)">5 tiêu chuẩn • 15 tiêu chí</text>
        <rect x="706" y="236" width="162" height="32" rx="8" fill="${tint("#059669", 0.14)}"/>
        <text x="787" y="257" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">Đạt  •  Khá  •  Tốt</text>
        <text x="787" y="294" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Luật mới: 123/2025/QH15</text>
        <text x="787" y="310" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">&amp; Luật Nhà giáo 2025</text>
      `)
    },

    "1.4": {
      title: "5 Định hướng Phát triển Nghề nghiệp Suốt đời",
      caption: "Học tập suốt đời của người thầy xoay quanh sinh hoạt tổ chuyên môn, tự bồi dưỡng và ứng dụng CNTT.",
      svg: () => slideWrap("1.4", 1, "Lộ trình 5 Bước Rèn luyện trở thành Giáo viên Hiệu quả", `
        ${[
          { x: 28, y: 210, h: 112, c: "#2563eb", n: "01", t: "Tự định hướng", d: "Tự đánh giá theo", d2: "Chuẩn NNGV" },
          { x: 204, y: 180, h: 142, c: "#0891b2", n: "02", t: "Tổ chuyên môn ★", d: "Dự giờ, nghiên cứu", d2: "bài học (hay thi!)" },
          { x: 380, y: 150, h: 172, c: "#059669", n: "03", t: "Tập huấn bồi dưỡng", d: "Cập nhật CT 2018,", d2: "PPDH & KTĐG" },
          { x: 556, y: 120, h: 202, c: "#d97706", n: "04", t: "Kết nối hợp tác", d: "Cộng đồng học tập", d2: "nghề nghiệp" },
          { x: 732, y: 90, h: 232, c: "#7c3aed", n: "05", t: "Ứng dụng CNTT", d: "Học liệu số & dạy", d2: "học chuyển đổi số" }
        ].map((s) => `
          <rect x="${s.x}" y="${s.y}" width="160" height="${s.h}" rx="14" fill="${tint(s.c, 0.11)}" stroke="${s.c}" stroke-width="1.8"/>
          <rect x="${s.x + 14}" y="${s.y + 14}" width="38" height="22" rx="6" fill="${s.c}"/>
          <text x="${s.x + 33}" y="${s.y + 29}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${s.n}</text>
          <text x="${s.x + 14}" y="${s.y + 58}" font-size="13" font-weight="800" fill="var(--text-primary)">${s.t}</text>
          <text x="${s.x + 14}" y="${s.y + 79}" font-size="11.5" fill="var(--text-secondary)">${s.d}</text>
          <text x="${s.x + 14}" y="${s.y + 96}" font-size="11.5" fill="var(--text-secondary)">${s.d2}</text>
        `).join("")}
        <path d="M90,192 Q460,55 810,72" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="6 5"/>
        <polygon points="818,73 807,66 807,79" fill="#2563eb"/>
        <rect x="28" y="76" width="290" height="44" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)"/>
        <text x="44" y="95" font-size="11" font-weight="800" fill="#dc2626">MẸO LOẠI TRỪ</text>
        <text x="44" y="112" font-size="11" fill="var(--text-secondary)">Xem thời sự / công ích ≠ phát triển chuyên môn</text>
      `)
    },

    // ===================== CHƯƠNG 2 =====================
    "2.1": {
      title: "Bản chất & 4 Tính chất của Hiện tượng Giáo dục",
      caption: "Giáo dục là quá trình xã hội hóa con người — ghi nhớ 4 từ khóa phân biệt nhanh khi làm câu ví dụ.",
      svg: () => slideWrap("2.1", 2, "Bản chất & 4 Tính chất của Hiện tượng Giáo dục", `
        ${card(28, 74, 864, 58, tint("#7c3aed", 0.55), tint("#7c3aed", 0.08))}
        ${iconBulb(66, 103, "#7c3aed", 0.95)}
        <text x="98" y="99" font-size="13.5" font-weight="800" fill="#7c3aed">BẢN CHẤT CHUNG: XÃ HỘI HÓA CON NGƯỜI</text>
        <text x="98" y="119" font-size="12" fill="var(--text-primary)">Truyền thụ &amp; lĩnh hội kinh nghiệm lịch sử – xã hội qua các thế hệ → Hình thành &amp; phát triển nhân cách</text>

        ${[
          { x: 28, c: "#0891b2", t: "Phổ biến & Vĩnh hằng", kw: "MỌI thời đại, MỌI chế độ", ex: "Phong kiến, TBCN hay XHCN đều dạy điều hay lẽ phải." },
          { x: 248, c: "#059669", t: "Tính Nhân văn", kw: "Vì con người, hướng THIỆN", ex: "Hướng con người đến cái hay, cái đẹp, giá trị tốt." },
          { x: 468, c: "#d97706", t: "Xã hội – Lịch sử", kw: "Từng thời kỳ • Cải cách", ex: "5 nền GD: Nguyên thủy → CHNL → PK → TBCN → XHCN." },
          { x: 688, c: "#dc2626", t: "Tính Giai cấp ★", kw: "Cai trị / Áp đặt / Lợi ích", ex: "Bắc thuộc ép chữ Hán; Pháp bỏ Nho học." }
        ].map((p) => `
          ${card(p.x, 152, 204, 174, tint(p.c, 0.55))}
          <rect x="${p.x}" y="152" width="204" height="36" rx="14" fill="${tint(p.c, 0.14)}"/>
          <text x="${p.x + 102}" y="175" text-anchor="middle" font-size="12.5" font-weight="800" fill="${p.c}">${p.t}</text>
          <rect x="${p.x + 14}" y="200" width="176" height="28" rx="8" fill="${tint(p.c, 0.1)}"/>
          <text x="${p.x + 102}" y="218" text-anchor="middle" font-size="11" font-weight="800" fill="${p.c}">${p.kw}</text>
          <text x="${p.x + 102}" y="254" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Ví dụ hay thi:</text>
          <foreignObject x="${p.x + 14}" y="262" width="176" height="58">
            <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:'Be Vietnam Pro',sans-serif;font-size:11px;line-height:1.4;color:var(--text-primary);text-align:center;">${p.ex}</div>
          </foreignObject>
        `).join("")}
      `)
    },

    "2.2": {
      title: "3 Chức năng Xã hội & Vai trò đối với Cá nhân",
      caption: "Gắn đúng từ khóa mỗi chức năng: năng suất → Kinh tế; Mác–Lênin → Chính trị; dân trí/văn hóa → Văn hóa–XH.",
      svg: () => slideWrap("2.2", 2, "3 Chức năng Xã hội của Giáo dục (Quốc sách hàng đầu)", `
        ${[
          { x: 28, c: "#d97706", t: "KINH TẾ – SẢN XUẤT", k: "Đào tạo nhân lực • Năng suất", e: "Xưởng may tăng sản lượng nhờ đào tạo lại kỹ năng lao động." },
          { x: 324, c: "#dc2626", t: "CHÍNH TRỊ – TƯ TƯỞNG", k: "Hệ tư tưởng • Đường lối", e: "Nền GD lấy CN Mác–Lênin & tư tưởng HCM làm nền tảng." },
          { x: 620, c: "#0891b2", t: "VĂN HÓA – XÃ HỘI", k: "Dân trí • Truyền thống", e: "Bình dân học vụ 1945, thi gói bánh chưng & múa dân gian." }
        ].map((f) => `
          ${card(f.x, 76, 272, 162, tint(f.c, 0.55))}
          <rect x="${f.x + 16}" y="92" width="240" height="30" rx="8" fill="${f.c}"/>
          <text x="${f.x + 136}" y="112" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">${f.t}</text>
          <text x="${f.x + 136}" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="${f.c}">${f.k}</text>
          <foreignObject x="${f.x + 18}" y="160" width="236" height="68">
            <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:'Be Vietnam Pro',sans-serif;font-size:11.8px;line-height:1.45;color:var(--text-secondary);text-align:center;">${f.e}</div>
          </foreignObject>
        `).join("")}

        ${arrowV(164, 240, 268, "#7c3aed")}
        ${arrowV(460, 240, 268, "#7c3aed")}
        ${arrowV(756, 240, 268, "#7c3aed")}

        ${card(28, 272, 864, 56, "#7c3aed", tint("#7c3aed", 0.09))}
        <text x="460" y="296" text-anchor="middle" font-size="13.5" font-weight="800" fill="#7c3aed">ĐỐI VỚI CÁ NHÂN: GIÁO DỤC GIỮ VAI TRÒ CHỦ ĐẠO</text>
        <text x="460" y="316" text-anchor="middle" font-size="11.5" fill="var(--text-primary)">Định hướng &amp; dẫn dắt • Đi trước đón đầu phát triển nhân cách • Tạo tiền đề cho TỰ GIÁO DỤC (ĐH VII: Quốc sách hàng đầu)</text>
      `)
    },

    "2.3": {
      title: "Sơ đồ bao hàm & 6 Thành tố Hoạt động Giáo dục",
      caption: "GD tổng thể (nghĩa rộng) bao gồm Dạy học và GD nghĩa hẹp; tách khỏi Triết học thế kỉ XVII nhờ Cômenxki.",
      svg: () => slideWrap("2.3", 2, "Nghĩa rộng ⊃ (Dạy học + Nghĩa hẹp) & 6 Thành tố HĐGD", `
        ${card(28, 76, 408, 250, "#7c3aed", tint("#7c3aed", 0.06), 18)}
        <text x="232" y="102" text-anchor="middle" font-size="13.5" font-weight="800" fill="#7c3aed">HOẠT ĐỘNG GIÁO DỤC TỔNG THỂ (NGHĨA RỘNG)</text>
        <text x="232" y="121" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Đối tượng nghiên cứu của Khoa học Giáo dục học</text>

        ${card(50, 138, 172, 166, "#2563eb", "var(--bg-surface)")}
        ${iconBook(136, 176, "#2563eb", 1.05)}
        <text x="136" y="216" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">DẠY HỌC</text>
        <text x="136" y="238" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Chức năng trội:</text>
        <text x="136" y="256" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">Tri thức KH, KN, KX</text>
        <text x="136" y="276" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Năng lực nhận thức</text>

        ${card(242, 138, 172, 166, "#059669", "var(--bg-surface)")}
        ${iconHeart(328, 176, "#059669", 1.05)}
        <text x="328" y="216" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">GD NGHĨA HẸP</text>
        <text x="328" y="238" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Chức năng trội:</text>
        <text x="328" y="256" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">Phẩm chất, đạo đức</text>
        <text x="328" y="276" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Thái độ, thói quen</text>

        ${pill(464, 72, 236, "6 THÀNH TỐ + MÔI TRƯỜNG", "#7c3aed")}
        ${[
          ["1. Chủ thể (GV)", 464, 108], ["2. Đối tượng (HS)", 684, 108],
          ["3. Mục đích", 464, 152], ["4. Nội dung", 684, 152],
          ["5. Hình thức–PP–PT", 464, 196], ["6. Kết quả", 684, 196]
        ].map((el) => `
          ${card(el[1], el[2], 208, 36, tint("#7c3aed", 0.45), "var(--bg-surface)", 10)}
          <text x="${el[1] + 104}" y="${el[2] + 22.5}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">${el[0]}</text>
        `).join("")}

        ${card(464, 244, 428, 34, "#dc2626", tint("#dc2626", 0.08), 9)}
        <text x="678" y="265" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">BẪY HAY THI: “Tiêu chí giáo dục” KHÔNG phải thành tố HĐGD!</text>

        ${card(464, 288, 428, 38, "var(--border-strong)", "var(--bg-surface)", 9)}
        <text x="678" y="311" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">Đầu thế kỉ XVII • Cômenxki • Triết học (PPL) • Sinh lý (TN) • TLH (ứng dụng)</text>
      `)
    },

    "2.4": {
      title: "Mục đích ⊃ Mục tiêu & 3 Nguyên lí GD Việt Nam",
      caption: "Dân trí (chiều rộng) – Nhân lực (kinh tế) – Nhân tài (chiều sâu) và 3 vế nguyên lí Điều 3 Luật GD 2019.",
      svg: () => slideWrap("2.4", 2, "Mục đích (Vĩ mô) ⊃ Mục tiêu (Vi mô) & 3 Nguyên lí Điều 3", `
        <ellipse cx="218" cy="198" rx="184" ry="120" fill="${tint("#7c3aed", 0.09)}" stroke="#7c3aed" stroke-width="2.2"/>
        <text x="218" y="108" text-anchor="middle" font-size="13.5" font-weight="800" fill="#7c3aed">MỤC ĐÍCH GIÁO DỤC (VĨ MÔ)</text>
        <text x="218" y="128" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Mô hình nhân cách đáp ứng XH</text>

        <ellipse cx="218" cy="216" rx="126" ry="74" fill="${tint("#2563eb", 0.14)}" stroke="#2563eb" stroke-width="2"/>
        <text x="218" y="176" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">MỤC TIÊU (VI MÔ)</text>
        <text x="218" y="196" text-anchor="middle" font-size="11" fill="var(--text-primary)">Cấp học • Môn học • Bài học</text>
        <text x="218" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Mục đích BAO HÀM Mục tiêu</text>
        <text x="218" y="246" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">VD: Mục tiêu GD mầm non</text>

        ${pill(436, 72, 232, "3 MỤC ĐÍCH BÌNH DIỆN XÃ HỘI", "#7c3aed")}
        ${card(436, 108, 144, 72, tint("#0891b2", 0.55))}
        <text x="508" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#0891b2">Nâng cao</text>
        <text x="508" y="150" text-anchor="middle" font-size="13" font-weight="900" fill="var(--text-primary)">DÂN TRÍ</text>
        <text x="508" y="168" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Chiều rộng</text>

        ${card(592, 108, 144, 72, tint("#d97706", 0.55))}
        <text x="664" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">Đào tạo</text>
        <text x="664" y="150" text-anchor="middle" font-size="13" font-weight="900" fill="var(--text-primary)">NHÂN LỰC</text>
        <text x="664" y="168" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Kinh tế – SX</text>

        ${card(748, 108, 144, 72, tint("#e11d48", 0.55))}
        <text x="820" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">Bồi dưỡng</text>
        <text x="820" y="150" text-anchor="middle" font-size="13" font-weight="900" fill="var(--text-primary)">NHÂN TÀI</text>
        <text x="820" y="168" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Chiều sâu</text>

        ${pill(436, 198, 250, "3 NGUYÊN LÍ GD (ĐIỀU 3 LUẬT GD 2019)", "#059669")}
        ${card(436, 232, 456, 30, tint("#059669", 0.45), "var(--bg-surface)", 8)}
        <text x="454" y="252" font-size="12" font-weight="700" fill="var(--text-primary)">1. Học đi đôi với hành  (vận dụng, làm sản phẩm thực tế)</text>
        ${card(436, 268, 456, 30, tint("#059669", 0.45), "var(--bg-surface)", 8)}
        <text x="454" y="288" font-size="12" font-weight="700" fill="var(--text-primary)">2. Lí luận gắn thực tiễn  (dùng KH giải thích hiện tượng)</text>
        ${card(436, 304, 456, 30, tint("#059669", 0.45), "var(--bg-surface)", 8)}
        <text x="454" y="324" font-size="12" font-weight="700" fill="var(--text-primary)">3. Nhà trường + Gia đình + Xã hội</text>
      `)
    },

    // ===================== CHƯƠNG 3 =====================
    "3.1": {
      title: "Hệ thống Giáo dục Quốc dân & 3 Cấp Phổ thông",
      caption: "2 loại hình (chính quy & thường xuyên), bậc thang từ Mầm non đến Tiến sĩ, nhớ kỹ từ khóa từng cấp.",
      svg: () => slideWrap("3.1", 3, "Hệ thống Giáo dục Quốc dân (Điều 4 Luật GD 2019)", `
        ${pill(28, 72, 270, "2 LOẠI HÌNH: CHÍNH QUY  •  THƯỜNG XUYÊN", "#0891b2")}
        ${[
          { x: 28, w: 170, c: "#ec4899", t: "MẦM NON", s1: "Nhà trẻ • Mẫu giáo", s2: "0–5 tuổi" },
          { x: 224, w: 284, c: "#0891b2", t: "GD PHỔ THÔNG (35 tuần/năm)", s1: "Tiểu học • THCS • THPT", s2: "Lớp 1–9: Cơ bản • 10–12: Hướng nghiệp" },
          { x: 534, w: 162, c: "#d97706", t: "GD NGHỀ NGHIỆP", s1: "Sơ cấp • Trung cấp", s2: "Cao đẳng (+TH nghề 2025)" },
          { x: 722, w: 170, c: "#7c3aed", t: "GD ĐẠI HỌC", s1: "Cử nhân • Thạc sĩ", s2: "ThS: 1–2 năm • TS: 3–4 năm" }
        ].map((b, i) => `
          ${card(b.x, 114, b.w, 86, tint(b.c, 0.6), tint(b.c, 0.08))}
          <text x="${b.x + b.w / 2}" y="142" text-anchor="middle" font-size="12.5" font-weight="800" fill="${b.c}">${b.t}</text>
          <text x="${b.x + b.w / 2}" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">${b.s1}</text>
          <text x="${b.x + b.w / 2}" y="185" text-anchor="middle" font-size="10.2" fill="var(--text-secondary)">${b.s2}</text>
          ${i < 3 ? arrowH(b.x + b.w + 3, b.x + b.w + 23, 157, "#0891b2") : ""}
        `).join("")}

        ${pill(28, 218, 250, "TỪ KHÓA VÀNG 3 CẤP PHỔ THÔNG", "#0891b2")}
        ${card(28, 250, 276, 76, tint("#059669", 0.55))}
        <text x="46" y="274" font-size="13" font-weight="800" fill="#059669">Tiểu học (5 năm • 6 tuổi)</text>
        <text x="46" y="296" font-size="11.5" fill="var(--text-primary)">Nền móng, hình thành <tspan font-weight="800">cơ sở ban đầu</tspan></text>
        <text x="46" y="314" font-size="10.5" fill="var(--text-secondary)">Không có chữ “và hướng nghiệp” ở HĐTN</text>

        ${card(322, 250, 276, 76, tint("#0891b2", 0.55))}
        <text x="340" y="274" font-size="13" font-weight="800" fill="#0891b2">THCS (4 năm • 11 tuổi)</text>
        <text x="340" y="296" font-size="11.5" fill="var(--text-primary)">Hiểu biết ban đầu về <tspan font-weight="800">kĩ thuật</tspan></text>
        <text x="340" y="314" font-size="11.5" font-weight="800" fill="var(--text-primary)">và hướng nghiệp</text>

        ${card(616, 250, 276, 76, tint("#7c3aed", 0.55))}
        <text x="634" y="274" font-size="13" font-weight="800" fill="#7c3aed">THPT (3 năm • 15 tuổi)</text>
        <text x="634" y="296" font-size="11.5" fill="var(--text-primary)">Cấp <tspan font-weight="800">bản lề</tspan> • Lựa chọn nghề</text>
        <text x="634" y="314" font-size="11.5" fill="var(--text-primary)">Ý thức <tspan font-weight="800">học tập suốt đời</tspan></text>
      `)
    },

    "3.2": {
      title: "Sơ đồ Cơ cấu Tổ chức Nhà trường Phổ thông",
      caption: "Hội đồng trường (số lẻ 7–15 theo TT 32/2020), Hiệu trưởng chịu TN cao nhất, Công đoàn gắn với GV.",
      svg: () => slideWrap("3.2", 3, "Cơ cấu Nhà trường Phổ thông (Thông tư 32/2020)", `
        ${card(60, 74, 240, 64, "#7c3aed", tint("#7c3aed", 0.09))}
        <text x="180" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">HỘI ĐỒNG TRƯỜNG</text>
        <text x="180" y="121" text-anchor="middle" font-size="11" fill="var(--text-primary)">Số lẻ 7–15 người • Định hướng</text>

        ${card(340, 74, 240, 64, "#0891b2", tint("#0891b2", 0.12))}
        <text x="460" y="100" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0891b2">HIỆU TRƯỞNG ★</text>
        <text x="460" y="121" text-anchor="middle" font-size="11" fill="var(--text-primary)">Chịu trách nhiệm CAO NHẤT</text>

        ${card(620, 74, 240, 64, "#059669", tint("#059669", 0.09))}
        <text x="740" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">CÔNG ĐOÀN • ĐOÀN • ĐỘI</text>
        <text x="740" y="121" text-anchor="middle" font-size="11" fill="var(--text-primary)">GV: Công đoàn • HS: Đoàn / Đội</text>

        ${arrowH(304, 336, 106, "#7c3aed")}
        ${arrowV(460, 140, 174, "#0891b2")}
        ${arrowH(616, 584, 106, "#059669")}

        ${card(320, 176, 280, 48, tint("#0891b2", 0.6))}
        <text x="460" y="198" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text-primary)">Phó Hiệu trưởng</text>
        <text x="460" y="214" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">Cùng chịu trách nhiệm trước cấp trên</text>

        <line x1="160" y1="244" x2="760" y2="244" stroke="var(--border-strong)" stroke-width="2"/>
        ${arrowV(460, 224, 244, "#0891b2")}
        ${arrowV(160, 244, 260, "#0891b2")}
        ${arrowV(460, 244, 260, "#0891b2")}
        ${arrowV(760, 244, 260, "#0891b2")}

        ${card(28, 262, 264, 62, tint("#2563eb", 0.55))}
        <text x="160" y="287" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">Tổ Chuyên môn</text>
        <text x="160" y="307" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Cùng môn / liên môn (dạy &amp; ngoại khóa)</text>

        ${card(328, 262, 264, 62, tint("#d97706", 0.55))}
        <text x="460" y="287" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">Tổ Văn phòng</text>
        <text x="460" y="307" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Hành chính, thiết bị, kế toán, y tế</text>

        ${card(628, 262, 264, 62, tint("#e11d48", 0.55))}
        <text x="760" y="287" text-anchor="middle" font-size="12.5" font-weight="800" fill="#e11d48">HĐ Thi đua Khen thưởng</text>
        <text x="760" y="307" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Thành lập vào ĐẦU NĂM HỌC</text>
      `)
    },

    "3.3": {
      title: "6 Nguyên tắc của Hoạt động Giáo dục",
      caption: "Học sinh vừa là đối tượng vừa là chủ thể — 6 nguyên tắc giúp GV dẫn dắt hài hòa giữa tập thể và cá nhân.",
      svg: () => slideWrap("3.3", 3, "Tương tác Biện chứng & 6 Nguyên tắc Hoạt động Giáo dục", `
        ${card(28, 72, 240, 254, tint("#0891b2", 0.55), tint("#0891b2", 0.05))}
        ${iconPerson(92, 128, "#0891b2", 1.15)}
        <text x="92" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="#0891b2">GV: Chủ đạo</text>
        ${arrowH(116, 174, 124, "#0891b2")}
        ${arrowH(174, 116, 138, "#059669")}
        ${iconPerson(204, 128, "#059669", 1.15)}
        <text x="204" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">HS: Chủ động</text>
        <line x1="48" y1="184" x2="248" y2="184" stroke="var(--border-color)"/>
        <text x="148" y="206" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text-primary)">4 ĐẶC ĐIỂM HĐGD</text>
        <text x="48" y="230" font-size="11.2" fill="var(--text-secondary)">• Tính mục đích (đích rõ ràng)</text>
        <text x="48" y="252" font-size="11.2" fill="var(--text-secondary)">• Phức hợp (MXH 4.0, lâu dài)</text>
        <text x="48" y="274" font-size="11.2" fill="var(--text-secondary)">• Tính cá biệt (mỗi HS 1 kiểu)</text>
        <text x="48" y="296" font-size="11.2" fill="var(--text-secondary)">• Thống nhất biện chứng</text>

        ${pill(296, 70, 210, "6 NGUYÊN TẮC VÀNG HĐGD", "#0891b2")}
        ${[
          ["1", "Đảm bảo tính MỤC ĐÍCH", "Hướng đến phẩm chất, năng lực", "#2563eb", 296, 106],
          ["2", "Gắn thực tiễn & PHỐI HỢP", "Trường (chủ đạo) + GĐ + XH", "#0891b2", 600, 106],
          ["3", "Trong & bằng TẬP THỂ", "Macarencô • Không cực đoan", "#059669", 296, 180],
          ["4", "TÔN TRỌNG + YÊU CẦU", "Vừa sức, khả thi, khích lệ", "#d97706", 600, 180],
          ["5", "Phù hợp LỨA TUỔI, cá nhân", "Hiểu tâm sinh lý từng em", "#7c3aed", 296, 254],
          ["6", "Hệ thống & LIÊN TỤC", "Vòng xoáy ốc, ôn củng cố nối tiếp", "#e11d48", 600, 254]
        ].map((g) => `
          ${card(g[4], g[5], 292, 64, tint(g[3], 0.55))}
          <circle cx="${g[4] + 28}" cy="${g[5] + 32}" r="16" fill="${g[3]}"/>
          <text x="${g[4] + 28}" y="${g[5] + 37.5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${g[0]}</text>
          <text x="${g[4] + 56}" y="${g[5] + 27}" font-size="12.5" font-weight="800" fill="var(--text-primary)">${g[1]}</text>
          <text x="${g[4] + 56}" y="${g[5] + 46}" font-size="11" fill="var(--text-secondary)">${g[2]}</text>
        `).join("")}
      `)
    },

    "3.4": {
      title: "Công thức 5–3–7 (CT GDPT 2018) & 3 Nhóm Phương pháp",
      caption: "Thuộc lòng 5 phẩm chất (Y–N–C–T–T), 3 năng lực chung, 7 năng lực đặc thù và cặp văn bản TT 27/2020 – TT 22/2021.",
      svg: () => slideWrap("3.4", 3, "Mục tiêu CT GDPT 2018 (5–3–7) & Phương pháp Giáo dục", `
        ${card(28, 76, 272, 162, tint("#2563eb", 0.55), tint("#2563eb", 0.05))}
        <text x="164" y="108" text-anchor="middle" font-size="28" font-weight="900" fill="#2563eb">5</text>
        <text x="164" y="130" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text-primary)">PHẨM CHẤT (Y–N–C–T–T)</text>
        <text x="164" y="158" text-anchor="middle" font-size="12" fill="var(--text-secondary)">Yêu nước • Nhân ái</text>
        <text x="164" y="179" text-anchor="middle" font-size="12" fill="var(--text-secondary)">Chăm chỉ • Trung thực</text>
        <text x="164" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Trách nhiệm</text>

        ${card(324, 76, 272, 162, tint("#059669", 0.55), tint("#059669", 0.05))}
        <text x="460" y="108" text-anchor="middle" font-size="28" font-weight="900" fill="#059669">3</text>
        <text x="460" y="130" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text-primary)">NĂNG LỰC CHUNG</text>
        <text x="460" y="158" text-anchor="middle" font-size="12" fill="var(--text-secondary)">1. Tự chủ và tự học</text>
        <text x="460" y="179" text-anchor="middle" font-size="12" fill="var(--text-secondary)">2. Giao tiếp và hợp tác</text>
        <text x="460" y="200" text-anchor="middle" font-size="12" fill="var(--text-secondary)">3. Giải quyết VĐ &amp; sáng tạo</text>

        ${card(620, 76, 272, 162, tint("#7c3aed", 0.55), tint("#7c3aed", 0.05))}
        <text x="756" y="108" text-anchor="middle" font-size="28" font-weight="900" fill="#7c3aed">7</text>
        <text x="756" y="130" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text-primary)">NĂNG LỰC ĐẶC THÙ</text>
        <text x="756" y="158" text-anchor="middle" font-size="12" fill="var(--text-secondary)">Ngôn ngữ • Tính toán • KH</text>
        <text x="756" y="179" text-anchor="middle" font-size="12" fill="var(--text-secondary)">Công nghệ • Tin học</text>
        <text x="756" y="200" text-anchor="middle" font-size="12" fill="var(--text-secondary)">Thẩm mĩ • Thể chất</text>

        ${card(28, 256, 568, 70, "var(--border-strong)")}
        <text x="46" y="279" font-size="12" font-weight="800" fill="#0891b2">3 NHÓM PHƯƠNG PHÁP GD</text>
        <text x="46" y="301" font-size="11.5" fill="var(--text-primary)">• <tspan font-weight="700">Ngôn ngữ:</tspan> Thuyết trình, Đàm thoại  • <tspan font-weight="700">Trải nghiệm:</tspan> GQVĐ (4 bước), Thực hành, Dự án</text>
        <text x="46" y="318" font-size="11" fill="var(--text-secondary)">• <tspan font-weight="700">Kích thích–điều chỉnh:</tspan> Thi đua, Khen thưởng, Trách phạt (<tspan fill="#dc2626" font-weight="700">KHÔNG phạt tập thể!</tspan>)</text>

        ${card(612, 256, 280, 70, "#d97706", tint("#d97706", 0.08))}
        <text x="752" y="279" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">CHUẨN ĐÁNH GIÁ HS</text>
        <text x="752" y="300" text-anchor="middle" font-size="11.8" font-weight="700" fill="var(--text-primary)">Tiểu học: TT 27/2020</text>
        <text x="752" y="317" text-anchor="middle" font-size="11.8" font-weight="700" fill="var(--text-primary)">THCS &amp; THPT: TT 22/2021</text>
      `)
    },

    "3.5": {
      title: "Quy trình 5 Bước Xử lí Tình huống Sư phạm",
      caption: "Công thức giải mọi câu tình huống tự luận & trắc nghiệm — luôn bình tĩnh tìm nguyên nhân trước.",
      svg: () => slideWrap("3.5", 3, "Sơ đồ 5 Bước Xử lí Tình huống Giáo dục Chuẩn HCMUE", `
        ${[
          { x: 28, c: "#2563eb", n: "B1", t: "Phân tích", t2: "dữ kiện", d: "Tóm tắt ngữ cảnh,", d2: "tâm lý & yếu tố chính" },
          { x: 204, c: "#0891b2", n: "B2", t: "Biểu đạt", t2: "vấn đề", d: "Nêu rõ nhiệm vụ cốt", d2: "lõi cần giải quyết" },
          { x: 380, c: "#059669", n: "B3", t: "Giả thuyết &", t2: "chọn tối ưu", d: "Liệt kê cách khả thi,", d2: "so ưu–nhược & chọn" },
          { x: 556, c: "#d97706", n: "B4", t: "Chứng minh", t2: "giả thuyết", d: "Dùng TLH, GDH và", d2: "pháp lý để giải thích" },
          { x: 732, c: "#7c3aed", n: "B5", t: "Kết luận", t2: "sư phạm", d: "Rút kinh nghiệm &", d2: "biện pháp phòng ngừa" }
        ].map((s, i) => `
          ${card(s.x, 86, 160, 174, tint(s.c, 0.6), tint(s.c, 0.06))}
          <rect x="${s.x + 54}" y="102" width="52" height="32" rx="16" fill="${s.c}"/>
          <text x="${s.x + 80}" y="123" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${s.n}</text>
          <text x="${s.x + 80}" y="160" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--text-primary)">${s.t}</text>
          <text x="${s.x + 80}" y="179" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--text-primary)">${s.t2}</text>
          <line x1="${s.x + 24}" y1="196" x2="${s.x + 136}" y2="196" stroke="${tint(s.c, 0.35)}" stroke-width="1.4"/>
          <text x="${s.x + 80}" y="218" text-anchor="middle" font-size="11" fill="var(--text-secondary)">${s.d}</text>
          <text x="${s.x + 80}" y="236" text-anchor="middle" font-size="11" fill="var(--text-secondary)">${s.d2}</text>
          ${i < 4 ? arrowH(s.x + 162, s.x + 175, 173, s.c) : ""}
        `).join("")}

        ${card(28, 278, 864, 48, "#059669", tint("#059669", 0.09))}
        <text x="460" y="307" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">NGUYÊN TẮC VÀNG:  Bình tĩnh  →  Tìm nguyên nhân trước  →  Không làm mất mặt HS trước lớp  →  Tôn trọng + Yêu cầu hợp lí</text>
      `)
    },

    // ===================== CHƯƠNG 4 =====================
    "4.1": {
      title: "4 Chức năng của Giáo viên Chủ nhiệm",
      caption: "Trái tim của công tác chủ nhiệm là vai trò CỐ VẤN cho hoạt động tự quản — không làm thay, không khoán trắng.",
      svg: () => slideWrap("4.1", 4, "Bản đồ 4 Chức năng Cốt lõi của Giáo viên Chủ nhiệm", `
        ${card(28, 88, 250, 96, tint("#059669", 0.55))}
        <text x="46" y="114" font-size="12" font-weight="800" fill="#059669">1. ĐẦU TIÊN</text>
        <text x="46" y="136" font-size="13" font-weight="800" fill="var(--text-primary)">Quản lí – GD toàn diện</text>
        <text x="46" y="156" font-size="11.2" fill="var(--text-secondary)">Thay mặt Hiệu trưởng phụ</text>
        <text x="46" y="172" font-size="11.2" fill="var(--text-secondary)">trách một lớp học</text>

        ${card(28, 212, 250, 96, "#059669", tint("#059669", 0.1))}
        <text x="46" y="238" font-size="12" font-weight="800" fill="#059669">2. ĐẶC TRƯNG NHẤT ★</text>
        <text x="46" y="260" font-size="13" font-weight="800" fill="var(--text-primary)">Cố vấn tự quản</text>
        <text x="46" y="280" font-size="11.2" fill="var(--text-secondary)">Không làm thay, không</text>
        <text x="46" y="296" font-size="11.2" fill="var(--text-secondary)">“khoán trắng” thả lỏng</text>

        ${card(642, 88, 250, 96, tint("#0891b2", 0.55))}
        <text x="660" y="114" font-size="12" font-weight="800" fill="#0891b2">3. CẦU NỐI TRONG TRƯỜNG</text>
        <text x="660" y="136" font-size="13" font-weight="800" fill="var(--text-primary)">Tập thể HS ↔ BGH</text>
        <text x="660" y="156" font-size="11.2" fill="var(--text-secondary)">Truyền đạt chủ trương &amp;</text>
        <text x="660" y="172" font-size="11.2" fill="var(--text-secondary)">bảo vệ quyền lợi HS</text>

        ${card(642, 212, 250, 96, tint("#d97706", 0.55))}
        <text x="660" y="238" font-size="12" font-weight="800" fill="#d97706">4. PHỐI HỢP BÊN NGOÀI</text>
        <text x="660" y="260" font-size="13" font-weight="800" fill="var(--text-primary)">Gia đình &amp; Cộng đồng</text>
        <text x="660" y="280" font-size="11.2" fill="var(--text-secondary)">Cha mẹ HS, Ban ĐD CMHS,</text>
        <text x="660" y="296" font-size="11.2" fill="var(--text-secondary)">chính quyền địa phương</text>

        <circle cx="460" cy="198" r="78" fill="${tint("#059669", 0.14)}" stroke="#059669" stroke-width="2.6"/>
        ${iconPerson(460, 178, "#059669", 1.35)}
        <text x="460" y="218" text-anchor="middle" font-size="15" font-weight="900" fill="#059669">GVCN</text>
        <text x="460" y="236" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text-primary)">1 lớp / 1 GVCN</text>
        <text x="460" y="252" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Chịu TN chất lượng GD</text>

        <line x1="278" y1="136" x2="386" y2="174" stroke="#059669" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="278" y1="260" x2="386" y2="222" stroke="#059669" stroke-width="2.4"/>
        <line x1="642" y1="136" x2="534" y2="174" stroke="#0891b2" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="642" y1="260" x2="534" y2="222" stroke="#d97706" stroke-width="2" stroke-dasharray="5 4"/>
      `)
    },

    "4.2": {
      title: "5 Cách Tìm hiểu HS & Kế hoạch Chủ nhiệm 6 Bước",
      caption: "Thuộc thứ tự thần chú P – M – N – B – P – Đ và nhớ 3 loại hồ sơ chuẩn (lí lịch, học bạ, sổ liên lạc).",
      svg: () => slideWrap("4.2", 4, "5 Cách Tìm hiểu HS & Thứ tự 6 Bước Kế hoạch (P–M–N–B–P–Đ)", `
        ${pill(28, 70, 290, "5 CÁCH TÌM HIỂU LỚP (VIỆC LÀM ĐẦU TIÊN)", "#059669")}
        ${[
          "1. Hồ sơ chuẩn: Lí lịch, Học bạ, Sổ liên lạc",
          "2. Trao đổi, trò chuyện tâm tình",
          "3. Quan sát có chủ định / ngẫu nhiên",
          "4. Nghiên cứu sản phẩm (bài làm, báo tường)",
          "5. Phiếu hỏi, phiếu khảo sát"
        ].map((t, i) => `
          ${card(28, 104 + i * 38, 356, 32, tint("#059669", 0.4), "var(--bg-surface)", 8)}
          <text x="44" y="${124.5 + i * 38}" font-size="11.5" font-weight="700" fill="var(--text-primary)">${t}</text>
        `).join("")}
        ${card(28, 296, 356, 32, "#dc2626", tint("#dc2626", 0.08), 8)}
        <text x="206" y="316" text-anchor="middle" font-size="10.8" font-weight="800" fill="#dc2626">Bẫy: Đơn chuyển lớp / KT lấy điểm ≠ tìm hiểu HS!</text>

        ${pill(416, 70, 320, "6 BƯỚC KẾ HOẠCH CHỦ NHIỆM (ĐÚNG THỨ TỰ!)", "#0891b2")}
        ${[
          ["P", "1. Phân tích đặc điểm lớp", 416, 106, "#2563eb"],
          ["M", "2. Xác định Mục tiêu / chỉ tiêu", 662, 106, "#0891b2"],
          ["N", "3. Xây dựng Nội dung HĐGD", 416, 174, "#059669"],
          ["B", "4. Biện pháp & điều kiện", 662, 174, "#d97706"],
          ["P", "5. Phân công & tiến độ", 416, 242, "#7c3aed"],
          ["Đ", "6. Định hướng KT & điều chỉnh", 662, 242, "#e11d48"]
        ].map((s) => `
          ${card(s[2], s[3], 230, 52, tint(s[4], 0.55))}
          <rect x="${s[2] + 10}" y="${s[3] + 10}" width="32" height="32" rx="8" fill="${s[4]}"/>
          <text x="${s[2] + 26}" y="${s[3] + 32}" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">${s[0]}</text>
          <text x="${s[2] + 50}" y="${s[3] + 30}" font-size="11.5" font-weight="800" fill="var(--text-primary)">${s[1]}</text>
        `).join("")}
        ${arrowH(647, 661, 132, "#2563eb")}
        <path d="M777,159 L777,166 L531,166 L531,173" fill="none" stroke="#0891b2" stroke-width="1.8"/>
        ${arrowH(647, 661, 200, "#059669")}
        <path d="M777,227 L777,234 L531,234 L531,241" fill="none" stroke="#d97706" stroke-width="1.8"/>
        ${arrowH(647, 661, 268, "#7c3aed")}

        ${card(416, 302, 476, 28, tint("#0891b2", 0.5), tint("#0891b2", 0.08), 8)}
        <text x="654" y="320" text-anchor="middle" font-size="11" font-weight="800" fill="#0891b2">3 Tính chất KHCN: Toàn diện  •  Cụ thể  •  Trọng tâm</text>
      `)
    },

    "4.3": {
      title: "3 Giai đoạn Phát triển Tập thể Học sinh",
      caption: "Từ rời rạc (GĐ1) → phân hóa 3 nhóm (GĐ2) → dư luận tập thể lành mạnh (GĐ3). Ban cán sự là cánh tay đắc lực nhất.",
      svg: () => slideWrap("4.3", 4, "3 Giai đoạn Phát triển Tập thể HS & 4 Đặc trưng Chủ yếu", `
        ${card(28, 178, 266, 138, tint("#d97706", 0.55), tint("#d97706", 0.06))}
        <rect x="44" y="192" width="128" height="22" rx="11" fill="#d97706"/>
        <text x="108" y="207" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">GIAI ĐOẠN 1</text>
        <text x="44" y="236" font-size="14" font-weight="800" fill="var(--text-primary)">Hình thành (Rời rạc)</text>
        <text x="44" y="258" font-size="11.5" fill="var(--text-secondary)">• Kỷ luật, gắn kết còn yếu</text>
        <text x="44" y="278" font-size="11.5" fill="var(--text-secondary)">• GVCN <tspan font-weight="800" fill="var(--text-primary)">trực tiếp</tspan> tổ chức,</text>
        <text x="44" y="295" font-size="11.5" fill="var(--text-secondary)">  đề ra yêu cầu rõ ràng</text>

        ${arrowH(296, 323, 214, "#0891b2")}

        ${card(326, 130, 268, 186, tint("#0891b2", 0.55), tint("#0891b2", 0.06))}
        <rect x="342" y="144" width="128" height="22" rx="11" fill="#0891b2"/>
        <text x="406" y="159" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">GIAI ĐOẠN 2</text>
        <text x="342" y="188" font-size="14" font-weight="800" fill="var(--text-primary)">Phát triển (Phân hóa)</text>
        <rect x="342" y="202" width="236" height="26" rx="7" fill="${tint("#059669", 0.14)}"/>
        <text x="354" y="219" font-size="11.2" font-weight="800" fill="#059669">● Nhóm tích cực (hạt nhân nòng cốt)</text>
        <rect x="342" y="234" width="236" height="26" rx="7" fill="${tint("#d97706", 0.14)}"/>
        <text x="354" y="251" font-size="11.2" font-weight="700" fill="#d97706">● Nhóm chậm tiến</text>
        <rect x="342" y="266" width="236" height="26" rx="7" fill="${tint("#dc2626", 0.14)}"/>
        <text x="354" y="283" font-size="11.2" font-weight="700" fill="#dc2626">● Nhóm cá biệt (chống kỷ luật)</text>

        ${arrowH(596, 623, 184, "#059669")}

        ${card(626, 82, 266, 234, "#059669", tint("#059669", 0.09))}
        <rect x="642" y="96" width="128" height="22" rx="11" fill="#059669"/>
        <text x="706" y="111" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">GIAI ĐOẠN 3 ★</text>
        <text x="642" y="140" font-size="14" font-weight="800" fill="var(--text-primary)">Phát triển vững mạnh</text>
        ${iconStar(858, 128, "#059669", 14)}
        <rect x="642" y="156" width="234" height="50" rx="10" fill="var(--bg-surface)" stroke="#059669" stroke-width="1.4"/>
        <text x="759" y="177" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">DƯ LUẬN TẬP THỂ LÀNH MẠNH</text>
        <text x="759" y="196" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">Yếu tố điều chỉnh hành vi mạnh nhất</text>
        <text x="642" y="232" font-size="11.5" fill="var(--text-secondary)">• Kỷ luật tự giác, truyền thống</text>
        <text x="642" y="254" font-size="11.5" fill="var(--text-secondary)">• GVCN <tspan font-weight="800" fill="var(--text-primary)">chỉ đạo, định hướng</tspan></text>
        <text x="642" y="276" font-size="11.5" fill="var(--text-secondary)">• Ban cán sự: bầu <tspan font-weight="800" fill="#059669">dân chủ</tspan></text>
        <text x="642" y="298" font-size="10.5" font-weight="800" fill="#dc2626">Bẫy: “Có tiêu chí chung” ≠ đặc trưng!</text>

        ${card(28, 76, 266, 82, "var(--border-strong)", "var(--bg-surface)", 12)}
        <text x="44" y="99" font-size="11.2" font-weight="800" fill="#059669">4 ĐẶC TRƯNG TẬP THỂ HS</text>
        <text x="44" y="119" font-size="11" fill="var(--text-primary)">1. Mục đích chung  •  2. Hoạt động chung</text>
        <text x="44" y="138" font-size="11" fill="var(--text-primary)">3. Quan hệ phức hợp • 4. Cán bộ tự quản</text>
      `)
    },

    "4.4": {
      title: "Môi trường Lớp học An toàn & Đánh giá Rèn luyện",
      caption: "2 thành tố môi trường an toàn (Vật chất + Tâm lí–XH) và trách nhiệm đánh giá theo Điều 16 TT 27/2020 & Điều 20 TT 22/2021.",
      svg: () => slideWrap("4.4", 4, "Môi trường Giáo dục An toàn & Trách nhiệm Đánh giá GVCN", `
        ${pill(28, 72, 270, "2 THÀNH TỐ MÔI TRƯỜNG AN TOÀN", "#059669")}
        ${card(28, 108, 198, 148, tint("#0891b2", 0.55))}
        ${iconSchool(127, 152, "#0891b2", 0.95)}
        <text x="127" y="192" text-anchor="middle" font-size="13" font-weight="800" fill="#0891b2">VẬT CHẤT</text>
        <text x="127" y="214" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Bàn ghế, ánh sáng,</text>
        <text x="127" y="232" text-anchor="middle" font-size="11" fill="var(--text-secondary)">vệ sinh, trang trí</text>

        ${card(242, 108, 198, 148, tint("#059669", 0.55))}
        ${iconHeart(341, 152, "#059669", 1.2)}
        <text x="341" y="192" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">TÂM LÍ – XÃ HỘI</text>
        <text x="341" y="214" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Vui tươi, thân thiện,</text>
        <text x="341" y="232" text-anchor="middle" font-size="11" fill="var(--text-secondary)">không bạo lực học đường</text>

        ${card(28, 272, 412, 54, "#dc2626", tint("#dc2626", 0.08), 10)}
        <text x="234" y="295" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">TỔ CHỨC GD TOÀN DIỆN — ĐỪNG MẮC BẪY!</text>
        <text x="234" y="313" text-anchor="middle" font-size="11" fill="var(--text-primary)">Giữ nề nếp ổn định (KHÔNG “đổi mới nội quy liên tục” &amp; KHÔNG giữ quỹ lớp!)</text>

        ${pill(474, 72, 260, "TRÁCH NHIỆM ĐÁNH GIÁ CỦA GVCN", "#7c3aed")}
        ${card(474, 108, 418, 92, tint("#2563eb", 0.55), tint("#2563eb", 0.05))}
        <text x="494" y="135" font-size="13" font-weight="800" fill="#2563eb">Tiểu học • Điều 16 TT 27/2020/TT-BGDĐT</text>
        <text x="494" y="159" font-size="11.8" fill="var(--text-primary)">4 trách nhiệm đánh giá học sinh tiểu học</text>
        <text x="494" y="180" font-size="11" fill="var(--text-secondary)">Theo dõi tiến bộ, nhận xét thường xuyên &amp; định kỳ</text>

        ${card(474, 214, 418, 112, tint("#7c3aed", 0.6), tint("#7c3aed", 0.06))}
        <text x="494" y="241" font-size="13" font-weight="800" fill="#7c3aed">THCS &amp; THPT • Điều 20 TT 22/2021/TT-BGDĐT ★</text>
        <text x="494" y="264" font-size="11.6" fill="var(--text-primary)">• Đánh giá rèn luyện <tspan font-weight="800">từng học kì &amp; cả năm học</tspan></text>
        <text x="494" y="285" font-size="11.6" fill="var(--text-primary)">• Xác nhận sửa điểm, tổng hợp học bạ, lên lớp</text>
        <text x="494" y="306" font-size="11.2" fill="var(--text-secondary)">• Thông báo kết quả riêng cho cha mẹ học sinh</text>
      `)
    },

    // ===================== CHƯƠNG 5 =====================
    "5.1": {
      title: "HĐNGLL (2006) vs. HĐTN-HN (2018)",
      caption: "Điểm đột phá lớn nhất: HĐTN-HN 2018 bắt buộc, 105 tiết/năm và được đánh giá như một môn học!",
      svg: () => slideWrap("5.1", 5, "Bước nhảy từ HĐNGLL (2006) sang HĐTN-HN (2018)", `
        ${card(28, 78, 370, 178, "var(--border-strong)", "var(--bg-subtle)")}
        <text x="213" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="var(--text-secondary)">HĐNGLL (CT 2006)</text>
        <text x="52" y="142" font-size="12" fill="var(--text-secondary)">• Tính chất bổ trợ, ngoại khóa</text>
        <text x="52" y="170" font-size="12" fill="var(--text-secondary)">• Ít chuẩn YCCĐ bắt buộc theo lớp</text>
        <text x="52" y="198" font-size="12" fill="var(--text-secondary)">• Chưa coi tương đương 1 môn học</text>
        <text x="52" y="226" font-size="12" fill="var(--text-secondary)">• Nặng phong trào, hình thức</text>

        ${arrowH(406, 514, 166, "#d97706")}
        <rect x="415" y="126" width="90" height="24" rx="12" fill="#d97706"/>
        <text x="460" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">ĐỘT PHÁ</text>

        ${card(522, 78, 370, 178, "#d97706", tint("#d97706", 0.09))}
        <text x="707" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="#d97706">HĐTN &amp; HĐTN-HN (CT 2018) ★</text>
        <text x="546" y="142" font-size="12.2" font-weight="700" fill="var(--text-primary)">• Bắt buộc, đánh giá <tspan fill="#d97706">như 1 môn học</tspan></text>
        <text x="546" y="170" font-size="12" fill="var(--text-primary)">• Thời lượng: <tspan font-weight="800">105 tiết/năm</tspan> (3t × 35 tuần)</text>
        <text x="546" y="198" font-size="12" fill="var(--text-primary)">• Chức năng trội: giá trị, chuẩn mực, KNS</text>
        <text x="546" y="226" font-size="12" fill="var(--text-primary)">• Tên gọi: TH = HĐTN • THCS/PT = HĐTN-HN</text>

        ${card(28, 274, 864, 54, tint("#d97706", 0.55), "var(--bg-surface)")}
        <text x="460" y="297" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">VAI TRÒ NHÀ GIÁO DỤC:  ĐỊNH HƯỚNG  •  TỔ CHỨC  •  THIẾT KẾ</text>
        <text x="460" y="316" text-anchor="middle" font-size="11.2" fill="var(--text-secondary)">Nội dung triển khai xuyên suốt theo <tspan font-weight="700" fill="var(--text-primary)">MẠCH NỘI DUNG</tspan> (vòng xoáy ốc đồng tâm) — KHÔNG “cầm tay chỉ việc” HS!</text>
      `)
    },

    "5.2": {
      title: "Biểu đồ Tỷ trọng 4 Mạch Nội dung HĐTN-HN (3 Cấp)",
      caption: "Học thuộc qua biểu đồ cột chồng 100%: Bản thân giảm 60→40→30%, Hướng nghiệp tăng 10→20→30%!",
      svg: () => slideWrap("5.2", 5, "Biểu đồ 100% Tỷ trọng 4 Mạch Nội dung theo Cấp học", `
        ${[
          { label: "Tiểu học", y: 86, segs: [60, 20, 10, 10] },
          { label: "THCS", y: 150, segs: [40, 25, 15, 20] },
          { label: "THPT", y: 214, segs: [30, 25, 15, 30] }
        ].map((row) => {
          const cols = ["#2563eb", "#059669", "#0891b2", "#d97706"];
          let curX = 128;
          const totalW = 758;
          const bars = row.segs.map((pct, i) => {
            const w = (pct / 100) * totalW;
            const b = `<rect x="${curX}" y="${row.y}" width="${w - 2}" height="46" rx="8" fill="${cols[i]}" opacity="0.9"/>
              <text x="${curX + w / 2 - 1}" y="${row.y + 28}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">${pct}%</text>`;
            curX += w;
            return b;
          }).join("");
          return `<text x="28" y="${row.y + 29}" font-size="14.5" font-weight="800" fill="var(--text-primary)">${row.label}</text>${bars}`;
        }).join("")}

        ${[
          { x: 28, c: "#2563eb", t: "Bản thân (60→40→30%)", sub: "Chủ động, cảm xúc, kỷ luật" },
          { x: 248, c: "#059669", t: "Xã hội (20→25→25%)", sub: "★ Chăm sóc gia đình, bạn bè" },
          { x: 468, c: "#0891b2", t: "Tự nhiên (10→15→15%)", sub: "Khám phá, bảo vệ môi trường" },
          { x: 688, c: "#d97706", t: "Hướng nghiệp (10→20→30%)", sub: "3 thành tố gắn chữ “nghề nghiệp”" }
        ].map((l) => `
          ${card(l.x, 276, 204, 54, tint(l.c, 0.5), "var(--bg-surface)", 10)}
          <rect x="${l.x + 12}" y="290" width="12" height="12" rx="3" fill="${l.c}"/>
          <text x="${l.x + 30}" y="301" font-size="11" font-weight="800" fill="${l.c}">${l.t}</text>
          <text x="${l.x + 12}" y="319" font-size="10.5" fill="var(--text-secondary)">${l.sub}</text>
        `).join("")}
      `)
    },

    "5.3": {
      title: "4 Loại hình Tổ chức & 4 Nhóm Phương thức",
      caption: "3 loại hình bắt buộc + 1 tự chọn (CLB). Cực hay bẫy: Dự án = Nghiên cứu, Tình nguyện = Cống hiến!",
      svg: () => slideWrap("5.3", 5, "4 Loại hình (3 Bắt buộc + 1 Tự chọn) & 4 Phương thức", `
        ${pill(28, 70, 232, "4 LOẠI HÌNH TỔ CHỨC HĐTN-HN", "#d97706")}
        ${card(28, 106, 286, 152, tint("#059669", 0.55), tint("#059669", 0.05))}
        <text x="46" y="130" font-size="11.5" font-weight="800" fill="#059669">3 LOẠI HÌNH BẮT BUỘC</text>
        <text x="46" y="158" font-size="12.5" font-weight="700" fill="var(--text-primary)">1. Sinh hoạt dưới cờ</text>
        <text x="46" y="186" font-size="12.5" font-weight="700" fill="var(--text-primary)">2. HĐGD theo chủ đề</text>
        <text x="60" y="205" font-size="10.8" fill="var(--text-secondary)">(2 dạng: Thường xuyên &amp; Định kỳ)</text>
        <text x="46" y="232" font-size="12.5" font-weight="700" fill="var(--text-primary)">3. Sinh hoạt lớp</text>
        <text x="60" y="249" font-size="10.8" fill="var(--text-secondary)">(Hành chính + HĐTN)</text>

        ${card(28, 268, 286, 60, "#d97706", tint("#d97706", 0.1))}
        <text x="46" y="292" font-size="11.5" font-weight="800" fill="#d97706">1 TỰ CHỌN (KHÔNG BẮT BUỘC) ★</text>
        <text x="46" y="314" font-size="12.5" font-weight="800" fill="var(--text-primary)">4. Câu lạc bộ (năng khiếu đặc biệt)</text>

        ${pill(344, 70, 232, "4 NHÓM PHƯƠNG THỨC TỔ CHỨC", "#0891b2")}
        ${[
          { x: 344, y: 106, c: "#0891b2", t: "1. KHÁM PHÁ", d: "Tham quan, dã ngoại,", d2: "thực địa, cắm trại, khảo sát" },
          { x: 626, y: 106, c: "#7c3aed", t: "2. THỂ NGHIỆM – TƯƠNG TÁC", d: "Diễn đàn, giao lưu, tọa đàm,", d2: "sân khấu tương tác, trò chơi" },
          { x: 344, y: 204, c: "#059669", t: "3. CỐNG HIẾN", d: "Tình nguyện, nhân đạo,", d2: "lao động công ích" },
          { x: 626, y: 204, c: "#dc2626", t: "4. NGHIÊN CỨU ★", d: "Đề tài NCKH, khảo sát,", d2: "TỔ CHỨC DỰ ÁN (Project)" }
        ].map((m) => `
          ${card(m.x, m.y, 266, 86, tint(m.c, 0.55))}
          <rect x="${m.x + 14}" y="${m.y + 12}" width="238" height="24" rx="7" fill="${tint(m.c, 0.14)}"/>
          <text x="${m.x + 133}" y="${m.y + 28}" text-anchor="middle" font-size="11.5" font-weight="800" fill="${m.c}">${m.t}</text>
          <text x="${m.x + 133}" y="${m.y + 54}" text-anchor="middle" font-size="11.5" fill="var(--text-primary)">${m.d}</text>
          <text x="${m.x + 133}" y="${m.y + 72}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-secondary)">${m.d2}</text>
        `).join("")}

        ${card(344, 300, 548, 28, "var(--border-strong)", "var(--bg-surface)", 8)}
        <text x="618" y="318" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">Tiến trình hợp tác nhóm (Đề tổng ôn 2): <tspan font-weight="800" fill="#d97706">3 bước cơ bản</tspan> (Giao NV → Thực hiện → Báo cáo &amp; đánh giá)</text>
      `)
    },

    "5.4": {
      title: "Ma trận 4 Phương pháp Đánh giá HĐTN-HN (Chống bẫy!)",
      caption: "Ghi nhớ cặp bẫy kinh điển: Phiếu ghi chép = Quan sát • Hồ sơ học tập = Sản phẩm • Bảng khảo sát = Trao đổi ý kiến.",
      svg: () => slideWrap("5.4", 5, "Động từ Mục tiêu & Ma trận 4 Công cụ Đánh giá HĐTN-HN", `
        ${[
          { x: 28, c: "#2563eb", l: "NHẬN BIẾT", v: "kể, nêu, nhận diện, làm quen" },
          { x: 248, c: "#0891b2", l: "THÔNG HIỂU", v: "miêu tả, mô tả, giải thích" },
          { x: 468, c: "#059669", l: "VẬN DỤNG", v: "thực hiện, khảo sát, lập KH" },
          { x: 688, c: "#d97706", l: "PT / ĐÁNH GIÁ", v: "phân tích, đánh giá, đề xuất" }
        ].map((b, i) => `
          <rect x="${b.x}" y="72" width="204" height="50" rx="10" fill="${tint(b.c, 0.12)}" stroke="${b.c}" stroke-width="1.5"/>
          <text x="${b.x + 102}" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="${b.c}">${b.l}</text>
          <text x="${b.x + 102}" y="111" text-anchor="middle" font-size="10.8" font-weight="600" fill="var(--text-primary)">${b.v}</text>
          ${i < 3 ? arrowH(b.x + 206, b.x + 219, 97, b.c) : ""}
        `).join("")}

        ${[
          { x: 28, c: "#059669", t: "QUAN SÁT", ok: "Thang đo • Bảng kiểm\nPhiếu ghi chép", no: "≠ Phương tiện minh chứng" },
          { x: 248, c: "#7c3aed", t: "TRAO ĐỔI Ý KIẾN", ok: "Bảng khảo sát • Thang đo\nPhiếu đánh giá tiêu chí", no: "≠ Hồ sơ học tập" },
          { x: 468, c: "#d97706", t: "ĐÁNH GIÁ SẢN PHẨM", ok: "Thang ĐG • Bảng kiểm\nPhiếu ĐG • Hồ sơ học tập", no: "≠ Bảng khảo sát" },
          { x: 688, c: "#2563eb", t: "TRẮC NGHIỆM (VIẾT)", ok: "TN khách quan • Tự luận\nngắn • Bảng KWLH", no: "≠ Phiếu ghi chép" }
        ].map((g) => `
          ${card(g.x, 142, 204, 152, tint(g.c, 0.6))}
          <rect x="${g.x}" y="142" width="204" height="34" rx="14" fill="${g.c}"/>
          <text x="${g.x + 102}" y="163" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${g.t}</text>
          <text x="${g.x + 102}" y="196" text-anchor="middle" font-size="10.5" font-weight="800" fill="${g.c}">CÔNG CỤ CHUẨN</text>
          ${g.ok.split("\n").map((ln, idx) => `<text x="${g.x + 102}" y="${216 + idx * 18}" text-anchor="middle" font-size="11.2" font-weight="600" fill="var(--text-primary)">${ln}</text>`).join("")}
          <rect x="${g.x + 12}" y="252" width="180" height="28" rx="7" fill="${tint("#dc2626", 0.12)}"/>
          <text x="${g.x + 102}" y="270" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">${g.no}</text>
        `).join("")}

        ${card(28, 306, 864, 28, "var(--border-strong)", "var(--bg-surface)", 8)}
        <text x="460" y="324" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--text-secondary)">Mục đích đánh giá: Đo tiến bộ &amp; YCCĐ để điều chỉnh tổ chức — <tspan fill="#dc2626" font-weight="800">KHÔNG phải để “hạn chế bớt việc tổ chức thường xuyên”!</tspan></text>
      `)
    },

    "5.5": {
      title: "3 Điều kiện Tổ chức & Quy trình 5 Bước Thiết kế Chủ đề HĐTN",
      caption: "Năng lực đội ngũ là điều kiện hàng đầu • Bước 4 chuẩn bị từ CẢ 2 PHÍA (GV & HS) • Bước 5 thiết kế chuỗi tiến trình trải nghiệm.",
      svg: () => slideWrap("5.5", 5, "3 Điều kiện Đảm bảo & Quy trình 5 Bước Thiết kế Chủ đề HĐTN", `
        ${pill(28, 70, 270, "3 ĐIỀU KIỆN TỔ CHỨC (Mục 5.5)", "#0891b2")}
        ${[
          { y: 108, c: "#d97706", t: "1. Năng lực đội ngũ CBQL & GV ★", d: "Điều kiện HÀNG ĐẦU quyết định chất lượng" },
          { y: 176, c: "#0891b2", t: "2. CSVC, thiết bị & tài chính", d: "1 phòng/lớp, phòng chức năng, kinh phí HĐ" },
          { y: 244, c: "#059669", t: "3. Sự đồng thuận lực lượng XH", d: "Cấp ủy, chính quyền, CMHS, Đoàn – Đội – Hội" }
        ].map((cond) => `
          ${card(28, cond.y, 296, 56, tint(cond.c, 0.55))}
          <rect x="28" y="${cond.y}" width="8" height="56" rx="4" fill="${cond.c}"/>
          <text x="46" y="${cond.y + 23}" font-size="11.8" font-weight="800" fill="${cond.c}">${cond.t}</text>
          <text x="46" y="${cond.y + 42}" font-size="10.8" fill="var(--text-secondary)">${cond.d}</text>
        `).join("")}

        ${pill(348, 70, 340, "QUY TRÌNH 5 BƯỚC THIẾT KẾ CHỦ ĐỀ (Mục 5.6)", "#2563eb")}
        ${[
          { y: 108, n: "1", c: "#2563eb", t: "Xác định chủ đề, mục tiêu, YCCĐ", d: "Tên ngắn gọn, hấp dẫn • YCCĐ đo lường được" },
          { y: 152, n: "2", c: "#7c3aed", t: "Thiết kế nội dung các hoạt động", d: "Cụ thể hóa YCCĐ thành các hoạt động chính" },
          { y: 196, n: "3", c: "#0891b2", t: "Chọn hình thức, PP, phương tiện", d: "1 PP chủ đạo + các PP/công cụ hỗ trợ" },
          { y: 240, n: "4", c: "#059669", t: "Chuẩn bị tổ chức chủ đề ★", d: "Chuẩn bị đồng bộ cả về phía GV và phía HS" },
          { y: 284, n: "5", c: "#d97706", t: "Thiết kế tiến trình tổ chức HĐTN", d: "Khởi động → Khám phá → Rèn luyện → Vận dụng" }
        ].map((st) => `
          ${card(348, st.y, 544, 38, tint(st.c, 0.55))}
          <circle cx="370" cy="${st.y + 19}" r="12" fill="${st.c}"/>
          <text x="370" y="${st.y + 23.5}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${st.n}</text>
          <text x="392" y="${st.y + 23}" font-size="11.8" font-weight="800" fill="var(--text-primary)">${st.t}</text>
          <text x="880" y="${st.y + 23}" text-anchor="end" font-size="10.6" font-weight="600" fill="var(--text-secondary)">${st.d}</text>
        `).join("")}
      `)
    },

    // ===================== PHỤ LỤC ĐỀ CŨ (ID 6) =====================
    "6.1": {
      title: "4 Yếu tố Phát triển Nhân cách & Kim tự tháp “Tài”",
      caption: "4 từ khóa bất biến (Tiền đề – Điều kiện – Quyết định trực tiếp – Chủ đạo) và bậc thang Năng khiếu → Thiên tài.",
      svg: () => slideWrap("6.1", 6, "4 Yếu tố Phát triển Nhân cách & 4 Tầng Cấu trúc của “Tài”", `
        ${pill(28, 70, 290, "4 YẾU TỐ PHÁT TRIỂN NHÂN CÁCH", "#e11d48")}
        ${[
          { y: 108, c: "#7c3aed", t: "DI TRUYỀN (Bẩm sinh)", r: "TIỀN ĐỀ vật chất", d: "Tư chất, năng khiếu vốn có" },
          { y: 162, c: "#0891b2", t: "MÔI TRƯỜNG (TN & XH)", r: "ĐIỀU KIỆN", d: "“Ở chọn nơi, chơi chọn bạn”" },
          { y: 216, c: "#d97706", t: "HOẠT ĐỘNG & GIAO LƯU", r: "QUYẾT ĐỊNH trực tiếp", d: "HS chiếm lĩnh kinh nghiệm XH" },
          { y: 270, c: "#e11d48", t: "GIÁO DỤC ★", r: "CHỦ ĐẠO", d: "Định hướng, điều tiết cả 3 yếu tố" }
        ].map((f) => `
          ${card(28, f.y, 444, 46, tint(f.c, 0.55), f.c === "#e11d48" ? tint("#e11d48", 0.08) : "var(--bg-surface)", 10)}
          <rect x="28" y="${f.y}" width="8" height="46" rx="4" fill="${f.c}"/>
          <text x="48" y="${f.y + 20}" font-size="12" font-weight="800" fill="var(--text-primary)">${f.t}</text>
          <text x="48" y="${f.y + 37}" font-size="10.8" fill="var(--text-secondary)">${f.d}</text>
          <rect x="308" y="${f.y + 9}" width="150" height="28" rx="14" fill="${f.c}"/>
          <text x="383" y="${f.y + 27}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${f.r}</text>
        `).join("")}

        ${pill(520, 70, 260, "CẤU TRÚC 4 TẦNG CỦA “TÀI”", "#2563eb")}
        ${[
          { w: 170, y: 112, c: "#e11d48", t: "4. THIÊN TÀI", d: "Tầm vóc thời đại" },
          { w: 230, y: 164, c: "#d97706", t: "3. TÀI NĂNG", d: "Sáng tạo độc đáo" },
          { w: 290, y: 216, c: "#0891b2", t: "2. NĂNG LỰC", d: "Hình thành qua HĐ" },
          { w: 350, y: 268, c: "#059669", t: "1. NĂNG KHIẾU", d: "Mầm mống bẩm sinh" }
        ].map((st) => `
          <rect x="${706 - st.w / 2}" y="${st.y}" width="${st.w}" height="44" rx="11" fill="${tint(st.c, 0.14)}" stroke="${st.c}" stroke-width="2"/>
          <text x="706" y="${st.y + 20}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${st.c}">${st.t}</text>
          <text x="706" y="${st.y + 36}" text-anchor="middle" font-size="10.5" fill="var(--text-primary)">${st.d}</text>
        `).join("")}
        ${arrowV(518, 290, 128, "#e11d48")}
      `)
    },

    "6.2": {
      title: "Quá trình Dạy học: 3 Nhiệm vụ, Động lực & 5 Khâu",
      caption: "Mâu thuẫn bên trong tạo động lực dạy học; khâu Kiểm tra – Đánh giá giúp thu THÔNG TIN NGƯỢC.",
      svg: () => slideWrap("6.2", 6, "Quá trình Dạy học: 3 Nhiệm vụ • Động lực • 5 Khâu Cơ bản", `
        ${[
          { x: 28, c: "#2563eb", t: "1. GIÁO DƯỠNG", d: "Tri thức KH, kỹ năng, kỹ xảo" },
          { x: 230, c: "#059669", t: "2. GIÁO DỤC", d: "Thế giới quan, đạo đức" },
          { x: 432, c: "#7c3aed", t: "3. PHÁT TRIỂN", d: "Năng lực trí tuệ, tư duy" }
        ].map((t) => `
          ${card(t.x, 76, 188, 66, tint(t.c, 0.55))}
          <text x="${t.x + 94}" y="102" text-anchor="middle" font-size="12.5" font-weight="800" fill="${t.c}">${t.t}</text>
          <text x="${t.x + 94}" y="124" text-anchor="middle" font-size="11" fill="var(--text-primary)">${t.d}</text>
        `).join("")}

        ${card(640, 76, 252, 118, "#e11d48", tint("#e11d48", 0.08))}
        <text x="766" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">ĐỘNG LỰC CHỦ YẾU ★</text>
        <text x="766" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">Mâu thuẫn bên trong cơ bản:</text>
        <text x="766" y="142" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">Yêu cầu học tập ngày càng CAO</text>
        <text x="766" y="160" text-anchor="middle" font-size="13" font-weight="900" fill="#e11d48">VS.</text>
        <text x="766" y="179" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">Trình độ nhận thức HS còn hạn chế</text>

        ${card(28, 154, 592, 40, tint("#e11d48", 0.45), "var(--bg-surface)", 10)}
        <text x="324" y="179" text-anchor="middle" font-size="11.8" font-weight="700" fill="var(--text-primary)">Bản chất: Quá trình nhận thức <tspan font-weight="800" fill="#e11d48">ĐỘC ĐÁO</tspan> của HS dưới vai trò chủ đạo của GV</text>

        ${pill(28, 212, 232, "5 KHÂU CƠ BẢN CỦA QTDH", "#2563eb")}
        ${[
          { x: 28, c: "#d97706", n: "1", t: "Kích thích tích cực", d: "Tình huống có VĐ" },
          { x: 204, c: "#2563eb", n: "2", t: "Lĩnh hội tri thức", d: "Tri giác → khái niệm" },
          { x: 380, c: "#0891b2", n: "3", t: "Củng cố tri thức", d: "Ghi nhớ có chủ định" },
          { x: 556, c: "#059669", n: "4", t: "Rèn KN & Kỹ xảo", d: "Luyện tập thực hành" },
          { x: 732, c: "#e11d48", n: "5", t: "Kiểm tra – ĐG ★", d: "Thu thông tin ngược" }
        ].map((k, i) => `
          ${card(k.x, 246, 160, 74, tint(k.c, 0.6))}
          <circle cx="${k.x + 26}" cy="272" r="13" fill="${k.c}"/>
          <text x="${k.x + 26}" y="276.5" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${k.n}</text>
          <text x="${k.x + 46}" y="276" font-size="11.5" font-weight="800" fill="var(--text-primary)">${k.t}</text>
          <text x="${k.x + 80}" y="303" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">${k.d}</text>
          ${i < 4 ? arrowH(k.x + 162, k.x + 175, 283, k.c) : ""}
        `).join("")}
        <path d="M812,320 Q460,348 108,322" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="5 4"/>
      `)
    },

    "6.3": {
      title: "6 Nguyên tắc Dạy học & 4 Thành phần Nội dung",
      caption: "Gắn kết dạy chữ – dạy người, vừa sức chung – riêng; phân biệt Kế hoạch DH vs Chương trình DH vs SGK.",
      svg: () => slideWrap("6.3", 6, "Nguyên tắc Dạy học • 4 Thành phần Nội dung • 3 Văn bản", `
        ${pill(28, 70, 250, "6 NGUYÊN TẮC DẠY HỌC CỔ ĐIỂN", "#e11d48")}
        ${[
          ["Khoa học & Giáo dục", "Dạy chữ + Dạy người", 28, 106, "#e11d48"],
          ["Lý luận & Thực tiễn", "Học đi đôi với hành", 268, 106, "#2563eb"],
          ["Cụ thể & Trừu tượng", "Trực quan → tư duy", 28, 174, "#0891b2"],
          ["Vừa sức chung & riêng", "Không ra bài quá tầm!", 268, 174, "#d97706"],
          ["GV chủ đạo & HS tích cực", "Bản chất quá trình DH", 28, 242, "#059669"],
          ["Vững chắc & Mềm dẻo", "Nắm chắc + linh hoạt", 268, 242, "#7c3aed"]
        ].map((p) => `
          ${card(p[2], p[3], 226, 56, tint(p[4], 0.55))}
          <text x="${p[2] + 113}" y="${p[3] + 24}" text-anchor="middle" font-size="12" font-weight="800" fill="${p[4]}">${p[0]}</text>
          <text x="${p[2] + 113}" y="${p[3] + 43}" text-anchor="middle" font-size="11" fill="var(--text-secondary)">${p[1]}</text>
        `).join("")}

        ${pill(526, 70, 250, "4 THÀNH PHẦN NỘI DUNG DH", "#2563eb")}
        ${card(526, 106, 366, 112, tint("#2563eb", 0.5))}
        <text x="544" y="132" font-size="11.8" font-weight="700" fill="var(--text-primary)">1. Tri thức khoa học (cơ sở trí tuệ)</text>
        <text x="544" y="156" font-size="11.8" font-weight="700" fill="var(--text-primary)">2. Kỹ năng, kỹ xảo (linh hoạt, vững chắc)</text>
        <text x="544" y="180" font-size="11.8" font-weight="700" fill="var(--text-primary)">3. Kinh nghiệm hoạt động sáng tạo</text>
        <text x="544" y="204" font-size="11.8" font-weight="700" fill="#e11d48">4. Chuẩn mực, thái độ (tính giáo dục!)</text>

        ${pill(526, 230, 232, "3 VĂN BẢN NỘI DUNG DH", "#059669")}
        ${card(526, 262, 116, 60, tint("#059669", 0.55))}
        <text x="584" y="286" text-anchor="middle" font-size="11.2" font-weight="800" fill="#059669">Kế hoạch DH</text>
        <text x="584" y="305" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Khung môn/tuần</text>

        ${card(651, 262, 116, 60, tint("#0891b2", 0.55))}
        <text x="709" y="286" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0891b2">CT Dạy học</text>
        <text x="709" y="305" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Mục tiêu từng bài</text>

        ${card(776, 262, 116, 60, tint("#7c3aed", 0.55))}
        <text x="834" y="286" text-anchor="middle" font-size="11.2" font-weight="800" fill="#7c3aed">SGK</text>
        <text x="834" y="305" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Cụ thể hóa • GA</text>

        <text x="260" y="320" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text-secondary)">J.A. Cômenxki (thế kỉ XVII) — người đầu tiên hệ thống hóa nguyên tắc dạy học</text>
      `)
    },

    "6.4": {
      title: "3 Dạng Thuyết trình, PPDH Kinh điển & Kiểm tra Đánh giá",
      caption: "Ghi nhớ: Giảng diễn (phức tạp, dài) • Hình thức lớp–bài do Cômenxki sáng lập • Đánh giá ý nghĩa nhất với HS.",
      svg: () => slideWrap("6.4", 6, "Các PPDH Kinh điển • Hình thức Lên lớp • Kiểm tra Đánh giá", `
        ${card(28, 76, 396, 152, tint("#e11d48", 0.5))}
        <text x="46" y="102" font-size="13" font-weight="800" fill="#e11d48">THUYẾT TRÌNH (3 DẠNG HAY BẪY!)</text>
        ${card(44, 116, 114, 96, tint("#2563eb", 0.45), "var(--bg-surface)", 10)}
        <text x="101" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">Giảng thuật</text>
        <text x="101" y="166" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">Kể lại sự kiện,</text>
        <text x="101" y="182" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">mô tả diễn biến</text>

        ${card(169, 116, 114, 96, tint("#059669", 0.45), "var(--bg-surface)", 10)}
        <text x="226" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Giảng giải</text>
        <text x="226" y="166" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">Lý lẽ chứng minh</text>
        <text x="226" y="182" text-anchor="middle" font-size="10.8" fill="var(--text-secondary)">khái niệm, quy luật</text>

        ${card(294, 116, 114, 96, tint("#e11d48", 0.55), tint("#e11d48", 0.08), 10)}
        <text x="351" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">Giảng diễn ★</text>
        <text x="351" y="166" text-anchor="middle" font-size="10.8" fill="var(--text-primary)">Phức tạp, trừu</text>
        <text x="351" y="182" text-anchor="middle" font-size="10.8" fill="var(--text-primary)">tượng, dài thời gian</text>

        ${card(448, 76, 444, 152, tint("#0891b2", 0.5))}
        <text x="466" y="102" font-size="13" font-weight="800" fill="#0891b2">ƯU ĐIỂM NỔI BẬT CÁC PPDH KHÁC</text>
        <text x="466" y="130" font-size="11.8" fill="var(--text-primary)">• <tspan font-weight="800" fill="#0891b2">Đàm thoại:</tspan> Sinh động, tích cực độc lập nhận thức</text>
        <text x="466" y="155" font-size="11.8" fill="var(--text-primary)">• <tspan font-weight="800" fill="#059669">Trực quan:</tspan> Dễ hiểu, dễ nhớ, rèn óc quan sát</text>
        <text x="466" y="180" font-size="11.8" fill="var(--text-primary)">• <tspan font-weight="800" fill="#d97706">Thảo luận nhóm:</tspan> Hợp tác, giao tiếp, tăng tự tin</text>
        <text x="466" y="205" font-size="11.8" fill="var(--text-primary)">• <tspan font-weight="800" fill="#7c3aed">Luyện tập:</tspan> Rèn KN/KX  •  <tspan font-weight="800">Ôn tập:</tspan> Hệ thống hóa</text>

        ${card(28, 246, 396, 80, tint("#7c3aed", 0.55), tint("#7c3aed", 0.06))}
        <text x="46" y="274" font-size="12.5" font-weight="800" fill="#7c3aed">HÌNH THỨC CƠ BẢN: LÊN LỚP (LỚP – BÀI)</text>
        <text x="46" y="297" font-size="11.5" fill="var(--text-primary)">Do <tspan font-weight="800">J.A. Cômenxki</tspan> phát minh • Đổi mới trọng tâm:</text>
        <text x="46" y="314" font-size="11.5" fill="var(--text-secondary)">Thụ động (lấy GV làm trung tâm) → Tích cực (lấy HS làm TT)</text>

        ${card(448, 246, 444, 80, tint("#059669", 0.55), tint("#059669", 0.06))}
        <text x="466" y="274" font-size="12.5" font-weight="800" fill="#059669">KIỂM TRA – ĐÁNH GIÁ (Ý nghĩa nhất với HỌC SINH!)</text>
        <text x="466" y="297" font-size="11.4" fill="var(--text-primary)">• Yêu cầu: <tspan font-weight="800">Khách quan &amp; Toàn diện</tspan>  • TNKQ: đánh giá khách quan</text>
        <text x="466" y="314" font-size="11.4" fill="var(--text-secondary)">• Tự luận: câu hỏi mở  •  Điền thế: dễ soạn, khó chấm khách quan</text>
      `)
    }
  };

  /* 6 Illustrated Chapter Card Banners (Course Map) */
  function getChapterThumb(chId) {
    const c = CH_COLOR[chId] || "#2563eb";
    const scenes = {
      1: `${iconTeacherBoard(56, 36, c)}${iconBulb(248, 46, "#d97706", 0.9)}${iconHeart(280, 74, "#e11d48", 0.72)}${iconStar(222, 82, c, 8)}`,
      2: `<ellipse cx="160" cy="60" rx="86" ry="42" fill="${tint(c, 0.1)}" stroke="${c}" stroke-width="2"/>
          <ellipse cx="160" cy="66" rx="52" ry="24" fill="${tint("#2563eb", 0.15)}" stroke="#2563eb" stroke-width="1.8"/>
          <text x="160" y="38" text-anchor="middle" font-size="9.5" font-weight="800" fill="${c}">VĨ MÔ</text>
          <text x="160" y="70" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">MỤC TIÊU</text>
          ${iconBook(52, 60, "#0891b2", 0.95)}${iconShield(268, 60, "#059669", 0.95)}`,
      3: `${iconSchool(160, 68, c, 1.1)}
          <rect x="40" y="54" width="52" height="28" rx="7" fill="${tint("#059669", 0.16)}" stroke="#059669" stroke-width="1.6"/>
          <text x="66" y="72" text-anchor="middle" font-size="9" font-weight="800" fill="#059669">TH•THCS</text>
          <rect x="228" y="54" width="52" height="28" rx="7" fill="${tint("#7c3aed", 0.16)}" stroke="#7c3aed" stroke-width="1.6"/>
          <text x="254" y="72" text-anchor="middle" font-size="9" font-weight="800" fill="#7c3aed">THPT</text>
          ${arrowH(94, 122, 68, c)}${arrowH(198, 226, 68, c)}`,
      4: `${iconPerson(92, 64, "#0891b2", 0.85)}${iconPerson(160, 56, c, 1.12)}${iconPerson(228, 64, "#d97706", 0.85)}
          <path d="M92,90 Q160,108 228,90" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 3"/>
          ${iconStar(160, 22, c, 8)}`,
      5: `<rect x="52" y="28" width="126" height="19" rx="5" fill="#2563eb"/>
          <rect x="180" y="28" width="44" height="19" rx="5" fill="#059669"/>
          <rect x="226" y="28" width="22" height="19" rx="5" fill="#0891b2"/>
          <rect x="250" y="28" width="22" height="19" rx="5" fill="#d97706"/>
          <rect x="52" y="54" width="88" height="19" rx="5" fill="#2563eb" opacity="0.88"/>
          <rect x="142" y="54" width="54" height="19" rx="5" fill="#059669" opacity="0.88"/>
          <rect x="198" y="54" width="32" height="19" rx="5" fill="#0891b2" opacity="0.88"/>
          <rect x="232" y="54" width="40" height="19" rx="5" fill="#d97706" opacity="0.88"/>
          <rect x="52" y="80" width="66" height="19" rx="5" fill="#2563eb" opacity="0.76"/>
          <rect x="120" y="80" width="54" height="19" rx="5" fill="#059669" opacity="0.76"/>
          <rect x="176" y="80" width="32" height="19" rx="5" fill="#0891b2" opacity="0.76"/>
          <rect x="210" y="80" width="62" height="19" rx="5" fill="#d97706" opacity="0.76"/>`,
      6: `<rect x="120" y="20" width="80" height="18" rx="6" fill="${tint(c, 0.22)}" stroke="${c}" stroke-width="1.6"/>
          <rect x="100" y="42" width="120" height="18" rx="6" fill="${tint("#d97706", 0.2)}" stroke="#d97706" stroke-width="1.6"/>
          <rect x="80" y="64" width="160" height="18" rx="6" fill="${tint("#0891b2", 0.2)}" stroke="#0891b2" stroke-width="1.6"/>
          <rect x="60" y="86" width="200" height="18" rx="6" fill="${tint("#059669", 0.2)}" stroke="#059669" stroke-width="1.6"/>
          <text x="160" y="33" text-anchor="middle" font-size="8.5" font-weight="800" fill="${c}">THIÊN TÀI</text>
          <text x="160" y="55" text-anchor="middle" font-size="8.5" font-weight="800" fill="#d97706">TÀI NĂNG</text>
          <text x="160" y="77" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0891b2">NĂNG LỰC</text>
          <text x="160" y="99" text-anchor="middle" font-size="8.5" font-weight="800" fill="#059669">NĂNG KHIẾU</text>`
    };
    return `<svg viewBox="0 0 320 116" class="course-slide-thumb" aria-hidden="true">
      <rect x="0" y="0" width="320" height="116" fill="${tint(c, 0.08)}"/>
      <circle cx="292" cy="14" r="56" fill="${tint(c, 0.08)}"/>
      <circle cx="22" cy="108" r="44" fill="${tint(c, 0.07)}"/>
      <g font-family="Be Vietnam Pro, system-ui, sans-serif">${scenes[chId] || scenes[1]}</g>
    </svg>`;
  }

  function getLessonSlide(secId) {
    const s = SLIDES[secId];
    if (!s) return null;
    const chId = Number(String(secId).split(".")[0]) || 1;
    return {
      secId,
      chId,
      color: CH_COLOR[chId] || "#2563eb",
      title: s.title,
      caption: s.caption,
      svg: s.svg()
    };
  }

  function getAllSectionSlides(ch) {
    return ((ch && ch.sections) || []).map((sec) => getLessonSlide(sec.id)).filter(Boolean);
  }

  window.GDH_SLIDES = {
    CH_COLOR,
    getLessonSlide,
    getChapterThumb,
    getAllSectionSlides,
    count: () => Object.keys(SLIDES).length
  };
})();
