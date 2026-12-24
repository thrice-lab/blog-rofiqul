import Link from "next/link";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

const books = [
  {
    tag: "প্রবন্ধসংগ্রহ",
    title: "কৃষি, মাটি ও মানুষ",
    year: "২০২৫",
    description:
      "মাটির সঙ্গে মানুষের সম্পর্ক, কৃষির বাস্তবতা ও গ্রামীণ জীবনের নানা দিক নিয়ে লেখা প্রবন্ধের সংকলন।",
  },
  {
    tag: "ভাবনা ও অভিজ্ঞতা",
    title: "গ্রামীণ জীবনের চিত্র",
    year: "২০২৪",
    description:
      "দৈনন্দিন জীবনের পর্যবেক্ষণ, স্মৃতি ও সামাজিক পরিবর্তনের ধারাবাহিক চিত্র।",
  },
  {
    tag: "ঐতিহাসিক অন্বেষণ",
    title: "ইতিহাসের ছায়ায়",
    year: "২০২৪",
    description:
      "ঐতিহাসিক প্রসঙ্গ ও সামাজিক রূপান্তর নিয়ে চিন্তাশীল পাঠ ও বিশ্লেষণ।",
  },
  {
    tag: "সংকলন",
    title: "সম্প্রদায়ে পৌঁছানো গল্প",
    year: "২০২৩",
    description:
      "বিভিন্ন সম্প্রদায়ের অভিজ্ঞতা ও সাধারণ মানুষের কাহিনি তুলে ধরে দেওয়া লেখাসমূহ।",
  },
  {
    tag: "গবেষণামূলক ভাবনা",
    title: "উন্নয়নের পথে কৃষি",
    year: "২০২৩",
    description:
      "কৃষি ও গ্রামীণ অর্থনীতির সামনে থাকা সম্ভাবনা এবং চ্যালেঞ্জ নিয়ে আলোচনা।",
  },
  {
    tag: "প্রবন্ধসংগ্রহ",
    title: "শিক্ষা, সংস্কৃতি ও সমাজ",
    year: "২০২২",
    description:
      "শিক্ষার ভূমিকা, সাংস্কৃতিক ঐতিহ্য ও সমাজের অগ্রগতি নিয়ে রচিত নানা প্রবন্ধ।",
  },
];

export default function BooksPage() {
  return (
    <>
      <PageHero
        label="গ্রন্থসমূহ"
        title="সংকলিত গ্রন্থসমূহ"
        description="বিষয়ভিত্তিকভাবে সাজানো প্রবন্ধসংগ্রহ, ভাবনা ও গবেষণামূলক লেখার তালিকা।"
      />

      <section className="section">
        <p className="section-label">সংগ্রহ</p>
        <h2 className="section-title">প্রকাশিত ও সংকলিত কাজ</h2>
        <div className="card-grid">
          {books.map((book) => (
            <article className="info-card" key={book.title}>
              <span className="tag">{book.tag}</span>
              <h3>{book.title}</h3>
              <p>{book.description}</p>
              <div className="article-meta" style={{ marginTop: "16px", marginBottom: 0 }}>
                <span>সাল: {book.year}</span>
              </div>
            </article>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link href="/contact" className="link-arrow">
            গ্রন্থ সম্পর্কে জানতে যোগাযোগ করুন →
          </Link>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
