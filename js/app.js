/**
 * GDH Studio — Main Application Controller (Giáo dục học 4 tín chỉ — ĐHSP TP.HCM)
 * Mirrors Gauss Studio (SXTK) layout & UX while tailored 100% for Pedagogy (GDH):
 * - Split Hero with Interactive HĐTN-HN Ratio Stacked Bar + Exam Countdown
 * - 3x2 Course Grid (6 Chapters / 24 Bite-Sized 4-Stage Focus Lessons)
 * - Practice Hub: 7 Real/Compiled Exam Sets + Custom Exam Builder + 24 Situations (5-step)
 *   + Speed Arena 60s + Mistake Notebook + 3D Flashcards + 6-Chapter Radar & Badges
 * - Diagrams Hub: 7 Interactive Diagram Labs + 10-Second Classifier Decision Tree
 * - Tools Hub: Customizer & Personal Bank + 5-Step Case Workbench + Legal/Comparison Tables + Printable A4 Cheat Sheet
 * - Ctrl+K Command Palette, Quick Reference Slide-Over Drawer, Pomodoro 25:00, 7 Themes (incl. Minecraft Voxel)
 */
(function () {
  "use strict";

  const CHAPTER_QUIZ_KEY = "gdh_studio_chapter_quiz_v1";

  function loadChapterQuizState() {
    const merged = {};
    try {
      const raw = localStorage.getItem(CHAPTER_QUIZ_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === "object") Object.assign(merged, p);
      }
    } catch (e) {}
    try {
      if (window.GDH_GAMIFICATION && window.GDH_GAMIFICATION.getChapterQuizState) {
        const g = window.GDH_GAMIFICATION.getChapterQuizState();
        if (g && typeof g === "object") Object.assign(merged, g);
      }
    } catch (e) {}
    return merged;
  }
  function saveChapterQuizState() {
    const payload = appState.chapterQuizState || {};
    try {
      localStorage.setItem(CHAPTER_QUIZ_KEY, JSON.stringify(payload));
    } catch (e) {}
    try {
      if (window.GDH_GAMIFICATION && window.GDH_GAMIFICATION.saveChapterQuizState) {
        window.GDH_GAMIFICATION.saveChapterQuizState(payload);
      }
    } catch (e) {}
  }

  const appState = {
    currentView: "dashboard",
    heroLevel: "thpt",          // "primary" | "thcs" | "thpt"
    pomoSec: 25 * 60,
    pomoRunning: false,
    pomoInterval: null,
    selectedChapterId: 1,
    theorySubTab: "lessons",    // "lessons" | "mindset" | "quiz"
    theorySectionIdx: 0,
    quizViewMode: "stepper",    // "stepper" | "list"
    chapterQuizState: loadChapterQuizState(), // persisted { [chId]: { currentIdx, answers, filter } }
    diagramTab: "hdtn",
    dtPath: ["root"],
    // Situations
    sitFilterChapter: "all",
    sitFilterDiff: "all",
    sitSearch: "",
    selectedSitId: null,
    sitShowApproach: false,
    sitRevealedSteps: 0,
    // Exams
    selectedExamId: null,
    // Arena & Flashcards
    arenaSubTab: "speed",       // "speed" | "mistakes" | "flashcards" | "badges"
    arenaRunning: false,
    arenaTimeLeft: 60,
    arenaInterval: null,
    arenaScore: 0,
    arenaCombo: 0,
    arenaMaxCombo: 0,
    arenaCorrect: 0,
    arenaTotal: 0,
    arenaPool: [],
    arenaIndex: 0,
    arenaChapterFilter: "all",
    arenaFeedback: null,
    fcChapterFilter: "all",
    fcCategoryFilter: "all",
    fcRatingFilter: "all",      // "all" | "need_review" | "unseen" | "mastered"
    fcShuffledIds: null,
    fcOnlyUnmastered: false,
    fcIndex: 0,
    fcFlipped: false,
    // Tools & Drawer
    toolsSubTab: "customizer",  // "customizer" | "workbench" | "reference" | "cheatsheet"
    refSubTab: "laws",          // "ratio" | "laws" | "compare" | "bloom" | "quotes"
    drawerTab: "ratio"
  };

  function data() { return window.GDH_DATA || {}; }
  function allChapters() { return (data().chapters || []).concat(data().bonusChapters || []); }
  function chOptLabel(cid) { return Number(cid) === 6 ? "Phụ lục: Lý luận DH (đề cũ)" : `Chương ${cid}`; }
  function gamify() { return window.GDH_GAMIFICATION; }
  function ico(name, size, cls) { return window.GDH_ICON ? window.GDH_ICON(name, size, cls) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fmtTimer(sec) {
    const s = Math.max(0, sec);
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }
  function getAllQuizzes() {
    const map = data().quizzes || {};
    const out = [];
    Object.keys(map).forEach((k) => (map[k] || []).forEach((q) => out.push(q)));
    return out;
  }

  function navigate(view, opts) {
    if (view !== "exams" && window.GDH_EXAM_ROOM) window.GDH_EXAM_ROOM.reset();
    if (view !== "theory") document.body.classList.remove("lesson-focus-mode");
    if (view !== "arena" && appState.arenaInterval) {
      clearInterval(appState.arenaInterval);
      appState.arenaInterval = null;
      appState.arenaRunning = false;
    }

    appState.currentView = view;
    if (opts) {
      if (opts.chapterId) {
        if (Number(opts.chapterId) !== appState.selectedChapterId) appState.theorySectionIdx = 0;
        appState.selectedChapterId = Number(opts.chapterId);
        if (window.GDH_SELF_STUDY) window.GDH_SELF_STUDY.setScreen(opts.selfStudyScreen || "chapter");
      }
      if (opts.sectionIdx !== undefined) appState.theorySectionIdx = Number(opts.sectionIdx);
      if (opts.theorySubTab) appState.theorySubTab = opts.theorySubTab;
      if (opts.quizFilter) {
        const targetChId = Number(opts.chapterId) || appState.selectedChapterId || 1;
        const chObj = allChapters().find((c) => c.id === targetChId);
        const chQs = (data().quizzes && data().quizzes[targetChId]) || [];
        if (chObj && chQs.length) {
          const qs = ensureChapterQuizState(chObj, chQs);
          qs.filter = opts.quizFilter;
          qs.secFilter = "all";
          qs.search = "";
          qs.currentIdx = qs.idxByFilter[opts.quizFilter] || 0;
          saveChapterQuizState();
        }
      }
      if (opts.quizId) {
        const targetChId = Number(opts.chapterId) || appState.selectedChapterId || 1;
        const chObj = allChapters().find((c) => c.id === targetChId);
        const chQs = (data().quizzes && data().quizzes[targetChId]) || [];
        if (chObj && chQs.length) {
          const qs = ensureChapterQuizState(chObj, chQs);
          const qIdx = chQs.findIndex((q) => q.id === opts.quizId);
          if (qIdx !== -1) {
            qs.filter = "all";
            qs.secFilter = "all";
            qs.search = "";
            qs.currentIdx = qIdx;
            qs.idxByFilter.all = qIdx;
            appState.quizViewMode = "stepper";
            saveChapterQuizState();
          }
        }
      }
      if (opts.diagramTab) appState.diagramTab = opts.diagramTab;
      if (opts.examId !== undefined) appState.selectedExamId = opts.examId;
      if (opts.arenaSubTab) appState.arenaSubTab = opts.arenaSubTab;
      if (opts.sitId) {
        appState.selectedSitId = opts.sitId;
        appState.sitRevealedSteps = 0;
        appState.sitShowApproach = false;
      }
      if (opts.toolsSubTab) appState.toolsSubTab = opts.toolsSubTab;
      if (opts.refSubTab) appState.refSubTab = opts.refSubTab;
    }

    const activeNav = (view === "situations" || view === "arena") ? "exams"
      : (view === "decision-tree") ? "diagrams"
      : view;
    document.querySelectorAll(".nav-pill, .mobile-link").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === activeNav);
    });
    closeMobileNav();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  window.GDH_NAVIGATE = navigate;

  function renderPracticeHubBar(active) {
    const wrongCnt = gamify().getWrongCount();
    const everWrongCnt = gamify().getEverWrongCount ? gamify().getEverWrongCount() : wrongCnt;
    const badgeCnt = wrongCnt || everWrongCnt;
    const examsCnt = (data().exams || []).length;
    const sitCnt = (data().situations || []).length;
    return `
      <div class="hub-subbar">
        <div class="seg-tabs">
          <button class="seg-tab ${active === "exams" ? "active" : ""}" data-hub="exams">${ico("exam", 14)} ${examsCnt} Đề &amp; Tạo đề</button>
          <button class="seg-tab ${active === "situations" ? "active" : ""}" data-hub="situations">${ico("edit", 14)} ${sitCnt} Tình huống</button>
          <button class="seg-tab ${active === "arena" ? "active" : ""}" data-hub="arena">${ico("zap", 14)} Ôn câu sai &amp; Luyện tập ${badgeCnt ? `<span class="tag ${wrongCnt ? "danger" : "accent"} mono" style="padding:0 5px;font-size:0.68rem;">${badgeCnt}</span>` : ""}</button>
        </div>
      </div>
    `;
  }

  function renderDiagHubBar(active) {
    return `
      <div class="hub-subbar">
        <div class="seg-tabs">
          <button class="seg-tab ${active === "diagrams" ? "active" : ""}" data-hub="diagrams">${ico("sitemap", 14)} 7 Phòng Sơ đồ</button>
          <button class="seg-tab ${active === "decision-tree" ? "active" : ""}" data-hub="decision-tree">${ico("compass", 14)} Nhận diện nhanh 10s</button>
        </div>
      </div>
    `;
  }

  function bindHubBar(main) {
    main.querySelectorAll("[data-hub]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.hub === "exams") appState.selectedExamId = null;
      navigate(b.dataset.hub);
    }));
  }

  function renderCurrentView() {
    const main = document.getElementById("app-main");
    if (!main) return;
    switch (appState.currentView) {
      case "dashboard": renderDashboard(main); break;
      case "theory": renderTheoryView(main); break;
      case "exams": renderExamsView(main); break;
      case "situations": renderSituationsView(main); break;
      case "arena": renderArenaView(main); break;
      case "diagrams": renderDiagramsView(main); break;
      case "decision-tree": renderDecisionTreeView(main); break;
      case "tools": renderToolsView(main); break;
      default: renderDashboard(main);
    }
  }

  // =========================================================================
  // 1. DASHBOARD (Split Hero + Interactive HĐTN-HN Card + 3x2 Course Grid)
  // =========================================================================
  function getCountdownText() {
    const dStr = gamify().getPrefs().examDate;
    if (!dStr) return "";
    const diff = Math.ceil((new Date(dStr + "T00:00:00") - new Date(new Date().toDateString())) / 86400000);
    if (diff > 0) return `Còn ${diff} ngày tới kỳ thi (${dStr})`;
    if (diff === 0) return `Hôm nay là ngày thi (${dStr}) — Chúc bạn bình tĩnh, tự tin!`;
    return "";
  }

  function renderDashboard(main) {
    const st = gamify().getState();
    const prefs = gamify().getPrefs();
    const chapters = data().chapters || [];
    const totalQs = getAllQuizzes().length;
    const coreSecIds = new Set(chapters.flatMap((c) => (c.sections || []).map((s) => s.id)));
    const totalSecs = coreSecIds.size;
    const doneSecs = (st.sectionsMastered || []).filter((id) => coreSecIds.has(id)).length;
    const nextCh = chapters.find((c) => !st.chaptersRead.includes(c.id)) || chapters[0];
    const wrongCnt = gamify().getWrongCount();
    const everWrongCnt = gamify().getEverWrongCount ? gamify().getEverWrongCount() : wrongCnt;
    const starCnt = gamify().getBookmarkCount ? gamify().getBookmarkCount() : 0;
    const dailyQuests = gamify().getDailyQuestsStatus ? gamify().getDailyQuestsStatus() : [];
    const analytics = window.GDH_MASTERY && window.GDH_MASTERY.computeAnalytics ? window.GDH_MASTERY.computeAnalytics() : null;
    const weakSecs = (analytics && analytics.weakestSections) || [];
    const lastAct = gamify().getLastActivity ? gamify().getLastActivity() : null;

    // Detect any active in-progress exam draft to prioritize in "Continue Where You Left Off"
    let activeExamDraft = null;
    if (window.GDH_EXAM_ROOM) {
      const cd = window.GDH_EXAM_ROOM.getLatestCustomDraft ? window.GDH_EXAM_ROOM.getLatestCustomDraft() : null;
      if (cd && cd.examMeta) {
        activeExamDraft = { label: cd.examMeta.title, sub: `Đang làm dở ${cd.answeredCount || 0}/${cd.totalCount || 0} câu`, examTarget: cd.examMeta };
      } else if (window.GDH_EXAM_ROOM.getDraft) {
        for (const ex of (data().exams || [])) {
          const d = window.GDH_EXAM_ROOM.getDraft(ex.id);
          if (d) {
            const cnt = d.answeredCount || Object.keys(d.answers || {}).length;
            activeExamDraft = { label: `${ex.code}: ${ex.title}`, sub: `Đang làm dở ${cnt}/${(ex.questionIds || []).length} câu`, examTarget: ex.id };
            break;
          }
        }
      }
    }
    const countdown = getCountdownText();
    const hdtn = data().reference && data().reference.hdtnRatios;
    const lv = hdtn ? (hdtn.levels.find((x) => x.id === appState.heroLevel) || hdtn.levels[2]) : null;
    const chIcons = {
      1: ["graduation", "#2563eb"], 2: ["scale", "#7c3aed"], 3: ["sitemap", "#0891b2"],
      4: ["users", "#059669"], 5: ["barChart", "#d97706"], 6: ["lightbulb", "#e11d48"]
    };

    main.innerHTML = `
      <section class="home-hero-clean">
        <div>
          ${countdown ? `<div class="exam-countdown-pill">${ico("clock", 14)} ${escHtml(countdown)}</div>` : ""}
          <h1 class="home-hero-title">Hiểu sâu <span class="accent-word">lí luận</span>.<br/>Làm chủ đề thi Giáo dục học.</h1>
          <p class="home-hero-sub">${escHtml(prefs.courseSubtitle)} • <strong>${totalQs} câu trắc nghiệm</strong> đã đối chiếu pháp lý, ${(data().situations || []).length} tình huống 5 bước và 7 phòng sơ đồ.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-primary btn-lg" id="hero-go-theory">
              ${st.chaptersRead.length ? `Tiếp tục ${nextCh.code}` : "Bắt đầu Tự học"} ${ico("arrowRight", 16)}
            </button>
            <button class="btn btn-outline btn-lg" data-nav="exams">
              Thực chiến ${(data().exams || []).length} Bộ đề
            </button>
          </div>
        </div>

        <div class="hero-canvas-card gdh-hero-widget">
          <div class="hero-canvas-top" style="gap:8px;flex-wrap:wrap;">
            <div style="font-weight:700;font-size:0.88rem;display:flex;align-items:center;gap:6px;">
              ${ico("barChart", 15)} Tỷ trọng HĐTN-HN (TT 32/2018)
            </div>
            <div style="display:flex;gap:4px;">
              <button class="seg-tab ${appState.heroLevel === "primary" ? "active" : ""}" data-hl="primary" style="padding:3px 8px;font-size:0.72rem;">TH</button>
              <button class="seg-tab ${appState.heroLevel === "thcs" ? "active" : ""}" data-hl="thcs" style="padding:3px 8px;font-size:0.72rem;">THCS</button>
              <button class="seg-tab ${appState.heroLevel === "thpt" ? "active" : ""}" data-hl="thpt" style="padding:3px 8px;font-size:0.72rem;">THPT</button>
            </div>
          </div>

          ${hdtn && lv ? `
            <div class="gdh-stack-bar" style="height:40px;">
              ${hdtn.strands.map((s) => `<div class="gdh-stack-seg" style="width:${lv.values[s.key]}%;background:${s.color};" title="${s.label}: ${lv.values[s.key]}%">${lv.values[s.key]}%</div>`).join("")}
            </div>
            <div class="gdh-legend-grid">
              ${hdtn.strands.map((s) => `
                <div class="gdh-legend-item">
                  <span style="display:inline-flex;align-items:center;gap:6px;"><span class="gdh-dot" style="background:${s.color};"></span>${s.short}</span>
                  <strong class="mono">${lv.values[s.key]}%</strong>
                </div>
              `).join("")}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;" class="muted-sm">
              <span>${lv.label} • 105 tiết/năm</span>
              <button class="btn btn-ghost btn-sm" id="hero-open-hdtn" style="padding:2px 8px;font-size:0.74rem;">Mở phòng sơ đồ ${ico("chevronRight", 12)}</button>
            </div>
          ` : ""}
        </div>
      </section>

      ${(activeExamDraft || lastAct) ? `
        <section class="continue-study-banner">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1;">
            <span class="continue-ico">${ico(activeExamDraft ? "exam" : "play", 18)}</span>
            <div style="min-width:0;flex:1;">
              <div class="continue-kicker">${activeExamDraft ? "Phòng thi đang làm dở • Tự động lưu" : "Học tiếp nơi đang dở"}</div>
              <div class="continue-title">${escHtml(activeExamDraft ? activeExamDraft.label : lastAct.label)}</div>
              <div class="muted-sm" style="font-size:0.8rem;">${escHtml(activeExamDraft ? activeExamDraft.sub : (lastAct.sublabel || ""))}</div>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="home-continue-btn">${ico("play", 14)} Tiếp tục ngay</button>
        </section>
      ` : ""}

      <section class="teacher-home-spotlight">
        <div style="flex:1;min-width:270px;">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
            <span class="tag danger">★ Phòng Thi Thử Trọng Tâm Cô Dặn</span>
            <span class="tag accent mono">Chuẩn 50 Câu • Chương 1–5</span>
            <span class="tag warning">Chỉ mang bút chì • Nộp lại đề &amp; nháp</span>
          </div>
          <h3 style="margin:0 0 4px;font-size:1.1rem;">Ôn trúng trọng tâm Buổi Tổng Kết (100 câu mới • 2 Đề chuẩn 50 câu &amp; 5 dạng bẫy thi)</h3>
          <p class="muted-sm" style="margin:0;line-height:1.5;">Bao trọn bẫy bỏ chữ <em>“Được”</em> ở quyền GV, điền khuyết HĐGD &amp; HĐTN, 3 nguyên lý, 6 bước KH chủ nhiệm, Mục 5.3 HĐTN &amp; cập nhật <strong>bỏ Hội đồng trường</strong>.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-primary btn-sm" id="home-tk-de1">${ico("play", 14)} Thi Đề Cô Dặn 01</button>
          <button type="button" class="btn btn-primary btn-sm" id="home-tk-de2">${ico("play", 14)} Thi Đề Cô Dặn 02</button>
          <button type="button" class="btn btn-outline btn-sm" id="home-tk-rand">${ico("shuffle", 14)} Sinh Đề 50 Câu</button>
          <button type="button" class="btn btn-soft btn-sm" id="home-tk-guide">${ico("book", 14)} Nội dung cô dặn</button>
        </div>
      </section>

      <section>
        <div class="home-section-head">
          <h2>Tự học 5 Chương Giáo trình</h2>
          <span class="muted-sm mono">${doneSecs}/${totalSecs} chuyên đề • ${st.quizzesCorrectIds.length}/${totalQs} câu đúng</span>
        </div>
        <div class="course-grid-3">
          ${chapters.map((ch) => {
            const chSecs = ch.sections || [];
            const secsDone = chSecs.filter((s) => st.sectionsMastered.includes(s.id)).length;
            const isRead = st.chaptersRead.includes(ch.id) || (chSecs.length > 0 && secsDone === chSecs.length);
            const pct = chSecs.length ? Math.round((secsDone / chSecs.length) * 100) : 0;
            const [cIcon, cTint] = chIcons[ch.id] || ["book", "#2563eb"];
            return `
              <button class="course-card" data-ch="${ch.id}">
                <div class="course-card-top">
                  <span class="course-card-ico" style="background:${isRead ? "var(--success-soft)" : cTint + "16"};color:${isRead ? "var(--success)" : cTint};">
                    ${isRead ? ico("check", 18) : ico(cIcon, 18)}
                  </span>
                  <span class="mono muted-sm" style="font-size:0.74rem;font-weight:700;">0${ch.id}</span>
                </div>
                <div>
                  <div class="course-card-title">${ch.title}</div>
                  <div style="display:flex;justify-content:space-between;margin-top:12px;font-size:0.74rem;" class="muted-sm mono">
                    <span>${secsDone}/${chSecs.length} bài</span>
                    <span>${pct}%</span>
                  </div>
                  <div class="mini-progress-track" style="margin-top:5px;">
                    <div class="mini-progress-fill" style="width:${pct}%;background:${isRead ? "var(--success)" : cTint};"></div>
                  </div>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </section>

      <section class="grid-2" style="gap:16px;margin-top:4px;">
        <div class="card" style="padding:18px 20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0;font-size:1.04rem;">${ico("flame", 16)} Nhiệm vụ Hằng ngày</h3>
              <p class="muted-sm" style="margin:2px 0 0;font-size:0.8rem;">Duy trì nhịp ôn tập đều đặn mỗi ngày • Chuỗi <strong class="mono">${st.streak} ngày</strong></p>
            </div>
            <span class="tag accent mono">${dailyQuests.filter((q) => q.done).length}/${dailyQuests.length} xong</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:9px;">
            ${dailyQuests.map((dq) => {
              const qPct = Math.round((dq.progress / Math.max(1, dq.target)) * 100);
              return `
                <div class="daily-quest-row ${dq.done ? "done" : ""}">
                  <span class="dq-ico">${ico(dq.icon, 15)}</span>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:0.85rem;font-weight:600;">
                      <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(dq.title)}</span>
                      <span class="mono muted-sm" style="font-size:0.75rem;">${dq.progress}/${dq.target}</span>
                    </div>
                    <div class="mini-progress-track" style="height:5px;margin-top:5px;">
                      <div class="mini-progress-fill" style="width:${qPct}%;background:${dq.done ? "var(--success)" : "var(--accent)"};"></div>
                    </div>
                  </div>
                  ${dq.claimed
                    ? `<span class="tag success mono" style="font-size:0.7rem;">Đã nhận</span>`
                    : dq.done
                      ? `<button type="button" class="btn btn-primary btn-sm" data-claim-dq="${dq.id}" style="padding:4px 10px;font-size:0.75rem;">Nhận +${dq.xp} XP</button>`
                      : `<span class="tag mono" style="font-size:0.7rem;">+${dq.xp} XP</span>`}
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="card" style="padding:18px 20px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <div>
                <h3 style="margin:0;font-size:1.04rem;">${ico("compass", 16)} Gợi ý Mục Kiến thức Cần Ôn</h3>
                <p class="muted-sm" style="margin:2px 0 0;font-size:0.8rem;">Tự động phân tích từ các câu bạn hay nhầm &amp; lộ trình chưa học</p>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" id="home-open-analytics" style="font-size:0.76rem;padding:4px 8px;">Xem Radar ${ico("chevronRight", 12)}</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${weakSecs.map((ws) => `
                <div class="weak-sec-row">
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;gap:6px;align-items:center;margin-bottom:2px;">
                      <span class="tag ${ws.unfixedCnt > 0 ? "danger" : ws.totalWrongHits > 0 ? "warning" : "accent"} mono" style="font-size:0.7rem;">Mục ${escHtml(ws.secId)}</span>
                      <span class="muted-sm" style="font-size:0.74rem;">${ws.unfixedCnt > 0 ? `${ws.unfixedCnt} lỗi chưa gỡ` : ws.totalWrongHits > 0 ? `Từng sai ${ws.totalWrongHits} lần` : "Bài tiếp theo nên học"}</span>
                    </div>
                    <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(ws.title)}</div>
                  </div>
                  <div style="display:flex;gap:6px;flex-shrink:0;">
                    <button type="button" class="btn btn-soft btn-sm" data-peek-ch="${ws.chId}" data-peek-sec="${escHtml(ws.secId)}" style="padding:4px 9px;font-size:0.75rem;">${ico("eye", 12)} Xem</button>
                    <button type="button" class="btn btn-outline btn-sm" data-goto-ch="${ws.chId}" data-goto-sec-idx="${ws.secIdx}" style="padding:4px 9px;font-size:0.75rem;">Học</button>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-color);gap:8px;flex-wrap:wrap;font-size:0.8rem;">
            <span class="muted-sm">${ico("lock", 12)} Ra/vào phiên này: <strong class="mono">${window.GDH_FOCUS_LOCK ? window.GDH_FOCUS_LOCK.getSessionLeaves() : 0}</strong> lần • ${ico("starFill", 12)} Lưu Sao: <strong class="mono">${starCnt}</strong></span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" id="home-open-flock" style="padding:4px 10px;font-size:0.76rem;">${ico("lock", 13)} Khóa tập trung</button>
              <button type="button" class="btn btn-soft btn-sm" id="home-open-cloze" style="padding:4px 10px;font-size:0.76rem;">${ico("keyboard", 13)} Điền khuyết</button>
            </div>
          </div>
        </div>
      </section>

      <section class="home-tools-row">
        <button class="home-tool-link" id="hub-mistakes">
          <span style="color:var(--danger);display:inline-flex;">${ico("alert", 18)}</span>
          <span style="flex:1;">Câu từng sai &amp; Lưu sao</span>
          <span class="mono muted-sm" style="font-size:0.78rem;">${wrongCnt ? `${wrongCnt}/${everWrongCnt}` : (everWrongCnt || starCnt)}</span>
        </button>
        <button class="home-tool-link" id="hub-cloze">
          <span style="color:var(--accent);display:inline-flex;">${ico("layers", 18)}</span>
          <span style="flex:1;">Điền khuyết Nhớ sâu</span>
          <span class="muted">${ico("chevronRight", 15)}</span>
        </button>
        <button class="home-tool-link" id="hub-speed">
          <span style="color:var(--warning);display:inline-flex;">${ico("zap", 18)}</span>
          <span style="flex:1;">Đấu trường 60s</span>
          <span class="muted">${ico("chevronRight", 15)}</span>
        </button>
        <button class="home-tool-link" id="hub-pdf">
          <span style="color:var(--success);display:inline-flex;">${ico("printer", 18)}</span>
          <span style="flex:1;">Tờ ôn nhanh PDF</span>
          <span class="muted">${ico("chevronRight", 15)}</span>
        </button>
      </section>
    `;

    main.querySelector("#hero-go-theory").addEventListener("click", () => navigate("theory", { chapterId: nextCh ? nextCh.id : 1, theorySubTab: "lessons", selfStudyScreen: "chapter" }));
    main.querySelectorAll("[data-nav]").forEach((b) => b.addEventListener("click", () => navigate(b.dataset.nav)));
    main.querySelectorAll("[data-ch]").forEach((b) => b.addEventListener("click", () => navigate("theory", { chapterId: Number(b.dataset.ch), theorySubTab: "lessons", selfStudyScreen: "chapter" })));
    main.querySelectorAll("[data-hl]").forEach((b) => b.addEventListener("click", () => { appState.heroLevel = b.dataset.hl; renderDashboard(main); }));
    const openHdtn = main.querySelector("#hero-open-hdtn");
    if (openHdtn) openHdtn.addEventListener("click", () => navigate("diagrams", { diagramTab: "hdtn" }));
    const contBtn = main.querySelector("#home-continue-btn");
    if (contBtn) contBtn.addEventListener("click", () => {
      if (activeExamDraft) {
        navigate("exams", { examId: activeExamDraft.examTarget });
      } else if (lastAct && lastAct.routeView) {
        navigate(lastAct.routeView, lastAct.routeOpts || {});
      }
    });
    main.querySelectorAll("[data-claim-dq]").forEach((b) => b.addEventListener("click", () => {
      if (gamify().claimDailyQuest && gamify().claimDailyQuest(b.dataset.claimDq)) {
        renderDashboard(main);
      }
    }));
    const openAna = main.querySelector("#home-open-analytics");
    if (openAna) openAna.addEventListener("click", () => navigate("arena", { arenaSubTab: "badges" }));
    const openCloze = main.querySelector("#home-open-cloze");
    if (openCloze) openCloze.addEventListener("click", () => navigate("arena", { arenaSubTab: "cloze" }));
    const openFlock = main.querySelector("#home-open-flock");
    if (openFlock) openFlock.addEventListener("click", () => { if (window.GDH_FOCUS_LOCK) window.GDH_FOCUS_LOCK.openModal(); });
    const hTk1 = main.querySelector("#home-tk-de1");
    if (hTk1) hTk1.addEventListener("click", () => navigate("exams", { examId: "exam-cokieu-1" }));
    const hTk2 = main.querySelector("#home-tk-de2");
    if (hTk2) hTk2.addEventListener("click", () => navigate("exams", { examId: "exam-cokieu-2" }));
    const hTkRand = main.querySelector("#home-tk-rand");
    if (hTkRand) hTkRand.addEventListener("click", () => launchRandomTeacherMock());
    const hTkGuide = main.querySelector("#home-tk-guide");
    if (hTkGuide) hTkGuide.addEventListener("click", () => openTeacherReviewGuideModal("rules"));
    main.querySelector("#hub-mistakes").addEventListener("click", () => navigate("arena", { arenaSubTab: "mistakes" }));
    main.querySelector("#hub-cloze").addEventListener("click", () => navigate("arena", { arenaSubTab: "cloze" }));
    main.querySelector("#hub-speed").addEventListener("click", () => navigate("arena", { arenaSubTab: "speed" }));
    main.querySelector("#hub-pdf").addEventListener("click", () => navigate("tools", { toolsSubTab: "cheatsheet" }));
  }

  // =========================================================================
  // 2. THEORY VIEW (Focus Self-Study Engine + Mindset + Chapter Quiz)
  // =========================================================================
  function renderTheoryView(main) {
    const chapters = data().chapters || [];
    const allChs = allChapters();
    const ch = allChs.find((c) => c.id === appState.selectedChapterId) || chapters[0];
    if (!ch) return;
    appState.selectedChapterId = ch.id;
    const chQuizzes = (data().quizzes && data().quizzes[ch.id]) || [];

    if (appState.theorySubTab === "lessons" && window.GDH_SELF_STUDY) {
      main.innerHTML = `<div id="self-study-root"></div>`;
      window.GDH_SELF_STUDY.renderStudio(main.querySelector("#self-study-root"), {
        chapterId: ch.id,
        secIdx: appState.theorySectionIdx,
        onSelectChapter: (cid) => { appState.selectedChapterId = cid; appState.theorySectionIdx = 0; renderCurrentView(); },
        onSelectSection: (sIdx) => { appState.theorySectionIdx = sIdx; renderCurrentView(); },
        onGoSubTab: (tab) => { appState.theorySubTab = tab; renderCurrentView(); },
        onOpenLab: (dTab) => navigate("diagrams", { diagramTab: dTab }),
        onOpenTables: () => openQuickDrawer(),
        rerender: () => renderCurrentView()
      });
      return;
    }

    main.innerHTML = `
      <div style="max-width:1360px;margin:0 auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" id="back-ch-path">${ico("arrowLeft", 15)} Quay lại ${ch.code}</button>
          <div class="seg-tabs">
            <button class="seg-tab ${appState.theorySubTab === "mindset" ? "active" : ""}" data-subtab="mindset">${ico("lightbulb", 14)} Mẹo nhớ &amp; Bẫy thi</button>
            <button class="seg-tab ${appState.theorySubTab === "quiz" ? "active" : ""}" data-subtab="quiz">${ico("target", 14)} Trắc nghiệm (${chQuizzes.length})</button>
          </div>
        </div>
        <h1 style="font-size:1.68rem;margin:0 0 16px;">${ch.code}: ${ch.title}</h1>
        <div id="theory-sub-body">
          ${appState.theorySubTab === "mindset" ? renderMindsetHtml(ch) : renderChapterQuizHtml(ch, chQuizzes)}
        </div>
      </div>
    `;
    main.querySelector("#back-ch-path").addEventListener("click", () => {
      appState.theorySubTab = "lessons";
      if (window.GDH_SELF_STUDY) window.GDH_SELF_STUDY.setScreen("chapter");
      renderCurrentView();
    });
    main.querySelectorAll("[data-subtab]").forEach((b) => b.addEventListener("click", () => {
      appState.theorySubTab = b.dataset.subtab;
      renderCurrentView();
    }));
    if (appState.theorySubTab === "quiz") bindChapterQuizEvents(main, ch, chQuizzes);
  }

  function renderMindsetHtml(ch) {
    const ms = ch.mindset || {};
    return `
      <div class="grid-2" style="margin-bottom:20px;">
        <div class="card">
          <div class="callout-title" style="color:var(--accent);margin-bottom:10px;">${ico("compass", 16)} Cách tư duy &amp; Nhận diện</div>
          <ul style="margin:0;padding-left:18px;line-height:1.7;">${(ms.approach || []).map((a) => `<li style="margin-bottom:7px;">${a}</li>`).join("")}</ul>
        </div>
        <div class="card">
          <div class="callout-title" style="color:var(--success);margin-bottom:10px;">${ico("zap", 16)} Mẹo chọn đáp án nhanh</div>
          <ul style="margin:0;padding-left:18px;line-height:1.7;">${(ms.examTips || []).map((t) => `<li style="margin-bottom:7px;">${t}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="card">
        <div class="callout-title" style="color:var(--danger);margin-bottom:14px;">${ico("alert", 16)} Bẫy mất điểm kinh điển</div>
        <div class="grid-2" style="gap:12px;">
          ${(ms.commonTraps || []).map((t) => `
            <div class="card-subtle" style="padding:14px 16px;">
              <div style="color:var(--danger);font-weight:700;font-size:0.88rem;margin-bottom:6px;">Hay nhầm: ${t.trap}</div>
              <div style="color:var(--success);font-size:0.88rem;font-weight:600;">Chuẩn xác: ${t.fix}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function ensureChapterQuizState(ch, allQuizzes) {
    const key = String(ch.id);
    if (!appState.chapterQuizState[key]) {
      appState.chapterQuizState[key] = { currentIdx: 0, answers: {}, filter: "all", idxByFilter: {}, _hydrated: false };
    }
    const qs = appState.chapterQuizState[key];
    if (!qs.answers || typeof qs.answers !== "object") qs.answers = {};
    if (!qs.idxByFilter || typeof qs.idxByFilter !== "object") qs.idxByFilter = {};
    if (!qs.filter) qs.filter = qs.onlyTraps ? "traps" : "all";
    if (!qs.secFilter) qs.secFilter = "all";
    if (typeof qs.search !== "string") qs.search = "";

    // One-time hydration from gdh_studio_state_v1 so previously solved questions immediately appear
    if (!qs._hydrated && gamify()) {
      const st = gamify().getState();
      const okSet = new Set(st.quizzesCorrectIds || []);
      const wrongMap = st.wrongQuizMap || {};
      let restored = 0;
      allQuizzes.forEach((q) => {
        if (qs.answers[q.id] === undefined) {
          if (okSet.has(q.id)) {
            qs.answers[q.id] = q.correctIndex;
            restored++;
          } else if (wrongMap[q.id] && typeof wrongMap[q.id].lastChosen === "number" && wrongMap[q.id].lastChosen >= 0) {
            qs.answers[q.id] = wrongMap[q.id].lastChosen;
            restored++;
          }
        }
      });
      if (restored > 0 && (!qs.currentIdx || qs.currentIdx === 0)) {
        const firstOpen = allQuizzes.findIndex((q) => qs.answers[q.id] === undefined);
        qs.currentIdx = firstOpen >= 0 ? firstOpen : Math.max(0, allQuizzes.length - 1);
        qs.idxByFilter.all = qs.currentIdx;
      }
      qs._hydrated = true;
      saveChapterQuizState();
    }
    return qs;
  }

  function getFilteredChapterQuizzes(allQuizzes, qs) {
    const qStr = (qs.search || "").trim().toLowerCase();
    return allQuizzes.filter((q) => {
      if (qs.filter === "teacher" && !q.isTeacherFocus) return false;
      if (qs.filter === "traps" && !q.isTrapBank) return false;
      if (qs.filter === "expanded" && !q.isExpandedBank) return false;
      if (qs.filter === "starred" && !(gamify().isQuizBookmarked && gamify().isQuizBookmarked(q.id))) return false;
      if (qs.secFilter && qs.secFilter !== "all" && window.GDH_KNOWLEDGE) {
        const loc = window.GDH_KNOWLEDGE.resolveSection(q);
        if (!loc || loc.sec.id !== qs.secFilter) return false;
      }
      if (qStr) {
        const hay = [q.questionHtml, (q.options || []).join(" "), q.explanationHtml, q.source || ""].join(" ").toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });
  }

  function renderChapterQuizHtml(ch, allQuizzes) {
    if (!allQuizzes.length) return `<div class="card"><p>Chưa có câu hỏi cho chương này.</p></div>`;
    const qs = ensureChapterQuizState(ch, allQuizzes);
    const trapCnt = allQuizzes.filter((q) => !!q.isTrapBank).length;
    const expCnt = allQuizzes.filter((q) => !!q.isExpandedBank).length;
    const teacherCnt = allQuizzes.filter((q) => !!q.isTeacherFocus).length;
    const starCnt = allQuizzes.filter((q) => gamify().isQuizBookmarked && gamify().isQuizBookmarked(q.id)).length;
    const quizzes = getFilteredChapterQuizzes(allQuizzes, qs);
    const answeredCnt = quizzes.filter((q) => qs.answers[q.id] !== undefined).length;
    let okCnt = 0;
    quizzes.forEach((q) => { if (qs.answers[q.id] === q.correctIndex) okCnt++; });
    const letters = ["A", "B", "C", "D", "E"];
    const diffMap = { easy: ["Cơ bản", "success"], medium: ["Vận dụng", "warning"], hard: ["Đánh đố • Vận dụng", "danger"] };
    const filterTabsHtml = `
      <div class="seg-tabs" style="padding:3px;">
        <button class="seg-tab ${qs.filter === "all" ? "active" : ""}" data-qfilter="all" style="padding:4px 10px;font-size:0.78rem;">Tất cả (${allQuizzes.length})</button>
        ${teacherCnt ? `<button class="seg-tab ${qs.filter === "teacher" ? "active" : ""}" data-qfilter="teacher" style="padding:4px 10px;font-size:0.78rem;">★ Cô dặn (${teacherCnt})</button>` : ""}
        ${expCnt ? `<button class="seg-tab ${qs.filter === "expanded" ? "active" : ""}" data-qfilter="expanded" style="padding:4px 10px;font-size:0.78rem;">Mở rộng mới (${expCnt})</button>` : ""}
        ${trapCnt ? `<button class="seg-tab ${qs.filter === "traps" ? "active" : ""}" data-qfilter="traps" style="padding:4px 10px;font-size:0.78rem;">Đánh đố (${trapCnt})</button>` : ""}
        <button class="seg-tab ${qs.filter === "starred" ? "active" : ""}" data-qfilter="starred" style="padding:4px 10px;font-size:0.78rem;">${ico("starFill", 12)} Đã lưu (${starCnt})</button>
      </div>
    `;
    const subFilterBarHtml = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
        <select id="q-sec-filter" class="form-input" style="width:auto;padding:6px 10px;font-size:0.84rem;">
          <option value="all" ${qs.secFilter === "all" ? "selected" : ""}>Mọi mục của ${escHtml(ch.code)}</option>
          ${(ch.sections || []).map((s) => `<option value="${escHtml(s.id)}" ${qs.secFilter === s.id ? "selected" : ""}>Mục ${escHtml(s.id)}: ${escHtml(s.title.replace(/^\d+\.\d+\.\s*/, ""))}</option>`).join("")}
        </select>
        <input type="text" id="q-kw-search" class="form-input" placeholder="Tìm nhanh từ khóa trong ${escHtml(ch.code)}..." value="${escHtml(qs.search || "")}" style="flex:1;min-width:200px;padding:6px 12px;font-size:0.85rem;" />
        ${(qs.filter !== "all" || qs.secFilter !== "all" || (qs.search || "").trim()) ? `<button type="button" class="btn btn-ghost btn-sm" id="q-clear-filters">${ico("x", 13)} Bỏ lọc</button>` : ""}
      </div>
    `;

    if (!quizzes.length) {
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div class="muted-sm">Không tìm thấy câu hỏi khớp bộ lọc hiện tại.</div>
          ${filterTabsHtml}
        </div>
        ${subFilterBarHtml}
        <div class="card" style="text-align:center;padding:34px 20px;">
          <h3 style="margin:0 0 8px;">Chưa có câu hỏi nào trong mục lọc này</h3>
          <p class="muted-sm" style="margin:0 0 14px;">${qs.filter === "starred" ? "Hãy bấm nút Lưu sao ở góc trên câu hỏi bất kỳ để gom câu khó vào đây." : "Thử chọn mục khác hoặc xóa từ khóa tìm kiếm."}</p>
          <button type="button" class="btn btn-primary btn-sm" id="q-clear-filters-empty">Xem lại tất cả ${allQuizzes.length} câu</button>
        </div>
      `;
    }

    if (appState.quizViewMode === "list") {
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div class="muted-sm">Tiến độ: <strong class="mono">${answeredCnt}/${quizzes.length}</strong> • Đúng: <strong class="mono" style="color:var(--success);">${okCnt}</strong> ${answeredCnt > 0 ? `• <span style="color:var(--success);font-weight:600;">Đã lưu tự động</span>` : ""}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${filterTabsHtml}
            <button class="btn btn-outline btn-sm" id="q-toggle-mode">${ico("layers", 14)} Từng câu</button>
            <button class="btn btn-outline btn-sm" id="q-reset">${ico("rotate", 14)} Làm lại</button>
          </div>
        </div>
        ${subFilterBarHtml}
        ${quizzes.map((q, i) => renderQuizCardHtml(q, i, quizzes.length, qs.answers[q.id], letters, diffMap)).join("")}
      `;
    }

    const filterKey = `${qs.filter}__${qs.secFilter || "all"}`;
    const rawIdx = qs.idxByFilter[filterKey] !== undefined ? qs.idxByFilter[filterKey] : (qs.idxByFilter[qs.filter] !== undefined ? qs.idxByFilter[qs.filter] : (qs.currentIdx || 0));
    const cur = Math.min(Math.max(0, rawIdx), Math.max(0, quizzes.length - 1));
    qs.currentIdx = cur;
    qs.idxByFilter[filterKey] = cur;
    const q = quizzes[cur];
    const chosen = qs.answers[q.id];
    return `
      <div class="quiz-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div style="font-size:0.95rem;font-weight:700;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span>Câu <span class="mono">${cur + 1}/${quizzes.length}</span> • Đúng <strong class="mono" style="color:var(--success);">${okCnt}</strong>/${answeredCnt}</span>
            ${answeredCnt > 0 ? `<span class="tag success" style="font-size:0.74rem;padding:2px 8px;">Đã tự động lưu</span>` : ""}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${filterTabsHtml}
            <button class="btn btn-ghost btn-sm" id="q-toggle-mode">${ico("list", 14)} Xem cả ${quizzes.length} câu</button>
            <button class="btn btn-ghost btn-sm" id="q-reset">${ico("rotate", 14)} Làm lại</button>
          </div>
        </div>
        ${subFilterBarHtml}
        <div class="quiz-segments" style="max-height:48px;overflow-y:auto;padding:2px 0;">
          ${quizzes.map((item, i) => {
            const ans = qs.answers[item.id];
            let cls = i === cur ? "current" : "";
            if (ans !== undefined) cls += ans === item.correctIndex ? " ok" : " bad";
            return `<button class="quiz-seg ${cls}" data-jump-q="${i}" title="Câu ${i + 1}"></button>`;
          }).join("")}
        </div>
        ${renderQuizCardHtml(q, cur, quizzes.length, chosen, letters, diffMap)}
        <div class="quiz-nav-bar">
          <button class="btn btn-outline" id="q-prev" ${cur === 0 ? "disabled style='opacity:0.45;'" : ""}>${ico("chevronLeft", 16)} Câu trước</button>
          <span class="muted-sm hide-md" style="font-size:0.88rem;">Phím tắt: <kbd class="kbd-hint">1</kbd>–<kbd class="kbd-hint">4</kbd> chọn • <kbd class="kbd-hint">←</kbd>/<kbd class="kbd-hint">→</kbd> chuyển • <kbd class="kbd-hint">S</kbd> sao</span>
          <button class="btn ${chosen !== undefined ? "btn-primary" : "btn-outline"}" id="q-next" ${cur === quizzes.length - 1 ? "disabled style='opacity:0.45;'" : ""}>Câu tiếp ${ico("chevronRight", 16)}</button>
        </div>
      </div>
    `;
  }

  function renderQuizCardHtml(q, idx, total, chosen, letters, diffMap) {
    const isAns = chosen !== undefined;
    const prefs = gamify().getPrefs();
    const [dLbl, dCls] = diffMap[q.difficulty] || ["Ôn tập", "accent"];
    const loc = window.GDH_KNOWLEDGE ? window.GDH_KNOWLEDGE.resolveSection(q) : null;
    return `
      <div class="card quiz-main-card" style="margin-bottom:16px;">
        <div class="quiz-card-head">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag accent mono">Câu ${idx + 1}/${total}</span>
            ${q.isTeacherFocus ? `<span class="tag danger">★ Cô dặn</span>` : ""}
            ${(isAns || !q.isTeacherFocus) && loc ? `<span class="tag">Mục ${escHtml(loc.sec.id)}</span>` : ""}
            ${(isAns || !q.isTeacherFocus) && prefs.showSourceBadges && q.source ? `<span class="gdh-source-chip">${escHtml(q.source)}</span>` : ""}
            ${isAns && q.disputeNote && prefs.showDisputeNotes ? `<span class="tag warning">Có đính chính</span>` : ""}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            ${window.GDH_KNOWLEDGE && window.GDH_KNOWLEDGE.renderBookmarkBtnHtml ? window.GDH_KNOWLEDGE.renderBookmarkBtnHtml(q.id, true) : ""}
            <span class="tag ${dCls}">${dLbl}</span>
          </div>
        </div>
        <div class="quiz-q-stem">${q.questionHtml}</div>
        <div>
          ${q.options.map((opt, oi) => {
            let cls = "";
            if (isAns) {
              if (oi === q.correctIndex) cls = "correct";
              else if (oi === chosen) cls = "wrong";
            }
            const optExp = isAns && q.optionExplanations ? q.optionExplanations[oi] : "";
            const isRightOpt = isAns && oi === q.correctIndex;
            const isWrongChosen = isAns && oi === chosen && oi !== q.correctIndex;
            return `<button class="quiz-option ${cls} ${optExp ? "has-rationale" : ""}" data-q-idx="${idx}" data-opt-idx="${oi}" ${isAns ? "disabled" : ""}><span class="opt-key">${letters[oi]}</span><span class="opt-body"><span class="opt-text">${opt}</span>${isRightOpt && optExp ? `<span class="opt-status ok">${ico("check", 14)} Đáp án đúng</span>` : ""}${isWrongChosen && optExp ? `<span class="opt-status bad">${ico("x", 14)} Chưa đúng</span>` : ""}${optExp ? `<span class="opt-rationale">${optExp}</span>` : ""}</span></button>`;
          }).join("")}
        </div>
        ${isAns ? `
          <div class="callout ${chosen === q.correctIndex ? "callout-tip" : "callout-warn"}" style="margin:18px 0 0;padding:16px 20px;font-size:1.03rem;">
            <div class="callout-title">${chosen === q.correctIndex ? ico("checkCircle", 17) + " Chính xác!" : ico("alert", 17) + " Chưa đúng — Đáp án đúng là " + letters[q.correctIndex]}</div>
            <div>${q.explanationHtml}</div>
            ${q.tip ? `<div style="margin-top:8px;font-size:0.94rem;"><strong>Mẹo nhớ:</strong> ${q.tip}</div>` : ""}
          </div>
          ${prefs.showDisputeNotes && q.disputeNote ? `<div class="gdh-dispute-box" style="margin-top:12px;font-size:0.93rem;"><strong>Lưu ý đối chiếu:</strong> ${q.disputeNote}</div>` : ""}
          ${chosen !== q.correctIndex && window.GDH_KNOWLEDGE ? window.GDH_KNOWLEDGE.renderReviewBoxHtml(q) : ""}
        ` : ""}
      </div>
    `;
  }

  function bindChapterQuizEvents(main, ch, allQuizzes) {
    const key = String(ch.id);
    const qs = ensureChapterQuizState(ch, allQuizzes);
    const quizzes = getFilteredChapterQuizzes(allQuizzes, qs);
    const filterKey = `${qs.filter}__${qs.secFilter || "all"}`;
    const setCur = (idx) => {
      qs.currentIdx = idx;
      qs.idxByFilter[qs.filter] = idx;
      qs.idxByFilter[filterKey] = idx;
      saveChapterQuizState();
    };
    main.querySelectorAll(".quiz-option").forEach((b) => b.addEventListener("click", () => {
      const qi = Number(b.dataset.qIdx), oi = Number(b.dataset.optIdx);
      const q = quizzes[qi];
      if (!q || qs.answers[q.id] !== undefined) return;
      qs.answers[q.id] = oi;
      setCur(qi);
      gamify().recordQuizAnswer(q.id, oi === q.correctIndex, oi);
      if (gamify().recordLastActivity) {
        gamify().recordLastActivity({
          type: "quiz",
          label: `Trắc nghiệm ${ch.code}: ${ch.shortTitle || ch.title}`,
          sublabel: `Đã làm ${Object.keys(qs.answers).length}/${allQuizzes.length} câu`,
          routeView: "theory",
          routeOpts: { chapterId: ch.id, theorySubTab: "quiz" }
        });
      }
      renderCurrentView();
    }));
    main.querySelectorAll("[data-jump-q]").forEach((b) => b.addEventListener("click", () => { setCur(Number(b.dataset.jumpQ)); renderCurrentView(); }));
    const prev = main.querySelector("#q-prev"), next = main.querySelector("#q-next");
    if (prev) prev.addEventListener("click", () => { if (qs.currentIdx > 0) { setCur(qs.currentIdx - 1); renderCurrentView(); } });
    if (next) next.addEventListener("click", () => { if (qs.currentIdx < quizzes.length - 1) { setCur(qs.currentIdx + 1); renderCurrentView(); } });
    main.querySelectorAll("[data-qfilter]").forEach((b) => b.addEventListener("click", () => {
      const nextFilter = b.dataset.qfilter;
      qs.filter = nextFilter;
      const nextKey = `${nextFilter}__${qs.secFilter || "all"}`;
      const savedIdx = qs.idxByFilter[nextKey];
      if (savedIdx !== undefined) {
        qs.currentIdx = savedIdx;
      } else {
        const sub = getFilteredChapterQuizzes(allQuizzes, qs);
        const firstOpen = sub.findIndex((q) => qs.answers[q.id] === undefined);
        qs.currentIdx = firstOpen >= 0 ? firstOpen : 0;
        qs.idxByFilter[nextKey] = qs.currentIdx;
      }
      saveChapterQuizState();
      renderCurrentView();
    }));
    const secSel = main.querySelector("#q-sec-filter");
    if (secSel) secSel.addEventListener("change", (e) => {
      qs.secFilter = e.target.value;
      qs.currentIdx = 0;
      saveChapterQuizState();
      renderCurrentView();
    });
    const kwInp = main.querySelector("#q-kw-search");
    if (kwInp) kwInp.addEventListener("input", (e) => {
      const pos = e.target.selectionStart;
      qs.search = e.target.value;
      qs.currentIdx = 0;
      saveChapterQuizState();
      renderCurrentView();
      const afterInp = main.querySelector("#q-kw-search");
      if (afterInp) {
        afterInp.focus();
        try { afterInp.setSelectionRange(pos, pos); } catch (err) {}
      }
    });
    [main.querySelector("#q-clear-filters"), main.querySelector("#q-clear-filters-empty")].forEach((btn) => {
      if (btn) btn.addEventListener("click", () => {
        qs.filter = "all";
        qs.secFilter = "all";
        qs.search = "";
        qs.currentIdx = 0;
        saveChapterQuizState();
        renderCurrentView();
      });
    });
    const togMode = main.querySelector("#q-toggle-mode");
    if (togMode) togMode.addEventListener("click", () => { appState.quizViewMode = appState.quizViewMode === "stepper" ? "list" : "stepper"; renderCurrentView(); });
    const resetBtn = main.querySelector("#q-reset");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      if (Object.keys(qs.answers || {}).length > 0 && !confirm("Làm lại toàn bộ câu hỏi của chương này từ đầu?")) return;
      appState.chapterQuizState[key] = { currentIdx: 0, answers: {}, filter: qs.filter, secFilter: qs.secFilter, search: qs.search, idxByFilter: { all: 0, expanded: 0, traps: 0 }, _hydrated: true };
      saveChapterQuizState();
      renderCurrentView();
    });
  }

  // =========================================================================
  // 3. EXAMS VIEW (7 Sets + Custom Mock Generator + Distraction-Free Exam Hall)
  // =========================================================================
  function renderExamsView(main) {
    const exams = data().exams || [];
    if (appState.selectedExamId) {
      const found = typeof appState.selectedExamId === "object"
        ? appState.selectedExamId
        : exams.find((e) => e.id === appState.selectedExamId);
      if (found && window.GDH_EXAM_ROOM) {
        main.innerHTML = `<div id="gdh-exam-room-root"></div>`;
        window.GDH_EXAM_ROOM.start(main.querySelector("#gdh-exam-room-root"), found, () => {
          appState.selectedExamId = null;
          renderCurrentView();
        });
        return;
      }
    }

    const st = gamify().getState();
    const byId = data().quizById || {};
    const wrongHistMap = gamify().getWrongHistoryMap ? gamify().getWrongHistoryMap() : {};
    const wrongNowMap = st.wrongQuizMap || {};
    const everWrongIds = Array.from(new Set([...Object.keys(wrongHistMap), ...Object.keys(wrongNowMap)])).filter((id) => !!byId[id]);
    const unfixedIds = Object.keys(wrongNowMap).filter((id) => !!byId[id]);
    const fixedCnt = Math.max(0, everWrongIds.length - unfixedIds.length);
    const customDraft = window.GDH_EXAM_ROOM && window.GDH_EXAM_ROOM.getLatestCustomDraft
      ? window.GDH_EXAM_ROOM.getLatestCustomDraft()
      : null;
    const teacherExams = exams.filter((e) => !!e.isTeacherExam);
    const regularExams = exams.filter((e) => !e.isTeacherExam);
    const renderExamCardHtml = (ex, highlightTeacher) => {
      const best = st.examBestScores[ex.id];
      const done = st.examsCompleted.includes(ex.id);
      const draft = window.GDH_EXAM_ROOM && window.GDH_EXAM_ROOM.getDraft ? window.GDH_EXAM_ROOM.getDraft(ex.id) : null;
      const draftCnt = draft ? (draft.answeredCount || Object.keys(draft.answers || {}).length) : 0;
      const totalQ = (ex.questionIds || []).length;
      return `
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;${draft ? "border-color:var(--accent);" : highlightTeacher ? "border-color:var(--border-strong);background:var(--bg-surface);" : ""}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
              <span class="tag ${highlightTeacher ? "danger" : "accent"} mono">${escHtml(ex.code)} • ${escHtml(ex.year)}</span>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                ${draft ? `<span class="tag warning mono">Đang làm ${draftCnt}/${totalQ}</span>` : ""}
                <span class="tag ${String(ex.badge || "").includes("Cô Dặn") || String(ex.badge || "").includes("Đánh đố") ? "danger" : ex.badge === "Đã đính chính" ? "warning" : String(ex.badge || "").includes("Mở rộng") ? "accent" : done ? "success" : ""}">${best !== undefined ? `Kỷ lục ${best.toFixed(2)}đ` : escHtml(ex.badge)}</span>
              </div>
            </div>
            <h3 style="margin:0 0 6px;font-size:1.08rem;">${escHtml(ex.title)}</h3>
            <p class="muted-sm" style="margin:0;line-height:1.5;">${escHtml(ex.subtitle)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-color);gap:8px;flex-wrap:wrap;">
            <span class="mono muted-sm" style="font-size:0.78rem;">${totalQ} câu • ${ex.durationMin} phút${highlightTeacher ? " • Quy chế bút chì" : ""}</span>
            <div style="display:flex;gap:6px;align-items:center;">
              ${draft ? `<button class="btn btn-ghost btn-sm" data-reset-draft="${ex.id}" title="Xóa bản đang làm dở để làm lại từ đầu">${ico("rotate", 13)}</button>` : ""}
              <button class="btn btn-primary btn-sm" data-open-exam="${ex.id}">${draft ? `Tiếp tục (${draftCnt}/${totalQ})` : done ? "Làm lại" : "Vào thi"} ${ico("arrowRight", 14)}</button>
            </div>
          </div>
        </div>
      `;
    };
    main.innerHTML = `
      ${renderPracticeHubBar("exams")}
      <div class="page-head" style="margin-bottom:16px;">
        <div>
          <h1 class="page-title">Phòng Thi Trắc Nghiệm &amp; Bộ Đề Tổng Ôn</h1>
          <p class="page-subtitle">Làm thử như thi thật có đồng hồ đếm ngược, tự động lưu tiến độ khi thoát ra, gắn cờ xem lại &amp; chấm điểm thang 10 tức thì.</p>
        </div>
        <button type="button" class="btn btn-soft btn-sm" id="exams-open-tguide">${ico("book", 14)} Xem Nội dung ôn &amp; Lưu ý Cô dặn</button>
      </div>
      ${customDraft && customDraft.examMeta ? `
        <div class="card" style="margin-bottom:16px;border-left:4px solid var(--warning);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <span class="tag warning mono" style="margin-bottom:6px;">Đề tự tạo đang làm dở • ${customDraft.answeredCount || 0}/${customDraft.totalCount || 0} câu</span>
            <h3 style="margin:0;font-size:1.05rem;">${escHtml(customDraft.examMeta.title)}</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="resume-custom-draft">${ico("play", 14)} Tiếp tục làm</button>
            <button class="btn btn-ghost btn-sm" id="discard-custom-draft">${ico("trash", 14)} Bỏ bản lưu</button>
          </div>
        </div>
      ` : ""}
      ${teacherExams.length ? `
        <section class="teacher-exam-hub">
          <div class="teacher-hub-top">
            <div style="flex:1;min-width:260px;">
              <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-bottom:7px;">
                <span class="tag danger">★ Buổi Tổng Kết Cô Kiều (16/12/2026)</span>
                <span class="tag accent mono">Chuẩn Đề Thi Thật 50 Câu • Chương 1–5</span>
                <span class="tag success mono">100 câu chuyên biệt mới</span>
              </div>
              <h2 style="margin:0 0 5px;font-size:1.3rem;">Phòng Thi Thử Trọng Tâm Cô Dặn (Chương 1 – Chương 5)</h2>
              <p class="muted-sm" style="margin:0;line-height:1.55;">Thiết kế bám sát 100% <strong>5 dạng bẫy ra đề</strong>, các mục đánh dấu ★ từng chương và trọn bộ <strong>“đáp án cứng”</strong> cô dặn (gồm cập nhật thực tế <strong>Hội đồng trường đã bị loại bỏ</strong>).</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="btn btn-primary btn-sm" id="launch-teacher-random-50">${ico("shuffle", 14)} Sinh Đề Ngẫu Nhiên 50 Câu Cô Dặn</button>
              <button type="button" class="btn btn-outline btn-sm" id="open-teacher-guide-btn">${ico("lightbulb", 14)} Cẩm nang 5 Bẫy &amp; Đáp án cứng</button>
            </div>
          </div>

          <div class="pencil-rule-strip">
            <div class="pencil-rule-pill">
              <strong>1. Cấu trúc đề thi thật</strong>
              50 câu trắc nghiệm (Chương 1 → Chương 5), làm bài trực tiếp ngay trên tờ đề thi.
            </div>
            <div class="pencil-rule-pill">
              <strong>2. Vật dụng mang vào phòng</strong>
              <strong>Chỉ được mang bút chì!</strong> Giám thị phát tờ đề thi và giấy nháp.
            </div>
            <div class="pencil-rule-pill">
              <strong>3. Lưu ý bắt buộc khi ra về</strong>
              <strong>Phải nộp lại toàn bộ đề thi và giấy nháp</strong> (chỉ cầm bút chì ra khỏi phòng).
            </div>
            <div class="pencil-rule-pill">
              <strong>4. 5 Dạng bẫy trọng tâm</strong>
              Bỏ chữ <em>“Được”</em> quyền GV • Điền khuyết HĐGD &amp; HĐTN • Sắp xếp 5–6 bước • Động từ tình huống • Nhóm PP &amp; Mục 5.3.
            </div>
          </div>

          <div class="grid-2" style="gap:14px;">
            ${teacherExams.map((ex) => renderExamCardHtml(ex, true)).join("")}
          </div>
        </section>
      ` : ""}
      <div class="card wrong-hub-card">
        <div style="flex:1;min-width:260px;">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
            <span class="tag danger">${ico("alert", 13)} Chế độ tổng hợp câu từng sai</span>
            <span class="tag mono">Tổng từng sai: ${everWrongIds.length}</span>
            <span class="tag danger mono">Chưa gỡ: ${unfixedIds.length}</span>
            <span class="tag success mono">Đã gỡ: ${fixedCnt}</span>
          </div>
          <h3 style="margin:0 0 4px;font-size:1.08rem;">Làm lại toàn bộ câu hỏi bạn từng trả lời sai</h3>
          <p class="muted-sm" style="margin:0;line-height:1.5;">Mọi câu sai từ Trắc nghiệm từng chương, Phòng thi, Chẩn đoán nhanh hay Đấu trường 60s đều được lưu vĩnh viễn tại đây (kèm mục kiến thức cần xem lại).</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-primary btn-sm" id="launch-all-wrong-exam" ${!everWrongIds.length ? "disabled style='opacity:0.45;'" : ""}>${ico("play", 14)} Làm lại tất cả (${everWrongIds.length} câu)</button>
          ${unfixedIds.length ? `<button class="btn btn-outline btn-sm" id="launch-unfixed-wrong-exam">${ico("target", 14)} Chỉ làm câu chưa gỡ (${unfixedIds.length})</button>` : ""}
          <button class="btn btn-soft btn-sm" id="open-wrong-notebook">${ico("book", 14)} Xem danh sách &amp; lọc theo chương</button>
        </div>
      </div>
      <div id="mock-gen-slot"></div>
      <div class="home-section-head" style="margin:18px 0 10px;">
        <h3 style="margin:0;font-size:1.08rem;">Bộ Đề Thực Chiến Mở Rộng &amp; Ngân Hàng Đề Cũ (${regularExams.length} bộ đề)</h3>
      </div>
      <div class="grid-2" style="gap:14px;">
        ${regularExams.map((ex) => renderExamCardHtml(ex, false)).join("")}
      </div>
    `;
    bindHubBar(main);
    if (window.GDH_MASTERY) {
      window.GDH_MASTERY.renderMockGeneratorPanel(main.querySelector("#mock-gen-slot"), (mockObj) => {
        appState.selectedExamId = mockObj;
        renderCurrentView();
      });
    }
    const rcd = main.querySelector("#resume-custom-draft");
    if (rcd && customDraft) rcd.addEventListener("click", () => {
      appState.selectedExamId = customDraft.examMeta;
      renderCurrentView();
    });
    const dcd = main.querySelector("#discard-custom-draft");
    if (dcd && customDraft) dcd.addEventListener("click", () => {
      window.GDH_EXAM_ROOM.clearDraft(customDraft.examId);
      renderCurrentView();
    });
    const launchAllWrong = main.querySelector("#launch-all-wrong-exam");
    if (launchAllWrong && everWrongIds.length) {
      launchAllWrong.addEventListener("click", () => {
        appState.selectedExamId = {
          id: "retry-all-wrong-" + Date.now(),
          code: "Ôn Câu Sai",
          year: "Tổng hợp",
          title: `Tổng hợp & Làm lại ${everWrongIds.length} câu từng làm sai`,
          subtitle: "Bao gồm tất cả các câu từng làm sai trên toàn hệ thống (cả câu chưa gỡ và đã gỡ)",
          durationMin: Math.max(10, Math.min(60, Math.ceil(everWrongIds.length * 1.1))),
          isCustomMock: true,
          questionIds: everWrongIds.slice().sort(() => Math.random() - 0.5)
        };
        renderCurrentView();
      });
    }
    const launchUnfixedWrong = main.querySelector("#launch-unfixed-wrong-exam");
    if (launchUnfixedWrong && unfixedIds.length) {
      launchUnfixedWrong.addEventListener("click", () => {
        appState.selectedExamId = {
          id: "retry-unfixed-wrong-" + Date.now(),
          code: "Gỡ Lỗi Sai",
          year: "Chưa gỡ",
          title: `Luyện gỡ lỗi ${unfixedIds.length} câu chưa khắc phục`,
          subtitle: "Chỉ gồm những câu hiện vẫn đang sai và chưa trả lời đúng lại lần nào",
          durationMin: Math.max(10, Math.min(60, Math.ceil(unfixedIds.length * 1.1))),
          isCustomMock: true,
          questionIds: unfixedIds.slice().sort(() => Math.random() - 0.5)
        };
        renderCurrentView();
      });
    }
    const openWrongNb = main.querySelector("#open-wrong-notebook");
    if (openWrongNb) openWrongNb.addEventListener("click", () => navigate("arena", { arenaSubTab: "mistakes" }));
    const randTeacherBtn = main.querySelector("#launch-teacher-random-50");
    if (randTeacherBtn) randTeacherBtn.addEventListener("click", () => launchRandomTeacherMock());
    [main.querySelector("#open-teacher-guide-btn"), main.querySelector("#exams-open-tguide")].forEach((btn) => {
      if (btn) btn.addEventListener("click", () => openTeacherReviewGuideModal("rules"));
    });
    main.querySelectorAll("[data-reset-draft]").forEach((b) => b.addEventListener("click", () => {
      if (confirm("Xóa tiến độ đang làm dở của đề này?")) {
        window.GDH_EXAM_ROOM.clearDraft(b.dataset.resetDraft);
        renderCurrentView();
      }
    }));
    main.querySelectorAll("[data-open-exam]").forEach((b) => b.addEventListener("click", () => {
      appState.selectedExamId = b.dataset.openExam;
      renderCurrentView();
    }));
  }

  // =========================================================================
  // 4. SITUATIONS STUDIO (24 Cases — Master-Detail + Progressive 5-Step Reveal)
  // =========================================================================
  function renderSituationsView(main) {
    const all = data().situations || [];
    const doneIds = gamify().getState().situationsCompleted || [];
    const filtered = all.filter((s) => {
      if (appState.sitFilterChapter !== "all" && String(s.chapterId) !== appState.sitFilterChapter) return false;
      if (appState.sitFilterDiff !== "all" && s.difficulty !== appState.sitFilterDiff) return false;
      if (appState.sitSearch.trim()) {
        const q = appState.sitSearch.toLowerCase();
        const hay = (s.code + " " + s.problem + " " + s.tags.join(" ") + " " + s.source).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sel = filtered.find((s) => s.id === appState.selectedSitId) || filtered[0];
    if (sel) appState.selectedSitId = sel.id;
    const isDone = sel && doneIds.includes(sel.id);

    main.innerHTML = `
      ${renderPracticeHubBar("situations")}
      <div class="page-head" style="margin-bottom:14px;">
        <div>
          <h1 class="page-title">24 Tình huống Sư phạm &amp; Ví dụ Điển hình</h1>
          <p class="page-subtitle">Giải theo đúng quy trình 5 bước HCMUE — mở từng bước để tự luyện phản xạ.</p>
        </div>
        <span class="tag success mono">Đã giải ${doneIds.length}/${all.length}</span>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
        <input class="form-input" id="sit-search" placeholder="Tìm tình huống (vd: bắt nạt, 12A4, quán net, vò bài...)" value="${escHtml(appState.sitSearch)}" style="flex:1;min-width:200px;" />
        <select class="form-input" id="sit-ch-filter" style="width:auto;">
          <option value="all">Mọi chương (1–5)</option>
          ${[1, 2, 3, 4, 5].map((c) => `<option value="${c}" ${appState.sitFilterChapter === String(c) ? "selected" : ""}>Chương ${c}</option>`).join("")}
        </select>
        <select class="form-input" id="sit-diff-filter" style="width:auto;">
          <option value="all">Mọi mức độ</option>
          <option value="easy" ${appState.sitFilterDiff === "easy" ? "selected" : ""}>Cơ bản</option>
          <option value="medium" ${appState.sitFilterDiff === "medium" ? "selected" : ""}>Vận dụng</option>
          <option value="hard" ${appState.sitFilterDiff === "hard" ? "selected" : ""}>Phân hóa</option>
        </select>
      </div>

      <div class="ex-master-detail">
        <div class="ex-list-col" style="max-height:680px;overflow-y:auto;">
          ${filtered.map((s) => `
            <button class="ex-list-item ${sel && sel.id === s.id ? "active" : ""}" data-pick-sit="${s.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <span class="mono" style="font-weight:800;font-size:0.78rem;color:var(--accent);">${s.code} • Ch.${s.chapterId}</span>
                ${doneIds.includes(s.id) ? `<span style="color:var(--success);">${ico("checkCircle", 14)}</span>` : ""}
              </div>
              <div style="font-size:0.86rem;font-weight:600;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escHtml(s.problem)}</div>
            </button>
          `).join("") || `<p class="muted-sm" style="padding:16px;">Không tìm thấy tình huống phù hợp.</p>`}
        </div>

        <div class="card">
          ${!sel ? `<p class="muted">Chọn một tình huống bên trái để bắt đầu.</p>` : `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <span class="tag accent mono">${sel.code}</span>
                <span class="gdh-source-chip">${escHtml(sel.source)}</span>
                ${sel.tags.map((t) => `<span class="tag">${escHtml(t)}</span>`).join("")}
              </div>
              <button class="btn ${isDone ? "btn-success" : "btn-outline"} btn-sm" id="sit-done-btn">${ico("checkCircle", 14)} ${isDone ? "Đã hoàn thành" : "Đánh dấu xong (+20 XP)"}</button>
            </div>
            <p style="font-size:1.04rem;font-weight:600;line-height:1.62;margin:10px 0 16px;">${sel.problem}</p>

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
              <button class="btn btn-soft btn-sm" id="sit-hint-btn">${ico("lightbulb", 14)} ${appState.sitShowApproach ? "Ẩn gợi ý" : "Gợi ý hướng tiếp cận"}</button>
              ${appState.sitRevealedSteps < sel.steps.length
                ? `<button class="btn btn-primary btn-sm" id="sit-next-step">Mở Bước ${appState.sitRevealedSteps + 1}/${sel.steps.length} ${ico("chevronDown", 14)}</button>`
                : ""}
              <button class="btn btn-outline btn-sm" id="sit-all-steps">${appState.sitRevealedSteps < sel.steps.length ? "Hiện đủ 5 bước" : "Thu gọn"}</button>
            </div>

            ${appState.sitShowApproach ? `<div class="callout callout-tip" style="margin:0 0 14px;"><strong>Hướng tiếp cận:</strong> ${sel.approach}</div>` : ""}

            <div style="display:flex;flex-direction:column;gap:8px;">
              ${sel.steps.slice(0, appState.sitRevealedSteps).map((st) => `
                <div class="card-subtle" style="padding:12px 15px;font-size:0.93rem;line-height:1.58;">${st}</div>
              `).join("")}
            </div>

            ${appState.sitRevealedSteps >= sel.steps.length ? `
              <div class="callout callout-tip" style="margin:14px 0 0;border-left:4px solid var(--success);">
                <strong>Chốt đáp án:</strong> ${sel.answer}
              </div>
            ` : ""}
          `}
        </div>
      </div>
    `;
    bindHubBar(main);
    main.querySelector("#sit-search").addEventListener("input", (e) => { appState.sitSearch = e.target.value; renderSituationsView(main); });
    main.querySelector("#sit-ch-filter").addEventListener("change", (e) => { appState.sitFilterChapter = e.target.value; renderSituationsView(main); });
    main.querySelector("#sit-diff-filter").addEventListener("change", (e) => { appState.sitFilterDiff = e.target.value; renderSituationsView(main); });
    main.querySelectorAll("[data-pick-sit]").forEach((b) => b.addEventListener("click", () => {
      appState.selectedSitId = b.dataset.pickSit;
      appState.sitRevealedSteps = 0;
      appState.sitShowApproach = false;
      renderSituationsView(main);
    }));
    if (sel) {
      main.querySelector("#sit-done-btn").addEventListener("click", () => { gamify().toggleSituationComplete(sel.id); renderSituationsView(main); });
      main.querySelector("#sit-hint-btn").addEventListener("click", () => { appState.sitShowApproach = !appState.sitShowApproach; renderSituationsView(main); });
      const ns = main.querySelector("#sit-next-step");
      if (ns) ns.addEventListener("click", () => { appState.sitRevealedSteps++; renderSituationsView(main); });
      main.querySelector("#sit-all-steps").addEventListener("click", () => {
        appState.sitRevealedSteps = appState.sitRevealedSteps < sel.steps.length ? sel.steps.length : 0;
        renderSituationsView(main);
      });
    }
  }

  // =========================================================================
  // 5. ARENA (Speed 60s, Mistake Notebook, 3D Flashcards, Radar & Badges)
  // =========================================================================
  function renderArenaView(main) {
    const wrongCnt = gamify().getWrongCount();
    const everWrongCnt = gamify().getEverWrongCount ? gamify().getEverWrongCount() : wrongCnt;
    const clozeCnt = window.GDH_RECALL && window.GDH_RECALL.getCount ? window.GDH_RECALL.getCount() : 40;
    main.innerHTML = `
      ${renderPracticeHubBar("arena")}
      <div class="page-head" style="margin-bottom:18px;">
        <h1 class="page-title">Luyện tập &amp; Ghi nhớ Chủ động</h1>
        <div class="seg-tabs">
          <button class="seg-tab ${appState.arenaSubTab === "speed" ? "active" : ""}" data-atab="speed">${ico("zap", 14)} Đấu trường 60s</button>
          <button class="seg-tab ${appState.arenaSubTab === "mistakes" ? "active" : ""}" data-atab="mistakes">${ico("alert", 14)} Câu từng sai &amp; Sao ${everWrongCnt ? `<span class="tag ${wrongCnt ? "danger" : "accent"} mono" style="padding:0 5px;font-size:0.7rem;">${wrongCnt ? `${wrongCnt}/${everWrongCnt}` : everWrongCnt}</span>` : ""}</button>
          <button class="seg-tab ${appState.arenaSubTab === "cloze" ? "active" : ""}" data-atab="cloze">${ico("keyboard", 14)} Điền khuyết (${clozeCnt})</button>
          <button class="seg-tab ${appState.arenaSubTab === "flashcards" ? "active" : ""}" data-atab="flashcards">${ico("layers", 14)} Flashcards 3 mức</button>
          <button class="seg-tab ${appState.arenaSubTab === "badges" ? "active" : ""}" data-atab="badges">${ico("activity", 14)} Thống kê &amp; Huy hiệu</button>
        </div>
      </div>
      <div id="arena-body"></div>
    `;
    bindHubBar(main);
    main.querySelectorAll("[data-atab]").forEach((b) => b.addEventListener("click", () => {
      if (appState.arenaInterval) { clearInterval(appState.arenaInterval); appState.arenaInterval = null; appState.arenaRunning = false; }
      appState.arenaSubTab = b.dataset.atab;
      renderCurrentView();
    }));

    const body = main.querySelector("#arena-body");
    if (appState.arenaSubTab === "speed") renderSpeedArena(body);
    else if (appState.arenaSubTab === "mistakes" && window.GDH_MASTERY) window.GDH_MASTERY.renderMistakeNotebook(body);
    else if (appState.arenaSubTab === "cloze" && window.GDH_RECALL) window.GDH_RECALL.render(body);
    else if (appState.arenaSubTab === "flashcards") renderFlashcards(body);
    else renderBadgesShowcase(body);
  }

  function renderSpeedArena(container) {
    const st = gamify().getState();
    const mult = appState.arenaCombo >= 8 ? 4 : appState.arenaCombo >= 5 ? 3 : appState.arenaCombo >= 2 ? 2 : 1;

    if (!appState.arenaRunning && appState.arenaTimeLeft === 60 && appState.arenaTotal === 0) {
      container.innerHTML = `
        <div class="card" style="max-width:680px;margin:10px auto;text-align:center;padding:38px 28px;">
          <div style="width:56px;height:56px;border-radius:16px;background:var(--accent-soft);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;">${ico("zap", 28)}</div>
          <h2 style="font-size:1.5rem;margin:0 0 8px;">Đấu trường Phản xạ 60 Giây</h2>
          <p class="muted" style="max-width:480px;margin:0 auto 20px;">Trả lời nhanh liên tiếp để kích hoạt <strong>Combo ×2 → ×3 → ×4</strong>. Mỗi câu đúng cộng +2 giây thưởng. Hỗ trợ phím số <kbd class="kbd-hint">1</kbd>–<kbd class="kbd-hint">4</kbd>.</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
            <span class="tag warning mono">${ico("trophy", 13)} Kỷ lục: ${st.arenaBestScore} điểm</span>
            <span class="tag accent mono">${ico("flame", 13)} Max Combo: ×${st.arenaBestCombo}</span>
          </div>
          <div style="max-width:310px;margin:0 auto 20px;">
            <select id="arena-ch-sel" class="form-input">
              <option value="all" ${appState.arenaChapterFilter === "all" ? "selected" : ""}>Tất cả ngân hàng (${getAllQuizzes().length} câu)</option>
              ${[1, 2, 3, 4, 5, 6].map((cid) => `<option value="${cid}" ${appState.arenaChapterFilter === String(cid) ? "selected" : ""}>${cid === 6 ? "Phụ lục: Lý luận DH (đề cũ)" : `Chỉ Chương ${cid}`}</option>`).join("")}
            </select>
          </div>
          <button class="btn btn-primary btn-lg" id="arena-start-btn">${ico("play", 16)} Bắt đầu Đấu trường</button>
        </div>
      `;
      container.querySelector("#arena-ch-sel").addEventListener("change", (e) => { appState.arenaChapterFilter = e.target.value; });
      container.querySelector("#arena-start-btn").addEventListener("click", startSpeedArena);
      return;
    }

    if (!appState.arenaRunning && appState.arenaTotal > 0) {
      const acc = Math.round((appState.arenaCorrect / Math.max(1, appState.arenaTotal)) * 100);
      container.innerHTML = `
        <div class="card" style="max-width:680px;margin:10px auto;text-align:center;padding:34px 28px;">
          <div style="width:56px;height:56px;border-radius:16px;background:var(--warning-soft);color:var(--warning);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;">${ico("trophy", 28)}</div>
          <h2>Hoàn thành Trận đấu!</h2>
          <div class="arena-hud" style="margin:18px 0 22px;">
            <div class="arena-hud-box"><div class="muted-sm">Điểm</div><div class="num" style="color:var(--accent);">${appState.arenaScore}</div></div>
            <div class="arena-hud-box"><div class="muted-sm">Đúng/Tổng</div><div class="num" style="color:var(--success);">${appState.arenaCorrect}/${appState.arenaTotal}</div></div>
            <div class="arena-hud-box"><div class="muted-sm">Chính xác</div><div class="num">${acc}%</div></div>
            <div class="arena-hud-box"><div class="muted-sm">Max Combo</div><div class="num" style="color:var(--warning);">${appState.arenaMaxCombo}</div></div>
          </div>
          <button class="btn btn-primary btn-lg" id="arena-replay">${ico("rotate", 16)} Chơi lại ngay</button>
        </div>
      `;
      container.querySelector("#arena-replay").addEventListener("click", () => { appState.arenaTimeLeft = 60; appState.arenaTotal = 0; renderCurrentView(); });
      return;
    }

    const q = appState.arenaPool[appState.arenaIndex % appState.arenaPool.length];
    const letters = ["A", "B", "C", "D", "E"];
    const r = 19, circ = 2 * Math.PI * r;
    const off = circ * (1 - Math.min(1, appState.arenaTimeLeft / 60));

    container.innerHTML = `
      <div style="max-width:1320px;margin:0 auto;">
        <div class="arena-hud">
          <div class="arena-hud-box" style="flex-direction:row;gap:10px;">
            <svg width="46" height="46" viewBox="0 0 46 46">
              <circle cx="23" cy="23" r="${r}" fill="none" stroke="var(--bg-subtle)" stroke-width="4.5"/>
              <circle id="arena-ring-fg" cx="23" cy="23" r="${r}" fill="none" stroke="${appState.arenaTimeLeft <= 10 ? "var(--danger)" : "var(--accent)"}" stroke-width="4.5" stroke-linecap="round"
                stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 23 23)"/>
              <text id="arena-time-num" x="23" y="27" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text-primary)" font-family="var(--font-mono)">${appState.arenaTimeLeft}</text>
            </svg>
            <div style="text-align:left;"><div class="muted-sm">Còn lại</div><div style="font-weight:700;font-size:0.86rem;">giây</div></div>
          </div>
          <div class="arena-hud-box"><div class="muted-sm">Điểm</div><div class="num">${appState.arenaScore}</div></div>
          <div class="arena-hud-box"><div class="muted-sm">Combo</div><div class="num" style="color:var(--warning);">${appState.arenaCombo} <span style="font-size:0.9rem;">(×${mult})</span></div></div>
          <div class="arena-hud-box"><div class="muted-sm">Đúng</div><div class="num" style="color:var(--success);">${appState.arenaCorrect}/${appState.arenaTotal}</div></div>
        </div>
        <div class="card quiz-main-card">
          <div class="quiz-card-head">
            <span class="tag accent">${chOptLabel(q.chapterId)}</span>
            <button class="btn btn-ghost btn-sm" id="stop-arena-btn">Kết thúc sớm</button>
          </div>
          <div class="quiz-q-stem">${q.questionHtml}</div>
          <div>
            ${q.options.map((opt, idx) => `<button class="quiz-option arena-opt-btn" data-opt="${idx}"><span class="opt-key">${idx + 1}</span><span style="flex:1;">${opt}</span></button>`).join("")}
          </div>
          ${appState.arenaFeedback ? `<div class="callout ${appState.arenaFeedback.ok ? "callout-tip" : "callout-warn"}" style="margin:12px 0 0;padding:10px 14px;">${appState.arenaFeedback.msg}</div>` : ""}
        </div>
      </div>
    `;
    container.querySelector("#stop-arena-btn").addEventListener("click", finishSpeedArena);
    container.querySelectorAll(".arena-opt-btn").forEach((b) => b.addEventListener("click", () => handleArenaChoice(Number(b.dataset.opt), q, letters)));
  }

  function handleArenaChoice(chosen, q, letters) {
    appState.arenaTotal++;
    if (chosen === q.correctIndex) {
      appState.arenaCorrect++;
      appState.arenaCombo++;
      if (appState.arenaCombo > appState.arenaMaxCombo) appState.arenaMaxCombo = appState.arenaCombo;
      const m = appState.arenaCombo >= 8 ? 4 : appState.arenaCombo >= 5 ? 3 : appState.arenaCombo >= 2 ? 2 : 1;
      const pts = 20 * m;
      appState.arenaScore += pts;
      appState.arenaTimeLeft = Math.min(90, appState.arenaTimeLeft + 2);
      appState.arenaFeedback = { ok: true, msg: `Chính xác! +${pts} điểm (×${m}) và +2s.` };
      gamify().playTone("correct");
    } else {
      appState.arenaCombo = 0;
      const loc = window.GDH_KNOWLEDGE ? window.GDH_KNOWLEDGE.resolveSection(q) : null;
      const locNote = loc ? ` • Kiến thức: Mục ${loc.sec.id}` : "";
      appState.arenaFeedback = { ok: false, msg: `Chưa đúng — Đáp án đúng: ${letters[q.correctIndex]}${locNote}. Đã lưu vào Tổng hợp câu từng sai!` };
      gamify().recordMistake(q.id, chosen);
      gamify().playTone("wrong");
    }
    appState.arenaIndex++;
    renderCurrentView();
  }

  function startSpeedArena() {
    let pool = appState.arenaChapterFilter === "all"
      ? getAllQuizzes()
      : ((data().quizzes && data().quizzes[Number(appState.arenaChapterFilter)]) || []).slice();
    if (!pool.length) pool = getAllQuizzes();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    appState.arenaPool = pool; appState.arenaIndex = 0; appState.arenaScore = 0;
    appState.arenaCombo = 0; appState.arenaMaxCombo = 0; appState.arenaCorrect = 0;
    appState.arenaTotal = 0; appState.arenaTimeLeft = 60; appState.arenaFeedback = null;
    appState.arenaRunning = true;
    if (appState.arenaInterval) clearInterval(appState.arenaInterval);
    appState.arenaInterval = setInterval(() => {
      appState.arenaTimeLeft--;
      const el = document.getElementById("arena-time-num");
      const fg = document.getElementById("arena-ring-fg");
      if (el) el.textContent = String(appState.arenaTimeLeft);
      if (fg) {
        const circ = 2 * Math.PI * 19;
        fg.setAttribute("stroke-dashoffset", (circ * (1 - Math.min(1, appState.arenaTimeLeft / 60))).toFixed(1));
        if (appState.arenaTimeLeft <= 10) fg.setAttribute("stroke", "var(--danger)");
      }
      if (appState.arenaTimeLeft <= 0) finishSpeedArena();
    }, 1000);
    renderCurrentView();
  }

  function finishSpeedArena() {
    if (appState.arenaInterval) { clearInterval(appState.arenaInterval); appState.arenaInterval = null; }
    appState.arenaRunning = false;
    gamify().recordArenaFinish(appState.arenaScore, appState.arenaMaxCombo, appState.arenaCorrect);
    renderCurrentView();
  }

  function renderFlashcards(container) {
    const allRaw = data().flashcards || [];
    const all = Array.isArray(appState.fcShuffledIds)
      ? appState.fcShuffledIds.map((id) => allRaw.find((f) => f.id === id)).filter(Boolean)
      : allRaw;
    const mastered = gamify().getState().flashcardsMastered || [];
    const getLv = (id) => (gamify().getFlashcardRating ? gamify().getFlashcardRating(id) : (mastered.includes(id) ? 3 : 0));
    const cats = [...new Set(allRaw.map((f) => f.category))];
    const needReviewCnt = allRaw.filter((f) => { const lv = getLv(f.id); return lv === 1 || lv === 2; }).length;

    const filtered = all.filter((c) => {
      if (appState.fcChapterFilter !== "all" && String(c.chapterId) !== appState.fcChapterFilter) return false;
      if (appState.fcCategoryFilter !== "all" && c.category !== appState.fcCategoryFilter) return false;
      const lv = getLv(c.id);
      if (appState.fcRatingFilter === "need_review" && !(lv === 1 || lv === 2)) return false;
      if (appState.fcRatingFilter === "unseen" && lv !== 0) return false;
      if (appState.fcRatingFilter === "mastered" && lv !== 3) return false;
      return true;
    });
    if (appState.fcIndex >= filtered.length) appState.fcIndex = 0;
    const card = filtered[appState.fcIndex];
    const cardLv = card ? getLv(card.id) : 0;
    const pct = Math.round((mastered.length / Math.max(1, allRaw.length)) * 100);
    const lvMeta = {
      0: ["Chưa đánh giá", ""],
      1: ["Chưa nhớ • Ôn lại", "danger"],
      2: ["Hơi nhớ • Củng cố", "warning"],
      3: ["Đã nhớ kỹ", "success"]
    }[cardLv] || ["Chưa đánh giá", ""];

    container.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <select id="fc-ch" class="form-input" style="width:auto;">
            <option value="all">Tất cả (5 Chương + Phụ lục)</option>
            ${[1, 2, 3, 4, 5, 6].map((cid) => `<option value="${cid}" ${appState.fcChapterFilter === String(cid) ? "selected" : ""}>${chOptLabel(cid)}</option>`).join("")}
          </select>
          <select id="fc-cat" class="form-input" style="width:auto;">
            <option value="all">Mọi nhóm thẻ</option>
            ${cats.map((c) => `<option value="${escHtml(c)}" ${appState.fcCategoryFilter === c ? "selected" : ""}>${escHtml(c)}</option>`).join("")}
          </select>
          <select id="fc-rating" class="form-input" style="width:auto;">
            <option value="all" ${appState.fcRatingFilter === "all" ? "selected" : ""}>Mọi mức độ nhớ (${allRaw.length})</option>
            <option value="need_review" ${appState.fcRatingFilter === "need_review" ? "selected" : ""}>Cần ôn lại: Chưa &amp; Hơi nhớ (${needReviewCnt})</option>
            <option value="unseen" ${appState.fcRatingFilter === "unseen" ? "selected" : ""}>Chưa đánh giá lần nào</option>
            <option value="mastered" ${appState.fcRatingFilter === "mastered" ? "selected" : ""}>Đã nhớ kỹ (${mastered.length})</option>
          </select>
          <button type="button" class="btn btn-outline btn-sm" id="fc-shuffle">${ico("shuffle", 13)} Trộn thẻ</button>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="mini-progress-track" style="width:110px;margin:0;"><div class="mini-progress-fill" style="width:${pct}%;background:var(--success);"></div></div>
          <span class="mono muted-sm" style="font-weight:700;">${mastered.length}/${allRaw.length} nhớ kỹ</span>
        </div>
      </div>

      ${!card ? `
        <div class="card" style="text-align:center;padding:42px;max-width:520px;margin:0 auto;">
          <h3>Không còn thẻ trong bộ lọc này</h3>
          <button class="btn btn-primary btn-sm" id="fc-clear" style="margin-top:12px;">Hiện tất cả thẻ</button>
        </div>
      ` : `
        <div class="flashcard-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
            <span class="mono muted-sm" style="font-weight:700;">THẺ ${appState.fcIndex + 1} / ${filtered.length}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="tag ${lvMeta[1]}">${lvMeta[0]}</span>
              <span class="tag">${card.chapterId === 6 ? "Phụ lục" : `Ch.${card.chapterId}`}</span>
              <span class="tag accent">${escHtml(card.category)}</span>
            </div>
          </div>
          <div class="flashcard-3d ${appState.fcFlipped ? "flipped" : ""}" id="fc-3d">
            <div class="flashcard-face flashcard-front">
              <div class="muted-sm" style="margin-bottom:12px;font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;">Mặt trước • Nhấn hoặc Space để lật xem đáp án</div>
              <div style="font-size:1.18rem;font-weight:700;line-height:1.54;">${card.frontHtml}</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="margin-bottom:10px;font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--accent);font-weight:700;">Mặt sau • Đánh giá mức nhớ bên dưới (1 – 2 – 3)</div>
              <div style="font-size:1.02rem;line-height:1.62;">${card.backHtml}</div>
            </div>
          </div>

          <div class="fc-srs-bar">
            <button type="button" class="btn btn-outline btn-sm" id="fc-prev">${ico("chevronLeft", 15)} Trước</button>
            <button type="button" class="btn btn-soft btn-sm" id="fc-flip">${ico("rotate", 14)} Lật thẻ</button>
            <button type="button" class="fc-rate-btn lv1 ${cardLv === 1 ? "active" : ""}" data-fc-rate="1"><span class="mono">1</span> Chưa nhớ</button>
            <button type="button" class="fc-rate-btn lv2 ${cardLv === 2 ? "active" : ""}" data-fc-rate="2"><span class="mono">2</span> Hơi nhớ</button>
            <button type="button" class="fc-rate-btn lv3 ${cardLv === 3 ? "active" : ""}" data-fc-rate="3"><span class="mono">3</span> Nhớ kỹ (+8 XP)</button>
            <button type="button" class="btn btn-outline btn-sm" id="fc-next">Tiếp ${ico("chevronRight", 15)}</button>
          </div>
          <div class="muted-sm hide-md" style="text-align:center;margin-top:10px;font-size:0.78rem;">Phím tắt: <kbd class="kbd-hint">Space</kbd> lật • <kbd class="kbd-hint">1</kbd> Chưa nhớ • <kbd class="kbd-hint">2</kbd> Hơi nhớ • <kbd class="kbd-hint">3</kbd> Nhớ kỹ • <kbd class="kbd-hint">←</kbd>/<kbd class="kbd-hint">→</kbd> chuyển</div>
        </div>
      `}
    `;

    container.querySelector("#fc-ch").addEventListener("change", (e) => { appState.fcChapterFilter = e.target.value; appState.fcIndex = 0; appState.fcFlipped = false; renderCurrentView(); });
    container.querySelector("#fc-cat").addEventListener("change", (e) => { appState.fcCategoryFilter = e.target.value; appState.fcIndex = 0; appState.fcFlipped = false; renderCurrentView(); });
    container.querySelector("#fc-rating").addEventListener("change", (e) => { appState.fcRatingFilter = e.target.value; appState.fcIndex = 0; appState.fcFlipped = false; renderCurrentView(); });
    container.querySelector("#fc-shuffle").addEventListener("click", () => {
      const ids = allRaw.map((f) => f.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      appState.fcShuffledIds = ids;
      appState.fcIndex = 0;
      appState.fcFlipped = false;
      gamify().playTone("click");
      renderCurrentView();
    });
    const clr = container.querySelector("#fc-clear");
    if (clr) clr.addEventListener("click", () => { appState.fcChapterFilter = "all"; appState.fcCategoryFilter = "all"; appState.fcRatingFilter = "all"; renderCurrentView(); });

    if (card) {
      const flip = () => { appState.fcFlipped = !appState.fcFlipped; document.getElementById("fc-3d")?.classList.toggle("flipped", appState.fcFlipped); gamify().playTone("click"); };
      container.querySelector("#fc-3d").addEventListener("click", flip);
      container.querySelector("#fc-flip").addEventListener("click", flip);
      container.querySelector("#fc-prev").addEventListener("click", () => { appState.fcIndex = (appState.fcIndex - 1 + filtered.length) % filtered.length; appState.fcFlipped = false; renderCurrentView(); });
      container.querySelector("#fc-next").addEventListener("click", () => { appState.fcIndex = (appState.fcIndex + 1) % filtered.length; appState.fcFlipped = false; renderCurrentView(); });
      container.querySelectorAll("[data-fc-rate]").forEach((b) => b.addEventListener("click", () => {
        const lv = Number(b.dataset.fcRate);
        if (gamify().rateFlashcard) gamify().rateFlashcard(card.id, lv);
        else if (lv === 3) gamify().toggleFlashcardMastered(card.id);
        appState.fcFlipped = false;
        if (filtered.length > 1) appState.fcIndex = (appState.fcIndex + 1) % filtered.length;
        renderCurrentView();
      }));
    }
  }

  function renderBadgesShowcase(container) {
    const st = gamify().getState();
    const cfg = gamify().getConfig();
    const rank = gamify().getRankInfo();
    container.innerHTML = `
      <div class="bento-5-7" style="margin:0 0 18px;align-items:start;">
        <div id="radar-slot"></div>
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div id="exam-history-slot"></div>
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
              <div>
                <h3 style="margin:0;">Lv.${rank.current.level} — ${rank.current.name}</h3>
                <p class="muted-sm" style="margin:3px 0 0;">Tổng XP: <strong class="mono">${st.xp}</strong> • Chuỗi: <strong class="mono">${st.streak} ngày</strong> • Huy hiệu: <strong class="mono">${st.unlockedBadges.length}/${cfg.badges.length}</strong></p>
              </div>
              <button class="btn btn-outline btn-sm" id="reset-progress-btn">${ico("rotate", 14)} Đặt lại</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;">
              ${cfg.ranks.map((r) => {
                const ok = st.xp >= r.minXp;
                return `<div class="card-subtle" style="padding:11px;border-color:${ok ? "var(--accent)" : "var(--border-color)"};opacity:${ok ? 1 : 0.5};"><div class="mono" style="font-size:0.72rem;font-weight:700;color:${ok ? "var(--accent)" : "var(--text-muted)"};">LV.${r.level}</div><div style="font-weight:700;font-size:0.84rem;">${r.name}</div><div class="mono muted-sm" style="font-size:0.72rem;">${r.minXp} XP</div></div>`;
              }).join("")}
            </div>
          </div>
        </div>
      </div>
      <h3 style="margin-bottom:12px;">Bộ sưu tập ${cfg.badges.length} Huy hiệu</h3>
      <div class="grid-4">
        ${cfg.badges.map((b) => {
          const u = st.unlockedBadges.includes(b.id);
          return `<div class="badge-card ${u ? "unlocked" : "locked"}"><div style="width:44px;height:44px;border-radius:12px;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;background:${u ? "var(--warning-soft)" : "var(--bg-subtle)"};color:${u ? "var(--warning)" : "var(--text-muted)"};">${u ? ico("award", 22) : ico("lock", 20)}</div><h4 style="font-size:0.9rem;margin-bottom:4px;">${b.name}</h4><p class="muted-sm" style="font-size:0.79rem;margin-bottom:8px;">${b.desc}</p><span class="tag ${u ? "success" : ""}">${u ? "Đã mở" : "Chưa mở"}</span></div>`;
        }).join("")}
      </div>
    `;
    if (window.GDH_MASTERY) {
      window.GDH_MASTERY.renderRadarCard(container.querySelector("#radar-slot"));
      if (window.GDH_MASTERY.renderExamHistoryCard) {
        window.GDH_MASTERY.renderExamHistoryCard(container.querySelector("#exam-history-slot"));
      }
    }
    container.querySelector("#reset-progress-btn").addEventListener("click", () => {
      if (confirm("Đặt lại toàn bộ điểm XP, huy hiệu và tiến độ học tập? (Câu hỏi/ghi chú tự tạo vẫn được giữ!)")) {
        gamify().resetProgress();
        appState.chapterQuizState = {};
        saveChapterQuizState();
        if (window.GDH_EXAM_ROOM && window.GDH_EXAM_ROOM.clearAllDrafts) window.GDH_EXAM_ROOM.clearAllDrafts();
        if (window.GDH_SELF_STUDY && window.GDH_SELF_STUDY.clearStudyProgress) window.GDH_SELF_STUDY.clearStudyProgress();
        renderCurrentView();
      }
    });
  }

  // =========================================================================
  // 6. DIAGRAMS & 10-SECOND CLASSIFIER
  // =========================================================================
  function renderDiagramsView(main) {
    main.innerHTML = `${renderDiagHubBar("diagrams")}<div id="gdh-diagrams-root"></div>`;
    bindHubBar(main);
    if (window.GDH_DIAGRAMS) window.GDH_DIAGRAMS.mount(main.querySelector("#gdh-diagrams-root"), appState.diagramTab);
  }

  function renderDecisionTreeView(main) {
    const dt = data().decisionTree;
    if (!dt) return;
    const curId = appState.dtPath[appState.dtPath.length - 1] || dt.startNodeId;
    const node = dt.nodes[curId];
    const res = dt.results[curId];

    main.innerHTML = `
      ${renderDiagHubBar("decision-tree")}
      <div class="page-head" style="margin-bottom:14px;">
        <div>
          <h1 class="page-title">Nhận Diện Nhanh 10 Giây</h1>
          <p class="page-subtitle">Trả lời 1–2 câu hỏi để phân biệt ngay các cặp khái niệm, tính chất, chức năng hay bị gài nhất.</p>
        </div>
        <div style="display:flex;gap:8px;">
          ${appState.dtPath.length > 1 ? `<button class="btn btn-outline btn-sm" id="dt-back">${ico("arrowLeft", 14)} Quay lại</button>` : ""}
          <button class="btn btn-soft btn-sm" id="dt-reset">${ico("rotate", 14)} Bắt đầu lại</button>
        </div>
      </div>

      ${node ? `
        <div class="card" style="max-width:1060px;">
          <h2 style="font-size:1.35rem;margin:0 0 6px;">${node.question}</h2>
          ${node.subtitle ? `<p class="muted" style="margin:0 0 16px;">${node.subtitle}</p>` : ""}
          ${node.options.map((opt) => `
            <button class="dt-option-btn" data-next="${opt.nextId}">
              <div><div style="font-weight:700;font-size:0.95rem;">${opt.label}</div>${opt.desc ? `<div class="muted-sm">${opt.desc}</div>` : ""}</div>
              <span style="color:var(--accent);">${ico("arrowRight", 18)}</span>
            </button>
          `).join("")}
        </div>
      ` : res ? `
        <div class="card" style="max-width:1060px;border-top:3px solid var(--success);">
          <span class="tag success" style="margin-bottom:8px;">${escHtml(res.badge)}</span>
          <h2 style="margin:0 0 10px;">${res.title}</h2>
          <p style="margin:6px 0;"><strong>Khi nào chọn:</strong> ${res.whenToUse}</p>
          <p style="margin:6px 0;"><strong>Quy tắc vàng:</strong> ${res.keyRule}</p>
          <div class="callout callout-warn" style="margin:12px 0;"><strong>Bẫy hay gặp:</strong> ${res.trap}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="dt-go-ch">${ico("book", 14)} Ôn lại Chương ${res.relatedChapter}</button>
            <button class="btn btn-outline btn-sm" id="dt-again">${ico("compass", 14)} Phân loại dạng khác</button>
          </div>
        </div>
      ` : ""}
    `;
    bindHubBar(main);
    main.querySelectorAll("[data-next]").forEach((b) => b.addEventListener("click", () => { appState.dtPath.push(b.dataset.next); gamify().playTone("click"); renderCurrentView(); }));
    const bk = main.querySelector("#dt-back");
    if (bk) bk.addEventListener("click", () => { if (appState.dtPath.length > 1) appState.dtPath.pop(); renderCurrentView(); });
    [main.querySelector("#dt-reset"), main.querySelector("#dt-again")].forEach((b) => { if (b) b.addEventListener("click", () => { appState.dtPath = [dt.startNodeId]; renderCurrentView(); }); });
    const go = main.querySelector("#dt-go-ch");
    if (go && res) go.addEventListener("click", () => navigate("theory", { chapterId: res.relatedChapter, selfStudyScreen: "chapter" }));
  }

  // =========================================================================
  // 7. TOOLS HUB (Customizer, 5-Step Workbench, Reference Tables, PDF Cheat Sheet)
  // =========================================================================
  function renderToolsView(main) {
    main.innerHTML = `
      <div class="hub-subbar">
        <div class="seg-tabs">
          <button class="seg-tab ${appState.toolsSubTab === "customizer" ? "active" : ""}" data-ttab="customizer">${ico("settings", 14)} Tùy chỉnh &amp; Tự tạo đề</button>
          <button class="seg-tab ${appState.toolsSubTab === "workbench" ? "active" : ""}" data-ttab="workbench">${ico("clipboard", 14)} Thực hành 5 bước</button>
          <button class="seg-tab ${appState.toolsSubTab === "reference" ? "active" : ""}" data-ttab="reference">${ico("table", 14)} Pháp lý &amp; So sánh</button>
          <button class="seg-tab ${appState.toolsSubTab === "cheatsheet" ? "active" : ""}" data-ttab="cheatsheet">${ico("printer", 14)} Tờ ôn nhanh A4/PDF</button>
        </div>
      </div>
      <div id="tools-body"></div>
    `;
    main.querySelectorAll("[data-ttab]").forEach((b) => b.addEventListener("click", () => { appState.toolsSubTab = b.dataset.ttab; renderCurrentView(); }));
    const body = main.querySelector("#tools-body");

    if (appState.toolsSubTab === "customizer" && window.GDH_PLANNER) {
      window.GDH_PLANNER.renderCustomizerStudio(body, () => {});
    } else if (appState.toolsSubTab === "workbench" && window.GDH_PLANNER) {
      window.GDH_PLANNER.renderCaseWorkbench(body);
    } else if (appState.toolsSubTab === "cheatsheet" && window.GDH_MASTERY) {
      window.GDH_MASTERY.renderCheatSheetView(body);
    } else {
      body.innerHTML = `
        <div class="seg-tabs" style="margin-bottom:16px;">
          <button class="seg-tab ${appState.refSubTab === "ratio" ? "active" : ""}" data-rtab="ratio">Tỷ trọng HĐTN</button>
          <button class="seg-tab ${appState.refSubTab === "laws" ? "active" : ""}" data-rtab="laws">Pháp lý (2019–2025)</button>
          <button class="seg-tab ${appState.refSubTab === "compare" ? "active" : ""}" data-rtab="compare">7 Bảng So sánh</button>
          <button class="seg-tab ${appState.refSubTab === "bloom" ? "active" : ""}" data-rtab="bloom">Động từ mục tiêu</button>
          <button class="seg-tab ${appState.refSubTab === "quotes" ? "active" : ""}" data-rtab="quotes">Danh ngôn</button>
        </div>
        <div id="ref-content-slot"></div>
      `;
      body.querySelectorAll("[data-rtab]").forEach((b) => b.addEventListener("click", () => { appState.refSubTab = b.dataset.rtab; renderCurrentView(); }));
      renderReferenceHtml(body.querySelector("#ref-content-slot"), appState.refSubTab);
    }
  }

  function renderReferenceHtml(container, tab) {
    const ref = data().reference || {};
    if (tab === "ratio" && ref.hdtnRatios) {
      const r = ref.hdtnRatios;
      container.innerHTML = `
        <div class="card">
          <h3 style="margin:0 0 6px;">${r.title}</h3>
          <p class="muted-sm" style="margin:0 0 12px;">${r.note}</p>
          <div class="gdh-table-wrap">
            <table class="gdh-table">
              <thead><tr><th>Mạch nội dung</th><th>Tiểu học</th><th>THCS</th><th>THPT</th></tr></thead>
              <tbody>${r.strands.map((s) => `<tr><td><span class="gdh-dot" style="background:${s.color};display:inline-block;margin-right:6px;"></span><strong>${s.label}</strong></td><td class="mono">${r.levels[0].values[s.key]}%</td><td class="mono">${r.levels[1].values[s.key]}%</td><td class="mono"><strong>${r.levels[2].values[s.key]}%</strong></td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
      `;
    } else if (tab === "laws" && ref.laws) {
      container.innerHTML = ref.laws.map((l) => `
        <div class="card" style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong>${l.code}</strong>
            <div style="display:flex;gap:6px;"><span class="gdh-law-chip">${l.badge}</span><span class="tag mono">${l.year}</span></div>
          </div>
          <p style="margin:0;font-size:0.9rem;line-height:1.58;">${l.summary}</p>
        </div>
      `).join("");
    } else if (tab === "compare" && ref.comparisons) {
      container.innerHTML = ref.comparisons.map((cp) => `
        <div class="card" style="margin-bottom:14px;">
          <h4 style="margin:0 0 10px;color:var(--accent);">${cp.title}</h4>
          <div class="gdh-table-wrap">
            <table class="gdh-table">
              <thead><tr>${cp.cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
              <tbody>${cp.rows.map((row) => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
      `).join("");
    } else if (tab === "bloom" && ref.bloomVerbs) {
      container.innerHTML = ref.bloomVerbs.map((b) => `
        <div class="card" style="margin-bottom:12px;border-left:4px solid ${b.color};">
          <strong style="color:${b.color};">${b.level}</strong>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;">${b.verbs.map((v) => `<span class="tag">${v}</span>`).join("")}</div>
          <div class="muted-sm" style="font-size:0.83rem;">${b.note}</div>
        </div>
      `).join("");
    } else if (tab === "quotes" && ref.quotes) {
      container.innerHTML = ref.quotes.map((q) => `
        <div class="gdh-quote-card">
          <div class="gdh-quote-text">“${q.text}”</div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="gdh-quote-author">— ${q.author}</span>
            <span class="tag">${q.tag}</span>
          </div>
        </div>
      `).join("");
    }
  }

  // =========================================================================
  // COMMAND PALETTE (Ctrl+K), QUICK DRAWER, THEMES, POMODORO & SHORTCUTS
  // =========================================================================
  function openCmdPalette() {
    document.getElementById("cmd-modal-backdrop").classList.remove("hidden");
    document.getElementById("cmd-modal").classList.remove("hidden");
    const inp = document.getElementById("cmd-search-input");
    inp.value = "";
    renderCmdResults("");
    setTimeout(() => inp.focus(), 40);
  }
  function closeCmdPalette() {
    document.getElementById("cmd-modal-backdrop").classList.add("hidden");
    document.getElementById("cmd-modal").classList.add("hidden");
  }

  function renderCmdResults(query) {
    const box = document.getElementById("cmd-results");
    const q = query.trim().toLowerCase();
    const items = [];

    if (!q) {
      const petOn = window.GDH_PET && window.GDH_PET.isEnabled ? window.GDH_PET.isEnabled() : true;
      items.push(
        { group: "★ Trọng tâm Cô Dặn", tag: "50 câu C1–C5", title: "Phòng Thi Thử Trọng Tâm Cô Dặn — Đề Số 1 (Chuẩn quy chế bút chì 50 câu)", action: () => navigate("exams", { examId: "exam-cokieu-1" }) },
        { group: "★ Trọng tâm Cô Dặn", tag: "50 câu C1–C5", title: "Phòng Thi Thử Trọng Tâm Cô Dặn — Đề Số 2 (Chuẩn quy chế bút chì 50 câu)", action: () => navigate("exams", { examId: "exam-cokieu-2" }) },
        { group: "★ Trọng tâm Cô Dặn", tag: "Ngẫu nhiên", title: "Sinh Đề Thi Thử Ngẫu Nhiên 50 Câu Theo Đúng Ma Trận Cô Dặn (C1–C5)", action: () => launchRandomTeacherMock() },
        { group: "★ Trọng tâm Cô Dặn", tag: "Cẩm nang", title: "Xem Cẩm Nang Nội Dung Ôn, 5 Bẫy Đề Thi & Bộ Đáp Án Cứng Buổi Tổng Kết", action: () => openTeacherReviewGuideModal("rules") },
        { group: "Lối tắt", tag: "Khóa tập trung", title: "Khóa Màn Hình Học Tập chống thoát web & Xem nhật ký ra/vào (Phím L)", action: () => { if (window.GDH_FOCUS_LOCK) window.GDH_FOCUS_LOCK.openModal(); } },
        { group: "Lối tắt", tag: petOn ? "Đang BẬT" : "Đang TẮT", title: `${petOn ? "Tắt" : "Bật"} Thú Cưng Giám Thị ở góc trái màn hình`, action: () => { if (window.GDH_PET && window.GDH_PET.toggleEnabled) window.GDH_PET.toggleEnabled(); } },
        { group: "Lối tắt", tag: "Thú cưng", title: "Mở bảng Thú Cưng Giám Thị (Mèo, Cú, Shiba, Rồng • Thanh nộ khí 1–10)", action: () => { if (window.GDH_PET) window.GDH_PET.openPanel(); } },
        { group: "Lối tắt", tag: "Điền khuyết", title: "Điền Từ Khuyết Nhớ Sâu: 40 mốc Pháp lý, Số liệu HĐTN & Tác giả", action: () => navigate("arena", { arenaSubTab: "cloze" }) },
        { group: "Lối tắt", tag: "Tạo đề", title: "Tạo Đề Thi Thử Tùy Chỉnh (chọn chương, câu từng sai, câu lưu Sao)", action: () => navigate("exams") },
        { group: "Lối tắt", tag: "Gỡ lỗi", title: "Tổng hợp Câu Từng Làm Sai & Câu Đã Lưu Sao", action: () => navigate("arena", { arenaSubTab: "mistakes" }) },
        { group: "Lối tắt", tag: "Nhạc nền", title: "Bật / Đổi Nhạc nền Tập trung (Piano & Mưa, Ambient, Mộc cầm, Alpha 10Hz)", action: () => { if (window.GDH_MUSIC) { if (!window.GDH_MUSIC.isPlaying()) window.GDH_MUSIC.play(); window.GDH_MUSIC.openPopover(); } } },
        { group: "Lối tắt", tag: "Sơ đồ", title: "Biểu đồ Tỷ trọng HĐTN-HN (TH 60/20/10/10 • THCS 40/25/15/20 • THPT 30/25/15/30)", action: () => navigate("diagrams", { diagramTab: "hdtn" }) },
        { group: "Lối tắt", tag: "In PDF", title: "Tờ Ôn Tập Nhanh A4 chuẩn in PDF", action: () => navigate("tools", { toolsSubTab: "cheatsheet" }) },
        { group: "Lối tắt", tag: "Phím tắt", title: "Xem Bảng Phím Tắt Nhanh toàn hệ thống (Phím ?)", action: () => openShortcutsModal() },
        { group: "Chủ đề", tag: "Voxel", title: "Chuyển sang chủ đề Minecraft Voxel", action: () => applyThemeChoice("minecraft") }
      );
    } else {
      allChapters().forEach((ch) => {
        if ((ch.code + " " + ch.title + " " + ch.subtitle + " " + ch.overview).toLowerCase().includes(q)) {
          items.push({ group: ch.isBonus ? "Phụ lục tham khảo (Đề cũ)" : "Tự học 5 Chương Giáo trình", tag: ch.code, title: ch.title, action: () => navigate("theory", { chapterId: ch.id, selfStudyScreen: "chapter" }) });
        }
        (ch.sections || []).forEach((sec, sIdx) => {
          const plain = (sec.id + " " + sec.title + " " + (sec.contentHtml || "").replace(/<[^>]+>/g, " ")).toLowerCase();
          if (plain.includes(q)) {
            items.push({
              group: "Bài học chi tiết (Mục X.Y)",
              tag: `Mục ${sec.id}`,
              title: `${ch.code} → ${sec.title}`,
              action: () => navigate("theory", { chapterId: ch.id, theorySubTab: "lessons", selfStudyScreen: "lesson", sectionIdx: sIdx })
            });
          }
        });
      });
      (data().exams || []).forEach((ex) => {
        if ((ex.code + " " + ex.title + " " + ex.subtitle).toLowerCase().includes(q)) {
          items.push({ group: "Bộ đề tổng ôn", tag: ex.code, title: ex.title, action: () => navigate("exams", { examId: ex.id }) });
        }
      });
      (data().situations || []).forEach((s) => {
        if ((s.code + " " + s.problem + " " + s.tags.join(" ")).toLowerCase().includes(q)) {
          items.push({ group: "Tình huống sư phạm", tag: s.code, title: s.problem.slice(0, 72) + "…", action: () => navigate("situations", { sitId: s.id }) });
        }
      });
      getAllQuizzes().forEach((item) => {
        if ((item.questionHtml + " " + item.explanationHtml + " " + (item.source || "")).toLowerCase().includes(q)) {
          const loc = window.GDH_KNOWLEDGE ? window.GDH_KNOWLEDGE.resolveSection(item) : null;
          items.push({
            group: "Câu hỏi trắc nghiệm (nhảy tới đúng câu)",
            tag: loc ? `Mục ${loc.sec.id}` : `Ch.${item.chapterId}`,
            title: item.questionHtml.replace(/<[^>]+>/g, "").slice(0, 78) + "…",
            action: () => navigate("theory", { chapterId: item.chapterId, theorySubTab: "quiz", quizId: item.id })
          });
        }
      });
      ((data().reference && data().reference.laws) || []).forEach((l) => {
        if ((l.code + " " + l.summary).toLowerCase().includes(q)) {
          items.push({ group: "Văn bản pháp lý", tag: l.year, title: l.code, action: () => navigate("tools", { toolsSubTab: "reference", refSubTab: "laws" }) });
        }
      });
    }

    const top = items.slice(0, 14);
    if (!top.length) {
      box.innerHTML = `<div style="padding:26px;text-align:center;" class="muted-sm">Không tìm thấy kết quả cho "${escHtml(query)}".</div>`;
      return;
    }
    let last = "";
    box.innerHTML = top.map((it, i) => {
      const hdr = it.group !== last ? `<div class="cmd-group-lbl">${it.group}</div>` : "";
      last = it.group;
      return `${hdr}<button class="cmd-item" data-cmd-i="${i}"><span style="font-weight:600;font-size:0.88rem;text-align:left;">${escHtml(it.title)}</span><span class="tag">${escHtml(it.tag)}</span></button>`;
    }).join("");
    box.querySelectorAll("[data-cmd-i]").forEach((b) => b.addEventListener("click", () => {
      closeCmdPalette();
      top[Number(b.dataset.cmdI)].action();
    }));
  }

  function launchRandomTeacherMock() {
    closeTeacherReviewGuideModal();
    const ids = data().generateTeacherMockIds
      ? data().generateTeacherMockIds()
      : ((data().rawSets && data().rawSets.teacherFocusAll) || []).slice().sort(() => Math.random() - 0.5).slice(0, 50);
    if (!ids.length) return;
    navigate("exams", {
      examId: {
        id: "teacher-rand-" + Date.now(),
        code: "Cô Dặn • Ngẫu nhiên",
        year: "Chuẩn Thi Thật 50 Câu",
        title: "Phòng Thi Thử Ngẫu Nhiên 50 Câu — Ma Trận Trọng Tâm Cô Dặn (C1–C5)",
        subtitle: "50 câu phân tầng chuẩn 5 chương (10 C1 • 11 C2 • 10 C3 • 9 C4 • 10 C5) từ ngân hàng trọng tâm buổi tổng kết • Áp dụng quy chế thi thật 50 câu bằng bút chì.",
        durationMin: 50,
        isCustomMock: true,
        isTeacherExam: true,
        strictPencilRule: true,
        questionIds: ids
      }
    });
  }

  function closeTeacherReviewGuideModal() {
    const el = document.getElementById("gdh-tguide-backdrop");
    if (el) el.remove();
  }

  function openTeacherReviewGuideModal(initialTab) {
    closeTeacherReviewGuideModal();
    const guide = data().teacherReviewGuide;
    if (!guide) return;
    let activeTab = initialTab || "rules";

    const backdrop = document.createElement("div");
    backdrop.id = "gdh-tguide-backdrop";
    backdrop.className = "kpeek-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", guide.title);

    function renderModalContent() {
      let bodyHtml = "";
      if (activeTab === "rules") {
        bodyHtml = `
          <div class="callout callout-tip" style="margin:0 0 14px;padding:12px 15px;font-size:0.88rem;">
            <strong>Tinh thần buổi tổng kết:</strong> ${escHtml(guide.spiritNote)}
          </div>
          <h4 style="margin:0 0 10px;font-size:0.98rem;color:var(--danger);">${ico("alert", 15)} Quy chế phòng thi &amp; Lưu ý sống còn</h4>
          <div class="pencil-rule-strip" style="margin-bottom:18px;">
            ${(guide.examRules || []).map((r) => `
              <div class="pencil-rule-pill">
                <strong>${escHtml(r.label)}</strong>
                ${escHtml(r.detail)}
              </div>
            `).join("")}
          </div>
          <h4 style="margin:0 0 10px;font-size:0.98rem;color:var(--accent);">${ico("target", 15)} 5 Dạng câu hỏi &amp; Bẫy ra đề thường gặp</h4>
          <div class="gdh-table-wrap">
            <table class="gdh-table">
              <thead>
                <tr>
                  <th style="min-width:165px;">Dạng câu hỏi</th>
                  <th style="min-width:185px;">Xuất hiện ở phần nào</th>
                  <th>Bẫy ra đề &amp; Mẹo xử lí nhanh của Cô</th>
                </tr>
              </thead>
              <tbody>
                ${(guide.questionFormats || []).map((f) => `
                  <tr>
                    <td><strong>${escHtml(f.format)}</strong></td>
                    <td>${escHtml(f.where)}</td>
                    <td>${escHtml(f.trapAndTip)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      } else if (activeTab === "priorities") {
        bodyHtml = `
          <h4 style="margin:0 0 10px;font-size:0.98rem;color:var(--danger);">★ 10 Chi tiết “Đáp Án Cứng” bắt buộc thuộc trước khi vào phòng thi</h4>
          <div class="tguide-hard-grid">
            ${(guide.hardAnswers || []).map((item) => `
              <div class="tguide-hard-item">${escHtml(item)}</div>
            `).join("")}
          </div>
          <h4 style="margin:6px 0 10px;font-size:0.98rem;color:var(--accent);">Checklist ôn thi theo 3 mức độ ưu tiên</h4>
          ${(guide.priorities || []).map((p) => `
            <div class="tguide-priority-card">
              <div style="margin-bottom:8px;"><span class="tag ${escHtml(p.badgeClass)}">${escHtml(p.tier)}</span></div>
              <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.65;">
                ${(p.items || []).map((it) => `<li style="margin-bottom:4px;">${escHtml(it)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        `;
      } else {
        bodyHtml = (guide.chapters || []).map((c) => {
          const chQs = ((data().quizzes && data().quizzes[c.chapterId]) || []).filter((q) => !!q.isTeacherFocus);
          return `
            <div class="tguide-priority-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <strong style="font-size:0.98rem;color:var(--accent);">${escHtml(c.title)}</strong>
                <button type="button" class="btn btn-soft btn-sm" data-tg-quiz-ch="${c.chapterId}" style="padding:4px 10px;font-size:0.77rem;">
                  ${ico("target", 13)} Luyện ${chQs.length} câu Cô Dặn Ch.${c.chapterId}
                </button>
              </div>
              <ul style="margin:0;padding-left:18px;font-size:0.87rem;line-height:1.64;">
                ${(c.highlights || []).map((h) => `<li style="margin-bottom:5px;">${escHtml(h)}</li>`).join("")}
              </ul>
            </div>
          `;
        }).join("");
      }

      backdrop.innerHTML = `
        <div class="kpeek-modal" style="max-width:980px;">
          <div class="kpeek-head">
            <div>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
                <span class="tag danger">★ Đề cương Buổi Tổng Kết</span>
                <span class="muted-sm" style="font-size:0.8rem;">${escHtml(guide.lecturer)}</span>
              </div>
              <h3 style="margin:0;font-size:1.22rem;">${escHtml(guide.title)}</h3>
            </div>
            <button type="button" class="icon-btn" id="tg-modal-close" aria-label="Đóng">${ico("x", 18)}</button>
          </div>
          <div style="padding:10px 22px 0;border-bottom:1px solid var(--border-color);background:var(--bg-subtle);">
            <div class="seg-tabs" style="margin-bottom:10px;flex-wrap:wrap;">
              <button type="button" class="seg-tab ${activeTab === "rules" ? "active" : ""}" data-tg-tab="rules">Quy chế &amp; 5 Dạng Bẫy</button>
              <button type="button" class="seg-tab ${activeTab === "priorities" ? "active" : ""}" data-tg-tab="priorities">10 Đáp Án Cứng &amp; Ưu Tiên 1–2–3</button>
              <button type="button" class="seg-tab ${activeTab === "chapters" ? "active" : ""}" data-tg-tab="chapters">Trọng Tâm Từng Chương (C1–C5)</button>
            </div>
          </div>
          <div class="kpeek-body">
            ${bodyHtml}
          </div>
          <div class="kpeek-foot" style="flex-wrap:wrap;gap:8px;">
            <div style="display:flex;gap:7px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="tg-go-de1">${ico("play", 13)} Vào thi Đề Cô Dặn 01 (50 câu)</button>
              <button type="button" class="btn btn-primary btn-sm" id="tg-go-de2">${ico("play", 13)} Vào thi Đề Cô Dặn 02 (50 câu)</button>
              <button type="button" class="btn btn-outline btn-sm" id="tg-go-rand">${ico("shuffle", 13)} Sinh Đề Ngẫu Nhiên 50 Câu</button>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="tg-modal-ok">Đóng</button>
          </div>
        </div>
      `;

      backdrop.querySelector("#tg-modal-close").addEventListener("click", closeTeacherReviewGuideModal);
      backdrop.querySelector("#tg-modal-ok").addEventListener("click", closeTeacherReviewGuideModal);
      backdrop.querySelectorAll("[data-tg-tab]").forEach((b) => b.addEventListener("click", () => {
        activeTab = b.dataset.tgTab;
        renderModalContent();
      }));
      backdrop.querySelectorAll("[data-tg-quiz-ch]").forEach((b) => b.addEventListener("click", () => {
        const cid = Number(b.dataset.tgQuizCh);
        closeTeacherReviewGuideModal();
        navigate("theory", { chapterId: cid, theorySubTab: "quiz", quizFilter: "teacher" });
      }));
      backdrop.querySelector("#tg-go-de1").addEventListener("click", () => {
        closeTeacherReviewGuideModal();
        navigate("exams", { examId: "exam-cokieu-1" });
      });
      backdrop.querySelector("#tg-go-de2").addEventListener("click", () => {
        closeTeacherReviewGuideModal();
        navigate("exams", { examId: "exam-cokieu-2" });
      });
      backdrop.querySelector("#tg-go-rand").addEventListener("click", () => launchRandomTeacherMock());
    }

    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeTeacherReviewGuideModal(); });
    renderModalContent();
    document.body.appendChild(backdrop);
  }

  function closeShortcutsModal() {
    const el = document.getElementById("gdh-shortcuts-backdrop");
    if (el) el.remove();
  }

  function openShortcutsModal() {
    closeShortcutsModal();
    const backdrop = document.createElement("div");
    backdrop.id = "gdh-shortcuts-backdrop";
    backdrop.className = "kpeek-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Bảng phím tắt nhanh");
    const groups = [
      {
        title: "Điều hướng Toàn cục",
        rows: [
          ["Ctrl + K", "Mở Tìm kiếm nhanh bài học, câu hỏi, điều luật"],
          ["L", "Mở Khóa màn hình học tập & Nhật ký ra/vào"],
          ["?", "Mở / Đóng Bảng phím tắt này"],
          ["ESC", "Đóng hộp thoại, sổ tay tra cứu hoặc slide"]
        ]
      },
      {
        title: "Trắc nghiệm Chương & Phòng Thi (Chế độ 1 câu)",
        rows: [
          ["1 – 4 / A – D", "Chọn nhanh phương án A, B, C, D"],
          ["← / → / Enter", "Chuyển câu trước / câu tiếp theo"],
          ["S", "Đánh dấu Sao (Lưu sao) câu hỏi đang xem"],
          ["F", "Gắn cờ xem lại câu hỏi (trong Phòng thi)"]
        ]
      },
      {
        title: "Flashcards 3 mức & Điền từ khuyết",
        rows: [
          ["Space", "Lật thẻ Flashcard 3D"],
          ["1 / 2 / 3", "Đánh giá thẻ: 1 Chưa nhớ • 2 Hơi nhớ • 3 Nhớ kỹ"],
          ["1 – 4", "Chọn mảnh ghép trong Điền từ khuyết"],
          ["← / →", "Chuyển thẻ hoặc câu trước / sau"]
        ]
      }
    ];
    backdrop.innerHTML = `
      <div class="kpeek-modal" style="max-width:680px;">
        <div class="kpeek-head">
          <div>
            <span class="tag accent mono" style="margin-bottom:4px;">Tăng tốc ôn tập</span>
            <h3 style="margin:0;font-size:1.18rem;">${ico("keyboard", 18)} Bảng Phím Tắt Nhanh GDH Studio</h3>
          </div>
          <button type="button" class="icon-btn" id="sc-modal-close" aria-label="Đóng">${ico("x", 18)}</button>
        </div>
        <div class="kpeek-body">
          ${groups.map((g) => `
            <div style="margin-bottom:16px;">
              <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent);margin-bottom:8px;">${escHtml(g.title)}</div>
              <div class="gdh-shortcuts-grid">
                ${g.rows.map(([k, desc]) => `
                  <div class="gdh-shortcut-item">
                    <span>${escHtml(desc)}</span>
                    <kbd class="kbd-hint">${escHtml(k)}</kbd>
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
        <div class="kpeek-foot">
          <span class="muted-sm" style="font-size:0.8rem;">Mẹo: Trong Phòng thi, chuyển sang chế độ <strong>1 câu</strong> trên thanh đỉnh để làm bài hoàn toàn bằng bàn phím.</span>
          <button type="button" class="btn btn-primary btn-sm" id="sc-modal-ok">Đã hiểu</button>
        </div>
      </div>
    `;
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeShortcutsModal(); });
    backdrop.querySelector("#sc-modal-close").addEventListener("click", closeShortcutsModal);
    backdrop.querySelector("#sc-modal-ok").addEventListener("click", closeShortcutsModal);
    document.body.appendChild(backdrop);
  }

  function openQuickDrawer(tab) {
    if (tab) appState.drawerTab = tab;
    document.getElementById("quick-drawer-backdrop").classList.remove("hidden");
    document.getElementById("quick-drawer").classList.remove("hidden");
    renderDrawer();
  }
  function closeQuickDrawer() {
    document.getElementById("quick-drawer-backdrop").classList.add("hidden");
    document.getElementById("quick-drawer").classList.add("hidden");
  }
  function renderDrawer() {
    document.querySelectorAll("#drawer-tabs .seg-tab").forEach((b) => b.classList.toggle("active", b.dataset.dtab === appState.drawerTab));
    renderReferenceHtml(document.getElementById("drawer-body"), appState.drawerTab);
  }
  function openMobileNav() {
    document.getElementById("mobile-nav-backdrop").classList.remove("hidden");
    document.getElementById("mobile-nav-sheet").classList.remove("hidden");
  }
  function closeMobileNav() {
    document.getElementById("mobile-nav-backdrop").classList.add("hidden");
    document.getElementById("mobile-nav-sheet").classList.add("hidden");
  }

  function renderThemePopover() {
    const grid = document.getElementById("theme-popover-grid");
    if (!grid) return;
    const active = gamify().getThemeMeta().id;
    grid.innerHTML = gamify().getThemes().map((t) => `
      <button class="theme-option ${t.id === active ? "active" : ""} ${t.voxel ? "theme-featured" : ""}" data-pick-theme="${t.id}">
        <div class="theme-preview-bar" style="background:${t.voxel ? "linear-gradient(90deg,#141a13 0 65%,#22351f 100%)" : t.bg};">
          <div class="theme-preview-dots"><span style="background:${t.c1};"></span><span style="background:${t.c2};"></span></div>
          <span style="font-size:0.64rem;font-weight:700;color:${t.mode === "dark" ? "#e2e8f0" : "#334155"};">${t.voxel ? "Voxel" : (t.mode === "dark" ? "Tối" : "Sáng")}</span>
        </div>
        <div style="font-weight:700;font-size:0.79rem;">${t.name}</div>
        <div class="muted-sm" style="font-size:0.69rem;">${t.desc}</div>
      </button>
    `).join("");
    grid.querySelectorAll("[data-pick-theme]").forEach((b) => b.addEventListener("click", () => {
      applyThemeChoice(b.dataset.pickTheme);
      document.getElementById("theme-popover").classList.add("hidden");
    }));

    const soundSlot = document.getElementById("sound-style-slot");
    if (soundSlot && gamify().getSoundStyles) {
      const curSound = (gamify().getPrefs() && gamify().getPrefs().correctSound) || "marimba";
      const petOn = window.GDH_PET && window.GDH_PET.isEnabled ? window.GDH_PET.isEnabled() : true;
      soundSlot.innerHTML = `
        <div style="font-size:0.74rem;font-weight:700;color:var(--text-secondary);margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;">
          <span>Âm báo khi trả lời đúng</span>
          <span class="muted-sm" style="font-weight:500;">Bấm để nghe thử</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          ${gamify().getSoundStyles().map((s) => `
            <button type="button" class="btn ${s.id === curSound ? "btn-soft" : "btn-outline"} btn-sm" data-pick-sound="${s.id}" style="justify-content:center;padding:5px 8px;font-size:0.76rem;">
              ${ico("volume", 12)} ${escHtml(s.name)}
            </button>
          `).join("")}
        </div>
        <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span style="font-size:0.76rem;font-weight:700;color:var(--text-secondary);">🐱 Thú cưng giám thị</span>
          <button type="button" class="btn ${petOn ? "btn-soft" : "btn-outline"} btn-sm" id="toggle-pet-popover-btn" style="padding:4px 10px;font-size:0.74rem;">
            ${petOn ? "Đang BẬT • Tắt" : "Đang TẮT • Bật"}
          </button>
        </div>
      `;
      soundSlot.querySelectorAll("[data-pick-sound]").forEach((b) => b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const sid = b.dataset.pickSound;
        if (!gamify().getState().soundEnabled) {
          gamify().toggleSound();
          updateSoundIcon();
        }
        gamify().updatePrefs({ correctSound: sid });
        gamify().playTone("correct", sid);
        renderThemePopover();
      }));
      const petToggleBtn = soundSlot.querySelector("#toggle-pet-popover-btn");
      if (petToggleBtn && window.GDH_PET && window.GDH_PET.toggleEnabled) {
        petToggleBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          window.GDH_PET.toggleEnabled();
          renderThemePopover();
        });
      }
    }
  }

  function applyThemeChoice(themeId) {
    const meta = gamify().setTheme(themeId);
    renderThemePopover();
    gamify().playTone("click");
    gamify().showToast(`Đã chuyển chủ đề: ${meta.name}`, "", "palette");
  }

  function updateSoundIcon() {
    const sBtn = document.getElementById("sound-toggle-btn");
    if (sBtn) sBtn.innerHTML = ico(gamify().getState().soundEnabled ? "volume" : "volumeOff", 17);
  }

  function togglePomodoro() {
    const pill = document.getElementById("pomodoro-pill");
    const txt = document.getElementById("pomo-time-text");
    if (appState.pomoRunning) {
      clearInterval(appState.pomoInterval);
      appState.pomoInterval = null;
      appState.pomoRunning = false;
      pill.classList.remove("running");
      gamify().showToast("Đã tạm dừng Pomodoro.", "", "timer");
      return;
    }
    appState.pomoRunning = true;
    pill.classList.add("running");
    if (window.GDH_MUSIC) window.GDH_MUSIC.onPomodoroToggle(true);
    gamify().showToast("Bắt đầu phiên tập trung 25 phút (+30 XP)!", "success", "timer");
    appState.pomoInterval = setInterval(() => {
      appState.pomoSec--;
      txt.textContent = fmtTimer(appState.pomoSec);
      if (appState.pomoSec <= 0) {
        clearInterval(appState.pomoInterval);
        appState.pomoInterval = null;
        appState.pomoRunning = false;
        appState.pomoSec = 25 * 60;
        txt.textContent = "25:00";
        pill.classList.remove("running");
        gamify().recordPomodoroComplete();
      }
    }, 1000);
  }

  function init() {
    gamify().syncCustomItemsIntoData();
    gamify().setTheme(gamify().getState().theme || "ivory");
    gamify().applyPrefsToDom();
    gamify().updateProfileUI();
    updateSoundIcon();
    renderThemePopover();
    if (window.GDH_MUSIC) window.GDH_MUSIC.init();
    if (window.GDH_PET) window.GDH_PET.init();
    if (window.GDH_FOCUS_LOCK) window.GDH_FOCUS_LOCK.init();
    window.addEventListener("gdh:pet-toggled", () => renderThemePopover());

    document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.view === "theory" && window.GDH_SELF_STUDY) {
        appState.theorySubTab = "lessons";
        window.GDH_SELF_STUDY.setScreen("map");
      }
      if (b.dataset.view === "exams") appState.selectedExamId = null;
      navigate(b.dataset.view);
    }));
    document.getElementById("cmd-palette-trigger").addEventListener("click", openCmdPalette);
    document.getElementById("cmd-modal-backdrop").addEventListener("click", closeCmdPalette);
    document.getElementById("cmd-search-input").addEventListener("input", (e) => renderCmdResults(e.target.value));
    document.getElementById("quick-ref-btn").addEventListener("click", () => openQuickDrawer());
    const scHelpBtn = document.getElementById("shortcuts-help-btn");
    if (scHelpBtn) scHelpBtn.addEventListener("click", openShortcutsModal);
    document.getElementById("close-drawer-btn").addEventListener("click", closeQuickDrawer);
    document.getElementById("quick-drawer-backdrop").addEventListener("click", closeQuickDrawer);
    document.querySelectorAll("#drawer-tabs .seg-tab").forEach((b) => b.addEventListener("click", () => {
      appState.drawerTab = b.dataset.dtab;
      renderDrawer();
    }));
    document.getElementById("pomodoro-pill").addEventListener("click", () => {
      if (window.GDH_FOCUS_LOCK) window.GDH_FOCUS_LOCK.openModal();
      else togglePomodoro();
    });
    document.getElementById("header-profile-pill").addEventListener("click", () => navigate("arena", { arenaSubTab: "badges" }));
    document.getElementById("mobile-menu-btn").addEventListener("click", openMobileNav);
    document.getElementById("mobile-close-btn").addEventListener("click", closeMobileNav);
    document.getElementById("mobile-nav-backdrop").addEventListener("click", closeMobileNav);
    document.getElementById("theme-picker-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const mPop = document.getElementById("music-popover");
      if (mPop) mPop.classList.add("hidden");
      document.getElementById("theme-popover").classList.toggle("hidden");
    });
    document.addEventListener("click", (e) => {
      const pop = document.getElementById("theme-popover");
      const wrap = document.querySelector(".theme-picker-wrap");
      if (pop && wrap && !wrap.contains(e.target)) pop.classList.add("hidden");
    });
    document.getElementById("sound-toggle-btn").addEventListener("click", () => {
      gamify().toggleSound();
      updateSoundIcon();
      gamify().playTone("click");
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      const inInput = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
        return;
      }
      if (e.key === "Escape") {
        closeCmdPalette();
        closeQuickDrawer();
        closeMobileNav();
        closeShortcutsModal();
        closeTeacherReviewGuideModal();
        document.getElementById("theme-popover").classList.add("hidden");
        const mPop = document.getElementById("music-popover");
        if (mPop) mPop.classList.add("hidden");
        const fPop = document.getElementById("music-fab-popover");
        if (fPop) fPop.classList.add("hidden");
        return;
      }
      if (inInput) return;

      if (e.key === "?") {
        e.preventDefault();
        if (document.getElementById("gdh-shortcuts-backdrop")) closeShortcutsModal();
        else openShortcutsModal();
        return;
      }
      if (e.key.toLowerCase() === "l" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (!document.getElementById("gdh-focus-shield")) {
          e.preventDefault();
          if (window.GDH_FOCUS_LOCK) window.GDH_FOCUS_LOCK.openModal();
          return;
        }
      }

      // Quiz stepper keys 1-4 / A-D / Arrows / Enter / S (Star)
      if (appState.currentView === "theory" && appState.theorySubTab === "quiz" && appState.quizViewMode === "stepper") {
        if (document.getElementById("gdh-kpeek-backdrop") || document.getElementById("gdh-tguide-backdrop")) return;
        const k = e.key.toLowerCase();
        const optMap = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, "a": 0, "b": 1, "c": 2, "d": 3 };
        if (optMap[k] !== undefined) {
          const btn = document.querySelector(`.quiz-option[data-opt-idx="${optMap[k]}"]`);
          if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
        } else if (e.key === "Enter" || e.key === "ArrowRight") {
          const nxt = document.getElementById("q-next");
          if (nxt && !nxt.disabled) { e.preventDefault(); nxt.click(); }
        } else if (e.key === "ArrowLeft") {
          const prv = document.getElementById("q-prev");
          if (prv && !prv.disabled) { e.preventDefault(); prv.click(); }
        } else if (k === "s") {
          const star = document.querySelector(".quiz-main-card [data-bookmark-qid]");
          if (star) { e.preventDefault(); star.click(); }
        }
      }
      // Speed Arena keys 1-4
      if (appState.currentView === "arena" && appState.arenaSubTab === "speed" && appState.arenaRunning) {
        const idx = ["1", "2", "3", "4", "5"].indexOf(e.key);
        if (idx !== -1) {
          const btn = document.querySelector(`.arena-opt-btn[data-opt="${idx}"]`);
          if (btn) btn.click();
        }
      }
      // Flashcards keys Space / Arrows / 1-2-3 SRS Rating / M
      if (appState.currentView === "arena" && appState.arenaSubTab === "flashcards") {
        if (e.code === "Space") { e.preventDefault(); document.getElementById("fc-flip")?.click(); }
        else if (e.key === "ArrowRight") document.getElementById("fc-next")?.click();
        else if (e.key === "ArrowLeft") document.getElementById("fc-prev")?.click();
        else if (["1", "2", "3"].includes(e.key)) {
          const rBtn = document.querySelector(`[data-fc-rate="${e.key}"]`);
          if (rBtn) { e.preventDefault(); rBtn.click(); }
        } else if (e.key.toLowerCase() === "m") {
          document.querySelector(`[data-fc-rate="3"]`)?.click();
        }
      }
    });

    renderCurrentView();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
