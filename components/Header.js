"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, searchItems, site } from "@/data/site";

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
