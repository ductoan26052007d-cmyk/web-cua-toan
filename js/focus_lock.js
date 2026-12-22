/**
 * GDH Studio — Strict Study Screen Lock & Real-Time Leave/Return Presence Tracker
 * Features:
 *   1. Fullscreen Lock + ESC Keyboard Lock (where supported) + Instant Re-Entry Focus Shield
 *   2. Browser Exit/Close/Reload Guard (beforeunload) + Reload-Proof localStorage Lock Persistence
 *   3. Accurate Leave/Return Presence Engine (tracks tab switches, window blurs/Alt+Tab, fullscreen exits,
 *      exact timestamps & away durations, both during Focus Lock and across the entire study session)
 *   4. Anti-Impulse 3-Second Press-and-Hold Emergency Unlock
 */
(function () {
  "use strict";

  const ACTIVE_LOCK_KEY = "gdh_studio_active_focus_lock_v1";
  const BASE_DOC_TITLE = document.title || "GDH Studio — Giáo dục học ĐHSP TP.HCM";

  // Passive session tracking (from the moment the student opens GDH Studio)
  const presence = {
    isAway: false,
    awayStartedAt: 0,
    awayReason: "",
    blurTimer: null,
    suppressBlurUntil: 0,
    sessionLeaves: 0,
    sessionAwaySec: 0,
    sessionLogs: [] // { num, leftTime, returnTime, awaySec, reason, duringLock }
  };

  // Active Focus Lock session (persisted across F5 reloads until timer finishes or 3s emergency hold)
  let lockState = {
    active: false,
    startedAt: 0,
    endsAt: 0,
    durationMin: 25,
    goal: "Tập trung ôn thi Giáo dục học không xao nhãng",
    strictFullscreen: true,
    shieldOnReturn: true,
    withMusic: false,
    leaveCount: 0,
    awaySec: 0,
    fsExitCount: 0,
    lastReturnNotice: null, // { awaySec, reason, num }
    logs: []
  };

  // Draft setup options inside modal
  const setupCfg = {
    durationMin: 25,
    goal: "Tập trung ôn thi Giáo dục học không xao nhãng",
    strictFullscreen: true,
    shieldOnReturn: true,
    withMusic: false
  };

  let tickTimer = null;
  let holdRaf = null;
  let holdStartTs = 0;

  function gamify() { return window.GDH_GAMIFICATION; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function fmtMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function fmtDurationHuman(sec) {
    const s = Math.max(0, Math.round(sec));
    if (s < 60) return s + " giây";
    const m = Math.floor(s / 60);
    const r = s % 60;
    return r > 0 ? `${m}p ${r}s` : `${m} phút`;
  }

  function nowClockStr(ts) {
    const d = ts ? new Date(ts) : new Date();
    return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
  }

  function getRemainingSec() {
    if (!lockState.active) return 0;
    return Math.max(0, Math.ceil((lockState.endsAt - Date.now()) / 1000));
  }

  function getElapsedSec() {
    if (!lockState.active) return 0;
    const total = lockState.durationMin * 60;
    return Math.min(total, Math.max(0, Math.floor((Date.now() - lockState.startedAt) / 1000)));
  }

  function computePurityPct() {
    if (!lockState.active) return 100;
    const elapsed = Math.max(1, getElapsedSec());
    const timeRatio = Math.max(0, (elapsed - lockState.awaySec) / elapsed) * 100;
    const penalty = lockState.leaveCount * 3;
    return Math.max(0, Math.min(100, Math.round(timeRatio - penalty)));
  }

  function saveLockState() {
    try {
      if (lockState.active) {
        localStorage.setItem(ACTIVE_LOCK_KEY, JSON.stringify(lockState));
      } else {
        localStorage.removeItem(ACTIVE_LOCK_KEY);
      }
    } catch (e) {}
  }

  function restoreLockStateIfActive() {
    try {
      const raw = localStorage.getItem(ACTIVE_LOCK_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.active && Number(parsed.endsAt) > Date.now() + 1000) {
        lockState = Object.assign(lockState, parsed);
        lockState.logs = Array.isArray(parsed.logs) ? parsed.logs : [];
        // Count the reload attempt as 1 exit attempt so refreshing cannot silently bypass
        lockState.leaveCount = (lockState.leaveCount || 0) + 1;
        const tStr = nowClockStr();
        const entry = {
          num: lockState.leaveCount,
          leftTime: tStr,
          returnTime: tStr,
          awaySec: 1,
          reason: "Tải lại trang (F5) khi đang trong phiên khóa",
          duringLock: true
        };
        lockState.logs.unshift(entry);
        presence.sessionLeaves++;
        presence.sessionLogs.unshift(entry);
        if (gamify() && gamify().recordFocusLeaveHit) gamify().recordFocusLeaveHit();
        lockState.lastReturnNotice = {
          num: lockState.leaveCount,
          awaySec: 1,
          reason: "Phiên Khóa Tập Trung vẫn đang hiệu lực sau khi tải lại trang!"
        };
        if (window.GDH_PET && window.GDH_PET.onOwnerLeftAndReturned) {
          window.GDH_PET.onOwnerLeftAndReturned({
            awaySec: 3,
            reason: "Tải lại trang (F5) khi đang khóa",
            duringLock: true,
            totalLeaves: lockState.leaveCount
          });
        }
        saveLockState();
        startLockTicker();
        setTimeout(() => showFocusShield(), 80);
      } else {
        localStorage.removeItem(ACTIVE_LOCK_KEY);
      }
    } catch (e) {}
  }

  async function enterFullscreenSafe() {
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement) {
        if (el.requestFullscreen) await el.requestFullscreen();
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      }
      if (navigator.keyboard && typeof navigator.keyboard.lock === "function") {
        try { await navigator.keyboard.lock(["Escape"]); } catch (err) {}
      }
    } catch (e) {}
  }

  async function exitFullscreenSafe() {
    try {
      if (navigator.keyboard && typeof navigator.keyboard.unlock === "function") {
        try { navigator.keyboard.unlock(); } catch (err) {}
      }
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (e) {}
  }

  // ---- Presence Tracking Engine (Tab visibility + Window Alt+Tab + Fullscreen exit) ----
  function beginAway(reason, customStartTs) {
    if (presence.isAway) return;
    presence.isAway = true;
    presence.awayStartedAt = customStartTs || Date.now();
    presence.awayReason = reason || "Rời khỏi màn hình học tập";
    presence.sessionLeaves++;

    if (gamify() && gamify().recordFocusLeaveHit) {
      gamify().recordFocusLeaveHit();
    }

    if (lockState.active && getRemainingSec() > 0) {
      lockState.leaveCount++;
      saveLockState();
    }

    updateDocumentTitle();
    syncAllIndicators();
  }

  function endAway() {
    if (presence.blurTimer) {
      clearTimeout(presence.blurTimer);
      presence.blurTimer = null;
    }
    if (!presence.isAway) return;

    const now = Date.now();
    const awaySec = Math.max(1, Math.round((now - presence.awayStartedAt) / 1000));
    const leftClock = nowClockStr(presence.awayStartedAt);
    const retClock = nowClockStr(now);
    const reason = presence.awayReason;
    presence.isAway = false;
    presence.sessionAwaySec += awaySec;

    if (gamify() && gamify().recordFocusAwayDuration) {
      gamify().recordFocusAwayDuration(awaySec);
    }

    const logItem = {
      num: lockState.active ? lockState.leaveCount : presence.sessionLeaves,
      leftTime: leftClock,
      returnTime: retClock,
      awaySec,
      reason,
      duringLock: !!lockState.active
    };
    presence.sessionLogs.unshift(logItem);
    if (presence.sessionLogs.length > 30) presence.sessionLogs.length = 30;

    if (window.GDH_PET && window.GDH_PET.onOwnerLeftAndReturned) {
      window.GDH_PET.onOwnerLeftAndReturned({
        awaySec,
        reason,
        duringLock: !!lockState.active,
        totalLeaves: lockState.active ? lockState.leaveCount : presence.sessionLeaves
      });
    }

    if (lockState.active && getRemainingSec() > 0) {
      lockState.awaySec += awaySec;
      lockState.logs.unshift(logItem);
      if (lockState.logs.length > 30) lockState.logs.length = 30;
      lockState.lastReturnNotice = {
        num: lockState.leaveCount,
        awaySec,
        reason
      };
      saveLockState();
      if (!window.GDH_PET && gamify() && gamify().playTone) gamify().playTone("wrong");

      if (lockState.shieldOnReturn || (lockState.strictFullscreen && !document.fullscreenElement)) {
        showFocusShield();
      } else if (!window.GDH_PET && gamify() && gamify().showToast) {
        gamify().showToast(`Đã ghi nhận rời màn hình lần #${lockState.leaveCount} (${fmtDurationHuman(awaySec)}). Hãy tập trung!`, "warning", "alert");
      }
    } else if (!window.GDH_PET && awaySec >= 3 && gamify() && gamify().showToast) {
      gamify().showToast(`Chào mừng quay lại! Phiên này bạn đã ra ngoài ${presence.sessionLeaves} lần (${fmtDurationHuman(awaySec)}).`, "", "eye");
    }

    document.title = BASE_DOC_TITLE;
    syncAllIndicators();
    refreshModalIfOpen();
  }

  function updateDocumentTitle() {
    if (presence.isAway) {
      if (lockState.active) {
        document.title = `🔒 ĐANG KHÓA (${fmtMMSS(getRemainingSec())}) • Đã rời ${lockState.leaveCount} lần! Quay lại ngay!`;
      } else {
        document.title = `👀 Đang rời bài học (${presence.sessionLeaves} lần) — GDH Studio`;
      }
    } else if (lockState.active) {
      document.title = `🔒 ${fmtMMSS(getRemainingSec())} • Tập trung GDH Studio`;
    } else {
      document.title = BASE_DOC_TITLE;
    }
  }

  // ---- Start / Complete / Emergency Unlock ----
  async function startLock(opts) {
    const mins = Math.max(1, Math.min(240, Number((opts && opts.durationMin) || setupCfg.durationMin) || 25));
    const now = Date.now();
    lockState = {
      active: true,
      startedAt: now,
      endsAt: now + mins * 60 * 1000,
      durationMin: mins,
      goal: String((opts && opts.goal) !== undefined ? opts.goal : setupCfg.goal).trim() || "Tập trung học Giáo dục học",
      strictFullscreen: opts && opts.strictFullscreen !== undefined ? !!opts.strictFullscreen : !!setupCfg.strictFullscreen,
      shieldOnReturn: opts && opts.shieldOnReturn !== undefined ? !!opts.shieldOnReturn : !!setupCfg.shieldOnReturn,
      withMusic: opts && opts.withMusic !== undefined ? !!opts.withMusic : !!setupCfg.withMusic,
      leaveCount: 0,
      awaySec: 0,
      fsExitCount: 0,
      lastReturnNotice: null,
      logs: []
    };
    saveLockState();
    closeModal();

    if (lockState.strictFullscreen) {
      await enterFullscreenSafe();
    }
    if (lockState.withMusic && window.GDH_MUSIC && !window.GDH_MUSIC.isPlaying()) {
      window.GDH_MUSIC.play();
    } else if (window.GDH_MUSIC && window.GDH_MUSIC.onPomodoroToggle) {
      window.GDH_MUSIC.onPomodoroToggle(true);
    }

    startLockTicker();
    syncAllIndicators();
    if (gamify() && gamify().playTone) gamify().playTone("correct");
    if (gamify() && gamify().showToast) {
      gamify().showToast(`Đã khóa màn hình tập trung ${mins} phút! Chúc bạn học sâu 100%!`, "success", "lock");
    }
  }

  function startLockTicker() {
    if (tickTimer) clearInterval(tickTimer);
    tickTimer = setInterval(() => {
      if (!lockState.active) {
        clearInterval(tickTimer);
        tickTimer = null;
        return;
      }
      const rem = getRemainingSec();
      updateDocumentTitle();
      syncAllIndicators();
      updateLiveTimersInDom(rem);
      if (rem <= 0) {
        completeLockSession();
      }
    }, 1000);
  }

  function completeLockSession() {
    if (!lockState.active) return;
    const summary = {
      completed: true,
      durationMin: lockState.durationMin,
      actualMin: lockState.durationMin,
      leaveCount: lockState.leaveCount,
      awaySec: lockState.awaySec,
      purityPct: computePurityPct(),
      goal: lockState.goal
    };
    lockState.active = false;
    lockState.lastReturnNotice = null;
    saveLockState();
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
    hideFocusShield();
    exitFullscreenSafe();
    document.title = BASE_DOC_TITLE;

    if (gamify() && gamify().recordFocusSessionEnd) {
      gamify().recordFocusSessionEnd(summary);
    }
    syncAllIndicators();
    openCompletionSummaryModal(summary);
  }

  function emergencyUnlock() {
    if (!lockState.active) return;
    const actualMin = Math.max(0, Math.floor(getElapsedSec() / 60));
    const summary = {
      completed: false,
      durationMin: lockState.durationMin,
      actualMin,
      leaveCount: lockState.leaveCount,
      awaySec: lockState.awaySec,
      purityPct: computePurityPct(),
      goal: lockState.goal
    };
    lockState.active = false;
    lockState.lastReturnNotice = null;
    saveLockState();
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
    hideFocusShield();
    closeModal();
    exitFullscreenSafe();
    document.title = BASE_DOC_TITLE;

    if (gamify() && gamify().recordFocusSessionEnd) {
      gamify().recordFocusSessionEnd(summary);
    }
    syncAllIndicators();
    if (gamify() && gamify().showToast) {
      gamify().showToast(`Đã mở khóa khẩn cấp sau ${actualMin} phút (Ra/vào: ${summary.leaveCount} lần).`, "warning", "unlock");
    }
  }

  // ---- Focus Shield Overlay (Blocks accidental ESC / Alt+Tab exits while locked) ----
  function showFocusShield() {
    if (!lockState.active || getRemainingSec() <= 0) return;
    let shield = document.getElementById("gdh-focus-shield");
    if (!shield) {
      shield = document.createElement("div");
      shield.id = "gdh-focus-shield";
      shield.className = "focus-shield-backdrop no-print";
      document.body.appendChild(shield);
    }
    const rem = getRemainingSec();
    const purity = computePurityPct();
    const needFs = lockState.strictFullscreen && !document.fullscreenElement;
    const notice = lockState.lastReturnNotice;

    shield.innerHTML = `
      <div class="focus-shield-card">
        <div class="focus-shield-icon">${ico("lock", 28)}</div>
        <div class="tag danger mono" style="margin-bottom:8px;">CHẾ ĐỘ KHÓA MÀN HÌNH HỌC TẬP ĐANG BẬT</div>
        <h2 style="margin:0 0 6px;font-size:1.45rem;">${needFs ? "Bạn vừa thoát Toàn màn hình!" : "Phát hiện rời khỏi khu vực học tập!"}</h2>
        <p class="muted" style="margin:0 auto 16px;max-width:500px;font-size:0.93rem;">
          ${notice
            ? `Lần rời <strong>#${notice.num}</strong> • Thời gian ra ngoài vừa rồi: <strong>${fmtDurationHuman(notice.awaySec)}</strong> (${escHtml(notice.reason)}).`
            : "Màn hình đang được khóa để bảo vệ sự tập trung cao nhất cho mục tiêu của bạn."}
        </p>

        <div class="focus-shield-timer mono" data-flock-live-timer="1">${fmtMMSS(rem)}</div>
        <div class="muted-sm" style="margin-bottom:14px;">Mục tiêu: <strong>${escHtml(lockState.goal)}</strong></div>

        ${window.GDH_PET && window.GDH_PET.renderShieldRoastHtml ? window.GDH_PET.renderShieldRoastHtml() : ""}

        <div class="focus-metrics-grid" style="margin-bottom:20px;">
          <div class="focus-metric-box">
            <div class="muted-sm">Số lần ra/vào</div>
            <div class="num mono" style="color:${lockState.leaveCount === 0 ? "var(--success)" : "var(--danger)"};">${lockState.leaveCount}</div>
          </div>
          <div class="focus-metric-box">
            <div class="muted-sm">TG rời màn hình</div>
            <div class="num mono">${fmtDurationHuman(lockState.awaySec)}</div>
          </div>
          <div class="focus-metric-box">
            <div class="muted-sm">Độ thuần tập trung</div>
            <div class="num mono" style="color:${purity >= 90 ? "var(--success)" : "var(--warning)"};">${purity}%</div>
          </div>
        </div>

        <button type="button" class="btn btn-primary btn-lg" id="fshield-resume-btn" style="width:100%;justify-content:center;font-size:1rem;padding:13px 20px;">
          ${ico("shield", 18)} ${needFs ? "Bật lại Toàn màn hình &amp; Học tiếp ngay" : "Quay lại bài học ngay"}
        </button>

        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border-color);width:100%;">
          ${renderHoldUnlockButtonHtml("fshield-hold-unlock")}
        </div>
      </div>
    `;

    shield.querySelector("#fshield-resume-btn").addEventListener("click", async () => {
      lockState.lastReturnNotice = null;
      saveLockState();
      if (lockState.strictFullscreen) {
        await enterFullscreenSafe();
      }
      hideFocusShield();
    });
    bindHoldUnlockButton(shield.querySelector("#fshield-hold-unlock"));
  }

  function hideFocusShield() {
    const el = document.getElementById("gdh-focus-shield");
    if (el) el.remove();
  }

  function renderHoldUnlockButtonHtml(btnId) {
    return `
      <button type="button" class="hold-unlock-btn" id="${btnId}">
        <span class="hold-unlock-fill"></span>
        <span class="hold-unlock-label">${ico("unlock", 14)} Nhấn &amp; giữ 3 giây nếu cần mở khóa khẩn cấp</span>
      </button>
    `;
  }

  function bindHoldUnlockButton(btn) {
    if (!btn) return;
    const fill = btn.querySelector(".hold-unlock-fill");
    const lbl = btn.querySelector(".hold-unlock-label");
    const HOLD_MS = 3000;

    const cancelHold = () => {
      if (holdRaf) { cancelAnimationFrame(holdRaf); holdRaf = null; }
      holdStartTs = 0;
      if (fill) fill.style.width = "0%";
      if (lbl) lbl.innerHTML = `${ico("unlock", 14)} Nhấn &amp; giữ 3 giây nếu cần mở khóa khẩn cấp`;
      btn.classList.remove("holding");
    };

    const startHold = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      cancelHold();
      holdStartTs = performance.now();
      btn.classList.add("holding");

      const step = (now) => {
        if (!holdStartTs) return;
        const elapsed = now - holdStartTs;
        const pct = Math.min(100, (elapsed / HOLD_MS) * 100);
        if (fill) fill.style.width = pct.toFixed(1) + "%";
        const secLeft = Math.max(0.1, ((HOLD_MS - elapsed) / 1000)).toFixed(1);
        if (lbl) lbl.innerHTML = `${ico("unlock", 14)} Đang mở khóa khẩn cấp... giữ thêm ${secLeft}s`;
        if (elapsed >= HOLD_MS) {
          cancelHold();
          emergencyUnlock();
          return;
        }
        holdRaf = requestAnimationFrame(step);
      };
      holdRaf = requestAnimationFrame(step);
    };

    btn.addEventListener("mousedown", startHold);
    btn.addEventListener("touchstart", startHold, { passive: false });
    ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach((ev) => {
      btn.addEventListener(ev, cancelHold);
    });
  }

  // ---- Focus Lock Setup & Discipline Monitor Modal ----
  function closeModal() {
    const el = document.getElementById("gdh-focus-modal-backdrop");
    if (el) el.remove();
  }

  function refreshModalIfOpen() {
    if (document.getElementById("gdh-focus-modal-backdrop")) {
      openModal();
    }
  }

  function renderLogsListHtml(logs, emptyText) {
    if (!logs || !logs.length) {
      return `<div class="card-subtle" style="padding:14px;text-align:center;font-size:0.84rem;" class="muted-sm">${ico("checkCircle", 15)} ${escHtml(emptyText)}</div>`;
    }
    return `
      <div class="focus-log-list">
        ${logs.slice(0, 12).map((lg) => `
          <div class="focus-log-row">
            <span class="tag ${lg.duringLock ? "danger" : "warning"} mono" style="font-size:0.7rem;">Lần #${lg.num}</span>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:600;font-size:0.83rem;">${escHtml(lg.reason)}</div>
              <div class="muted-sm mono" style="font-size:0.73rem;">Rời: ${escHtml(lg.leftTime)} → Vào lại: ${escHtml(lg.returnTime)}</div>
            </div>
            <span class="tag mono" style="font-size:0.73rem;">${fmtDurationHuman(lg.awaySec)}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function openModal() {
    closeModal();
    const fs = (gamify() && gamify().getFocusStats) ? gamify().getFocusStats() : {
      completedSessions: 0, zeroExitSessions: 0, totalFocusedMinutes: 0, todayFocusedMinutes: 0, todayLeaveCount: 0, todayAwaySec: 0, recentSessions: []
    };

    const backdrop = document.createElement("div");
    backdrop.id = "gdh-focus-modal-backdrop";
    backdrop.className = "kpeek-backdrop no-print";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    if (lockState.active) {
      const rem = getRemainingSec();
      const totalSec = Math.max(1, lockState.durationMin * 60);
      const donePct = Math.min(100, Math.round(((totalSec - rem) / totalSec) * 100));
      const purity = computePurityPct();

      backdrop.innerHTML = `
        <div class="kpeek-modal" style="max-width:680px;">
          <div class="kpeek-head">
            <div>
              <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;">
                <span class="tag danger mono">${ico("lock", 12)} ĐANG KHÓA MÀN HÌNH HỌC TẬP</span>
                <span class="tag accent mono">${lockState.durationMin} phút</span>
              </div>
              <h3 style="margin:0;font-size:1.18rem;">${escHtml(lockState.goal)}</h3>
            </div>
            <button type="button" class="icon-btn" id="flock-close" aria-label="Thu gọn để làm bài tiếp">${ico("x", 18)}</button>
          </div>
          <div class="kpeek-body">
            <div style="text-align:center;padding:12px 0 16px;">
              <div class="focus-shield-timer mono" data-flock-live-timer="1" style="margin:0 0 8px;">${fmtMMSS(rem)}</div>
              <div class="mini-progress-track" style="height:8px;max-width:360px;margin:0 auto 8px;">
                <div class="mini-progress-fill" data-flock-live-bar="1" style="width:${donePct}%;background:var(--accent);"></div>
              </div>
              <div class="muted-sm" style="font-size:0.82rem;">Hoàn thành đủ giờ với <strong>0 lần rời màn hình</strong> sẽ nhận thêm <strong>+25 XP thưởng Kỷ luật</strong>!</div>
            </div>

            <div class="focus-metrics-grid" style="margin-bottom:16px;">
              <div class="focus-metric-box">
                <div class="muted-sm">Ra / vào phiên này</div>
                <div class="num mono" style="color:${lockState.leaveCount === 0 ? "var(--success)" : "var(--danger)"};">${lockState.leaveCount} lần</div>
              </div>
              <div class="focus-metric-box">
                <div class="muted-sm">Tổng TG rời web</div>
                <div class="num mono">${fmtDurationHuman(lockState.awaySec)}</div>
              </div>
              <div class="focus-metric-box">
                <div class="muted-sm">Độ thuần tập trung</div>
                <div class="num mono" style="color:${purity >= 90 ? "var(--success)" : "var(--warning)"};">${purity}%</div>
              </div>
            </div>

            <div style="font-weight:800;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.04em;color:var(--text-secondary);margin-bottom:8px;">
              Nhật ký Ra / Vào trong phiên khóa (${lockState.logs.length})
            </div>
            ${renderLogsListHtml(lockState.logs, "Tuyệt vời! Bạn chưa rời màn hình lần nào trong phiên khóa này.")}
          </div>
          <div class="kpeek-foot" style="flex-direction:column;align-items:stretch;gap:10px;">
            <button type="button" class="btn btn-primary" id="flock-continue-study" style="width:100%;justify-content:center;">
              ${ico("book", 15)} Thu gọn bảng &amp; Tiếp tục học trên web
            </button>
            ${renderHoldUnlockButtonHtml("flock-modal-hold-unlock")}
          </div>
        </div>
      `;

      document.body.appendChild(backdrop);
      const closeContinue = async () => {
        closeModal();
        if (lockState.active && lockState.strictFullscreen && !document.fullscreenElement) {
          await enterFullscreenSafe();
        }
      };
      backdrop.querySelector("#flock-close").addEventListener("click", closeContinue);
      backdrop.querySelector("#flock-continue-study").addEventListener("click", closeContinue);
      backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeContinue(); });
      bindHoldUnlockButton(backdrop.querySelector("#flock-modal-hold-unlock"));
      return;
    }

    // SETUP MODE (Not currently locked)
    const goalPresets = [
      "Học sâu lý thuyết & sơ đồ chương đang học",
      "Giải 1 đề thi thử 50 câu không tra tài liệu",
      "Ôn sạch Sổ câu từng làm sai & Điền khuyết"
    ];

    backdrop.innerHTML = `
      <div class="kpeek-modal" style="max-width:720px;">
        <div class="kpeek-head">
          <div>
            <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;">
              <span class="tag accent mono">${ico("lock", 12)} KỶ LUẬT PHÒNG HỌC</span>
              <span class="tag success mono">Hôm nay: ${fs.todayFocusedMinutes || 0} phút khóa • ${fs.zeroExitSessions || 0} phiên 0 thoát</span>
            </div>
            <h3 style="margin:0;font-size:1.2rem;">Khóa Màn Hình Tập Trung &amp; Giám Sát Ra/Vào</h3>
          </div>
          <button type="button" class="icon-btn" id="flock-close" aria-label="Đóng">${ico("x", 18)}</button>
        </div>

        <div class="kpeek-body">
          <!-- Live Session Presence Summary -->
          <div class="card-subtle" style="padding:13px 15px;margin-bottom:16px;border-left:3.5px solid ${presence.sessionLeaves === 0 ? "var(--success)" : "var(--warning)"};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
              <div>
                <div style="font-weight:800;font-size:0.9rem;">Theo dõi Ra / Vào khi đang học</div>
                <div class="muted-sm" style="font-size:0.78rem;">Tự động đếm mỗi lần bạn chuyển tab hoặc Alt+Tab sang ứng dụng khác</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <span class="tag ${presence.sessionLeaves === 0 ? "success" : "warning"} mono">Phiên mở web này: ${presence.sessionLeaves} lần (${fmtDurationHuman(presence.sessionAwaySec)})</span>
                <span class="tag mono">Cả ngày hôm nay: ${fs.todayLeaveCount || 0} lần</span>
              </div>
            </div>
            ${presence.sessionLogs.length ? `
              <details style="font-size:0.82rem;">
                <summary style="cursor:pointer;font-weight:700;color:var(--accent);">Xem chi tiết ${presence.sessionLogs.length} lần ra/vào gần nhất</summary>
                <div style="margin-top:8px;">${renderLogsListHtml(presence.sessionLogs, "")}</div>
              </details>
            ` : `<div class="muted-sm" style="font-size:0.8rem;color:var(--success);font-weight:600;">${ico("checkCircle", 13)} Bạn chưa rời màn hình học tập lần nào từ lúc mở trang!</div>`}
          </div>

          <!-- Duration Picker -->
          <div style="margin-bottom:14px;">
            <label style="display:block;font-size:0.82rem;font-weight:800;color:var(--text-secondary);margin-bottom:7px;">1. Chọn thời gian khóa màn hình (không thể thoát giữa chừng)</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              ${[15, 25, 45, 60, 90].map((m) => `
                <button type="button" class="btn ${setupCfg.durationMin === m ? "btn-primary" : "btn-outline"} btn-sm" data-flock-dur="${m}">${m} phút</button>
              `).join("")}
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;font-weight:600;margin-left:auto;">
                Tùy chỉnh:
                <input type="number" id="flock-custom-min" class="form-input mono" min="5" max="240" value="${setupCfg.durationMin}" style="width:74px;padding:5px 8px;" /> phút
              </label>
            </div>
          </div>

          <!-- Goal Input -->
          <div style="margin-bottom:14px;">
            <label style="display:block;font-size:0.82rem;font-weight:800;color:var(--text-secondary);margin-bottom:6px;">2. Cam kết mục tiêu phiên học này</label>
            <input type="text" id="flock-goal-inp" class="form-input" value="${escHtml(setupCfg.goal)}" placeholder="Nhập mục tiêu cụ thể..." style="margin-bottom:7px;" />
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${goalPresets.map((g) => `<button type="button" class="tag" data-flock-goal="${escHtml(g)}" style="cursor:pointer;border:1px solid var(--border-color);">${escHtml(g)}</button>`).join("")}
            </div>
          </div>

          <!-- Protection Switches -->
          <div style="margin-bottom:14px;">
            <label style="display:block;font-size:0.82rem;font-weight:800;color:var(--text-secondary);margin-bottom:7px;">3. Chế độ khóa bảo vệ sự tập trung</label>
            <div style="display:flex;flex-direction:column;gap:8px;" class="card-subtle">
              <div style="padding:12px 14px;display:flex;flex-direction:column;gap:9px;">
                <label style="display:flex;align-items:flex-start;gap:9px;cursor:pointer;font-size:0.86rem;">
                  <input type="checkbox" id="flock-opt-fs" ${setupCfg.strictFullscreen ? "checked" : ""} style="margin-top:3px;" />
                  <span><strong>Khóa Toàn màn hình (Fullscreen) &amp; Chặn phím ESC:</strong> Ẩn toàn bộ thanh tab trình duyệt &amp; Taskbar. Nếu thoát toàn màn hình sẽ bật màn chắn yêu cầu quay lại ngay.</span>
                </label>
                <label style="display:flex;align-items:flex-start;gap:9px;cursor:pointer;font-size:0.86rem;">
                  <input type="checkbox" id="flock-opt-shield" ${setupCfg.shieldOnReturn ? "checked" : ""} style="margin-top:3px;" />
                  <span><strong>Chặn đóng web &amp; Cảnh báo mỗi lần ra/vào:</strong> Ngăn đóng tab (<kbd class="kbd-hint">Ctrl+W</kbd>, <kbd class="kbd-hint">F5</kbd>), tự khôi phục khóa nếu tải lại trang và ghi biên bản từng giây rời khỏi web.</span>
                </label>
                <label style="display:flex;align-items:center;gap:9px;cursor:pointer;font-size:0.86rem;">
                  <input type="checkbox" id="flock-opt-music" ${setupCfg.withMusic ? "checked" : ""} />
                  <span><strong>Tự động bật Nhạc nền tập trung</strong> khi bắt đầu khóa</span>
                </label>
              </div>
            </div>
          </div>

          ${(fs.recentSessions && fs.recentSessions.length) ? `
            <div>
              <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--text-secondary);margin-bottom:6px;">Lịch sử các phiên khóa gần đây</div>
              <div style="display:flex;flex-direction:column;gap:5px;">
                ${fs.recentSessions.slice(0, 3).map((s) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 11px;border-radius:9px;background:var(--bg-subtle);font-size:0.8rem;">
                    <span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;">${escHtml(s.goal)}</span>
                    <span class="mono muted-sm">${s.actualMin}/${s.durationMin}p • Ra: ${s.leaveCount} lần</span>
                    <span class="tag ${s.completed ? (s.leaveCount === 0 ? "success" : "accent") : "warning"} mono">${s.completed ? `${s.purityPct}%` : "Mở sớm"}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>

        <div class="kpeek-foot">
          <span class="muted-sm" style="font-size:0.8rem;">Thưởng hoàn thành: <strong>+${Math.min(90, Math.max(20, Math.round(setupCfg.durationMin * 1.4)))} XP</strong> (+25 XP nếu 0 lần rời web)</span>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-ghost btn-sm" id="flock-cancel">Để sau</button>
            <button type="button" class="btn btn-primary" id="flock-start-btn">${ico("lock", 15)} Bắt đầu Khóa Tập Trung (${setupCfg.durationMin} phút)</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    backdrop.querySelector("#flock-close").addEventListener("click", closeModal);
    backdrop.querySelector("#flock-cancel").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });

    const syncDraftInputs = () => {
      const customMin = backdrop.querySelector("#flock-custom-min");
      const goalInp = backdrop.querySelector("#flock-goal-inp");
      const optFs = backdrop.querySelector("#flock-opt-fs");
      const optSh = backdrop.querySelector("#flock-opt-shield");
      const optMu = backdrop.querySelector("#flock-opt-music");
      if (customMin) setupCfg.durationMin = Math.max(5, Math.min(240, Number(customMin.value) || 25));
      if (goalInp) setupCfg.goal = goalInp.value;
      if (optFs) setupCfg.strictFullscreen = optFs.checked;
      if (optSh) setupCfg.shieldOnReturn = optSh.checked;
      if (optMu) setupCfg.withMusic = optMu.checked;
    };

    backdrop.querySelectorAll("[data-flock-dur]").forEach((b) => b.addEventListener("click", () => {
      syncDraftInputs();
      setupCfg.durationMin = Number(b.dataset.flockDur);
      openModal();
    }));
    const minInp = backdrop.querySelector("#flock-custom-min");
    if (minInp) minInp.addEventListener("change", () => {
      syncDraftInputs();
      openModal();
    });
    backdrop.querySelectorAll("[data-flock-goal]").forEach((b) => b.addEventListener("click", () => {
      const gi = backdrop.querySelector("#flock-goal-inp");
      if (gi) {
        gi.value = b.dataset.flockGoal;
        setupCfg.goal = gi.value;
      }
    }));

    backdrop.querySelector("#flock-start-btn").addEventListener("click", () => {
      syncDraftInputs();
      startLock(setupCfg);
    });
  }

  function openCompletionSummaryModal(summary) {
    closeModal();
    const backdrop = document.createElement("div");
    backdrop.id = "gdh-focus-modal-backdrop";
    backdrop.className = "kpeek-backdrop no-print";
    backdrop.innerHTML = `
      <div class="kpeek-modal" style="max-width:540px;text-align:center;">
        <div class="kpeek-body" style="padding:30px 26px;">
          <div style="width:60px;height:60px;border-radius:18px;background:var(--success-soft);color:var(--success);display:inline-flex;align-items:center;justify-content:center;margin-bottom:12px;">
            ${ico("trophy", 30)}
          </div>
          <div class="tag success mono" style="margin-bottom:8px;">HOÀN THÀNH PHIÊN KHÓA TẬP TRUNG</div>
          <h2 style="margin:0 0 6px;">Tuyệt vời! Bạn đã giữ trọn ${summary.durationMin} phút!</h2>
          <p class="muted-sm" style="margin:0 0 18px;">Mục tiêu: <strong>${escHtml(summary.goal)}</strong></p>

          <div class="focus-metrics-grid" style="margin-bottom:20px;">
            <div class="focus-metric-box">
              <div class="muted-sm">Số lần ra/vào</div>
              <div class="num mono" style="color:${summary.leaveCount === 0 ? "var(--success)" : "var(--warning)"};">${summary.leaveCount} lần</div>
            </div>
            <div class="focus-metric-box">
              <div class="muted-sm">TG rời màn hình</div>
              <div class="num mono">${fmtDurationHuman(summary.awaySec)}</div>
            </div>
            <div class="focus-metric-box">
              <div class="muted-sm">Độ thuần tập trung</div>
              <div class="num mono" style="color:var(--success);">${summary.purityPct}%</div>
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-lg" id="flock-done-ok" style="width:100%;justify-content:center;">
            ${ico("check", 16)} Tuyệt vời, tiếp tục chinh phục GDH!
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
    backdrop.querySelector("#flock-done-ok").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });
  }

  // ---- Header Pill & Bottom-Left Floating Dock Sync ----
  function updateLiveTimersInDom(remSec) {
    document.querySelectorAll("[data-flock-live-timer]").forEach((el) => {
      el.textContent = fmtMMSS(remSec);
    });
    const bar = document.querySelector("[data-flock-live-bar]");
    if (bar && lockState.active) {
      const total = Math.max(1, lockState.durationMin * 60);
      bar.style.width = Math.min(100, Math.round(((total - remSec) / total) * 100)) + "%";
    }
  }

  function ensureFloatingFocusDock() {
    if (document.getElementById("gdh-focus-dock")) return;
    const dock = document.createElement("div");
    dock.id = "gdh-focus-dock";
    dock.className = "focus-fab-dock no-print";
    dock.innerHTML = `<button type="button" id="gdh-focus-dock-btn" class="focus-fab-btn" title="Khóa màn hình học tập &amp; Xem nhật ký ra/vào"></button>`;
    document.body.appendChild(dock);
    dock.querySelector("#gdh-focus-dock-btn").addEventListener("click", () => openModal());
  }

  function syncAllIndicators() {
    document.body.classList.toggle("focus-lock-active", !!lockState.active);
    const rem = getRemainingSec();

    // 1. Header pill (#pomodoro-pill upgraded)
    const pill = document.getElementById("pomodoro-pill");
    if (pill) {
      pill.classList.toggle("running", !!lockState.active);
      if (lockState.active) {
        const lv = lockState.leaveCount;
        pill.innerHTML = `${ico("lock", 14)} <span class="mono">${fmtMMSS(rem)}</span> <span class="flock-exit-chip ${lv === 0 ? "clean" : "warn"}">Ra: ${lv}</span>`;
      } else {
        const lv = presence.sessionLeaves;
        pill.innerHTML = `${ico("lock", 14)} <span>Khóa tập trung</span>${lv > 0 ? ` <span class="flock-exit-chip warn mono">Ra: ${lv}</span>` : ""}`;
      }
    }

    // 2. Floating bottom-left Focus Dock (visible whenever locked, or inside Exam Room / Lesson Focus Mode / Mobile)
    const dockBtn = document.getElementById("gdh-focus-dock-btn");
    if (dockBtn) {
      dockBtn.classList.toggle("locked", !!lockState.active);
      if (lockState.active) {
        dockBtn.innerHTML = `${ico("lock", 14)} <span class="mono">${fmtMMSS(rem)}</span> <span class="flock-exit-chip ${lockState.leaveCount === 0 ? "clean" : "warn"} mono">Ra/vào: ${lockState.leaveCount}</span>`;
      } else {
        dockBtn.innerHTML = `${ico("lock", 14)} <span>Khóa tập trung</span> <span class="flock-exit-chip ${presence.sessionLeaves === 0 ? "clean" : "warn"} mono">Ra/vào: ${presence.sessionLeaves}</span>`;
      }
    }

    // 3. Exam Room live leave badge if present
    const erBadge = document.getElementById("er-live-leave-badge");
    if (erBadge) {
      const base = Number(erBadge.dataset.baseLeaves || 0);
      const snap = Number(erBadge.dataset.startLeaves || 0);
      const diff = base + Math.max(0, presence.sessionLeaves - snap);
      erBadge.className = `tag ${diff === 0 ? "success" : "danger"} mono`;
      erBadge.textContent = `Ra ngoài: ${diff} lần`;
    }
  }

  function init() {
    ensureFloatingFocusDock();

    // Suppress false blur from native <select>, date/file inputs, or print
    document.addEventListener("mousedown", (e) => {
      const t = e.target && e.target.closest("select, input[type='date'], input[type='file'], #cs-print-btn");
      if (t) presence.suppressBlurUntil = Date.now() + 2500;
    }, true);
    window.addEventListener("beforeprint", () => { presence.suppressBlurUntil = Date.now() + 15000; });

    // 1. Tab switch / Browser minimize detection (instant)
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        beginAway("Chuyển sang tab khác / Thu nhỏ trình duyệt");
      } else if (document.hasFocus()) {
        endAway();
      }
    });

    // 2. Alt+Tab / Clicking another desktop app detection (1.2s debounce prevents native popup false positives)
    window.addEventListener("blur", () => {
      if (presence.isAway) return;
      if (Date.now() < presence.suppressBlurUntil) return;
      if (presence.blurTimer) clearTimeout(presence.blurTimer);
      const blurTs = Date.now();
      presence.blurTimer = setTimeout(() => {
        if (!document.hasFocus() && Date.now() >= presence.suppressBlurUntil) {
          beginAway("Chuyển cửa sổ sang ứng dụng khác (Alt+Tab)", blurTs);
        }
      }, 1200);
    });

    window.addEventListener("focus", () => {
      endAway();
    });

    // 3. Fullscreen exit guard while locked
    document.addEventListener("fullscreenchange", () => {
      if (lockState.active && lockState.strictFullscreen && !document.fullscreenElement && getRemainingSec() > 0) {
        lockState.fsExitCount = (lockState.fsExitCount || 0) + 1;
        const tStr = nowClockStr();
        lockState.logs.unshift({
          num: lockState.leaveCount + lockState.fsExitCount,
          leftTime: tStr,
          returnTime: tStr,
          awaySec: 1,
          reason: "Thoát chế độ Toàn màn hình (nhấn ESC / F11)",
          duringLock: true
        });
        saveLockState();
        if (!presence.isAway && window.GDH_PET && window.GDH_PET.onOwnerLeftAndReturned) {
          window.GDH_PET.onOwnerLeftAndReturned({
            awaySec: 2,
            reason: "Thoát Toàn màn hình (ESC)",
            duringLock: true,
            totalLeaves: lockState.leaveCount + lockState.fsExitCount
          });
        } else if (gamify() && gamify().playTone) {
          gamify().playTone("wrong");
        }
        showFocusShield();
      }
    });

    // 4. Block tab close / browser exit / F5 reload while locked
    window.addEventListener("beforeunload", (e) => {
      if (lockState.active && getRemainingSec() > 0) {
        saveLockState();
        e.preventDefault();
        e.returnValue = "Bạn đang trong phiên Khóa Màn Hình Tập Trung! Hãy hoàn thành bài học trước khi thoát.";
        return e.returnValue;
      }
    });

    restoreLockStateIfActive();
    syncAllIndicators();
  }

  window.GDH_FOCUS_LOCK = {
    init,
    openModal,
    startLock,
    isLocked: () => !!lockState.active,
    getSessionLeaves: () => presence.sessionLeaves,
    getSessionAwaySec: () => presence.sessionAwaySec,
    getSessionLogs: () => presence.sessionLogs.slice(),
    getLockState: () => Object.assign({}, lockState)
  };
})();
