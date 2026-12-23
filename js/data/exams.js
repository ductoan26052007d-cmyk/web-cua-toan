/**
 * GDH Studio — 14 Complete Exam & Practice Sets (linked directly to quizById — zero duplication!)
 * Includes 8 original/verified HCMUE sets (385 Qs) + 6 new expanded practice sets (300 Qs, 50/exam).
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {};
  const sets = window.GDH_DATA.rawSets || {};
  const b101 = sets.b101 || [];

  const c1 = sets.extraCh1 || [];
  const c2 = sets.extraCh2 || [];
  const c3 = sets.extraCh3 || [];
  const c4 = sets.extraCh4 || [];
  const c5 = sets.extraCh5 || [];
  const c6 = sets.extraCh6 || [];

  // Interleave chapter slices so every 50-question expanded exam naturally alternates across Ch.1..Ch.6
  function interleave(groups) {
    const out = [];
    const maxLen = groups.reduce((m, g) => Math.max(m, g.length), 0);
    for (let i = 0; i < maxLen; i++) {
      for (let g = 0; g < groups.length; g++) {
        if (i < groups[g].length) out.push(groups[g][i]);
      }
    }
    return out;
  }

  // Exact disjoint partition of all 300 expanded questions (50 per chapter) into 6 sets of 50
  const extSet1 = interleave([
    c1.slice(0, 9), c2.slice(0, 9), c3.slice(0, 8), c4.slice(0, 8), c5.slice(0, 8), c6.slice(0, 8)
  ]);
  const extSet2 = interleave([
    [].concat(c1.slice(9, 11), c1.slice(16, 20), c1.slice(47, 49)),
    [].concat(c2.slice(9, 11), c2.slice(16, 20), c2.slice(46, 48)),
    [].concat(c3.slice(8, 11), c3.slice(16, 20), c3.slice(47, 48)),
    [].concat(c4.slice(8, 11), c4.slice(16, 20), c4.slice(46, 48)),
    [].concat(c5.slice(8, 11), c5.slice(16, 20), c5.slice(46, 48)),
    [].concat(c6.slice(8, 10), c6.slice(16, 20), c6.slice(46, 48))
  ]);
  const extSet3 = interleave([
    [].concat(c1.slice(11, 13), c1.slice(20, 24), c1.slice(49, 50)),
    [].concat(c2.slice(11, 13), c2.slice(20, 24), c2.slice(48, 50)),
    [].concat(c3.slice(11, 14), c3.slice(20, 24), c3.slice(48, 50)),
    [].concat(c4.slice(11, 14), c4.slice(20, 24), c4.slice(48, 50)),
    [].concat(c5.slice(11, 13), c5.slice(20, 24), c5.slice(48, 50)),
    [].concat(c6.slice(10, 13), c6.slice(20, 24), c6.slice(48, 50))
  ]);
  const extSet4 = interleave([
    [].concat(c1.slice(13, 15), c1.slice(24, 31)),
    [].concat(c2.slice(13, 14), c2.slice(24, 31)),
    [].concat(c3.slice(14, 15), c3.slice(24, 31)),
    [].concat(c4.slice(14, 15), c4.slice(24, 31)),
    [].concat(c5.slice(13, 14), c5.slice(24, 31)),
    [].concat(c6.slice(13, 15), c6.slice(24, 31))
  ]);
  const extSet5 = interleave([
    [].concat(c1.slice(15, 16), c1.slice(31, 38)),
    [].concat(c2.slice(14, 16), c2.slice(31, 38)),
    [].concat(c3.slice(15, 16), c3.slice(31, 38)),
    [].concat(c4.slice(15, 16), c4.slice(31, 38)),
    [].concat(c5.slice(14, 16), c5.slice(31, 38)),
    [].concat(c6.slice(15, 16), c6.slice(31, 38))
  ]);
  const extSet6 = interleave([
    c1.slice(38, 47), c2.slice(38, 46), c3.slice(38, 47), c4.slice(38, 46), c5.slice(38, 46), c6.slice(38, 46)
  ]);

  const tkSet1 = sets.teacherExam1 || [];
  const tkSet2 = sets.teacherExam2 || [];

  window.GDH_DATA.exams = [
    {
      id: "exam-cokieu-1",
      order: 16,
      code: "Cô Dặn • Đề 01",
      year: "Chuẩn Thi Thật 50 Câu",
      title: "Phòng Thi Thử Trọng Tâm Cô Dặn — Đề Số 1 (Nâng Cao • 50 Câu C1–C5)",
      subtitle: "50 câu mức độ khó & đánh đố sâu giáo trình (ẩn gợi ý chương/mục khi làm bài, 4 đáp án ngang tầm gây phân vân): bẫy bỏ chữ 'Được', điền khuyết sát chữ, đa mệnh đề & cập nhật bỏ Hội đồng trường.",
      durationMin: 50,
      badge: "★ Trọng tâm • Khó",
      isTeacherExam: true,
      strictPencilRule: true,
      questionIds: tkSet1
    },
    {
      id: "exam-cokieu-2",
      order: 15,
      code: "Cô Dặn • Đề 02",
      year: "Chuẩn Thi Thật 50 Câu",
      title: "Phòng Thi Thử Trọng Tâm Cô Dặn — Đề Số 2 (Nâng Cao • 50 Câu C1–C5)",
      subtitle: "50 câu đánh đố không trùng Đề 1 đòi hỏi thuộc kỹ từng chi tiết giáo trình: đảo bước quy trình tinh vi, so sánh cặp pháp lí TT 27/22/20/32, tình huống thực tiễn & ma trận công cụ HĐTN.",
      durationMin: 50,
      badge: "★ Trọng tâm • Khó",
      isTeacherExam: true,
      strictPencilRule: true,
      questionIds: tkSet2
    },
    {
      id: "exam-ext2",
      order: 14,
      code: "Mở rộng 02",
      year: "Tự tạo • C1–C6",
      title: "Đề Thực Chiến Mở Rộng Số 1 — Ma Trận Chuẩn 6 Chương",
      subtitle: "50 câu tự tạo hoàn toàn mới phủ đều C1–C6 (Cơ bản + Vận dụng + Đánh đố) • Có giải thích chi tiết cả 4 đáp án A/B/C/D.",
      durationMin: 45,
      badge: "Mở rộng • Tổng ôn",
      questionIds: extSet2
    },
    {
      id: "exam-ext3",
      order: 13,
      code: "Mở rộng 03",
      year: "Tự tạo • C1–C6",
      title: "Đề Thực Chiến Mở Rộng Số 2 — Ma Trận Chuẩn 6 Chương",
      subtitle: "50 câu tự tạo mới đa dạng dạng bài: tình huống lớp học, phân biệt khái niệm, tính tiết HĐTN & cập nhật Luật GD 2019–2025.",
      durationMin: 45,
      badge: "Mở rộng • Tổng ôn",
      questionIds: extSet3
    },
    {
      id: "exam-ext1",
      order: 12,
      code: "Mở rộng 01",
      year: "Tự tạo • Nền tảng",
      title: "Bộ 50 Câu Củng Cố Nền Tảng & Pháp Lý Toàn Trình (C1–C6)",
      subtitle: "Chắc gốc khái niệm, danh ngôn, số liệu, 4 tính chất – 3 chức năng, 5–3–7, HĐTN-HN, GVCN và Lý luận dạy học (50 câu Cơ bản mới).",
      durationMin: 40,
      badge: "Mở rộng • Nền tảng",
      questionIds: extSet1
    },
    {
      id: "exam-ext4",
      order: 11,
      code: "Mở rộng 04",
      year: "Tự tạo • Vận dụng",
      title: "Bộ 50 Câu Tình Huống Sư Phạm & Vận Dụng Lớp Học (Phần 1)",
      subtitle: "50 tình huống thực tế mới mẻ về giao tiếp sư phạm, nguyên tắc GD, công tác GVCN, phương thức HĐTN và phương pháp dạy học.",
      durationMin: 45,
      badge: "Mở rộng • Vận dụng",
      questionIds: extSet4
    },
    {
      id: "exam-ext5",
      order: 10,
      code: "Mở rộng 05",
      year: "Tự tạo • Vận dụng",
      title: "Bộ 50 Câu So Sánh Phân Biệt & Quy Trình Sư Phạm (Phần 2)",
      subtitle: "Rèn phản xạ nhận diện câu phủ định, ghép cặp lần lượt, tính toán số tiết – tuổi học, quy trình 5 bước/6 bước và công cụ đánh giá.",
      durationMin: 45,
      badge: "Mở rộng • Vận dụng",
      questionIds: extSet5
    },
    {
      id: "exam-ext6",
      order: 9,
      code: "Mở rộng 06",
      year: "Tự tạo • Thử thách",
      title: "Bộ 50 Câu Thử Thách Đánh Đố, Đa Mệnh Đề & Bẫy Sâu (Mới)",
      subtitle: "50 câu vận dụng cao tuyển chọn từ cả 6 chương: đa mệnh đề Đúng/Sai, bẫy Luật 2019 vs 2025, TT 32/2020, TT 20/2018 & TT 22/2021.",
      durationMin: 50,
      badge: "Đánh đố • Mở rộng",
      questionIds: extSet6
    },
    {
      id: "exam-traps50",
      order: 8,
      code: "50 câu bẫy",
      year: "Giáo trình 2023",
      title: "Bộ 50 Câu Đánh Đố, Bẫy Lừa & Vận Dụng Sâu Giáo Trình",
      subtitle: "Tình huống thực tế từ chi tiết dễ bỏ sót trong sách GDH ĐHSP TP.HCM (2023) & Điều lệ 2020 • Có giải thích từng đáp án A/B/C/D!",
      durationMin: 45,
      badge: "Đánh đố • Vận dụng",
      questionIds: sets.traps50 || []
    },
    {
      id: "exam-de1",
      order: 7,
      code: "Mã đề 136",
      year: "K49",
      title: "Đề Tổng Ôn Số 1 — Giáo dục học (4 tín chỉ)",
      subtitle: "Nhóm Hỗ trợ Học tập Đại cương HCMUE • Khôi phục đầy đủ các câu bị che khung đỏ",
      durationMin: 45,
      badge: "Đề tổng ôn",
      questionIds: sets.de1 || []
    },
    {
      id: "exam-de2",
      order: 6,
      code: "Mã đề 120",
      year: "K49",
      title: "Đề Tổng Ôn Số 2 — Giáo dục học (4 tín chỉ)",
      subtitle: "Đã đính chính câu 8 (Cấu trúc Tài), câu 10 (THPT 30%), câu 23 (HĐ trường 7–15) & câu 40 (vai trò GV)",
      durationMin: 45,
      badge: "Đã đính chính",
      questionIds: sets.de2 || []
    },
    {
      id: "exam-de3",
      order: 5,
      code: "Mã đề 157",
      year: "K49",
      title: "Đề Tổng Ôn Số 3 — Giáo dục học (4 tín chỉ)",
      subtitle: "Đã đính chính câu 11 (dân chủ – nhân đạo), câu 19 (NQ 88/2014), câu 29 (TT 22/2021), câu 30, câu 31 & câu 46",
      durationMin: 45,
      badge: "Đã đính chính",
      questionIds: sets.de3 || []
    },
    {
      id: "exam-b51",
      order: 4,
      code: "Bộ 51 câu",
      year: "C1–C3",
      title: "Ôn tập Trắc nghiệm Theo Chương (C1–C3 & HĐTN)",
      subtitle: "51 câu bám sát Nhập môn nghề giáo, Những vấn đề chung & HĐGD ở trường phổ thông",
      durationMin: 45,
      badge: "Theo chương",
      questionIds: sets.b51 || []
    },
    {
      id: "exam-101a",
      order: 3,
      code: "101 câu (P1)",
      year: "LLDH",
      title: "Đề cương 101 Câu GDH — Phần 1 (Câu 1–50)",
      subtitle: "Nhân cách, bản chất QTDH, nguyên tắc DH, PPDH & KTĐG • Đã đính chính C15, C18, C31, C50 (ghi chú trùng C49)",
      durationMin: 45,
      badge: "Đã đính chính",
      questionIds: b101.slice(0, 50)
    },
    {
      id: "exam-101b",
      order: 2,
      code: "101 câu (P2)",
      year: "LLDH",
      title: "Đề cương 101 Câu GDH — Phần 2 (Câu 51–101)",
      subtitle: "Đã kiểm tra & đính chính các đáp án sai bảng gốc (C55, C70, C74, C82, C84, C88, C91, C92, C95, C98)",
      durationMin: 45,
      badge: "Đã đính chính",
      questionIds: b101.slice(50)
    },
    {
      id: "exam-pdf153",
      order: 1,
      code: "Tình huống+",
      year: "Nâng cao",
      title: "Bộ 33 Câu Tập thể, GVCN & Tình huống Sư phạm",
      subtitle: "Chọn lọc các câu độc bản từ tài liệu Trắc nghiệm GDH (153 câu) — rất hay ra thi!",
      durationMin: 30,
      badge: "Tình huống",
      questionIds: sets.pdf153 || []
    }
  ];
})();
