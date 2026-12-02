import { useEffect, useState } from "react";
import Today from "./pages/Today.jsx";
import Routine from "./pages/Routine.jsx";
import Diet from "./pages/Diet.jsx";
import Exercise from "./pages/Exercise.jsx";
import Todos from "./pages/Todos.jsx";
import Trackers from "./pages/Trackers.jsx";
import Money from "./pages/Money.jsx";
import Budget from "./pages/Budget.jsx";
import Investments from "./pages/Investments.jsx";

const SECTIONS = {
  Today,
  Routine,
  Diet,
  Exercise,
  "To-do": Todos,
  Trackers,
  Money,
  Budget,
  Investments,
};

const GROUPS = [
  ["Life", ["Today", "Routine", "Diet", "Exercise", "To-do", "Trackers"]],
  ["Money", ["Money", "Budget", "Investments"]],
];

// Primary tabs pinned to the mobile bottom bar; remaining items live in the "More" sheet
const MOBILE_PRIMARY = ["Today", "Routine", "To-do", "Money"];

function NavIcon({ name }) {
  const props = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  switch (name) {
    case "Today":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <circle cx="12" cy="15" r="1.5" fill="currentColor" />
        </svg>
      );
    case "Routine":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 14" />
        </svg>
      );
    case "Diet":
      return (
        <svg {...props}>
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      );
    case "Exercise":
      return (
        <svg {...props}>
          <path d="M6.5 6.5h11v11h-11z" opacity="0" />
          <path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12" />
        </svg>
      );
    case "To-do":
      return (
        <svg {...props}>
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case "Trackers":
      return (
        <svg {...props}>
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case "Money":
      return (
        <svg {...props}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      );
    case "Budget":
      return (
        <svg {...props}>
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
          <path d="M22 12A10 10 0 0 0 12 2v10z" />
        </svg>
      );
    case "Investments":
      return (
        <svg {...props}>
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <circle cx="19" cy="12" r="1.5" fill="currentColor" />
          <circle cx="5" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export default function App() {
  const initial = decodeURIComponent(location.hash.slice(1));
  const [section, setSection] = useState(SECTIONS[initial] ? initial : "Today");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    history.replaceState(null, "", "#" + encodeURIComponent(section));
  }, [section]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Close mobile drawer when switching sections or pressing Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navigate = (name) => {
    setSection(name);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const Page = SECTIONS[section];
  const isOverflowActive = !MOBILE_PRIMARY.includes(section);

  return (
    <div className="appshell">
      {/* Desktop & Tablet Left Sidebar Menubar */}
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">
          <div className="brandmark" aria-hidden="true">
            L&amp;M
          </div>
          <div className="brandtext">
            <span className="eyebrow">WORKSPACE</span>
            <strong>Life &amp; Money</strong>
          </div>
        </div>

        <nav className="sidenav">
          {GROUPS.map(([groupName, names]) => (
            <div key={groupName} className="sidegroup">
              <small className="grouplabel">{groupName}</small>
              {names.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`navitem ${section === name ? "active" : ""}`}
                  onClick={() => navigate(name)}
                  title={name}
                >
                  <NavIcon name={name} />
                  <span>{name}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidefooter">
          <small>Local single-user build</small>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="workspace">
        {/* Sticky Top App Header */}
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menubtn"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div>
              <span className="eyebrow">LIFE &amp; MONEY</span>
              <h1>{section}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              aria-pressed={theme === "dark"}
            >
              <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
              <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            </button>
            <span className="pill hide-mobile">
              Routine · Diet · Exercise · Money
            </span>
          </div>
        </header>

        <main className="content">
          <Page go={navigate} />
          <footer>
            Development build · single local user · estimates only; not medical
            or financial advice.
          </footer>
        </main>
      </div>

      {/* Mobile Slide-Up App Drawer (All Sections) */}
      {drawerOpen && (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div
            className="drawer-sheet"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="All sections"
          >
            <div className="drawer-handle" />
            <div className="drawer-head">
              <strong>All Sections</strong>
              <button
                type="button"
                className="closebtn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            {GROUPS.map(([groupName, names]) => (
              <div key={groupName} className="drawer-group">
                <small className="grouplabel">{groupName}</small>
                <div className="drawer-grid">
                  {names.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className={`drawer-tile ${section === name ? "active" : ""}`}
                      onClick={() => navigate(name)}
                    >
                      <NavIcon name={name} />
                      <span>{name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Bottom App Tab Bar */}
      <nav className="bottombar" aria-label="Quick navigation">
        {MOBILE_PRIMARY.map((name) => (
          <button
            key={name}
            type="button"
            className={`tabbtn ${section === name ? "active" : ""}`}
            onClick={() => navigate(name)}
          >
            <NavIcon name={name} />
            <span>{name}</span>
          </button>
        ))}
        <button
          type="button"
          className={`tabbtn ${isOverflowActive || drawerOpen ? "active" : ""}`}
          onClick={() => setDrawerOpen((v) => !v)}
        >
          <NavIcon name="More" />
          <span>{isOverflowActive ? section : "More"}</span>
        </button>
      </nav>
    </div>
  );
}
