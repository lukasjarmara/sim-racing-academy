(() => {
  const STORAGE_KEY = "open_sim_racing_academy_v1";
  const levels = window.ACADEMY_LEVELS;
  const lessons = window.ACADEMY_LESSONS;
  const diagrams = window.ACADEMY_DIAGRAMS || {};

  const ICONS = {
    check: '<svg aria-hidden="true" viewBox="0 0 16 16" width="12" height="12"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    external: '<svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13"><path d="M6.5 3.5h-3v9h9v-3M9.5 3.5h3v3M12.5 3.5 7.5 8.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    prev: '<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"><path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const levelNumber = lvl => lvl.id.replace(/^L/, "");
  const levelLabel = lvl => lvl.name.replace(/^Level \d+:\s*/, "");

  function normalizeState(parsed) {
    const activeId = parsed && lessons.some(l => l.id === parsed.activeLessonId) ? parsed.activeLessonId : lessons[0].id;
    return {
      completedLessons: (parsed && parsed.completedLessons) || {},
      completedDrills: (parsed && parsed.completedDrills) || {},
      notes: (parsed && parsed.notes) || {},
      activeLessonId: activeId
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalizeState(JSON.parse(raw));
    } catch (_) {}
    return normalizeState(null);
  }

  let state = loadState();
  let activeFilter = "ALL";
  let searchQuery = "";
  let activeVideoIndex = 0;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (_) {
      return false;
    }
  }

  const els = {
    sidebar: document.getElementById("sidebar"),
    scrim: document.getElementById("scrim"),
    main: document.getElementById("main"),
    navList: document.getElementById("nav-list"),
    sectors: document.getElementById("sectors"),
    progressText: document.getElementById("progress-text"),
    menuCount: document.getElementById("menu-count"),
    searchInput: document.getElementById("search-input"),
    filterPills: document.getElementById("filter-pills"),
    mainContent: document.getElementById("main-content"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    exportBtn: document.getElementById("export-btn"),
    importBtn: document.getElementById("import-btn"),
    importFile: document.getElementById("import-file"),
    footerStatus: document.getElementById("footer-status")
  };

  const getLevelObj = levelId => levels.find(l => l.id === levelId) || levels[0];
  const lessonFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    return lessons.some(l => l.id === id) ? id : null;
  };

  /* ---------- Progress ---------- */

  function updateProgress() {
    const total = lessons.length;
    const done = lessons.filter(l => state.completedLessons[l.id]).length;
    els.progressText.textContent = done === total ? `All ${total} lessons complete` : `${done} of ${total} lessons complete`;
    els.menuCount.textContent = `${done}/${total}`;

    els.sectors.innerHTML = levels.map(lvl => `
      <span class="sector-group">
        ${lessons.filter(l => l.level === lvl.id).map(l => `
          <span class="sector ${state.completedLessons[l.id] ? "is-done" : ""} ${l.id === state.activeLessonId ? "is-current" : ""}" title="${escapeHtml(`${l.id} ${l.title}`)}" data-id="${l.id}"></span>
        `).join("")}
      </span>
    `).join("");
  }

  /* ---------- Sidebar ---------- */

  function renderFilterPills() {
    const items = [{ id: "ALL", label: "All", full: "All levels" }, ...levels.map(l => ({ id: l.id, label: levelNumber(l), full: l.name }))];
    els.filterPills.innerHTML = items.map(item => `
      <button class="filter" data-filter="${item.id}" aria-pressed="${activeFilter === item.id}" title="${escapeHtml(item.full)}" aria-label="${escapeHtml(item.full)}">${item.label}</button>
    `).join("");
  }

  function renderSidebar() {
    const q = searchQuery.trim().toLowerCase();
    const html = levels.map(lvl => {
      if (activeFilter !== "ALL" && activeFilter !== lvl.id) return "";
      const levelLessons = lessons.filter(l => l.level === lvl.id);
      const groupLessons = levelLessons.filter(l => !q ||
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        l.id.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q));
      if (!groupLessons.length) return "";
      const doneInLevel = levelLessons.filter(l => state.completedLessons[l.id]).length;
      return `
        <section class="level-group" aria-labelledby="lvl-${lvl.id}">
          <h2 class="level-header" id="lvl-${lvl.id}">
            <span><span class="level-num">${levelNumber(lvl)}</span>${escapeHtml(levelLabel(lvl))}</span>
            <span class="level-count" aria-label="${doneInLevel} of ${levelLessons.length} complete">${doneInLevel}/${levelLessons.length}</span>
          </h2>
          <ul class="lesson-list">
            ${groupLessons.map(l => {
              const isDone = !!state.completedLessons[l.id];
              const isActive = l.id === state.activeLessonId;
              return `
                <li>
                  <a class="lesson-item ${isDone ? "done" : ""}" href="#${l.id}" ${isActive ? 'aria-current="page"' : ""}>
                    <span class="lesson-code">${l.id}</span>
                    <span class="lesson-name">${escapeHtml(l.title)}</span>
                    <span class="lesson-check">${isDone ? `${ICONS.check}<span class="visually-hidden">completed</span>` : ""}</span>
                  </a>
                </li>
              `;
            }).join("")}
          </ul>
        </section>
      `;
    }).join("");

    els.navList.innerHTML = html || `
      <div class="nav-empty">
        <p>No lessons match “${escapeHtml(searchQuery.trim())}”.</p>
        <button class="btn-quiet" id="clear-search">Clear search</button>
      </div>`;
  }

  /* ---------- Lesson ---------- */

  function videoUrls(video) {
    const params = new URLSearchParams({ rel: "0" });
    if (video.start > 0) params.set("start", String(video.start));
    if (video.end > 0) params.set("end", String(video.end));
    return {
      embed: `https://www.youtube-nocookie.com/embed/${video.id}?${params.toString()}`,
      direct: `https://www.youtube.com/watch?v=${video.id}${video.start > 0 ? `&t=${video.start}s` : ""}`
    };
  }

  const videoLength = v => v.scope === "segment" ? `Watch ${v.rangeLabel}` : (v.duration || "");

  function renderVideoInfo(lesson) {
    const v = lesson.videos[activeVideoIndex] || lesson.videos[0];
    const urls = videoUrls(v);
    const openLabel = v.start > 0 ? `Open at ${v.rangeLabel.split("–")[0]} on YouTube` : "Open on YouTube";
    return `
      <div class="video-meta">
        <p><strong>${escapeHtml(v.title)}</strong> <span class="video-author">${escapeHtml(v.author)}</span></p>
        <a class="yt-link" href="${urls.direct}" target="_blank" rel="noopener noreferrer">${openLabel}${ICONS.external}</a>
      </div>
    `;
  }

  function drillHtml(d) {
    const checked = !!state.completedDrills[d.id];
    return `
      <li>
        <label class="drill ${checked ? "checked" : ""}">
          <input type="checkbox" data-drill="${d.id}" ${checked ? "checked" : ""} />
          <span class="drill-box" aria-hidden="true">${ICONS.check}</span>
          <span class="drill-body">
            <span class="drill-title">${escapeHtml(d.title)}</span>
            <span class="drill-desc">${escapeHtml(d.desc)}</span>
            <span class="drill-goal">${escapeHtml(d.goal)}</span>
          </span>
        </label>
      </li>
    `;
  }

  function completeBtnHtml(isDone) {
    return isDone
      ? `${ICONS.check}<span>Completed</span>`
      : `<span>Mark lesson complete</span>`;
  }

  function renderMain() {
    const idx = lessons.findIndex(l => l.id === state.activeLessonId);
    const lesson = lessons[idx] || lessons[0];
    const lvl = getLevelObj(lesson.level);
    const isDone = !!state.completedLessons[lesson.id];
    const currentVideo = lesson.videos[activeVideoIndex] || lesson.videos[0];
    const diag = lesson.diagram ? diagrams[lesson.diagram] : null;
    const prevLesson = idx > 0 ? lessons[idx - 1] : null;
    const nextLesson = idx < lessons.length - 1 ? lessons[idx + 1] : null;
    const drillsDone = lesson.drills.filter(d => state.completedDrills[d.id]).length;

    document.title = `${lesson.id} ${lesson.title} — Open Sim Racing Academy`;

    els.mainContent.innerHTML = `
      <header class="lesson-head">
        <div class="door-number" aria-hidden="true">${lesson.id}</div>
        <div class="lesson-head-text">
          <p class="lesson-level">${escapeHtml(lvl.name)}</p>
          <h1 class="lesson-title"><span class="visually-hidden">Lesson ${lesson.id}: </span>${escapeHtml(lesson.title)}</h1>
          <p class="lesson-subtitle">${escapeHtml(lesson.subtitle)}</p>
        </div>
        <div class="lesson-head-bar">
          <span class="lesson-duration">${escapeHtml(lesson.duration)}</span>
          <button id="toggle-complete" class="complete-btn ${isDone ? "is-done" : ""}" aria-pressed="${isDone}">${completeBtnHtml(isDone)}</button>
        </div>
      </header>

      <section class="block block-video" aria-label="Videos">
        <div class="video-frame-wrap">
          <iframe
            id="video-frame"
            src="${videoUrls(currentVideo).embed}"
            title="${escapeHtml(currentVideo.title)} — ${escapeHtml(currentVideo.author)}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>
        ${lesson.videos.length > 1 ? `
          <ol class="playlist">
            ${lesson.videos.map((v, i) => `
              <li>
                <button class="playlist-item" data-vidx="${i}" ${i === activeVideoIndex ? 'aria-current="true"' : ""}>
                  <span class="pl-num">${i + 1}</span>
                  <span class="pl-title">${escapeHtml(v.title)}<span class="pl-author">${escapeHtml(v.author)}</span></span>
                  <span class="pl-len ${v.scope === "segment" ? "is-segment" : ""}">${escapeHtml(videoLength(v))}</span>
                </button>
              </li>
            `).join("")}
          </ol>
        ` : `<p class="single-len ${currentVideo.scope === "segment" ? "is-segment" : ""}">${escapeHtml(videoLength(currentVideo))}</p>`}
        <div id="video-info">${renderVideoInfo(lesson)}</div>
      </section>

      <section class="block prose" aria-label="Coaching notes">
        ${lesson.summary}
      </section>

      <aside class="cue" aria-labelledby="cue-title">
        <h2 class="cue-title" id="cue-title">Telemetry and FFB cue</h2>
        <p>${lesson.telemetryCue}</p>
      </aside>

      ${diag ? `
        <figure class="block diagram">
          <div class="diagram-art">${diag.svg}</div>
          <figcaption>${diag.caption}</figcaption>
        </figure>
      ` : ""}

      <section class="block" aria-labelledby="mistakes-title">
        <h2 class="block-title" id="mistakes-title">Common mistakes</h2>
        <div class="mistakes" role="table" aria-label="Mistakes and fixes">
          <div class="mistakes-head" role="row">
            <span role="columnheader">What slows you down</span>
            <span role="columnheader">Fix</span>
          </div>
          ${lesson.mistakes.map(m => `
            <div class="mistake" role="row">
              <p class="mistake-bad" role="cell"><span class="m-label">What slows you down</span>${m.bad}</p>
              <p class="mistake-fix" role="cell"><span class="m-label">Fix</span>${m.fix}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="block" aria-labelledby="drills-title">
        <div class="block-title-row">
          <h2 class="block-title" id="drills-title">Drills</h2>
          <span class="block-count" id="drill-count">${drillsDone}/${lesson.drills.length} done</span>
        </div>
        <ul class="drills">
          ${lesson.drills.map(drillHtml).join("")}
        </ul>
      </section>

      <section class="block" aria-labelledby="notes-title">
        <div class="block-title-row">
          <h2 class="block-title"><label for="lesson-notes" id="notes-title">Your notes</label></h2>
          <span class="block-count" id="notes-status">Saved in this browser</span>
        </div>
        <textarea id="lesson-notes" class="notes" rows="5" placeholder="Brake markers, lap times, brake bias, what clicked…">${escapeHtml(state.notes[lesson.id] || "")}</textarea>
      </section>

      <nav class="lesson-nav" aria-label="Previous and next lesson">
        ${prevLesson ? `
          <a class="nav-btn" href="#${prevLesson.id}" rel="prev">
            <span class="nav-btn-dir">${ICONS.prev}Previous</span>
            <span class="nav-btn-name"><span class="nav-code">${prevLesson.id}</span>${escapeHtml(prevLesson.title)}</span>
          </a>` : "<span></span>"}
        ${nextLesson ? `
          <a class="nav-btn next" href="#${nextLesson.id}" rel="next">
            <span class="nav-btn-dir">Next${ICONS.next}</span>
            <span class="nav-btn-name"><span class="nav-code">${nextLesson.id}</span>${escapeHtml(nextLesson.title)}</span>
          </a>` : ""}
      </nav>
    `;

    bindMain(lesson);
  }

  function bindMain(lesson) {
    const completeBtn = document.getElementById("toggle-complete");
    completeBtn.addEventListener("click", () => {
      const nowDone = !state.completedLessons[lesson.id];
      if (nowDone) state.completedLessons[lesson.id] = true;
      else delete state.completedLessons[lesson.id];
      saveState();
      completeBtn.classList.toggle("is-done", nowDone);
      completeBtn.setAttribute("aria-pressed", String(nowDone));
      completeBtn.innerHTML = completeBtnHtml(nowDone);
      updateProgress();
      renderSidebar();
    });

    els.mainContent.querySelectorAll(".playlist-item").forEach(btn => {
      btn.addEventListener("click", () => {
        activeVideoIndex = Number(btn.dataset.vidx);
        const v = lesson.videos[activeVideoIndex];
        const frame = document.getElementById("video-frame");
        frame.src = videoUrls(v).embed;
        frame.title = `${v.title} — ${v.author}`;
        els.mainContent.querySelectorAll(".playlist-item").forEach(b => {
          if (b === btn) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
        document.getElementById("video-info").innerHTML = renderVideoInfo(lesson);
      });
    });

    els.mainContent.querySelectorAll(".drill input").forEach(input => {
      input.addEventListener("change", () => {
        const did = input.dataset.drill;
        if (input.checked) state.completedDrills[did] = true;
        else delete state.completedDrills[did];
        saveState();
        input.closest(".drill").classList.toggle("checked", input.checked);
        const done = lesson.drills.filter(d => state.completedDrills[d.id]).length;
        document.getElementById("drill-count").textContent = `${done}/${lesson.drills.length} done`;
      });
    });

    const notesStatus = document.getElementById("notes-status");
    document.getElementById("lesson-notes").addEventListener("input", e => {
      if (e.target.value) state.notes[lesson.id] = e.target.value;
      else delete state.notes[lesson.id];
      notesStatus.textContent = saveState() ? "Saved in this browser" : "Not saved: browser storage is unavailable";
    });
  }

  function selectLesson(id, { focus = false } = {}) {
    if (!lessons.some(l => l.id === id)) return;
    const changed = id !== state.activeLessonId || !els.mainContent.innerHTML;
    state.activeLessonId = id;
    saveState();
    if (changed) {
      activeVideoIndex = 0;
      renderMain();
      els.main.scrollTop = 0;
      window.scrollTo(0, 0);
    }
    updateProgress();
    renderSidebar();
    if (focus) els.mainContent.focus({ preventScroll: true });
  }

  /* ---------- Drawer (mobile) ---------- */

  const mobileQuery = window.matchMedia("(max-width: 900px)");

  function setDrawer(open) {
    els.sidebar.classList.toggle("open", open);
    els.scrim.hidden = !open;
    els.mobileMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("drawer-open", open);
    if (open) {
      const current = els.navList.querySelector('[aria-current="page"]');
      (current || els.searchInput).focus({ preventScroll: false });
    }
  }

  els.mobileMenuBtn.addEventListener("click", () => setDrawer(!els.sidebar.classList.contains("open")));
  els.scrim.addEventListener("click", () => setDrawer(false));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && els.sidebar.classList.contains("open")) {
      setDrawer(false);
      els.mobileMenuBtn.focus();
    }
  });
  mobileQuery.addEventListener("change", () => setDrawer(false));

  /* ---------- Events ---------- */

  window.addEventListener("hashchange", () => {
    const id = lessonFromHash();
    if (!id) return;
    const fromDrawer = els.sidebar.classList.contains("open");
    if (fromDrawer) setDrawer(false);
    selectLesson(id, { focus: true });
  });

  els.searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    renderSidebar();
  });

  els.filterPills.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilterPills();
    renderSidebar();
  });

  els.navList.addEventListener("click", e => {
    if (e.target.closest("#clear-search")) {
      searchQuery = "";
      els.searchInput.value = "";
      renderSidebar();
      els.searchInput.focus();
    }
  });

  els.sectors.addEventListener("click", e => {
    const cell = e.target.closest(".sector");
    if (cell) location.hash = cell.dataset.id;
  });

  els.exportBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sim-racing-academy-progress.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    els.footerStatus.textContent = "Progress exported.";
  });

  els.importBtn.addEventListener("click", () => els.importFile.click());
  els.importFile.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object" || !("completedLessons" in parsed || "completedDrills" in parsed || "notes" in parsed)) {
          throw new Error("shape");
        }
        state = normalizeState(parsed);
        saveState();
        activeVideoIndex = 0;
        if (location.hash.slice(1) !== state.activeLessonId) history.replaceState(null, "", `#${state.activeLessonId}`);
        renderMain();
        updateProgress();
        renderSidebar();
        els.footerStatus.textContent = "Progress imported.";
      } catch (_) {
        els.footerStatus.textContent = "Import failed: choose a progress file exported from this site.";
      }
      els.importFile.value = "";
    };
    reader.readAsText(file);
  });

  /* ---------- Init ---------- */

  const initial = lessonFromHash();
  if (initial) state.activeLessonId = initial;
  else history.replaceState(null, "", `#${state.activeLessonId}`);
  saveState();
  renderFilterPills();
  renderMain();
  updateProgress();
  renderSidebar();
})();
