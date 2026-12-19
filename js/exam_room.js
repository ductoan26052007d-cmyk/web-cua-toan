/**
 * GDH Studio — Authentic Distraction-Free MCQ Exam Hall (Phòng Thi Trắc Nghiệm HCMUE)
 * 3 Phases:
 *   1. briefing — Sealed Exam Envelope (time, shuffle option, instant feedback toggle)
 *   2. taking   — Full-page Exam Room (A4 masthead, live timer, flag question, bubble grid)
 *   3. grading  — Instant Auto-Grading Scoreboard, per-chapter breakdown & review
 */
(function () {
  "use strict";

  const roomState = {
    activeExam: null,
    phase: "briefing",        // "briefing" | "taking" | "grading"
    questions: [],            // resolved question objects (optionally shuffled)
    durationMin: 45,
    remainingSec: 45 * 60,
    elapsedSec: 0,
    timerId: null,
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

  function stopTimer() {
    if (roomState.timerId) { clearInterval(roomState.timerId); roomState.timerId = null; }
  }

  function reset() {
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
        const pairs = q.options.map((text, idx) => ({ text, isRight: idx === q.correctIndex }));
        const sh = shuffleArr(pairs);
        return Object.assign({}, q, {
          options: sh.map((p) => p.text),
          correctIndex: sh.findIndex((p) => p.isRight)
        });
      });
    }
    return qs;
  }

  function start(container, exam, onExit) {
    roomState.activeExam = exam;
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
    roomState.paused = false;
    roomState.reviewFilter = "all";
    render(container, onExit);
  }

  function startTimer(container, onExit) {
    stopTimer();
    roomState.timerId = setInterval(() => {
      if (roomState.paused || roomState.phase !== "taking") return;
      roomState.remainingSec--;
      roomState.elapsedSec++;
      const el = document.getElementById("gdh-exam-timer");
      if (el) {
        el.textContent = fmtMMSS(roomState.remainingSec);
        el.style.color = roomState.remainingSec <= 300 ? "var(--danger)" : "var(--text-primary)";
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
        <div style="max-width:860px;margin:8px auto;">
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
                  ${[15, 25, 30, 45, 60].map((m) => `<option value="${m}" ${m === roomState.durationMin ? "selected" : ""}>${m} phút</option>`).join("")}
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
                ? `<strong>Chế độ chấm ngay:</strong> Chọn đáp án câu nào sẽ <strong>biết đúng/sai, hiện giải thích &amp; mẹo nhớ liền</strong> (không cần nộp bài trước). Có thể chuyển sang chế độ thi thật bất kỳ lúc nào.`
                : `<strong>Chế độ thi thật:</strong> Không hiện đáp án trong lúc làm bài. Có thể gắn cờ xem lại những câu chưa chắc. Nộp bài hệ thống tự chấm thang 10, phân tích theo chương và đưa câu sai vào <strong>Sổ lỗi sai</strong>.`}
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
                Đã làm ${answeredCnt}/${qs.length} câu${instant ? ` • <strong style="color:var(--success);">Đúng ${liveCorrect}</strong> / <strong style="color:var(--danger);">Sai ${answeredCnt - liveCorrect}</strong>` : " • ĐHSP TP.HCM"}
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
              <button class="btn btn-primary btn-sm" id="er-submit-btn">${ico("checkCircle", 14)} Nộp bài</button>
              <button class="btn btn-ghost btn-sm" id="er-exit-btn">${ico("x", 15)}</button>
            </div>
          </div>

          ${roomState.paused ? `
            <div class="card" style="text-align:center;padding:56px 24px;">
              <h2>Đang tạm dừng bài thi</h2>
              <p class="muted" style="margin-bottom:18px;">Đồng hồ đã dừng. Nhấn tiếp tục khi bạn sẵn sàng quay lại.</p>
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
                      <div style="font-size:1.08rem;font-weight:600;line-height:1.6;margin-bottom:14px;">${q.questionHtml}</div>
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
                          return `
                            <button class="quiz-option ${cls}" data-ans-q="${idx}" data-ans-o="${oIdx}" style="${btnStyle}" ${showInstant ? "disabled" : ""}>
                              <span class="opt-key" style="${keyStyle}">${letters[oIdx]}</span>
                              <span style="flex:1;">${opt}</span>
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
        if (confirm("Thoát khỏi phòng thi? Tiến độ bài đang làm sẽ không được lưu.")) { reset(); onExit(); }
      });
      container.querySelector("#er-toggle-instant").addEventListener("click", () => {
        roomState.instantFeedback = !roomState.instantFeedback;
        gamify().updatePrefs({ defaultInstantFeedback: roomState.instantFeedback });
        // If turning ON instant feedback mid-exam, mark already-answered questions graded smoothly
        if (roomState.instantFeedback) {
          qs.forEach((q, idx) => {
            const c = roomState.answers[idx];
            if (c !== undefined && !roomState.gradedIds[q.id]) {
              gamify().recordQuizAnswer(q.id, c === q.correctIndex, c, true);
              roomState.gradedIds[q.id] = true;
            }
          });
        }
        gamify().showToast(
          roomState.instantFeedback ? "Đã bật chấm ngay từng câu!" : "Đã chuyển sang chế độ thi thật (nộp mới chấm).",
          roomState.instantFeedback ? "success" : "",
          "zap"
        );
        const scrollY = window.scrollY;
        render(container, onExit);
        window.scrollTo(0, scrollY);
      });
      container.querySelector("#er-pause-btn").addEventListener("click", () => { roomState.paused = !roomState.paused; render(container, onExit); });
      const resBtn = container.querySelector("#er-resume-btn");
      if (resBtn) resBtn.addEventListener("click", () => { roomState.paused = false; render(container, onExit); });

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
        const scrollY = window.scrollY;
        render(container, onExit);
        window.scrollTo(0, scrollY);
      }));
      container.querySelectorAll("[data-flag-q]").forEach((b) => b.addEventListener("click", () => {
        const qi = Number(b.dataset.flagQ);
        roomState.flagged[qi] = !roomState.flagged[qi];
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
    const visibleItems = qs.map((q, idx) => ({ q, idx })).filter(({ q, idx }) => {
      if (roomState.reviewFilter === "wrong") return roomState.answers[idx] !== q.correctIndex;
      return true;
    });

    container.innerHTML = `
      <div style="max-width:1280px;margin:0 auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <button class="btn btn-ghost btn-sm" id="gr-back">${ico("arrowLeft", 15)} Danh sách đề thi</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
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
              <div style="font-weight:600;font-size:0.99rem;line-height:1.58;margin-bottom:12px;">${q.questionHtml}</div>
              <div>
                ${q.options.map((opt, oi) => {
                  const cls = oi === q.correctIndex ? "correct" : (oi === chosen && !ok ? "wrong" : "");
                  return `<div class="quiz-option ${cls}" style="cursor:default;"><span class="opt-key">${letters[oi]}</span><span style="flex:1;">${opt}</span></div>`;
                }).join("")}
              </div>
              <div class="callout callout-tip" style="margin:10px 0 0;padding:11px 14px;font-size:0.88rem;">
                <strong>Giải thích:</strong> ${q.explanationHtml}
                ${q.tip ? `<div style="margin-top:5px;"><strong>Mẹo nhớ:</strong> ${q.tip}</div>` : ""}
              </div>
              ${prefs.showDisputeNotes && q.disputeNote ? `<div class="gdh-dispute-box"><strong>Lưu ý đối chiếu:</strong> ${q.disputeNote}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.querySelector("#gr-back").addEventListener("click", () => { reset(); onExit(); });
    container.querySelector("#gr-retake").addEventListener("click", () => start(container, exam, onExit));
    container.querySelectorAll("[data-rf]").forEach((b) => b.addEventListener("click", () => {
      roomState.reviewFilter = b.dataset.rf;
      render(container, onExit);
    }));
  }

  window.GDH_EXAM_ROOM = { start, reset };
})();
