"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EssayForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setPending(true);

    const formData = new FormData(event.currentTarget);

    try {
      const res = await fetch("/api/admin/essays", {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || "প্রবন্ধ যোগ করা যায়নি। আবার চেষ্টা করুন।");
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
          <label htmlFor="essay-title">নাম (শিরোনাম)</label>
          <input
            id="essay-title"
            name="title"
            type="text"
            required
            placeholder="যেমন: বিজ্ঞান বনাম ধর্ম: আসলেই কি কোনো বিরোধ আছে?"
          />
        </div>

        <div className="form-group">
          <label htmlFor="essay-tag">ধরন</label>
          <input
            id="essay-tag"
            name="tag"
            type="text"
            required
            placeholder="যেমন: প্রবন্ধ / ভাবনা"
          />
        </div>

        <div className="form-group">
          <label htmlFor="essay-description">সারসংক্ষেপ</label>
          <textarea
            id="essay-description"
            name="description"
            required
            placeholder="প্রবন্ধের সংক্ষিপ্ত সারাংশ লিখুন..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="essay-body">সম্পূর্ণ প্রবন্ধ</label>
          <textarea
            id="essay-body"
            name="body"
            className="admin-essay-body"
            required
            placeholder="প্রবন্ধের সম্পূর্ণ লেখা এখানে লিখুন..."
          />
          <p className="form-hint">
            প্রতিটি অনুচ্ছেদের মাঝে একটি খালি লাইন দিন। উপশিরোনামের আগে ## দিন। তালিকার
            প্রতিটি লাইনের আগে - দিন।
          </p>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="admin-form-actions">
          <button type="submit" className="admin-btn admin-btn-primary" disabled={pending}>
            {pending ? "সংরক্ষণ হচ্ছে..." : "প্রবন্ধ যোগ করুন"}
          </button>
          <Link href="/admin/dashboard" className="admin-btn admin-btn-ghost">
            বাতিল
          </Link>
        </div>
      </form>
    </div>
  );
}
