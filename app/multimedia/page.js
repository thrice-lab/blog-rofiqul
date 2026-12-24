"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

const tabs = [
  {
    id: "ছবি",
    items: [
      {
        icon: "🌾",
        gradient: "linear-gradient(135deg,#0f4c3a,#1a7a4c)",
        title: "মাঠের দৃশ্য",
        description: "কৃষিজমি ও গ্রামীণ প্রকৃতির ছবি সংগ্রহ",
      },
      {
        icon: "🏡",
        gradient: "linear-gradient(135deg,#2a1a3a,#4a2d5a)",
        title: "গ্রামের চিত্র",
        description: "বাড়ি, পথ ও দৈনন্দিন জীবনের স্মৃতি",
      },
      {
        icon: "📚",
        gradient: "linear-gradient(135deg,#3d2e0b,#6b5218)",
        title: "গ্রন্থ ও স্কেচ",
        description: "সংকলন ও প্রকাশনার সঙ্গে যুক্ত চিত্র",
      },
    ],
  },
  {
    id: "ভিডিও",
    items: [
      {
        icon: "🎥",
        gradient: "linear-gradient(135deg,#0b3d2e,#1a5c43)",
        title: "আলোচনা ও সাক্ষাৎকার",
        description: "বিষয়ভিত্তিক কথোপকথনের ভিডিও সংগ্রহ",
      },
      {
        icon: "🎬",
        gradient: "linear-gradient(135deg,#1a2a4a,#2d3d6a)",
        title: "ডকুমেন্টারি খণ্ড",
        description: "মাটি, মানুষ ও সমাজ নিয়ে দৃশ্যমান উপস্থাপনা",
      },
      {
        icon: "📽️",
        gradient: "linear-gradient(135deg,#4a2a1a,#6a3d2d)",
        title: "আয়োজন ও অনুষ্ঠান",
        description: "পাঠচক্র ও প্রকাশনা অনুষ্ঠানের রেকর্ডিং",
      },
    ],
  },
  {
    id: "অডিও",
    items: [
      {
        icon: "🎙️",
        gradient: "linear-gradient(135deg,#2a3a1a,#4a5a2d)",
        title: "পাঠ ও আবৃত্তি",
        description: "নির্বাচিত প্রবন্ধের পাঠ",
      },
      {
        icon: "🎧",
        gradient: "linear-gradient(135deg,#3a1a1a,#5a2d2d)",
        title: "ভাবনার রেকর্ডিং",
        description: "সংক্ষিপ্ত ভাবনা ও মন্তব্যের ধারণ",
      },
      {
        icon: "🔊",
        gradient: "linear-gradient(135deg,#0f4c3a,#2d5a45)",
        title: "আলোচনার অডিও",
        description: "বিষয়ভিত্তিক কথার সংরক্ষিত অংশ",
      },
    ],
  },
];

export default function MultimediaPage() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const current = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <>
      <PageHero
        label="মাধ্যম"
        title="মাল্টিমিডিয়া"
        description="ছবি, ভিডিও ও অডিওর মাধ্যমে সংরক্ষিত দৃশ্য, স্মৃতি ও আলোচনা।"
      />

      <section className="section">
        <p className="section-label">সংগ্রহ</p>
        <h2 className="section-title">দৃশ্য ও শব্দের ভান্ডার</h2>
        <div className="media-tabs" role="tablist" aria-label="মাল্টিমিডিয়া ধরন">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`media-tab${activeTab === tab.id ? " active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.id}
            </button>
          ))}
        </div>
        <div className="media-grid">
          {current.items.map((item) => (
            <article className="media-card" key={item.title}>
              <div className="media-visual" style={{ background: item.gradient }}>
                {item.icon}
              </div>
              <div className="media-meta">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
