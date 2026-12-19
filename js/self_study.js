/**
 * GDH Studio — Full-Page Focus Self-Study Engine ("Tự học")
 * 3-level flow matching Gauss Studio:
 *   1. Course Map (6 visual chapter cards)
 *   2. Chapter Path (Vertical bite-sized lesson nodes + Mẹo & Bẫy + Trắc nghiệm chương)
 *   3. Full-Page Focus Lesson Player (1. Bản chất -> 2. Sơ đồ & Trọng tâm -> 3. Ví dụ -> 4. Kiểm tra nhanh)
 */
(function () {
  "use strict";

  const studyState = {
    screen: "map",       // "map" | "chapter" | "lesson" | "quick-read"
    stageBySec: {},
    exStepsBySec: {},
    checksBySec: {}
  };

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
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function isSecDone(secId) { return !!(gamify() && gamify().isSectionMastered(secId)); }
  function getStage(secId) { return studyState.stageBySec[secId] || 0; }
  function getCheckMap(secId) {
    if (!studyState.checksBySec[secId]) studyState.checksBySec[secId] = {};
    return studyState.checksBySec[secId];
  }
  function setScreen(sc) { studyState.screen = sc; }

  function renderStudio(container, opts) {
    const chapters = data().chapters || [];
    if (!container || !chapters.length) return;
    const ch = chapters.find((c) => c.id === opts.chapterId) || chapters[0];
    const screen = studyState.screen || "map";
    document.body.classList.toggle("lesson-focus-mode", screen === "lesson");

    if (screen === "map") renderCourseMap(container, chapters, opts);
    else if (screen === "chapter") renderChapterPath(container, ch, opts);
    else if (screen === "quick-read") renderQuickRead(container, ch, opts);
    else renderLessonPlayer(container, ch, opts);
  }

  function renderCourseMap(container, chapters, opts) {
    const st = gamify().getState();
    const totalSecs = chapters.reduce((a, c) => a + (c.sections || []).length, 0);
    const doneTotal = (st.sectionsMastered || []).length;

    container.innerHTML = `
      <div class="learn-map-wrap">
        <div class="learn-map-head">
          <h1>Tự học Giáo dục học</h1>
          <p class="muted" style="font-size:1rem;">Chọn một chương để học tương tác 4 chặng • Đã nắm vững <strong class="mono">${doneTotal}/${totalSecs}</strong> bài nhỏ</p>
        </div>
        <div class="course-grid-3">
          ${chapters.map((ch) => {
            const secs = ch.sections || [];
            const doneCnt = secs.filter((s) => isSecDone(s.id)).length;
            const isDone = st.chaptersRead.includes(ch.id) || (secs.length > 0 && doneCnt === secs.length);
            const pct = secs.length ? Math.round((doneCnt / secs.length) * 100) : 0;
            const [cIcon, cTint] = CH_ICONS[ch.id] || ["book", "#2563eb"];
            return `
              <button class="course-card" data-open-ch="${ch.id}">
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
              </button>
            `;
          }).join("")}
        </div>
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
          <button class="btn btn-ghost btn-sm" id="lp-back-map">${ico("arrowLeft", 15)} Tất cả 6 chương</button>
          <div style="display:flex;gap:8px;align-items:center;">
            ${ch.relatedVisualizer ? `<button class="btn btn-ghost btn-sm" id="lp-open-lab">${ico("sitemap", 14)} Sơ đồ chương</button>` : ""}
            <button class="btn btn-ghost btn-sm" id="lp-quick-read">${ico("list", 14)} Đọc nhanh</button>
          </div>
        </div>
        <div style="margin-bottom:24px;">
          <div class="mono muted-sm" style="font-weight:700;font-size:0.82rem;margin-bottom:4px;">${ch.code} • ${doneCnt}/${secs.length} bài hoàn thành • ${ch.examWeight || ""}</div>
          <h1 style="font-size:1.95rem;letter-spacing:-0.03em;margin:0 0 8px;">${ch.title}</h1>
          <p class="muted" style="margin:0 0 12px;">${ch.overview}</p>
          <div class="mini-progress-track" style="height:6px;max-width:380px;">
            <div class="mini-progress-fill" style="width:${Math.round((doneCnt / Math.max(1, secs.length)) * 100)}%;background:${allDone ? "var(--success)" : "var(--accent)"};"></div>
          </div>
        </div>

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
      </div>
    `;

    container.querySelector("#lp-back-map").addEventListener("click", () => { studyState.screen = "map"; opts.rerender(); });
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
          ${secs.map((sec) => `
            <article class="card" style="padding:20px 22px;">
              <h3 style="margin:0 0 10px;color:var(--accent);font-size:1.2rem;">${sec.title}</h3>
              <div class="editorial-prose">${sec.contentHtml}</div>
              ${(sec.concepts && sec.concepts.length) ? `
                <div class="concept-grid">
                  ${sec.concepts.map((c) => `<div class="concept-plaque"><div class="concept-plaque-title">${c.title}</div><div class="concept-plaque-body">${c.body}</div></div>`).join("")}
                </div>
              ` : ""}
            </article>
          `).join("")}
        </div>
      </div>
    `;
    container.querySelector("#qr-back").addEventListener("click", () => { studyState.screen = "chapter"; opts.rerender(); });
    container.querySelector("#qr-quiz").addEventListener("click", () => opts.onGoSubTab("quiz"));
  }

  function renderLessonPlayer(container, ch, opts) {
    const secs = ch.sections || [];
    const curIdx = Math.min(Math.max(0, Number(opts.secIdx) || 0), secs.length - 1);
    const sec = secs[curIdx];
    const meta = metaOf(sec.id);
    const stage = getStage(sec.id);
    const secMastered = isSecDone(sec.id);
    const allSecIds = secs.map((s) => s.id);
    const exSteps = sec.workedExample ? (sec.workedExample.steps || []) : [];
    const revSteps = studyState.exStepsBySec[sec.id] !== undefined ? studyState.exStepsBySec[sec.id] : 1;
    const checks = meta.checks || [];
    const cMap = getCheckMap(sec.id);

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
                : `<button class="btn btn-primary" id="ply-finish-ch">${ico("target", 16)} Làm Trắc nghiệm ${ch.code}</button>`)}
          </div>
        </footer>
      </div>
    `;

    // Bind inline diagram on Stage 1
    if (stage === 1 && window.GDH_DIAGRAMS) {
      window.GDH_DIAGRAMS.renderInline(container.querySelector("#ply-inline-diagram"), meta.diagramId || ch.relatedVisualizer || "elements");
    }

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
      opts.rerender();
      window.scrollTo(0, 0);
    }));
    const prev = container.querySelector("#ply-prev");
    if (prev) prev.addEventListener("click", () => { studyState.stageBySec[sec.id] = stage - 1; opts.rerender(); window.scrollTo(0, 0); });
    const next = container.querySelector("#ply-next");
    if (next) next.addEventListener("click", () => { studyState.stageBySec[sec.id] = stage + 1; opts.rerender(); window.scrollTo(0, 0); });

    const ns = container.querySelector("#ply-next-step");
    if (ns) ns.addEventListener("click", () => { studyState.exStepsBySec[sec.id] = revSteps + 1; opts.rerender(); });
    const as = container.querySelector("#ply-all-steps");
    if (as) as.addEventListener("click", () => { studyState.exStepsBySec[sec.id] = exSteps.length; opts.rerender(); });

    container.querySelectorAll("[data-ck-q]").forEach((b) => b.addEventListener("click", () => {
      const qi = Number(b.dataset.ckQ), oi = Number(b.dataset.ckO);
      const ok = oi === checks[qi].ans;
      cMap[qi] = { chosen: oi, ok };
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

  window.GDH_SELF_STUDY = { renderStudio, setScreen, getScreen: () => studyState.screen };
})();
