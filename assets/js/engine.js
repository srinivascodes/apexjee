const STORAGE_KEY = "apexjee_progress_v2";

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}
function saveProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function renderMath(el = document.body) {
  if (typeof window.renderMathInElement === "function") {
    window.renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true }
      ],
      throwOnError: false
    });
  } else {
    setTimeout(() => renderMath(el), 150);
  }
}

window.ApexEngine = {
  initTopic(topic) {
    document.title = `${topic.title} — ApexJEE Maths`;
    const root = document.getElementById("app-root");
    root.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <a href="../../index.html" class="brand">
            <span class="brand-badge">A</span>
            <span>ApexJEE Maths</span>
          </a>
          <div class="breadcrumb">
            <a href="../../index.html">All Topics</a> / <span>${topic.unit}</span> / <strong>${topic.title}</strong>
          </div>
        </div>
      </header>
      <main class="container">
        <div style="margin-bottom:18px;">
          <span class="badge badge-primary">${topic.unit}</span>
          <h1 style="font-size:1.7rem; margin-top:6px;">${topic.title}</h1>
          <p style="color:var(--muted); font-size:0.95rem;">${topic.subtitle}</p>
        </div>

        <div class="tabs">
          <button class="tab-btn active" data-tab="theory">Theory & Visual Lab</button>
          <button class="tab-btn" data-tab="practice">Practice Arena (${topic.practice.length})</button>
          <button class="tab-btn" data-tab="pyq">PYQ Vault (${topic.pyqs.length})</button>
          <button class="tab-btn" data-tab="insights">Performance Insights</button>
        </div>

        <section id="tab-theory" class="tab-panel active"></section>
        <section id="tab-practice" class="tab-panel"></section>
        <section id="tab-pyq" class="tab-panel"></section>
        <section id="tab-insights" class="tab-panel"></section>
      </main>

      <div id="pyq-modal" class="modal-backdrop">
        <div class="modal-card" id="pyq-modal-body"></div>
      </div>
    `;

    // Tab switching
    root.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        root.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        root.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
        if (btn.dataset.tab === "insights") renderInsights();
        renderMath(document.getElementById(`tab-${btn.dataset.tab}`));
      });
    });

    // 1. Render Theory + Lab
    const theoryEl = document.getElementById("tab-theory");
    theoryEl.innerHTML = `
      <div class="theory-grid">
        ${topic.theory.map(t => `
          <div class="card theory-card">
            <h3>${t.title}</h3>
            <ul>${t.points.map(p => `<li>${p}</li>`).join("")}</ul>
          </div>
        `).join("")}
      </div>
      <div class="trap-box">
        <h3>Common JEE Traps Checklist</h3>
        <ul>${topic.traps.map(tr => `<li>${tr}</li>`).join("")}</ul>
      </div>
      <div id="lab-container"></div>
    `;
    if (window.ApexVisualLabs) {
      window.ApexVisualLabs.init(topic.id, document.getElementById("lab-container"));
    }

    // 2. Practice Arena State
    let diffFilter = "All";
    let filteredPractice = [...topic.practice];
    let currentIndex = 0;
    let selectedOpts = [];
    let numVal = "";
    let submitted = false;

    function getAttemptKey(bank, qid) { return `${topic.id}::${bank}::${qid}`; }

    function renderPractice() {
      filteredPractice = diffFilter === "All"
        ? [...topic.practice]
        : (diffFilter === "Tough"
            ? topic.practice.filter(q => q.difficulty === "Hard" || q.difficulty === "Advanced")
            : topic.practice.filter(q => q.difficulty === diffFilter));
      if (currentIndex >= filteredPractice.length) currentIndex = 0;

      const q = filteredPractice[currentIndex];
      const prog = loadProgress();
      const prev = prog[getAttemptKey("practice", q.id)];

      const practiceEl = document.getElementById("tab-practice");
      practiceEl.innerHTML = `
        <div class="filter-bar">
          ${["All", "Easy", "Medium", "Hard", "Advanced", "Tough"].map(d =>
            `<button class="filter-btn ${diffFilter === d ? "active" : ""}" data-diff="${d}">${d === "Tough" ? "🔥 Hard + Advanced" : d}</button>`
          ).join("")}
        </div>
        <div class="arena-layout">
          <div class="card" id="q-card">
            <div class="q-header">
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <strong>Q${currentIndex + 1}</strong>
                <span class="badge badge-${q.difficulty.toLowerCase()}">${q.difficulty}</span>
                <span class="badge badge-neutral">${q.format}</span>
                <span class="badge badge-primary">${q.subtopic}</span>
              </div>
              <div style="display:flex; gap:8px; align-items:center;">
                <span class="badge badge-dark">Original Practice</span>
                <span style="font-size:0.82rem; color:var(--muted); font-weight:600;">+4 / -1</span>
              </div>
            </div>
            <div class="q-stem">${q.stem}</div>
            <div id="q-input-area"></div>
            <div class="action-row">
              <div style="display:flex; gap:8px;">
                <button class="btn btn-outline" id="btn-prev" ${currentIndex === 0 ? "disabled" : ""}>← Prev</button>
                <button class="btn btn-outline" id="btn-clear">Clear</button>
              </div>
              <div style="display:flex; gap:8px;">
                <button class="btn btn-primary" id="btn-submit">Submit Answer</button>
                <button class="btn btn-dark" id="btn-next" ${currentIndex === filteredPractice.length - 1 ? "disabled" : ""}>Next →</button>
              </div>
            </div>
            <div id="q-feedback"></div>
          </div>

          <div class="card">
            <h4 style="font-size:0.95rem;">Question Palette</h4>
            <p style="font-size:0.8rem; color:var(--muted);">Green = Correct, Red = Incorrect</p>
            <div class="palette-grid">
              ${filteredPractice.map((item, idx) => {
                const st = prog[getAttemptKey("practice", item.id)];
                const cls = st ? (st.correct ? "solved-ok" : "solved-bad") : "";
                return `<button class="pal-btn ${cls} ${idx === currentIndex ? "current" : ""}" data-idx="${idx}">${idx + 1}</button>`;
              }).join("")}
            </div>
          </div>
        </div>
      `;

      // Bind filter & palette
      practiceEl.querySelectorAll(".filter-btn").forEach(b => {
        b.addEventListener("click", () => {
          diffFilter = b.dataset.diff;
          currentIndex = 0; selectedOpts = []; numVal = ""; submitted = false;
          renderPractice();
        });
      });
      practiceEl.querySelectorAll(".pal-btn").forEach(b => {
        b.addEventListener("click", () => {
          currentIndex = parseInt(b.dataset.idx, 10);
          selectedOpts = []; numVal = ""; submitted = false;
          renderPractice();
        });
      });

      const inputArea = document.getElementById("q-input-area");
      if (q.format === "Numerical") {
        inputArea.innerHTML = `<input type="text" class="num-input" id="num-ans" placeholder="Enter numerical value..." value="${numVal}">`;
        document.getElementById("num-ans").addEventListener("input", e => { numVal = e.target.value.trim(); });
      } else {
        inputArea.innerHTML = `<div class="options-list">
          ${q.options.map((opt, i) => {
            const key = ["A", "B", "C", "D"][i];
            const isSel = selectedOpts.includes(key);
            return `<button class="opt-btn ${isSel ? "selected" : ""}" data-key="${key}">
              <span class="opt-key">${key}</span><span>${opt}</span>
            </button>`;
          }).join("")}
        </div>`;
        inputArea.querySelectorAll(".opt-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            if (submitted) return;
            const k = btn.dataset.key;
            if (q.format === "MCQ") {
              selectedOpts = selectedOpts.includes(k) ? selectedOpts.filter(x => x !== k) : [...selectedOpts, k].sort();
            } else {
              selectedOpts = [k];
            }
            inputArea.querySelectorAll(".opt-btn").forEach(b => b.classList.toggle("selected", selectedOpts.includes(b.dataset.key)));
          });
        });
      }

      document.getElementById("btn-prev").addEventListener("click", () => {
        if (currentIndex > 0) { currentIndex--; selectedOpts = []; numVal = ""; submitted = false; renderPractice(); }
      });
      document.getElementById("btn-next").addEventListener("click", () => {
        if (currentIndex < filteredPractice.length - 1) { currentIndex++; selectedOpts = []; numVal = ""; submitted = false; renderPractice(); }
      });
      document.getElementById("btn-clear").addEventListener("click", () => {
        selectedOpts = []; numVal = ""; submitted = false; renderPractice();
      });
      document.getElementById("btn-submit").addEventListener("click", () => {
        const userAns = q.format === "Numerical" ? numVal : selectedOpts.join(",");
        if (!userAns) return;
        submitted = true;
        const isCorrect = q.format === "Numerical"
          ? Math.abs(parseFloat(userAns) - parseFloat(q.answer)) < 0.02
          : userAns === q.answer;

        const p = loadProgress();
        p[getAttemptKey("practice", q.id)] = {
          topic: topic.id, bank: "practice", difficulty: q.difficulty, subtopic: q.subtopic,
          correct: isCorrect, score: isCorrect ? 4 : -1, ts: Date.now()
        };
        saveProgress(p);

        const trapMsg = (!isCorrect && q.traps && q.traps[userAns])
          ? `<div class="diag-box"><strong>What Went Wrong:</strong> ${q.traps[userAns]}</div>`
          : "";

        const fb = document.getElementById("q-feedback");
        fb.innerHTML = `
          <div class="feedback-box ${isCorrect ? "feedback-correct" : "feedback-wrong"}">
            <strong>${isCorrect ? "Correct! (+4 marks)" : `Incorrect (-1 mark) — Correct Answer: ${q.answer}`}</strong>
            ${trapMsg}
            <div style="margin-top:10px;"><strong>Solution:</strong> ${q.solution}</div>
          </div>
        `;
        renderMath(fb);
      });

      if (prev && !submitted) {
        const fb = document.getElementById("q-feedback");
        fb.innerHTML = `<div style="margin-top:12px; font-size:0.84rem; color:var(--muted);">
          Previously attempted: <strong>${prev.correct ? "Correct (+4)" : "Incorrect (-1)"}</strong>
        </div>`;
      }

      renderMath(practiceEl);
    }

    // 3. PYQ Vault + Modal
    function renderPYQs() {
      const pyqEl = document.getElementById("tab-pyq");
      const prog = loadProgress();
      pyqEl.innerHTML = `
        <div class="pyq-list">
          ${topic.pyqs.map(q => {
            const st = prog[getAttemptKey("pyq", q.id)];
            return `
              <div class="pyq-item">
                <div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                    <span class="badge badge-dark">${q.exam} ${q.year}</span>
                    <span class="badge badge-${q.difficulty.toLowerCase()}">${q.difficulty}</span>
                    <span class="badge badge-neutral">${q.format}</span>
                    ${st ? `<span class="badge ${st.correct ? "badge-easy" : "badge-hard"}">${st.correct ? "Solved ✓" : "Missed ✗"}</span>` : ""}
                  </div>
                  <div style="font-size:0.95rem;">${q.stem}</div>
                </div>
                <button class="btn btn-primary" data-pyq="${q.id}">Solve PYQ</button>
              </div>
            `;
          }).join("")}
        </div>
      `;

      pyqEl.querySelectorAll("[data-pyq]").forEach(btn => {
        btn.addEventListener("click", () => openPyqModal(topic.pyqs.find(x => x.id === btn.dataset.pyq)));
      });
      renderMath(pyqEl);
    }

    function openPyqModal(q) {
      const modal = document.getElementById("pyq-modal");
      const body = document.getElementById("pyq-modal-body");
      let sel = "";
      body.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="badge badge-dark">${q.exam} ${q.year}</span>
            <span class="badge badge-${q.difficulty.toLowerCase()}">${q.difficulty}</span>
            <span class="badge badge-neutral">${q.format}</span>
          </div>
          <button class="btn btn-outline" id="close-modal">✕ Close</button>
        </div>
        <div class="q-stem">${q.stem}</div>
        <div id="pyq-input"></div>
        <button class="btn btn-primary" id="pyq-submit">Check Answer</button>
        <div id="pyq-fb"></div>
      `;

      const inp = document.getElementById("pyq-input");
      if (q.format === "Numerical") {
        inp.innerHTML = `<input type="text" class="num-input" id="pyq-num" placeholder="Enter answer...">`;
        document.getElementById("pyq-num").addEventListener("input", e => { sel = e.target.value.trim(); });
      } else {
        inp.innerHTML = `<div class="options-list">
          ${q.options.map((o, i) => {
            const k = ["A", "B", "C", "D"][i];
            return `<button class="opt-btn" data-k="${k}"><span class="opt-key">${k}</span><span>${o}</span></button>`;
          }).join("")}
        </div>`;
        inp.querySelectorAll(".opt-btn").forEach(b => {
          b.addEventListener("click", () => {
            sel = b.dataset.k;
            inp.querySelectorAll(".opt-btn").forEach(x => x.classList.toggle("selected", x.dataset.k === sel));
          });
        });
      }

      document.getElementById("close-modal").addEventListener("click", () => modal.classList.remove("open"));
      document.getElementById("pyq-submit").addEventListener("click", () => {
        if (!sel) return;
        const ok = q.format === "Numerical" ? Math.abs(parseFloat(sel) - parseFloat(q.answer)) < 0.02 : sel === q.answer;
        const p = loadProgress();
        p[getAttemptKey("pyq", q.id)] = {
          topic: topic.id, bank: "pyq", difficulty: q.difficulty, subtopic: q.subtopic || topic.title,
          correct: ok, score: ok ? 4 : -1, ts: Date.now()
        };
        saveProgress(p);
        const fb = document.getElementById("pyq-fb");
        fb.innerHTML = `<div class="feedback-box ${ok ? "feedback-correct" : "feedback-wrong"}">
          <strong>${ok ? "Correct! (+4)" : `Incorrect (-1) — Answer: ${q.answer}`}</strong>
          <div style="margin-top:8px;"><strong>Solution:</strong> ${q.solution}</div>
        </div>`;
        renderMath(fb);
        renderPYQs();
      });

      modal.classList.add("open");
      renderMath(body);
    }

    // 4. Insights
    function renderInsights() {
      const el = document.getElementById("tab-insights");
      const prog = Object.values(loadProgress()).filter(x => x.topic === topic.id);
      const total = prog.length;
      const correct = prog.filter(x => x.correct).length;
      const score = prog.reduce((s, x) => s + x.score, 0);
      const acc = total ? Math.round((correct / total) * 100) : 0;

      el.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">Attempted</div><div class="kpi-val">${total}</div></div>
          <div class="kpi-card"><div class="kpi-label">Accuracy</div><div class="kpi-val">${acc}%</div></div>
          <div class="kpi-card"><div class="kpi-label">Net JEE Score</div><div class="kpi-val">${score}</div></div>
          <div class="kpi-card"><div class="kpi-label">Correct</div><div class="kpi-val">${correct}</div></div>
        </div>
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3>Topic Progress</h3>
            <button class="btn btn-outline" id="reset-topic-btn">Reset ${topic.title} Progress</button>
          </div>
          <p style="color:var(--muted); margin-top:8px; font-size:0.9rem;">
            Progress is saved automatically in your browser and synced with the main ApexJEE Dashboard.
          </p>
        </div>
      `;
      document.getElementById("reset-topic-btn").addEventListener("click", () => {
        const p = loadProgress();
        Object.keys(p).forEach(k => { if (p[k].topic === topic.id) delete p[k]; });
        saveProgress(p);
        renderPractice();
        renderPYQs();
        renderInsights();
      });
    }

    renderPractice();
    renderPYQs();
    renderMath(document.body);
  }
};

window.addEventListener("load", () => renderMath(document.body));
