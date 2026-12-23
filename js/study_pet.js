/**
 * GDH Studio — Interactive Discipline Study Pet ("Thú Cưng Giám Thị")
 * - Anger scales from 0 (peaceful) -> Level 1..10 whenever the owner leaves the study screen
 *   (switching tabs, Alt+Tabbing to other apps, or exiting fullscreen during Focus Lock).
 * - Pops up escalating, hilarious Vietnamese roasts ("câu chửi/khịa chủ nhân") tailored to Levels 1..10.
 * - Expressive animated vector pet faces (Cat, Owl, Shiba, Dragon) morph dynamically across anger tiers.
 * - Redemption mechanic: answering 5 quiz/cloze questions right cools the pet down by -1 level!
 */
(function () {
  "use strict";

  const PET_STORAGE_KEY = "gdh_studio_pet_v1";

  const SPECIES = [
    { id: "cat",    defaultName: "Mèo Giám Thị",   emoji: "🐱", desc: "Lạnh lùng, liếc xéo cực gắt" },
    { id: "owl",    defaultName: "Cú Sư Phạm",     emoji: "🦉", desc: "Ám ảnh kiểu cú xanh nhắc bài" },
    { id: "shiba",  defaultName: "Shiba Cọc Tính", emoji: "🐕", desc: "Hay quạu khi chủ lướt Tóp Tóp" },
    { id: "dragon", defaultName: "Rồng Hộ Pháp",   emoji: "🐉", desc: "Phun lửa đốt cháy sự lười biếng" }
  ];

  // Escalating roasts from Level 0 (peaceful) and Level 1 -> Level 10 (max meltdown)
  // Placeholders: {name} = pet name, {sec} = away duration text, {leaves} = total leave count
  const ROASTS_BY_LEVEL = {
    0: [
      "Ngồi yên học ngoan thế này có phải cưng không! Giữ vững phong độ lấy điểm A+ Giáo dục học nhé chủ nhân!",
      "Chưa lượn ra ngoài phát nào! {name} đang rất hài lòng, cứ đà này 4 tín chỉ nằm gọn trong tay!",
      "Tập trung đỉnh đấy! Đừng để tay ngứa ngáy bấm chuyển tab kẻo tôi nổi quạu nha!"
    ],
    1: [
      "Ơ kìa? Vừa mới ngồi vào bàn đã lượn đi đâu {sec} thế hả chủ nhân? Mới mức 1/10 nên tôi chỉ liếc xéo cảnh cáo thôi đấy!",
      "Định 'ra check tin nhắn 1 giây' đúng không? Một giây của chủ nhân là bay sạch cả Điều 3 Luật Giáo dục đấy nhé!",
      "Mức giận 1/10! Cái tay bắt đầu táy máy chuyển tab rồi đấy nha, quay lại học ngay khi tôi còn hiền!"
    ],
    2: [
      "Lần thứ 2 rồi nha chủ nhân! Sự tập trung của bạn mỏng hơn cả tờ giấy nháp phòng thi thế hả?!",
      "Lại lượn ra ngoài mất {sec}! Định áp dụng phương pháp 'vừa ôn thi vừa hóng drama' nào trong giáo trình đấy?!",
      "Mức giận 2/10! Mới đọc được mấy dòng đã lượn 2 vòng, kiểu này vô thi phân biệt Mục đích với Mục tiêu sao nổi!"
    ],
    3: [
      "Mức 3/10!! Ngồi ôn thi Đại học hay ngồi trực tổng đài mà cứ ra ra vào vào liên tục thế hả chủ nhân?!",
      "Đi tận {sec} mới chịu vác mặt về! Tỷ trọng tập trung của bạn đang tụt xuống dưới cả 10% rồi đấy!",
      "Cảnh cáo cấp 3!! Còn chuyển tab lần nữa là tôi cắn nát tờ đề cương Giáo dục học bây giờ!"
    ],
    4: [
      "MỨC 4/10 RỒI ĐẤY! Crush với mạng xã hội không cứu được 4 tín chỉ Giáo dục học của bạn đâu, tỉnh lại ngay!!",
      "Ra ngoài {sec} làm gì thế?! Đixtecvec dạy 'đi tìm chân lí' chứ có dạy 'đi tìm Tóp Tóp' đâu hả chủ nhân?!",
      "Nóng mặt rồi nha (4/10)! Học kiểu cưỡi ngựa xem hoa thế này lúc gặp câu đánh đố lại khóc tiếng Mán!"
    ],
    5: [
      "5/10 — NỬA CÂY NỘ RỒI NHÉ CHỦ NHÂN!! Định biến trang ôn thi thành cái chợ muốn ra thì ra muốn vào thì vào à?!",
      "Lại biến mất {sec}! Não đang nạp lý thuyết mà cứ rút phích cắm chạy ra ngoài thế thì nhớ bằng niềm tin à?!",
      "Mức giận 5/10! Ý chí tự giác của sinh viên Sư phạm đâu mất tiêu rồi?! Mau ngồi thẳng lưng lên làm bài!!"
    ],
    6: [
      "MỨC 6/10 💢!! Bị mắng 5 chập rồi vẫn cố lượn ra ngoài thêm {sec}, da mặt chủ nhân dày hơn cả cuốn giáo trình rồi đấy!!",
      "Tắt ngay mấy cái tab linh tinh kia đi!! 105 tiết HĐTN-HN chưa thuộc nổi tỷ trọng mà lướt web thì nhanh thế!!",
      "Nổi gân trán 6/10!! Bạn đang cố tình thử thách giới hạn chịu đựng của {name} này đúng không hả?!"
    ],
    7: [
      "7/10 — SÔI MÁU RỒI ĐẤY!! Bạn học cho tương lai của bạn hay học giùm tôi mà lười chảy thây ra thế hả chủ nhân?!",
      "Lượn đi {sec} mới mò về! Cứ đà này vô phòng thi khoanh lụi A B C D cũng trượt vỏ chuối hết cho mà xem!!",
      "Mức phẫn nộ 7/10!! Còn thò tay bấm Alt+Tab hay mở tab mới một phát nữa thôi là biết tay tôi ngay!!"
    ],
    8: [
      "MỨC 8/10 🔥!! Quá sức tưởng tượng! Định gom tiền đóng học lại 4 tín chỉ Giáo dục học thật đấy hả chủ nhân vô kỷ luật kia?!",
      "Bỏ bài học đi tận {sec}!! Macarencô nói không phạt tập thể, chứ riêng một mình bạn là phải phạt chép phạt 200 lần!!",
      "Nộ khí 8/10 bốc khói đầu rồi!! Dán chặt mắt vào màn hình học tập, cấm nhúc nhích đi đâu nữa nghe chưa!!"
    ],
    9: [
      "9/10 — SÁT KHÍ NGÚT TRỜI!! Cố tình ra ngoài thêm 1 lần nữa cho tròn 10 điểm rớt môn luôn hay gì hả đồ chủ nhân lười biếng?!",
      "Biến mất {sec} ở mức 9/10!! Tóp Tóp với Facebook có cấp bằng tốt nghiệp cho bạn không mà mê mệt dữ vậy hả?!",
      "BÁO ĐỘNG ĐỎ 9/10!! Tôi chưa từng thấy ai ôn thi mà hồn vía để ngoài cửa sổ nhiều như chủ nhân luôn đấy!!"
    ],
    10: [
      "🔥🌋 MAX NỘ 10/10!! ĐỒ CHỦ NHÂN BẤT TRỊ!! RA NGOÀI TỚI {leaves} LẦN (VỪA ĐI {sec}) THÌ ÔN THI CÁI NỖI GÌ NỮA!! TẮT HẾT MẠNG XÃ HỘI VÀ LÀM ĐÚNG 5 CÂU ĐỂ TẠ TỘI NGAY LẬP TỨC!!",
      "⚡👹 BÙNG NỔ CẤP 10/10 — CHÍNH THỨC HÓA QUỶ!! CẢ CÔMENXKI LẪN USINXKI CŨNG PHẢI BÓ TAY VỚI ĐỘ MẤT TẬP TRUNG CỦA BẠN! CẤM RỜI MÀN HÌNH THÊM DÙ CHỈ 1 GIÂY!!",
      "🌋💥 ĐỈNH ĐIỂM PHẪN NỘ 10/10!! LƯỢN RA NGOÀI {leaves} LẦN RỒI! MUỐN TÔI HẠ HỎA THÌ CÚI ĐẦU LÀM ĐÚNG LIÊN TIẾP 5 CÂU TRẮC NGHIỆM NGAY BÂY GIỜ, KHÔNG BAO BIỆN!!"
    ]
  };

  const POKE_REFUSALS = [
    "Bớt nịnh đi chủ nhân! Tay vừa lượn ra ngoài xong giờ lại định vuốt ve lấy lòng à? Làm đúng 5 câu bài tập ngay!",
    "Đừng có chọc vào người tôi lúc tôi đang điên (Mức {lv}/10)! Muốn tôi bớt giận thì chứng minh bằng điểm trắc nghiệm đi!",
    "Hừ! Tưởng xoa đầu là xong chuyện hả? Còn thiếu {need} câu trả lời đúng nữa tôi mới hạ 1 nấc giận nhé!"
  ];

  const COOLDOWN_LINES = [
    "Hừm... làm đúng liên tiếp 5 câu đấy à, tạm chấp nhận! Hạ hỏa xuống mức {lv}/10, cấm lượn ra ngoài nữa nghe chưa!",
    "Cũng có tí kiến thức trong đầu đấy! Tôi bớt giận 1 nấc (còn {lv}/10) — tiếp tục giữ cái đầu lạnh mà học đi!",
    "Tạm tha cho 1 bậc giận (xuống {lv}/10) vì trả lời chuẩn 5 câu! Đừng để tôi phải gào lên lần nữa nhé chủ nhân!"
  ];

  const ANGER_TITLES = [
    "0/10 • Hiền hòa",
    "1/10 • Liếc xéo",
    "2/10 • Nhíu mày",
    "3/10 • Khó ở",
    "4/10 • Xù lông",
    "5/10 • Nóng máu",
    "6/10 • Nổi gân 💢",
    "7/10 • Sôi máu",
    "8/10 • Bốc hỏa 🔥",
    "9/10 • Sắp nổ tung",
    "10/10 • HÓA QUỶ 🌋"
  ];

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function defaultPetState() {
    return {
      enabled: true,
      date: todayStr(),
      species: "cat",
      name: "Mèo Giám Thị",
      anger: 0,              // 0..10
      leaveHitsToday: 0,
      redeemProgress: 0,     // 0..4 -> at 5 correct answers, anger decreases by 1
      minimized: false,
      lastMessage: "Chủ nhân học đàng hoàng nha, lượn ra ngoài là tôi tăng nộ chửi thẳng mặt đấy!"
    };
  }

  function loadPetState() {
    try {
      const raw = localStorage.getItem(PET_STORAGE_KEY);
      if (!raw) return defaultPetState();
      const parsed = JSON.parse(raw);
      const st = Object.assign(defaultPetState(), parsed);
      st.enabled = st.enabled !== false;
      if (!SPECIES.some((s) => s.id === st.species)) st.species = "cat";
      st.anger = Math.max(0, Math.min(10, Number(st.anger) || 0));
      st.redeemProgress = Math.max(0, Math.min(4, Number(st.redeemProgress) || 0));
      if (st.date !== todayStr()) {
        st.date = todayStr();
        st.anger = 0;
        st.leaveHitsToday = 0;
        st.redeemProgress = 0;
        st.lastMessage = "Ngày mới rồi chủ nhân! Hôm nay cấm táy máy chuyển tab nghe chưa!";
      }
      return st;
    } catch (e) {
      return defaultPetState();
    }
  }

  let petState = loadPetState();
  let bubbleHideTimer = null;
  let bubbleVisible = false;
  let panelOpen = false;
  let petAudioCtx = null;

  function savePetState() {
    try { localStorage.setItem(PET_STORAGE_KEY, JSON.stringify(petState)); } catch (e) {}
  }

  function gamify() { return window.GDH_GAMIFICATION; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function fmtSec(sec) {
    const s = Math.max(1, Math.round(Number(sec) || 1));
    if (s < 60) return s + " giây";
    const m = Math.floor(s / 60);
    const r = s % 60;
    return r > 0 ? `${m} phút ${r} giây` : `${m} phút`;
  }

  function pickRoast(level, awaySec, totalLeaves) {
    const lv = Math.max(0, Math.min(10, level));
    const pool = ROASTS_BY_LEVEL[lv] || ROASTS_BY_LEVEL[10];
    const tpl = pool[Math.floor(Math.random() * pool.length)];
    return tpl
      .replace(/\{name\}/g, petState.name || "Trẫm")
      .replace(/\{sec\}/g, fmtSec(awaySec || 5))
      .replace(/\{leaves\}/g, String(Math.max(lv, totalLeaves || petState.leaveHitsToday || lv)));
  }

  // Synthesize expressive pet sound (grumpy meow/hoot/bark/roar scaling with anger 1..10)
  function playAngryPetVoice(angerLv) {
    if (gamify() && gamify().getState && !gamify().getState().soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!petAudioCtx) petAudioCtx = new AudioCtx();
      if (petAudioCtx.state === "suspended") petAudioCtx.resume();
      const now = petAudioCtx.currentTime;

      const chirp = (fStart, fEnd, t0, dur, wave, vol) => {
        const osc = petAudioCtx.createOscillator();
        const g = petAudioCtx.createGain();
        osc.type = wave || "triangle";
        osc.frequency.setValueAtTime(fStart, t0);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), t0 + dur);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.02, dur * 0.25));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g);
        g.connect(petAudioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      };

      if (angerLv <= 3) {
        // Mild annoyed "mew-hmph!"
        chirp(520, 360, now, 0.16, "triangle", 0.045);
        chirp(440, 300, now + 0.15, 0.18, "triangle", 0.04);
      } else if (angerLv <= 7) {
        // Sharp scolding double squawk!
        chirp(640, 280, now, 0.14, "sawtooth", 0.036);
        chirp(700, 240, now + 0.16, 0.20, "sawtooth", 0.042);
      } else {
        // Level 8..10 Boss Fury Roar / Alarm!
        chirp(780, 220, now, 0.13, "sawtooth", 0.046);
        chirp(860, 200, now + 0.14, 0.15, "sawtooth", 0.050);
        chirp(320, 115, now + 0.28, 0.30, "sawtooth", 0.052);
      }
    } catch (e) {}
  }

  function angerColor(lv) {
    if (lv === 0) return "#10b981";
    if (lv <= 3) return "#f59e0b";
    if (lv <= 6) return "#f97316";
    if (lv <= 9) return "#ef4444";
    return "#dc2626";
  }

  // ---- Crisp Dynamic Vector Pet Avatar (Morphs eyes, brows, mouth, fangs, flames by anger 0..10) ----
  function buildPetSvg(speciesId, anger, size) {
    const s = size || 64;
    const lv = Math.max(0, Math.min(10, anger));
    const isCalm = lv === 0;
    const isMild = lv >= 1 && lv <= 3;
    const isMad = lv >= 4 && lv <= 6;
    const isFury = lv >= 7 && lv <= 9;
    const isDemon = lv === 10;

    const palettes = {
      cat:    { body: lv >= 8 ? "#fca5a5" : "#fbbf24", earIn: "#fb7185", stroke: "#78350f", cheek: "#f43f5e" },
      owl:    { body: lv >= 8 ? "#f87171" : "#60a5fa", earIn: "#1d4ed8", stroke: "#1e3a8a", cheek: "#fb7185" },
      shiba:  { body: lv >= 8 ? "#fb923c" : "#f59e0b", earIn: "#fef3c7", stroke: "#7c2d12", cheek: "#ef4444" },
      dragon: { body: lv >= 8 ? "#ef4444" : "#34d399", earIn: "#fbbf24", stroke: "#064e3b", cheek: "#f97316" }
    };
    const pal = palettes[speciesId] || palettes.cat;

    // Ears / Horns by species
    let headTopSvg = "";
    if (speciesId === "owl") {
      headTopSvg = `
        <path d="M22 30 L15 14 L32 23 Z" fill="${pal.body}" stroke="${pal.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M78 30 L85 14 L68 23 Z" fill="${pal.body}" stroke="${pal.stroke}" stroke-width="2.6" stroke-linejoin="round"/>
      `;
    } else if (speciesId === "dragon") {
      headTopSvg = `
        <path d="M26 25 L14 7 L35 20 Z" fill="#f59e0b" stroke="${pal.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M74 25 L86 7 L65 20 Z" fill="#f59e0b" stroke="${pal.stroke}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M46 17 L50 8 L54 17 Z" fill="#ef4444"/>
      `;
    } else {
      headTopSvg = `
        <path d="M20 38 L16 11 L40 24 Z" fill="${pal.body}" stroke="${pal.stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M80 38 L84 11 L60 24 Z" fill="${pal.body}" stroke="${pal.stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M22 33 L19 16 L35 25 Z" fill="${pal.earIn}"/>
        <path d="M78 33 L81 16 L65 25 Z" fill="${pal.earIn}"/>
      `;
    }

    // Background Fire / Rage Aura for Level 6..10
    const fireAuraSvg = lv >= 6 ? `
      <g class="pet-svg-flames">
        <path d="M12 72 C4 50, 14 30, 22 18 C24 30, 32 22, 36 10 C42 24, 50 12, 50 4 C55 16, 62 22, 66 10 C70 24, 78 30, 80 18 C88 32, 96 50, 88 72 Z"
              fill="${isDemon ? "#dc2626" : "#f97316"}" opacity="${isDemon ? "0.9" : "0.58"}"/>
      </g>
    ` : "";

    // Eyes & Brows
    const browSlope = Math.min(11, lv * 1.15);
    let eyesSvg = "";
    if (isCalm) {
      eyesSvg = `
        <circle cx="36" cy="50" r="5.2" fill="#1e293b"/>
        <circle cx="64" cy="50" r="5.2" fill="#1e293b"/>
        <circle cx="34.2" cy="48.2" r="1.9" fill="#ffffff"/>
        <circle cx="62.2" cy="48.2" r="1.9" fill="#ffffff"/>
        <ellipse cx="25" cy="58" rx="4.5" ry="2.6" fill="${pal.cheek}" opacity="0.45"/>
        <ellipse cx="75" cy="58" rx="4.5" ry="2.6" fill="${pal.cheek}" opacity="0.45"/>
      `;
    } else if (isFury || isDemon) {
      // Glowing crimson demon eyes + fierce V-brows
      eyesSvg = `
        <ellipse cx="36" cy="51" rx="6.5" ry="5.5" fill="${isDemon ? "#fef08a" : "#fee2e2"}" stroke="#991b1b" stroke-width="2"/>
        <ellipse cx="64" cy="51" rx="6.5" ry="5.5" fill="${isDemon ? "#fef08a" : "#fee2e2"}" stroke="#991b1b" stroke-width="2"/>
        <circle cx="37" cy="51" r="${isDemon ? 3.2 : 2.6}" fill="#dc2626"/>
        <circle cx="63" cy="51" r="${isDemon ? 3.2 : 2.6}" fill="#dc2626"/>
        <line x1="25" y1="${40 - browSlope * 0.3}" x2="45" y2="${43 + browSlope * 0.55}" stroke="#7f1d1d" stroke-width="4" stroke-linecap="round"/>
        <line x1="75" y1="${40 - browSlope * 0.3}" x2="55" y2="${43 + browSlope * 0.55}" stroke="#7f1d1d" stroke-width="4" stroke-linecap="round"/>
      `;
    } else {
      // Side-eye / Angry narrowed eyes (Lv 1..6)
      const pupilShift = isMild ? 2.2 : 0;
      eyesSvg = `
        <ellipse cx="36" cy="51" rx="5.5" ry="${isMad ? 4.4 : 4.8}" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="64" cy="51" rx="5.5" ry="${isMad ? 4.4 : 4.8}" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
        <circle cx="${36 + pupilShift}" cy="51" r="2.7" fill="${isMad ? "#b91c1c" : "#1e293b"}"/>
        <circle cx="${64 + pupilShift}" cy="51" r="2.7" fill="${isMad ? "#b91c1c" : "#1e293b"}"/>
        <line x1="26" y1="${43 - browSlope * 0.2}" x2="44" y2="${43 + browSlope * 0.5}" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="74" y1="${43 - browSlope * 0.2}" x2="56" y2="${43 + browSlope * 0.5}" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
      `;
    }

    // Mouth / Beak / Roaring Fangs
    let mouthSvg = "";
    if (speciesId === "owl") {
      mouthSvg = lv >= 5
        ? `<polygon points="50,53 43,63 57,63" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
           <path d="M44 63 Q50 74 56 63 Z" fill="#991b1b"/>`
        : `<polygon points="50,54 45,62 55,62" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>`;
    } else if (isCalm) {
      mouthSvg = `<path d="M43 62 Q46.5 66 50 62 Q53.5 66 57 62" fill="none" stroke="${pal.stroke}" stroke-width="2.6" stroke-linecap="round"/>`;
    } else if (isMild) {
      mouthSvg = `<path d="M43 65 Q50 61 57 64" fill="none" stroke="${pal.stroke}" stroke-width="2.8" stroke-linecap="round"/>`;
    } else if (isMad) {
      mouthSvg = `
        <path d="M39 67 Q50 58 61 67 Z" fill="#991b1b" stroke="#450a0a" stroke-width="2"/>
        <polygon points="42,64 44.5,68 47,64" fill="#ffffff"/>
        <polygon points="53,64 55.5,68 58,64" fill="#ffffff"/>
      `;
    } else {
      // Roaring fangs mouth Lv 7..10
      mouthSvg = `
        <rect x="36" y="61" width="28" height="14" rx="6" fill="#7f1d1d" stroke="#450a0a" stroke-width="2.2"/>
        <polygon points="39,61 42,68 45,61" fill="#ffffff"/>
        <polygon points="55,61 58,68 61,61" fill="#ffffff"/>
        <polygon points="43,75 46,69 49,75" fill="#ffffff"/>
        <polygon points="51,75 54,69 57,75" fill="#ffffff"/>
      `;
    }

    // Anger vein symbol 💢 on forehead/temple for Lv >= 2
    const veinSvg = lv >= 2 ? `
      <g transform="translate(70, 22) scale(${lv >= 7 ? 1.05 : 0.85})" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" fill="none">
        <path d="M2 7 Q7 7 7 2"/>
        <path d="M11 2 Q11 7 16 7"/>
        <path d="M16 11 Q11 11 11 16"/>
        <path d="M7 16 Q7 11 2 11"/>
      </g>
    ` : "";

    // Whiskers for cat / shiba
    const whiskersSvg = (speciesId === "cat" || speciesId === "shiba") ? `
      <g stroke="${pal.stroke}" stroke-width="1.8" stroke-linecap="round" opacity="0.7">
        <line x1="12" y1="55" x2="23" y2="57"/><line x1="12" y1="62" x2="23" y2="61"/>
        <line x1="88" y1="55" x2="77" y2="57"/><line x1="88" y1="62" x2="77" y2="61"/>
      </g>
    ` : "";

    return `
      <svg class="gdh-pet-svg" width="${s}" height="${s}" viewBox="0 0 100 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${fireAuraSvg}
        ${headTopSvg}
        <ellipse cx="50" cy="54" rx="33" ry="29" fill="${pal.body}" stroke="${pal.stroke}" stroke-width="3"/>
        ${speciesId === "shiba" ? `<ellipse cx="50" cy="62" rx="20" ry="15" fill="#fef3c7"/>` : ""}
        ${eyesSvg}
        ${speciesId !== "owl" ? `<ellipse cx="50" cy="56.5" rx="3.2" ry="2.2" fill="#451a03"/>` : ""}
        ${mouthSvg}
        ${whiskersSvg}
        ${veinSvg}
      </svg>
    `;
  }

  // ---- Core Events: Owner Left & Returned / Correct Answer Cooldown ----
  function triggerRoastBubble(message, durationMs) {
    petState.lastMessage = message;
    savePetState();
    bubbleVisible = true;
    if (bubbleHideTimer) clearTimeout(bubbleHideTimer);
    bubbleHideTimer = setTimeout(() => {
      bubbleVisible = false;
      renderDock();
    }, durationMs || 11000);
    renderDock();
  }

  function onOwnerLeftAndReturned(info) {
    if (!petState.enabled) return;
    const awaySec = (info && info.awaySec) || 4;
    const step = awaySec >= 90 ? 2 : 1;
    petState.leaveHitsToday = (petState.leaveHitsToday || 0) + 1;
    petState.anger = Math.min(10, (petState.anger || 0) + step);
    petState.redeemProgress = 0; // Reset cooldown streak because owner wandered off again!

    const msg = pickRoast(petState.anger, awaySec, (info && info.totalLeaves) || petState.leaveHitsToday);
    savePetState();
    playAngryPetVoice(petState.anger);
    triggerRoastBubble(msg, petState.anger >= 7 ? 15000 : 11000);
  }

  function onCorrectStudyAction() {
    if (!petState.enabled || petState.anger <= 0) return;
    petState.redeemProgress = (petState.redeemProgress || 0) + 1;
    if (petState.redeemProgress >= 5) {
      petState.redeemProgress = 0;
      petState.anger = Math.max(0, petState.anger - 1);
      const tpl = COOLDOWN_LINES[Math.floor(Math.random() * COOLDOWN_LINES.length)];
      const msg = tpl.replace(/\{lv\}/g, String(petState.anger));
      savePetState();
      triggerRoastBubble(msg, 8500);
    } else {
      savePetState();
      if (panelOpen) renderDock();
    }
  }

  // Render inline Pet Roast Banner right inside the Fullscreen Focus Shield!
  function renderShieldRoastHtml() {
    if (!petState.enabled) return "";
    const lv = petState.anger;
    const col = angerColor(lv);
    return `
      <div class="pet-shield-roast" style="border-color:${col};">
        <div class="pet-shield-avatar pet-shake-${lv >= 7 ? "hard" : lv >= 4 ? "mid" : "soft"}">
          ${buildPetSvg(petState.species, lv, 60)}
        </div>
        <div style="flex:1;min-width:0;text-align:left;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
            <strong style="font-size:0.86rem;">${escHtml(petState.name)}</strong>
            <span class="tag mono" style="background:${col}20;color:${col};font-weight:800;font-size:0.7rem;">NỘ KHÍ: ${ANGER_TITLES[lv]}</span>
          </div>
          <div style="font-size:0.89rem;font-weight:600;line-height:1.45;color:var(--text-primary);">“${escHtml(petState.lastMessage)}”</div>
        </div>
      </div>
    `;
  }

  // ---- Floating Pet Widget & Interactive Care/Settings Popover ----
  function ensureRoot() {
    let root = document.getElementById("gdh-study-pet-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "gdh-study-pet-root";
      root.className = "study-pet-root no-print";
      root.addEventListener("click", (e) => e.stopPropagation());
      document.body.appendChild(root);

      document.addEventListener("click", (e) => {
        if (panelOpen && root && !root.contains(e.target)) {
          panelOpen = false;
          renderDock();
        }
      });
    }
    return root;
  }

  function renderDock() {
    const root = ensureRoot();
    if (!petState.enabled) {
      root.style.display = "none";
      root.innerHTML = "";
      return;
    }
    root.style.display = "";
    const lv = petState.anger;
    const col = angerColor(lv);
    const shakeCls = lv === 10 ? "pet-shake-demon" : lv >= 7 ? "pet-shake-hard" : lv >= 4 ? "pet-shake-mid" : "pet-shake-idle";
    const needCorrect = 5 - (petState.redeemProgress || 0);

    root.className = `study-pet-root no-print anger-lv-${lv} ${petState.minimized ? "is-min" : ""}`;

    root.innerHTML = `
      ${panelOpen ? `
        <div class="study-pet-panel" role="dialog" aria-label="Thú cưng giám thị">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
            <div>
              <div style="font-weight:800;font-size:0.95rem;display:flex;align-items:center;gap:6px;">
                <span>${escHtml(petState.name)}</span>
                <span class="tag mono" style="background:${col}20;color:${col};font-weight:800;font-size:0.7rem;">${ANGER_TITLES[lv]}</span>
              </div>
              <div class="muted-sm" style="font-size:0.75rem;">Mỗi lần rời web tăng +1 nộ (tối đa 10) • Làm đúng 5 câu giảm -1 nộ</div>
            </div>
            <button type="button" class="icon-btn" data-pet-close-panel="1" style="width:26px;height:26px;" aria-label="Đóng">${ico("x", 15)}</button>
          </div>

          <!-- 10-Segment Anger Bar -->
          <div style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;font-size:0.73rem;font-weight:700;margin-bottom:4px;">
              <span>Thanh Nộ Khí Giám Thị</span>
              <span class="mono" style="color:${col};">Mức ${lv} / 10</span>
            </div>
            <div class="pet-anger-segments">
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `
                <span class="pet-anger-seg ${i <= lv ? "filled" : ""}" style="${i <= lv ? `background:${angerColor(i)};` : ""}"></span>
              `).join("")}
            </div>
            ${lv > 0 ? `<div class="muted-sm" style="font-size:0.73rem;margin-top:5px;">Cần làm đúng thêm <strong class="mono" style="color:var(--accent);">${needCorrect}/5</strong> câu để dỗ pet hạ 1 nấc giận.</div>` : ""}
          </div>

          <!-- Current Roast Quote Box -->
          <div class="card-subtle" style="padding:10px 12px;margin-bottom:10px;border-left:3px solid ${col};font-size:0.84rem;font-weight:600;line-height:1.48;">
            “${escHtml(petState.lastMessage)}”
          </div>

          <!-- Species Selector & Custom Name -->
          <div style="margin-bottom:10px;">
            <div style="font-size:0.74rem;font-weight:700;color:var(--text-secondary);margin-bottom:5px;">Đổi thú cưng &amp; đặt tên</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:7px;">
              ${SPECIES.map((sp) => `
                <button type="button" class="pet-sp-btn ${petState.species === sp.id ? "active" : ""}" data-pet-sp="${sp.id}" title="${escHtml(sp.desc)}">
                  <span style="font-size:1.1rem;">${sp.emoji}</span>
                  <span>${escHtml(sp.defaultName.split(" ")[0])}</span>
                </button>
              `).join("")}
            </div>
            <div style="display:flex;gap:6px;">
              <input type="text" id="pet-name-inp" class="form-input" value="${escHtml(petState.name)}" maxlength="26" placeholder="Đặt tên cho pet..." style="padding:5px 9px;font-size:0.8rem;" />
              <button type="button" class="btn btn-soft btn-sm" id="pet-save-name" style="padding:5px 10px;font-size:0.76rem;flex-shrink:0;">Lưu tên</button>
            </div>
          </div>

          <!-- Fun Interactive Actions -->
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border-color);">
            <button type="button" class="btn btn-outline btn-sm" id="pet-apologize-btn" style="font-size:0.74rem;padding:5px 8px;">
              🤚 Xoa đầu
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="pet-poke-angry-btn" style="font-size:0.74rem;padding:5px 8px;color:var(--danger);border-color:rgba(220,38,38,0.35);" title="Tăng thử +1 mức tức giận để xem pet mắng">
              💢 Chọc (+1)
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="pet-toggle-min-btn" style="font-size:0.74rem;padding:5px 7px;">
              ${petState.minimized ? "Hiện lớn" : "Thu gọn"}
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="pet-disable-btn" style="font-size:0.74rem;padding:5px 8px;color:var(--danger);" title="Ẩn và tắt hoàn toàn thú cưng giám thị">
              🚫 Tắt Pet
            </button>
          </div>
        </div>
      ` : ""}

      ${bubbleVisible && !panelOpen ? `
        <div class="study-pet-bubble ${lv >= 7 ? "fury" : lv >= 1 ? "warn" : ""}" style="border-color:${col};">
          <div class="study-pet-bubble-head">
            <strong style="color:${col};">${escHtml(petState.name)} • Mức giận ${lv}/10</strong>
            <button type="button" class="pet-bubble-close" data-pet-hide-bubble="1" aria-label="Ẩn lời thoại">×</button>
          </div>
          <div class="study-pet-bubble-text">“${escHtml(petState.lastMessage)}”</div>
        </div>
      ` : ""}

      <button type="button" class="study-pet-pill ${shakeCls}" id="study-pet-trigger" style="border-color:${lv >= 4 ? col : "var(--border-strong)"};" title="Bấm để mở Thú Cưng Giám Thị (${escHtml(petState.name)} • Nộ khí ${lv}/10)">
        <span class="study-pet-avatar-wrap">
          ${buildPetSvg(petState.species, lv, petState.minimized ? 38 : 48)}
          <span class="study-pet-lv-badge mono" style="background:${col};">${lv}/10</span>
        </span>
        ${!petState.minimized ? `
          <span class="study-pet-meta">
            <span class="study-pet-name">${escHtml(petState.name)}</span>
            <span class="study-pet-bar-mini">
              <span style="width:${lv * 10}%;background:${col};"></span>
            </span>
          </span>
        ` : ""}
      </button>
    `;

    bindDockEvents(root);
  }

  function bindDockEvents(root) {
    const trig = root.querySelector("#study-pet-trigger");
    if (trig) trig.addEventListener("click", () => {
      panelOpen = !panelOpen;
      if (panelOpen) bubbleVisible = false;
      renderDock();
    });

    const hideB = root.querySelector("[data-pet-hide-bubble]");
    if (hideB) hideB.addEventListener("click", () => {
      bubbleVisible = false;
      renderDock();
    });

    const closeP = root.querySelector("[data-pet-close-panel]");
    if (closeP) closeP.addEventListener("click", () => {
      panelOpen = false;
      renderDock();
    });

    root.querySelectorAll("[data-pet-sp]").forEach((b) => b.addEventListener("click", () => {
      const sp = SPECIES.find((x) => x.id === b.dataset.petSp);
      if (!sp) return;
      const wasDefault = SPECIES.some((x) => x.defaultName === petState.name);
      petState.species = sp.id;
      if (wasDefault) petState.name = sp.defaultName;
      savePetState();
      if (gamify() && gamify().playTone) gamify().playTone("click");
      renderDock();
    }));

    const saveNameBtn = root.querySelector("#pet-save-name");
    if (saveNameBtn) saveNameBtn.addEventListener("click", () => {
      const inp = root.querySelector("#pet-name-inp");
      const val = (inp ? inp.value : "").trim();
      if (val) {
        petState.name = val;
        savePetState();
        if (gamify() && gamify().showToast) gamify().showToast(`Đã đổi tên thú cưng thành "${val}"!`, "success", "sparkles");
        renderDock();
      }
    });

    const apolBtn = root.querySelector("#pet-apologize-btn");
    if (apolBtn) apolBtn.addEventListener("click", () => {
      if (petState.anger === 0) {
        petState.lastMessage = pickRoast(0, 0, 0);
        savePetState();
        if (gamify() && gamify().playTone) gamify().playTone("correct");
        renderDock();
      } else {
        const need = 5 - (petState.redeemProgress || 0);
        const tpl = POKE_REFUSALS[Math.floor(Math.random() * POKE_REFUSALS.length)];
        petState.lastMessage = tpl.replace(/\{lv\}/g, String(petState.anger)).replace(/\{need\}/g, String(need));
        savePetState();
        playAngryPetVoice(petState.anger);
        renderDock();
      }
    });

    const pokeBtn = root.querySelector("#pet-poke-angry-btn");
    if (pokeBtn) pokeBtn.addEventListener("click", () => {
      petState.anger = petState.anger >= 10 ? 1 : petState.anger + 1;
      petState.redeemProgress = 0;
      petState.lastMessage = pickRoast(petState.anger, 15, Math.max(petState.anger, petState.leaveHitsToday));
      savePetState();
      playAngryPetVoice(petState.anger);
      renderDock();
    });

    const minBtn = root.querySelector("#pet-toggle-min-btn");
    if (minBtn) minBtn.addEventListener("click", () => {
      petState.minimized = !petState.minimized;
      panelOpen = false;
      savePetState();
      renderDock();
    });

    const disBtn = root.querySelector("#pet-disable-btn");
    if (disBtn) disBtn.addEventListener("click", () => {
      setEnabled(false);
    });
  }

  function setEnabled(flag, silent) {
    petState.enabled = !!flag;
    if (!petState.enabled) {
      if (bubbleHideTimer) clearTimeout(bubbleHideTimer);
      bubbleVisible = false;
      panelOpen = false;
    }
    savePetState();
    renderDock();
    window.dispatchEvent(new CustomEvent("gdh:pet-toggled", { detail: { enabled: petState.enabled } }));
    if (!silent && gamify() && gamify().showToast) {
      if (petState.enabled) {
        gamify().showToast(`Đã bật lại ${petState.name}! Học nghiêm túc nhé chủ nhân!`, "success", "sparkles");
      } else {
        gamify().showToast("Đã tắt Thú cưng giám thị. Bật lại ở biểu tượng Chủ đề (góc phải trên) hoặc Công cụ → Cài đặt.", "", "checkCircle");
      }
    }
    return petState.enabled;
  }

  function toggleEnabled(silent) {
    return setEnabled(!petState.enabled, silent);
  }

  function openPanel() {
    if (!petState.enabled) {
      setEnabled(true, true);
      if (gamify() && gamify().showToast) {
        gamify().showToast(`Đã bật lại ${petState.name}!`, "success", "sparkles");
      }
    }
    panelOpen = true;
    bubbleVisible = false;
    renderDock();
  }

  function init() {
    renderDock();
  }

  window.GDH_PET = {
    init,
    openPanel,
    isEnabled: () => !!petState.enabled,
    setEnabled,
    toggleEnabled,
    onOwnerLeftAndReturned,
    onCorrectStudyAction,
    renderShieldRoastHtml,
    getAngerLevel: () => petState.anger
  };
})();
