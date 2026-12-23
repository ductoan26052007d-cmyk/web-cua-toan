/**
 * GDH Studio — Interactive 5-Step Case Workbench & Subject Customizer Studio
 * Allows students to:
 *   1. Practice solving real/custom pedagogical situations using the 5-step HCMUE frame
 *   2. Customize GDH Studio (course title, exam date countdown, font scale, dispute alerts)
 *   3. Add/edit/delete their own MCQs, Flashcards & Personal Notes (persisted in localStorage)
 *   4. Export / Import full backup JSON
 */
(function () {
  "use strict";

  const pState = {
    selectedSitId: "sit-01",
    draftSteps: {},        // { [sitId]: { s1..s5 } }
    showModel: false,
    custSubTab: "settings" // "settings" | "quiz" | "flashcard" | "notes"
  };

  function data() { return window.GDH_DATA || {}; }
  function gamify() { return window.GDH_GAMIFICATION; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  // =========================================================================
  // 1. 5-STEP CASE PRACTICE WORKBENCH
  // =========================================================================
  function renderCaseWorkbench(container) {
    const sits = data().situations || [];
    const sit = sits.find((x) => x.id === pState.selectedSitId) || sits[0];
    if (!sit) return;
    if (!pState.draftSteps[sit.id]) pState.draftSteps[sit.id] = { s1: "", s2: "", s3: "", s4: "", s5: "" };
    const dr = pState.draftSteps[sit.id];

    const labels = [
      ["s1", "Bước 1 — Phân tích dữ kiện đã cho", "Liệt kê nhân vật, bối cảnh, hành vi trọng yếu..."],
      ["s2", "Bước 2 — Biểu đạt vấn đề cần giải quyết", "Nhiệm vụ sư phạm cốt lõi cần tháo gỡ là gì?"],
      ["s3", "Bước 3 — Giả thuyết các phương án &amp; chọn tối ưu", "Đưa 2–3 cách xử lý và chốt phương án phù hợp nhất..."],
      ["s4", "Bước 4 — Chứng minh giả thuyết", "Vận dụng nguyên tắc GD, tâm lý lứa tuổi, điều luật nào?"],
      ["s5", "Bước 5 — Rút ra kết luận sư phạm", "Bài học lâu dài và phòng ngừa cho GV &amp; HS..."]
    ];

    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;">Xưởng Thực hành Xử lí Tình huống 5 Bước</h3>
            <p class="muted-sm" style="margin:2px 0 0;">Tự gõ dàn ý 5 bước chuẩn HCMUE rồi bấm đối chiếu với đáp án mẫu.</p>
          </div>
          <select id="cw-sit-select" class="form-input" style="max-width:340px;">
            ${sits.map((s) => `<option value="${s.id}" ${s.id === sit.id ? "selected" : ""}>${s.code} — ${escHtml(s.tags.slice(0, 2).join(", "))}</option>`).join("")}
          </select>
        </div>

        <div class="callout callout-tip" style="margin:0 0 16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
            <strong style="color:var(--accent);">${sit.code} • Chương ${sit.chapterId}</strong>
            <span class="gdh-source-chip">${escHtml(sit.source)}</span>
          </div>
          <div>${sit.problem}</div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          ${labels.map(([k, lbl, ph]) => `
            <div class="gdh-field">
              <label>${lbl}</label>
              <textarea class="gdh-textarea" data-cw-step="${k}" placeholder="${ph}">${escHtml(dr[k])}</textarea>
            </div>
          `).join("")}
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
          <button class="btn btn-primary" id="cw-toggle-model">${pState.showModel ? "Ẩn đáp án mẫu" : ico("eye", 15) + " Đối chiếu đáp án mẫu 5 bước"}</button>
          <button class="btn btn-outline" id="cw-clear-draft">${ico("rotate", 14)} Xóa bản nháp</button>
        </div>
      </div>

      ${pState.showModel ? `
        <div class="card" style="border-top:3px solid var(--success);">
          <h4 style="margin:0 0 10px;color:var(--success);">${ico("checkCircle", 16)} Đáp án mẫu đối chiếu — ${sit.code}</h4>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
            ${sit.steps.map((s) => `<div class="card-subtle" style="padding:10px 14px;font-size:0.9rem;line-height:1.55;">${s}</div>`).join("")}
          </div>
          <div class="callout callout-tip" style="margin:0;"><strong>Chốt đáp án:</strong> ${sit.answer}</div>
        </div>
      ` : ""}
    `;

    container.querySelector("#cw-sit-select").addEventListener("change", (e) => {
      pState.selectedSitId = e.target.value;
      pState.showModel = false;
      renderCaseWorkbench(container);
    });
    container.querySelectorAll("[data-cw-step]").forEach((ta) => {
      ta.addEventListener("input", () => { dr[ta.dataset.cwStep] = ta.value; });
    });
    container.querySelector("#cw-toggle-model").addEventListener("click", () => {
      pState.showModel = !pState.showModel;
      renderCaseWorkbench(container);
    });
    container.querySelector("#cw-clear-draft").addEventListener("click", () => {
      pState.draftSteps[sit.id] = { s1: "", s2: "", s3: "", s4: "", s5: "" };
      renderCaseWorkbench(container);
    });
  }

  // =========================================================================
  // 2. SUBJECT CUSTOMIZER & PERSONAL BANK STUDIO
  // =========================================================================
  function renderCustomizerStudio(container, onSync) {
    const prefs = gamify().getPrefs();
    const custom = gamify().getCustomData();

    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;">Tùy chỉnh Môn học &amp; Ngân hàng Cá nhân</h3>
            <p class="muted-sm" style="margin:2px 0 0;">Chỉnh sửa giao diện học tập theo lớp/đề cương riêng, tự thêm câu hỏi/thẻ ghi nhớ và sao lưu JSON.</p>
          </div>
          <div class="seg-tabs">
            <button class="seg-tab ${pState.custSubTab === "settings" ? "active" : ""}" data-ctab="settings">${ico("settings", 14)} Cài đặt</button>
            <button class="seg-tab ${pState.custSubTab === "quiz" ? "active" : ""}" data-ctab="quiz">${ico("plus", 14)} Câu hỏi (${custom.customQuizzes.length})</button>
            <button class="seg-tab ${pState.custSubTab === "flashcard" ? "active" : ""}" data-ctab="flashcard">${ico("layers", 14)} Flashcard (${custom.customFlashcards.length})</button>
            <button class="seg-tab ${pState.custSubTab === "notes" ? "active" : ""}" data-ctab="notes">${ico("fileText", 14)} Ghi chú (${custom.customNotes.length})</button>
          </div>
        </div>
        <div id="cust-panel-body"></div>
      </div>
    `;

    container.querySelectorAll("[data-ctab]").forEach((b) => b.addEventListener("click", () => {
      pState.custSubTab = b.dataset.ctab;
      renderCustomizerStudio(container, onSync);
    }));

    const body = container.querySelector("#cust-panel-body");

    if (pState.custSubTab === "settings") {
      body.innerHTML = `
        <div class="gdh-form-grid" style="margin-bottom:16px;">
          <div class="gdh-field">
            <label>Tên hiển thị góc trái</label>
            <input type="text" class="form-input" id="pref-brand" value="${escHtml(prefs.brandName)}" />
          </div>
          <div class="gdh-field">
            <label>Phụ đề học phần</label>
            <input type="text" class="form-input" id="pref-sub" value="${escHtml(prefs.courseSubtitle)}" />
          </div>
          <div class="gdh-field">
            <label>Ngày thi dự kiến (hiện đếm ngược ở Trang chủ)</label>
            <input type="date" class="form-input" id="pref-date" value="${escHtml(prefs.examDate)}" />
          </div>
          <div class="gdh-field">
            <label>Cỡ chữ đọc lý thuyết &amp; câu hỏi</label>
            <select class="form-input" id="pref-font">
              ${[[95, "Gọn (95%)"], [100, "Chuẩn (100%)"], [108, "Dễ đọc (108%)"], [115, "Lớn (115%)"]].map(([v, l]) => `<option value="${v}" ${Number(prefs.fontScale) === v ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
          <div class="gdh-field">
            <label>Thời lượng đề thi mặc định (phút)</label>
            <select class="form-input" id="pref-dur">
              ${[15, 30, 45, 60].map((m) => `<option value="${m}" ${Number(prefs.defaultExamMinutes) === m ? "selected" : ""}>${m} phút</option>`).join("")}
            </select>
          </div>
          <div class="gdh-field">
            <label>Âm thanh khi làm đúng</label>
            <div style="display:flex;gap:8px;">
              <select class="form-input" id="pref-sound-style" style="flex:1;">
                ${(gamify().getSoundStyles ? gamify().getSoundStyles() : [{ id: "marimba", name: "Mộc cầm ấm" }]).map((s) => `<option value="${s.id}" ${(prefs.correctSound || "marimba") === s.id ? "selected" : ""}>${escHtml(s.name)}</option>`).join("")}
              </select>
              <button type="button" class="btn btn-soft btn-sm" id="pref-sound-preview" style="flex-shrink:0;">${ico("volume", 14)} Nghe thử</button>
            </div>
          </div>
          <div class="gdh-field" style="display:flex;flex-direction:column;justify-content:center;gap:8px;padding-top:16px;">
            <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
              <input type="checkbox" id="pref-dispute" ${prefs.showDisputeNotes ? "checked" : ""} /> Hiện cảnh báo đối chiếu đáp án/pháp lý
            </label>
            <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
              <input type="checkbox" id="pref-source" ${prefs.showSourceBadges ? "checked" : ""} /> Hiện nhãn nguồn đề (Đề 1/2/3, 51 câu, 101 câu)
            </label>
            <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
              <input type="checkbox" id="pref-shuffle" ${prefs.shuffleExamOptions ? "checked" : ""} /> Mặc định trộn đáp án A/B/C/D khi thi
            </label>
            <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
              <input type="checkbox" id="pref-instant" ${prefs.defaultInstantFeedback !== false ? "checked" : ""} /> Chấm ngay từng câu (làm câu nào biết đúng/sai liền)
            </label>
            <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;font-weight:600;color:var(--accent);">
              <input type="checkbox" id="pref-show-pet" ${!window.GDH_PET || window.GDH_PET.isEnabled() ? "checked" : ""} /> Hiển thị Thú cưng giám thị ở góc trái màn hình (có thể tắt bất cứ lúc nào)
            </label>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--border-color);">
          <button class="btn btn-primary" id="pref-save-btn">${ico("checkCircle", 15)} Lưu cài đặt</button>
          <button class="btn btn-outline" id="pref-export-btn">${ico("download", 15)} Xuất sao lưu JSON</button>
          <label class="btn btn-outline" style="cursor:pointer;">${ico("upload", 15)} Nhập file JSON<input type="file" id="pref-import-file" accept="application/json" style="display:none;" /></label>
        </div>
      `;
      const soundSel = body.querySelector("#pref-sound-style");
      const soundPrev = body.querySelector("#pref-sound-preview");
      if (soundSel) soundSel.addEventListener("change", () => {
        gamify().playTone("correct", soundSel.value);
      });
      if (soundPrev && soundSel) soundPrev.addEventListener("click", () => {
        gamify().playTone("correct", soundSel.value);
      });
      const petCb = body.querySelector("#pref-show-pet");
      if (petCb && window.GDH_PET) {
        petCb.addEventListener("change", () => {
          window.GDH_PET.setEnabled(petCb.checked);
        });
      }
      body.querySelector("#pref-save-btn").addEventListener("click", () => {
        if (petCb && window.GDH_PET) window.GDH_PET.setEnabled(petCb.checked, true);
        gamify().updatePrefs({
          brandName: body.querySelector("#pref-brand").value.trim() || "GDH Studio",
          courseSubtitle: body.querySelector("#pref-sub").value.trim() || "Giáo dục học • ĐHSP TP.HCM",
          examDate: body.querySelector("#pref-date").value,
          fontScale: Number(body.querySelector("#pref-font").value),
          defaultExamMinutes: Number(body.querySelector("#pref-dur").value),
          correctSound: soundSel ? soundSel.value : (prefs.correctSound || "marimba"),
          showDisputeNotes: body.querySelector("#pref-dispute").checked,
          showSourceBadges: body.querySelector("#pref-source").checked,
          shuffleExamOptions: body.querySelector("#pref-shuffle").checked,
          defaultInstantFeedback: body.querySelector("#pref-instant").checked
        });
        gamify().showToast("Đã lưu tùy chỉnh học phần!", "success", "checkCircle");
        if (onSync) onSync();
      });
      body.querySelector("#pref-export-btn").addEventListener("click", () => {
        const blob = new Blob([gamify().exportAllJson()], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "gdh-studio-backup.json";
        a.click();
        gamify().showToast("Đã tải file sao lưu gdh-studio-backup.json", "success", "download");
      });
      body.querySelector("#pref-import-file").addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            gamify().importAllJson(reader.result);
            gamify().showToast("Nhập dữ liệu thành công!", "success", "upload");
            if (onSync) onSync();
            renderCustomizerStudio(container, onSync);
          } catch (err) {
            gamify().showToast("File JSON không hợp lệ!", "danger", "alert");
          }
        };
        reader.readAsText(file);
      });
      return;
    }

    if (pState.custSubTab === "quiz") {
      body.innerHTML = `
        <div class="card-subtle" style="padding:16px;margin-bottom:16px;">
          <h4 style="margin:0 0 10px;">Thêm câu hỏi trắc nghiệm mới (tự động đồng bộ vào Chương, Đấu trường &amp; Tạo đề!)</h4>
          <div class="gdh-form-grid" style="margin-bottom:10px;">
            <div class="gdh-field">
              <label>Thuộc chương</label>
              <select class="form-input" id="cq-ch">${[1, 2, 3, 4, 5].map((i) => `<option value="${i}">Chương ${i}</option>`).join("")}<option value="6">Phụ lục: Lý luận DH (đề cũ)</option></select>
            </div>
            <div class="gdh-field">
              <label>Đáp án đúng</label>
              <select class="form-input" id="cq-ans">
                <option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option>
              </select>
            </div>
          </div>
          <div class="gdh-field" style="margin-bottom:10px;">
            <label>Nội dung câu hỏi</label>
            <textarea class="gdh-textarea" id="cq-q" placeholder="Nhập câu hỏi trắc nghiệm..."></textarea>
          </div>
          <div class="gdh-form-grid" style="margin-bottom:10px;">
            <div class="gdh-field"><label>Đáp án A</label><input class="form-input" id="cq-a" /></div>
            <div class="gdh-field"><label>Đáp án B</label><input class="form-input" id="cq-b" /></div>
            <div class="gdh-field"><label>Đáp án C</label><input class="form-input" id="cq-c" /></div>
            <div class="gdh-field"><label>Đáp án D</label><input class="form-input" id="cq-d" /></div>
          </div>
          <div class="gdh-field" style="margin-bottom:10px;">
            <label>Giải thích (tùy chọn)</label>
            <input class="form-input" id="cq-exp" placeholder="Lý do đáp án đúng..." />
          </div>
          <button class="btn btn-primary btn-sm" id="cq-add-btn">${ico("plus", 14)} Thêm vào ngân hàng</button>
        </div>

        ${custom.customQuizzes.length ? custom.customQuizzes.map((q) => `
          <div class="card-subtle" style="padding:12px 14px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <span class="tag accent mono">Ch.${q.chapterId}</span>
              <div style="font-weight:600;margin-top:4px;">${escHtml(q.questionHtml)}</div>
              <div class="muted-sm" style="font-size:0.8rem;">Đáp án đúng: <strong>${["A", "B", "C", "D"][q.correctIndex]}. ${escHtml(q.options[q.correctIndex])}</strong></div>
            </div>
            <button class="btn btn-ghost btn-sm" data-del-cq="${q.id}" style="color:var(--danger);">${ico("trash", 15)}</button>
          </div>
        `).join("") : `<p class="muted-sm">Chưa có câu hỏi tự tạo nào.</p>`}
      `;
      body.querySelector("#cq-add-btn").addEventListener("click", () => {
        const qText = body.querySelector("#cq-q").value.trim();
        const opts = [body.querySelector("#cq-a").value.trim(), body.querySelector("#cq-b").value.trim(), body.querySelector("#cq-c").value.trim(), body.querySelector("#cq-d").value.trim()];
        if (!qText || opts.some((x) => !x)) {
          gamify().showToast("Hãy nhập đủ câu hỏi và cả 4 đáp án A–D!", "warning", "alert");
          return;
        }
        gamify().addCustomQuiz({
          chapterId: Number(body.querySelector("#cq-ch").value),
          difficulty: "medium",
          questionHtml: escHtml(qText),
          options: opts.map(escHtml),
          correctIndex: Number(body.querySelector("#cq-ans").value),
          explanationHtml: escHtml(body.querySelector("#cq-exp").value.trim() || "Câu hỏi do bạn tự thêm vào ngân hàng."),
          tip: "",
          source: "Tự tạo"
        });
        renderCustomizerStudio(container, onSync);
      });
      body.querySelectorAll("[data-del-cq]").forEach((b) => b.addEventListener("click", () => {
        gamify().deleteCustomQuiz(b.dataset.delCq);
        renderCustomizerStudio(container, onSync);
      }));
      return;
    }

    if (pState.custSubTab === "flashcard") {
      body.innerHTML = `
        <div class="card-subtle" style="padding:16px;margin-bottom:16px;">
          <h4 style="margin:0 0 10px;">Thêm thẻ Flashcard 3D mới</h4>
          <div class="gdh-form-grid" style="margin-bottom:10px;">
            <div class="gdh-field"><label>Chương</label><select class="form-input" id="cf-ch">${[1, 2, 3, 4, 5].map((i) => `<option value="${i}">Chương ${i}</option>`).join("")}<option value="6">Phụ lục: Lý luận DH (đề cũ)</option></select></div>
            <div class="gdh-field"><label>Phân loại</label><input class="form-input" id="cf-cat" value="Khái niệm" /></div>
          </div>
          <div class="gdh-field" style="margin-bottom:10px;"><label>Mặt trước (câu hỏi / từ khóa)</label><textarea class="gdh-textarea" id="cf-front"></textarea></div>
          <div class="gdh-field" style="margin-bottom:10px;"><label>Mặt sau (đáp án / mẹo nhớ)</label><textarea class="gdh-textarea" id="cf-back"></textarea></div>
          <button class="btn btn-primary btn-sm" id="cf-add-btn">${ico("plus", 14)} Thêm Flashcard</button>
        </div>
        ${custom.customFlashcards.length ? custom.customFlashcards.map((f) => `
          <div class="card-subtle" style="padding:12px 14px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div><span class="tag">Ch.${f.chapterId} • ${escHtml(f.category)}</span><div style="font-weight:600;margin-top:4px;">${escHtml(f.frontHtml)}</div><div class="muted-sm">${escHtml(f.backHtml)}</div></div>
            <button class="btn btn-ghost btn-sm" data-del-cf="${f.id}" style="color:var(--danger);">${ico("trash", 15)}</button>
          </div>
        `).join("") : `<p class="muted-sm">Chưa có thẻ Flashcard tự tạo nào.</p>`}
      `;
      body.querySelector("#cf-add-btn").addEventListener("click", () => {
        const front = body.querySelector("#cf-front").value.trim();
        const back = body.querySelector("#cf-back").value.trim();
        if (!front || !back) { gamify().showToast("Hãy nhập cả mặt trước và mặt sau!", "warning", "alert"); return; }
        gamify().addCustomFlashcard({ chapterId: Number(body.querySelector("#cf-ch").value), category: body.querySelector("#cf-cat").value.trim() || "Khái niệm", frontHtml: escHtml(front), backHtml: escHtml(back) });
        renderCustomizerStudio(container, onSync);
      });
      body.querySelectorAll("[data-del-cf]").forEach((b) => b.addEventListener("click", () => {
        gamify().deleteCustomFlashcard(b.dataset.delCf);
        renderCustomizerStudio(container, onSync);
      }));
      return;
    }

    // Notes
    body.innerHTML = `
      <div class="card-subtle" style="padding:16px;margin-bottom:16px;">
        <h4 style="margin:0 0 10px;">Thêm ghi chú cá nhân / tóm tắt slide giảng viên</h4>
        <div class="gdh-form-grid" style="margin-bottom:10px;">
          <div class="gdh-field"><label>Chương</label><select class="form-input" id="cn-ch">${[1, 2, 3, 4, 5].map((i) => `<option value="${i}">Chương ${i}</option>`).join("")}<option value="6">Phụ lục: Lý luận DH (đề cũ)</option></select></div>
          <div class="gdh-field"><label>Tiêu đề</label><input class="form-input" id="cn-title" placeholder="Vd: Thầy dặn trọng tâm thi cuối kỳ..." /></div>
        </div>
        <div class="gdh-field" style="margin-bottom:10px;"><label>Nội dung ghi chú</label><textarea class="gdh-textarea" id="cn-body" placeholder="Viết tóm tắt, mẹo nhớ hoặc câu thầy cô nhấn mạnh trên lớp..."></textarea></div>
        <button class="btn btn-primary btn-sm" id="cn-save-btn">${ico("plus", 14)} Lưu ghi chú</button>
      </div>
      ${custom.customNotes.length ? custom.customNotes.map((n) => `
        <div class="card-subtle" style="padding:13px 15px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div style="white-space:pre-wrap;flex:1;"><span class="tag accent mono">Ch.${n.chapterId}</span> <strong style="margin-left:6px;">${escHtml(n.title)}</strong><div style="margin-top:6px;font-size:0.89rem;line-height:1.5;">${escHtml(n.body)}</div></div>
          <button class="btn btn-ghost btn-sm" data-del-cn="${n.id}" style="color:var(--danger);">${ico("trash", 15)}</button>
        </div>
      `).join("") : `<p class="muted-sm">Chưa có ghi chú cá nhân nào.</p>`}
    `;
    body.querySelector("#cn-save-btn").addEventListener("click", () => {
      const title = body.querySelector("#cn-title").value.trim();
      const bText = body.querySelector("#cn-body").value.trim();
      if (!bText) { gamify().showToast("Hãy nhập nội dung ghi chú!", "warning", "alert"); return; }
      gamify().saveCustomNote({ chapterId: Number(body.querySelector("#cn-ch").value), title: title || "Ghi chú mới", body: bText });
      gamify().showToast("Đã lưu ghi chú!", "success", "checkCircle");
      renderCustomizerStudio(container, onSync);
    });
    body.querySelectorAll("[data-del-cn]").forEach((b) => b.addEventListener("click", () => {
      gamify().deleteCustomNote(b.dataset.delCn);
      renderCustomizerStudio(container, onSync);
    }));
  }

  window.GDH_PLANNER = { renderCaseWorkbench, renderCustomizerStudio };
})();
