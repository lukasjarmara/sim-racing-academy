(() => {
  const STORAGE_KEY = "open_sim_racing_academy_v1";
  const levels = window.ACADEMY_LEVELS;
  const lessons = window.ACADEMY_LESSONS;
  const diagrams = window.ACADEMY_DIAGRAMS || {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          completedLessons: parsed.completedLessons || {},
          completedDrills: parsed.completedDrills || {},
          notes: parsed.notes || {},
          activeLessonId: parsed.activeLessonId || lessons[0].id
        };
      }
    } catch (_) {}
    return {
      completedLessons: {},
      completedDrills: {},
      notes: {},
      activeLessonId: lessons[0].id
    };
  }

  let state = loadState();
  let activeFilter = "ALL";
  let searchQuery = "";
  let activeVideoIndex = 0;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  const els = {
    sidebar: document.getElementById("sidebar"),
    navList: document.getElementById("nav-list"),
    progressText: document.getElementById("progress-text"),
    progressPct: document.getElementById("progress-pct"),
    progressFill: document.getElementById("progress-fill"),
    searchInput: document.getElementById("search-input"),
    filterPills: document.getElementById("filter-pills"),
    mainContent: document.getElementById("main-content"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    exportBtn: document.getElementById("export-btn"),
    importBtn: document.getElementById("import-btn"),
    importFile: document.getElementById("import-file")
  };

  function getLevelObj(levelId) {
    return levels.find(l => l.id === levelId) || levels[0];
  }

  function updateProgress() {
    const total = lessons.length;
    const done = lessons.filter(l => state.completedLessons[l.id]).length;
    const pct = Math.round((done / total) * 100);
    els.progressText.textContent = `${done} / ${total} lessons`;
    els.progressPct.textContent = `${pct}%`;
    els.progressFill.style.width = `${pct}%`;
  }

  function renderFilterPills() {
    const items = [{ id: "ALL", label: "All" }, ...levels.map(l => ({ id: l.id, label: l.id }))];
    els.filterPills.innerHTML = items.map(item => `
      <button class="filter-pill ${activeFilter === item.id ? "active" : ""}" data-filter="${item.id}">
        ${item.label}
      </button>
    `).join("");

    els.filterPills.querySelectorAll(".filter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilterPills();
        renderSidebar();
      });
    });
  }

  function renderSidebar() {
    const q = searchQuery.trim().toLowerCase();
    const html = levels.map(lvl => {
      if (activeFilter !== "ALL" && activeFilter !== lvl.id) return "";
      const groupLessons = lessons.filter(l => {
        if (l.level !== lvl.id) return false;
        if (!q) return true;
        return (
          l.title.toLowerCase().includes(q) ||
          l.subtitle.toLowerCase().includes(q) ||
          l.id.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q)
        );
      });
      if (!groupLessons.length) return "";
      const doneInLevel = groupLessons.filter(l => state.completedLessons[l.id]).length;
      return `
        <div class="level-group">
          <div class="level-header">
            <span>${lvl.name}</span>
            <span class="level-count">${doneInLevel}/${groupLessons.length}</span>
          </div>
          ${groupLessons.map(l => {
            const isDone = !!state.completedLessons[l.id];
            const isActive = l.id === state.activeLessonId;
            return `
              <button class="lesson-item ${isDone ? "done" : ""} ${isActive ? "active" : ""}" data-id="${l.id}">
                <span class="lesson-check">${isDone ? "✓" : ""}</span>
                <span><span class="lesson-code">${l.id}</span>${l.title}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    }).join("");

    els.navList.innerHTML = html || `<div style="padding:16px;color:var(--text-dim);font-size:13px;">No lessons match "${q}".</div>`;

    els.navList.querySelectorAll(".lesson-item").forEach(btn => {
      btn.addEventListener("click", () => {
        selectLesson(btn.dataset.id);
        els.sidebar.classList.remove("open");
      });
    });
  }

  function selectLesson(id) {
    state.activeLessonId = id;
    activeVideoIndex = 0;
    saveState();
    renderSidebar();
    renderMain();
    document.querySelector(".main").scrollTop = 0;
  }

  function renderMain() {
    const idx = lessons.findIndex(l => l.id === state.activeLessonId);
    const lesson = lessons[idx] || lessons[0];
    const lvl = getLevelObj(lesson.level);
    const isDone = !!state.completedLessons[lesson.id];
    const currentVideo = lesson.videos[activeVideoIndex] || lesson.videos[0];
    const embedParams = new URLSearchParams({ rel: "0" });
    if (currentVideo.start && currentVideo.start > 0) embedParams.set("start", String(currentVideo.start));
    if (currentVideo.end && currentVideo.end > 0) embedParams.set("end", String(currentVideo.end));
    const embedUrl = `https://www.youtube-nocookie.com/embed/${currentVideo.id}?${embedParams.toString()}`;
    const ytDirectUrl = `https://www.youtube.com/watch?v=${currentVideo.id}${currentVideo.start && currentVideo.start > 0 ? `&t=${currentVideo.start}s` : ""}`;
    const diag = lesson.diagram ? diagrams[lesson.diagram] : null;
    const prevLesson = idx > 0 ? lessons[idx - 1] : null;
    const nextLesson = idx < lessons.length - 1 ? lessons[idx + 1] : null;

    els.mainContent.innerHTML = `
      <div class="lesson-top">
        <div>
          <div class="badges">
            <span class="badge ${lvl.badgeClass}">${lvl.track} · ${lvl.id}</span>
            <span class="badge badge-meta">Lesson ${lesson.id}</span>
            <span class="badge badge-meta">${lesson.duration}</span>
          </div>
          <h2 class="lesson-title">${lesson.title}</h2>
          <p class="lesson-subtitle">${lesson.subtitle}</p>
        </div>
        <button id="toggle-complete" class="complete-btn ${isDone ? "is-done" : ""}">
          <span>${isDone ? "✓ Completed" : "Mark Complete"}</span>
        </button>
      </div>

      <!-- Videos -->
      <section class="card">
        <div class="section-label">
          <span>Curated Video Lessons (${lesson.videos.length})</span>
          <span>${currentVideo.author}</span>
        </div>
        ${lesson.videos.length > 1 ? `
          <div class="video-tabs">
            ${lesson.videos.map((v, i) => `
              <button class="video-tab ${i === activeVideoIndex ? "active" : ""}" data-vidx="${i}">
                <span>${i + 1}. ${v.title}</span>
                <span class="v-pill ${v.scope === "segment" ? "v-pill-seg" : "v-pill-full"}">${v.rangeLabel || v.duration || ""}</span>
              </button>
            `).join("")}
          </div>
        ` : ""}
        <div class="video-frame-wrap">
          <iframe
            src="${embedUrl}"
            title="${currentVideo.title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>
        <div class="video-bar">
          <span>
            <strong>${currentVideo.title}</strong> — ${currentVideo.author}
            <span class="v-pill ${currentVideo.scope === "segment" ? "v-pill-seg" : "v-pill-full"}" style="margin-left:6px;">
              ${currentVideo.scope === "segment" ? `Watch ${currentVideo.rangeLabel}` : `Full video · ${currentVideo.duration}`}
            </span>
          </span>
          <a class="yt-link" href="${ytDirectUrl}" target="_blank" rel="noopener noreferrer">
            ${currentVideo.start && currentVideo.start > 0 ? `Open at ${currentVideo.rangeLabel.split("–")[0]} on YouTube ↗` : "Watch on YouTube ↗"}
          </a>
        </div>
      </section>

      <!-- Coaching Notes -->
      <section class="card">
        <div class="section-label"><span>Core Physics &amp; Coaching Breakdown</span></div>
        <div class="prose">${lesson.summary}</div>
        <div class="telemetry-callout">
          <div class="tc-title">Telemetry &amp; FFB Cue</div>
          <div>${lesson.telemetryCue}</div>
        </div>
      </section>

      ${diag ? `
        <section class="card">
          <div class="section-label"><span>Technical Diagram</span></div>
          <div class="diagram-box">
            ${diag.svg}
            <p class="diagram-caption">${diag.caption}</p>
          </div>
        </section>
      ` : ""}

      <!-- Common Mistakes -->
      <section class="card">
        <div class="section-label"><span>Common Mistakes &amp; Fixes</span></div>
        <div class="mistakes-list">
          ${lesson.mistakes.map(m => `
            <div class="mistake-row">
              <div>
                <div class="mistake-bad-label">✕ What slows you down</div>
                <p>${m.bad}</p>
              </div>
              <div>
                <div class="mistake-fix-label">✓ Coaching Fix</div>
                <p>${m.fix}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Practice Drills -->
      <section class="card">
        <div class="section-label"><span>On-Track Practice Drills</span><span>Click to check off</span></div>
        <div class="drill-list">
          ${lesson.drills.map(d => {
            const checked = !!state.completedDrills[d.id];
            return `
              <div class="drill-item ${checked ? "checked" : ""}" data-drill="${d.id}">
                <div class="drill-box">${checked ? "✓" : ""}</div>
                <div>
                  <div class="drill-title">${d.title}</div>
                  <div class="drill-desc">${d.desc}</div>
                  <span class="drill-goal">${d.goal}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>

      <!-- Personal Notes -->
      <section class="card">
        <div class="section-label"><span>Your Track &amp; Car Notes</span><span>Auto-saved locally</span></div>
        <textarea id="lesson-notes" class="notes-area" placeholder="Jot down brake markers, car/track lap times, brake bias settings, or takeaways...">${state.notes[lesson.id] || ""}</textarea>
      </section>

      <!-- Prev / Next -->
      <div class="lesson-nav">
        <button class="nav-btn" id="prev-btn" ${prevLesson ? "" : "disabled"}>
          <span class="nav-btn-dir">← Previous Lesson</span>
          <span class="nav-btn-name">${prevLesson ? `${prevLesson.id} ${prevLesson.title}` : "Start of Academy"}</span>
        </button>
        <button class="nav-btn next" id="next-btn" ${nextLesson ? "" : "disabled"}>
          <span class="nav-btn-dir">Next Lesson →</span>
          <span class="nav-btn-name">${nextLesson ? `${nextLesson.id} ${nextLesson.title}` : "End of Academy"}</span>
        </button>
      </div>
    `;

    // Bind events
    document.getElementById("toggle-complete").addEventListener("click", () => {
      state.completedLessons[lesson.id] = !state.completedLessons[lesson.id];
      saveState();
      updateProgress();
      renderSidebar();
      renderMain();
    });

    els.mainContent.querySelectorAll(".video-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeVideoIndex = Number(btn.dataset.vidx);
        renderMain();
      });
    });

    els.mainContent.querySelectorAll(".drill-item").forEach(item => {
      item.addEventListener("click", () => {
        const did = item.dataset.drill;
        state.completedDrills[did] = !state.completedDrills[did];
        saveState();
        renderMain();
      });
    });

    document.getElementById("lesson-notes").addEventListener("input", e => {
      state.notes[lesson.id] = e.target.value;
      saveState();
    });

    if (prevLesson) {
      document.getElementById("prev-btn").addEventListener("click", () => selectLesson(prevLesson.id));
    }
    if (nextLesson) {
      document.getElementById("next-btn").addEventListener("click", () => selectLesson(nextLesson.id));
    }
  }

  // Search
  els.searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    renderSidebar();
  });

  // Mobile toggle
  els.mobileMenuBtn.addEventListener("click", () => {
    els.sidebar.classList.toggle("open");
  });

  // Export / Import Progress
  els.exportBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sim-racing-academy-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  els.importBtn.addEventListener("click", () => els.importFile.click());
  els.importFile.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = {
          completedLessons: parsed.completedLessons || {},
          completedDrills: parsed.completedDrills || {},
          notes: parsed.notes || {},
          activeLessonId: parsed.activeLessonId || lessons[0].id
        };
        saveState();
        updateProgress();
        renderSidebar();
        renderMain();
      } catch (_) {
        alert("Invalid progress JSON file.");
      }
    };
    reader.readAsText(file);
  });

  // Init
  updateProgress();
  renderFilterPills();
  renderSidebar();
  renderMain();
})();
