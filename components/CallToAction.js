import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="cta">
      <h2>সংযুক্ত থাকুন</h2>
      <p>
        নতুন গ্রন্থ, প্রবন্ধ, আলোচনা ও আসন্ন ইভেন্টের আপডেট পেতে যোগাযোগ করুন।
      </p>
      <Link href="/contact" className="btn btn-primary">
        যোগাযোগ করুন
      </Link>
    </section>
  );
}
