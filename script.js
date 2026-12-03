document.addEventListener("DOMContentLoaded", () => {
  const THEME_STORAGE_KEY = "feup_resume_theme";
  const CERT_STORAGE_KEY = "feup_resume_certs_v1";

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const scrollProgress = document.getElementById("scroll-progress");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const printButtons = [
    document.getElementById("print-btn"),
    document.getElementById("hero-print-btn"),
  ].filter(Boolean);

  /* --------------------------------------------------------------------------
   * 1. Theme Manager
   * ----------------------------------------------------------------------- */
  function applyTheme(theme) {
    const normalized = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", normalized);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(normalized === "dark"));
      themeToggle.setAttribute(
        "aria-label",
        normalized === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch (_) {
      saved = null;
    }

    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const next =
          root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (_) {
          // Ignore storage unavailability
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 2. Scroll Progress, Reveal & Scroll-Spy
   * ----------------------------------------------------------------------- */
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;
  }

  function initObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    const langBars = document.querySelectorAll(".lang-bar-fill");
    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const langObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const level = entry.target.getAttribute("data-level") || "0%";
              entry.target.style.width = level;
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      langBars.forEach((bar) => langObserver.observe(bar));

      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle(
                  "active",
                  link.getAttribute("data-section") === id
                );
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      langBars.forEach((bar) => {
        bar.style.width = bar.getAttribute("data-level") || "0%";
      });
    }

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  /* --------------------------------------------------------------------------
   * 3. Mobile Navigation Menu
   * ----------------------------------------------------------------------- */
  function closeMobileMenu() {
    if (!siteNav || !mobileMenuToggle) return;
    siteNav.classList.remove("is-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
  }

  function initMobileMenu() {
    if (!mobileMenuToggle || !siteNav) return;

    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  /* --------------------------------------------------------------------------
   * 4. Education Coursework Drawer
   * ----------------------------------------------------------------------- */
  function initCourseworkDrawer() {
    const toggleBtn = document.getElementById("toggle-coursework");
    const drawer = document.getElementById("coursework-drawer");
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.hidden = expanded;
    });
  }

  /* --------------------------------------------------------------------------
   * 5. Interactive Skills Filter, Search & Card Inspection
   * ----------------------------------------------------------------------- */
  function initSkills() {
    const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
    const skillCards = Array.from(document.querySelectorAll(".skill-card"));
    const searchInput = document.getElementById("skill-search");
    const countEl = document.getElementById("skills-count");
    const emptyEl = document.getElementById("skills-empty");

    let activeCategory = "all";
    let searchQuery = "";

    function applySkillFilter() {
      const total = skillCards.length;
      let visibleCount = 0;

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category") || "";
        const text = (card.textContent || "").toLowerCase();
        const matchesCategory =
          activeCategory === "all" || category === activeCategory;
        const matchesSearch =
          !searchQuery || text.includes(searchQuery.toLowerCase());

        const show = matchesCategory && matchesSearch;
        card.hidden = !show;
        if (show) {
          visibleCount += 1;
        }
      });

      if (countEl) {
        countEl.textContent = `Showing ${visibleCount} of ${total} skills`;
      }
      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    }

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeCategory = tab.getAttribute("data-filter") || "all";
        filterTabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });
        applySkillFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value.trim();
        applySkillFilter();
      });
    }

    function toggleSkillCard(card) {
      const expanded = card.classList.toggle("is-expanded");
      card.setAttribute("aria-expanded", String(expanded));
    }

    skillCards.forEach((card) => {
      card.addEventListener("click", () => toggleSkillCard(card));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleSkillCard(card);
        }
      });
    });

    applySkillFilter();
  }

  /* --------------------------------------------------------------------------
   * 6. Certificates Interactive 3-Slot Preview Modal
   * ----------------------------------------------------------------------- */
  function isSafeHttpUrl(rawUrl) {
    if (!rawUrl) return false;
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (_) {
      return false;
    }
  }

  function loadStoredCertificates() {
    try {
      const raw = localStorage.getItem(CERT_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveStoredCertificates(data) {
    try {
      localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(data));
    } catch (_) {
      // Ignore storage unavailability
    }
  }

  function initCertificates() {
    const slots = Array.from(document.querySelectorAll(".cert-slot"));
    const modal = document.getElementById("cert-modal");
    const modalTitle = document.getElementById("cert-modal-title");
    const modalClose = document.getElementById("cert-modal-close");
    const modalCancel = document.getElementById("cert-cancel-btn");
    const certClearBtn = document.getElementById("cert-clear-btn");
    const certForm = document.getElementById("cert-form");

    const slotInput = document.getElementById("cert-slot-input");
    const titleInput = document.getElementById("cert-title-input");
    const issuerInput = document.getElementById("cert-issuer-input");
    const dateInput = document.getElementById("cert-date-input");
    const urlInput = document.getElementById("cert-url-input");

    let certData = loadStoredCertificates();
    let lastFocusedBtn = null;

    function renderSlot(slotEl) {
      const slotId = slotEl.getAttribute("data-slot");
      const entry = certData[slotId];

      const statusEl = slotEl.querySelector("[data-cert-status]");
      const titleEl = slotEl.querySelector("[data-cert-title]");
      const issuerEl = slotEl.querySelector("[data-cert-issuer]");
      const dateEl = slotEl.querySelector("[data-cert-date]");
      const linkWrapEl = slotEl.querySelector("[data-cert-link-wrap]");

      if (entry && entry.title) {
        slotEl.classList.add("is-filled");
        if (statusEl) statusEl.textContent = "Preview Active";
        if (titleEl) titleEl.textContent = entry.title;
        if (issuerEl) issuerEl.textContent = entry.issuer || "—";
        if (dateEl) dateEl.textContent = entry.date || "—";

        if (linkWrapEl) {
          linkWrapEl.textContent = "";
          if (isSafeHttpUrl(entry.url)) {
            const anchor = document.createElement("a");
            anchor.href = entry.url;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
            anchor.className = "cert-link";
            anchor.textContent = "View Credential";
            linkWrapEl.appendChild(anchor);
          } else {
            const span = document.createElement("span");
            span.className = "cert-link-placeholder";
            span.textContent = "No credential URL provided";
            linkWrapEl.appendChild(span);
          }
        }
      } else {
        slotEl.classList.remove("is-filled");
        if (statusEl) statusEl.textContent = "Available Slot";
        if (titleEl) titleEl.textContent = "Certificate Title Placeholder";
        if (issuerEl) issuerEl.textContent = "— To be added —";
        if (dateEl) dateEl.textContent = "— YYYY-MM —";

        if (linkWrapEl) {
          linkWrapEl.textContent = "";
          const span = document.createElement("span");
          span.className = "cert-link-placeholder";
          span.textContent = "Pending credential URL";
          linkWrapEl.appendChild(span);
        }
      }
    }

    function renderAllSlots() {
      slots.forEach(renderSlot);
    }

    function openModal(slotId, triggerBtn) {
      if (!modal) return;
      lastFocusedBtn = triggerBtn || null;
      const existing = certData[slotId] || {};

      if (modalTitle) {
        modalTitle.textContent = `Customize Certificate 0${slotId}`;
      }
      if (slotInput) slotInput.value = slotId;
      if (titleInput) titleInput.value = existing.title || "";
      if (issuerInput) issuerInput.value = existing.issuer || "";
      if (dateInput) dateInput.value = existing.date || "";
      if (urlInput) urlInput.value = existing.url || "";

      modal.hidden = false;
      if (titleInput) titleInput.focus();
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      if (lastFocusedBtn && typeof lastFocusedBtn.focus === "function") {
        lastFocusedBtn.focus();
      }
    }

    slots.forEach((slotEl) => {
      const btn = slotEl.querySelector(".cert-edit-btn");
      if (btn) {
        btn.addEventListener("click", () => {
          const slotId = slotEl.getAttribute("data-slot");
          openModal(slotId, btn);
        });
      }
    });

    if (certForm) {
      certForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const slotId = slotInput ? slotInput.value : "1";
        const title = titleInput ? titleInput.value.trim() : "";
        const issuer = issuerInput ? issuerInput.value.trim() : "";
        const date = dateInput ? dateInput.value.trim() : "";
        const url = urlInput ? urlInput.value.trim() : "";

        if (!title || !issuer) return;

        certData[slotId] = { title, issuer, date, url };
        saveStoredCertificates(certData);
        renderAllSlots();
        closeModal();
      });
    }

    if (certClearBtn) {
      certClearBtn.addEventListener("click", () => {
        const slotId = slotInput ? slotInput.value : "1";
        delete certData[slotId];
        saveStoredCertificates(certData);
        renderAllSlots();
        closeModal();
      });
    }

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalCancel) modalCancel.addEventListener("click", closeModal);

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          closeModal();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModal();
        closeMobileMenu();
      }
    });

    renderAllSlots();
  }

  /* --------------------------------------------------------------------------
   * 7. Print & Back to Top Actions
   * ----------------------------------------------------------------------- */
  function initPrint() {
    printButtons.forEach((btn) => {
      btn.addEventListener("click", () => window.print());
    });
  }

  function initBackToTop() {
    const backToTopBtn = document.querySelector(".back-to-top");
    if (!backToTopBtn) return;

    backToTopBtn.addEventListener("click", (event) => {
      event.preventDefault();
      const reduceMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    });
  }

  initTheme();
  initObservers();
  initMobileMenu();
  initCourseworkDrawer();
  initSkills();
  initCertificates();
  initPrint();
  initBackToTop();
});
