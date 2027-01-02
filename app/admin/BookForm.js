"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BookForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setPending(true);

    const formData = new FormData(event.currentTarget);

    try {
      const res = await fetch("/api/admin/books", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || "বই যোগ করা যায়নি। আবার চেষ্টা করুন।");
        setPending(false);
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch (err) {
      void err;
      setError("সার্ভারে সংযোগ করা যায়নি। আবার চেষ্টা করুন।");
      setPending(false);
    }
  }

  return (
    <div className="admin-form-card">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="book-title">বইয়ের নাম</label>
          <input
            id="book-title"
            name="title"
            type="text"
            required
            placeholder="যেমন: চিন্তার মুক্তাঙ্গনে কুরআন"
          />
        </div>

        <div className="admin-form-row">
          <div className="form-group">
            <label htmlFor="book-tag">বিষয় / ধরন</label>
            <input
              id="book-tag"
              name="tag"
              type="text"
              required
              placeholder="যেমন: ধর্ম ও যুক্তি"
            />
          </div>
          <div className="form-group">
            <label htmlFor="book-year">প্রকাশের বছর (ঐচ্ছিক)</label>
            <input
              id="book-year"
              name="year"
              type="text"
              placeholder="যেমন: ২০২৬"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="book-summary">সারসংক্ষেপ</label>
          <textarea
            id="book-summary"
            name="summary"
            required
            placeholder="বইটির সংক্ষিপ্ত পরিচিতি ও বিষয়বস্তু লিখুন..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="book-cover">প্রচ্ছদের ছবি</label>
          <input
            id="book-cover"
            name="cover"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            required
          />
          <p className="form-hint">JPG, PNG, WEBP, GIF বা SVG ছবি (সর্বোচ্চ ৮ MB)।</p>
        </div>

        <div className="form-group">
          <label htmlFor="book-pdf">বইয়ের PDF</label>
          <input id="book-pdf" name="pdf" type="file" accept="application/pdf,.pdf" required />
          <p className="form-hint">শুধু PDF ফাইল (সর্বোচ্চ ১০০ MB)।</p>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="admin-form-actions">
          <button type="submit" className="admin-btn admin-btn-primary" disabled={pending}>
            {pending ? "সংরক্ষণ হচ্ছে..." : "বই যোগ করুন"}
          </button>
          <Link href="/admin/dashboard" className="admin-btn admin-btn-ghost">
            বাতিল
          </Link>
        </div>
      </form>
    </div>
  );
}
