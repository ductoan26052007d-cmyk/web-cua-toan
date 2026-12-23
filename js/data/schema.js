/**
 * GDH Studio — Shared Data Schema Contract
 * All datasets attach to window.GDH_DATA using classic script loading
 * for 100% file:// zero-CORS compatibility AND static hosting.
 */
(function () {
  window.GDH_DATA = window.GDH_DATA || {
    meta: {
      courseName: "Giáo dục học (4 tín chỉ)",
      school: "Trường Đại học Sư phạm TP.HCM (HCMUE)",
      legalBaseline: "Luật Giáo dục 2019 (43/2019/QH14) • Cập nhật sửa đổi 2025 (123/2025/QH15) • TT 32/2018 • TT 32/2020 • TT 20/2018 • TT 27/2020 • TT 22/2021",
      sources: "Tổng hợp từ Đề Tổng ôn 1–3 (K49), 51 câu GDH, 101 câu GDH, Lý thuyết C1–C4, Trắc nghiệm GDH (153 câu), Bộ 50 câu bẫy giáo trình & Bộ 300 câu tự tạo mở rộng"
    },
    chapters: [],         // 5 official HCMUE 2023 textbook chapters (id 1..5)
    bonusChapters: [],    // Optional reference appendix for legacy exam banks (id 6)
    selfStudy: {},        // { [secId]: { goal, intuition, diagramId, takeaways, checks } }
    situations: [],       // 24 pedagogical case studies (5-step reveal)
    quizzes: {},          // { 1: [...], ..., 6: [...] } (685 verified MCQs)
    quizById: {},         // Auto-indexed lookup map
    exams: [],            // 14 complete exam/practice sets + custom generated
    flashcards: [],       // 65+ 3D flashcards
    decisionTree: null,   // 10-second pedagogical classifier
    gamificationConfig: {},
    reference: {}         // Ratios, laws, comparisons, Bloom verbs, quotes
  };
})();
