/* =========================================================
   Shared Top Navigation, Voice Picker, Mute Control,
   Toast, Confetti & Utilities
   ========================================================= */
(function () {
  window.CadetUI = {
    toast(message) {
      let el = document.getElementById("cadet-toast");
      if (!el) {
        el = document.createElement("div");
        el.id = "cadet-toast";
        el.className = "toast";
        el.setAttribute("role", "status");
        el.setAttribute("aria-live", "polite");
        document.body.appendChild(el);
      }
      el.textContent = message;
      el.classList.add("show");
      clearTimeout(el._timer);
      el._timer = setTimeout(() => el.classList.remove("show"), 2600);
    },

    confetti(count = 42) {
      const colors = ["#2b82f6", "#f59e0b", "#16a34a", "#7c3aed", "#ef4444", "#06b6d4"];
      for (let i = 0; i < count; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background = colors[i % colors.length];
        piece.style.animationDuration = (1.7 + Math.random() * 1.4) + "s";
        piece.style.animationDelay = (Math.random() * 0.35) + "s";
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 3500);
      }
    },

    renderNavbar(opts) {
      const root = opts.root || ".";
      const active = opts.active || "home";
      const showPrint = Boolean(opts.showPrint);
      const host = document.getElementById("cadet-navbar");
      if (!host) return;

      const state = window.CadetProgress
        ? window.CadetProgress.touchDailyVisit()
        : { xp: 0, fontSize: "md", soundEnabled: true, voiceMode: "girl" };
      document.documentElement.setAttribute("data-font-size", state.fontSize || "md");

      const soundOn = state.soundEnabled !== false;
      const vMode = state.voiceMode || "girl";
      const customV = state.customVoiceName || "";

      host.innerHTML = `
        <header class="topbar">
          <div class="container topbar-inner">
            <a class="brand" href="${root}/index.html">
              <span class="brand-badge" aria-hidden="true">⭐</span>
              <span>Junior Cadet Academy</span>
            </a>
            <nav class="nav-actions" aria-label="Primary">
              <a class="nav-pill ${active === "home" ? "active-pill" : ""}" href="${root}/index.html">🏠 Home</a>
              <a class="nav-pill ${active === "dashboard" ? "active-pill" : ""}" href="${root}/dashboard.html">📊 Progress</a>
              <span class="nav-pill xp-pill" id="nav-xp-pill" title="Star XP earned">⭐ <strong id="nav-xp-val">${state.xp}</strong></span>
              <select class="voice-select" id="nav-voice-select" aria-label="Choose reading voice" title="Choose preset or Indian voice" style="max-width:225px;">
                <optgroup label="Quick Kid Presets">
                  <option value="preset:girl" ${vMode === "girl" ? "selected" : ""}>👧 Girl Voice (Maya)</option>
                  <option value="preset:boy" ${vMode === "boy" ? "selected" : ""}>👦 Boy Voice (Aarav)</option>
                  <option value="preset:teacher" ${vMode === "teacher" ? "selected" : ""}>🧑 Teacher Voice</option>
                </optgroup>
                <optgroup label="🇮🇳 Indian Voices" id="nav-browser-voices"></optgroup>
              </select>
              <button type="button" class="nav-pill ${soundOn ? "is-sound-on" : "is-muted"}" id="nav-sound-btn" aria-pressed="${!soundOn}" title="Mute or unmute all audio &amp; voice">
                ${soundOn ? "🔊 Sound ON" : "🔇 Muted"}
              </button>
              <div class="font-group" role="group" aria-label="Text size">
                <button type="button" data-fsize="sm" title="Smaller text">A-</button>
                <button type="button" data-fsize="md" title="Normal text">A</button>
                <button type="button" data-fsize="lg" title="Larger text">A+</button>
              </div>
              ${showPrint ? `<button type="button" class="nav-pill" id="nav-print-btn" title="Print revision sheet">🖨️ Print</button>` : ""}
            </nav>
          </div>
        </header>
      `;

      // Font size buttons
      const syncFontBtns = (sz) => {
        host.querySelectorAll("[data-fsize]").forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.fsize === sz);
        });
      };
      syncFontBtns(state.fontSize || "md");

      host.querySelectorAll("[data-fsize]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.CadetProgress.setFontSize(btn.dataset.fsize);
          syncFontBtns(btn.dataset.fsize);
        });
      });

      // Voice picker (presets + ALL installed Edge/Chrome Natural voices!)
      const voiceSelect = document.getElementById("nav-voice-select");
      function populateVoices() {
        const group = document.getElementById("nav-browser-voices");
        if (!group || !window.CadetAudio || !window.CadetAudio.getSortedEnglishVoices) return;
        const voices = window.CadetAudio.getSortedIndianVoices
          ? window.CadetAudio.getSortedIndianVoices()
          : [];
        if (!voices.length) {
          group.innerHTML = `<option disabled>No extra Indian voices installed</option>`;
          return;
        }
        const st = window.CadetProgress.getState();
        group.innerHTML = voices.map((v) => {
          const isNat = window.CadetAudio.isNaturalVoice(v);
          const clean = v.name
            .replace(/^Microsoft\s+/i, "")
            .replace(/\s*-\s*English\s*/i, " ")
            .replace(/\(Natural\)/i, "Natural");
          const label = (isNat ? "⭐ " : "") + clean;
          const val = "voice:" + v.name;
          const sel = st.voiceMode === "custom" && st.customVoiceName === v.name ? "selected" : "";
          return `<option value="${val.replace(/"/g, "&quot;")}" ${sel}>${label}</option>`;
        }).join("");
        if (st.voiceMode !== "custom") {
          voiceSelect.value = "preset:" + (st.voiceMode || "girl");
        }
      }
      populateVoices();
      window.addEventListener("cadet:voices-loaded", populateVoices);
      // Chrome/Edge sometimes load voices slightly after DOMContentLoaded
      setTimeout(populateVoices, 500);
      setTimeout(populateVoices, 1500);

      voiceSelect.addEventListener("change", () => {
        const raw = voiceSelect.value;
        if (!window.CadetAudio) return;
        if (raw.startsWith("voice:")) {
          window.CadetAudio.previewVoice("custom", raw.slice(6));
        } else if (raw.startsWith("preset:")) {
          window.CadetAudio.previewVoice(raw.slice(7), "");
        } else {
          window.CadetAudio.previewVoice(raw, "");
        }
      });

      // Mute / Unmute button
      const soundBtn = document.getElementById("nav-sound-btn");
      function syncAudioUI(on, vm, cName) {
        soundBtn.textContent = on ? "🔊 Sound ON" : "🔇 Muted";
        soundBtn.classList.toggle("is-sound-on", on);
        soundBtn.classList.toggle("is-muted", !on);
        soundBtn.setAttribute("aria-pressed", String(!on));
        if (vm === "custom" && cName) {
          voiceSelect.value = "voice:" + cName;
        } else if (vm) {
          voiceSelect.value = "preset:" + vm;
        }
      }

      soundBtn.addEventListener("click", () => {
        const nowOn = window.CadetAudio.toggleMute();
        window.CadetUI.toast(nowOn ? "🔊 Audio & voice unmuted!" : "🔇 Audio muted!");
      });

      window.addEventListener("cadet:audio-updated", (ev) => {
        if (ev.detail) {
          syncAudioUI(ev.detail.soundEnabled, ev.detail.voiceMode, ev.detail.customVoiceName);
          window.CadetUI.syncInlineMuteButtons();
        }
      });

      // Print button
      const printBtn = document.getElementById("nav-print-btn");
      if (printBtn) {
        printBtn.addEventListener("click", () => window.print());
      }

      // Live XP updates
      window.addEventListener("cadet:progress-updated", (ev) => {
        const valEl = document.getElementById("nav-xp-val");
        if (valEl && ev.detail) valEl.textContent = ev.detail.xp;
      });
    },

    /**
     * Wire & sync every inline [data-mute-toggle] button on the page
     */
    syncInlineMuteButtons(scope) {
      const root = scope || document;
      const on = window.CadetAudio ? window.CadetAudio.isEnabled() : true;
      root.querySelectorAll("[data-mute-toggle]").forEach((btn) => {
        btn.textContent = on ? "🔇 Mute" : "🔊 Unmute";
        btn.classList.toggle("is-unmute", !on);
        btn.setAttribute("aria-pressed", String(!on));
        btn.title = on ? "Mute all audio & stop reading" : "Unmute audio & voice";
        if (!btn._cadetMuteBound) {
          btn._cadetMuteBound = true;
          btn.addEventListener("click", () => {
            const nowOn = window.CadetAudio.toggleMute();
            window.CadetUI.toast(nowOn ? "🔊 Audio unmuted!" : "🔇 Audio muted!");
          });
        }
      });
    },

    /**
     * Render KaTeX math expressions inside a DOM scope if KaTeX is loaded
     */
    renderMath(scope) {
      if (typeof window.renderMathInElement === "function") {
        try {
          window.renderMathInElement(scope || document.body, {
            delimiters: [
              { left: "$$", right: "$$", display: true },
              { left: "$", right: "$", display: false }
            ],
            throwOnError: false,
            strict: false
          });
        } catch (e) {
          /* ignore if offline or missing KaTeX */
        }
      }
    }
  };
})();
