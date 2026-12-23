/**
 * GDH Studio — Exam Mastery Suite
 * 1. 6-Chapter Competency Hexagon Radar SVG Analytics
 * 2. Automatic Mistake Notebook + 6-Chapter Quick Diagnostic
 * 3. Custom Mock Exam Builder (choose chapters, question count, time, disputed filter)
 * 4. Printable Compact A4 Cheat Sheet (Law updates, Ratios, Comparisons, Quotes)
 */
(function () {
  "use strict";

  const mState = {
    mistakeSubTab: "quiz",       // "quiz" | "diagnostic"
    mistakeScope: "all",         // "all" | "unfixed" | "fixed" | "starred"
    mistakeChapter: "all",       // "all" | "1".."6"
    mistakeSort: "unfixedFirst", // "unfixedFirst" | "mostWrong" | "recent" | "chapter"
    mistakeMode: "practice",     // "practice" | "list"
    mistakeIdx: 0,
    mistakeActiveQId: null,
    mistakeAnswered: null,
    diagActive: false,
    diagQuestions: [],
    diagIdx: 0,
    diagAnswers: {},
    diagShowResult: false,
    mockCount: 30,
    mockDuration: 30,
    mockChapters: { 1: true, 2: true, 3: true, 4: true, 5: true, 6: false },
    mockOnlyDisputed: false,
    mockOnlyTraps: false,
    mockOnlyExpanded: false,
    mockOnlyTeacherFocus: false,
    mockOnlyWrongHistory: false,
    mockOnlyBookmarked: false,
    cheatChapters: { 1: true, 2: true, 3: true, 4: true, 5: true },
    cheatShowRatios: true,
    cheatShowLaws: true,
    cheatShowQuotes: true
  };

  function data() { return window.GDH_DATA || {}; }
  function gamify() { return window.GDH_GAMIFICATION; }
  function knowledge() { return window.GDH_KNOWLEDGE; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function stripHtml(s) { return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }
  function getAllQuizzes() {
    const map = data().quizzes || {};
    const out = [];
    Object.keys(map).forEach((k) => (map[k] || []).forEach((q) => out.push(q)));
    return out;
  }

  function computeAnalytics() {
    const st = gamify().getState();
    const chapters = data().chapters || [];
    const sits = data().situations || [];
    const fcs = data().flashcards || [];
    const wrongMap = st.wrongQuizMap || {};

    const stats = chapters.map((ch) => {
      const secs = ch.sections || [];
      const masteredSecs = secs.filter((s) => st.sectionsMastered.includes(s.id)).length;
      const readScore = st.chaptersRead.includes(ch.id) ? 30 : (secs.length ? Math.round((masteredSecs / secs.length) * 30) : 0);

      const chQs = (data().quizzes && data().quizzes[ch.id]) || [];
      const okCnt = chQs.filter((q) => st.quizzesCorrectIds.includes(q.id)).length;
      const wrongCnt = chQs.filter((q) => !!wrongMap[q.id]).length;
      const quizScore = chQs.length ? Math.round((okCnt / chQs.length) * 45) : 0;

      const chSits = sits.filter((x) => x.chapterId === ch.id);
      const sitDone = chSits.filter((x) => st.situationsCompleted.includes(x.id)).length;
      const sitScore = chSits.length ? Math.round((sitDone / chSits.length) * 15) : 0;

      const chFc = fcs.filter((f) => f.chapterId === ch.id);
      const fcDone = chFc.filter((f) => st.flashcardsMastered.includes(f.id)).length;
      const fcScore = chFc.length ? Math.round((fcDone / chFc.length) * 10) : 0;

      const rawPct = Math.min(100, readScore + quizScore + sitScore + fcScore);
      const pct = Math.max(0, rawPct - Math.min(15, wrongCnt * 4));
      return { id: ch.id, shortLabel: "Ch." + ch.id, title: ch.shortTitle || ch.title, pct, okCnt, totalQ: chQs.length, wrongCnt };
    });

    const avgPct = stats.length ? Math.round(stats.reduce((a, b) => a + b.pct, 0) / stats.length) : 0;
    const weakest = stats.slice().sort((a, b) => (b.wrongCnt !== a.wrongCnt ? b.wrongCnt - a.wrongCnt : a.pct - b.pct)).slice(0, 2);

    // Pinpoint exact weak sections (Mục X.Y) from wrong history + unmastered sections
    const byId = data().quizById || {};
    const histMap = gamify().getWrongHistoryMap ? gamify().getWrongHistoryMap() : {};
    const secIssues = {};
    if (knowledge()) {
      const errIds = new Set([...Object.keys(histMap), ...Object.keys(wrongMap)]);
      errIds.forEach((qid) => {
        const q = byId[qid];
        if (!q) return;
        const loc = knowledge().resolveSection(q);
        if (!loc) return;
        const sid = loc.sec.id;
        if (!secIssues[sid]) {
          secIssues[sid] = {
            secId: sid,
            chId: loc.ch.id,
            secIdx: loc.secIdx,
            title: loc.sec.title.replace(/^\d+\.\d+\.\s*/, ""),
            unfixedCnt: 0,
            totalWrongHits: 0
          };
        }
        if (wrongMap[qid]) secIssues[sid].unfixedCnt++;
        const h = histMap[qid];
        secIssues[sid].totalWrongHits += (h ? h.count || 1 : 1);
      });
    }
    let weakestSections = Object.values(secIssues)
      .sort((a, b) => (b.unfixedCnt - a.unfixedCnt) || (b.totalWrongHits - a.totalWrongHits))
      .slice(0, 3);

    if (weakestSections.length < 3) {
      chapters.forEach((ch) => {
        (ch.sections || []).forEach((s, sIdx) => {
          if (weakestSections.length >= 3) return;
          if (st.sectionsMastered.includes(s.id)) return;
          if (weakestSections.some((x) => x.secId === s.id)) return;
          weakestSections.push({
            secId: s.id,
            chId: ch.id,
            secIdx: sIdx,
            title: s.title.replace(/^\d+\.\d+\.\s*/, ""),
            unfixedCnt: 0,
            totalWrongHits: 0,
            unmastered: true
          });
        });
      });
    }

    return { stats, avgPct, weakest, weakestSections, totalWrong: Object.keys(wrongMap).length };
  }

  function chTitleLabel(cid) {
    return Number(cid) === 6 ? "Phụ lục Đề cũ" : `Chương ${cid}`;
  }

  function buildRadarSvg(stats) {
    const size = 264, cx = 132, cy = 132, maxR = 88, n = stats.length || 5;
    const pt = (i, f) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return { x: cx + Math.cos(a) * maxR * f, y: cy + Math.sin(a) * maxR * f };
    };
    const poly = (f) => stats.map((_, i) => { const p = pt(i, f); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ");
    const dataPoly = stats.map((s, i) => { const p = pt(i, Math.max(0.08, s.pct / 100)); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ");
    return `
      <svg viewBox="0 0 ${size} ${size}" style="width:100%;max-width:264px;display:block;margin:0 auto;" aria-label="Biểu đồ năng lực 5 chương">
        ${[0.25, 0.5, 0.75, 1].map((r) => `<polygon points="${poly(r)}" fill="none" stroke="var(--border-strong)" stroke-width="1"/>`).join("")}
        ${stats.map((_, i) => { const p = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="var(--border-color)" stroke-width="1"/>`; }).join("")}
        <polygon points="${dataPoly}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>
        ${stats.map((s, i) => {
          const p = pt(i, Math.max(0.08, s.pct / 100));
          const lp = pt(i, 1.24);
          return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6" fill="var(--accent)"/>
                  <text x="${lp.x.toFixed(1)}" y="${(lp.y + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)" font-family="var(--font-mono)">${s.shortLabel} (${s.pct}%)</text>`;
        }).join("")}
      </svg>
    `;
  }

  function renderRadarCard(container) {
    if (!container) return;
    const { stats, avgPct, weakest, totalWrong } = computeAnalytics();
    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">Radar Năng lực 5 Chương</h3>
            <p class="muted-sm" style="margin:2px 0 0;">Trung bình: <strong class="mono">${avgPct}%</strong> • Lỗi chưa gỡ: <strong class="mono" style="color:var(--danger);">${totalWrong}</strong></p>
          </div>
          <span class="tag accent mono">5 chương</span>
        </div>
        ${buildRadarSvg(stats)}
        <div style="margin-top:12px;display:flex;flex-direction:column;gap:6px;">
          ${weakest.map((w) => `
            <button class="home-tool-link" data-radar-ch="${w.id}" style="padding:9px 12px;">
              <span class="tag danger mono">Ưu tiên Ch.${w.id}</span>
              <span style="flex:1;font-size:0.84rem;text-align:left;">${escHtml(w.title)}</span>
              <span class="muted-sm mono">${w.okCnt}/${w.totalQ}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    container.querySelectorAll("[data-radar-ch]").forEach((b) => b.addEventListener("click", () => {
      if (window.GDH_NAVIGATE) window.GDH_NAVIGATE("theory", { chapterId: Number(b.dataset.radarCh), selfStudyScreen: "chapter" });
    }));
  }

  function renderExamHistoryCard(container) {
    if (!container) return;
    const st = gamify().getState();
    const hist = (st.mockExamsHistory || []).slice(0, 10);
    const exams = data().exams || [];
    if (!hist.length) {
      container.innerHTML = `
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <h3 style="margin:0;font-size:1.05rem;">${ico("trendingUp", 16)} Lịch sử Điểm Phòng Thi</h3>
              <span class="tag mono">0 lượt thi</span>
            </div>
            <p class="muted-sm" style="margin:0;line-height:1.5;">Chưa có bài thi nào được nộp. Hãy thử sức với 1 trong 14 bộ đề hoặc tạo đề tùy chỉnh để theo dõi biểu đồ tiến bộ thang điểm 10!</p>
          </div>
          <div>
            <button class="btn btn-soft btn-sm" id="eh-go-exams">${ico("exam", 14)} Mở Phòng thi ngay</button>
          </div>
        </div>
      `;
      const btn = container.querySelector("#eh-go-exams");
      if (btn) btn.addEventListener("click", () => window.GDH_NAVIGATE && window.GDH_NAVIGATE("exams"));
      return;
    }

    const chronological = hist.slice().reverse();
    const avgScore = (hist.reduce((a, b) => a + Number(b.score10 || 0), 0) / hist.length).toFixed(2);
    const bestScore = Math.max(...hist.map((x) => Number(x.score10 || 0))).toFixed(2);
    const w = 360, h = 116, padX = 24, padY = 18;
    const plotW = w - padX * 2, plotH = h - padY * 2;
    const pts = chronological.map((item, i) => {
      const x = chronological.length === 1 ? w / 2 : padX + (i / (chronological.length - 1)) * plotW;
      const y = padY + plotH - (Math.max(0, Math.min(10, Number(item.score10 || 0))) / 10) * plotH;
      return { x, y, item };
    });
    const linePts = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const areaPts = `${pts[0].x.toFixed(1)},${(padY + plotH).toFixed(1)} ${linePts} ${pts[pts.length - 1].x.toFixed(1)},${(padY + plotH).toFixed(1)}`;

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <h3 style="margin:0;font-size:1.05rem;">${ico("trendingUp", 16)} Lịch sử Điểm Phòng Thi</h3>
            <p class="muted-sm" style="margin:2px 0 0;">TB ${hist.length} đề gần nhất: <strong class="mono" style="color:var(--accent);">${avgScore}đ</strong> • Cao nhất: <strong class="mono" style="color:var(--success);">${bestScore}đ</strong></p>
          </div>
          <span class="tag accent mono">${st.mockExamsHistory.length} lượt</span>
        </div>
        <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;max-height:126px;display:block;background:var(--bg-subtle);border-radius:12px;" aria-label="Biểu đồ điểm 10 lần thi gần nhất">
          ${[2.5, 5, 7.5, 10].map((val) => {
            const gy = padY + plotH - (val / 10) * plotH;
            return `<line x1="${padX}" y1="${gy.toFixed(1)}" x2="${w - padX}" y2="${gy.toFixed(1)}" stroke="var(--border-color)" stroke-dasharray="3 3" stroke-width="1"/>
                    <text x="6" y="${(gy + 3).toFixed(1)}" font-size="8.5" fill="var(--text-muted)" font-family="var(--font-mono)">${val}</text>`;
          }).join("")}
          ${pts.length > 1 ? `<polygon points="${areaPts}" fill="var(--accent-soft)" opacity="0.7"/>` : ""}
          ${pts.length > 1 ? `<polyline points="${linePts}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
          ${pts.map((p) => {
            const sc = Number(p.item.score10 || 0);
            const col = sc >= 8 ? "var(--success)" : sc >= 5 ? "var(--accent)" : "var(--danger)";
            return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.2" fill="${col}" stroke="var(--bg-surface)" stroke-width="1.5"/>
                    <text x="${p.x.toFixed(1)}" y="${Math.max(11, p.y - 6).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--text-primary)" font-family="var(--font-mono)">${sc.toFixed(1)}</text>`;
          }).join("")}
        </svg>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:5px;">
          ${hist.slice(0, 3).map((item) => {
            const found = exams.find((e) => e.id === item.examId);
            const label = found
              ? `${found.code}: ${found.title}`
              : String(item.examId).startsWith("teacher-rand")
                ? "Đề Ngẫu Nhiên 50 Câu Chuẩn Ma Trận Cô Dặn"
                : (String(item.examId).startsWith("retry") ? "Đề ôn lại câu từng sai" : "Đề thi thử tùy chỉnh");
            const sc = Number(item.score10 || 0);
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 10px;border-radius:9px;background:var(--bg-subtle);font-size:0.81rem;">
                <span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;">${escHtml(label)}</span>
                <span class="muted-sm mono">${item.correctCount}/${item.totalCount}</span>
                <span class="tag ${sc >= 8 ? "success" : sc >= 5 ? "warning" : "danger"} mono">${sc.toFixed(2)}đ</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function buildWrongHistoryItems() {
    const st = gamify().getState();
    const byId = data().quizById || {};
    const histMap = gamify().getWrongHistoryMap ? gamify().getWrongHistoryMap() : {};
    const wrongNow = st.wrongQuizMap || {};
    const idSet = new Set([...Object.keys(histMap), ...Object.keys(wrongNow)]);
    const items = [];
    idSet.forEach((id) => {
      const q = byId[id];
      if (!q) return;
      const h = histMap[id] || {};
      const w = wrongNow[id];
      const status = w ? "unfixed" : (h.status || "fixed");
      items.push({
        q,
        meta: {
          count: Math.max(h.count || 0, w ? w.count || 1 : 0, 1),
          status,
          lastWrongAt: h.lastWrongAt || (w && w.at) || "",
          fixedCount: h.fixedCount || 0,
          lastFixedAt: h.lastFixedAt || ""
        },
        loc: knowledge() ? knowledge().resolveSection(q) : null
      });
    });
    return items;
  }

  function buildBookmarkedItems() {
    const byId = data().quizById || {};
    const ids = gamify().getBookmarkedQuizIds ? gamify().getBookmarkedQuizIds() : [];
    const st = gamify().getState();
    const wrongNow = st.wrongQuizMap || {};
    const histMap = gamify().getWrongHistoryMap ? gamify().getWrongHistoryMap() : {};
    return ids.map((id) => {
      const q = byId[id];
      if (!q) return null;
      const h = histMap[id] || {};
      const w = wrongNow[id];
      return {
        q,
        isBookmarkedOnly: !h.count && !w,
        meta: {
          count: Math.max(h.count || 0, w ? w.count || 1 : 0),
          status: w ? "unfixed" : (h.count ? "fixed" : "starred"),
          lastWrongAt: h.lastWrongAt || (w && w.at) || ""
        },
        loc: knowledge() ? knowledge().resolveSection(q) : null
      };
    }).filter(Boolean);
  }

  function renderMistakeNotebook(container) {
    const st = gamify().getState();
    const allItems = buildWrongHistoryItems();
    const starredItems = buildBookmarkedItems();
    const unfixedItems = allItems.filter((x) => x.meta.status === "unfixed");
    const fixedItems = allItems.filter((x) => x.meta.status !== "unfixed");

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
        <div class="seg-tabs">
          <button class="seg-tab ${mState.mistakeSubTab === "quiz" ? "active" : ""}" data-mtab="quiz">${ico("alert", 14)} Câu từng sai &amp; Đã lưu (${allItems.length + (starredItems.filter((x) => x.isBookmarkedOnly).length)})</button>
          <button class="seg-tab ${mState.mistakeSubTab === "diagnostic" ? "active" : ""}" data-mtab="diagnostic">${ico("target", 14)} Chẩn đoán nhanh 5 chương</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag danger mono">Chưa gỡ: ${unfixedItems.length}</span>
          <span class="tag success mono">Đã gỡ: ${fixedItems.length}</span>
          <span class="tag warning mono">${ico("starFill", 11)} Đã lưu: ${starredItems.length}</span>
        </div>
      </div>
      <div id="mistake-body"></div>
    `;
    container.querySelectorAll("[data-mtab]").forEach((b) => b.addEventListener("click", () => {
      mState.mistakeSubTab = b.dataset.mtab;
      mState.mistakeAnswered = null;
      mState.mistakeActiveQId = null;
      renderMistakeNotebook(container);
    }));

    const body = container.querySelector("#mistake-body");
    if (mState.mistakeSubTab === "diagnostic") {
      renderDiagnostic(body, container);
      return;
    }

    if (!allItems.length && !starredItems.length) {
      body.innerHTML = `
        <div class="card" style="text-align:center;padding:42px 24px;max-width:640px;margin:0 auto;">
          <div style="color:var(--success);margin-bottom:10px;">${ico("checkCircle", 42)}</div>
          <h3>Chưa có câu từng làm sai hoặc đánh dấu Sao!</h3>
          <p class="muted" style="margin:6px 0 18px;">Mỗi khi trả lời sai hoặc bấm nút <strong>Lưu sao</strong> ở bất kỳ câu hỏi nào, câu hỏi sẽ tự động gom vào đây (kèm đúng mục kiến thức để xem lại và làm lại bất cứ lúc nào).</p>
          <button class="btn btn-primary btn-sm" id="go-diag-btn">${ico("target", 14)} Chạy Chẩn đoán nhanh 10 câu (5 chương)</button>
        </div>
      `;
      body.querySelector("#go-diag-btn").addEventListener("click", () => { mState.mistakeSubTab = "diagnostic"; renderMistakeNotebook(container); });
      return;
    }

    if (!allItems.length && starredItems.length && mState.mistakeScope !== "starred") {
      mState.mistakeScope = "starred";
    }

    // Apply scope, chapter, and sort filters
    const sourceList = mState.mistakeScope === "starred" ? starredItems : allItems;
    let filtered = sourceList.filter((x) => {
      if (mState.mistakeScope === "unfixed" && x.meta.status !== "unfixed") return false;
      if (mState.mistakeScope === "fixed" && x.meta.status === "unfixed") return false;
      if (mState.mistakeChapter !== "all" && String(x.q.chapterId) !== String(mState.mistakeChapter)) return false;
      return true;
    });

    filtered = filtered.slice().sort((a, b) => {
      if (mState.mistakeSort === "mostWrong") {
        return (b.meta.count - a.meta.count) || String(b.meta.lastWrongAt).localeCompare(String(a.meta.lastWrongAt));
      }
      if (mState.mistakeSort === "recent") {
        return String(b.meta.lastWrongAt).localeCompare(String(a.meta.lastWrongAt));
      }
      if (mState.mistakeSort === "chapter") {
        const secA = a.loc ? a.loc.sec.id : String(a.q.chapterId);
        const secB = b.loc ? b.loc.sec.id : String(b.q.chapterId);
        return (a.q.chapterId - b.q.chapterId) || secA.localeCompare(secB);
      }
      // default: unfixedFirst
      const sa = a.meta.status === "unfixed" ? 0 : 1;
      const sb = b.meta.status === "unfixed" ? 0 : 1;
      if (sa !== sb) return sa - sb;
      return (b.meta.count - a.meta.count) || String(b.meta.lastWrongAt).localeCompare(String(a.meta.lastWrongAt));
    });

    const toolbarHtml = `
      <div class="card" style="margin-bottom:16px;padding:16px 20px;border-left:4px solid var(--danger);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
          <div class="seg-tabs">
            <button class="seg-tab ${mState.mistakeScope === "all" ? "active" : ""}" data-mscope="all">Tất cả từng sai (${allItems.length})</button>
            <button class="seg-tab ${mState.mistakeScope === "unfixed" ? "active" : ""}" data-mscope="unfixed">Chưa gỡ (${unfixedItems.length})</button>
            <button class="seg-tab ${mState.mistakeScope === "fixed" ? "active" : ""}" data-mscope="fixed">Đã gỡ (${fixedItems.length})</button>
            <button class="seg-tab ${mState.mistakeScope === "starred" ? "active" : ""}" data-mscope="starred">${ico("starFill", 12)} Đã lưu sao (${starredItems.length})</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <div class="seg-tabs">
              <button class="seg-tab ${mState.mistakeMode === "practice" ? "active" : ""}" data-mmode="practice">${ico("play", 13)} Luyện từng câu</button>
              <button class="seg-tab ${mState.mistakeMode === "list" ? "active" : ""}" data-mmode="list">${ico("layers", 13)} Danh sách (${filtered.length})</button>
            </div>
            <button class="btn btn-primary btn-sm" id="mk-launch-exam" ${!filtered.length ? "disabled style='opacity:0.45;'" : ""}>${ico("exam", 14)} Vào Phòng thi làm lại bộ này (${filtered.length} câu)</button>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <label style="font-size:0.84rem;font-weight:600;display:inline-flex;align-items:center;gap:6px;">
            Chương:
            <select id="mk-ch-filter" class="form-input" style="width:auto;padding:5px 10px;">
              <option value="all" ${mState.mistakeChapter === "all" ? "selected" : ""}>Tất cả (5 chương + Phụ lục)</option>
              ${[1, 2, 3, 4, 5, 6].map((cid) => {
                const cnt = sourceList.filter((x) => Number(x.q.chapterId) === cid).length;
                return `<option value="${cid}" ${String(mState.mistakeChapter) === String(cid) ? "selected" : ""}>${chTitleLabel(cid)} (${cnt} câu)</option>`;
              }).join("")}
            </select>
          </label>
          <label style="font-size:0.84rem;font-weight:600;display:inline-flex;align-items:center;gap:6px;">
            Sắp xếp:
            <select id="mk-sort" class="form-input" style="width:auto;padding:5px 10px;">
              <option value="unfixedFirst" ${mState.mistakeSort === "unfixedFirst" ? "selected" : ""}>Chưa gỡ lên đầu</option>
              <option value="mostWrong" ${mState.mistakeSort === "mostWrong" ? "selected" : ""}>Sai nhiều lần nhất</option>
              <option value="recent" ${mState.mistakeSort === "recent" ? "selected" : ""}>Mới sai gần nhất</option>
              <option value="chapter" ${mState.mistakeSort === "chapter" ? "selected" : ""}>Theo Chương &amp; Mục</option>
            </select>
          </label>
          <span class="muted-sm" style="margin-left:auto;font-size:0.82rem;">Câu đã gỡ vẫn được lưu tại mục <strong>Tất cả từng sai</strong> để bạn ôn lại trước ngày thi.</span>
        </div>
      </div>
    `;

    // Keep the just-answered question visible even if fixing it moved it out of "unfixed" scope
    const lockedPool = mState.mistakeScope === "starred" ? starredItems : allItems;
    const lockedItem = (mState.mistakeMode === "practice" && mState.mistakeAnswered && mState.mistakeAnswered.qId)
      ? lockedPool.find((x) => x.q.id === mState.mistakeAnswered.qId)
      : null;

    if (!filtered.length && !lockedItem) {
      body.innerHTML = toolbarHtml + `
        <div class="card" style="text-align:center;padding:34px 24px;max-width:600px;margin:0 auto;">
          <div style="color:var(--success);margin-bottom:8px;">${ico("checkCircle", 34)}</div>
          <h3 style="margin:0 0 6px;">Không còn câu nào khớp bộ lọc này!</h3>
          <p class="muted" style="margin:0 0 14px;">Bạn có thể chuyển sang tab <strong>Tất cả từng sai (${allItems.length})</strong> hoặc bỏ lọc chương để tiếp tục ôn lại toàn bộ.</p>
          <button class="btn btn-outline btn-sm" id="mk-reset-filter">Xem tất cả ${allItems.length} câu từng sai</button>
        </div>
      `;
      bindMistakeToolbar(body, container, filtered);
      const rf = body.querySelector("#mk-reset-filter");
      if (rf) rf.addEventListener("click", () => {
        mState.mistakeScope = "all";
        mState.mistakeChapter = "all";
        mState.mistakeAnswered = null;
        mState.mistakeActiveQId = null;
        renderMistakeNotebook(container);
      });
      return;
    }

    if (mState.mistakeMode === "list") {
      body.innerHTML = toolbarHtml + `
        <div style="max-width:1320px;margin:0 auto;">
          ${filtered.map((item, idx) => {
            const q = item.q;
            const loc = item.loc;
            const isUnfixed = item.meta.status === "unfixed";
            const isStarOnly = item.meta.status === "starred";
            const cleanSecTitle = loc ? loc.sec.title.replace(/^\d+\.\d+\.\s*/, "") : "";
            return `
              <div class="wrong-list-item ${isUnfixed ? "unfixed" : "fixed"}">
                <div style="flex:1;min-width:260px;">
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
                    <span class="tag mono">#${idx + 1}</span>
                    <span class="tag ${isUnfixed ? "danger" : isStarOnly ? "warning" : "success"} mono">${isStarOnly ? "Đã lưu sao" : `${isUnfixed ? "Chưa gỡ" : "Đã gỡ"} • Sai ${item.meta.count} lần`}</span>
                    <span class="tag">${chTitleLabel(q.chapterId)}</span>
                    ${loc ? `<span class="tag accent">Mục ${escHtml(loc.sec.id)}: ${escHtml(cleanSecTitle)}</span>` : ""}
                  </div>
                  <div style="font-size:1.02rem;font-weight:600;line-height:1.5;color:var(--text-primary);">${escHtml(stripHtml(q.questionHtml))}</div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;flex-shrink:0;">
                  ${knowledge() && knowledge().renderBookmarkBtnHtml ? knowledge().renderBookmarkBtnHtml(q.id, true) : ""}
                  ${loc ? `<button type="button" class="btn btn-soft btn-sm" data-peek-ch="${loc.ch.id}" data-peek-sec="${escHtml(loc.sec.id)}">${ico("eye", 13)} Kiến thức ${escHtml(loc.sec.id)}</button>` : ""}
                  <button type="button" class="btn btn-primary btn-sm" data-practice-qid="${escHtml(q.id)}">${ico("play", 13)} Làm câu này</button>
                  ${!isStarOnly ? `<button type="button" class="btn btn-ghost btn-sm" data-remove-hist="${escHtml(q.id)}" title="Xóa câu này khỏi lịch sử từng sai">${ico("trash", 13)}</button>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      bindMistakeToolbar(body, container, filtered);
      body.querySelectorAll("[data-practice-qid]").forEach((b) => b.addEventListener("click", () => {
        const targetId = b.dataset.practiceQid;
        const foundIdx = filtered.findIndex((x) => x.q.id === targetId);
        mState.mistakeIdx = foundIdx >= 0 ? foundIdx : 0;
        mState.mistakeActiveQId = targetId;
        mState.mistakeAnswered = null;
        mState.mistakeMode = "practice";
        renderMistakeNotebook(container);
      }));
      body.querySelectorAll("[data-remove-hist]").forEach((b) => b.addEventListener("click", () => {
        if (confirm("Xóa câu hỏi này khỏi lịch sử câu từng làm sai?")) {
          if (gamify().removeFromWrongHistory) gamify().removeFromWrongHistory(b.dataset.removeHist);
          renderMistakeNotebook(container);
        }
      }));
      return;
    }

    // PRACTICE STEPPER MODE
    let item = lockedItem;
    if (!item) {
      if (mState.mistakeActiveQId) {
        const foundIdx = filtered.findIndex((x) => x.q.id === mState.mistakeActiveQId);
        if (foundIdx >= 0) mState.mistakeIdx = foundIdx;
      }
      if (mState.mistakeIdx >= filtered.length) mState.mistakeIdx = 0;
      if (mState.mistakeIdx < 0) mState.mistakeIdx = 0;
      item = filtered[mState.mistakeIdx];
      mState.mistakeActiveQId = item.q.id;
    }

    const q = item.q;
    const loc = item.loc;
    const letters = ["A", "B", "C", "D", "E"];
    const ans = mState.mistakeAnswered && mState.mistakeAnswered.qId === q.id ? mState.mistakeAnswered : null;
    const curPosInFiltered = filtered.findIndex((x) => x.q.id === q.id);
    const displayPos = curPosInFiltered >= 0 ? (curPosInFiltered + 1) : Math.min(mState.mistakeIdx + 1, Math.max(1, filtered.length));
    const isUnfixed = item.meta.status === "unfixed";
    const isStarOnly = item.meta.status === "starred";

    body.innerHTML = toolbarHtml + `
      <div class="card quiz-main-card" style="max-width:1320px;margin:0 auto;">
        <div class="quiz-card-head">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${isUnfixed ? "danger" : isStarOnly ? "warning" : "success"} mono">${isStarOnly ? "Câu đã lưu Sao" : `${isUnfixed ? "Chưa gỡ" : "Đã gỡ"} • Sai ${item.meta.count} lần`}</span>
            <span class="tag">${chTitleLabel(q.chapterId)}${loc ? ` • Mục ${escHtml(loc.sec.id)}` : ""}</span>
            ${q.source ? `<span class="gdh-source-chip">${escHtml(q.source)}</span>` : ""}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            ${knowledge() && knowledge().renderBookmarkBtnHtml ? knowledge().renderBookmarkBtnHtml(q.id, true) : ""}
            ${ans && loc ? `<button type="button" class="btn btn-soft btn-sm" data-peek-ch="${loc.ch.id}" data-peek-sec="${escHtml(loc.sec.id)}" style="padding:4px 10px;font-size:0.78rem;">${ico("book", 13)} Xem Mục ${escHtml(loc.sec.id)}</button>` : ""}
            <span class="mono muted-sm">${displayPos}/${Math.max(1, filtered.length)}</span>
          </div>
        </div>
        <div class="quiz-q-stem">${q.questionHtml}</div>
        <div>
          ${q.options.map((opt, oi) => {
            let cls = "";
            if (ans) {
              if (oi === q.correctIndex) cls = "correct";
              else if (oi === ans.chosen) cls = "wrong";
            }
            const optExp = ans && q.optionExplanations ? q.optionExplanations[oi] : "";
            const isRightOpt = ans && oi === q.correctIndex;
            const isWrongChosen = ans && oi === ans.chosen && oi !== q.correctIndex;
            return `<button class="quiz-option ${cls} ${optExp ? "has-rationale" : ""}" data-mopt="${oi}" ${ans ? "disabled" : ""}><span class="opt-key">${letters[oi]}</span><span class="opt-body"><span class="opt-text">${opt}</span>${isRightOpt && optExp ? `<span class="opt-status ok">${ico("check", 13)} Đáp án đúng</span>` : ""}${isWrongChosen && optExp ? `<span class="opt-status bad">${ico("x", 13)} Chưa đúng</span>` : ""}${optExp ? `<span class="opt-rationale">${optExp}</span>` : ""}</span></button>`;
          }).join("")}
        </div>
        ${ans ? `
          <div class="callout ${ans.ok ? "callout-tip" : "callout-warn"}" style="margin:12px 0 0;">
            <strong>${ans.ok ? "Đã gỡ lỗi thành công! Câu này vẫn được lưu ở mục 'Tất cả từng sai' để bạn ôn lại khi cần." : "Vẫn chưa đúng — Đáp án đúng là " + letters[q.correctIndex] + ":"}</strong>
            <div style="margin-top:4px;">${q.explanationHtml}</div>
            ${q.tip ? `<div style="margin-top:6px;"><strong>Mẹo nhớ:</strong> ${q.tip}</div>` : ""}
          </div>
          ${gamify().getPrefs().showDisputeNotes && q.disputeNote ? `<div class="gdh-dispute-box"><strong>Lưu ý đối chiếu:</strong> ${q.disputeNote}</div>` : ""}
          ${!ans.ok && knowledge() ? knowledge().renderReviewBoxHtml(q) : ""}
        ` : ""}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" id="mk-prev" ${filtered.length <= 1 && curPosInFiltered >= 0 ? "disabled style='opacity:0.45;'" : ""}>${ico("chevronLeft", 14)} Câu trước</button>
          <button class="btn btn-ghost btn-sm" id="mk-retry-this" style="${ans ? "" : "display:none;"}">${ico("rotate", 13)} Làm lại câu này</button>
          <button class="btn btn-primary btn-sm" id="mk-next" ${!filtered.length ? "disabled style='opacity:0.45;'" : ""}>Câu tiếp ${ico("chevronRight", 14)}</button>
        </div>
      </div>
    `;

    bindMistakeToolbar(body, container, filtered);

    body.querySelectorAll("[data-mopt]").forEach((b) => b.addEventListener("click", () => {
      const oi = Number(b.dataset.mopt);
      const ok = oi === q.correctIndex;
      mState.mistakeAnswered = { qId: q.id, chosen: oi, ok };
      mState.mistakeActiveQId = q.id;
      gamify().recordQuizAnswer(q.id, ok, oi);
      renderMistakeNotebook(container);
    }));
    const retryThis = body.querySelector("#mk-retry-this");
    if (retryThis) retryThis.addEventListener("click", () => {
      mState.mistakeAnswered = null;
      renderMistakeNotebook(container);
    });
    body.querySelector("#mk-prev").addEventListener("click", () => {
      mState.mistakeAnswered = null;
      if (!filtered.length) { mState.mistakeActiveQId = null; renderMistakeNotebook(container); return; }
      const idx = curPosInFiltered >= 0
        ? (curPosInFiltered - 1 + filtered.length) % filtered.length
        : Math.max(0, Math.min(filtered.length - 1, mState.mistakeIdx - 1));
      mState.mistakeIdx = idx;
      mState.mistakeActiveQId = filtered[idx].q.id;
      renderMistakeNotebook(container);
    });
    body.querySelector("#mk-next").addEventListener("click", () => {
      mState.mistakeAnswered = null;
      if (!filtered.length) { mState.mistakeActiveQId = null; renderMistakeNotebook(container); return; }
      const idx = curPosInFiltered >= 0
        ? (curPosInFiltered + 1) % filtered.length
        : Math.min(filtered.length - 1, mState.mistakeIdx);
      mState.mistakeIdx = idx;
      mState.mistakeActiveQId = filtered[idx].q.id;
      renderMistakeNotebook(container);
    });
  }

  function bindMistakeToolbar(body, container, filtered) {
    body.querySelectorAll("[data-mscope]").forEach((b) => b.addEventListener("click", () => {
      mState.mistakeScope = b.dataset.mscope;
      mState.mistakeIdx = 0;
      mState.mistakeActiveQId = null;
      mState.mistakeAnswered = null;
      renderMistakeNotebook(container);
    }));
    body.querySelectorAll("[data-mmode]").forEach((b) => b.addEventListener("click", () => {
      mState.mistakeMode = b.dataset.mmode;
      mState.mistakeAnswered = null;
      renderMistakeNotebook(container);
    }));
    const chSel = body.querySelector("#mk-ch-filter");
    if (chSel) chSel.addEventListener("change", (e) => {
      mState.mistakeChapter = e.target.value;
      mState.mistakeIdx = 0;
      mState.mistakeActiveQId = null;
      mState.mistakeAnswered = null;
      renderMistakeNotebook(container);
    });
    const sortSel = body.querySelector("#mk-sort");
    if (sortSel) sortSel.addEventListener("change", (e) => {
      mState.mistakeSort = e.target.value;
      mState.mistakeIdx = 0;
      mState.mistakeActiveQId = null;
      mState.mistakeAnswered = null;
      renderMistakeNotebook(container);
    });
    const launchBtn = body.querySelector("#mk-launch-exam");
    if (launchBtn && filtered.length) {
      launchBtn.addEventListener("click", () => {
        const scopeLabel = mState.mistakeScope === "unfixed" ? "Chưa gỡ"
          : mState.mistakeScope === "fixed" ? "Đã gỡ"
          : mState.mistakeScope === "starred" ? "Đã lưu Sao"
          : "Tất cả từng sai";
        const chLabel = mState.mistakeChapter === "all" ? "Tất cả" : chTitleLabel(mState.mistakeChapter);
        if (window.GDH_NAVIGATE) {
          window.GDH_NAVIGATE("exams", {
            examId: {
              id: "retry-wrong-" + Date.now(),
              code: "Ôn Câu Sai",
              year: "Tổng hợp",
              title: `Ôn lại ${filtered.length} câu từng làm sai (${scopeLabel} • ${chLabel})`,
              subtitle: "Bộ đề tổng hợp từ lịch sử các câu bạn từng trả lời sai • Có chấm điểm & xem lại kiến thức từng câu",
              durationMin: Math.max(10, Math.min(60, Math.ceil(filtered.length * 1.1))),
              isCustomMock: true,
              questionIds: filtered.map((x) => x.q.id)
            }
          });
        }
      });
    }
  }

  function renderDiagnostic(body, parentContainer) {
    if (!mState.diagActive) {
      body.innerHTML = `
        <div class="card" style="max-width:640px;margin:0 auto;text-align:center;padding:34px 24px;">
          <h3>Chẩn đoán nhanh 10 câu (2 câu / chương)</h3>
          <p class="muted" style="margin:8px 0 20px;">Quét nhanh toàn bộ 5 chương giáo trình chính thức (2023) để tìm đúng lỗ hổng kiến thức cần ôn gấp.</p>
          <button class="btn btn-primary btn-lg" id="diag-start">${ico("play", 15)} Bắt đầu chẩn đoán</button>
        </div>
      `;
      body.querySelector("#diag-start").addEventListener("click", () => {
        const picked = [];
        [1, 2, 3, 4, 5].forEach((cid) => {
          const pool = ((data().quizzes && data().quizzes[cid]) || []).slice().sort(() => Math.random() - 0.5);
          picked.push(...pool.slice(0, 2));
        });
        mState.diagQuestions = picked;
        mState.diagAnswers = {};
        mState.diagIdx = 0;
        mState.diagShowResult = false;
        mState.diagActive = true;
        renderMistakeNotebook(parentContainer);
      });
      return;
    }

    const qs = mState.diagQuestions;
    if (mState.diagShowResult) {
      let okTotal = 0;
      const byCh = {};
      qs.forEach((q, i) => {
        const ok = mState.diagAnswers[i] === q.correctIndex;
        if (ok) okTotal++;
        if (!byCh[q.chapterId]) byCh[q.chapterId] = { ok: 0, total: 0 };
        byCh[q.chapterId].total++;
        if (ok) byCh[q.chapterId].ok++;
      });
      body.innerHTML = `
        <div class="card" style="max-width:700px;margin:0 auto;text-align:center;padding:30px 24px;">
          <h2>Kết quả Chẩn đoán: ${okTotal}/${qs.length}</h2>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:16px 0 22px;">
            ${[1, 2, 3, 4, 5].map((cid) => {
              const info = byCh[cid] || { ok: 0, total: 0 };
              return `<span class="tag ${info.ok === info.total ? "success" : info.ok === 0 ? "danger" : "warning"} mono">Ch.${cid}: ${info.ok}/${info.total}</span>`;
            }).join("")}
          </div>
          <button class="btn btn-primary" id="diag-redo">${ico("rotate", 15)} Chẩn đoán lại</button>
        </div>
      `;
      body.querySelector("#diag-redo").addEventListener("click", () => { mState.diagActive = false; renderMistakeNotebook(parentContainer); });
      return;
    }

    const q = qs[mState.diagIdx];
    const letters = ["A", "B", "C", "D", "E"];
    const chosen = mState.diagAnswers[mState.diagIdx];
    const isAnswered = chosen !== undefined;
    const isOk = isAnswered && chosen === q.correctIndex;
    const isLast = mState.diagIdx >= qs.length - 1;
    body.innerHTML = `
      <div class="card quiz-main-card" style="max-width:1320px;margin:0 auto;">
        <div class="quiz-card-head">
          <span class="tag accent mono">Chẩn đoán ${mState.diagIdx + 1}/${qs.length}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="tag">Chương ${q.chapterId}</span>
            ${knowledge() && knowledge().renderBookmarkBtnHtml ? knowledge().renderBookmarkBtnHtml(q.id, true) : ""}
            ${isAnswered ? `<span class="tag ${isOk ? "success" : "danger"}">${isOk ? "Chính xác" : "Chưa đúng"}</span>` : ""}
          </div>
        </div>
        <div class="quiz-q-stem">${q.questionHtml}</div>
        ${q.options.map((opt, oi) => {
          let cls = "";
          if (isAnswered) {
            if (oi === q.correctIndex) cls = "correct";
            else if (oi === chosen) cls = "wrong";
          }
          const optExp = isAnswered && q.optionExplanations ? q.optionExplanations[oi] : "";
          const isRightOpt = isAnswered && oi === q.correctIndex;
          const isWrongChosen = isAnswered && oi === chosen && oi !== q.correctIndex;
          return `<button class="quiz-option ${cls} ${optExp ? "has-rationale" : ""}" data-dopt="${oi}" ${isAnswered ? "disabled" : ""}><span class="opt-key">${letters[oi]}</span><span class="opt-body"><span class="opt-text">${opt}</span>${isRightOpt && optExp ? `<span class="opt-status ok">${ico("check", 13)} Đáp án đúng</span>` : ""}${isWrongChosen && optExp ? `<span class="opt-status bad">${ico("x", 13)} Chưa đúng</span>` : ""}${optExp ? `<span class="opt-rationale">${optExp}</span>` : ""}</span></button>`;
        }).join("")}
        ${isAnswered ? `
          <div class="callout ${isOk ? "callout-tip" : "callout-warn"}" style="margin:12px 0 0;padding:11px 14px;font-size:0.88rem;">
            <div class="callout-title">${isOk ? ico("checkCircle", 15) + " Chính xác!" : ico("alert", 15) + " Chưa chính xác — Đáp án đúng là " + letters[q.correctIndex]}</div>
            <div>${q.explanationHtml}</div>
            ${q.tip ? `<div style="margin-top:5px;"><strong>Mẹo nhớ:</strong> ${q.tip}</div>` : ""}
          </div>
          ${!isOk && knowledge() ? knowledge().renderReviewBoxHtml(q) : ""}
          <div style="display:flex;justify-content:flex-end;margin-top:14px;">
            <button class="btn btn-primary btn-sm" id="diag-next-btn">${isLast ? "Xem kết quả chẩn đoán" : "Câu tiếp theo"} ${ico("arrowRight", 14)}</button>
          </div>
        ` : ""}
      </div>
    `;
    body.querySelectorAll("[data-dopt]").forEach((b) => b.addEventListener("click", () => {
      if (isAnswered) return;
      const oi = Number(b.dataset.dopt);
      mState.diagAnswers[mState.diagIdx] = oi;
      gamify().recordQuizAnswer(q.id, oi === q.correctIndex, oi);
      renderMistakeNotebook(parentContainer);
    }));
    const nxt = body.querySelector("#diag-next-btn");
    if (nxt) nxt.addEventListener("click", () => {
      if (isLast) mState.diagShowResult = true;
      else mState.diagIdx++;
      renderMistakeNotebook(parentContainer);
    });
  }

  function renderMockGeneratorPanel(container, onLaunchMock) {
    if (!container) return;
    const allQs = getAllQuizzes();
    const disputedCnt = allQs.filter((q) => !!q.disputeNote).length;
    const trapCnt = allQs.filter((q) => !!q.isTrapBank).length;
    const expCnt = allQs.filter((q) => !!q.isExpandedBank).length;
    const teacherCnt = allQs.filter((q) => !!q.isTeacherFocus).length;
    const wrongHist = gamify().getWrongHistoryMap ? gamify().getWrongHistoryMap() : {};
    const everWrongCnt = allQs.filter((q) => !!wrongHist[q.id]).length;
    const bookmarkedSet = new Set(gamify().getBookmarkedQuizIds ? gamify().getBookmarkedQuizIds() : []);
    const bookmarkedCnt = allQs.filter((q) => bookmarkedSet.has(q.id)).length;
    container.innerHTML = `
      <div class="card" style="margin-bottom:18px;border-left:4px solid var(--accent);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;">Tạo Đề Thi Thử Tùy Chỉnh (Ma trận riêng)</h3>
            <p class="muted-sm" style="margin:2px 0 0;">Ngân hàng hiện có <strong class="mono">${allQs.length}</strong> câu hỏi (${teacherCnt ? `<strong style="color:var(--danger);">★ ${teacherCnt} câu trọng tâm cô dặn</strong> • ` : ""}${expCnt ? `<strong style="color:var(--accent);">${expCnt} câu tự tạo mở rộng</strong> • ` : ""}<strong style="color:var(--danger);">${trapCnt} câu đánh đố &amp; vận dụng sâu</strong> • ${disputedCnt} câu đính chính).</p>
          </div>
          <button class="btn btn-primary" id="mg-launch">${ico("shuffle", 15)} Tạo &amp; Vào Phòng thi</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:10px;">
          <label style="font-size:0.84rem;font-weight:600;display:flex;align-items:center;gap:6px;">
            Số câu:
            <select id="mg-count" class="form-input" style="width:auto;padding:5px 9px;">
              ${[15, 25, 30, 40, 50, 60, 80, 100].map((n) => `<option value="${n}" ${n === mState.mockCount ? "selected" : ""}>${n} câu</option>`).join("")}
            </select>
          </label>
          <label style="font-size:0.84rem;font-weight:600;display:flex;align-items:center;gap:6px;">
            Thời gian:
            <select id="mg-dur" class="form-input" style="width:auto;padding:5px 9px;">
              ${[15, 25, 30, 45, 60, 90].map((m) => `<option value="${m}" ${m === mState.mockDuration ? "selected" : ""}>${m} phút</option>`).join("")}
            </select>
          </label>
          ${teacherCnt ? `<label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;cursor:pointer;color:var(--danger);font-weight:800;">
            <input type="checkbox" id="mg-teacher-focus" ${mState.mockOnlyTeacherFocus ? "checked" : ""} /> ★ Chỉ lấy câu Trọng tâm Cô Dặn (${teacherCnt})
          </label>` : ""}
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;cursor:pointer;color:var(--warning);font-weight:700;">
            <input type="checkbox" id="mg-wrong-hist" ${mState.mockOnlyWrongHistory ? "checked" : ""} /> Chỉ lấy câu từng làm sai (${everWrongCnt})
          </label>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;cursor:pointer;color:#b45309;font-weight:700;">
            <input type="checkbox" id="mg-bookmarked" ${mState.mockOnlyBookmarked ? "checked" : ""} /> Chỉ lấy câu đã lưu Sao (${bookmarkedCnt})
          </label>
          ${expCnt ? `<label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;cursor:pointer;color:var(--accent);font-weight:600;">
            <input type="checkbox" id="mg-expanded" ${mState.mockOnlyExpanded ? "checked" : ""} /> Chỉ ôn bộ câu hỏi mở rộng (${expCnt})
          </label>` : ""}
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;cursor:pointer;color:var(--danger);font-weight:600;">
            <input type="checkbox" id="mg-traps" ${mState.mockOnlyTraps ? "checked" : ""} /> Chỉ ôn câu đánh đố / vận dụng sâu (${trapCnt})
          </label>
          <label style="font-size:0.84rem;display:flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" id="mg-disputed" ${mState.mockOnlyDisputed ? "checked" : ""} /> Chỉ ôn câu bẫy/đính chính (${disputedCnt})
          </label>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${[1, 2, 3, 4, 5].map((cid) => `
            <label style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:var(--bg-subtle);font-size:0.8rem;font-weight:600;cursor:pointer;">
              <input type="checkbox" data-mg-ch="${cid}" ${mState.mockChapters[cid] ? "checked" : ""} /> Chương ${cid}
            </label>
          `).join("")}
          <label style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:var(--warning-soft);color:var(--warning);font-size:0.8rem;font-weight:700;cursor:pointer;" title="Bổ sung câu hỏi Lý luận dạy học từ bộ 101 & 153 câu trắc nghiệm cũ (ngoài 5 chương giáo trình 2023)">
            <input type="checkbox" data-mg-ch="6" ${mState.mockChapters[6] ? "checked" : ""} /> + Phụ lục Lý luận DH (đề cũ)
          </label>
        </div>
      </div>
    `;
    container.querySelector("#mg-count").addEventListener("change", (e) => { mState.mockCount = Number(e.target.value); });
    container.querySelector("#mg-dur").addEventListener("change", (e) => { mState.mockDuration = Number(e.target.value); });
    container.querySelector("#mg-wrong-hist").addEventListener("change", (e) => { mState.mockOnlyWrongHistory = e.target.checked; });
    container.querySelector("#mg-bookmarked").addEventListener("change", (e) => { mState.mockOnlyBookmarked = e.target.checked; });
    const tfCb = container.querySelector("#mg-teacher-focus");
    if (tfCb) tfCb.addEventListener("change", (e) => { mState.mockOnlyTeacherFocus = e.target.checked; });
    const expCb = container.querySelector("#mg-expanded");
    if (expCb) expCb.addEventListener("change", (e) => { mState.mockOnlyExpanded = e.target.checked; });
    container.querySelector("#mg-traps").addEventListener("change", (e) => { mState.mockOnlyTraps = e.target.checked; });
    container.querySelector("#mg-disputed").addEventListener("change", (e) => { mState.mockOnlyDisputed = e.target.checked; });
    container.querySelectorAll("[data-mg-ch]").forEach((cb) => cb.addEventListener("change", () => {
      mState.mockChapters[Number(cb.dataset.mgCh)] = cb.checked;
    }));
    container.querySelector("#mg-launch").addEventListener("click", () => {
      const latestWrongHist = gamify().getWrongHistoryMap ? gamify().getWrongHistoryMap() : {};
      const latestStarSet = new Set(gamify().getBookmarkedQuizIds ? gamify().getBookmarkedQuizIds() : []);
      let pool = getAllQuizzes().filter((q) => mState.mockChapters[q.chapterId]);
      if (mState.mockOnlyBookmarked) pool = pool.filter((q) => latestStarSet.has(q.id));
      if (mState.mockOnlyWrongHistory) pool = pool.filter((q) => !!latestWrongHist[q.id]);
      if (mState.mockOnlyTeacherFocus) pool = pool.filter((q) => !!q.isTeacherFocus);
      if (mState.mockOnlyExpanded) pool = pool.filter((q) => !!q.isExpandedBank);
      if (mState.mockOnlyTraps) pool = pool.filter((q) => !!q.isTrapBank);
      if (mState.mockOnlyDisputed) pool = pool.filter((q) => !!q.disputeNote);
      if (!pool.length) {
        gamify().showToast("Không có câu hỏi khớp bộ lọc! Hãy chọn thêm chương hoặc bỏ bớt bộ lọc.", "warning", "alert");
        return;
      }
      pool = pool.slice().sort(() => Math.random() - 0.5).slice(0, mState.mockCount);
      onLaunchMock({
        id: "mock-" + Date.now(),
        code: mState.mockOnlyTeacherFocus ? "★ Cô Dặn" : mState.mockOnlyBookmarked ? "Câu Đã Lưu" : mState.mockOnlyWrongHistory ? "Ôn Câu Sai" : mState.mockOnlyTraps ? "Bộ Đánh Đố" : mState.mockOnlyExpanded ? "Bộ Mở Rộng" : mState.mockOnlyDisputed ? "Bộ Đính Chính" : "Đề Tự Tạo",
        year: "Tùy chỉnh",
        title: mState.mockOnlyTeacherFocus
          ? `Đề Trọng Tâm Cô Dặn Tùy Chỉnh (${pool.length} câu)`
          : mState.mockOnlyBookmarked
          ? `Ôn kỹ ${pool.length} câu Đã Lưu Sao`
          : mState.mockOnlyWrongHistory
            ? `Làm lại ${pool.length} câu Từng Làm Sai`
            : mState.mockOnlyTraps
            ? `Luyện ${pool.length} câu Đánh đố & Vận dụng sâu`
            : mState.mockOnlyExpanded
              ? `Luyện ${pool.length} câu Mở rộng Tự tạo`
              : mState.mockOnlyDisputed
                ? `Ôn tập ${pool.length} câu Bẫy & Đính chính Pháp lý`
                : `Đề Thi Thử Tùy Chỉnh (${pool.length} câu)`,
        subtitle: `Tạo ngẫu nhiên từ các chương đang chọn • Thời lượng ${mState.mockDuration} phút`,
        durationMin: mState.mockDuration,
        isCustomMock: true,
        isTeacherExam: !!mState.mockOnlyTeacherFocus,
        strictPencilRule: !!mState.mockOnlyTeacherFocus,
        questionIds: pool.map((q) => q.id)
      });
    });
  }

  function renderCheatSheetView(container) {
    const ref = data().reference || {};
    const chapters = data().chapters || [];
    container.innerHTML = `
      <div class="no-print card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">Tờ Tóm Tắt Ôn Nhanh A4 / In PDF</h3>
            <p class="muted-sm" style="margin:2px 0 0;">Chọn nội dung cần in rồi nhấn <strong>In / Lưu PDF</strong>.</p>
          </div>
          <button class="btn btn-primary" id="cs-print-btn">${ico("printer", 15)} In / Lưu PDF</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          ${chapters.map((ch) => `
            <label style="font-size:0.8rem;font-weight:600;display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:999px;background:var(--bg-subtle);cursor:pointer;">
              <input type="checkbox" data-cs-ch="${ch.id}" ${mState.cheatChapters[ch.id] ? "checked" : ""} /> Ch.${ch.id}
            </label>
          `).join("")}
          <label style="font-size:0.8rem;font-weight:600;display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
            <input type="checkbox" id="cs-ratios" ${mState.cheatShowRatios ? "checked" : ""} /> Tỷ trọng HĐTN
          </label>
          <label style="font-size:0.8rem;font-weight:600;display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
            <input type="checkbox" id="cs-laws" ${mState.cheatShowLaws ? "checked" : ""} /> Văn bản pháp lý
          </label>
          <label style="font-size:0.8rem;font-weight:600;display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
            <input type="checkbox" id="cs-quotes" ${mState.cheatShowQuotes ? "checked" : ""} /> Danh ngôn
          </label>
        </div>
      </div>

      <div class="cheat-sheet-paper">
        <div style="text-align:center;border-bottom:2px solid #1d4ed8;padding-bottom:8px;margin-bottom:14px;">
          <h2 style="margin:0;color:#0f172a;font-size:1.25rem;">TỜ ÔN TẬP NHANH — GIÁO DỤC HỌC (4 TÍN CHỈ) • ĐHSP TP.HCM</h2>
          <p style="margin:3px 0 0;font-size:0.78rem;color:#475569;">Tổng hợp trọng tâm từ Đề tổng ôn 1–3, 51 câu, 101 câu &amp; đối chiếu pháp lý hiện hành</p>
        </div>
        <div class="cheat-cols-2">
          ${chapters.filter((ch) => mState.cheatChapters[ch.id]).map((ch) => `
            <div class="cheat-block">
              <h4>${ch.code}: ${ch.title}</h4>
              <ul>
                ${(ch.sections || []).flatMap((s) => (s.concepts || []).map((c) => `<li><strong>${c.title}:</strong> ${c.body}</li>`)).join("")}
              </ul>
            </div>
          `).join("")}

          ${mState.cheatShowRatios && ref.hdtnRatios ? `
            <div class="cheat-block">
              <h4>Tỷ trọng HĐTN / HĐTN-HN (105 tiết/năm)</h4>
              <table style="width:100%;border-collapse:collapse;font-size:0.76rem;">
                <tr><th style="text-align:left;border-bottom:1px solid #cbd5e1;padding:3px;">Mạch</th><th style="border-bottom:1px solid #cbd5e1;padding:3px;">TH</th><th style="border-bottom:1px solid #cbd5e1;padding:3px;">THCS</th><th style="border-bottom:1px solid #cbd5e1;padding:3px;">THPT</th></tr>
                ${ref.hdtnRatios.strands.map((s) => `
                  <tr><td style="padding:3px;">${s.short}</td><td style="text-align:center;">${ref.hdtnRatios.levels[0].values[s.key]}%</td><td style="text-align:center;">${ref.hdtnRatios.levels[1].values[s.key]}%</td><td style="text-align:center;"><strong>${ref.hdtnRatios.levels[2].values[s.key]}%</strong></td></tr>
                `).join("")}
              </table>
            </div>
          ` : ""}

          ${mState.cheatShowLaws && ref.laws ? `
            <div class="cheat-block">
              <h4>Văn bản Pháp lý cốt lõi</h4>
              <ul>${ref.laws.map((l) => `<li><strong>${l.code} (${l.year}):</strong> ${l.summary}</li>`).join("")}</ul>
            </div>
          ` : ""}

          ${mState.cheatShowQuotes && ref.quotes ? `
            <div class="cheat-block">
              <h4>Danh ngôn &amp; Tác giả hay thi</h4>
              <ul>${ref.quotes.map((q) => `<li><strong>${q.author}:</strong> “${q.text}”</li>`).join("")}</ul>
            </div>
          ` : ""}
        </div>
      </div>
    `;
    container.querySelector("#cs-print-btn").addEventListener("click", () => window.print());
    container.querySelectorAll("[data-cs-ch]").forEach((cb) => cb.addEventListener("change", () => { mState.cheatChapters[Number(cb.dataset.csCh)] = cb.checked; renderCheatSheetView(container); }));
    container.querySelector("#cs-ratios").addEventListener("change", (e) => { mState.cheatShowRatios = e.target.checked; renderCheatSheetView(container); });
    container.querySelector("#cs-laws").addEventListener("change", (e) => { mState.cheatShowLaws = e.target.checked; renderCheatSheetView(container); });
    container.querySelector("#cs-quotes").addEventListener("change", (e) => { mState.cheatShowQuotes = e.target.checked; renderCheatSheetView(container); });
  }

  window.GDH_MASTERY = { renderRadarCard, renderExamHistoryCard, renderMistakeNotebook, renderMockGeneratorPanel, renderCheatSheetView, computeAnalytics };
})();
