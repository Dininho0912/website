import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { Certificates } from "./components/Certificates";
import { Languages } from "./components/Languages";
import { Contacts } from "./components/Contacts";
import { Footer } from "./components/Footer";

const THEME_STORAGE_KEY = "feup_resume_theme";
const SEASON_STORAGE_KEY = "feup_resume_season";
const VALID_SEASONS = new Set(["auto", "spring", "summer", "autumn", "winter"]);

function getMeteorologicalSeason(date = new Date()) {
  const month = date.getMonth();
  if (month >= 2 && month <= 4) return "spring";
  if (month >= 5 && month <= 7) return "summer";
  if (month >= 8 && month <= 10) return "autumn";
  return "winter";
}

function getTimeBasedTheme(date = new Date()) {
  const hour = date.getHours();
  return hour >= 7 && hour < 19 ? "light" : "dark";
}

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch (_) {
    // Ignore storage unavailability
  }
  return null;
}

function getInitialSeason() {
  try {
    const saved = localStorage.getItem(SEASON_STORAGE_KEY);
    if (saved && VALID_SEASONS.has(saved)) {
      return saved;
    }
  } catch (_) {
    // Ignore storage unavailability
  }
  return "auto";
}

function getInitialTheme() {
  return getSavedTheme() ?? getTimeBasedTheme();
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [season, setSeason] = useState(getInitialSeason);
  const [autoSeason, setAutoSeason] = useState(getMeteorologicalSeason);
  const [activeSection, setActiveSection] = useState("about");
  const [scrollProgress, setScrollProgress] = useState(0);

  const resolvedSeason = season === "auto" ? autoSeason : season;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-season", resolvedSeason);
  }, [resolvedSeason]);

  useEffect(() => {
    try {
      localStorage.setItem(SEASON_STORAGE_KEY, season);
    } catch (_) {
      // Ignore storage unavailability
    }
  }, [season]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const now = new Date();
      setAutoSeason(getMeteorologicalSeason(now));
      if (getSavedTheme() === null) {
        setTheme(getTimeBasedTheme(now));
      }
    }, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(pct);
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    const sections = document.querySelectorAll("main section[id]");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.setAttribute("data-revealed", "true"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => spyObserver.observe(sec));

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
    };
  }, []);

  function handleToggleTheme() {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage unavailability
      }
      return next;
    });
  }

  function handlePrint() {
    window.print();
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        scrollProgress={scrollProgress}
        season={season}
        autoSeason={autoSeason}
        onSelectSeason={setSeason}
      />

      <main id="main-content">
        <Hero onPrint={handlePrint} />
        <Education />
        <Skills />
        <Certificates />
        <Languages />
        <Contacts />
      </main>

      <Footer
        season={season}
        autoSeason={autoSeason}
        onSelectSeason={setSeason}
      />
    </>
  );
}
