import Link from "next/link";
import ContentScroller from "@/components/ContentScroller";
import CallToAction from "@/components/CallToAction";
import { site } from "@/data/site";

const features = [
  {
    icon: "👤",
    title: "সংকলক পরিচিতি",
    description:
      "কাজের পেছনের মানুষকে জানুন — পটভূমি, অভিজ্ঞতা এবং প্রতিটি সংকলনের অনুপ্রেরণা।",
    href: "/about",
  },
  {
    icon: "✊",
    title: "সংকলনের উদ্দেশ্য",
    description:
      "জ্ঞান ছড়িয়ে দেওয়া, সচেতনতা তৈরি করা এবং ইতিবাচক সামাজিক আলোচনার সুযোগ করে দেওয়া।",
    href: "/about",
  },
  {
    icon: "📚",
    title: "সৃজনশীল কাজ",
    description:
      "সংকলিত গ্রন্থ, প্রবন্ধ, ভাবনা ও মাল্টিমিডিয়া উপকরণ অন্বেষণ করুন এক জায়গায়।",
    href: "/books",
  },
];

const latestEssays = [
  {
    icon: "📜",
    category: "প্রবন্ধ",
    year: "২০২৫",
    title: "পরিবর্তনের সময়ে ধারণার শক্তি",
    description:
      "চিন্তাশীল লেখা কীভাবে সমাজের দৃষ্টিভঙ্গি বদলাতে এবং নতুন প্রশ্ন তুলতে পারে তার অন্বেষণ।",
  },
  {
    icon: "🕊️",
    category: "ভাবনা",
    year: "২০২৪",
    title: "জটিল আখ্যান বোঝা",
    description:
      "স্তরযুক্ত ঘটনা ও অভিজ্ঞতা কীভাবে সামাজিক ও ঐতিহাসিক প্রসঙ্গ বুঝতে সাহায্য করে।",
  },
  {
    icon: "🌍",
    category: "সমাজ ও কৃষি",
    year: "২০২৪",
    title: "মাটি, মানুষ ও সম্প্রদায়",
    description:
      "গ্রামীণ জীবন ও কৃষির সঙ্গে যুক্ত গল্প কীভাবে সচেতনতা ও গঠনমূলক সংলাপ তৈরি করে।",
  },
];

const featuredWorks = [
  {
    badge: "গ্রন্থ",
    cover: "কৃষি, মাটি\nও মানুষ",
    title: "কৃষি, মাটি ও মানুষ",
    type: "প্রবন্ধসংগ্রহ",
    background: "linear-gradient(160deg,#0b3d2e,#1a5c43)",
  },
  {
    badge: "গ্রন্থ",
    cover: "গ্রামীণ জীবনের\nচিত্র",
    title: "গ্রামীণ জীবনের চিত্র",
    type: "ভাবনা ও অভিজ্ঞতা",
    background: "linear-gradient(160deg,#1a3a2a,#2d5a45)",
  },
  {
    badge: "প্রবন্ধ",
    cover: "পরিবর্তনের\nসময়ে",
    title: "পরিবর্তনের সময়ে ধারণার শক্তি",
    type: "প্রবন্ধ",
    background: "linear-gradient(160deg,#2a1a3a,#4a2d5a)",
  },
  {
    badge: "গ্রন্থ",
    cover: "ইতিহাসের\nছায়ায়",
    title: "ইতিহাসের ছায়ায়",
    type: "ঐতিহাসিক অন্বেষণ",
    background: "linear-gradient(160deg,#3a1a1a,#5a2d2d)",
  },
  {
    badge: "প্রবন্ধ",
    cover: "জটিল আখ্যান\nবোঝা",
    title: "জটিল আখ্যান বোঝা",
    type: "ভাবনা",
    background: "linear-gradient(160deg,#3d2e0b,#6b5218)",
  },
  {
    badge: "মাল্টিমিডিয়া",
    cover: "চিত্র ও\nস্মৃতি",
    title: "চিত্র ও স্মৃতি",
    type: "ছবি সংগ্রহ",
    background: "linear-gradient(160deg,#1a2a4a,#2d3d6a)",
  },
  {
    badge: "গ্রন্থ",
    cover: "সম্প্রদায়ে\nপৌঁছানো গল্প",
    title: "সম্প্রদায়ে পৌঁছানো গল্প",
    type: "সংকলন",
    background: "linear-gradient(160deg,#4a2a1a,#6a3d2d)",
  },
  {
    badge: "প্রবন্ধ",
    cover: "মাটি, মানুষ\nও সম্প্রদায়",
    title: "মাটি, মানুষ ও সম্প্রদায়",
    type: "প্রবন্ধ",
    background: "linear-gradient(160deg,#2a3a1a,#4a5a2d)",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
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
        <p className="section-label">আবিষ্কার</p>
        <h2 className="section-title">সংকলক সম্পর্কে</h2>
        <div className="features">
          {features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <Link href={feature.href} className="link-arrow">
                আরও পড়ুন →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="section-label">আর্কাইভ থেকে</p>
        <h2 className="section-title">সাম্প্রতিক প্রবন্ধ</h2>
        <div className="articles-grid">
          {latestEssays.map((essay) => (
            <article className="article-card" key={essay.title}>
              <div className="article-img">{essay.icon}</div>
              <div className="article-body">
                <div className="article-meta">
                  <span>{essay.category}</span>
                  <span>•</span>
                  <span>{essay.year}</span>
                </div>
                <h3>{essay.title}</h3>
                <p>{essay.description}</p>
                <Link href="/essays" className="link-arrow">
                  প্রবন্ধ পড়ুন →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section">
          <ContentScroller items={featuredWorks} />
        </div>
      </section>

      <CallToAction />
    </>
  );
}
