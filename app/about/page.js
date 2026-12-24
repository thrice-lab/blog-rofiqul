import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";
import { site } from "@/data/site";

const pillars = [
  {
    icon: "🌱",
    title: "পটভূমি ও দৃষ্টিভঙ্গি",
    description:
      "কৃষি, পরিবেশ ও সমাজের বাস্তব অভিজ্ঞতা থেকে জন্ম নেওয়া চিন্তাধারা; সাধারণ মানুষের জীবনের সঙ্গে যুক্ত করে লেখার চেষ্টা।",
  },
  {
    icon: "📖",
    title: "সংকলনের ধারা",
    description:
      "ছড়ানো ছিটানো লেখা, পর্যবেক্ষণ ও ভাবনাকে বিষয়ভিত্তিকভাবে সাজিয়ে পাঠকের সামনে উপস্থাপন করা।",
  },
  {
    icon: "🤝",
    title: "উদ্দেশ্য",
    description:
      "জ্ঞানের সহজ প্রবাহ, সচেতন আলোচনা এবং গঠনমূলক সংলাপের একটি উন্মুক্ত স্থান তৈরি করা।",
  },
  {
    icon: "✍️",
    title: "লেখার ভাষা",
    description:
      "সহজ ও প্রাঞ্জল বাংলায় জটিল বিষয়ও সবার কাছে পৌঁছে দেওয়ার চেষ্টা, যাতে পাঠক নিজের অভিজ্ঞতার সঙ্গে মেলাতে পারেন।",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="পরিচিতি"
        title="সংকলক পরিচিতি"
        description="লেখা, সংকলন ও ভাবনার পেছনের মানুষ এবং এই প্ল্যাটফর্মের উদ্দেশ্য সম্পর্কে।"
      />

      <section className="section">
        <div className="prose">
          <p>
            <strong>{site.name}</strong>। কৃষি, সমাজ ও সাংস্কৃতিক বিষয়ে চিন্তা,
            পর্যবেক্ষণ ও লেখার মাধ্যমে ধারণা ভাগাভাগি করার একটি প্রচেষ্টা এই
            ওয়েবসাইট।
          </p>
          <p>
            বিভিন্ন সময়ে লেখা প্রবন্ধ, ভাবনা ও অভিজ্ঞতাকে বিষয় অনুযায়ী সাজিয়ে
            সংকলিত গ্রন্থের রূপ দেওয়া হয়েছে। এখানে পাঠক পাবেন পড়ার উপযোগী
            লেখা, চিন্তার খোরাক দেওয়া প্রবন্ধ এবং দৃশ্য-শ্রাব্য উপকরণের সংগ্রহ।
          </p>
          <p>
            এই স্থানটি কেবল প্রকাশের মাধ্যম নয়; পাঠকের সঙ্গে ভাবনা বিনিময়ের
            একটি সেতু। নতুন কোনো বিষয় নিয়ে ভাবতে বা আলোচনা করতে যোগাযোগের
            মাধ্যম সবসময় খোলা।
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="section">
          <p className="section-label">মূল ভিত্তি</p>
          <h2 className="section-title">যা দিয়ে এই যাত্রা গড়ে উঠেছে</h2>
          <div className="features">
            {pillars.map((pillar) => (
              <div className="feature-card" key={pillar.title}>
                <div className="feature-icon">{pillar.icon}</div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
