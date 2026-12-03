document.addEventListener("DOMContentLoaded", () => {
  const THEME_STORAGE_KEY = "feup_resume_theme";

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

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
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
   * 6. Print & Back to Top Actions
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
  initPrint();
  initBackToTop();
});
