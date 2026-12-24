import Link from "next/link";
import { site } from "@/data/site";

const compilations = [
  {
    icon: "📖",
    title: "চিার মুক্তাঙ্গনে কুরআন",
    description: "দার্শনিক, বৈজ্ঞানিক ও মুক্তচিন্তামূলক সংকলন",
    background: "linear-gradient(135deg,#0f4c3a,#1a7a4c)",
  },
  {
    icon: "✨",
    title: "সৃষ্টিতেই স্রষ্টা, বাইরে নয়",
    description: "সমগ্র অস্তিত্বের স্বরূপ ও স্রষ্টার ধারণা",
    background: "linear-gradient(135deg,#1a3a2a,#2d5a45)",
  },
  {
    icon: "🕊️",
    title: "আচারসিদ্ধ ধর্ম, সাম্প্রদায়িকতা এবং বিপন্ন মানবিকতা",
    description: "",
    background: "linear-gradient(135deg,#2a1a3a,#4a2d5a)",
  },
  {
    icon: "⚖️",
    title: "মুসলমানদের হাতে আল্লাহ, নবী-রাসুল ও কুরআন অবমাননা",
    description: "",
    background: "linear-gradient(135deg,#3a1a1a,#5a2d2d)",
  },
  {
    icon: "💭",
    title: "নাস্তিকতার অবৈতনিক অনুঘটক",
    description: "ধর্ম, সমাজ, মানবতা ও যৌক্তিকতার টানাপোড়েন",
    background: "linear-gradient(135deg,#3d2e0b,#6b5218)",
  },
  {
    icon: "🌾",
    title: "কর্মফল: জীবনের অব্যর্থ বিচারক",
    description: "",
    background: "linear-gradient(135deg,#0b3d2e,#1a5c43)",
  },
];

const selectedEssays = [
  {
    icon: "⚖️",
    title: "বিজ্ঞান বনাম ধর্ম: আসলেই কি কোনো বিরোধ আছে?",
    background: "linear-gradient(135deg,#0f4c3a,#1a7a4c)",
  },
  {
    icon: "🌱",
    title: "পদ্ধতিগতভাবে সমাজে কল্যাণকর চিন্তার প্রতিফলন ঘটার উপায়",
    background: "linear-gradient(135deg,#1a3a2a,#2d5a45)",
  },
  {
    icon: "💨",
    title: "অসম প্রতিযোগিতা ও তুলনার বিষবাষ্প",
    background: "linear-gradient(135deg,#2a1a3a,#4a2d5a)",
  },
  {
    icon: "🧠",
    title: "মুক্তচিন্তা ও অন্ধ আনুগত্য: মননশীলতার সংকট ও উত্তরণ",
    background: "linear-gradient(135deg,#3a1a1a,#5a2d2d)",
  },
  {
    icon: "🔬",
    title: "নাস্তিকতা: জ্ঞানের বিবর্তন ও সত্য সন্ধানের জৈবিক-মনস্তাত্ত্বিক প্রক্রিয়া",
    background: "linear-gradient(135deg,#3d2e0b,#6b5218)",
  },
  {
    icon: "🕊️",
    title: "ধারণাগত বিশ্বাস বনাম কার্যে পরিণত বিশ্বাস",
    background: "linear-gradient(135deg,#0b3d2e,#1a5c43)",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-art hero-art-left" aria-hidden="true">
          <svg
            viewBox="0 0 240 210"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="26" y="150" width="188" height="26" rx="5" />
            <path d="M48 150v26" opacity="0.5" />
            <path d="M192 156h12M192 160h12M192 164h12" opacity="0.5" />
            <g transform="rotate(-2 120 128)">
              <rect x="40" y="124" width="164" height="26" rx="5" />
              <path d="M60 124v26" opacity="0.5" />
              <path d="M176 130h12M176 134h12M176 138h12" opacity="0.5" />
            </g>
            <g transform="rotate(1.5 120 98)">
              <rect x="52" y="92" width="144" height="30" rx="5" />
              <path d="M70 92v30" opacity="0.5" />
              <path d="M94 102h64M94 110h44" opacity="0.6" />
            </g>
            <path d="M178 92h28v36a6 6 0 0 1-6 6h-16a6 6 0 0 1-6-6z" />
            <path d="M185 92V82h14v10" />
            <path d="M184 126h16" opacity="0.5" />
            <path d="M190 82C176 64 168 44 172 24c20 6 34 24 34 44-6 6-10 10-16 14z" />
            <path d="M190 82c-8-12-14-24-16-40" opacity="0.6" />
            <path
              d="M40 54l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"
              opacity="0.7"
            />
            <circle cx="70" cy="36" r="3" opacity="0.6" />
            <circle cx="32" cy="106" r="2.5" opacity="0.5" />
          </svg>
        </div>

        <div className="hero-art hero-art-right" aria-hidden="true">
          <svg
            viewBox="0 0 240 210"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M120 160c-18-10-42-14-66-12v-72c24-2 48 2 66 12 18-10 42-14 66-12v72c-24-2-48 2-66 12z" />
            <path d="M120 88v72" />
            <path d="M70 96c14 0 26 3 36 8M70 112c14 0 26 3 36 8M70 128c14 0 26 3 36 8" opacity="0.55" />
            <path d="M170 96c-14 0-26 3-36 8M170 112c-14 0-26 3-36 8M170 128c-14 0-26 3-36 8" opacity="0.55" />
            <g transform="rotate(-32 150 118)">
              <rect x="92" y="112" width="80" height="12" rx="3" />
              <path d="M172 112l16 6-16 6z" />
              <path d="M104 112v12" opacity="0.5" />
            </g>
            <path d="M196 62c14-8 26-6 34 2-10 10-22 12-34 6z" opacity="0.7" />
            <path d="M198 66c10 0 20 2 30 8" opacity="0.4" />
            <path d="M34 66c-8-10-6-22 2-30 10 8 12 20 6 30z" opacity="0.6" />
            <path
              d="M60 150l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"
              opacity="0.6"
            />
            <circle cx="210" cy="132" r="3" opacity="0.5" />
          </svg>
        </div>

        <div className="hero-content">
          <p className="hero-eyebrow">আগামীর চিন্তাধারা</p>
          <h1>{site.name}</h1>
          <p className="hero-sub">{site.tagline}</p>
          <div className="hero-actions">
            <Link href="/about" className="btn btn-primary">
              সংকলক পরিচিতি
            </Link>
          </div>
        </div>
      </section>

      <div className="intro-wrap">
        <div className="intro-card">
          <p>
            ধর্মীয় মুক্তচিন্তা প্রচারের একটি জায়গায় স্বাগতম...
          </p>
          <h2>মুক্তচিন্তার ধর্মীয় বই ও প্রবন্ধ আবিষ্কার করুন</h2>
        </div>
      </div>

      <section className="section">
        <div className="author-intro">
          <p className="author-lead">
            মুক্তচিন্তা, যুক্তি ও সত্যানুসন্ধানের এক অনন্য সংকলন।
          </p>
          <p>
            আমি কৃষিবিদ মোহাম্মদ রফিকুল ইসলাম, একজন মুক্তচিন্তক, সত্যসন্ধানী ও
            সংকলক। সমাজ, দর্শন, মানবতা ও সমকালীন বাস্তবতার বিচিত্র এবং গভীর
            ভাবনাগুলোকে একসূত্রে গেঁথে পাঠকদের সামনে তুলে ধরাই আমার মূল প্রয়াস।
          </p>
          <h2>সংক্ষিপ্ত সংকলক পরিচিতি</h2>
          <p>
            বাংলাদেশ কৃষি বিশ্ববিদ্যালয় (বাকৃবি) থেকে স্নাতকোত্তর সম্পন্ন করার
            পর দেশ ও বিদেশের স্বনামধন্য উন্নয়ন সংস্থায় বিশেষত কেয়ার বাংলাদেশ,
            ব্র্যাক আফগানিস্থান ও ওয়ার্ল্ড ভিশন বাংলাদেশের সাথে দীর্ঘদিন তৃণমূল
            মানুষের জন্য কাজ করার অভিজ্ঞতা আমার দৃষ্টিভঙ্গিকে সমৃদ্ধ করেছে।
            পেশাগত দায়িত্ব থেকে অব্যাহতি নেওয়ার পর আমি সমাজ, দর্শন ও মানবিক
            মূল্যবোধ নিয়ে মুক্তচিন্তা, গবেষণা এবং সংকলনের কাজ করছি।
          </p>
          <Link href="/about" className="link-arrow">
            বিস্তারিত পড়ুন →
          </Link>
        </div>
      </section>

      <section className="section">
        <p className="section-label">সংকলন</p>
        <h2 className="section-title">উল্লেখযোগ্য সংকলিত গ্রন্থসমূহ</h2>
        <div className="articles-grid">
          {compilations.map((item) => (
            <article className="article-card" key={item.title}>
              <div
                className="article-img"
                style={{ background: item.background }}
              >
                {item.icon}
              </div>
              <div className="article-body">
                <h3>{item.title}</h3>
                {item.description && <p>{item.description}</p>}
              </div>
            </article>
          ))}
        </div>
        <div className="section-more">
          <Link href="/books" className="link-arrow">
            বিস্তারিত পড়ুন →
          </Link>
        </div>
      </section>

      <section className="section">
        <p className="section-label">লেখা ও ভাবনা</p>
        <h2 className="section-title">নির্বাচিত প্রবন্ধ ও ভাবনা</h2>
        <div className="articles-grid">
          {selectedEssays.map((essay) => (
            <article className="article-card" key={essay.title}>
              <div
                className="article-img"
                style={{ background: essay.background }}
              >
                {essay.icon}
              </div>
              <div className="article-body">
                <h3>{essay.title}</h3>
              </div>
            </article>
          ))}
        </div>
        <div className="section-more">
          <Link href="/essays" className="link-arrow">
            বিস্তারিত পড়ুন →
          </Link>
        </div>
      </section>

      <section className="quote-section">
        <div className="quote-inner">
          <p className="quote-mark">“</p>
          <h2>সংকলকের বাণী</h2>
          <blockquote>
            একটি ভালো সংকলন কেবল কিছু লেখার সমষ্টি নয়, বরং এটি একটি নির্দিষ্ট
            সময়ের চিন্তার দলিল যার মাধ্যমে পাঠকের সামনে এমন কিছু উপাদান তুলে ধরা
            হয়, যা তাঁদের নতুন করে ভাবতে শেখাবে এবং প্রশ্ন করতে উদ্বুদ্ধ করবে
          </blockquote>
          <p className="quote-author">- {site.name}</p>
        </div>
      </section>
    </>
  );
}
