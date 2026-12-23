/**
 * GDH Studio — Gamification, Persistence, Sound, Confetti & Customizer Preferences
 * Uses isolated localStorage key gdh_studio_state_v1 (never collides with Gauss Studio).
 */
(function () {
  const STORAGE_KEY = "gdh_studio_state_v1";
  const CUSTOM_DATA_KEY = "gdh_studio_custom_items_v1";

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  const THEMES = [
    { id: "ivory",     name: "Giấy Học Thuật",   mode: "light", desc: "Sáng gọn • Cobalt",      bg: "#f7f6f2", card: "#ffffff", c1: "#2563eb", c2: "#0891b2" },
    { id: "matcha",    name: "Trà Xanh Matcha",  mode: "light", desc: "Dịu mắt • Ngọc lục",     bg: "#f1f5ef", card: "#ffffff", c1: "#0f766e", c2: "#16a34a" },
    { id: "sakura",    name: "Hoàng Hôn Sakura", mode: "light", desc: "Ấm áp • Hồng tím",       bg: "#fdf6f6", card: "#ffffff", c1: "#e11d48", c2: "#9333ea" },
    { id: "obsidian",  name: "Vũ Trụ Obsidian",  mode: "dark",  desc: "Tối sâu • Xanh lam",     bg: "#080b14", card: "#111829", c1: "#60a5fa", c2: "#22d3ee" },
    { id: "cyber",     name: "Neon Sư phạm",     mode: "dark",  desc: "Hiện đại • Tím Cyan",    bg: "#090615", card: "#150f2a", c1: "#c084fc", c2: "#22d3ee" },
    { id: "espresso",  name: "Thư Viện Cổ Điển", mode: "dark",  desc: "Ấm áp • Hổ phách",       bg: "#110d0a", card: "#201914", c1: "#f59e0b", c2: "#fb7185" },
    { id: "minecraft", name: "Minecraft Voxel",  mode: "dark",  desc: "Khối vuông 3D • Emerald", bg: "#141a13", card: "#1f291d", c1: "#4ade80", c2: "#38bdf8", voxel: true }
  ];

  function normalizeTheme(id) {
    if (id === "light") return "ivory";
    if (id === "dark") return "obsidian";
    return THEMES.some((t) => t.id === id) ? id : "ivory";
  }

  function getThemeMeta(id) {
    const norm = normalizeTheme(id);
    return THEMES.find((t) => t.id === norm) || THEMES[0];
  }

  const SOUND_STYLES = [
    { id: "marimba", name: "Mộc cầm ấm" },
    { id: "crystal", name: "Chuông pha lê" },
    { id: "piano",   name: "Piano dịu" },
    { id: "bubble",  name: "Giọt nước" }
  ];

  function defaultPrefs() {
    return {
      brandName: "GDH Studio",
      courseSubtitle: "Giáo dục học (4 tín chỉ) • ĐHSP TP.HCM",
      examDate: "",
      fontScale: 100,          // 95 | 100 | 108 | 115
      correctSound: "marimba", // "marimba" | "crystal" | "piano" | "bubble"
      musicTrack: "lofi_rain", // "lofi_rain" | "deep_ambient" | "kalimba_zen" | "alpha_focus" | "brown_rain"
      musicVolume: 45,         // 0..100
      autoMusicOnPomodoro: false,
      showDisputeNotes: true,
      showSourceBadges: true,
      shuffleExamOptions: false,
      defaultInstantFeedback: true,
      defaultExamMinutes: 45
    };
  }

  function defaultState() {
    return {
      xp: 0,
      streak: 1,
      lastActiveDate: todayStr(),
      soundEnabled: true,
      theme: "ivory",
      chaptersRead: [],
      sectionsMastered: [],
      quizzesCorrectIds: [],
      quizzesAttempted: 0,
      flashcardsMastered: [],
      situationsCompleted: [],
      examsCompleted: [],
      examBestScores: {},
      diagramsUsed: [],
      arenaBestScore: 0,
      arenaBestCombo: 0,
      unlockedBadges: [],
      wrongQuizMap: {},
      wrongHistoryMap: {},
      bookmarkedQuizIds: [],
      flashcardRatings: {},
      clozeSolvedCount: 0,
      lastActivity: null,
      focusStats: {
        completedSessions: 0,
        zeroExitSessions: 0,
        totalFocusedMinutes: 0,
        todayDate: todayStr(),
        todayFocusedMinutes: 0,
        todayLeaveCount: 0,
        todayAwaySec: 0,
        recentSessions: []
      },
      remediatedCount: 0,
      mockExamsHistory: [],
      chapterQuizState: {},
      examDrafts: {},
      selfStudyProgress: { stageBySec: {}, exStepsBySec: {}, checksBySec: {} },
      prefs: defaultPrefs(),
      daily: {
        date: todayStr(),
        daily_quiz_correct: 0,
        daily_flashcard: 0,
        daily_diagram: 0,
        daily_exam: 0,
        claimedQuests: []
      }
    };
  }

  function defaultCustomData() {
    return {
      customQuizzes: [],     // { id, chapterId, questionHtml, options, correctIndex, explanationHtml, tip, source }
      customFlashcards: [],  // { id, chapterId, category, frontHtml, backHtml }
      customNotes: []        // { id, chapterId, title, body, updatedAt }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaultState(), parsed);
      merged.daily = Object.assign(defaultState().daily, parsed.daily || {});
      merged.prefs = Object.assign(defaultPrefs(), parsed.prefs || {});
      if (!merged.wrongQuizMap || typeof merged.wrongQuizMap !== "object") merged.wrongQuizMap = {};
      if (!merged.wrongHistoryMap || typeof merged.wrongHistoryMap !== "object") merged.wrongHistoryMap = {};
      // Backfill wrongHistoryMap from any existing wrongQuizMap entries
      Object.keys(merged.wrongQuizMap).forEach((qid) => {
        const w = merged.wrongQuizMap[qid];
        if (w && !merged.wrongHistoryMap[qid]) {
          merged.wrongHistoryMap[qid] = {
            count: w.count || 1,
            lastChosen: typeof w.lastChosen === "number" ? w.lastChosen : -1,
            firstAt: w.at || new Date().toISOString(),
            lastWrongAt: w.at || new Date().toISOString(),
            fixedCount: 0,
            status: "unfixed"
          };
        }
      });
      if (!merged.chapterQuizState || typeof merged.chapterQuizState !== "object") merged.chapterQuizState = {};
      if (!merged.examDrafts || typeof merged.examDrafts !== "object") merged.examDrafts = {};
      if (!merged.selfStudyProgress || typeof merged.selfStudyProgress !== "object") {
        merged.selfStudyProgress = { stageBySec: {}, exStepsBySec: {}, checksBySec: {} };
      }
      if (!Array.isArray(merged.mockExamsHistory)) merged.mockExamsHistory = [];
      if (!Array.isArray(merged.sectionsMastered)) merged.sectionsMastered = [];
      if (!Array.isArray(merged.situationsCompleted)) merged.situationsCompleted = [];
      if (!Array.isArray(merged.diagramsUsed)) merged.diagramsUsed = [];
      if (!Array.isArray(merged.bookmarkedQuizIds)) merged.bookmarkedQuizIds = [];
      if (!merged.flashcardRatings || typeof merged.flashcardRatings !== "object") merged.flashcardRatings = {};
      if (Array.isArray(merged.flashcardsMastered)) {
        merged.flashcardsMastered.forEach((fcId) => {
          if (!merged.flashcardRatings[fcId]) {
            merged.flashcardRatings[fcId] = { level: 3, count: 1, updatedAt: "" };
          }
        });
      }
      if (typeof merged.clozeSolvedCount !== "number") merged.clozeSolvedCount = 0;
      if (!merged.focusStats || typeof merged.focusStats !== "object") {
        merged.focusStats = defaultState().focusStats;
      } else {
        merged.focusStats = Object.assign(defaultState().focusStats, merged.focusStats);
        if (!Array.isArray(merged.focusStats.recentSessions)) merged.focusStats.recentSessions = [];
      }
      if (merged.focusStats.todayDate !== todayStr()) {
        merged.focusStats.todayDate = todayStr();
        merged.focusStats.todayFocusedMinutes = 0;
        merged.focusStats.todayLeaveCount = 0;
        merged.focusStats.todayAwaySec = 0;
      }
      updateStreakAndDaily(merged);
      return merged;
    } catch (e) {
      return defaultState();
    }
  }

  function loadCustomData() {
    try {
      const raw = localStorage.getItem(CUSTOM_DATA_KEY);
      if (!raw) return defaultCustomData();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultCustomData(), parsed);
    } catch (e) {
      return defaultCustomData();
    }
  }

  function updateStreakAndDaily(st) {
    const today = todayStr();
    if (st.lastActiveDate !== today) {
      const prev = new Date(st.lastActiveDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / 86400000);
      if (diffDays === 1) st.streak = (st.streak || 0) + 1;
      else if (diffDays > 1) st.streak = 1;
      st.lastActiveDate = today;
    }
    if (!st.daily || st.daily.date !== today) {
      st.daily = {
        date: today,
        daily_quiz_correct: 0,
        daily_flashcard: 0,
        daily_diagram: 0,
        daily_exam: 0,
        claimedQuests: []
      };
    }
  }

  let state = loadState();
  let customData = loadCustomData();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function saveCustomData() {
    try { localStorage.setItem(CUSTOM_DATA_KEY, JSON.stringify(customData)); } catch (e) {}
  }

  // Merge user-created quizzes & flashcards into window.GDH_DATA seamlessly
  function syncCustomItemsIntoData() {
    const d = window.GDH_DATA;
    if (!d) return;
    if (!d.quizzes) d.quizzes = {};
    if (!d.quizById) d.quizById = {};
    if (!Array.isArray(d.flashcards)) d.flashcards = [];

    // Remove previously injected custom items to prevent duplication
    Object.keys(d.quizzes).forEach((k) => {
      d.quizzes[k] = (d.quizzes[k] || []).filter((q) => !q._isCustom);
    });
    d.flashcards = d.flashcards.filter((f) => !f._isCustom);

    (customData.customQuizzes || []).forEach((q) => {
      const cid = Number(q.chapterId) || 1;
      if (!d.quizzes[cid]) d.quizzes[cid] = [];
      const item = Object.assign({}, q, { chapterId: cid, _isCustom: true, source: q.source || "Câu hỏi tự tạo" });
      d.quizzes[cid].push(item);
      d.quizById[item.id] = item;
    });

    (customData.customFlashcards || []).forEach((f) => {
      d.flashcards.push(Object.assign({}, f, { chapterId: Number(f.chapterId) || 1, _isCustom: true }));
    });
  }

  // Web Audio Synth (zero external assets — warm acoustic envelope, click-free)
  let audioCtx = null;
  let masterFilter = null;
  function playTone(type, previewStyle) {
    if (!state.soundEnabled && !previewStyle) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
        masterFilter = audioCtx.createBiquadFilter();
        masterFilter.type = "lowpass";
        masterFilter.frequency.value = 2100;
        masterFilter.Q.value = 0.6;
        masterFilter.connect(audioCtx.destination);
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const outNode = masterFilter || audioCtx.destination;

      // Smooth attack + natural exponential decay bell/marimba note (zero pop/click)
      const playBell = (freq, start, dur, gainVal, overtoneMult, overtoneShare) => {
        const peak = gainVal || 0.045;
        const attack = Math.min(0.012, dur * 0.25);

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(peak, start + attack);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(outNode);
        osc.start(start);
        osc.stop(start + dur + 0.02);

        if (overtoneMult && overtoneShare) {
          const osc2 = audioCtx.createOscillator();
          const gain2 = audioCtx.createGain();
          const dur2 = dur * 0.55;
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(freq * overtoneMult, start);
          gain2.gain.setValueAtTime(0.0001, start);
          gain2.gain.linearRampToValueAtTime(peak * overtoneShare, start + attack);
          gain2.gain.exponentialRampToValueAtTime(0.0001, start + dur2);
          osc2.connect(gain2);
          gain2.connect(outNode);
          osc2.start(start);
          osc2.stop(start + dur2 + 0.02);
        }
      };

      if (type === "correct") {
        const style = previewStyle || (state.prefs && state.prefs.correctSound) || "marimba";
        if (style === "crystal") {
          // Airy glass fifth: E5 -> B5
          playBell(659.25, now, 0.26, 0.038, 2, 0.16);
          playBell(987.77, now + 0.072, 0.42, 0.042, 2, 0.12);
        } else if (style === "piano") {
          // Soft rolled C-major warm chord: C5 -> E5 -> G5
          playBell(523.25, now, 0.38, 0.034, 2, 0.10);
          playBell(659.25, now + 0.045, 0.36, 0.032, 2, 0.09);
          playBell(783.99, now + 0.090, 0.44, 0.038, 2, 0.08);
        } else if (style === "bubble") {
          // Minimal soft water-droplet pitch glide
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(760, now + 0.095);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.045, now + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.145);
          osc.connect(gain);
          gain.connect(outNode);
          osc.start(now);
          osc.stop(now + 0.165);
        } else {
          // Default "marimba": Warm wooden chime D5 -> (F#5 + A5)
          playBell(587.33, now, 0.24, 0.044, 2, 0.14);
          playBell(739.99, now + 0.066, 0.32, 0.020, 0, 0);
          playBell(880.00, now + 0.066, 0.38, 0.048, 2, 0.11);
        }
      } else if (type === "wrong") {
        // Gentle muted low wood-tap (non-harsh, non-buzzy)
        playBell(246.94, now, 0.15, 0.036, 0, 0);
        playBell(207.65, now + 0.085, 0.21, 0.034, 0, 0);
      } else if (type === "levelup" || type === "victory") {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playBell(f, now + i * 0.075, 0.34, 0.042, 2, 0.12));
      } else if (type === "click") {
        playBell(580, now, 0.045, 0.022, 0, 0);
      }
    } catch (e) {}
  }

  function launchConfetti(count) {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#2563eb", "#0891b2", "#059669", "#d97706", "#dc2626", "#7c3aed"];
    const pieces = [];
    const total = count || 70;
    for (let i = 0; i < total; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        w: 5 + Math.random() * 5,
        h: 7 + Math.random() * 7,
        vx: (Math.random() - 0.5) * 5.5,
        vy: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18,
        color: colors[i % colors.length],
        life: 1
      });
    }
    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.rot += p.vrot;
        if (frame > 80) p.life -= 0.022;
        if (p.life > 0 && p.y < canvas.height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      frame++;
      if (alive && frame < 155) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(step);
  }

  function showToast(message, variant, iconName) {
    const stack = document.getElementById("toast-container");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast " + (variant || "");
    const ico = window.GDH_ICON ? window.GDH_ICON(iconName || "sparkles", 16) : "";
    el.innerHTML = `<span class="toast-ico">${ico}</span><span>${message}</span>`;
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function getConfig() {
    const cfg = (window.GDH_DATA && window.GDH_DATA.gamificationConfig) || {};
    return {
      ranks: cfg.ranks || [
        { level: 1, name: "Tân SV Sư phạm", minXp: 0 },
        { level: 2, name: "Giáo sinh Dự bị", minXp: 150 },
        { level: 3, name: "Giáo sinh Kiến tập", minXp: 380 },
        { level: 4, name: "Giáo sinh Thực tập", minXp: 700 },
        { level: 5, name: "Giáo viên Tập sự", minXp: 1150 },
        { level: 6, name: "Giáo viên Giỏi", minXp: 1750 },
        { level: 7, name: "Nhà Sư phạm Mẫu mực", minXp: 2500 },
        { level: 8, name: "Chuyên gia Giáo dục học", minXp: 3400 }
      ],
      badges: cfg.badges || [],
      dailyQuests: cfg.dailyQuests || []
    };
  }

  function getRankInfo() {
    const ranks = getConfig().ranks;
    let current = ranks[0];
    let next = ranks[1] || null;
    for (let i = 0; i < ranks.length; i++) {
      if (state.xp >= ranks[i].minXp) {
        current = ranks[i];
        next = ranks[i + 1] || null;
      }
    }
    const span = next ? Math.max(1, next.minXp - current.minXp) : 1;
    const pct = next ? Math.min(100, Math.round(((state.xp - current.minXp) / span) * 100)) : 100;
    return { current, next, pct };
  }

  function addXP(amount, reason, silent) {
    if (!amount) return;
    const beforeLv = getRankInfo().current.level;
    state.xp = Math.max(0, (state.xp || 0) + amount);
    const afterInfo = getRankInfo();
    checkBadges();
    saveState();
    updateProfileUI();
    if (!silent && reason) {
      showToast(`+${amount} XP • ${reason}`, "success", "zap");
    }
    if (afterInfo.current.level > beforeLv) {
      playTone("levelup");
      launchConfetti(90);
      showToast(`Thăng cấp Lv.${afterInfo.current.level}: ${afterInfo.current.name}!`, "success", "trophy");
    }
  }

  function checkBadges() {
    const cfg = getConfig();
    const unlock = (id) => {
      if (!state.unlockedBadges.includes(id)) {
        state.unlockedBadges.push(id);
        const b = cfg.badges.find((x) => x.id === id);
        if (b) {
          showToast(`Mở huy hiệu: ${b.name}!`, "success", "award");
        }
      }
    };
    const coreReadCnt = (state.chaptersRead || []).filter((cid) => Number(cid) >= 1 && Number(cid) <= 5).length;
    if (state.chaptersRead.length >= 1) unlock("first_chapter");
    if (coreReadCnt >= 5) unlock("all_chapters");
    if (state.quizzesCorrectIds.length >= 25) unlock("quiz_25");
    if (state.quizzesCorrectIds.length >= 100) unlock("quiz_100");
    if (state.quizzesCorrectIds.length >= 250) unlock("quiz_250");
    if (state.quizzesCorrectIds.length >= 500) unlock("quiz_500");
    if (state.flashcardsMastered.length >= 20) unlock("fc_20");
    if (state.situationsCompleted.length >= 5) unlock("case_5");
    if (state.situationsCompleted.length >= 15) unlock("case_15");
    if (state.examsCompleted.length >= 1) unlock("first_exam");
    if (state.examsCompleted.length >= 3) unlock("exam_3");
    if (state.diagramsUsed.length >= 5) unlock("diagram_5");
    if (state.arenaBestScore >= 400) unlock("speed_master");
    if (state.remediatedCount >= 10) unlock("fixer_10");
    if ((state.bookmarkedQuizIds || []).length >= 10) unlock("bookmark_10");
    if ((state.clozeSolvedCount || 0) >= 30) unlock("cloze_30");
    if (state.focusStats && (state.focusStats.zeroExitSessions || 0) >= 1) unlock("deep_focus");
  }

  function updateProfileUI() {
    const rank = getRankInfo();
    const r = 10, c = 2 * Math.PI * r;
    const off = c * (1 - rank.pct / 100);
    const ico = window.GDH_ICON ? window.GDH_ICON("flame", 13) : "";
    const html = `
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="${r}" fill="none" stroke="var(--bg-subtle)" stroke-width="2.5"/>
        <circle cx="12" cy="12" r="${r}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 12 12)"/>
        <text x="12" y="15.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--text-primary)" font-family="var(--font-mono)">${rank.current.level}</text>
      </svg>
      <span class="mono" style="font-size:0.78rem;font-weight:700;">${state.xp}</span>
      <span class="muted-sm" style="display:inline-flex;align-items:center;gap:2px;font-size:0.74rem;">${ico}${state.streak}</span>
    `;
    const pill = document.getElementById("header-profile-pill");
    if (pill) pill.innerHTML = html;
    const mSlot = document.getElementById("mobile-profile-slot");
    if (mSlot) {
      mSlot.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--bg-subtle);border-radius:12px;">
          <div>
            <div style="font-weight:700;font-size:0.88rem;">Lv.${rank.current.level} • ${rank.current.name}</div>
            <div class="muted-sm mono" style="font-size:0.76rem;">${state.xp} XP • Chuỗi ${state.streak} ngày</div>
          </div>
          <span class="tag accent mono">${rank.pct}%</span>
        </div>
      `;
    }
  }

  function setTheme(themeId) {
    const meta = getThemeMeta(themeId);
    state.theme = meta.id;
    document.documentElement.setAttribute("data-theme", meta.id);
    document.documentElement.setAttribute("data-mode", meta.mode);
    const dot = document.getElementById("active-theme-dot");
    if (dot) dot.style.background = `linear-gradient(135deg, ${meta.c1}, ${meta.c2})`;
    saveState();
    return meta;
  }

  function applyPrefsToDom() {
    const p = state.prefs || defaultPrefs();
    document.documentElement.style.setProperty("--gdh-font-scale", String((Number(p.fontScale) || 100) / 100));
    document.documentElement.style.fontSize = Math.round(16 * ((Number(p.fontScale) || 100) / 100)) + "px";
    const bn = document.getElementById("header-brand-name");
    if (bn) bn.textContent = p.brandName || "GDH Studio";
  }

  function updatePrefs(patch) {
    state.prefs = Object.assign(defaultPrefs(), state.prefs || {}, patch);
    saveState();
    applyPrefsToDom();
  }

  function recordSectionMastered(secId, allSecIdsInChapter, chId) {
    if (!state.sectionsMastered.includes(secId)) {
      state.sectionsMastered.push(secId);
      state.daily.daily_diagram = (state.daily.daily_diagram || 0) + 1;
      addXP(15, `Hoàn thành mục ${secId}`, false);
    }
    if (Array.isArray(allSecIdsInChapter) && allSecIdsInChapter.length && allSecIdsInChapter.every((id) => state.sectionsMastered.includes(id))) {
      if (!state.chaptersRead.includes(chId)) {
        state.chaptersRead.push(chId);
        addXP(40, `Làm chủ trọn Chương ${chId}!`, false);
        launchConfetti(60);
      }
    }
    saveState();
  }

  function recordQuizAnswer(qId, isCorrect, chosenIdx, silent) {
    state.quizzesAttempted = (state.quizzesAttempted || 0) + 1;
    if (isCorrect) {
      playTone("correct");
      state.daily.daily_quiz_correct = (state.daily.daily_quiz_correct || 0) + 1;
      const now = new Date().toISOString();
      if (state.wrongQuizMap[qId]) {
        delete state.wrongQuizMap[qId];
        state.remediatedCount = (state.remediatedCount || 0) + 1;
      }
      if (state.wrongHistoryMap && state.wrongHistoryMap[qId]) {
        const h = state.wrongHistoryMap[qId];
        h.status = "fixed";
        h.fixedCount = (h.fixedCount || 0) + 1;
        h.lastFixedAt = now;
      }
      if (!state.quizzesCorrectIds.includes(qId)) {
        state.quizzesCorrectIds.push(qId);
        addXP(10, silent ? "" : "Trả lời đúng", !!silent);
      }
      if (window.GDH_PET && window.GDH_PET.onCorrectStudyAction) {
        window.GDH_PET.onCorrectStudyAction();
      }
    } else {
      playTone("wrong");
      recordMistake(qId, chosenIdx);
    }
    saveState();
  }

  function recordMistake(qId, chosenIdx) {
    const now = new Date().toISOString();
    const prev = state.wrongQuizMap[qId];
    state.wrongQuizMap[qId] = {
      count: (prev ? prev.count : 0) + 1,
      lastChosen: chosenIdx,
      at: now
    };
    if (!state.wrongHistoryMap || typeof state.wrongHistoryMap !== "object") state.wrongHistoryMap = {};
    const hPrev = state.wrongHistoryMap[qId];
    state.wrongHistoryMap[qId] = {
      count: (hPrev ? hPrev.count : 0) + 1,
      lastChosen: chosenIdx,
      firstAt: (hPrev && hPrev.firstAt) || now,
      lastWrongAt: now,
      fixedCount: (hPrev && hPrev.fixedCount) || 0,
      lastFixedAt: (hPrev && hPrev.lastFixedAt) || "",
      status: "unfixed"
    };
    saveState();
  }

  function getWrongHistoryMap() {
    if (!state.wrongHistoryMap || typeof state.wrongHistoryMap !== "object") state.wrongHistoryMap = {};
    return state.wrongHistoryMap;
  }
  function getEverWrongCount() {
    return Object.keys(getWrongHistoryMap()).length;
  }
  function removeFromWrongHistory(qId) {
    if (state.wrongHistoryMap && state.wrongHistoryMap[qId]) {
      delete state.wrongHistoryMap[qId];
      if (state.wrongQuizMap && state.wrongQuizMap[qId]) delete state.wrongQuizMap[qId];
      saveState();
    }
  }

  // Bookmarked / Starred Quizzes
  function isQuizBookmarked(qId) {
    return Array.isArray(state.bookmarkedQuizIds) && state.bookmarkedQuizIds.includes(qId);
  }
  function toggleQuizBookmark(qId) {
    if (!qId) return false;
    if (!Array.isArray(state.bookmarkedQuizIds)) state.bookmarkedQuizIds = [];
    const idx = state.bookmarkedQuizIds.indexOf(qId);
    let added = false;
    if (idx === -1) {
      state.bookmarkedQuizIds.unshift(qId);
      added = true;
      playTone("click");
      checkBadges();
    } else {
      state.bookmarkedQuizIds.splice(idx, 1);
      playTone("click");
    }
    saveState();
    return added;
  }
  function getBookmarkedQuizIds() {
    return Array.isArray(state.bookmarkedQuizIds) ? state.bookmarkedQuizIds.slice() : [];
  }
  function getBookmarkCount() {
    return Array.isArray(state.bookmarkedQuizIds) ? state.bookmarkedQuizIds.length : 0;
  }

  // 3-Level Spaced-Repetition Flashcard Rating (1: Chưa nhớ, 2: Hơi nhớ, 3: Nhớ kỹ)
  function getFlashcardRating(fcId) {
    if (state.flashcardRatings && state.flashcardRatings[fcId]) {
      return state.flashcardRatings[fcId].level || 0;
    }
    return state.flashcardsMastered.includes(fcId) ? 3 : 0;
  }
  function rateFlashcard(fcId, level) {
    const lv = Math.max(1, Math.min(3, Number(level) || 1));
    if (!state.flashcardRatings || typeof state.flashcardRatings !== "object") state.flashcardRatings = {};
    const prev = state.flashcardRatings[fcId];
    state.flashcardRatings[fcId] = {
      level: lv,
      count: ((prev && prev.count) || 0) + 1,
      updatedAt: new Date().toISOString()
    };
    state.daily.daily_flashcard = (state.daily.daily_flashcard || 0) + 1;
    const mIdx = state.flashcardsMastered.indexOf(fcId);
    if (lv === 3) {
      if (mIdx === -1) {
        state.flashcardsMastered.push(fcId);
        playTone("correct");
        addXP(8, "Nhớ kỹ thẻ Flashcard", false);
      } else {
        playTone("correct");
      }
    } else {
      if (mIdx !== -1) state.flashcardsMastered.splice(mIdx, 1);
      playTone("click");
      if (!prev) addXP(2, "", true);
    }
    checkBadges();
    saveState();
  }

  // Active Recall Cloze Fill-in-the-blank tracking
  function recordClozeAnswer(isCorrect) {
    if (isCorrect) {
      state.clozeSolvedCount = (state.clozeSolvedCount || 0) + 1;
      state.daily.daily_flashcard = (state.daily.daily_flashcard || 0) + 1;
      playTone("correct");
      addXP(5, "", true);
      checkBadges();
      if (window.GDH_PET && window.GDH_PET.onCorrectStudyAction) {
        window.GDH_PET.onCorrectStudyAction();
      }
    } else {
      playTone("wrong");
    }
    saveState();
  }
  function recordClozeSessionDone(correctCnt, totalCnt) {
    state.daily.daily_exam = (state.daily.daily_exam || 0) + 1;
    playTone("victory");
    addXP(Math.max(12, correctCnt * 3), `Hoàn thành lượt Điền khuyết (${correctCnt}/${totalCnt})`, false);
    saveState();
  }

  // Daily Quests & Continue-Where-You-Left-Off tracking
  function getDailyQuestsStatus() {
    const fallback = [
      { id: "dq_quiz_10", title: "Làm đúng 10 câu trắc nghiệm", field: "daily_quiz_correct", target: 10, xp: 35, icon: "target" },
      { id: "dq_recall_5", title: "Ôn 5 thẻ Flashcard hoặc Điền khuyết", field: "daily_flashcard", target: 5, xp: 25, icon: "layers" },
      { id: "dq_study_1", title: "Học 1 bài Tự học hoặc Sơ đồ", field: "daily_diagram", target: 1, xp: 25, icon: "book" },
      { id: "dq_exam_1", title: "Hoàn thành 1 đề thi hoặc lượt Điền khuyết", field: "daily_exam", target: 1, xp: 45, icon: "trophy" }
    ];
    const quests = (getConfig().dailyQuests && getConfig().dailyQuests.length) ? getConfig().dailyQuests : fallback;
    const claimed = (state.daily && Array.isArray(state.daily.claimedQuests)) ? state.daily.claimedQuests : [];
    return quests.map((q) => {
      const raw = (state.daily && Number(state.daily[q.field])) || 0;
      return {
        id: q.id,
        title: q.title,
        icon: q.icon || "sparkles",
        xp: q.xp || 25,
        target: q.target || 1,
        progress: Math.min(q.target || 1, raw),
        done: raw >= (q.target || 1),
        claimed: claimed.includes(q.id)
      };
    });
  }
  function claimDailyQuest(questId) {
    const list = getDailyQuestsStatus();
    const q = list.find((x) => x.id === questId);
    if (!q || !q.done || q.claimed) return false;
    if (!Array.isArray(state.daily.claimedQuests)) state.daily.claimedQuests = [];
    state.daily.claimedQuests.push(questId);
    playTone("victory");
    addXP(q.xp, `Thưởng nhiệm vụ ngày: ${q.title}`, false);
    saveState();
    return true;
  }

  function recordLastActivity(info) {
    if (!info || !info.label) return;
    state.lastActivity = Object.assign({}, info, { updatedAt: new Date().toISOString() });
    saveState();
  }
  function getLastActivity() {
    return state.lastActivity || null;
  }
  function getNotesByChapter(chId) {
    return (customData.customNotes || []).filter((n) => Number(n.chapterId) === Number(chId));
  }

  // Focus Lock & Leave/Return Presence Statistics
  function ensureFocusStatsToday() {
    if (!state.focusStats || typeof state.focusStats !== "object") {
      state.focusStats = defaultState().focusStats;
    }
    const today = todayStr();
    if (state.focusStats.todayDate !== today) {
      state.focusStats.todayDate = today;
      state.focusStats.todayFocusedMinutes = 0;
      state.focusStats.todayLeaveCount = 0;
      state.focusStats.todayAwaySec = 0;
    }
    if (!Array.isArray(state.focusStats.recentSessions)) state.focusStats.recentSessions = [];
    return state.focusStats;
  }

  function getFocusStats() {
    return ensureFocusStatsToday();
  }

  function recordFocusLeaveHit() {
    const fs = ensureFocusStatsToday();
    fs.todayLeaveCount = (fs.todayLeaveCount || 0) + 1;
    saveState();
    return fs.todayLeaveCount;
  }

  function recordFocusAwayDuration(awaySec) {
    const fs = ensureFocusStatsToday();
    fs.todayAwaySec = (fs.todayAwaySec || 0) + Math.max(0, Math.round(Number(awaySec) || 0));
    saveState();
    return fs.todayAwaySec;
  }

  function recordFocusSessionEnd(summary) {
    const fs = ensureFocusStatsToday();
    const completed = !!(summary && summary.completed);
    const mins = Math.max(1, Math.round(Number(summary && summary.actualMin) || 0));
    const targetMin = Math.max(1, Math.round(Number(summary && summary.durationMin) || mins));
    const leaveCnt = Math.max(0, Number(summary && summary.leaveCount) || 0);

    if (completed) {
      fs.completedSessions = (fs.completedSessions || 0) + 1;
      fs.totalFocusedMinutes = (fs.totalFocusedMinutes || 0) + targetMin;
      fs.todayFocusedMinutes = (fs.todayFocusedMinutes || 0) + targetMin;
      if (leaveCnt === 0 && targetMin >= 25) {
        fs.zeroExitSessions = (fs.zeroExitSessions || 0) + 1;
      }
    } else if (mins >= 2) {
      fs.totalFocusedMinutes = (fs.totalFocusedMinutes || 0) + mins;
      fs.todayFocusedMinutes = (fs.todayFocusedMinutes || 0) + mins;
    }

    fs.recentSessions.unshift({
      durationMin: targetMin,
      actualMin: completed ? targetMin : mins,
      leaveCount: leaveCnt,
      awaySec: Math.max(0, Math.round(Number(summary && summary.awaySec) || 0)),
      purityPct: Math.max(0, Math.min(100, Math.round(Number(summary && summary.purityPct) || 100))),
      goal: String((summary && summary.goal) || "Phiên tập trung GDH"),
      completed,
      endedAt: new Date().toISOString()
    });
    if (fs.recentSessions.length > 15) fs.recentSessions.length = 15;

    if (completed) {
      const baseXp = Math.min(90, Math.max(20, Math.round(targetMin * 1.4)));
      const zeroBonus = (leaveCnt === 0 && targetMin >= 15) ? 25 : 0;
      playTone("victory");
      launchConfetti(leaveCnt === 0 ? 100 : 65);
      checkBadges();
      addXP(
        baseXp + zeroBonus,
        leaveCnt === 0
          ? `Hoàn thành ${targetMin}p Khóa Tập Trung (0 lần rời web! +${zeroBonus} XP thưởng)`
          : `Hoàn thành phiên Khóa Tập Trung ${targetMin} phút`,
        false
      );
    } else {
      saveState();
    }
  }

  function toggleFlashcardMastered(fcId) {
    const idx = state.flashcardsMastered.indexOf(fcId);
    if (idx === -1) {
      state.flashcardsMastered.push(fcId);
      state.daily.daily_flashcard = (state.daily.daily_flashcard || 0) + 1;
      playTone("correct");
      addXP(8, "Thuộc thẻ Flashcard", false);
    } else {
      state.flashcardsMastered.splice(idx, 1);
      playTone("click");
    }
    saveState();
  }

  function toggleSituationComplete(sitId) {
    const idx = state.situationsCompleted.indexOf(sitId);
    if (idx === -1) {
      state.situationsCompleted.push(sitId);
      playTone("correct");
      addXP(20, "Giải xong tình huống sư phạm", false);
    } else {
      state.situationsCompleted.splice(idx, 1);
    }
    saveState();
  }

  function recordDiagramUsed(diagId) {
    if (!state.diagramsUsed.includes(diagId)) {
      state.diagramsUsed.push(diagId);
      state.daily.daily_diagram = (state.daily.daily_diagram || 0) + 1;
      addXP(10, "Khám phá sơ đồ tương tác", true);
    }
    saveState();
  }

  function recordExamComplete(examId, score10, correctCount, totalCount) {
    if (!state.examsCompleted.includes(examId)) {
      state.examsCompleted.push(examId);
    }
    const prevBest = state.examBestScores[examId];
    if (prevBest === undefined || score10 > prevBest) {
      state.examBestScores[examId] = Number(score10.toFixed(2));
    }
    state.daily.daily_exam = (state.daily.daily_exam || 0) + 1;
    state.mockExamsHistory.unshift({
      examId,
      score10: Number(score10.toFixed(2)),
      correctCount,
      totalCount,
      at: new Date().toISOString()
    });
    if (state.mockExamsHistory.length > 30) state.mockExamsHistory.length = 30;
    addXP(Math.max(20, Math.round(score10 * 8)), `Hoàn thành đề thi (${score10.toFixed(2)}/10)`, false);
    if (score10 >= 8) launchConfetti(90);
    saveState();
  }

  function recordArenaFinish(score, maxCombo, correct) {
    if (score > (state.arenaBestScore || 0)) state.arenaBestScore = score;
    if (maxCombo > (state.arenaBestCombo || 0)) state.arenaBestCombo = maxCombo;
    addXP(Math.min(80, Math.max(10, Math.round(score / 15))), `Đấu trường 60s (${correct} câu đúng)`, false);
    playTone("victory");
    saveState();
  }

  function recordPomodoroComplete() {
    playTone("victory");
    launchConfetti(60);
    addXP(30, "Hoàn thành phiên Pomodoro 25 phút!", false);
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    saveState();
    return state.soundEnabled;
  }

  // Custom item CRUD
  function addCustomQuiz(item) {
    const id = "custom_q_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    customData.customQuizzes.unshift(Object.assign({ id }, item));
    saveCustomData();
    syncCustomItemsIntoData();
    addXP(12, "Tạo câu hỏi tự luyện mới", false);
    return id;
  }
  function deleteCustomQuiz(id) {
    customData.customQuizzes = customData.customQuizzes.filter((q) => q.id !== id);
    saveCustomData();
    syncCustomItemsIntoData();
  }
  function addCustomFlashcard(item) {
    const id = "custom_fc_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    customData.customFlashcards.unshift(Object.assign({ id }, item));
    saveCustomData();
    syncCustomItemsIntoData();
    addXP(8, "Tạo Flashcard mới", false);
    return id;
  }
  function deleteCustomFlashcard(id) {
    customData.customFlashcards = customData.customFlashcards.filter((f) => f.id !== id);
    saveCustomData();
    syncCustomItemsIntoData();
  }
  function saveCustomNote(note) {
    if (note.id) {
      const idx = customData.customNotes.findIndex((n) => n.id === note.id);
      if (idx !== -1) {
        customData.customNotes[idx] = Object.assign(customData.customNotes[idx], note, { updatedAt: new Date().toISOString() });
      }
    } else {
      customData.customNotes.unshift({
        id: "note_" + Date.now(),
        chapterId: Number(note.chapterId) || 1,
        title: note.title || "Ghi chú không tiêu đề",
        body: note.body || "",
        updatedAt: new Date().toISOString()
      });
    }
    saveCustomData();
  }
  function deleteCustomNote(id) {
    customData.customNotes = customData.customNotes.filter((n) => n.id !== id);
    saveCustomData();
  }

  function exportAllJson() {
    return JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), state, customData }, null, 2);
  }
  function importAllJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (parsed.state) {
      state = Object.assign(defaultState(), parsed.state);
      state.prefs = Object.assign(defaultPrefs(), parsed.state.prefs || {});
      saveState();
      setTheme(state.theme || "ivory");
      applyPrefsToDom();
    }
    if (parsed.customData) {
      customData = Object.assign(defaultCustomData(), parsed.customData);
      saveCustomData();
      syncCustomItemsIntoData();
    }
    updateProfileUI();
  }

  function getChapterQuizState() {
    if (!state.chapterQuizState || typeof state.chapterQuizState !== "object") state.chapterQuizState = {};
    return state.chapterQuizState;
  }
  function saveChapterQuizState(map) {
    state.chapterQuizState = map && typeof map === "object" ? map : {};
    saveState();
  }
  function getExamDrafts() {
    if (!state.examDrafts || typeof state.examDrafts !== "object") state.examDrafts = {};
    return state.examDrafts;
  }
  function saveExamDrafts(map) {
    state.examDrafts = map && typeof map === "object" ? map : {};
    saveState();
  }
  function getStudyProgress() {
    if (!state.selfStudyProgress || typeof state.selfStudyProgress !== "object") {
      state.selfStudyProgress = { stageBySec: {}, exStepsBySec: {}, checksBySec: {} };
    }
    return state.selfStudyProgress;
  }
  function saveStudyProgress(obj) {
    state.selfStudyProgress = obj && typeof obj === "object"
      ? obj
      : { stageBySec: {}, exStepsBySec: {}, checksBySec: {} };
    saveState();
  }

  function resetProgress() {
    const theme = state.theme;
    const prefs = state.prefs;
    state = defaultState();
    state.theme = theme;
    state.prefs = prefs;
    saveState();
    updateProfileUI();
    showToast("Đã đặt lại tiến độ học tập.", "", "rotate");
  }

  window.GDH_GAMIFICATION = {
    getState: () => state,
    getPrefs: () => state.prefs || defaultPrefs(),
    updatePrefs,
    applyPrefsToDom,
    getCustomData: () => customData,
    syncCustomItemsIntoData,
    addCustomQuiz,
    deleteCustomQuiz,
    addCustomFlashcard,
    deleteCustomFlashcard,
    saveCustomNote,
    deleteCustomNote,
    exportAllJson,
    importAllJson,
    getThemes: () => THEMES,
    getSoundStyles: () => SOUND_STYLES,
    getThemeMeta: (id) => getThemeMeta(id || state.theme),
    setTheme,
    getConfig,
    getRankInfo,
    updateProfileUI,
    playTone,
    launchConfetti,
    showToast,
    toggleSound,
    addXP,
    getWrongCount: () => Object.keys(state.wrongQuizMap || {}).length,
    getWrongHistoryMap,
    getEverWrongCount,
    removeFromWrongHistory,
    isQuizBookmarked,
    toggleQuizBookmark,
    getBookmarkedQuizIds,
    getBookmarkCount,
    getFlashcardRating,
    rateFlashcard,
    recordClozeAnswer,
    recordClozeSessionDone,
    getDailyQuestsStatus,
    claimDailyQuest,
    recordLastActivity,
    getLastActivity,
    getNotesByChapter,
    getFocusStats,
    recordFocusLeaveHit,
    recordFocusAwayDuration,
    recordFocusSessionEnd,
    getChapterQuizState,
    saveChapterQuizState,
    getExamDrafts,
    saveExamDrafts,
    getStudyProgress,
    saveStudyProgress,
    recordSectionMastered,
    recordQuizAnswer,
    recordMistake,
    isSectionMastered: (secId) => state.sectionsMastered.includes(secId),
    toggleFlashcardMastered,
    toggleSituationComplete,
    recordDiagramUsed,
    recordExamComplete,
    recordArenaFinish,
    recordPomodoroComplete,
    resetProgress
  };
})();
