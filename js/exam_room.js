/**
 * GDH Studio — Authentic Distraction-Free MCQ Exam Hall (Phòng Thi Trắc Nghiệm HCMUE)
 * 3 Phases:
 *   1. briefing — Sealed Exam Envelope (time, shuffle option, instant feedback toggle)
 *   2. taking   — Full-page Exam Room (A4 masthead, live timer, flag question, bubble grid)
 *   3. grading  — Instant Auto-Grading Scoreboard, per-chapter breakdown & review
 * Auto-saves in-progress attempts to localStorage so exiting, switching tabs, or refreshing
 * never wipes progress; users resume right where they left off or explicitly restart.
 */
(function () {
  "use strict";

  const EXAM_DRAFTS_KEY = "gdh_studio_exam_drafts_v1";

  const roomState = {
    activeExam: null,
    phase: "briefing",        // "briefing" | "taking" | "grading"
    questions: [],            // resolved question objects (optionally shuffled)
    durationMin: 45,
    remainingSec: 45 * 60,
    elapsedSec: 0,
    timerId: null,
    tickCounter: 0,
    paused: false,
    shuffleQuestions: false,
    shuffleOptions: false,
    instantFeedback: true,
    answers: {},              // { [idx]: chosenOptIdx }
    gradedIds: {},            // { [qId]: true } — prevents double XP/mistake recording
    flagged: {},              // { [idx]: true }
    currentIdx: 0,
    reviewFilter: "all",      // "all" | "wrong"
    saved: false
  };

  function gamify() { return window.GDH_GAMIFICATION; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fmtMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  // ---- Draft Persistence Helpers (synced with both gdh_studio_state_v1 & standalone key) ----
  function loadAllDrafts() {
    const merged = {};
    try {
      const raw = localStorage.getItem(EXAM_DRAFTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") Object.assign(merged, parsed);
      }
    } catch (e) {}
    try {
      if (gamify() && gamify().getExamDrafts) {
        const g = gamify().getExamDrafts();
        if (g && typeof g === "object") Object.assign(merged, g);
      }
    } catch (e) {}
    return merged;
  }

  function saveAllDrafts(map) {
    try {
      localStorage.setItem(EXAM_DRAFTS_KEY, JSON.stringify(map));
    } catch (e) {}
    try {
      if (gamify() && gamify().saveExamDrafts) {
        gamify().saveExamDrafts(map);
      }
    } catch (e) {}
  }

  function getDraft(examId) {
    if (!examId) return null;
    const all = loadAllDrafts();
    return all[examId] || null;
  }

  function getLatestCustomDraft() {
    const all = loadAllDrafts();
    let best = null;
    Object.keys(all).forEach((k) => {
      const d = all[k];
      if (d && d.isCustomMock && d.examMeta && (!best || (d.savedAt || 0) > (best.savedAt || 0))) {
        best = d;
      }
    });
    return best;
  }

  function clearDraft(examId) {
    if (!examId) return;
    const all = loadAllDrafts();
    if (all[examId]) {
      delete all[examId];
      saveAllDrafts(all);
    }
  }

  function clearAllDrafts() {
    try { localStorage.removeItem(EXAM_DRAFTS_KEY); } catch (e) {}
    try { if (gamify() && gamify().saveExamDrafts) gamify().saveExamDrafts({}); } catch (e) {}
  }

  function saveCurrentDraft() {
    if (!roomState.activeExam || roomState.phase !== "taking" || roomState.saved) return;
    if (!roomState.questions || !roomState.questions.length) return;
    const ex = roomState.activeExam;
    const all = loadAllDrafts();
    // Keep only the single latest custom mock draft so localStorage stays lean
    if (ex.isCustomMock) {
      Object.keys(all).forEach((k) => {
        if (k !== ex.id && all[k] && all[k].isCustomMock) delete all[k];
      });
    }
    all[ex.id] = {
      examId: ex.id,
      isCustomMock: !!ex.isCustomMock,
      examMeta: ex.isCustomMock ? {
        id: ex.id,
        code: ex.code,
        year: ex.year,
        title: ex.title,
        subtitle: ex.subtitle,
        durationMin: ex.durationMin,
        isCustomMock: true,
        questionIds: ex.questionIds
      } : null,
      savedAt: Date.now(),
      durationMin: roomState.durationMin,
      remainingSec: roomState.remainingSec,
      elapsedSec: roomState.elapsedSec,
      shuffleQuestions: roomState.shuffleQuestions,
      shuffleOptions: roomState.shuffleOptions,
      instantFeedback: roomState.instantFeedback,
      questionPlan: roomState.questions.map((q) => ({
        id: q.id,
        optOrder: Array.isArray(q._optOrder) ? q._optOrder : null
      })),
      answers: roomState.answers,
      gradedIds: roomState.gradedIds,
      flagged: roomState.flagged,
      answeredCount: Object.keys(roomState.answers).length,
      totalCount: roomState.questions.length,
      scrollY: window.scrollY || 0
    };
    saveAllDrafts(all);
  }

  function restoreQuestionsFromPlan(plan) {
    const byId = (window.GDH_DATA && window.GDH_DATA.quizById) || {};
    const out = [];
    (plan || []).forEach((entry) => {
      const orig = byId[entry && entry.id];
      if (!orig) return;
      const order = Array.isArray(entry.optOrder) && entry.optOrder.length === orig.options.length
        ? entry.optOrder
        : null;
      if (order) {
        const exps = Array.isArray(orig.optionExplanations) ? orig.optionExplanations : null;
        out.push(Object.assign({}, orig, {
          options: order.map((idx) => orig.options[idx]),
          optionExplanations: exps ? order.map((idx) => exps[idx]) : undefined,
          correctIndex: order.indexOf(orig.correctIndex),
          _optOrder: order.slice()
        }));
      } else {
        out.push(Object.assign({}, orig));
      }
    });
    return out;
  }

  window.addEventListener("beforeunload", () => {
    saveCurrentDraft();
  });

  function stopTimer() {
    if (roomState.timerId) { clearInterval(roomState.timerId); roomState.timerId = null; }
  }

  function reset(discardDraft) {
    if (discardDraft && roomState.activeExam) {
      clearDraft(roomState.activeExam.id);
    } else {
      saveCurrentDraft();
    }
    stopTimer();
    document.body.classList.remove("exam-room-active");
    roomState.activeExam = null;
    roomState.phase = "briefing";
    roomState.paused = false;
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuestions(exam) {
    const byId = (window.GDH_DATA && window.GDH_DATA.quizById) || {};
    let qs = (exam.questionIds || []).map((id) => byId[id]).filter(Boolean).map((q) => Object.assign({}, q));
    if (roomState.shuffleQuestions) qs = shuffleArr(qs);
    if (roomState.shuffleOptions) {
      qs = qs.map((q) => {
        const exps = Array.isArray(q.optionExplanations) ? q.optionExplanations : null;
        const indices = q.options.map((_, idx) => idx);
        const order = shuffleArr(indices);
        return Object.assign({}, q, {
          options: order.map((idx) => q.options[idx]),
          optionExplanations: exps ? order.map((idx) => exps[idx]) : undefined,
          correctIndex: order.indexOf(q.correctIndex),
          _optOrder: order
        });
      });
    }
    return qs;
  }

  function start(container, exam, onExit, opts) {
    const forceFresh = !!(opts && opts.fresh);
    if (forceFresh) clearDraft(exam.id);

    roomState.activeExam = exam;
    roomState.reviewFilter = "all";
    roomState.paused = false;
    roomState.tickCounter = 0;

    const draft = !forceFresh ? getDraft(exam.id) : null;
    const restoredQs = draft ? restoreQuestionsFromPlan(draft.questionPlan) : [];

    if (draft && restoredQs.length > 0) {
      roomState.phase = "taking";
      roomState.questions = restoredQs;
      roomState.durationMin = draft.durationMin || exam.durationMin || 45;
      roomState.remainingSec = Math.max(10, Number(draft.remainingSec) || roomState.durationMin * 60);
      roomState.elapsedSec = Math.max(0, Number(draft.elapsedSec) || 0);
      roomState.shuffleQuestions = !!draft.shuffleQuestions;
      roomState.shuffleOptions = !!draft.shuffleOptions;
      roomState.instantFeedback = draft.instantFeedback !== undefined
        ? !!draft.instantFeedback
        : gamify().getPrefs().defaultInstantFeedback !== false;
      roomState.answers = Object.assign({}, draft.answers || {});
      roomState.gradedIds = Object.assign({}, draft.gradedIds || {});
      roomState.flagged = Object.assign({}, draft.flagged || {});
      roomState.currentIdx = 0;
      roomState.saved = false;

      const ansCnt = Object.keys(roomState.answers).length;
      render(container, onExit);
      startTimer(container, onExit);
      if (draft.scrollY > 0) {
        setTimeout(() => window.scrollTo(0, draft.scrollY), 30);
      }
      gamify().showToast(`Đã tiếp tục bài đang làm dở (${ansCnt}/${restoredQs.length} câu)!`, "success", "play");
      return;
    }

    roomState.phase = "briefing";
    roomState.durationMin = exam.durationMin || (gamify().getPrefs().defaultExamMinutes || 45);
    roomState.shuffleOptions = !!gamify().getPrefs().shuffleExamOptions;
    roomState.instantFeedback = gamify().getPrefs().defaultInstantFeedback !== false;
    roomState.shuffleQuestions = !!exam.isCustomMock;
    roomState.answers = {};
    roomState.gradedIds = {};
    roomState.flagged = {};
    roomState.currentIdx = 0;
    roomState.saved = false;
    render(container, onExit);
  }

  function startTimer(container, onExit) {
    stopTimer();
    roomState.timerId = setInterval(() => {
      if (roomState.paused || roomState.phase !== "taking") return;
      roomState.remainingSec--;
      roomState.elapsedSec++;
      roomState.tickCounter++;
      const el = document.getElementById("gdh-exam-timer");
      if (el) {
        el.textContent = fmtMMSS(roomState.remainingSec);
        el.style.color = roomState.remainingSec <= 300 ? "var(--danger)" : "var(--text-primary)";
      }
      if (roomState.tickCounter % 5 === 0) {
        saveCurrentDraft();
      }
      if (roomState.remainingSec <= 0) {
        submitExam(container, onExit);
      }
    }, 1000);
  }

  function submitExam(container, onExit) {
    stopTimer();
    roomState.phase = "grading";
    const qs = roomState.questions;
    let correct = 0;
    qs.forEach((q, idx) => {
      const chosen = roomState.answers[idx];
      const ok = chosen === q.correctIndex;
      if (ok) correct++;
      if (!roomState.saved && !roomState.gradedIds[q.id]) {
        if (chosen !== undefined) gamify().recordQuizAnswer(q.id, ok, chosen, true);
        else gamify().recordMistake(q.id, -1);
        roomState.gradedIds[q.id] = true;
      }
    });
    const score10 = qs.length ? (correct / qs.length) * 10 : 0;
    if (!roomState.saved) {
      roomState.saved = true;
      gamify().recordExamComplete(roomState.activeExam.id, score10, correct, qs.length);
    }
    if (roomState.activeExam) clearDraft(roomState.activeExam.id);
    render(container, onExit);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render(container, onExit) {
    const exam = roomState.activeExam;
    if (!exam) return;
    document.body.classList.toggle("exam-room-active", roomState.phase === "taking");

    if (roomState.phase === "briefing") {
      const qCount = (exam.questionIds || []).length;
      const best = gamify().getState().examBestScores[exam.id];
      container.innerHTML = `
        <div style="max-width:1080px;margin:8px auto;">
          <button class="btn btn-ghost btn-sm" id="er-back" style="margin-bottom:16px;">${ico("arrowLeft", 15)} Quay lại danh sách đề</button>
          <div class="card" style="padding:32px 28px;border-top:4px solid var(--accent);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <span class="tag accent mono">${escHtml(exam.code)} • ${escHtml(exam.year || "")}</span>
              ${best !== undefined ? `<span class="tag success mono">Kỷ lục: ${best.toFixed(2)}/10</span>` : `<span class="tag">${qCount} câu</span>`}
            </div>
            <h1 style="font-size:1.55rem;margin:0 0 8px;">${escHtml(exam.title)}</h1>
            <p class="muted" style="margin:0 0 22px;">${escHtml(exam.subtitle || "")}</p>

            <div class="gdh-form-grid" style="margin-bottom:20px;">
              <div class="gdh-field">
                <label>Thời gian làm bài (phút)</label>
                <select class="form-input" id="er-duration">
                  ${[15, 25, 30, 40, 45, 50, 60, 90].map((m) => `<option value="${m}" ${m === roomState.durationMin ? "selected" : ""}>${m} phút</option>`).join("")}
                </select>
              </div>
              <div class="gdh-field" style="display:flex;flex-direction:column;justify-content:flex-end;gap:8px;">
                <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
                  <input type="checkbox" id="er-shuf-q" ${roomState.shuffleQuestions ? "checked" : ""} /> Trộn thứ tự câu hỏi
                </label>
                <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
                  <input type="checkbox" id="er-shuf-o" ${roomState.shuffleOptions ? "checked" : ""} /> Trộn thứ tự đáp án A/B/C/D
                </label>
              </div>
            </div>

            <div style="margin-bottom:18px;">
              <label style="display:block;font-size:0.82rem;font-weight:700;color:var(--text-secondary);margin-bottom:7px;">Chế độ chấm điểm</label>
              <div class="seg-tabs" style="width:100%;display:grid;grid-template-columns:1fr 1fr;">
                <button class="seg-tab ${roomState.instantFeedback ? "active" : ""}" id="er-mode-instant" type="button" style="justify-content:center;">${ico("zap", 14)} Chấm ngay từng câu</button>
                <button class="seg-tab ${!roomState.instantFeedback ? "active" : ""}" id="er-mode-strict" type="button" style="justify-content:center;">${ico("exam", 14)} Thi thật (nộp mới chấm)</button>
              </div>
            </div>

            <div class="callout callout-tip" style="margin:0 0 22px;padding:12px 14px;font-size:0.86rem;">
              ${roomState.instantFeedback
                ? `<strong>Chế độ chấm ngay:</strong> Chọn đáp án câu nào sẽ <strong>biết đúng/sai, hiện giải thích &amp; mẹo nhớ liền</strong>. Tiến độ được <strong>tự động lưu</strong> — thoát ra quay lại vẫn làm tiếp đúng chỗ đang dở.`
                : `<strong>Chế độ thi thật:</strong> Không hiện đáp án trong lúc làm bài. Có thể gắn cờ xem lại những câu chưa chắc. Tiến độ &amp; thời gian được <strong>tự động lưu</strong> nếu bạn tạm thoát ra ngoài.`}
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-primary btn-lg" id="er-start-btn">${ico("play", 16)} Bắt đầu làm bài (${qCount} câu)</button>
              <button class="btn btn-outline btn-lg" id="er-study-btn">${ico("book", 16)} Xem đáp án &amp; giải thích ngay</button>
            </div>
          </div>
        </div>
      `;
      container.querySelector("#er-back").addEventListener("click", () => { reset(); onExit(); });
      container.querySelector("#er-duration").addEventListener("change", (e) => { roomState.durationMin = Number(e.target.value); });
      container.querySelector("#er-shuf-q").addEventListener("change", (e) => { roomState.shuffleQuestions = e.target.checked; });
      container.querySelector("#er-shuf-o").addEventListener("change", (e) => { roomState.shuffleOptions = e.target.checked; });
      container.querySelector("#er-mode-instant").addEventListener("click", () => {
        roomState.instantFeedback = true;
        gamify().updatePrefs({ defaultInstantFeedback: true });
        render(container, onExit);
      });
      container.querySelector("#er-mode-strict").addEventListener("click", () => {
        roomState.instantFeedback = false;
        gamify().updatePrefs({ defaultInstantFeedback: false });
        render(container, onExit);
      });
      container.querySelector("#er-start-btn").addEventListener("click", () => {
        roomState.questions = buildQuestions(exam);
        roomState.remainingSec = roomState.durationMin * 60;
        roomState.elapsedSec = 0;
        roomState.phase = "taking";
        saveCurrentDraft();
        render(container, onExit);
        startTimer(container, onExit);
        window.scrollTo(0, 0);
      });
      container.querySelector("#er-study-btn").addEventListener("click", () => {
        roomState.questions = buildQuestions(exam);
        roomState.saved = true; // study preview mode doesn't overwrite best score or spam mistakes
        roomState.phase = "grading";
        render(container, onExit);
      });
      return;
    }

    if (roomState.phase === "taking") {
      const qs = roomState.questions;
      const answeredCnt = Object.keys(roomState.answers).length;
      const instant = !!roomState.instantFeedback;
      let liveCorrect = 0;
      if (instant) {
        qs.forEach((q, idx) => {
          if (roomState.answers[idx] !== undefined && roomState.answers[idx] === q.correctIndex) liveCorrect++;
        });
      }
      const prefs = gamify().getPrefs();
      const letters = ["A", "B", "C", "D", "E"];

      container.innerHTML = `
        <div style="max-width:1400px;margin:0 auto;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 16px;border-radius:14px;background:var(--bg-surface);border:1px solid var(--border-strong);margin-bottom:18px;box-shadow:var(--shadow-sm);">
            <div>
              <div style="font-weight:800;font-size:0.98rem;">${escHtml(exam.title)}</div>
              <div class="muted-sm mono" style="font-size:0.78rem;">
                Đã làm ${answeredCnt}/${qs.length} câu${instant ? ` • <strong style="color:var(--success);">Đúng ${liveCorrect}</strong> / <strong style="color:var(--danger);">Sai ${answeredCnt - liveCorrect}</strong>` : " • ĐHSP TP.HCM"} • <span style="color:var(--accent);">Tự động lưu</span>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <button class="btn ${instant ? "btn-success" : "btn-outline"} btn-sm" id="er-toggle-instant" title="Bật/tắt chế độ chọn xong biết đúng/sai ngay">
                ${ico("zap", 14)} ${instant ? "Chấm ngay: BẬT" : "Chấm ngay: TẮT"}
              </button>
              <div style="display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:10px;background:var(--bg-subtle);font-weight:800;" class="mono">
                ${ico("clock", 15)} <span id="gdh-exam-timer">${fmtMMSS(roomState.remainingSec)}</span>
              </div>
              <button class="btn btn-outline btn-sm" id="er-pause-btn">${roomState.paused ? ico("play", 14) + " Tiếp tục" : ico("pause", 14) + " Tạm dừng"}</button>
              <button class="btn btn-ghost btn-sm" id="er-restart-btn" title="Xóa tiến độ hiện tại và làm lại từ đầu">${ico("rotate", 14)} Làm lại</button>
              <button class="btn btn-primary btn-sm" id="er-submit-btn">${ico("checkCircle", 14)} Nộp bài</button>
              <button class="btn btn-outline btn-sm" id="er-exit-btn" title="Lưu tạm tiến độ và thoát về danh sách đề">${ico("arrowLeft", 14)} Lưu &amp; Thoát</button>
            </div>
          </div>

          ${roomState.paused ? `
            <div class="card" style="text-align:center;padding:56px 24px;">
              <h2>Đang tạm dừng bài thi</h2>
              <p class="muted" style="margin-bottom:18px;">Đồng hồ đã dừng và tiến độ đã được lưu tự động. Nhấn tiếp tục khi bạn sẵn sàng quay lại.</p>
              <button class="btn btn-primary btn-lg" id="er-resume-btn">${ico("play", 16)} Tiếp tục làm bài</button>
            </div>
          ` : `
            <div class="mcq-exam-layout">
              <div>
                ${qs.map((q, idx) => {
                  const chosen = roomState.answers[idx];
                  const isAnswered = chosen !== undefined;
                  const isOk = isAnswered && chosen === q.correctIndex;
                  const showInstant = instant && isAnswered;
                  const flg = !!roomState.flagged[idx];
                  return `
                    <article class="mcq-q-card ${flg ? "flagged" : ""}" id="exam-q-${idx}">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                          <span class="tag mono ${showInstant ? (isOk ? "success" : "danger") : "accent"}">Câu ${idx + 1}</span>
                          <span class="tag">Chương ${q.chapterId}</span>
                          ${prefs.showSourceBadges && q.source ? `<span class="gdh-source-chip">${escHtml(q.source)}</span>` : ""}
                          ${showInstant ? `<span class="tag ${isOk ? "success" : "danger"}">${isOk ? "Chính xác" : "Chưa đúng"}</span>` : ""}
                        </div>
                        <button class="btn btn-ghost btn-sm" data-flag-q="${idx}" style="color:${flg ? "var(--warning)" : "var(--text-muted)"};">
                          ${ico("flag", 14)} ${flg ? "Đã gắn cờ" : "Xem lại"}
                        </button>
                      </div>
                      <div class="quiz-q-stem">${q.questionHtml}</div>
                      <div>
                        ${q.options.map((opt, oIdx) => {
                          let cls = "";
                          let btnStyle = "";
                          let keyStyle = "";
                          if (showInstant) {
                            if (oIdx === q.correctIndex) cls = "correct";
                            else if (oIdx === chosen) cls = "wrong";
                          } else if (chosen === oIdx) {
                            cls = "selected";
                            btnStyle = "border-color:var(--accent);background:var(--accent-soft);";
                            keyStyle = "background:var(--accent);color:#fff;border-color:var(--accent);";
                          }
                          const optExp = showInstant && q.optionExplanations ? q.optionExplanations[oIdx] : "";
                          const isRightOpt = showInstant && oIdx === q.correctIndex;
                          const isWrongChosen = showInstant && oIdx === chosen && oIdx !== q.correctIndex;
                          return `
                            <button class="quiz-option ${cls} ${optExp ? "has-rationale" : ""}" data-ans-q="${idx}" data-ans-o="${oIdx}" style="${btnStyle}" ${showInstant ? "disabled" : ""}>
                              <span class="opt-key" style="${keyStyle}">${letters[oIdx]}</span>
                              <span class="opt-body">
                                <span class="opt-text">${opt}</span>
                                ${isRightOpt && optExp ? `<span class="opt-status ok">${ico("check", 13)} Đáp án đúng</span>` : ""}
                                ${isWrongChosen && optExp ? `<span class="opt-status bad">${ico("x", 13)} Chưa đúng</span>` : ""}
                                ${optExp ? `<span class="opt-rationale">${optExp}</span>` : ""}
                              </span>
                            </button>
                          `;
                        }).join("")}
                      </div>
                      ${showInstant ? `
                        <div class="callout ${isOk ? "callout-tip" : "callout-warn"}" style="margin:12px 0 0;padding:11px 14px;font-size:0.88rem;">
                          <div class="callout-title">
                            ${isOk ? ico("checkCircle", 15) + " Chính xác!" : ico("alert", 15) + " Chưa chính xác — Đáp án đúng là " + letters[q.correctIndex]}
                          </div>
                          <div>${q.explanationHtml}</div>
                          ${q.tip ? `<div style="margin-top:5px;"><strong>Mẹo nhớ:</strong> ${q.tip}</div>` : ""}
                        </div>
                        ${prefs.showDisputeNotes && q.disputeNote ? `<div class="gdh-dispute-box"><strong>Lưu ý đối chiếu:</strong> ${q.disputeNote}</div>` : ""}
                        ${!isOk && window.GDH_KNOWLEDGE ? window.GDH_KNOWLEDGE.renderReviewBoxHtml(q) : ""}
                      ` : ""}
                    </article>
                  `;
                }).join("")}
              </div>

              <aside class="mcq-sheet-panel">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:0.9rem;">Phiếu trả lời</strong>
                  <span class="mono muted-sm" style="font-size:0.78rem;">${answeredCnt}/${qs.length}</span>
                </div>
                ${instant && answeredCnt > 0 ? `
                  <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
                    <span class="tag success mono" style="font-size:0.72rem;">Đúng: ${liveCorrect}</span>
                    <span class="tag danger mono" style="font-size:0.72rem;">Sai: ${answeredCnt - liveCorrect}</span>
                  </div>
                ` : ""}
                <div class="mini-progress-track" style="margin-top:8px;">
                  <div class="mini-progress-fill" style="width:${Math.round((answeredCnt / Math.max(1, qs.length)) * 100)}%;background:var(--accent);"></div>
                </div>
                <div class="mcq-num-grid">
                  ${qs.map((q, idx) => {
                    const ans = roomState.answers[idx];
                    let cls = "";
                    if (ans !== undefined) {
                      cls = instant ? (ans === q.correctIndex ? "graded-ok" : "graded-bad") : "answered";
                    }
                    if (roomState.flagged[idx]) cls += " flagged";
                    return `<button class="mcq-num-btn ${cls}" data-jump-eq="${idx}">${idx + 1}</button>`;
                  }).join("")}
                </div>
                <button class="btn btn-primary" id="er-submit-side" style="width:100%;margin-top:14px;justify-content:center;">${ico("checkCircle", 15)} Nộp bài &amp; Tổng kết</button>
              </aside>
            </div>
          `}
        </div>
      `;

      container.querySelector("#er-exit-btn").addEventListener("click", () => {
        saveCurrentDraft();
        const cnt = Object.keys(roomState.answers).length;
        reset(false);
        gamify().showToast(`Đã lưu tiến độ (${cnt}/${qs.length} câu). Vào lại đề này sẽ tiếp tục ngay!`, "success", "checkCircle");
        onExit();
      });
      container.querySelector("#er-restart-btn").addEventListener("click", () => {
        if (confirm("Xóa tiến độ đang làm dở của đề này và bắt đầu lại từ đầu?")) {
          stopTimer();
          clearDraft(exam.id);
          start(container, exam, onExit, { fresh: true });
        }
      });
      container.querySelector("#er-toggle-instant").addEventListener("click", () => {
        roomState.instantFeedback = !roomState.instantFeedback;
        gamify().updatePrefs({ defaultInstantFeedback: roomState.instantFeedback });
        if (roomState.instantFeedback) {
          qs.forEach((q, idx) => {
            const c = roomState.answers[idx];
            if (c !== undefined && !roomState.gradedIds[q.id]) {
              gamify().recordQuizAnswer(q.id, c === q.correctIndex, c, true);
              roomState.gradedIds[q.id] = true;
            }
          });
        }
        saveCurrentDraft();
        gamify().showToast(
          roomState.instantFeedback ? "Đã bật chấm ngay từng câu!" : "Đã chuyển sang chế độ thi thật (nộp mới chấm).",
          roomState.instantFeedback ? "success" : "",
          "zap"
        );
        const scrollY = window.scrollY;
        render(container, onExit);
        window.scrollTo(0, scrollY);
      });
      container.querySelector("#er-pause-btn").addEventListener("click", () => {
        roomState.paused = !roomState.paused;
        saveCurrentDraft();
        render(container, onExit);
      });
      const resBtn = container.querySelector("#er-resume-btn");
      if (resBtn) resBtn.addEventListener("click", () => {
        roomState.paused = false;
        saveCurrentDraft();
        render(container, onExit);
      });

      const doSubmit = () => {
        const unanswered = qs.length - Object.keys(roomState.answers).length;
        if (unanswered > 0 && !confirm(`Còn ${unanswered} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài?`)) return;
        submitExam(container, onExit);
      };
      container.querySelector("#er-submit-btn").addEventListener("click", doSubmit);
      const sideSub = container.querySelector("#er-submit-side");
      if (sideSub) sideSub.addEventListener("click", doSubmit);

      container.querySelectorAll("[data-ans-q]").forEach((b) => b.addEventListener("click", () => {
        const qi = Number(b.dataset.ansQ), oi = Number(b.dataset.ansO);
        const q = qs[qi];
        if (instant && roomState.answers[qi] !== undefined) return;
        roomState.answers[qi] = oi;
        if (instant) {
          const ok = oi === q.correctIndex;
          if (!roomState.gradedIds[q.id]) {
            gamify().recordQuizAnswer(q.id, ok, oi, true);
            roomState.gradedIds[q.id] = true;
          } else {
            gamify().playTone(ok ? "correct" : "wrong");
          }
        } else {
          gamify().playTone("click");
        }
        saveCurrentDraft();
        const scrollY = window.scrollY;
        render(container, onExit);
        window.scrollTo(0, scrollY);
      }));
      container.querySelectorAll("[data-flag-q]").forEach((b) => b.addEventListener("click", () => {
        const qi = Number(b.dataset.flagQ);
        roomState.flagged[qi] = !roomState.flagged[qi];
        saveCurrentDraft();
        const scrollY = window.scrollY;
        render(container, onExit);
        window.scrollTo(0, scrollY);
      }));
      container.querySelectorAll("[data-jump-eq]").forEach((b) => b.addEventListener("click", () => {
        const target = document.getElementById("exam-q-" + b.dataset.jumpEq);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      }));
      return;
    }

    // PHASE 3: GRADING & DETAILED REVIEW
    const qs = roomState.questions;
    const isPreview = Object.keys(roomState.answers).length === 0 && roomState.saved;
    let correct = 0;
    const byCh = {};
    qs.forEach((q, idx) => {
      const ok = roomState.answers[idx] === q.correctIndex;
      if (ok) correct++;
      if (!byCh[q.chapterId]) byCh[q.chapterId] = { total: 0, ok: 0 };
      byCh[q.chapterId].total++;
      if (ok) byCh[q.chapterId].ok++;
    });
    const score10 = qs.length ? (correct / qs.length) * 10 : 0;
    const prefs = gamify().getPrefs();
    const letters = ["A", "B", "C", "D", "E"];
    const wrongIdsInExam = !isPreview
      ? qs.filter((q, idx) => roomState.answers[idx] !== q.correctIndex).map((q) => q.id)
      : [];
    const visibleItems = qs.map((q, idx) => ({ q, idx })).filter(({ q, idx }) => {
      if (roomState.reviewFilter === "wrong") return roomState.answers[idx] !== q.correctIndex;
      return true;
    });

    container.innerHTML = `
      <div style="max-width:1360px;margin:0 auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <button class="btn btn-ghost btn-sm" id="gr-back">${ico("arrowLeft", 15)} Danh sách đề thi</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${wrongIdsInExam.length ? `<button class="btn btn-primary btn-sm" id="gr-retry-wrong">${ico("alert", 14)} Làm lại ${wrongIdsInExam.length} câu sai</button>` : ""}
            <button class="btn btn-outline btn-sm" id="gr-retake">${ico("rotate", 14)} Làm lại đề này</button>
            <div class="seg-tabs">
              <button class="seg-tab ${roomState.reviewFilter === "all" ? "active" : ""}" data-rf="all">Tất cả (${qs.length})</button>
              ${!isPreview ? `<button class="seg-tab ${roomState.reviewFilter === "wrong" ? "active" : ""}" data-rf="wrong">Câu sai/bỏ (${qs.length - correct})</button>` : ""}
            </div>
          </div>
        </div>

        ${!isPreview ? `
          <div class="card" style="margin-bottom:18px;border-top:4px solid ${score10 >= 8 ? "var(--success)" : score10 >= 5 ? "var(--warning)" : "var(--danger)"};">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
              <div>
                <div class="tag ${score10 >= 8 ? "success" : score10 >= 5 ? "warning" : "danger"}" style="margin-bottom:6px;">Kết quả chấm tự động</div>
                <h2 style="margin:0;">${escHtml(exam.title)}</h2>
                <p class="muted-sm" style="margin:4px 0 0;">Thời gian làm: ${fmtMMSS(roomState.elapsedSec)} • Đúng <strong class="mono">${correct}/${qs.length}</strong> câu</p>
              </div>
              <div style="text-align:right;">
                <div class="mono" style="font-size:2.4rem;font-weight:800;line-height:1;color:${score10 >= 8 ? "var(--success)" : score10 >= 5 ? "var(--warning)" : "var(--danger)"};">${score10.toFixed(2)}</div>
                <div class="muted-sm mono" style="font-size:0.8rem;">/ 10.00 điểm</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
              ${Object.keys(byCh).sort().map((cid) => {
                const info = byCh[cid];
                const pct = Math.round((info.ok / info.total) * 100);
                return `<span class="tag ${pct >= 75 ? "success" : pct >= 50 ? "warning" : "danger"} mono">Ch.${cid}: ${info.ok}/${info.total} (${pct}%)</span>`;
              }).join("")}
            </div>
          </div>
        ` : `<h2 style="margin:0 0 14px;">Đáp án &amp; Giải thích chi tiết: ${escHtml(exam.title)}</h2>`}

        ${visibleItems.map(({ q, idx }) => {
          const chosen = roomState.answers[idx];
          const ok = chosen === q.correctIndex;
          return `
            <div class="mcq-q-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  <span class="tag mono ${isPreview ? "accent" : (ok ? "success" : "danger")}">Câu ${idx + 1}</span>
                  <span class="tag">Chương ${q.chapterId}</span>
                  ${prefs.showSourceBadges && q.source ? `<span class="gdh-source-chip">${escHtml(q.source)}</span>` : ""}
                </div>
                ${!isPreview ? `<span class="tag ${ok ? "success" : "danger"}">${ok ? "Đúng" : (chosen === undefined ? "Bỏ trống" : "Chọn sai " + letters[chosen])}</span>` : ""}
              </div>
              <div class="quiz-q-stem">${q.questionHtml}</div>
              <div>
                ${q.options.map((opt, oi) => {
                  const cls = oi === q.correctIndex ? "correct" : (oi === chosen && !ok ? "wrong" : "");
                  const optExp = q.optionExplanations ? q.optionExplanations[oi] : "";
                  const isRightOpt = oi === q.correctIndex;
                  const isWrongChosen = !isPreview && oi === chosen && !ok;
                  return `<div class="quiz-option ${cls} ${optExp ? "has-rationale" : ""}" style="cursor:default;"><span class="opt-key">${letters[oi]}</span><span class="opt-body"><span class="opt-text">${opt}</span>${isRightOpt && optExp ? `<span class="opt-status ok">${ico("check", 13)} Đáp án đúng</span>` : ""}${isWrongChosen && optExp ? `<span class="opt-status bad">${ico("x", 13)} Chưa đúng</span>` : ""}${optExp ? `<span class="opt-rationale">${optExp}</span>` : ""}</span></div>`;
                }).join("")}
              </div>
              <div class="callout callout-tip" style="margin:14px 0 0;padding:14px 18px;font-size:1rem;">
                <strong>Giải thích:</strong> ${q.explanationHtml}
                ${q.tip ? `<div style="margin-top:5px;"><strong>Mẹo nhớ:</strong> ${q.tip}</div>` : ""}
              </div>
              ${prefs.showDisputeNotes && q.disputeNote ? `<div class="gdh-dispute-box"><strong>Lưu ý đối chiếu:</strong> ${q.disputeNote}</div>` : ""}
              ${!isPreview && !ok && window.GDH_KNOWLEDGE ? window.GDH_KNOWLEDGE.renderReviewBoxHtml(q) : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.querySelector("#gr-back").addEventListener("click", () => { reset(false); onExit(); });
    container.querySelector("#gr-retake").addEventListener("click", () => start(container, exam, onExit, { fresh: true }));
    const retryWrongBtn = container.querySelector("#gr-retry-wrong");
    if (retryWrongBtn && wrongIdsInExam.length) {
      retryWrongBtn.addEventListener("click", () => {
        start(container, {
          id: "retry-exam-wrong-" + Date.now(),
          code: "Ôn Câu Sai",
          year: exam.code || "Tổng hợp",
          title: `Làm lại ${wrongIdsInExam.length} câu sai (${exam.code || exam.title})`,
          subtitle: "Tập trung gỡ lỗi các câu làm sai hoặc bỏ trống từ đề vừa thi",
          durationMin: Math.max(10, Math.min(45, Math.ceil(wrongIdsInExam.length * 1.2))),
          isCustomMock: true,
          questionIds: wrongIdsInExam
        }, onExit, { fresh: true });
      });
    }
    container.querySelectorAll("[data-rf]").forEach((b) => b.addEventListener("click", () => {
      roomState.reviewFilter = b.dataset.rf;
      render(container, onExit);
    }));
  }

  window.GDH_EXAM_ROOM = { start, reset, getDraft, getLatestCustomDraft, clearDraft, clearAllDrafts };
})();
