/* =========================================================
   Reusable Quiz Engine for AISSEE Class 6
   - Quick Check (warm-up) renderer
   - Full Chapter Quiz runner (hints, explanations, retry,
     stars, badges, Mistake Notebook logging, confetti)
   ========================================================= */
(function () {
  const LETTERS = ["A", "B", "C", "D"];

  const PRAISE = [
    "Awesome work, Cadet! 🎯",
    "Spot on! Brilliant thinking! 🌟",
    "Bullseye! You nailed it! 🚀",
    "Super smart! Keep going! 💪"
  ];

  const ENCOURAGE = [
    "Good try! Let's check the step-by-step trick below. 😊",
    "Almost there! Reading the solution makes you stronger! 💡",
    "No worries—every mistake teaches a new secret! 🌈"
  ];

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  window.CadetQuiz = {
    /**
     * Render untimed Quick Check warm-up cards
     */
    renderQuickCheck(containerId, questions, chapterId) {
      const container = document.getElementById(containerId);
      if (!container) return;

      const answered = new Set();

      container.innerHTML = questions.map((q, idx) => `
        <div class="quick-item" data-qidx="${idx}">
          <div class="q-meta">
            <span class="tag tag-sky">Warm-Up ${idx + 1} of ${questions.length}</span>
            <span class="audio-btn-group">
              <button type="button" class="speak-btn" data-speak="${idx}">🔊 Read</button>
              <button type="button" class="mute-inline-btn" data-mute-toggle>🔇 Mute</button>
            </span>
          </div>
          <div class="q-text">${q.question}</div>
          <div class="options-grid">
            ${q.options.map((opt, oi) => `
              <button type="button" class="opt-btn" data-oi="${oi}">
                <span class="opt-letter">${LETTERS[oi]}</span>
                <span>${opt}</span>
              </button>
            `).join("")}
          </div>
          <div class="qc-feedback"></div>
        </div>
      `).join("");

      container.querySelectorAll(".quick-item").forEach((item) => {
        const idx = Number(item.dataset.qidx);
        const q = questions[idx];
        const fb = item.querySelector(".qc-feedback");

        item.querySelector(".speak-btn").addEventListener("click", () => {
          window.CadetAudio.speak(q.question + ". Options: " + q.options.map((o, i) => LETTERS[i] + " " + o).join(". "));
        });

        item.querySelectorAll(".opt-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const oi = Number(btn.dataset.oi);
            item.querySelectorAll(".opt-btn").forEach((b) => b.disabled = true);
            const isCorrect = oi === q.answer;
            btn.classList.add(isCorrect ? "is-correct" : "is-wrong");
            if (!isCorrect) {
              item.querySelectorAll(".opt-btn")[q.answer].classList.add("is-correct");
              window.CadetAudio.playWrong();
            } else {
              window.CadetAudio.playCorrect();
            }
            fb.innerHTML = `
              <div class="explain-box ${isCorrect ? "correct" : "wrong"}">
                <strong>${isCorrect ? pick(PRAISE) : pick(ENCOURAGE)}</strong>
                ${q.explanation}
              </div>
            `;
            if (window.CadetUI && window.CadetUI.renderMath) window.CadetUI.renderMath(fb);
            answered.add(idx);
            if (answered.size === questions.length && window.CadetProgress) {
              window.CadetProgress.markQuickCheckDone(chapterId);
            }
          });
        });
      });

      if (window.CadetUI && window.CadetUI.syncInlineMuteButtons) {
        window.CadetUI.syncInlineMuteButtons(container);
      }
      if (window.CadetUI && window.CadetUI.renderMath) {
        window.CadetUI.renderMath(container);
      }
    },

    /**
     * Render interactive full Chapter Quiz (e.g., 15 MCQs)
     */
    renderChapterQuiz(config) {
      const {
        containerId,
        chapterId,
        chapterTitle,
        badgeTitle,
        badgeIcon,
        questions,
        onComplete
      } = config;

      const container = document.getElementById(containerId);
      if (!container) return;

      let current = 0;
      let answers = new Array(questions.length).fill(null); // chosen option index
      let hintsShown = new Array(questions.length).fill(false);

      function renderQuestion() {
        const q = questions[current];
        const chosen = answers[current];
        const isAnswered = chosen !== null;
        const isCorrect = isAnswered && chosen === q.answer;
        const scoreSoFar = answers.reduce((acc, a, i) => acc + (a === questions[i].answer ? 1 : 0), 0);

        const diffClass = q.difficulty === "Challenge" ? "tag-coral" : q.difficulty === "Medium" ? "tag-gold" : "tag-green";

        container.innerHTML = `
          <div class="quiz-header">
            <div>
              <strong>Question ${current + 1} of ${questions.length}</strong>
              <span class="tag tag-sky" style="margin-left:0.4rem;">Score: ${scoreSoFar} / ${questions.length}</span>
            </div>
            <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap;">
              <span class="tag ${diffClass}">${q.difficulty || "Practice"}</span>
              <span class="audio-btn-group">
                <button type="button" class="speak-btn" id="qz-speak">🔊 Read Aloud</button>
                <button type="button" class="mute-inline-btn" data-mute-toggle>🔇 Mute</button>
              </span>
            </div>
          </div>

          <div class="quiz-dots" aria-label="Question navigator">
            ${questions.map((_, i) => {
              const cls = i === current
                ? "is-current"
                : answers[i] === null
                  ? ""
                  : answers[i] === questions[i].answer
                    ? "is-correct"
                    : "is-wrong";
              return `<button type="button" class="q-dot ${cls}" data-goto="${i}" title="Go to Q${i + 1}">${i + 1}</button>`;
            }).join("")}
          </div>

          <div class="quiz-card">
            <div class="q-text">${q.question}</div>

            <div class="options-grid">
              ${q.options.map((opt, oi) => {
                let cls = "";
                if (isAnswered) {
                  if (oi === q.answer) cls = "is-correct";
                  else if (oi === chosen) cls = "is-wrong";
                }
                return `
                  <button type="button" class="opt-btn ${cls}" data-oi="${oi}" ${isAnswered ? "disabled" : ""}>
                    <span class="opt-letter">${LETTERS[oi]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${hintsShown[current] && !isAnswered ? `
              <div class="hint-box">💡 <strong>Hint:</strong> ${q.hint}</div>
            ` : ""}

            ${isAnswered ? `
              <div class="explain-box ${isCorrect ? "correct" : "wrong"}">
                <strong>${isCorrect ? pick(PRAISE) : pick(ENCOURAGE)}</strong>
                ${q.explanation}
              </div>
            ` : ""}

            <div class="quiz-controls">
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" id="qz-prev" ${current === 0 ? "disabled" : ""}>⬅ Prev</button>
                ${!isAnswered && !hintsShown[current] && q.hint ? `
                  <button type="button" class="btn btn-gold btn-sm" id="qz-hint">💡 Need a Hint?</button>
                ` : ""}
              </div>
              <div>
                ${current < questions.length - 1
                  ? `<button type="button" class="btn btn-primary btn-sm" id="qz-next">Next Question ➡</button>`
                  : `<button type="button" class="btn btn-success btn-sm" id="qz-finish">Finish Quiz & Get Stars 🏁</button>`
                }
              </div>
            </div>
          </div>
        `;

        // Events
        container.querySelectorAll("[data-goto]").forEach((dot) => {
          dot.addEventListener("click", () => {
            current = Number(dot.dataset.goto);
            renderQuestion();
          });
        });

        document.getElementById("qz-speak").addEventListener("click", () => {
          window.CadetAudio.speak(q.question + ". Options: " + q.options.map((o, i) => LETTERS[i] + " " + o).join(". "));
        });

        container.querySelectorAll(".opt-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const oi = Number(btn.dataset.oi);
            answers[current] = oi;
            if (oi === q.answer) {
              window.CadetAudio.playCorrect();
              if (window.CadetProgress) window.CadetProgress.resolveMistake(q.id);
            } else {
              window.CadetAudio.playWrong();
              if (window.CadetProgress) {
                window.CadetProgress.saveMistake({
                  id: q.id,
                  chapterId,
                  chapterTitle,
                  question: q.question,
                  options: q.options,
                  answer: q.answer,
                  hint: q.hint,
                  explanation: q.explanation
                });
              }
            }
            renderQuestion();
          });
        });

        const prevBtn = document.getElementById("qz-prev");
        if (prevBtn) prevBtn.addEventListener("click", () => { current--; renderQuestion(); });

        const hintBtn = document.getElementById("qz-hint");
        if (hintBtn) hintBtn.addEventListener("click", () => { hintsShown[current] = true; renderQuestion(); });

        const nextBtn = document.getElementById("qz-next");
        if (nextBtn) nextBtn.addEventListener("click", () => { current++; renderQuestion(); });

        const finishBtn = document.getElementById("qz-finish");
        if (finishBtn) finishBtn.addEventListener("click", renderSummary);

        if (window.CadetUI && window.CadetUI.syncInlineMuteButtons) {
          window.CadetUI.syncInlineMuteButtons(container);
        }
        if (window.CadetUI && window.CadetUI.renderMath) {
          window.CadetUI.renderMath(container);
        }
      }

      function renderSummary() {
        const total = questions.length;
        const score = answers.reduce((acc, a, i) => acc + (a === questions[i].answer ? 1 : 0), 0);
        const unanswered = answers.filter((a) => a === null).length;

        const res = window.CadetProgress
          ? window.CadetProgress.recordQuizResult({ chapterId, chapterTitle, score, total, badgeTitle, badgeIcon })
          : { stars: score >= 13 ? 3 : score >= 9 ? 2 : 1, pct: Math.round((score / total) * 100), xpGain: score * 5, badgeUnlocked: false };

        if (res.stars >= 2) {
          window.CadetUI.confetti(50);
          window.CadetAudio.playFanfare();
        }

        const msg =
          res.stars === 3 ? "Outstanding, Champion Cadet! You are exam-ready for this topic!" :
          res.stars === 2 ? "Great job! A little more practice will earn you all 3 stars!" :
          "Nice start! Re-check the interactive labs and try once more!";

        const starsHtml = [1, 2, 3].map((n) => n <= res.stars ? "⭐" : `<span class="dim">⭐</span>`).join("");

        container.innerHTML = `
          <div class="quiz-card summary-box">
            <div class="tag tag-sky">Mission Complete</div>
            <h3 style="margin-top:0.65rem;font-size:1.75rem;">${score} / ${total} Correct (${res.pct}%)</h3>
            <div class="stars-display" aria-label="${res.stars} out of 3 stars">${starsHtml}</div>
            <p style="max-width:52ch;margin:0.4rem auto 0.9rem;color:var(--ink-muted);">${msg}</p>
            ${unanswered > 0 ? `<p class="tag tag-gold">Note: ${unanswered} question(s) skipped</p><br>` : ""}
            <div class="tag tag-green" style="font-size:0.95rem;padding:0.4rem 0.9rem;">+${res.xpGain} Star XP Earned!</div>
            ${res.badgeUnlocked ? `
              <div>
                <div class="badge-unlock">${badgeIcon || "🏅"} Badge Unlocked: <strong>${badgeTitle}</strong>!</div>
              </div>
            ` : ""}
            <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;margin-top:1.3rem;">
              <button type="button" class="btn btn-primary" id="qz-retry">🔄 Try Quiz Again</button>
              <button type="button" class="btn btn-outline" id="qz-review">🔍 Review Answers</button>
              <a class="btn btn-success" href="../dashboard.html">📊 View My Progress</a>
            </div>
          </div>
        `;

        document.getElementById("qz-retry").addEventListener("click", () => {
          current = 0;
          answers = new Array(questions.length).fill(null);
          hintsShown = new Array(questions.length).fill(false);
          renderQuestion();
        });
        document.getElementById("qz-review").addEventListener("click", () => {
          current = 0;
          renderQuestion();
        });

        if (typeof onComplete === "function") onComplete(res);
      }

      renderQuestion();
    }
  };
})();
