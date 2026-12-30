/* =========================================================
   Progress, Stars (XP), Badges & Mistake Notebook Store
   100% offline via localStorage (works on file://)
   ========================================================= */
(function () {
  const STORAGE_KEY = "aissee_c6_cadet_progress_v1";

  const DEFAULT_STATE = {
    xp: 0,
    streakDays: 1,
    lastVisitDate: "",
    fontSize: "md",
    soundEnabled: true,
    voiceMode: "girl", // "girl" | "boy" | "teacher" | "custom"
    customVoiceName: "",
    chapters: {},      // { [chapterId]: { visited, labsUsed, quickCheckDone, bestScore, bestTotal, stars, badge } }
    badges: [],        // [{ id, title, icon, earnedAt }]
    mistakes: [],      // [{ id, chapterId, chapterTitle, question, options, answer, hint, explanation, savedAt }]
    history: []        // [{ chapterId, chapterTitle, score, total, stars, date }]
  };

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone ? structuredClone(DEFAULT_STATE) : JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore quota errors */
    }
    window.dispatchEvent(new CustomEvent("cadet:progress-updated", { detail: state }));
  }

  function updateStreak() {
    const state = load();
    const today = todayStr();
    if (state.lastVisitDate !== today) {
      if (state.lastVisitDate) {
        const prev = new Date(state.lastVisitDate + "T00:00:00");
        const curr = new Date(today + "T00:00:00");
        const diffDays = Math.round((curr - prev) / 86400000);
        state.streakDays = diffDays === 1 ? (state.streakDays || 0) + 1 : 1;
      } else {
        state.streakDays = 1;
      }
      state.lastVisitDate = today;
      save(state);
    }
    return state;
  }

  function ensureChapter(state, chapterId) {
    if (!state.chapters[chapterId]) {
      state.chapters[chapterId] = {
        visited: true,
        labsUsed: false,
        quickCheckDone: false,
        bestScore: 0,
        bestTotal: 0,
        stars: 0,
        badge: null
      };
    }
    return state.chapters[chapterId];
  }

  window.CadetProgress = {
    getState() { return load(); },

    touchDailyVisit() { return updateStreak(); },

    setFontSize(size) {
      const allowed = ["sm", "md", "lg"];
      const s = allowed.includes(size) ? size : "md";
      document.documentElement.setAttribute("data-font-size", s);
      const state = load();
      state.fontSize = s;
      save(state);
    },

    setSoundEnabled(flag) {
      const state = load();
      state.soundEnabled = Boolean(flag);
      save(state);
      window.dispatchEvent(new CustomEvent("cadet:audio-updated", { detail: { soundEnabled: state.soundEnabled, voiceMode: state.voiceMode } }));
    },

    setVoiceMode(mode, customName = "") {
      const allowed = ["girl", "boy", "teacher", "custom"];
      const m = allowed.includes(mode) ? mode : "girl";
      const state = load();
      state.voiceMode = m;
      state.customVoiceName = m === "custom" ? String(customName || "") : "";
      save(state);
      window.dispatchEvent(new CustomEvent("cadet:audio-updated", {
        detail: { soundEnabled: state.soundEnabled, voiceMode: state.voiceMode, customVoiceName: state.customVoiceName }
      }));
    },

    markVisited(chapterId) {
      const state = load();
      const ch = ensureChapter(state, chapterId);
      ch.visited = true;
      save(state);
    },

    markLabUsed(chapterId) {
      const state = load();
      const ch = ensureChapter(state, chapterId);
      if (!ch.labsUsed) {
        ch.labsUsed = true;
        state.xp += 10;
        save(state);
        if (window.CadetUI && window.CadetUI.toast) {
          window.CadetUI.toast("Lab Explorer! +10 Stars earned!");
        }
      }
    },

    markQuickCheckDone(chapterId) {
      const state = load();
      const ch = ensureChapter(state, chapterId);
      if (!ch.quickCheckDone) {
        ch.quickCheckDone = true;
        state.xp += 15;
        save(state);
        if (window.CadetUI && window.CadetUI.toast) {
          window.CadetUI.toast("Warm-Up Complete! +15 Stars!");
        }
      }
    },

    recordQuizResult({ chapterId, chapterTitle, score, total, badgeTitle, badgeIcon }) {
      const state = load();
      const ch = ensureChapter(state, chapterId);
      const pct = total > 0 ? Math.round((score / total) * 100) : 0;
      let stars = 0;
      if (pct >= 85) stars = 3;
      else if (pct >= 60) stars = 2;
      else if (pct >= 30) stars = 1;

      const xpGain = score * 5 + (stars === 3 ? 25 : stars === 2 ? 10 : 0);
      state.xp += xpGain;

      if (score >= ch.bestScore) {
        ch.bestScore = score;
        ch.bestTotal = total;
      }
      if (stars > ch.stars) ch.stars = stars;

      let badgeUnlocked = false;
      if (stars >= 2 && badgeTitle) {
        const badgeId = chapterId + "-badge";
        if (!state.badges.some((b) => b.id === badgeId)) {
          state.badges.push({
            id: badgeId,
            title: badgeTitle,
            icon: badgeIcon || "🏅",
            chapterTitle,
            earnedAt: todayStr()
          });
          ch.badge = badgeTitle;
          badgeUnlocked = true;
        }
      }

      state.history.unshift({
        chapterId,
        chapterTitle,
        score,
        total,
        pct,
        stars,
        date: todayStr()
      });
      if (state.history.length > 30) state.history.length = 30;

      save(state);
      return { stars, pct, xpGain, badgeUnlocked };
    },

    saveMistake(item) {
      const state = load();
      if (!state.mistakes.some((m) => m.id === item.id)) {
        state.mistakes.unshift(Object.assign({}, item, { savedAt: todayStr() }));
        if (state.mistakes.length > 100) state.mistakes.length = 100;
        save(state);
      }
    },

    resolveMistake(questionId) {
      const state = load();
      state.mistakes = state.mistakes.filter((m) => m.id !== questionId);
      state.xp += 5;
      save(state);
    },

    resetAll() {
      save(JSON.parse(JSON.stringify(DEFAULT_STATE)));
    }
  };
})();
