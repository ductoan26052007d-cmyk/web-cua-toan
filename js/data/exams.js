/**
 * GDH Studio — 7 Complete Exam & Practice Sets (linked directly to quizById — zero duplication!)
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {};
  const sets = window.GDH_DATA.rawSets || {};
  const b101 = sets.b101 || [];

  window.GDH_DATA.exams = [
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
