/**
 * GDH Studio — Generative Focus & Study Ambient Music Engine (100% Offline Web Audio)
 * Synthesizes 5 soothing, non-fatiguing acoustic & ambient soundscapes designed for reading
 * comprehension and long exam-prep sessions (zero external MP3/network dependency, zero loop seams):
 *   1. lofi_rain    — Piano Ấm & Mưa Nhẹ (Warm Felt Rhodes chords + soft window rain)
 *   2. deep_ambient — Không Gian Tĩnh Tâm (Slow-breathing Brain.fm / Endel warm stereo pad)
 *   3. kalimba_zen  — Vườn Thiền Mộc Cầm (Peaceful pentatonic kalimba over soft fifth drone)
 *   4. alpha_focus  — Sóng Alpha 10Hz (10 Hz stereo binaural focus wave + warm harmonic cushion)
 *   5. brown_rain   — Mưa Ấm & Chắn Ồn (Deep velvety brown noise + natural rain shield)
 */
(function () {
  "use strict";

  const TRACKS = [
    {
      id: "lofi_rain",
      name: "Piano Ấm & Mưa Nhẹ",
      tag: "Lofi Study",
      desc: "Hợp âm Rhodes êm dịu trên nền mưa rơi ngoài cửa sổ"
    },
    {
      id: "deep_ambient",
      name: "Không Gian Tĩnh Tâm",
      tag: "Deep Focus",
      desc: "Hòa âm Ambient thở chậm giúp đọc hiểu sâu, không xao nhãng"
    },
    {
      id: "kalimba_zen",
      name: "Vườn Thiền Mộc Cầm",
      tag: "Thư thái",
      desc: "Tiếng mộc cầm ngũ cung ngân nhẹ trong không gian tĩnh lặng"
    },
    {
      id: "alpha_focus",
      name: "Sóng Alpha 10Hz",
      tag: "Tập trung cao",
      desc: "Tần số Alpha 10Hz (tốt nhất với tai nghe) giữ não tỉnh táo, bình tĩnh"
    },
    {
      id: "brown_rain",
      name: "Mưa Ấm & Chắn Ồn",
      tag: "Chống ồn",
      desc: "Brown noise trầm ấm kết hợp tiếng mưa che lấp tạp âm xung quanh"
    }
  ];

  // Warm F-major / D-minor study progressions (voiced in cozy 115–440 Hz range)
  const LOFI_CHORDS = [
    { bass: 87.31,  notes: [174.61, 261.63, 329.63, 392.00, 440.00], melody: [523.25, 587.33, 659.25, 440.00] }, // Fmaj9
    { bass: 146.83, notes: [146.83, 220.00, 261.63, 329.63, 349.23], melody: [440.00, 523.25, 587.33, 392.00] }, // Dm9
    { bass: 116.54, notes: [174.61, 220.00, 261.63, 293.66, 349.23], melody: [523.25, 440.00, 587.33, 349.23] }, // Bbmaj9
    { bass: 130.81, notes: [196.00, 220.00, 293.66, 329.63, 392.00], melody: [440.00, 523.25, 659.25, 587.33] }  // C6/9
  ];

  // Deep ambient slow-breathing pad chords (Dmaj9 -> Bm9 -> Gmaj9 -> Asus2)
  const AMBIENT_CHORDS = [
    [146.83, 220.00, 277.18, 329.63, 369.99],
    [123.47, 185.00, 246.94, 293.66, 329.63],
    [98.00,  196.00, 246.94, 293.66, 369.99],
    [110.00, 164.81, 220.00, 246.94, 329.63]
  ];

  // C-major pentatonic scale for peaceful Kalimba garden
  const KALIMBA_SCALE = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

  let ctx = null;
  let masterGain = null;
  let dryBus = null;
  let wetBus = null;
  let bgBus = null;
  let pinkBuffer = null;
  let brownBuffer = null;

  let isPlaying = false;
  let activeTrackId = "lofi_rain";
  let volumePct = 45; // 0..100
  let currentSessionNodes = [];
  let loopTimer = null;
  let stepIndex = 0;
  let lastKalimbaIdx = 3;
  let sessionToken = 0;

  function gamify() { return window.GDH_GAMIFICATION; }
  function ico(name, size) { return window.GDH_ICON ? window.GDH_ICON(name, size) : ""; }
  function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function loadPrefs() {
    if (!gamify() || !gamify().getPrefs) return;
    const p = gamify().getPrefs();
    if (p.musicTrack && TRACKS.some((t) => t.id === p.musicTrack)) activeTrackId = p.musicTrack;
    if (typeof p.musicVolume === "number" && !isNaN(p.musicVolume)) {
      volumePct = Math.max(0, Math.min(100, p.musicVolume));
    }
  }

  function savePrefs(patch) {
    if (gamify() && gamify().updatePrefs) gamify().updatePrefs(patch);
  }

  function volumeToGain(pct) {
    // Smooth perceptual curve (0..100 -> 0..0.55 master ceiling so background never overpowers quizzes)
    const norm = Math.max(0, Math.min(100, pct)) / 100;
    return norm * norm * 0.56 + norm * 0.08;
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 24;
    comp.ratio.value = 3.5;
    comp.attack.value = 0.015;
    comp.release.value = 0.25;
    comp.connect(ctx.destination);

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(comp);

    // Warm master low-pass keeps upper speech-formant frequencies clear for reading
    const masterWarmth = ctx.createBiquadFilter();
    masterWarmth.type = "lowpass";
    masterWarmth.frequency.value = 1950;
    masterWarmth.Q.value = 0.55;
    masterWarmth.connect(masterGain);

    dryBus = ctx.createGain();
    dryBus.gain.value = 0.72;
    dryBus.connect(masterWarmth);

    bgBus = ctx.createGain();
    bgBus.gain.value = 0.85;
    bgBus.connect(masterWarmth);

    // Procedural 2.3s stereo warm hall reverb impulse response
    const convolver = ctx.createConvolver();
    convolver.buffer = createWarmReverbBuffer(ctx, 2.3);
    wetBus = ctx.createGain();
    wetBus.gain.value = 0.36;
    convolver.connect(wetBus);
    wetBus.connect(masterWarmth);
    dryBus._reverbInput = convolver;

    pinkBuffer = createSeamlessNoiseBuffer(ctx, 6.0, "pink");
    brownBuffer = createSeamlessNoiseBuffer(ctx, 6.0, "brown");
    return ctx;
  }

  function createWarmReverbBuffer(audioCtx, seconds) {
    const rate = audioCtx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = audioCtx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, 2.6);
        const white = Math.random() * 2 - 1;
        // Progressive damping makes tail darker and warmer over time
        const damp = 0.18 + 0.25 * (1 - t);
        lp = lp + damp * (white - lp);
        data[i] = lp * env * 0.65;
      }
    }
    return buf;
  }

  // Crossfaded 6-second stereo pink or brown noise buffer with ZERO loop seam click
  function createSeamlessNoiseBuffer(audioCtx, seconds, kind) {
    const rate = audioCtx.sampleRate;
    const len = Math.floor(rate * seconds);
    const fade = Math.floor(rate * 0.35);
    const total = len + fade;
    const buf = audioCtx.createBuffer(2, len, rate);

    for (let ch = 0; ch < 2; ch++) {
      const raw = new Float32Array(total);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      let brown = 0;
      for (let i = 0; i < total; i++) {
        const white = Math.random() * 2 - 1;
        if (kind === "brown") {
          brown = (brown + 0.022 * white) / 1.022;
          raw[i] = brown * 3.2;
        } else {
          // Paul Kellet's refined pink noise filter
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          raw[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.085;
          b6 = white * 0.115926;
        }
      }
      const out = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        if (i < fade) {
          const a = (i / fade) * (Math.PI * 0.5);
          const s = Math.sin(a), c = Math.cos(a);
          out[i] = raw[i] * s * s + raw[len + i] * c * c;
        } else {
          out[i] = raw[i];
        }
      }
    }
    return buf;
  }

  function registerNode(node) {
    currentSessionNodes.push(node);
    return node;
  }

  function stopCurrentTrackNodes() {
    if (loopTimer) {
      clearTimeout(loopTimer);
      loopTimer = null;
    }
    const nodes = currentSessionNodes.splice(0, currentSessionNodes.length);
    if (!ctx || !nodes.length) return;
    const now = ctx.currentTime;
    nodes.forEach((n) => {
      try {
        if (n._envGain) {
          n._envGain.gain.cancelScheduledValues(now);
          n._envGain.gain.setValueAtTime(Math.max(0.0001, n._envGain.gain.value), now);
          n._envGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
        }
        if (typeof n.stop === "function") n.stop(now + 0.36);
      } catch (e) {}
    });
  }

  function connectToSpace(node, sendReverb) {
    node.connect(dryBus);
    if (sendReverb && dryBus._reverbInput) node.connect(dryBus._reverbInput);
  }

  function createStereoPanner(panVal) {
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = panVal || 0;
      return p;
    }
    return ctx.createGain();
  }

  // Soft Felt Piano / Fender Rhodes note
  function playFeltNote(freq, startTime, dur, peakGain, panVal) {
    if (!ctx || !isPlaying) return;
    const out = createStereoPanner(panVal || 0);
    connectToSpace(out, true);

    // Warm fundamental
    const osc1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, startTime);
    g1.gain.setValueAtTime(0.0001, startTime);
    g1.gain.linearRampToValueAtTime(peakGain, startTime + 0.024);
    g1.gain.exponentialRampToValueAtTime(peakGain * 0.42, startTime + 0.45);
    g1.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    osc1.connect(g1);
    g1.connect(out);
    osc1.start(startTime);
    osc1.stop(startTime + dur + 0.04);

    // Subtle Rhodes hammer chime (2nd harmonic decays quickly for warmth)
    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    const hDur = Math.min(0.65, dur * 0.32);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    g2.gain.setValueAtTime(0.0001, startTime);
    g2.gain.linearRampToValueAtTime(peakGain * 0.13, startTime + 0.015);
    g2.gain.exponentialRampToValueAtTime(0.0001, startTime + hDur);
    osc2.connect(g2);
    g2.connect(out);
    osc2.start(startTime);
    osc2.stop(startTime + hDur + 0.04);
  }

  // Slow-breathing warm stereo pad voice
  function playWarmPadChord(freqs, startTime, swellSec, holdSec, releaseSec, peakPerVoice) {
    if (!ctx || !isPlaying) return;
    const total = swellSec + holdSec + releaseSec;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(760, startTime);
    lp.frequency.linearRampToValueAtTime(1020, startTime + swellSec);
    lp.frequency.linearRampToValueAtTime(700, startTime + total);
    connectToSpace(lp, true);

    freqs.forEach((f, idx) => {
      [-3.5, 3.5].forEach((detuneCents, side) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const pan = createStereoPanner((side === 0 ? -0.45 : 0.45) * (0.5 + (idx % 3) * 0.22));
        osc.type = side === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(f, startTime);
        osc.detune.setValueAtTime(detuneCents, startTime);

        const vPeak = peakPerVoice * (side === 0 ? 1 : 0.42);
        g.gain.setValueAtTime(0.0001, startTime);
        g.gain.linearRampToValueAtTime(vPeak, startTime + swellSec);
        g.gain.setValueAtTime(vPeak, startTime + swellSec + holdSec);
        g.gain.exponentialRampToValueAtTime(0.0001, startTime + total);

        osc.connect(g);
        g.connect(pan);
        pan.connect(lp);
        osc.start(startTime);
        osc.stop(startTime + total + 0.05);
      });
    });
  }

  // Continuous filtered rain / brown noise bed
  function startNoiseLayer(buffer, filterType, cutoffHz, gainLevel, lfoRateHz, lfoDepth) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filt = ctx.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.value = cutoffHz;
    filt.Q.value = 0.5;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, ctx.currentTime);
    env.gain.linearRampToValueAtTime(gainLevel, ctx.currentTime + 1.1);

    if (lfoRateHz && lfoDepth) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.value = lfoRateHz;
      lfoGain.gain.value = lfoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(env.gain);
      lfo.start();
      registerNode(lfo);
    }

    src.connect(filt);
    filt.connect(env);
    env.connect(bgBus);
    src.start();
    src._envGain = env;
    registerNode(src);
  }

  // Continuous pure sine drone helper (for Alpha 10Hz & Kalimba fifth cushion)
  function startContinuousSine(freq, gainLevel, panVal) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    const pan = createStereoPanner(panVal || 0);
    osc.type = "sine";
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0.0001, ctx.currentTime);
    env.gain.linearRampToValueAtTime(gainLevel, ctx.currentTime + 1.2);
    osc.connect(env);
    env.connect(pan);
    pan.connect(bgBus);
    osc.start();
    osc._envGain = env;
    registerNode(osc);
  }

  function startTrackEngine(trackId) {
    stopCurrentTrackNodes();
    if (!ensureContext() || !isPlaying) return;
    if (ctx.state === "suspended") ctx.resume();

    stepIndex = 0;
    const myToken = ++sessionToken;

    if (trackId === "lofi_rain") {
      // Cozy soft window rain bed + warm Rhodes chord progression
      startNoiseLayer(pinkBuffer, "lowpass", 920, 0.085, 0.07, 0.016);
      const tickLofi = () => {
        if (!isPlaying || myToken !== sessionToken) return;
        const now = ctx.currentTime + 0.05;
        const ch = LOFI_CHORDS[stepIndex % LOFI_CHORDS.length];
        stepIndex++;

        // Warm bass root
        playFeltNote(ch.bass, now, 3.6, 0.058, 0);
        // Gently rolled Rhodes chord voices
        ch.notes.forEach((n, i) => {
          const pan = -0.32 + (i / Math.max(1, ch.notes.length - 1)) * 0.64;
          playFeltNote(n, now + 0.05 + i * 0.055, 3.4, 0.040, pan);
        });
        // Delicate pentatonic answer note on beat 2.5 / 3.2
        if (Math.random() < 0.72) {
          const m1 = ch.melody[Math.floor(Math.random() * ch.melody.length)];
          playFeltNote(m1, now + 1.85, 2.2, 0.030, 0.22);
          if (Math.random() < 0.45) {
            const m2 = ch.melody[Math.floor(Math.random() * ch.melody.length)];
            playFeltNote(m2, now + 2.65, 1.9, 0.025, -0.18);
          }
        }
        loopTimer = setTimeout(tickLofi, 3850);
      };
      tickLofi();
    } else if (trackId === "deep_ambient") {
      // Subtle air warmth + overlapping slow-breathing stereo pads
      startNoiseLayer(brownBuffer, "lowpass", 360, 0.045, 0.05, 0.010);
      const tickAmbient = () => {
        if (!isPlaying || myToken !== sessionToken) return;
        const now = ctx.currentTime + 0.05;
        const chord = AMBIENT_CHORDS[stepIndex % AMBIENT_CHORDS.length];
        stepIndex++;
        playWarmPadChord(chord, now, 2.3, 1.8, 3.2, 0.032);
        if (stepIndex % 2 === 1) {
          const shimmer = chord[chord.length - 1] * 2;
          playFeltNote(shimmer, now + 1.6, 3.2, 0.016, 0.25);
        }
        loopTimer = setTimeout(tickAmbient, 5100);
      };
      tickAmbient();
    } else if (trackId === "kalimba_zen") {
      // Soft C3 + G3 warm drone + gentle pentatonic kalimba plucks
      startContinuousSine(130.81, 0.032, -0.2);
      startContinuousSine(196.00, 0.024, 0.2);
      startNoiseLayer(pinkBuffer, "lowpass", 650, 0.032, 0.06, 0.008);

      const tickKalimba = () => {
        if (!isPlaying || myToken !== sessionToken) return;
        const now = ctx.currentTime + 0.04;
        // Stepwise melodic motion feels peaceful and composed
        const delta = [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)];
        lastKalimbaIdx = Math.max(0, Math.min(KALIMBA_SCALE.length - 1, lastKalimbaIdx + delta));
        const freq = KALIMBA_SCALE[lastKalimbaIdx];
        const pan = (Math.random() - 0.5) * 0.65;
        playFeltNote(freq, now, 2.6, 0.048, pan);

        // Occasional gentle fifth/third harmony companion
        if (Math.random() < 0.32) {
          const harmIdx = (lastKalimbaIdx + 2) % KALIMBA_SCALE.length;
          playFeltNote(KALIMBA_SCALE[harmIdx], now + 0.42, 2.3, 0.032, -pan * 0.7);
        }
        const nextMs = 1050 + Math.floor(Math.random() * 1150);
        loopTimer = setTimeout(tickKalimba, nextMs);
      };
      tickKalimba();
    } else if (trackId === "alpha_focus") {
      // Stereo 10 Hz Alpha binaural wave (200 Hz Left, 210 Hz Right) + warm fifth cushion
      startContinuousSine(200.0, 0.046, -0.85);
      startContinuousSine(210.0, 0.046, 0.85);
      startContinuousSine(133.33, 0.026, 0);
      startContinuousSine(300.0, 0.018, 0);
      startNoiseLayer(brownBuffer, "lowpass", 380, 0.042, 0.08, 0.010);

      const tickAlphaBell = () => {
        if (!isPlaying || myToken !== sessionToken) return;
        const now = ctx.currentTime + 0.05;
        const bellFreq = [400.0, 500.0, 600.0, 300.0][stepIndex % 4];
        stepIndex++;
        playFeltNote(bellFreq, now, 3.8, 0.022, (stepIndex % 2 === 0 ? -0.3 : 0.3));
        loopTimer = setTimeout(tickAlphaBell, 6800);
      };
      tickAlphaBell();
    } else if (trackId === "brown_rain") {
      // Deep brown noise speech-blocker + soft window rain
      startNoiseLayer(brownBuffer, "lowpass", 430, 0.145, 0.05, 0.020);
      startNoiseLayer(pinkBuffer, "lowpass", 1050, 0.082, 0.08, 0.018);
    }
  }

  function play(trackId) {
    loadPrefs();
    if (trackId && TRACKS.some((t) => t.id === trackId)) {
      activeTrackId = trackId;
      savePrefs({ musicTrack: activeTrackId });
    }
    if (!ensureContext()) return;
    if (ctx.state === "suspended") ctx.resume();

    isPlaying = true;
    const targetGain = volumeToGain(volumePct);
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, targetGain), now + 0.65);

    startTrackEngine(activeTrackId);
    syncMusicUI();
  }

  function pause() {
    isPlaying = false;
    sessionToken++;
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }
    stopCurrentTrackNodes();
    syncMusicUI();
  }

  function toggle() {
    if (isPlaying) pause();
    else play();
    return isPlaying;
  }

  function selectTrack(trackId) {
    if (!TRACKS.some((t) => t.id === trackId)) return;
    activeTrackId = trackId;
    savePrefs({ musicTrack: trackId });
    if (isPlaying) {
      startTrackEngine(trackId);
    } else {
      play(trackId);
    }
    syncMusicUI();
  }

  function setVolume(pct) {
    volumePct = Math.max(0, Math.min(100, Number(pct) || 0));
    savePrefs({ musicVolume: volumePct });
    if (ctx && masterGain && isPlaying) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(Math.max(0.0001, volumeToGain(volumePct)), now, 0.06);
    }
    syncVolumeLabels();
  }

  function getActiveTrackMeta() {
    return TRACKS.find((t) => t.id === activeTrackId) || TRACKS[0];
  }

  function musicNoteSvg(size) {
    const s = size || 14;
    return `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;
  }

  function eqBarsHtml() {
    return `<span class="music-eq" aria-hidden="true"><span></span><span></span><span></span></span>`;
  }

  function buildPopoverInnerHtml() {
    const cur = getActiveTrackMeta();
    const prefs = (gamify() && gamify().getPrefs) ? gamify().getPrefs() : {};
    const autoPomo = !!prefs.autoMusicOnPomodoro;
    return `
      <div class="music-pop-head">
        <div>
          <div style="font-weight:800;font-size:0.9rem;color:var(--text-primary);">Nhạc Nền Tập Trung</div>
          <div class="muted-sm" style="font-size:0.74rem;">Âm thanh êm dịu, không lời • Hoạt động 100% offline</div>
        </div>
        <button type="button" class="btn ${isPlaying ? "btn-primary" : "btn-soft"} btn-sm" data-music-toggle="1" style="padding:5px 11px;">
          ${isPlaying ? ico("pause", 13) + " Tạm dừng" : ico("play", 13) + " Phát nhạc"}
        </button>
      </div>

      <div class="music-track-list">
        ${TRACKS.map((t) => {
          const active = t.id === cur.id;
          return `
            <button type="button" class="music-track-btn ${active ? "active" : ""}" data-music-track="${t.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;">
                <span style="font-weight:700;font-size:0.83rem;display:inline-flex;align-items:center;gap:6px;">
                  ${active && isPlaying ? eqBarsHtml() : musicNoteSvg(13)}
                  ${escHtml(t.name)}
                </span>
                <span class="tag ${active ? "accent" : ""}" style="font-size:0.66rem;padding:1px 6px;">${escHtml(t.tag)}</span>
              </div>
              <div class="muted-sm" style="font-size:0.73rem;text-align:left;line-height:1.38;">${escHtml(t.desc)}</div>
            </button>
          `;
        }).join("")}
      </div>

      <div class="music-vol-row">
        <span class="muted-sm" style="font-size:0.76rem;font-weight:700;display:inline-flex;align-items:center;gap:5px;">
          ${ico("volume", 14)} Âm lượng
        </span>
        <input type="range" min="5" max="100" step="1" value="${volumePct}" class="music-vol-slider" data-music-vol="1" aria-label="Âm lượng nhạc nền" />
        <span class="mono muted-sm" data-music-vol-lbl="1" style="font-size:0.75rem;min-width:34px;text-align:right;">${volumePct}%</span>
      </div>

      <label class="music-pomo-opt">
        <input type="checkbox" data-music-autopomo="1" ${autoPomo ? "checked" : ""} />
        <span>Tự phát nhạc khi bật đồng hồ Pomodoro 25p</span>
      </label>
    `;
  }

  function bindPopoverEvents(root) {
    if (!root) return;
    const tog = root.querySelector("[data-music-toggle]");
    if (tog) tog.addEventListener("click", (e) => {
      e.stopPropagation();
      toggle();
    });
    root.querySelectorAll("[data-music-track]").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        selectTrack(b.dataset.musicTrack);
      });
    });
    const slider = root.querySelector("[data-music-vol]");
    if (slider) {
      slider.addEventListener("input", (e) => {
        e.stopPropagation();
        setVolume(Number(e.target.value));
      });
    }
    const autoCb = root.querySelector("[data-music-autopomo]");
    if (autoCb) {
      autoCb.addEventListener("change", (e) => {
        e.stopPropagation();
        savePrefs({ autoMusicOnPomodoro: e.target.checked });
        syncMusicUI();
      });
    }
  }

  function syncVolumeLabels() {
    document.querySelectorAll("[data-music-vol-lbl]").forEach((el) => {
      el.textContent = volumePct + "%";
    });
    document.querySelectorAll("[data-music-vol]").forEach((el) => {
      if (Number(el.value) !== volumePct) el.value = String(volumePct);
    });
  }

  function syncMusicUI() {
    const cur = getActiveTrackMeta();
    document.body.classList.toggle("music-is-playing", isPlaying);

    // 1. Header pill
    const pill = document.getElementById("music-pill");
    if (pill) {
      pill.classList.toggle("playing", isPlaying);
      pill.innerHTML = `${isPlaying ? eqBarsHtml() : musicNoteSvg(14)} <span class="music-pill-txt">${isPlaying ? escHtml(cur.name) : "Nhạc tập trung"}</span>`;
    }

    // 2. Header popover
    const pop = document.getElementById("music-popover");
    if (pop) {
      pop.innerHTML = buildPopoverInnerHtml();
      bindPopoverEvents(pop);
    }

    // 3. Floating Focus Mini-Dock (accessible in Exam Room, Lesson Focus Mode, Mobile & whenever playing)
    const fab = document.getElementById("gdh-music-fab");
    if (fab) {
      const fabBtn = fab.querySelector("#music-fab-play");
      const fabLbl = fab.querySelector("#music-fab-label");
      const fabPop = fab.querySelector("#music-fab-popover");
      fab.classList.toggle("playing", isPlaying);
      if (fabBtn) {
        fabBtn.innerHTML = isPlaying ? ico("pause", 14) : ico("play", 14);
        fabBtn.setAttribute("aria-label", isPlaying ? "Tạm dừng nhạc nền" : "Phát nhạc nền tập trung");
      }
      if (fabLbl) {
        fabLbl.innerHTML = `${isPlaying ? eqBarsHtml() : musicNoteSvg(13)} <span>${isPlaying ? escHtml(cur.name) : "Nhạc tập trung"}</span>`;
      }
      if (fabPop) {
        fabPop.innerHTML = buildPopoverInnerHtml();
        bindPopoverEvents(fabPop);
      }
    }
  }

  function ensureFloatingDock() {
    if (document.getElementById("gdh-music-fab")) return;
    const dock = document.createElement("div");
    dock.id = "gdh-music-fab";
    dock.className = "music-fab-dock no-print";
    dock.innerHTML = `
      <div id="music-fab-popover" class="music-popover music-fab-pop hidden" role="dialog" aria-label="Chọn nhạc nền tập trung"></div>
      <div class="music-fab-bar">
        <button type="button" id="music-fab-play" class="music-fab-playbtn" title="Phát / Tạm dừng nhạc nền"></button>
        <button type="button" id="music-fab-label" class="music-fab-openbtn" title="Đổi giai điệu &amp; chỉnh âm lượng"></button>
      </div>
    `;
    document.body.appendChild(dock);

    dock.querySelector("#music-fab-popover").addEventListener("click", (e) => e.stopPropagation());
    dock.querySelector("#music-fab-play").addEventListener("click", (e) => {
      e.stopPropagation();
      toggle();
    });
    dock.querySelector("#music-fab-label").addEventListener("click", (e) => {
      e.stopPropagation();
      const fp = dock.querySelector("#music-fab-popover");
      const hp = document.getElementById("music-popover");
      if (hp) hp.classList.add("hidden");
      fp.classList.toggle("hidden");
    });
  }

  function openPopover() {
    const inFocusOrExam = document.body.classList.contains("exam-room-active") || document.body.classList.contains("lesson-focus-mode");
    const headerPop = document.getElementById("music-popover");
    const fabPop = document.getElementById("music-fab-popover");
    if (!inFocusOrExam && headerPop && window.innerWidth > 760) {
      headerPop.classList.remove("hidden");
    } else if (fabPop) {
      fabPop.classList.remove("hidden");
    }
  }

  function onPomodoroToggle(running) {
    loadPrefs();
    const prefs = (gamify() && gamify().getPrefs) ? gamify().getPrefs() : {};
    if (running && prefs.autoMusicOnPomodoro && !isPlaying) {
      play();
    }
  }

  function init() {
    loadPrefs();
    ensureFloatingDock();
    syncMusicUI();

    const pill = document.getElementById("music-pill");
    const pop = document.getElementById("music-popover");
    if (pop) pop.addEventListener("click", (e) => e.stopPropagation());
    if (pill && pop) {
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        const themePop = document.getElementById("theme-popover");
        if (themePop) themePop.classList.add("hidden");
        const fabPop = document.getElementById("music-fab-popover");
        if (fabPop) fabPop.classList.add("hidden");
        pop.classList.toggle("hidden");
      });
    }

    document.addEventListener("click", (e) => {
      const wrap = document.getElementById("music-picker-wrap");
      const hPop = document.getElementById("music-popover");
      if (hPop && wrap && !wrap.contains(e.target)) hPop.classList.add("hidden");

      const fab = document.getElementById("gdh-music-fab");
      const fPop = document.getElementById("music-fab-popover");
      if (fPop && fab && !fab.contains(e.target)) fPop.classList.add("hidden");
    });
  }

  window.GDH_MUSIC = {
    init,
    play,
    pause,
    toggle,
    selectTrack,
    setVolume,
    openPopover,
    onPomodoroToggle,
    isPlaying: () => isPlaying,
    getTracks: () => TRACKS
  };
})();
