/* ==========================================================================
   IAS Final Project Digital Portfolio — Interactive Controller
   ========================================================================== */

(() => {
  "use strict";

  const state = {
    activePksId: "basics",
    breachFilter: "all",
    openCaseIds: new Set(["PH-01"]),
    searchQuery: ""
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     Theme Switcher (Dark Default / Light)
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "light" ? "🌙" : "☀️";
    }
    try {
      localStorage.setItem("ias-portfolio-theme", theme);
    } catch (_) {
      /* ignore storage errors */
    }
  }

  (function initTheme() {
    let saved = "dark";
    try {
      const stored = localStorage.getItem("ias-portfolio-theme");
      if (stored === "light" || stored === "dark") saved = stored;
    } catch (_) {
      /* ignore */
    }
    applyTheme(saved);
  })();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ------------------------------------------------------------------------
     Print / PDF & Mobile Menu & Scrollspy
     ------------------------------------------------------------------------ */
  const printBtn = document.getElementById("print-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const primaryNav = document.getElementById("primary-nav");

  if (mobileBtn && primaryNav) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateScrollspy() {
    const scrollPos = window.scrollY + 130;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const match = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", match);
    });
  }

  window.addEventListener("scroll", updateScrollspy, { passive: true });
  updateScrollspy();

  /* ------------------------------------------------------------------------
     Toast Notification & Clipboard Copy
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  document.addEventListener("click", async (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    const text = copyBtn.getAttribute("data-copy");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    } catch (_) {
      showToast("Clipboard unavailable — please copy manually.");
    }
  });

  /* ------------------------------------------------------------------------
     Lightbox Modal
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastTriggerEl = null;

  function openLightbox(src, caption, triggerEl) {
    if (!lightbox || !lightboxImg) return;
    lastTriggerEl = triggerEl || null;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Artifact preview";
    if (lightboxCaption) lightboxCaption.textContent = caption || "Artifact Preview";
    lightbox.hidden = false;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.hidden = true;
    if (lightboxImg) lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox]");
    if (trigger) {
      openLightbox(
        trigger.getAttribute("data-lightbox"),
        trigger.getAttribute("data-caption"),
        trigger
      );
      return;
    }
    if (e.target === lightbox || e.target === lightboxClose) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     Southeast Asia Breach Analysis Matrix
     ------------------------------------------------------------------------ */
  const breachTbody = document.getElementById("breach-tbody");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));

  function matchesBreachFilter(item, filter) {
    if (filter === "all") return true;
    if (filter === "ph") return item.country === "Philippines";
    if (filter === "c") return item.cia.c;
    if (filter === "i") return item.cia.i;
    if (filter === "a") return item.cia.a;
    return true;
  }

  function ciaCell(active, letter) {
    return active
      ? `<span class="cia-dot cia-hit" title="${letter} Impacted">${letter}</span>`
      : `<span class="cia-dot cia-miss" title="Not Flagged">—</span>`;
  }

  function renderBreachTable() {
    if (!breachTbody || typeof BREACH_CASES === "undefined") return;
    const filtered = BREACH_CASES.filter((c) => matchesBreachFilter(c, state.breachFilter));
    breachTbody.innerHTML = filtered
      .map((c) => {
        const isOpen = state.openCaseIds.has(c.id);
        return `
          <tr class="breach-row" data-case-id="${escapeHtml(c.id)}" tabindex="0" aria-expanded="${isOpen}">
            <td><span class="badge badge-cyan">${escapeHtml(c.id)}</span></td>
            <td><strong>${escapeHtml(c.headline)}</strong></td>
            <td>${escapeHtml(c.country)}</td>
            <td>${escapeHtml(c.sector)}</td>
            <td>${escapeHtml(c.vector)}</td>
            <td>${ciaCell(c.cia.c, "C")}</td>
            <td>${ciaCell(c.cia.i, "I")}</td>
            <td>${ciaCell(c.cia.a, "A")}</td>
          </tr>
          <tr class="breach-detail-row ${isOpen ? "open" : ""}" data-detail-for="${escapeHtml(c.id)}">
            <td colspan="8">
              <div class="breach-detail-box">
                <div>
                  <strong class="mono" style="font-size:11.5px;color:var(--cyan);">INCIDENT SUMMARY</strong>
                  <p>${escapeHtml(c.summary)}</p>
                </div>
                <div>
                  <strong class="mono" style="font-size:11.5px;color:var(--emerald);">RECOMMENDED CONTROL</strong>
                  <p>${escapeHtml(c.controlTakeaway)}</p>
                </div>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function toggleBreachRow(caseId) {
    if (!caseId) return;
    if (state.openCaseIds.has(caseId)) {
      state.openCaseIds.delete(caseId);
    } else {
      state.openCaseIds.add(caseId);
    }
    renderBreachTable();
  }

  if (breachTbody) {
    breachTbody.addEventListener("click", (e) => {
      const row = e.target.closest(".breach-row[data-case-id]");
      if (row) toggleBreachRow(row.getAttribute("data-case-id"));
    });
    breachTbody.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const row = e.target.closest(".breach-row[data-case-id]");
        if (row) {
          e.preventDefault();
          toggleBreachRow(row.getAttribute("data-case-id"));
        }
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.breachFilter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderBreachTable();
    });
  });

  renderBreachTable();

  /* ------------------------------------------------------------------------
     Interactive PKS Vault
     ------------------------------------------------------------------------ */
  const pksTabsEl = document.getElementById("pks-tabs");
  const pksViewerEl = document.getElementById("pks-viewer");
  const pksSearchInput = document.getElementById("pks-search");
  const pksSearchResultsEl = document.getElementById("pks-search-results");

  function renderPksTabs() {
    if (!pksTabsEl || typeof PKS_MODULES === "undefined") return;
    pksTabsEl.innerHTML = PKS_MODULES.map((mod) => {
      const active = mod.id === state.activePksId;
      return `
        <button
          class="pks-tab ${active ? "active" : ""}"
          type="button"
          role="tab"
          aria-selected="${active}"
          data-pks-tab="${escapeHtml(mod.id)}"
        >
          <span class="pks-tab-num">${escapeHtml(mod.number)}</span>
          <span>${escapeHtml(mod.shortTitle)}</span>
        </button>
      `;
    }).join("");
  }

  function renderPksBlock(block) {
    if (block.type === "split") {
      return `
        <div class="pks-block">
          <h4>${escapeHtml(block.heading)}</h4>
          <div class="pks-split">
            ${block.columns
              .map(
                (col) => `
              <div class="pks-subcard tone-${escapeHtml(col.tone || "cyan")}">
                <h5>${escapeHtml(col.label)}</h5>
                <ul>
                  ${col.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
                </ul>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    if (block.type === "cards") {
      return `
        <div class="pks-block">
          <h4>${escapeHtml(block.heading)}</h4>
          <div class="pks-cards">
            ${block.cards
              .map(
                (card) => `
              <div class="pks-subcard">
                <h5>${escapeHtml(card.title)}</h5>
                <p style="margin:0;font-size:13.5px;color:var(--text-muted);">${escapeHtml(card.desc)}</p>
                <div class="pks-tag-row">
                  ${(card.examples || []).map((ex) => `<span class="badge">${escapeHtml(ex)}</span>`).join("")}
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="pks-block">
        <h4>${escapeHtml(block.heading)}</h4>
        ${block.intro ? `<p style="margin:0 0 10px 0;color:var(--text-muted);font-size:14.5px;">${escapeHtml(block.intro)}</p>` : ""}
        <ul class="pks-list">
          ${(block.items || []).map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function renderPksIndex() {
    if (typeof PKS_INDEX === "undefined") return "";
    return `
      <div class="pks-block">
        <h4>A–Z Cybersecurity Term Index (${PKS_INDEX.length} Terms)</h4>
        <div class="pks-index-grid">
          ${PKS_INDEX.map((entry) => {
            const target = PKS_MODULES.find((m) => m.id === entry.module);
            const label = target ? target.number : entry.module;
            return `
              <button class="pks-index-item" type="button" data-pks-jump="${escapeHtml(entry.module)}">
                <span><strong>${escapeHtml(entry.letter)}</strong> &bull; ${escapeHtml(entry.term)}</span>
                <span class="badge badge-cyan">${escapeHtml(label)} ↗</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderPksViewer() {
    if (!pksViewerEl || typeof PKS_MODULES === "undefined") return;
    const mod = PKS_MODULES.find((m) => m.id === state.activePksId) || PKS_MODULES[0];

    const diagramsHtml =
      mod.diagrams && mod.diagrams.length
        ? `
        <div class="pks-block">
          <h4>Vault Diagrams (Click to Zoom)</h4>
          <div class="pks-diagrams">
            ${mod.diagrams
              .map(
                (d) => `
              <button
                class="pks-diagram-btn"
                type="button"
                data-lightbox="${escapeHtml(d.src)}"
                data-caption="${escapeHtml(d.caption)}"
              >
                <img src="${escapeHtml(d.src)}" alt="${escapeHtml(d.alt)}" loading="lazy" />
                <span>${escapeHtml(d.caption)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
        : "";

    const indexHtml = mod.id === "review" ? renderPksIndex() : "";

    const relatedHtml =
      mod.related && mod.related.length
        ? `
        <div class="pks-related">
          <span class="mono" style="font-size:12px;color:var(--text-dim);">RELATED NOTES:</span>
          ${mod.related
            .map((relId) => {
              const target = PKS_MODULES.find((m) => m.id === relId);
              if (!target) return "";
              return `<button class="btn btn-sm" type="button" data-pks-jump="${escapeHtml(target.id)}">${escapeHtml(target.number)} • ${escapeHtml(target.shortTitle)}</button>`;
            })
            .join("")}
        </div>
      `
        : "";

    pksViewerEl.innerHTML = `
      <div class="pks-content-head">
        <h3>${escapeHtml(mod.title)}</h3>
        <p>${escapeHtml(mod.tagline)} — ${escapeHtml(mod.summary)}</p>
      </div>
      ${mod.blocks.map(renderPksBlock).join("")}
      ${indexHtml}
      <div class="pks-reflection">
        <strong>Why I Kept This Topic</strong>
        <span>${escapeHtml(mod.reflection)}</span>
      </div>
      ${diagramsHtml}
      ${relatedHtml}
    `;
  }

  function selectPksModule(moduleId) {
    if (!PKS_MODULES.some((m) => m.id === moduleId)) return;
    state.activePksId = moduleId;
    renderPksTabs();
    renderPksViewer();
  }

  function renderPksSearch(query) {
    if (!pksSearchResultsEl || typeof PKS_MODULES === "undefined") return;
    const q = query.trim().toLowerCase();
    if (!q) {
      pksSearchResultsEl.hidden = true;
      pksSearchResultsEl.innerHTML = "";
      return;
    }

    const matches = [];
    for (const mod of PKS_MODULES) {
      const hay = JSON.stringify(mod).toLowerCase();
      if (hay.includes(q)) {
        matches.push({ id: mod.id, label: `${mod.number} • ${mod.shortTitle}` });
      }
    }

    if (typeof PKS_INDEX !== "undefined") {
      for (const entry of PKS_INDEX) {
        if (entry.term.toLowerCase().includes(q)) {
          matches.push({ id: entry.module, label: `Index: ${entry.term}` });
        }
      }
    }

    pksSearchResultsEl.hidden = false;
    if (!matches.length) {
      pksSearchResultsEl.innerHTML = `<h4>No PKS matches for "${escapeHtml(query)}"</h4>`;
      return;
    }

    pksSearchResultsEl.innerHTML = `
      <h4>Matching Modules &amp; Indexed Terms (${matches.length})</h4>
      <div class="pks-result-items">
        ${matches
          .slice(0, 12)
          .map(
            (m) =>
              `<button class="btn btn-sm" type="button" data-pks-jump="${escapeHtml(m.id)}">${escapeHtml(m.label)} ↗</button>`
          )
          .join("")}
      </div>
    `;
  }

  document.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-pks-tab]");
    if (tabBtn) {
      selectPksModule(tabBtn.getAttribute("data-pks-tab"));
      return;
    }
    const jumpBtn = e.target.closest("[data-pks-jump]");
    if (jumpBtn) {
      selectPksModule(jumpBtn.getAttribute("data-pks-jump"));
      const pksEl = document.getElementById("pks");
      if (pksEl) pksEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  if (pksSearchInput) {
    pksSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderPksSearch(state.searchQuery);
    });
  }

  renderPksTabs();
  renderPksViewer();

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
