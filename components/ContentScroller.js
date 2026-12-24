"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function ContentScroller({ items }) {
  const scrollerRef = useRef(null);
  const itemWidthRef = useRef(228);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [activePage, setActivePage] = useState(0);

  const numDots = Math.max(1, Math.ceil(items.length / 3));

  const updateUI = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    const left = scroller.scrollLeft;
    const start = left <= 8;
    const end = left >= maxScroll - 8;
    setAtStart(start);
    setAtEnd(end);

    const page = Math.min(
      Math.max(0, Math.round(left / (itemWidthRef.current * 3))),
      numDots - 1
    );
    setActivePage(page);
  }, [numDots]);

  useEffect(() => {
    const measure = () => {
      const first = scrollerRef.current?.querySelector(".content-item");
      itemWidthRef.current = first ? first.offsetWidth + 28 : 228;
      updateUI();
    };
    measure();
    const timer = setTimeout(measure, 50);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", measure);
    };
  }, [updateUI]);

  const scrollByItems = (count) => {
    scrollerRef.current?.scrollBy({
      left: count * itemWidthRef.current,
      behavior: "smooth",
    });
  };

  const scrollToPage = (index) => {
    scrollerRef.current?.scrollTo({
      left: index * itemWidthRef.current * 3,
      behavior: "smooth",
    });
  };

  return (
    <div className="scroller-wrap">
      <div className="scroller-header">
        <div>
          <p className="section-label">নির্বাচিত কাজ</p>
          <h2 className="section-title">গ্রন্থ ও চিন্তাধারা</h2>
        </div>
        <div className="scroller-nav">
          <button
            type="button"
            className="scroll-btn"
            onClick={() => scrollByItems(-2)}
            disabled={atStart}
            aria-label="পূর্ববর্তী"
          >
            <svg viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="scroll-btn"
            onClick={() => scrollByItems(2)}
            disabled={atEnd}
            aria-label="পরবর্তী"
          >
            <svg viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`scroller-viewport${atStart ? " at-start" : ""}${atEnd ? " at-end" : ""}`}
      >
        <div
          className="content-scroller"
          ref={scrollerRef}
          onScroll={updateUI}
        >
          {items.map((item, index) => (
            <div className="content-item" key={`${item.title}-${index}`}>
              <div className="content-thumb">
                <div className="content-badge">{item.badge}</div>
                <div
                  className="content-thumb-inner"
                  style={{ background: item.background }}
                >
                  {item.cover}
                </div>
              </div>
              <h4>{item.title}</h4>
              <span>{item.type}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="scroller-dots">
        {Array.from({ length: numDots }, (_, index) => (
          <button
            key={index}
            type="button"
            className={`scroller-dot${activePage === index ? " active" : ""}`}
            onClick={() => scrollToPage(index)}
            aria-label={`পৃষ্ঠা ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
