/* ===== Database Systems Exam Review Site - Interactive Logic ===== */
(function () {
  const STORAGE_KEY = "db_exam_review_progress_v1";
  const THEME_KEY = "db_exam_review_theme_v1";

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function saveProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  // Theme init
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
    const btn = document.getElementById("themeToggle");
    if (btn) {
      const syncLabel = () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        btn.innerHTML = isDark ? "☀️ 浅色" : "🌙 夜间";
      };
      syncLabel();
      btn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
          document.documentElement.removeAttribute("data-theme");
          localStorage.setItem(THEME_KEY, "light");
        } else {
          document.documentElement.setAttribute("data-theme", "dark");
          localStorage.setItem(THEME_KEY, "dark");
        }
        syncLabel();
      });
    }
  }

  // Mobile sidebar toggle
  function initSidebar() {
    const toggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");
    if (toggle && sidebar) {
      toggle.addEventListener("click", () => sidebar.classList.toggle("open"));
      sidebar.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => sidebar.classList.remove("open"));
      });
    }

    // Scroll spy
    const tocLinks = Array.from(document.querySelectorAll(".toc-list a[href^='#']"));
    if (!tocLinks.length) return;
    const targets = tocLinks
      .map(a => ({ a, el: document.querySelector(a.getAttribute("href")) }))
      .filter(x => x.el);

    const onScroll = () => {
      const y = window.scrollY + 110;
      let current = targets[0];
      for (const item of targets) {
        if (item.el.offsetTop <= y) current = item;
      }
      tocLinks.forEach(l => l.classList.remove("active"));
      if (current) current.a.classList.add("active");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Exercise toggle + status tracking
  const STATUS_CYCLE = ["", "review", "mastered"];
  const STATUS_LABEL = {
    "": "○ 未标记",
    "review": "⭐ 待二刷",
    "mastered": "✅ 已掌握"
  };

  function initExercises() {
    const progress = loadProgress();
    const cards = Array.from(document.querySelectorAll(".exercise-card[data-id]"));

    cards.forEach(card => {
      const id = card.getAttribute("data-id");
      const status = progress[id] || "";
      applyCardStatus(card, status);

      // Answer toggle
      const toggleBtn = card.querySelector(".ex-toggle-btn");
      const ans = card.querySelector(".ex-answer");
      if (toggleBtn && ans) {
        toggleBtn.addEventListener("click", () => {
          const isOpen = ans.classList.toggle("open");
          toggleBtn.textContent = isOpen ? "🙈 隐藏答案解析" : "👁️ 显示答案解析";
        });
      }

      // Status button
      const sBtn = card.querySelector(".status-btn");
      if (sBtn) {
        sBtn.addEventListener("click", () => {
          const cur = card.getAttribute("data-status") || "";
          const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(cur) + 1) % STATUS_CYCLE.length];
          const p = loadProgress();
          if (next) p[id] = next; else delete p[id];
          saveProgress(p);
          applyCardStatus(card, next);
          updateChapterProgressUI();
        });
      }
    });

    // Chapter/Module Mastery checkboxes on h2
    document.querySelectorAll(".chapter-status-btn[data-id]").forEach(btn => {
      const id = btn.getAttribute("data-id");
      const sync = (st) => {
        btn.setAttribute("data-status", st);
        btn.textContent = st === "mastered" ? "✅ 本章已掌握" : (st === "review" ? "⭐ 本章待二刷" : "○ 标记本章状态");
      };
      sync(progress[id] || "");
      btn.addEventListener("click", () => {
        const cur = btn.getAttribute("data-status") || "";
        const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(cur) + 1) % STATUS_CYCLE.length];
        const p = loadProgress();
        if (next) p[id] = next; else delete p[id];
        saveProgress(p);
        sync(next);
        updateChapterProgressUI();
      });
    });

    // Filter buttons
    document.querySelectorAll(".ex-toolbar").forEach(bar => {
      const scope = bar.closest(".chapter-block") || document;
      const filterBtns = bar.querySelectorAll(".filter-btn[data-filter]");
      filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          filterBtns.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const mode = btn.getAttribute("data-filter");
          scope.querySelectorAll(".exercise-card").forEach(c => {
            const st = c.getAttribute("data-status") || "";
            if (mode === "all") c.style.display = "";
            else if (mode === "unmastered") c.style.display = st === "mastered" ? "none" : "";
            else if (mode === "review") c.style.display = st === "review" ? "" : "none";
          });
        });
      });

      const expandAll = bar.querySelector("[data-action='expand-all']");
      const collapseAll = bar.querySelector("[data-action='collapse-all']");
      if (expandAll) {
        expandAll.addEventListener("click", () => {
          scope.querySelectorAll(".ex-answer").forEach(a => a.classList.add("open"));
          scope.querySelectorAll(".ex-toggle-btn").forEach(b => b.textContent = "🙈 隐藏答案解析");
        });
      }
      if (collapseAll) {
        collapseAll.addEventListener("click", () => {
          scope.querySelectorAll(".ex-answer").forEach(a => a.classList.remove("open"));
          scope.querySelectorAll(".ex-toggle-btn").forEach(b => b.textContent = "👁️ 显示答案解析");
        });
      }
    });

    updateChapterProgressUI();
  }

  function applyCardStatus(card, status) {
    card.setAttribute("data-status", status);
    const btn = card.querySelector(".status-btn");
    if (btn) {
      btn.setAttribute("data-status", status);
      btn.textContent = STATUS_LABEL[status] || STATUS_LABEL[""];
    }
  }

  function updateChapterProgressUI() {
    const progress = loadProgress();
    // Dashboard page summary if present
    const dash = document.getElementById("dashboardStats");
    if (dash && window.DB_SEARCH_INDEX) {
      const allEx = window.DB_SEARCH_INDEX.filter(item => item.type === "exercise");
      const allCh = window.DB_SEARCH_INDEX.filter(item => item.type === "chapter");
      const exMastered = allEx.filter(x => progress[x.id] === "mastered").length;
      const exReview = allEx.filter(x => progress[x.id] === "review").length;
      const chMastered = allCh.filter(x => progress[x.id] === "mastered").length;

      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt("statChDone", `${chMastered} / ${allCh.length}`);
      setTxt("statExDone", `${exMastered} / ${allEx.length}`);
      setTxt("statExReview", `${exReview}`);
      const pct = allEx.length ? Math.round((exMastered / allEx.length) * 100) : 0;
      setTxt("statPct", `${pct}%`);
      const fill = document.getElementById("overallProgressFill");
      if (fill) fill.style.width = `${pct}%`;

      // Per-module progress bars
      document.querySelectorAll("[data-mod-progress]").forEach(el => {
        const modFile = el.getAttribute("data-mod-progress");
        const modEx = allEx.filter(x => x.page === modFile);
        const done = modEx.filter(x => progress[x.id] === "mastered").length;
        const p = modEx.length ? Math.round((done / modEx.length) * 100) : 0;
        const txtEl = el.querySelector(".mod-prog-text");
        const barEl = el.querySelector(".progress-fill");
        if (txtEl) txtEl.textContent = `已掌握 ${done}/${modEx.length} 题 (${p}%)`;
        if (barEl) barEl.style.width = `${p}%`;
      });
    }
  }

  // Global Search Modal
  function initSearch() {
    const openBtn = document.getElementById("searchOpenBtn");
    const backdrop = document.getElementById("searchBackdrop");
    const input = document.getElementById("searchInput");
    const resultsBox = document.getElementById("searchResults");
    if (!backdrop || !input || !resultsBox) return;

    const open = () => {
      backdrop.classList.add("open");
      input.focus();
      renderResults(input.value);
    };
    const close = () => backdrop.classList.remove("open");

    if (openBtn) openBtn.addEventListener("click", open);
    backdrop.addEventListener("click", e => { if (e.target === backdrop) close(); });
    document.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      } else if (e.key === "Escape") {
        close();
      }
    });

    function renderResults(q) {
      const idx = window.DB_SEARCH_INDEX || [];
      const query = (q || "").trim().toLowerCase();
      if (!query) {
        resultsBox.innerHTML = `<div style="padding:18px;color:var(--text-light);font-size:13.5px;">输入中文概念、英文术语（如 <code>BCNF</code>, <code>2PL</code>, <code>B+</code>, <code>Undo</code>）或课后题号（如 <code>8.1</code>, <code>14.3</code>）即可全站秒查。</div>`;
        return;
      }
      const terms = query.split(/\s+/);
      const matches = idx.filter(item => {
        const hay = (item.title + " " + item.tags + " " + item.snippet + " " + item.id).toLowerCase();
        return terms.every(t => hay.includes(t));
      }).slice(0, 30);

      if (!matches.length) {
        resultsBox.innerHTML = `<div style="padding:18px;color:var(--text-light);">未找到与 “${escapeHtml(q)}” 匹配的内容。</div>`;
        return;
      }
      resultsBox.innerHTML = matches.map(m => `
        <a class="search-item" href="${m.page}#${m.anchor}">
          <div>
            <span class="search-item-title">${escapeHtml(m.title)}</span>
            <span class="search-item-meta">${escapeHtml(m.module)} · ${m.type === "exercise" ? "习题" : "知识点"}</span>
          </div>
          <div class="search-item-snip">${escapeHtml(m.snippet)}</div>
        </a>
      `).join("");
      resultsBox.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
    }

    input.addEventListener("input", () => renderResults(input.value));
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Print helpers & Reset progress
  function initUtilities() {
    const printWithAns = document.getElementById("printWithAns");
    const printBlank = document.getElementById("printBlank");
    if (printWithAns) {
      printWithAns.addEventListener("click", () => {
        document.body.classList.remove("print-hide-answers");
        window.print();
      });
    }
    if (printBlank) {
      printBlank.addEventListener("click", () => {
        document.body.classList.add("print-hide-answers");
        window.print();
        setTimeout(() => document.body.classList.remove("print-hide-answers"), 500);
      });
    }
    const resetBtn = document.getElementById("resetProgressBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("确定要清空所有章节与习题的复习打卡进度吗？")) {
          localStorage.removeItem(STORAGE_KEY);
          location.reload();
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSidebar();
    initExercises();
    initSearch();
    initUtilities();
  });
})();
