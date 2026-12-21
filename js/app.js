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
    fcOnlyUnmastered: false,
    fcIndex: 0,
    fcFlipped: false,
    // Tools & Drawer
    toolsSubTab: "customizer",  // "customizer" | "workbench" | "reference" | "cheatsheet"
    refSubTab: "laws",          // "ratio" | "laws" | "compare" | "bloom" | "quotes"
    drawerTab: "ratio"
  };

  function data() { return window.GDH_DATA || {}; }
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
    const totalSecs = chapters.reduce((a, c) => a + (c.sections || []).length, 0);
    const doneSecs = st.sectionsMastered.length;
    const nextCh = chapters.find((c) => !st.chaptersRead.includes(c.id)) || chapters[0];
    const wrongCnt = gamify().getWrongCount();
    const everWrongCnt = gamify().getEverWrongCount ? gamify().getEverWrongCount() : wrongCnt;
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

      <section>
        <div class="home-section-head">
          <h2>Tự học 6 Chương</h2>
          <span class="muted-sm mono">${doneSecs}/${totalSecs} bài nhỏ • ${st.quizzesCorrectIds.length}/${totalQs} câu đúng</span>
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

      <section class="home-tools-row">
        <button class="home-tool-link" id="hub-mistakes">
          <span style="color:var(--danger);display:inline-flex;">${ico("alert", 18)}</span>
          <span style="flex:1;">Làm lại câu từng sai</span>
          <span class="mono muted-sm" style="font-size:0.78rem;">${wrongCnt ? `${wrongCnt}/${everWrongCnt}` : everWrongCnt}</span>
        </button>
        <button class="home-tool-link" id="hub-speed">
          <span style="color:var(--warning);display:inline-flex;">${ico("zap", 18)}</span>
          <span style="flex:1;">Đấu trường 60s</span>
          <span class="muted">${ico("chevronRight", 15)}</span>
        </button>
        <button class="home-tool-link" id="hub-custom">
          <span style="color:var(--accent);display:inline-flex;">${ico("settings", 18)}</span>
          <span style="flex:1;">Tùy chỉnh &amp; Tự tạo đề</span>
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
    main.querySelector("#hub-mistakes").addEventListener("click", () => navigate("arena", { arenaSubTab: "mistakes" }));
    main.querySelector("#hub-speed").addEventListener("click", () => navigate("arena", { arenaSubTab: "speed" }));
    main.querySelector("#hub-custom").addEventListener("click", () => navigate("tools", { toolsSubTab: "customizer" }));
    main.querySelector("#hub-pdf").addEventListener("click", () => navigate("tools", { toolsSubTab: "cheatsheet" }));
  }

  // =========================================================================
  // 2. THEORY VIEW (Focus Self-Study Engine + Mindset + Chapter Quiz)
  // =========================================================================
  function renderTheoryView(main) {
    const chapters = data().chapters || [];
    const ch = chapters.find((c) => c.id === appState.selectedChapterId) || chapters[0];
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

  function renderChapterQuizHtml(ch, allQuizzes) {
    if (!allQuizzes.length) return `<div class="card"><p>Chưa có câu hỏi cho chương này.</p></div>`;
    const qs = ensureChapterQuizState(ch, allQuizzes);
    const trapCnt = allQuizzes.filter((q) => !!q.isTrapBank).length;
    const expCnt = allQuizzes.filter((q) => !!q.isExpandedBank).length;
    const quizzes = qs.filter === "traps"
      ? allQuizzes.filter((q) => !!q.isTrapBank)
      : qs.filter === "expanded"
        ? allQuizzes.filter((q) => !!q.isExpandedBank)
        : allQuizzes;
    const answeredCnt = quizzes.filter((q) => qs.answers[q.id] !== undefined).length;
    let okCnt = 0;
    quizzes.forEach((q) => { if (qs.answers[q.id] === q.correctIndex) okCnt++; });
    const letters = ["A", "B", "C", "D", "E"];
    const diffMap = { easy: ["Cơ bản", "success"], medium: ["Vận dụng", "warning"], hard: ["Đánh đố • Vận dụng", "danger"] };
    const filterTabsHtml = (expCnt || trapCnt) ? `
      <div class="seg-tabs" style="padding:3px;">
        <button class="seg-tab ${qs.filter === "all" ? "active" : ""}" data-qfilter="all" style="padding:4px 10px;font-size:0.78rem;">Tất cả (${allQuizzes.length})</button>
        ${expCnt ? `<button class="seg-tab ${qs.filter === "expanded" ? "active" : ""}" data-qfilter="expanded" style="padding:4px 10px;font-size:0.78rem;">Mở rộng mới (${expCnt})</button>` : ""}
        ${trapCnt ? `<button class="seg-tab ${qs.filter === "traps" ? "active" : ""}" data-qfilter="traps" style="padding:4px 10px;font-size:0.78rem;">Đánh đố (${trapCnt})</button>` : ""}
      </div>
    ` : "";

    if (appState.quizViewMode === "list") {
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div class="muted-sm">Tiến độ: <strong class="mono">${answeredCnt}/${quizzes.length}</strong> • Đúng: <strong class="mono" style="color:var(--success);">${okCnt}</strong> ${answeredCnt > 0 ? `• <span style="color:var(--success);font-weight:600;">Đã lưu tự động</span>` : ""}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${filterTabsHtml}
            <button class="btn btn-outline btn-sm" id="q-toggle-mode">${ico("layers", 14)} Từng câu</button>
            <button class="btn btn-outline btn-sm" id="q-reset">${ico("rotate", 14)} Làm lại</button>
          </div>
        </div>
        ${quizzes.map((q, i) => renderQuizCardHtml(q, i, quizzes.length, qs.answers[q.id], letters, diffMap)).join("")}
      `;
    }

    const rawIdx = qs.idxByFilter[qs.filter] !== undefined ? qs.idxByFilter[qs.filter] : (qs.currentIdx || 0);
    const cur = Math.min(Math.max(0, rawIdx), Math.max(0, quizzes.length - 1));
    qs.currentIdx = cur;
    qs.idxByFilter[qs.filter] = cur;
    const q = quizzes[cur];
    const chosen = qs.answers[q.id];
    return `
      <div class="quiz-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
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
          <span class="muted-sm hide-md" style="font-size:0.88rem;">Phím tắt: <kbd class="kbd-hint">1</kbd>–<kbd class="kbd-hint">4</kbd> chọn • <kbd class="kbd-hint">Enter</kbd> tiếp</span>
          <button class="btn ${chosen !== undefined ? "btn-primary" : "btn-outline"}" id="q-next" ${cur === quizzes.length - 1 ? "disabled style='opacity:0.45;'" : ""}>Câu tiếp ${ico("chevronRight", 16)}</button>
        </div>
      </div>
    `;
  }

  function renderQuizCardHtml(q, idx, total, chosen, letters, diffMap) {
    const isAns = chosen !== undefined;
    const prefs = gamify().getPrefs();
    const [dLbl, dCls] = diffMap[q.difficulty] || ["Ôn tập", "accent"];
    return `
      <div class="card quiz-main-card" style="margin-bottom:16px;">
        <div class="quiz-card-head">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag accent mono">Câu ${idx + 1}/${total}</span>
            ${prefs.showSourceBadges && q.source ? `<span class="gdh-source-chip">${escHtml(q.source)}</span>` : ""}
            ${q.disputeNote && prefs.showDisputeNotes ? `<span class="tag warning">Có đính chính</span>` : ""}
          </div>
          <span class="tag ${dCls}">${dLbl}</span>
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
    const quizzes = qs.filter === "traps"
      ? allQuizzes.filter((q) => !!q.isTrapBank)
      : qs.filter === "expanded"
        ? allQuizzes.filter((q) => !!q.isExpandedBank)
        : allQuizzes;
    const setCur = (idx) => {
      qs.currentIdx = idx;
      qs.idxByFilter[qs.filter] = idx;
      saveChapterQuizState();
    };
    main.querySelectorAll(".quiz-option").forEach((b) => b.addEventListener("click", () => {
      const qi = Number(b.dataset.qIdx), oi = Number(b.dataset.optIdx);
      const q = quizzes[qi];
      if (!q || qs.answers[q.id] !== undefined) return;
      qs.answers[q.id] = oi;
      setCur(qi);
      gamify().recordQuizAnswer(q.id, oi === q.correctIndex, oi);
      renderCurrentView();
    }));
    main.querySelectorAll("[data-jump-q]").forEach((b) => b.addEventListener("click", () => { setCur(Number(b.dataset.jumpQ)); renderCurrentView(); }));
    const prev = main.querySelector("#q-prev"), next = main.querySelector("#q-next");
    if (prev) prev.addEventListener("click", () => { if (qs.currentIdx > 0) { setCur(qs.currentIdx - 1); renderCurrentView(); } });
    if (next) next.addEventListener("click", () => { if (qs.currentIdx < quizzes.length - 1) { setCur(qs.currentIdx + 1); renderCurrentView(); } });
    main.querySelectorAll("[data-qfilter]").forEach((b) => b.addEventListener("click", () => {
      const nextFilter = b.dataset.qfilter;
      qs.filter = nextFilter;
      const savedIdx = qs.idxByFilter[nextFilter];
      if (savedIdx !== undefined) {
        qs.currentIdx = savedIdx;
      } else {
        const sub = nextFilter === "traps"
          ? allQuizzes.filter((q) => !!q.isTrapBank)
          : nextFilter === "expanded"
            ? allQuizzes.filter((q) => !!q.isExpandedBank)
            : allQuizzes;
        const firstOpen = sub.findIndex((q) => qs.answers[q.id] === undefined);
        qs.currentIdx = firstOpen >= 0 ? firstOpen : 0;
        qs.idxByFilter[nextFilter] = qs.currentIdx;
      }
      saveChapterQuizState();
      renderCurrentView();
    }));
    main.querySelector("#q-toggle-mode").addEventListener("click", () => { appState.quizViewMode = appState.quizViewMode === "stepper" ? "list" : "stepper"; renderCurrentView(); });
    main.querySelector("#q-reset").addEventListener("click", () => {
      if (Object.keys(qs.answers || {}).length > 0 && !confirm("Làm lại toàn bộ câu hỏi của chương này từ đầu?")) return;
      appState.chapterQuizState[key] = { currentIdx: 0, answers: {}, filter: qs.filter, idxByFilter: { all: 0, expanded: 0, traps: 0 }, _hydrated: true };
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
    main.innerHTML = `
      ${renderPracticeHubBar("exams")}
      <div class="page-head" style="margin-bottom:16px;">
        <div>
          <h1 class="page-title">Phòng Thi Trắc Nghiệm &amp; Bộ Đề Tổng Ôn</h1>
          <p class="page-subtitle">Làm thử như thi thật có đồng hồ đếm ngược, tự động lưu tiến độ khi thoát ra, gắn cờ xem lại &amp; chấm điểm thang 10 tức thì.</p>
        </div>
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
      <div class="grid-2" style="gap:14px;">
        ${exams.map((ex) => {
          const best = st.examBestScores[ex.id];
          const done = st.examsCompleted.includes(ex.id);
          const draft = window.GDH_EXAM_ROOM && window.GDH_EXAM_ROOM.getDraft ? window.GDH_EXAM_ROOM.getDraft(ex.id) : null;
          const draftCnt = draft ? (draft.answeredCount || Object.keys(draft.answers || {}).length) : 0;
          const totalQ = (ex.questionIds || []).length;
          return `
            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;${draft ? "border-color:var(--accent);" : ""}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                  <span class="tag accent mono">${escHtml(ex.code)} • ${escHtml(ex.year)}</span>
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                    ${draft ? `<span class="tag warning mono">Đang làm ${draftCnt}/${totalQ}</span>` : ""}
                    <span class="tag ${String(ex.badge || "").includes("Đánh đố") ? "danger" : ex.badge === "Đã đính chính" ? "warning" : String(ex.badge || "").includes("Mở rộng") ? "accent" : done ? "success" : ""}">${best !== undefined ? `Kỷ lục ${best.toFixed(2)}đ` : escHtml(ex.badge)}</span>
                  </div>
                </div>
                <h3 style="margin:0 0 6px;font-size:1.08rem;">${escHtml(ex.title)}</h3>
                <p class="muted-sm" style="margin:0;line-height:1.5;">${escHtml(ex.subtitle)}</p>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-color);gap:8px;flex-wrap:wrap;">
                <span class="mono muted-sm" style="font-size:0.78rem;">${totalQ} câu • ${ex.durationMin} phút</span>
                <div style="display:flex;gap:6px;align-items:center;">
                  ${draft ? `<button class="btn btn-ghost btn-sm" data-reset-draft="${ex.id}" title="Xóa bản đang làm dở để làm lại từ đầu">${ico("rotate", 13)}</button>` : ""}
                  <button class="btn btn-primary btn-sm" data-open-exam="${ex.id}">${draft ? `Tiếp tục (${draftCnt}/${totalQ})` : done ? "Làm lại" : "Vào thi"} ${ico("arrowRight", 14)}</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}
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
          <option value="all">Mọi chương</option>
          ${[1, 2, 3, 4, 5, 6].map((c) => `<option value="${c}" ${appState.sitFilterChapter === String(c) ? "selected" : ""}>Chương ${c}</option>`).join("")}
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
    main.innerHTML = `
      ${renderPracticeHubBar("arena")}
      <div class="page-head" style="margin-bottom:18px;">
        <h1 class="page-title">Luyện tập &amp; Tiến độ</h1>
        <div class="seg-tabs">
          <button class="seg-tab ${appState.arenaSubTab === "speed" ? "active" : ""}" data-atab="speed">${ico("zap", 14)} Đấu trường 60s</button>
          <button class="seg-tab ${appState.arenaSubTab === "mistakes" ? "active" : ""}" data-atab="mistakes">${ico("alert", 14)} Câu từng sai ${everWrongCnt ? `<span class="tag ${wrongCnt ? "danger" : "accent"} mono" style="padding:0 5px;font-size:0.7rem;">${wrongCnt ? `${wrongCnt}/${everWrongCnt}` : everWrongCnt}</span>` : ""}</button>
          <button class="seg-tab ${appState.arenaSubTab === "flashcards" ? "active" : ""}" data-atab="flashcards">${ico("layers", 14)} Flashcards</button>
          <button class="seg-tab ${appState.arenaSubTab === "badges" ? "active" : ""}" data-atab="badges">${ico("activity", 14)} Radar &amp; Huy hiệu</button>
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
          <div style="max-width:290px;margin:0 auto 20px;">
            <select id="arena-ch-sel" class="form-input">
              <option value="all" ${appState.arenaChapterFilter === "all" ? "selected" : ""}>Tất cả 6 Chương (${getAllQuizzes().length} câu)</option>
              ${[1, 2, 3, 4, 5, 6].map((cid) => `<option value="${cid}" ${appState.arenaChapterFilter === String(cid) ? "selected" : ""}>Chỉ Chương ${cid}</option>`).join("")}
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
            <span class="tag accent">Chương ${q.chapterId}</span>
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
    const all = data().flashcards || [];
    const mastered = gamify().getState().flashcardsMastered || [];
    const cats = [...new Set(all.map((f) => f.category))];
    const filtered = all.filter((c) => {
      if (appState.fcChapterFilter !== "all" && String(c.chapterId) !== appState.fcChapterFilter) return false;
      if (appState.fcCategoryFilter !== "all" && c.category !== appState.fcCategoryFilter) return false;
      if (appState.fcOnlyUnmastered && mastered.includes(c.id)) return false;
      return true;
    });
    if (appState.fcIndex >= filtered.length) appState.fcIndex = 0;
    const card = filtered[appState.fcIndex];
    const isMastered = card && mastered.includes(card.id);
    const pct = Math.round((mastered.length / Math.max(1, all.length)) * 100);

    container.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <select id="fc-ch" class="form-input" style="width:auto;">
            <option value="all">Tất cả 6 Chương</option>
            ${[1, 2, 3, 4, 5, 6].map((cid) => `<option value="${cid}" ${appState.fcChapterFilter === String(cid) ? "selected" : ""}>Chương ${cid}</option>`).join("")}
          </select>
          <select id="fc-cat" class="form-input" style="width:auto;">
            <option value="all">Mọi nhóm thẻ</option>
            ${cats.map((c) => `<option value="${escHtml(c)}" ${appState.fcCategoryFilter === c ? "selected" : ""}>${escHtml(c)}</option>`).join("")}
          </select>
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;cursor:pointer;">
            <input type="checkbox" id="fc-unm" ${appState.fcOnlyUnmastered ? "checked" : ""} /> Chưa thuộc
          </label>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="mini-progress-track" style="width:110px;margin:0;"><div class="mini-progress-fill" style="width:${pct}%;background:var(--success);"></div></div>
          <span class="mono muted-sm" style="font-weight:700;">${mastered.length}/${all.length} thuộc</span>
        </div>
      </div>

      ${!card ? `
        <div class="card" style="text-align:center;padding:42px;max-width:520px;margin:0 auto;">
          <h3>Không còn thẻ trong bộ lọc này</h3>
          <button class="btn btn-primary btn-sm" id="fc-clear" style="margin-top:12px;">Hiện tất cả</button>
        </div>
      ` : `
        <div class="flashcard-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="mono muted-sm" style="font-weight:700;">THẺ ${appState.fcIndex + 1} / ${filtered.length}</span>
            <div style="display:flex;gap:6px;"><span class="tag">Ch.${card.chapterId}</span><span class="tag accent">${escHtml(card.category)}</span></div>
          </div>
          <div class="flashcard-3d ${appState.fcFlipped ? "flipped" : ""}" id="fc-3d">
            <div class="flashcard-face flashcard-front">
              <div class="muted-sm" style="margin-bottom:12px;font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;">Mặt trước • Nhấn hoặc Space để lật</div>
              <div style="font-size:1.14rem;font-weight:700;line-height:1.52;">${card.frontHtml}</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <div style="margin-bottom:10px;font-size:0.74rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--accent);font-weight:700;">Mặt sau • Đáp án &amp; Ghi nhớ</div>
              <div style="font-size:0.98rem;line-height:1.6;">${card.backHtml}</div>
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:18px;">
            <button class="btn btn-outline" id="fc-prev">${ico("chevronLeft", 15)} Trước</button>
            <button class="btn btn-soft" id="fc-flip">${ico("rotate", 15)} Lật thẻ</button>
            <button class="btn ${isMastered ? "btn-success" : "btn-primary"}" id="fc-master">${ico("checkCircle", 15)} ${isMastered ? "Đã thuộc" : "Đã thuộc (+8 XP)"}</button>
            <button class="btn btn-outline" id="fc-next">Tiếp ${ico("chevronRight", 15)}</button>
          </div>
          <div class="muted-sm hide-md" style="text-align:center;margin-top:10px;font-size:0.78rem;">Phím tắt: <kbd class="kbd-hint">Space</kbd> lật • <kbd class="kbd-hint">←</kbd> <kbd class="kbd-hint">→</kbd> chuyển • <kbd class="kbd-hint">M</kbd> thuộc</div>
        </div>
      `}
    `;

    container.querySelector("#fc-ch").addEventListener("change", (e) => { appState.fcChapterFilter = e.target.value; appState.fcIndex = 0; appState.fcFlipped = false; renderCurrentView(); });
    container.querySelector("#fc-cat").addEventListener("change", (e) => { appState.fcCategoryFilter = e.target.value; appState.fcIndex = 0; appState.fcFlipped = false; renderCurrentView(); });
    container.querySelector("#fc-unm").addEventListener("change", (e) => { appState.fcOnlyUnmastered = e.target.checked; appState.fcIndex = 0; appState.fcFlipped = false; renderCurrentView(); });
    const clr = container.querySelector("#fc-clear");
    if (clr) clr.addEventListener("click", () => { appState.fcChapterFilter = "all"; appState.fcCategoryFilter = "all"; appState.fcOnlyUnmastered = false; renderCurrentView(); });

    if (card) {
      const flip = () => { appState.fcFlipped = !appState.fcFlipped; document.getElementById("fc-3d")?.classList.toggle("flipped", appState.fcFlipped); gamify().playTone("click"); };
      container.querySelector("#fc-3d").addEventListener("click", flip);
      container.querySelector("#fc-flip").addEventListener("click", flip);
      container.querySelector("#fc-prev").addEventListener("click", () => { appState.fcIndex = (appState.fcIndex - 1 + filtered.length) % filtered.length; appState.fcFlipped = false; renderCurrentView(); });
      container.querySelector("#fc-next").addEventListener("click", () => { appState.fcIndex = (appState.fcIndex + 1) % filtered.length; appState.fcFlipped = false; renderCurrentView(); });
      container.querySelector("#fc-master").addEventListener("click", () => { gamify().toggleFlashcardMastered(card.id); renderCurrentView(); });
    }
  }

  function renderBadgesShowcase(container) {
    const st = gamify().getState();
    const cfg = gamify().getConfig();
    const rank = gamify().getRankInfo();
    container.innerHTML = `
      <div class="bento-5-7" style="margin:0 0 22px;align-items:start;">
        <div id="radar-slot"></div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="margin:0;">Lv.${rank.current.level} — ${rank.current.name}</h3>
              <p class="muted-sm" style="margin:3px 0 0;">Tổng XP: <strong class="mono">${st.xp}</strong> • Chuỗi: <strong class="mono">${st.streak} ngày</strong> • Huy hiệu: <strong class="mono">${st.unlockedBadges.length}/${cfg.badges.length}</strong></p>
            </div>
            <button class="btn btn-outline btn-sm" id="reset-progress-btn">${ico("rotate", 14)} Đặt lại</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${cfg.ranks.map((r) => {
              const ok = st.xp >= r.minXp;
              return `<div class="card-subtle" style="padding:11px;border-color:${ok ? "var(--accent)" : "var(--border-color)"};opacity:${ok ? 1 : 0.5};"><div class="mono" style="font-size:0.72rem;font-weight:700;color:${ok ? "var(--accent)" : "var(--text-muted)"};">LV.${r.level}</div><div style="font-weight:700;font-size:0.84rem;">${r.name}</div><div class="mono muted-sm" style="font-size:0.72rem;">${r.minXp} XP</div></div>`;
            }).join("")}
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
    if (window.GDH_MASTERY) window.GDH_MASTERY.renderRadarCard(container.querySelector("#radar-slot"));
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
      items.push(
        { group: "Lối tắt", tag: "Tạo đề", title: "Tạo Đề Thi Thử Tùy Chỉnh (chọn chương, số câu, câu đính chính)", action: () => navigate("exams") },
        { group: "Lối tắt", tag: "Nhạc nền", title: "Bật / Đổi Nhạc nền Tập trung (Piano & Mưa, Ambient, Mộc cầm, Alpha 10Hz)", action: () => { if (window.GDH_MUSIC) { if (!window.GDH_MUSIC.isPlaying()) window.GDH_MUSIC.play(); window.GDH_MUSIC.openPopover(); } } },
        { group: "Lối tắt", tag: "Tùy chỉnh", title: "Tự thêm câu hỏi, Flashcard, ghi chú & ngày thi", action: () => navigate("tools", { toolsSubTab: "customizer" }) },
        { group: "Lối tắt", tag: "Sơ đồ", title: "Biểu đồ Tỷ trọng HĐTN-HN (TH 60/20/10/10 • THCS 40/25/15/20 • THPT 30/25/15/30)", action: () => navigate("diagrams", { diagramTab: "hdtn" }) },
        { group: "Lối tắt", tag: "In PDF", title: "Tờ Ôn Tập Nhanh A4 chuẩn in PDF", action: () => navigate("tools", { toolsSubTab: "cheatsheet" }) },
        { group: "Lối tắt", tag: "Gỡ lỗi", title: "Mở Sổ Lỗi Sai & Chẩn đoán 6 Chương", action: () => navigate("arena", { arenaSubTab: "mistakes" }) },
        { group: "Chủ đề", tag: "Voxel", title: "Chuyển sang chủ đề Minecraft Voxel", action: () => applyThemeChoice("minecraft") }
      );
    } else {
      (data().chapters || []).forEach((ch) => {
        if ((ch.code + " " + ch.title + " " + ch.subtitle + " " + ch.overview).toLowerCase().includes(q)) {
          items.push({ group: "Tự học 6 Chương", tag: ch.code, title: ch.title, action: () => navigate("theory", { chapterId: ch.id, selfStudyScreen: "chapter" }) });
        }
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
          items.push({ group: "Câu hỏi trắc nghiệm", tag: `Ch.${item.chapterId}`, title: item.questionHtml.replace(/<[^>]+>/g, "").slice(0, 76) + "…", action: () => navigate("theory", { chapterId: item.chapterId, theorySubTab: "quiz" }) });
        }
      });
      ((data().reference && data().reference.laws) || []).forEach((l) => {
        if ((l.code + " " + l.summary).toLowerCase().includes(q)) {
          items.push({ group: "Văn bản pháp lý", tag: l.year, title: l.code, action: () => navigate("tools", { toolsSubTab: "reference", refSubTab: "laws" }) });
        }
      });
    }

    const top = items.slice(0, 12);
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
    document.getElementById("close-drawer-btn").addEventListener("click", closeQuickDrawer);
    document.getElementById("quick-drawer-backdrop").addEventListener("click", closeQuickDrawer);
    document.querySelectorAll("#drawer-tabs .seg-tab").forEach((b) => b.addEventListener("click", () => {
      appState.drawerTab = b.dataset.dtab;
      renderDrawer();
    }));
    document.getElementById("pomodoro-pill").addEventListener("click", togglePomodoro);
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
        document.getElementById("theme-popover").classList.add("hidden");
        const mPop = document.getElementById("music-popover");
        if (mPop) mPop.classList.add("hidden");
        const fPop = document.getElementById("music-fab-popover");
        if (fPop) fPop.classList.add("hidden");
        return;
      }
      if (inInput) return;

      // Quiz stepper keys 1-4 / Enter
      if (appState.currentView === "theory" && appState.theorySubTab === "quiz" && appState.quizViewMode === "stepper") {
        const idx = ["1", "2", "3", "4", "5"].indexOf(e.key);
        if (idx !== -1) {
          const btn = document.querySelector(`.quiz-option[data-opt-idx="${idx}"]`);
          if (btn && !btn.disabled) btn.click();
        } else if (e.key === "Enter") {
          const nxt = document.getElementById("q-next");
          if (nxt && !nxt.disabled) nxt.click();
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
      // Flashcards keys Space / Arrows / M
      if (appState.currentView === "arena" && appState.arenaSubTab === "flashcards") {
        if (e.code === "Space") { e.preventDefault(); document.getElementById("fc-flip")?.click(); }
        else if (e.key === "ArrowRight") document.getElementById("fc-next")?.click();
        else if (e.key === "ArrowLeft") document.getElementById("fc-prev")?.click();
        else if (e.key.toLowerCase() === "m") document.getElementById("fc-master")?.click();
      }
    });

    renderCurrentView();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
