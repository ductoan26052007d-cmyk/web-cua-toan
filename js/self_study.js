/**
 * GDH Studio — Full-Page Focus Self-Study Engine ("Tự học")
 * 3-level flow matching Gauss Studio:
 *   1. Course Map (6 visual chapter cards)
 *   2. Chapter Path (Vertical bite-sized lesson nodes + Mẹo & Bẫy + Trắc nghiệm chương)
 *   3. Full-Page Focus Lesson Player (1. Bản chất -> 2. Sơ đồ & Trọng tâm -> 3. Ví dụ -> 4. Kiểm tra nhanh)
 */
(function () {
  "use strict";

  const SELF_STUDY_KEY = "gdh_studio_self_study_v1";
  function loadStudyProgress() {
    const merged = { stageBySec: {}, exStepsBySec: {}, checksBySec: {} };
    try {
      const raw = localStorage.getItem(SELF_STUDY_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === "object") {
          Object.assign(merged.stageBySec, p.stageBySec || {});
          Object.assign(merged.exStepsBySec, p.exStepsBySec || {});
          Object.assign(merged.checksBySec, p.checksBySec || {});
        }
      }
    } catch (e) {}
    try {
      if (window.GDH_GAMIFICATION && window.GDH_GAMIFICATION.getStudyProgress) {
        const g = window.GDH_GAMIFICATION.getStudyProgress();
        if (g && typeof g === "object") {
          Object.assign(merged.stageBySec, g.stageBySec || {});
          Object.assign(merged.exStepsBySec, g.exStepsBySec || {});
          Object.assign(merged.checksBySec, g.checksBySec || {});
        }
      }
    } catch (e) {}
    return merged;
  }
  const savedStudy = loadStudyProgress();

  const studyState = {
    screen: "map",       // "map" | "chapter" | "lesson" | "quick-read"
    showNoteForm: false,
    stageBySec: savedStudy.stageBySec,
    exStepsBySec: savedStudy.exStepsBySec,
    checksBySec: savedStudy.checksBySec
  };
  function saveStudyProgress() {
    const payload = {
      stageBySec: studyState.stageBySec,
      exStepsBySec: studyState.exStepsBySec,
      checksBySec: studyState.checksBySec
    };
    try {
      localStorage.setItem(SELF_STUDY_KEY, JSON.stringify(payload));
    } catch (e) {}
    try {
      if (window.GDH_GAMIFICATION && window.GDH_GAMIFICATION.saveStudyProgress) {
        window.GDH_GAMIFICATION.saveStudyProgress(payload);
      }
    } catch (e) {}
  }
  function clearStudyProgress() {
    studyState.stageBySec = {};
    studyState.exStepsBySec = {};
    studyState.checksBySec = {};
    try { localStorage.removeItem(SELF_STUDY_KEY); } catch (e) {}
    try {
      if (window.GDH_GAMIFICATION && window.GDH_GAMIFICATION.saveStudyProgress) {
        window.GDH_GAMIFICATION.saveStudyProgress({ stageBySec: {}, exStepsBySec: {}, checksBySec: {} });
      }
    } catch (e) {}
  }

  const CH_ICONS = {
    1: ["graduation", "#2563eb"],
    2: ["scale", "#7c3aed"],
    3: ["sitemap", "#0891b2"],
    4: ["users", "#059669"],
    5: ["barChart", "#d97706"],
    6: ["lightbulb", "#e11d48"]
  };

  const STAGE_NAMES = [
    "1. Hiểu bản chất",
    "2. Sơ đồ & Trọng tâm",
    "3. Ví dụ từng bước",
    "4. Kiểm tra nhanh"
  ];
  const STAGE_SHORT = ["1. Bản chất", "2. Sơ đồ", "3. Ví dụ", "4. Kiểm tra"];

  function data() { return window.GDH_DATA || {}; }
  function metaOf(secId) { return (data().selfStudy && data().selfStudy[secId]) || {}; }
  function gamify() { return window.GDH_GAMIFICATION; }
  function slidesApi() { return window.GDH_SLIDES; }
  function mindmapsApi() { return window.GDH_MINDMAPS; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* Fullscreen Slide Deck Lightbox (supports ← / → / ESC across a chapter's slides) */
  let activeDeckCleanup = null;
  function openSlideDeck(ch, startSecId) {
    if (!slidesApi()) return;
    const list = slidesApi().getAllSectionSlides(ch);
    if (!list.length) return;
    if (activeDeckCleanup) activeDeckCleanup();

    let idx = Math.max(0, list.findIndex((s) => s.secId === startSecId));
    const backdrop = document.createElement("div");
    backdrop.className = "slide-deck-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", `Trình chiếu slide ${ch.code}`);

    const renderDeck = () => {
      const cur = list[idx];
      backdrop.innerHTML = `
        <div class="slide-deck-top">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:${cur.color};color:#fff;font-size:0.78rem;font-weight:800;">${ch.code} • Slide ${cur.secId}</span>
            <span style="font-weight:700;font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${cur.title}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
            <span class="mono" style="font-size:0.84rem;opacity:0.82;">${idx + 1} / ${list.length}</span>
            <button class="slide-deck-btn" data-dk-close aria-label="Đóng trình chiếu">${ico("x", 16)} Đóng (ESC)</button>
          </div>
        </div>
        <div class="slide-deck-frame">
          ${cur.svg}
          <div class="slide-deck-caption"><strong>Ghi nhớ nhanh:</strong> ${cur.caption}</div>
        </div>
        <div class="slide-deck-controls">
          <button class="slide-deck-btn" data-dk-prev ${idx === 0 ? "disabled" : ""}>${ico("chevronLeft", 16)} Slide trước</button>
          <div class="slide-deck-dots">
            ${list.map((s, i) => `<button class="slide-deck-dot ${i === idx ? "active" : ""}" data-dk-go="${i}" title="Slide ${s.secId}: ${s.title}" aria-label="Slide ${s.secId}"></button>`).join("")}
          </div>
          <button class="slide-deck-btn" data-dk-next ${idx === list.length - 1 ? "disabled" : ""}>Slide sau ${ico("chevronRight", 16)}</button>
        </div>
      `;
      backdrop.querySelector("[data-dk-close]").addEventListener("click", close);
      const pv = backdrop.querySelector("[data-dk-prev]");
      if (pv) pv.addEventListener("click", () => { if (idx > 0) { idx--; renderDeck(); } });
      const nx = backdrop.querySelector("[data-dk-next]");
      if (nx) nx.addEventListener("click", () => { if (idx < list.length - 1) { idx++; renderDeck(); } });
      backdrop.querySelectorAll("[data-dk-go]").forEach((b) => b.addEventListener("click", () => {
        idx = Number(b.dataset.dkGo);
        renderDeck();
      }));
    };

    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft" && idx > 0) { idx--; renderDeck(); }
      else if (e.key === "ArrowRight" && idx < list.length - 1) { idx++; renderDeck(); }
    };
    const onBgClick = (e) => { if (e.target === backdrop) close(); };
    const close = () => {
      document.removeEventListener("keydown", onKey);
      backdrop.removeEventListener("click", onBgClick);
      backdrop.remove();
      activeDeckCleanup = null;
    };
    activeDeckCleanup = close;
    document.addEventListener("keydown", onKey);
    backdrop.addEventListener("click", onBgClick);
    document.body.appendChild(backdrop);
    renderDeck();
  }
  function isSecDone(secId) { return !!(gamify() && gamify().isSectionMastered(secId)); }
  function getStage(secId) { return studyState.stageBySec[secId] || 0; }
  function getCheckMap(secId) {
    if (!studyState.checksBySec[secId]) studyState.checksBySec[secId] = {};
    return studyState.checksBySec[secId];
  }
  function setScreen(sc) { studyState.screen = sc; }

  function renderStudio(container, opts) {
    const chapters = data().chapters || [];
    const bonusChapters = data().bonusChapters || [];
    const allChs = chapters.concat(bonusChapters);
    if (!container || !chapters.length) return;
    const ch = allChs.find((c) => c.id === opts.chapterId) || chapters[0];
    const screen = studyState.screen || "map";
    document.body.classList.toggle("lesson-focus-mode", screen === "lesson");

    if (screen === "map") renderCourseMap(container, chapters, opts);
    else if (screen === "chapter") renderChapterPath(container, ch, opts);
    else if (screen === "quick-read") renderQuickRead(container, ch, opts);
    else renderLessonPlayer(container, ch, opts);
  }

  function renderCourseMap(container, chapters, opts) {
    const st = gamify().getState();
    const coreSecIds = new Set(chapters.flatMap((c) => (c.sections || []).map((s) => s.id)));
    const totalSecs = coreSecIds.size;
    const doneTotal = (st.sectionsMastered || []).filter((id) => coreSecIds.has(id)).length;
    const bonusChapters = data().bonusChapters || [];

    container.innerHTML = `
      <div class="learn-map-wrap">
        <div class="learn-map-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <span class="tag accent mono">Chuẩn Giáo trình ĐHSP TP.HCM (NXB 2023 • 5 Chương)</span>
          </div>
          <h1>Tự học Giáo dục học (5 Chương Chính Thức)</h1>
          <p class="muted" style="font-size:1rem;">Bám sát 100% mục lục và nội dung chi tiết cuốn <em>Giáo dục học</em> (Trần Thị Hương chủ biên, 2023) • Đã nắm vững <strong class="mono">${doneTotal}/${totalSecs}</strong> chuyên đề</p>
        </div>
        <div class="course-grid-3">
          ${chapters.map((ch) => {
            const secs = ch.sections || [];
            const doneCnt = secs.filter((s) => isSecDone(s.id)).length;
            const isDone = st.chaptersRead.includes(ch.id) || (secs.length > 0 && doneCnt === secs.length);
            const pct = secs.length ? Math.round((doneCnt / secs.length) * 100) : 0;
            const [cIcon, cTint] = CH_ICONS[ch.id] || ["book", "#2563eb"];
            const thumbSvg = slidesApi() ? slidesApi().getChapterThumb(ch.id) : "";
            return `
              <button class="course-card ${thumbSvg ? "course-card-has-thumb" : ""}" data-open-ch="${ch.id}">
                ${thumbSvg ? `
                  <div class="course-thumb-wrap">
                    ${thumbSvg}
                    ${isDone ? `<span class="course-thumb-done">${ico("check", 14)}</span>` : ""}
                    <span class="course-thumb-badge">0${ch.id} • ${secs.length} slide</span>
                  </div>
                  <div class="course-card-body">
                    <div>
                      <div class="course-card-title">${ch.title}</div>
                      <div class="muted-sm" style="font-size:0.84rem;margin-top:4px;line-height:1.45;">${ch.subtitle}</div>
                    </div>
                    <div>
                      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:0.78rem;" class="muted-sm mono">
                        <span>${doneCnt}/${secs.length} bài nhỏ</span>
                        <span>${pct}%</span>
                      </div>
                      <div class="mini-progress-track" style="margin-top:6px;">
                        <div class="mini-progress-fill" style="width:${pct}%;background:${isDone ? "var(--success)" : cTint};"></div>
                      </div>
                    </div>
                  </div>
                ` : `
                  <div class="course-card-top">
                    <span class="course-card-ico" style="background:${isDone ? "var(--success-soft)" : cTint + "18"};color:${isDone ? "var(--success)" : cTint};">
                      ${isDone ? ico("check", 19) : ico(cIcon, 19)}
                    </span>
                    <span class="mono muted-sm" style="font-size:0.76rem;font-weight:700;">0${ch.id}</span>
                  </div>
                  <div>
                    <div class="course-card-title">${ch.title}</div>
                    <div class="muted-sm" style="font-size:0.8rem;margin-top:4px;line-height:1.4;">${ch.subtitle}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:0.75rem;" class="muted-sm mono">
                      <span>${doneCnt}/${secs.length} bài nhỏ</span>
                      <span>${pct}%</span>
                    </div>
                    <div class="mini-progress-track" style="margin-top:5px;">
                      <div class="mini-progress-fill" style="width:${pct}%;background:${isDone ? "var(--success)" : cTint};"></div>
                    </div>
                  </div>
                `}
              </button>
            `;
          }).join("")}
        </div>

        ${bonusChapters.length ? `
          <div class="bonus-appendix-section">
            ${bonusChapters.map((bch) => {
              const bSecs = bch.sections || [];
              const bDone = bSecs.filter((s) => isSecDone(s.id)).length;
              const bQuizzes = (data().quizzes && data().quizzes[bch.id]) || [];
              return `
                <div class="card bonus-appendix-card">
                  <div style="flex:1;min-width:260px;">
                    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
                      <span class="tag warning mono">Phụ lục tham khảo thêm • Ngoài 5 chương giáo trình 2023</span>
                      <span class="tag mono">${bSecs.length} mục tóm tắt • ${bQuizzes.length} câu hỏi đề cũ</span>
                    </div>
                    <h3 style="margin:0 0 4px;font-size:1.06rem;">${bch.title}</h3>
                    <p class="muted-sm" style="margin:0;line-height:1.52;">Giáo trình Giáo dục học 2023 chỉ gồm <strong>5 chương</strong> ở trên. Phần phụ lục này được tách riêng để bạn tra cứu khi làm gặp câu hỏi thuộc <em>bộ 101 câu &amp; 153 câu trắc nghiệm cũ</em> (Quá trình dạy học, PPDH cổ điển).</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;flex-shrink:0;">
                    <span class="muted-sm mono" style="font-size:0.8rem;">Đã xem ${bDone}/${bSecs.length}</span>
                    <button type="button" class="btn btn-outline btn-sm" data-open-ch="${bch.id}">${ico("book", 14)} Xem phụ lục đề cũ ${ico("chevronRight", 14)}</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : ""}
      </div>
    `;

    container.querySelectorAll("[data-open-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        studyState.screen = "chapter";
        opts.onSelectChapter(Number(btn.dataset.openCh));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderChapterPath(container, ch, opts) {
    const secs = ch.sections || [];
    const chQuizzes = (data().quizzes && data().quizzes[ch.id]) || [];
    const st = gamify().getState();
    const doneCnt = secs.filter((s) => isSecDone(s.id)).length;
    const quizSolved = chQuizzes.filter((q) => st.quizzesCorrectIds.includes(q.id)).length;
    const allDone = secs.length > 0 && doneCnt === secs.length;

    container.innerHTML = `
      <div class="learn-chapter-detail">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" id="lp-back-map">${ico("arrowLeft", 15)} Tất cả 5 chương giáo trình</button>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            ${slidesApi() ? `<button class="btn btn-primary btn-sm" id="lp-present-deck">${ico("presentation", 15)} Chiếu trọn bộ slide</button>` : ""}
            ${mindmapsApi() && mindmapsApi().has(ch.id) ? `<button class="btn btn-ghost btn-sm" id="lp-scroll-mm">${ico("gitBranch", 14)} Sơ đồ tư duy</button>` : ""}
            ${ch.relatedVisualizer ? `<button class="btn btn-ghost btn-sm" id="lp-open-lab">${ico("sitemap", 14)} Sơ đồ chương</button>` : ""}
            <button class="btn btn-ghost btn-sm" id="lp-quick-read">${ico("list", 14)} Đọc nhanh</button>
          </div>
        </div>
        <div style="margin-bottom:20px;">
          <div class="mono muted-sm" style="font-weight:700;font-size:0.82rem;margin-bottom:4px;">${ch.code} • ${doneCnt}/${secs.length} bài hoàn thành • ${ch.examWeight || ""}</div>
          <h1 style="font-size:1.95rem;letter-spacing:-0.03em;margin:0 0 8px;">${ch.title}</h1>
          <p class="muted" style="margin:0 0 12px;">${ch.overview}</p>
          <div class="mini-progress-track" style="height:6px;max-width:380px;">
            <div class="mini-progress-fill" style="width:${Math.round((doneCnt / Math.max(1, secs.length)) * 100)}%;background:${allDone ? "var(--success)" : "var(--accent)"};"></div>
          </div>
        </div>

        ${slidesApi() ? `
          <div class="card" style="padding:16px 18px;margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div style="font-weight:800;font-size:0.9rem;display:flex;align-items:center;gap:7px;">
                ${ico("presentation", 16)} Bộ Slide Giảng Bài ${ch.code} (${secs.length} slide trực quan)
              </div>
              <span class="muted-sm" style="font-size:0.8rem;">Bấm vào từng slide để chiếu lớn như trên lớp</span>
            </div>
            <div class="slide-strip-grid">
              ${slidesApi().getAllSectionSlides(ch).map((sl) => `
                <button class="slide-mini-card" data-open-slide="${sl.secId}" title="Chiếu Slide ${sl.secId}: ${sl.title}">
                  ${sl.svg}
                  <div class="slide-mini-lbl">${sl.secId} • ${sl.title}</div>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="learn-path-list">
          ${secs.map((sec, idx) => {
            const done = isSecDone(sec.id);
            const meta = metaOf(sec.id);
            return `
              <button class="learn-path-node ${done ? "done" : ""}" data-start-sec="${idx}">
                <span class="learn-path-num">${done ? ico("check", 17) : sec.id}</span>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:700;font-size:1.03rem;margin-bottom:3px;">${sec.title.replace(/^\d+\.\d+\.\s*/, "")}</div>
                  <div class="muted-sm" style="font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${meta.goal || "4 chặng tương tác • +15 XP"}</div>
                </div>
                <span class="tag ${done ? "success" : "accent"}">${done ? "Đã nắm" : "Vào học"}</span>
              </button>
            `;
          }).join("")}

          <div class="grid-2" style="gap:12px;margin-top:8px;">
            <button class="learn-path-node" id="lp-go-mindset" style="padding:16px 18px;">
              <span class="learn-path-num" style="background:var(--warning-soft);color:var(--warning);">${ico("lightbulb", 17)}</span>
              <div style="flex:1;min-width:0;">
                <div style="font-weight:700;font-size:0.96rem;">Mẹo nhớ &amp; Bẫy thi</div>
                <div class="muted-sm" style="font-size:0.82rem;">Tránh mất điểm oan</div>
              </div>
              <span class="muted">${ico("chevronRight", 16)}</span>
            </button>
            <button class="learn-path-node" id="lp-go-quiz" style="padding:16px 18px;${allDone ? "border-color:var(--accent);" : ""}">
              <span class="learn-path-num" style="background:var(--accent-soft);color:var(--accent);">${ico("target", 17)}</span>
              <div style="flex:1;min-width:0;">
                <div style="font-weight:700;font-size:0.96rem;">Trắc nghiệm ${ch.code}</div>
                <div class="muted-sm mono" style="font-size:0.82rem;">${quizSolved}/${chQuizzes.length} câu đúng</div>
              </div>
              <span class="muted">${ico("chevronRight", 16)}</span>
            </button>
          </div>
        </div>

        ${(() => {
          const chNotes = (gamify() && gamify().getNotesByChapter) ? gamify().getNotesByChapter(ch.id) : [];
          return `
            <div class="card" style="margin-top:20px;padding:16px 18px;border-left:4px solid var(--accent);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span style="color:var(--accent);display:inline-flex;">${ico("fileText", 16)}</span>
                  <strong style="font-size:0.94rem;">Sổ tay Ghi chú ${ch.code} (${chNotes.length})</strong>
                </div>
                <button type="button" class="btn btn-soft btn-sm" id="lp-toggle-note-form">${ico("plus", 13)} ${studyState.showNoteForm ? "Đóng khung nhập" : "Thêm ghi chú nhanh"}</button>
              </div>
              ${studyState.showNoteForm ? `
                <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-color);display:flex;flex-direction:column;gap:8px;">
                  <input type="text" id="lp-note-title" class="form-input" placeholder="Tiêu đề ngắn (vd: Lời thầy cô dặn trọng tâm ${ch.code})..." />
                  <textarea id="lp-note-body" class="gdh-textarea" style="min-height:66px;" placeholder="Nhập nội dung cần nhớ cho ${ch.code}..."></textarea>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" class="btn btn-primary btn-sm" id="lp-save-note">${ico("check", 13)} Lưu vào ${ch.code}</button>
                  </div>
                </div>
              ` : ""}
              ${chNotes.length ? `
                <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
                  ${chNotes.map((n) => `
                    <div class="card-subtle" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                      <div style="flex:1;min-width:0;white-space:pre-wrap;"><strong style="font-size:0.88rem;color:var(--accent);">${escHtml(n.title)}</strong><div style="font-size:0.88rem;margin-top:3px;line-height:1.5;">${escHtml(n.body)}</div></div>
                      <button type="button" class="btn btn-ghost btn-sm" data-del-chnote="${escHtml(n.id)}" style="color:var(--danger);padding:3px 6px;" title="Xóa ghi chú">${ico("trash", 14)}</button>
                    </div>
                  `).join("")}
                </div>
              ` : (!studyState.showNoteForm ? `<p class="muted-sm" style="margin:8px 0 0;font-size:0.82rem;">Ghi lại các lưu ý giảng viên nhấn mạnh trên lớp hoặc mẹo riêng của bạn ngay tại chương này.</p>` : "")}
            </div>
          `;
        })()}

        ${mindmapsApi() && mindmapsApi().has(ch.id) ? `<div id="lp-mindmap-slot" style="margin-top:26px;"></div>` : ""}
      </div>
    `;

    const mmSlot = container.querySelector("#lp-mindmap-slot");
    if (mmSlot && mindmapsApi()) {
      mindmapsApi().mount(mmSlot, ch.id, { title: `Sơ đồ tư duy tổng kết ${ch.code}: ${ch.title}` });
    }
    const scrollMm = container.querySelector("#lp-scroll-mm");
    if (scrollMm && mmSlot) {
      scrollMm.addEventListener("click", () => mmSlot.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
    container.querySelector("#lp-back-map").addEventListener("click", () => { studyState.screen = "map"; opts.rerender(); });
    const pdBtn = container.querySelector("#lp-present-deck");
    if (pdBtn) pdBtn.addEventListener("click", () => openSlideDeck(ch, secs[0] && secs[0].id));
    container.querySelectorAll("[data-open-slide]").forEach((btn) => {
      btn.addEventListener("click", () => openSlideDeck(ch, btn.dataset.openSlide));
    });
    const labBtn = container.querySelector("#lp-open-lab");
    if (labBtn) labBtn.addEventListener("click", () => opts.onOpenLab(ch.relatedVisualizer));
    container.querySelector("#lp-quick-read").addEventListener("click", () => {
      studyState.screen = "quick-read";
      opts.rerender();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    container.querySelectorAll("[data-start-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        studyState.screen = "lesson";
        opts.onSelectSection(Number(btn.dataset.startSec));
        window.scrollTo(0, 0);
      });
    });
    container.querySelector("#lp-go-mindset").addEventListener("click", () => opts.onGoSubTab("mindset"));
    container.querySelector("#lp-go-quiz").addEventListener("click", () => opts.onGoSubTab("quiz"));

    const togNote = container.querySelector("#lp-toggle-note-form");
    if (togNote) togNote.addEventListener("click", () => {
      studyState.showNoteForm = !studyState.showNoteForm;
      opts.rerender();
    });
    const saveNoteBtn = container.querySelector("#lp-save-note");
    if (saveNoteBtn) saveNoteBtn.addEventListener("click", () => {
      const title = (container.querySelector("#lp-note-title").value || "").trim() || `Ghi chú ${ch.code}`;
      const body = (container.querySelector("#lp-note-body").value || "").trim();
      if (!body) {
        gamify().showToast("Hãy nhập nội dung ghi chú!", "warning", "alert");
        return;
      }
      gamify().saveCustomNote({ chapterId: ch.id, title, body });
      studyState.showNoteForm = false;
      gamify().showToast(`Đã lưu ghi chú vào ${ch.code}!`, "success", "checkCircle");
      opts.rerender();
    });
    container.querySelectorAll("[data-del-chnote]").forEach((b) => b.addEventListener("click", () => {
      if (confirm("Xóa ghi chú này?")) {
        gamify().deleteCustomNote(b.dataset.delChnote);
        opts.rerender();
      }
    }));
  }

  function renderQuickRead(container, ch, opts) {
    const secs = ch.sections || [];
    container.innerHTML = `
      <div style="width:100%;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" id="qr-back">${ico("arrowLeft", 15)} Quay lại ${ch.code}</button>
          <button class="btn btn-primary btn-sm" id="qr-quiz">${ico("target", 14)} Luyện trắc nghiệm chương</button>
        </div>
        <h1 style="font-size:1.85rem;margin:0 0 4px;">Đọc nhanh trọn ${ch.code}: ${ch.title}</h1>
        <p class="muted" style="margin:0 0 18px;font-size:1.02rem;">${ch.subtitle}</p>
        <div class="quick-read-grid">
          ${secs.map((sec) => {
            const sl = slidesApi() ? slidesApi().getLessonSlide(sec.id) : null;
            return `
              <article class="card" style="padding:20px 22px;">
                <h3 style="margin:0 0 10px;color:var(--accent);font-size:1.2rem;">${sec.title}</h3>
                ${sl ? `<div class="slide-compact" data-qr-slide="${sec.id}" title="Bấm để phóng to Slide ${sec.id}">${sl.svg}</div>` : ""}
                <div class="editorial-prose">${sec.contentHtml}</div>
                ${(sec.concepts && sec.concepts.length) ? `
                  <div class="concept-grid">
                    ${sec.concepts.map((c) => `<div class="concept-plaque"><div class="concept-plaque-title">${c.title}</div><div class="concept-plaque-body">${c.body}</div></div>`).join("")}
                  </div>
                ` : ""}
              </article>
            `;
          }).join("")}
        </div>
        ${mindmapsApi() && mindmapsApi().has(ch.id) ? `<div id="qr-mindmap-slot" style="margin-top:24px;"></div>` : ""}
      </div>
    `;
    const qrMm = container.querySelector("#qr-mindmap-slot");
    if (qrMm && mindmapsApi()) {
      mindmapsApi().mount(qrMm, ch.id, { title: `Sơ đồ tư duy tổng kết ${ch.code}: ${ch.title}` });
    }
    container.querySelectorAll("[data-qr-slide]").forEach((el) => {
      el.addEventListener("click", () => openSlideDeck(ch, el.dataset.qrSlide));
    });
    container.querySelector("#qr-back").addEventListener("click", () => { studyState.screen = "chapter"; opts.rerender(); });
    container.querySelector("#qr-quiz").addEventListener("click", () => opts.onGoSubTab("quiz"));
  }

  function renderLessonPlayer(container, ch, opts) {
    const secs = ch.sections || [];
    const curIdx = Math.min(Math.max(0, Number(opts.secIdx) || 0), secs.length - 1);
    const sec = secs[curIdx];
    if (gamify() && gamify().recordLastActivity) {
      gamify().recordLastActivity({
        type: "lesson",
        label: `Mục ${sec.id}: ${sec.title.replace(/^\d+\.\d+\.\s*/, "")}`,
        sublabel: `${ch.code}: ${ch.shortTitle || ch.title}`,
        routeView: "theory",
        routeOpts: { chapterId: ch.id, theorySubTab: "lessons", selfStudyScreen: "lesson", sectionIdx: curIdx }
      });
    }
    const meta = metaOf(sec.id);
    const stage = getStage(sec.id);
    const secMastered = isSecDone(sec.id);
    const allSecIds = secs.map((s) => s.id);
    const exSteps = sec.workedExample ? (sec.workedExample.steps || []) : [];
    const revSteps = studyState.exStepsBySec[sec.id] !== undefined ? studyState.exStepsBySec[sec.id] : 1;
    const checks = meta.checks || [];
    const cMap = getCheckMap(sec.id);
    const curSlide = slidesApi() ? slidesApi().getLessonSlide(sec.id) : null;

    container.innerHTML = `
      <div class="focus-lesson-shell">
        <header class="focus-lesson-header">
          <div class="focus-header-inner">
            <div class="focus-header-left">
              <button class="focus-exit-btn" id="ply-back-ch" title="Quay lại danh sách bài">
                ${ico("arrowLeft", 16)} <span>${ch.code}</span>
              </button>
            </div>
            <div class="focus-stepper" role="tablist" aria-label="Tiến độ bài học">
              ${STAGE_SHORT.map((lbl, i) => `
                <button class="focus-step-btn ${stage === i ? "active" : ""} ${stage > i || secMastered ? "done" : ""}" data-ply-stage="${i}">
                  <span class="focus-step-bar"></span>
                  <span class="focus-step-lbl">${lbl}</span>
                </button>
              `).join("")}
            </div>
            <div class="focus-header-right">
              <span class="tag accent mono" style="font-size:0.8rem;padding:4px 10px;">Mục ${sec.id}</span>
              ${opts.onOpenTables ? `<button class="btn btn-ghost btn-sm" id="ply-open-ref" title="Mở sổ tay tra cứu nhanh">${ico("table", 17)}</button>` : ""}
            </div>
          </div>
        </header>

        <main class="focus-lesson-body">
          <div class="focus-stage-wrap">
            <div class="focus-kicker">
              <span>Mục ${sec.id} • ${STAGE_NAMES[stage]}</span>
              ${secMastered ? `<span class="tag success" style="font-size:0.78rem;">${ico("check", 13)} Đã nắm vững</span>` : ""}
            </div>
            <h1 class="focus-title">${sec.title.replace(/^\d+\.\d+\.\s*/, "")}</h1>

            ${stage === 0 ? `
              ${curSlide ? `
                <section class="slide-projector" aria-label="Slide giảng bài trực quan mục ${sec.id}">
                  <div class="slide-projector-bar">
                    <div class="slide-projector-meta">
                      <span class="slide-projector-dot" style="background:${curSlide.color};"></span>
                      <span>Slide minh họa ${curSlide.secId}: ${curSlide.title}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <button class="btn btn-primary btn-sm" id="ply-open-deck" title="Chiếu slide toàn màn hình (← → chuyển slide)">${ico("maximize", 14)} Chiếu toàn màn hình</button>
                    </div>
                  </div>
                  <div class="slide-projector-stage" id="ply-slide-stage" title="Bấm để chiếu slide toàn màn hình">
                    ${curSlide.svg}
                  </div>
                  <div class="slide-projector-caption">
                    <span><strong>Chốt bằng hình:</strong> ${curSlide.caption}</span>
                    <span class="mono muted-sm" style="flex-shrink:0;font-size:0.78rem;">${curIdx + 1}/${secs.length} • ${ch.code}</span>
                  </div>
                </section>
              ` : ""}
              ${(meta.intuition || (meta.takeaways && meta.takeaways.length)) ? `
                <div class="focus-stage-split">
                  <div class="learn-surface">
                    <div class="editorial-prose">${sec.contentHtml}</div>
                  </div>
                  <aside class="focus-stage-side">
                    ${meta.intuition ? `<div class="callout callout-tip" style="margin:0;"><div class="callout-title">${ico("lightbulb", 16)} Hình dung dễ nhớ</div><div>${meta.intuition}</div></div>` : ""}
                    ${(meta.takeaways && meta.takeaways.length) ? `
                      <div class="card" style="padding:18px 20px;border-left:4px solid var(--accent);">
                        <div style="font-weight:800;font-size:0.88rem;color:var(--accent);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:10px;">Chốt nhanh cần nhớ</div>
                        <ul style="margin:0;padding-left:18px;font-size:1rem;line-height:1.65;">
                          ${meta.takeaways.map((t) => `<li style="margin-bottom:6px;">${t}</li>`).join("")}
                        </ul>
                      </div>
                    ` : ""}
                  </aside>
                </div>
              ` : `
                <div class="learn-surface">
                  <div class="editorial-prose">${sec.contentHtml}</div>
                </div>
              `}
            ` : ""}

            ${stage === 1 ? `
              <div class="learn-surface">
                ${(sec.concepts && sec.concepts.length) ? `
                  <div class="concept-grid" style="margin-top:0;margin-bottom:18px;">
                    ${sec.concepts.map((c) => `
                      <div class="concept-plaque">
                        <div class="concept-plaque-title">${c.title}</div>
                        <div class="concept-plaque-body">${c.body}</div>
                      </div>
                    `).join("")}
                  </div>
                ` : ""}
                <div id="ply-inline-diagram"></div>
              </div>
            ` : ""}

            ${stage === 2 ? `
              <div class="learn-surface">
                ${sec.workedExample ? `
                    <div class="focus-problem-box" style="margin-bottom:14px;">
                    <div class="tag accent" style="margin-bottom:8px;">Ví dụ minh họa</div>
                    <h3 style="margin:0 0 8px;font-size:1.25rem;">${sec.workedExample.title}</h3>
                    <p style="margin:0;font-size:1.08rem;line-height:1.65;">${sec.workedExample.problem}</p>
                  </div>
                  <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
                    ${exSteps.slice(0, revSteps).map((s, i) => `
                      <div class="card-subtle" style="padding:14px 18px;display:flex;gap:12px;align-items:flex-start;">
                        <span class="step-flow-num">${i + 1}</span>
                        <div style="font-size:1.04rem;line-height:1.6;">${s}</div>
                      </div>
                    `).join("")}
                  </div>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
                    ${revSteps < exSteps.length
                      ? `<button class="btn btn-primary btn-sm" id="ply-next-step">Hiện bước ${revSteps + 1}/${exSteps.length} ${ico("chevronDown", 15)}</button>`
                      : `<div class="callout callout-tip" style="margin:0;flex:1;"><strong>Kết luận:</strong> ${sec.workedExample.answer}</div>`}
                    ${revSteps < exSteps.length ? `<button class="btn btn-ghost btn-sm" id="ply-all-steps">Hiện toàn bộ</button>` : ""}
                  </div>
                ` : `<p class="muted">Chưa có ví dụ riêng cho mục này.</p>`}
              </div>
            ` : ""}

            ${stage === 3 ? `
              <div class="learn-surface">
                <p class="muted" style="margin:0 0 16px;">Trả lời câu hỏi nhanh để xác nhận nắm vững mục ${sec.id} (+15 XP hoàn thành bài nhỏ).</p>
                ${checks.map((ck, ci) => {
                  const stAns = cMap[ci];
                  const answered = !!stAns;
                  return `
                    <div class="card-subtle" style="padding:18px 20px;margin-bottom:14px;">
                      <div style="font-weight:700;font-size:1.08rem;margin-bottom:12px;line-height:1.5;">Câu ${ci + 1}: ${ck.q}</div>
                      ${ck.opts.map((opt, oi) => {
                        let cls = "";
                        if (answered) {
                          if (oi === ck.ans) cls = "correct";
                          else if (oi === stAns.chosen) cls = "wrong";
                        }
                        return `
                          <button class="quiz-option ${cls}" data-ck-q="${ci}" data-ck-o="${oi}" ${answered ? "disabled" : ""}>
                            <span class="opt-key">${["A", "B", "C", "D"][oi]}</span>
                            <span style="flex:1;">${opt}</span>
                          </button>
                        `;
                      }).join("")}
                      ${answered ? `<div class="callout ${stAns.ok ? "callout-tip" : "callout-warn"}" style="margin:10px 0 0;padding:10px 13px;"><strong>${stAns.ok ? "Chính xác!" : "Chưa đúng:"}</strong> ${ck.exp}</div>` : ""}
                    </div>
                  `;
                }).join("")}
                ${!secMastered ? `<button class="btn btn-success" id="ply-mark-done">${ico("checkCircle", 16)} Đánh dấu đã nắm vững Mục ${sec.id} (+15 XP)</button>` : `<div class="callout callout-tip" style="margin:0;">${ico("checkCircle", 15)} Bạn đã hoàn thành Mục ${sec.id}!</div>`}
              </div>
              ${curIdx === secs.length - 1 && mindmapsApi() && mindmapsApi().has(ch.id) ? `<div id="ply-mindmap-slot" style="margin-top:20px;"></div>` : ""}
            ` : ""}
          </div>
        </main>

        <footer class="focus-lesson-footer">
          <div class="focus-footer-inner">
            ${stage > 0
              ? `<button class="btn btn-ghost" id="ply-prev">${ico("chevronLeft", 17)} Bước trước</button>`
              : `<button class="btn btn-ghost" id="ply-back-list">${ico("chevronLeft", 17)} Danh sách bài</button>`}
            ${stage < 3
              ? `<button class="btn btn-primary" id="ply-next">${STAGE_NAMES[stage + 1]} ${ico("arrowRight", 16)}</button>`
              : (curIdx < secs.length - 1
                ? `<button class="btn btn-primary" id="ply-next-sec">Bài tiếp: Mục ${secs[curIdx + 1].id} ${ico("arrowRight", 16)}</button>`
                : `<div style="display:flex;gap:8px;flex-wrap:wrap;">
                     ${mindmapsApi() && mindmapsApi().has(ch.id) ? `<button class="btn btn-ghost" id="ply-open-mm">${ico("gitBranch", 15)} Phóng to Sơ đồ tư duy</button>` : ""}
                     <button class="btn btn-primary" id="ply-finish-ch">${ico("target", 16)} Làm Trắc nghiệm ${ch.code}</button>
                   </div>`)}
          </div>
        </footer>
      </div>
    `;

    // Bind inline chapter mind map at end of the final lesson
    const plyMmSlot = container.querySelector("#ply-mindmap-slot");
    if (plyMmSlot && mindmapsApi()) {
      mindmapsApi().mount(plyMmSlot, ch.id, { title: `Sơ đồ tư duy tổng kết ${ch.code}: ${ch.title}` });
    }
    const plyOpenMm = container.querySelector("#ply-open-mm");
    if (plyOpenMm && mindmapsApi()) {
      plyOpenMm.addEventListener("click", () => mindmapsApi().openModal(ch.id, `Sơ đồ tư duy tổng kết ${ch.code}: ${ch.title}`));
    }
    // Bind inline diagram on Stage 1
    if (stage === 1 && window.GDH_DIAGRAMS) {
      window.GDH_DIAGRAMS.renderInline(container.querySelector("#ply-inline-diagram"), meta.diagramId || ch.relatedVisualizer || "elements");
    }
    const openDeckBtn = container.querySelector("#ply-open-deck");
    if (openDeckBtn) openDeckBtn.addEventListener("click", () => openSlideDeck(ch, sec.id));
    const slideStageEl = container.querySelector("#ply-slide-stage");
    if (slideStageEl) slideStageEl.addEventListener("click", () => openSlideDeck(ch, sec.id));

    const backToChapter = () => {
      document.body.classList.remove("lesson-focus-mode");
      studyState.screen = "chapter";
      opts.rerender();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    container.querySelector("#ply-back-ch").addEventListener("click", backToChapter);
    const bl = container.querySelector("#ply-back-list");
    if (bl) bl.addEventListener("click", backToChapter);
    const refBtn = container.querySelector("#ply-open-ref");
    if (refBtn) refBtn.addEventListener("click", () => opts.onOpenTables());

    container.querySelectorAll("[data-ply-stage]").forEach((b) => b.addEventListener("click", () => {
      studyState.stageBySec[sec.id] = Number(b.dataset.plyStage);
      saveStudyProgress();
      opts.rerender();
      window.scrollTo(0, 0);
    }));
    const prev = container.querySelector("#ply-prev");
    if (prev) prev.addEventListener("click", () => { studyState.stageBySec[sec.id] = stage - 1; saveStudyProgress(); opts.rerender(); window.scrollTo(0, 0); });
    const next = container.querySelector("#ply-next");
    if (next) next.addEventListener("click", () => { studyState.stageBySec[sec.id] = stage + 1; saveStudyProgress(); opts.rerender(); window.scrollTo(0, 0); });

    const ns = container.querySelector("#ply-next-step");
    if (ns) ns.addEventListener("click", () => { studyState.exStepsBySec[sec.id] = revSteps + 1; saveStudyProgress(); opts.rerender(); });
    const as = container.querySelector("#ply-all-steps");
    if (as) as.addEventListener("click", () => { studyState.exStepsBySec[sec.id] = exSteps.length; saveStudyProgress(); opts.rerender(); });

    container.querySelectorAll("[data-ck-q]").forEach((b) => b.addEventListener("click", () => {
      const qi = Number(b.dataset.ckQ), oi = Number(b.dataset.ckO);
      const ok = oi === checks[qi].ans;
      cMap[qi] = { chosen: oi, ok };
      saveStudyProgress();
      gamify().playTone(ok ? "correct" : "wrong");
      if (checks.every((_, idx) => cMap[idx] && cMap[idx].ok)) {
        gamify().recordSectionMastered(sec.id, allSecIds, ch.id);
      }
      opts.rerender();
    }));

    const md = container.querySelector("#ply-mark-done");
    if (md) md.addEventListener("click", () => {
      gamify().recordSectionMastered(sec.id, allSecIds, ch.id);
      opts.rerender();
    });
    const nextSec = container.querySelector("#ply-next-sec");
    if (nextSec) nextSec.addEventListener("click", () => {
      gamify().recordSectionMastered(sec.id, allSecIds, ch.id);
      opts.onSelectSection(curIdx + 1);
      window.scrollTo(0, 0);
    });
    const finishCh = container.querySelector("#ply-finish-ch");
    if (finishCh) finishCh.addEventListener("click", () => {
      gamify().recordSectionMastered(sec.id, allSecIds, ch.id);
      document.body.classList.remove("lesson-focus-mode");
      opts.onGoSubTab("quiz");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.GDH_SELF_STUDY = { renderStudio, setScreen, getScreen: () => studyState.screen, clearStudyProgress };
})();
