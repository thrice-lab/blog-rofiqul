import Link from "next/link";
import PageHero from "@/components/PageHero";
import { essays } from "@/data/essays";

const bnDigits = "০১২৩৪৫৬৭৮৯";

function toBnNumber(value) {
  return String(value)
    .padStart(2, "0")
    .replace(/\d/g, (digit) => bnDigits[digit]);
}

export default function EssaysPage() {
  return (
    <>
      <PageHero
        label="লেখা ও ভাবনা"
        title="প্রবন্ধ ও ভাবনা"
        description="সমাজ, কৃষি, সংস্কৃতি ও মানুষের অভিজ্ঞতা নিয়ে রচিত প্রবন্ধ ও চিন্তার সংগ্রহ।"
      />

      <section className="section">
        <p className="section-label">লেখা ও ভাবনা</p>
        <h2 className="section-title">নির্বাচিত প্রবন্ধ ও ভাবনা</h2>
        <div className="card-grid essay-card-grid">
          {essays.map((essay, index) => (
            <article className="info-card essay-card" key={essay.slug}>
              <span className="essay-card-num" aria-hidden="true">
                {toBnNumber(index + 1)}
              </span>
              <span className="tag">{essay.tag}</span>
              <h3>{essay.title}</h3>
              <p>
                {essay.lead && <strong>{essay.lead}</strong>} {essay.description}
              </p>
              <div className="essay-card-foot">
                <Link href={`/essays/${essay.slug}`} className="link-arrow">
                  সম্পূর্ণ প্রবন্ধ পড়ুন
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

    </>
  );
}
