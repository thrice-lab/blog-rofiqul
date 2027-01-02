import PageHero from "@/components/PageHero";

// To add an image, set the image path in the item, for example:
// image: "/media/video-1.jpg"
// Use the existing files in /public (for example "/media/logo.jpeg") or add new files to /public.
const sections = [
  {
    label: "ভিডিও",
    title: "ভিডিও ও আলোচনা",
    items: [
      {
        icon: "🎬",
        gradient: "linear-gradient(135deg,#0b3d2e,#1a5c43)",
        image: null,
        title: "গ্রন্থ পরিচিতি ও পাঠ-পর্যালোচনা",
        description:
          "সংকলিত বইগুলির মূল বিষয়বস্তু নিয়ে সংক্ষিপ্ত আলোচনার ভিডিও ক্লিপ।",
      },
      {
        icon: "🗣️",
        gradient: "linear-gradient(135deg,#1a2a4a,#2d3d6a)",
        image: null,
        title: "মুক্তচিন্তা ও সমকালীন ভাবনা",
        description:
          "সমাজ, দর্শন ও মানবিক মূল্যবোধ নিয়ে একক বক্তব্যের ভিডিও ক্লিপ।",
      },
      {
        icon: "🎤",
        gradient: "linear-gradient(135deg,#4a2a1a,#6a3d2d)",
        image: null,
        title: "সেমিনার ও মতবিনিময় সভা",
        description:
          "সাহিত্য আড্ডা, বইমেলা বা আলোচনা সভায় অংশগ্রহণের ভিডিও ক্লিপ।",
      },
    ],
  },
  {
    label: "আলোকচিত্র",
    title: "আলোকচিত্র গ্যালারি",
    items: [
      {
        icon: "📚",
        gradient: "linear-gradient(135deg,#3d2e0b,#6b5218)",
        image: null,
        title: "বই ও প্রকাশনা",
        description:
          "বইয়ের প্রচ্ছদ, মোড়ক উন্মোচন অনুষ্ঠান এবং পাঠকদের সাথে তোলা মুহূর্তের ছবি।",
      },
      {
        icon: "🏢",
        gradient: "linear-gradient(135deg,#0f4c3a,#1a7a4c)",
        image: null,
        title: "কর্মজীবন ও মাঠ পর্যায়ের অভিজ্ঞতা",
        description:
          "দেশ ও বিদেশের উন্নয়নমূলক সংস্থার সাথে কাজ করার সময়ের নির্বাচিত স্থিরচিত্র।",
      },
      {
        icon: "🏞️",
        gradient: "linear-gradient(135deg,#2a1a3a,#4a2d5a)",
        image: null,
        title: "প্রকৃতি ও ভ্রমণ",
        description:
          "ভ্রমণ করা বিভিন্ন ঐতিহাসিক ও প্রাকৃতিক স্থানের নির্বাচিত স্থিরচিত্র।",
      },
    ],
  },
  {
    label: "শব্দ",
    title: "অডিও ও পডকাস্ট",
    items: [
      {
        icon: "🎧",
        gradient: "linear-gradient(135deg,#2a3a1a,#4a5a2d)",
        image: null,
        title: "প্রবন্ধ পাঠ",
        description:
          "যারা পড়ার চেয়ে শুনতে বেশি পছন্দ করেন, তাদের জন্য নির্বাচিত প্রবন্ধের অডিও সংস্করণ।",
      },
      {
        icon: "📖",
        gradient: "linear-gradient(135deg,#3a1a1a,#5a2d2d)",
        image: null,
        title: "বইয়ের সারসংক্ষেপ",
        description:
          "ব্যস্ত পাঠকদের জন্য বইগুলির মূল অধ্যায়ের সংক্ষিপ্ত অডিও উপস্থাপনা।",
      },
    ],
  },
];

// Add quote cards here, for example:
// { text: "উদ্ধৃতির কথা", image: null }
const quoteCards = [];

export default function MultimediaPage() {
  return (
    <>
      <PageHero
        label="মাধ্যম"
        title="মাল্টিমিডিয়া"
        note="মুক্তচিন্তা, সত্যানুসন্ধান, বই প্রকাশনা এবং মাঠ পর্যায়ের কর্মজীবনের নির্বাচিত আলোকচিত্র, ভিডিও আলোচনা ও অডিও সংকলনসমূহ"
      />

      {sections.map((section) => (
        <section className="section" key={section.title}>
          <p className="section-label">{section.label}</p>
          <h2 className="section-title">{section.title}</h2>
          <div className="media-grid">
            {section.items.map((item) => (
              <article className="media-card" key={item.title}>
                <div
                  className="media-visual"
                  style={{ background: item.gradient }}
                >
                  {item.image ? (
                    <img className="media-img" src={item.image} alt={item.title} />
                  ) : (
                    item.icon
                  )}
                </div>
                <div className="media-meta">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="section">
        <p className="section-label">উদ্ধৃতি</p>
        <h2 className="section-title">উদ্ধৃতি কার্ড</h2>
        <p className="section-intro">
          বই ও প্রবন্ধ থেকে নেওয়া গুরুত্বপূর্ণ উক্তির দৃষ্টিনন্দন গ্রাফিক কার্ড, যা
          পাঠকরা সহজেই সোশ্যাল মিডিয়ায় শেয়ার করতে পারবেন।
        </p>
        <div className="quote-card-grid">
          {quoteCards.length > 0 ? (
            quoteCards.map((card, index) => (
              <article className="quote-card" key={index}>
                {card.image ? (
                  <img className="media-img" src={card.image} alt={card.text || "উদ্ধৃতি কার্ড"} />
                ) : (
                  <blockquote>{card.text}</blockquote>
                )}
              </article>
            ))
          ) : (
            <>
              <div className="quote-card quote-card--empty">শীঘ্রই যুক্ত হচ্ছে</div>
              <div className="quote-card quote-card--empty">শীঘ্রই যুক্ত হচ্ছে</div>
              <div className="quote-card quote-card--empty">শীঘ্রই যুক্ত হচ্ছে</div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
