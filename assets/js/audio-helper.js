/* =========================================================
   Audio Helper: Kid Voice Read-Aloud (Girl / Boy / Teacher)
   + Rich Offline Web Audio Synthesizer with Instant Mute
   ========================================================= */
(function () {
  let audioCtx = null;
  let masterGain = null;
  let compressor = null;
  let cachedVoices = [];
  const VOLUME_BOOST = 3.0; // 300% volume boost with gentle limiter to prevent clipping

  function loadVoices() {
    if ("speechSynthesis" in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
  }
  loadVoices();
  if ("speechSynthesis" in window && "onvoiceschanged" in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function getCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -10;
      compressor.knee.value = 12;
      compressor.ratio.value = 6;
      compressor.attack.value = 0.002;
      compressor.release.value = 0.12;
      masterGain = audioCtx.createGain();
      masterGain.gain.value = VOLUME_BOOST;
      masterGain.connect(compressor);
      compressor.connect(audioCtx.destination);
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function getOut() {
    getCtx();
    return masterGain || (audioCtx && audioCtx.destination);
  }

  function isEnabled() {
    return window.CadetProgress ? window.CadetProgress.getState().soundEnabled !== false : true;
  }

  function getVoiceMode() {
    return (window.CadetProgress && window.CadetProgress.getState().voiceMode) || "girl";
  }

  function pickVoice(mode) {
    if (!cachedVoices.length) loadVoices();
    const engVoices = cachedVoices.filter((v) => /^en/i.test(v.lang));
    const pool = engVoices.length ? engVoices : cachedVoices;
    if (!pool.length) return null;

    const matchBy = (regex) => pool.find((v) => regex.test(v.name));
    const indianFirst = (regex) =>
      pool.find((v) => /en-IN/i.test(v.lang) && regex.test(v.name)) || matchBy(regex);

    if (mode === "girl") {
      return (
        indianFirst(/neerja|heera|priya|aditi|zira|samantha|aria|jenny|sonia|natasha|female|girl|karen|moira|tessa/i) ||
        pool.find((v) => !/david|mark|george|rishi|prabhat|daniel|alex|male|guy|ryan/i.test(v.name)) ||
        pool[0]
      );
    }
    if (mode === "boy") {
      return (
        indianFirst(/prabhat|rishi|ravi|david|mark|guy|ryan|george|daniel|alex|james|male|boy/i) ||
        pool[0]
      );
    }
    // Teacher voice
    return (
      pool.find((v) => /en-IN/i.test(v.lang)) ||
      matchBy(/aria|jenny|samantha|neerja|zira|google uk english female/i) ||
      pool[0]
    );
  }

  function tone(freq, startOffset, duration, volume, type = "sine", endFreq = null) {
    if (!isEnabled()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + duration);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(getOut());
    osc.start(t0);
    osc.stop(t0 + duration + 0.03);
  }

  function noiseBurst(startOffset, duration, volume, filterFreq = 1800) {
    if (!isEnabled()) return;
    const ctx = getCtx();
    if (!ctx) return;
    const sampleRate = ctx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = ctx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / frameCount);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq;
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    const t0 = ctx.currentTime + startOffset;
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(getOut());
    src.start(t0);
  }

  window.CadetAudio = {
    isEnabled,
    getVoiceMode,

    warmUp() {
      if (isEnabled()) getCtx();
    },

    enableSound() {
      if (window.CadetProgress) window.CadetProgress.setSoundEnabled(true);
    },

    mute() {
      this.stopSpeaking();
      if (window.CadetProgress) window.CadetProgress.setSoundEnabled(false);
    },

    toggleMute() {
      if (isEnabled()) {
        this.mute();
        return false;
      } else {
        this.enableSound();
        this.playPop();
        return true;
      }
    },

    setVoiceMode(mode) {
      if (window.CadetProgress) window.CadetProgress.setVoiceMode(mode);
    },

    playCorrect() {
      if (!isEnabled()) return;
      tone(523.25, 0, 0.14, 0.13, "triangle");
      tone(659.25, 0.08, 0.18, 0.13, "triangle");
      tone(783.99, 0.16, 0.28, 0.13, "sine");
    },

    playWrong() {
      if (!isEnabled()) return;
      tone(290, 0, 0.16, 0.09, "sawtooth", 240);
      tone(220, 0.12, 0.24, 0.08, "triangle", 170);
    },

    playFanfare() {
      if (!isEnabled()) return;
      tone(523.25, 0, 0.15, 0.12, "triangle");
      tone(659.25, 0.11, 0.15, 0.12, "triangle");
      tone(783.99, 0.22, 0.15, 0.12, "triangle");
      tone(1046.5, 0.34, 0.55, 0.15, "sine");
      tone(783.99, 0.34, 0.55, 0.07, "sine");
    },

    playBell(pitch = 660) {
      if (!isEnabled()) return;
      tone(pitch, 0, 1.15, 0.14, "sine");
      tone(pitch * 2.0, 0, 0.72, 0.06, "sine");
      tone(pitch * 2.756, 0, 0.45, 0.04, "sine");
      tone(pitch * 3.9, 0, 0.28, 0.025, "sine");
    },

    playSyncBell() {
      if (!isEnabled()) return;
      this.playBell(587.33);
      this.playBell(880.0);
      tone(1174.66, 0.05, 0.9, 0.06, "sine");
    },

    playDrum(low = true) {
      if (!isEnabled()) return;
      if (low) {
        tone(145, 0, 0.18, 0.22, "sine", 58);
        noiseBurst(0, 0.05, 0.05, 420);
      } else {
        tone(220, 0, 0.11, 0.14, "triangle", 110);
        noiseBurst(0, 0.06, 0.09, 2100);
      }
    },

    playSnip() {
      if (!isEnabled()) return;
      noiseBurst(0, 0.07, 0.14, 3400);
      noiseBurst(0.06, 0.08, 0.16, 4600);
      tone(1400, 0.01, 0.06, 0.04, "triangle", 900);
    },

    playHop(high = false) {
      if (!isEnabled()) return;
      const base = high ? 420 : 280;
      tone(base, 0, 0.14, 0.09, "sine", base * 1.55);
    },

    playBeep(freq = 740) {
      if (!isEnabled()) return;
      tone(freq, 0, 0.12, 0.09, "square");
    },

    playPop() {
      if (!isEnabled()) return;
      tone(320, 0, 0.07, 0.11, "sine", 780);
    },

    speak(text, overrideMode = null) {
      if (!isEnabled()) {
        if (window.CadetUI && window.CadetUI.toast) {
          window.CadetUI.toast("🔇 Audio is muted. Tap Unmute to hear the voice!");
        }
        return;
      }
      if (!("speechSynthesis" in window)) {
        if (window.CadetUI && window.CadetUI.toast) {
          window.CadetUI.toast("Read-aloud is not supported in this browser.");
        }
        return;
      }
      window.speechSynthesis.cancel();
      const mode = overrideMode || getVoiceMode();
      const clean = String(text || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
      const utter = new SpeechSynthesisUtterance(clean);
      utter.volume = 1.0; // Max browser speech volume
      const voice = pickVoice(mode);
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang || "en-IN";
      } else {
        utter.lang = "en-IN";
      }

      // Tune pitch & speed for playful kid girl / kid boy / clear teacher voice
      if (mode === "girl") {
        utter.pitch = 1.42;
        utter.rate = 0.96;
      } else if (mode === "boy") {
        utter.pitch = 1.24;
        utter.rate = 0.98;
      } else {
        utter.pitch = 1.0;
        utter.rate = 0.92;
      }
      window.speechSynthesis.speak(utter);
    },

    previewVoice(mode) {
      this.setVoiceMode(mode);
      if (!isEnabled()) this.enableSound();
      if (mode === "girl") {
        this.speak("Hi Cadet! I am Maya! Let's learn LCM and HCF together!", "girl");
      } else if (mode === "boy") {
        this.speak("Hello Cadet! I am Aarav! Ready for some fun math puzzles?", "boy");
      } else {
        this.speak("Welcome to Junior Cadet Academy. Let's master LCM and HCF step by step!", "teacher");
      }
    },

    stopSpeaking() {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  };
})();
