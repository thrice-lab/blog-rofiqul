import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

const essays = [
  {
    icon: "📜",
    category: "প্রবন্ধ",
    date: "২০২৫",
    title: "পরিবর্তনের সময়ে ধারণার শক্তি",
    description:
      "চিন্তাশীল লেখা ও গল্প বলা কীভাবে সংস্কৃতিকে প্রভাবিত করতে পারে এবং নতুন দৃষ্টিভঙ্গি খুলে দিতে পারে।",
  },
  {
    icon: "🕊️",
    category: "ভাবনা",
    date: "২০২৫",
    title: "জটিল আখ্যান বোঝা",
    description:
      "স্তরযুক্ত গল্প কীভাবে সামাজিক ও ঐতিহাসিক চ্যালেঞ্জ বুঝতে সাহায্য করে তার দিকে এক নজর।",
  },
  {
    icon: "🌾",
    category: "কৃষি ও সমাজ",
    date: "২০২৪",
    title: "মাটি, মানুষ ও সম্প্রদায়",
    description:
      "কৃষির সঙ্গে যুক্ত মানুষের জীবন, পরিশ্রম ও আশা নিয়ে ভাবনা এবং বাস্তব পর্যবেক্ষণ।",
  },
  {
    icon: "🌍",
    category: "প্রবন্ধ",
    date: "২০২৪",
    title: "সম্প্রদায়ে পৌঁছানো গল্প",
    description:
      "লেখা কীভাবে সচেতনতা এবং গঠনমূলক সংলাপের হাতিয়ার হয়ে উঠতে পারে দৈনন্দিন জীবনে।",
  },
  {
    icon: "💡",
    category: "ভাবনা",
    date: "২০২৩",
    title: "সহজ ভাষায় বড় প্রশ্ন",
    description:
      "জটিল বিষয়কে সাধারণ পাঠকের কাছে পৌঁছে দেওয়ার প্রয়োজনীয়তা ও ভাষার ভূমিকা নিয়ে আলোচনা।",
  },
  {
    icon: "📖",
    category: "পাঠচিন্তা",
    date: "২০২৩",
    title: "পড়ার অভ্যাস ও আগামী দিন",
    description:
      "নিয়মিত পাঠ কীভাবে চিন্তার গভীরতা বাড়ায় এবং সমাজের সঙ্গে সংযোগ রাখতে সাহায্য করে।",
  },
];

export default function EssaysPage() {
  return (
    <>
      <PageHero
        label="লেখা ও ভাবনা"
        title="প্রবন্ধ ও ভাবনা"
        description="সমাজ, কৃষি, সংস্কৃতি ও মানুষের অভিজ্ঞতা নিয়ে রচিত প্রবন্ধ ও চিন্তার সংগ্রহ।"
      />

      <section className="section">
        <p className="section-label">আর্কাইভ</p>
        <h2 className="section-title">সাম্প্রতিক লেখা</h2>
        <div className="articles-grid">
          {essays.map((essay) => (
            <article className="article-card" key={essay.title}>
              <div className="article-img">{essay.icon}</div>
              <div className="article-body">
                <div className="article-meta">
                  <span>{essay.category}</span>
                  <span>•</span>
                  <span>{essay.date}</span>
                </div>
                <h3>{essay.title}</h3>
                <p>{essay.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}
