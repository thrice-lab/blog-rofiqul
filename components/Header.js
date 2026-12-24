"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, searchItems, site } from "@/data/site";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const mobileNav = [
  {
    key: "nav_home",
    label: "হোম",
    href: "/",
    icon: (
      <svg {...iconProps}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
        <path d="M10 21v-6h4v6" />
      </svg>
    ),
  },
  {
    key: "nav_about",
    label: "পরিচিতি",
    href: "/about",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
      </svg>
    ),
  },
  {
    key: "nav_articles",
    label: "গ্রন্থসমূহ",
    href: "/books",
    icon: (
      <svg {...iconProps}>
        <path d="M12 6.5C10 5 7 4.5 4 5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z" />
        <path d="M12 6.5V20.5" />
      </svg>
    ),
  },
  {
    key: "nav_movies",
    label: "প্রবন্ধ",
    href: "/essays",
    icon: (
      <svg {...iconProps}>
        <path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 3 21l.5-4.5z" />
        <path d="m15 5 4 4" />
      </svg>
    ),
  },
  {
    key: "nav_multimedia",
    label: "মাল্টিমিডিয়া",
    href: "/multimedia",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m10 9 5 3-5 3z" />
      </svg>
    ),
  },
  {
    key: "nav_contact",
    label: "যোগাযোগ",
    href: "/contact",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.5 7.5 8.5 5.5 8.5-5.5" />
      </svg>
    ),
  },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const toggleTheme = () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (error) {
      void error;
    }
  };

  const closeOverlays = () => {
    setMenuOpen(false);
    setSearchOpen(false);
    setQuery("");
  };

  const results = query.trim()
    ? searchItems.filter(
        (item) =>
          item.title.includes(query.trim()) || item.subtitle.includes(query.trim())
      )
    : searchItems;

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link href="/" className="logo" onClick={closeOverlays}>
            {site.name}
          </Link>

          <nav className="nav" aria-label="প্রধান নেভিগেশন">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={pathname === item.href ? "active" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="লাইট ও ডার্ক মোড পরিবর্তন করুন"
              title="লাইট ও ডার্ক মোড পরিবর্তন করুন"
            >
              <span className="theme-moon">🌙</span>
              <span className="theme-sun">☀️</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="অনুসন্ধান"
              title="অনুসন্ধান"
            >
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="মোবাইল নেভিগেশন">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={pathname === item.href ? "active" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <nav className="mobile-bar" aria-label="মোবাইল নেভিগেশন">
        {mobileNav.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={pathname === item.href ? "active" : undefined}
          >
            <span className="mobile-bar-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {searchOpen && (
        <div
          className="search-overlay"
          onClick={() => setSearchOpen(false)}
          role="presentation"
        >
          <div
            className="search-panel"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-label="অনুসন্ধান"
          >
            <div className="search-row">
              <svg
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="গ্রন্থ, প্রবন্ধ বা পৃষ্ঠা খুঁজুন..."
                aria-label="অনুসন্ধান করুন"
              />
              <button
                type="button"
                className="search-close"
                onClick={() => setSearchOpen(false)}
                aria-label="বন্ধ করুন"
              >
                ✕
              </button>
            </div>
            {results.length > 0 ? (
              <ul className="search-results">
                {results.map((item, index) => (
                  <li key={`${item.href}-${index}`}>
                    <Link href={item.href} onClick={closeOverlays}>
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="search-empty">কোনো ফলাফল পাওয়া যায়নি।</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
