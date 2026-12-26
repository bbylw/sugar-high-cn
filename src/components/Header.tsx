import { useEffect, useRef, useState } from "react";
import { site } from "../data/content";

const navItems = [
  { label: "演示", href: "#playground" },
  { label: "能力", href: "#capabilities" },
  { label: "语言", href: "#languages" },
  { label: "基准", href: "#benchmarks" },
  { label: "上手", href: "#install" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.classList.add("menu-open");
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    const focusTimer = window.setTimeout(() => {
      panel?.querySelector<HTMLElement>(".mobile-close")?.focus();
    }, 200);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.style.overflow = previous;
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", onKeyDown);
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="announcement">
        <span>SUGAR HIGH {site.version}</span>
        <span className="announcement__dot" aria-hidden="true" />
        <span>ZERO DEPENDENCY</span>
        <span className="announcement__dot" aria-hidden="true" />
        <span>33 LANGUAGES</span>
        <span className="announcement__dot" aria-hidden="true" />
        <span>RETURNS HTML</span>
      </div>
      <div className="shell header-row">
        <a href="#top" className="brand" aria-label="Sugar High 首页">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 34 34" fill="none">
              <path d="M7 8.5h20v17H7z" stroke="currentColor" strokeWidth="1.7" />
              <path
                d="M11 13.5 8 17l3 3.5M23 13.5l3 3.5-3 3.5M19 11l-4 12"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="square"
              />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__name">SUGAR HIGH</span>
            <span className="brand__sub">SYNTAX HIGHLIGHTER</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} className="nav-link">
              <span className="nav-link__index">{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-version" href={site.npm} target="_blank" rel="noreferrer noopener">
            v{site.version}
          </a>
          <a className="header-github" href={site.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a className="button button--small button--ink" href="#install">
            开始使用
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        ref={panelRef}
        className={`mobile-panel ${open ? "mobile-panel--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="站点导航"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-panel__top">
          <span className="mono-label">SUGAR HIGH / MENU</span>
          <button
            type="button"
            className="mobile-close"
            aria-label="关闭菜单"
            onClick={() => setOpen(false)}
          >
            关闭
          </button>
        </div>
        <nav className="mobile-nav" aria-label="移动端导航">
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-panel__footer">
          <a href={site.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={site.npm} target="_blank" rel="noreferrer noopener">
            npm
          </a>
          <a className="button button--accent" href="#install" onClick={() => setOpen(false)}>
            安装 sugar-high
          </a>
        </div>
      </div>
    </header>
  );
}
