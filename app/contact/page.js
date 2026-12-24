"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "আপনার নাম লিখুন।";
    if (!form.email.trim()) {
      nextErrors.email = "ইমেইল ঠিকানা লিখুন।";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "সঠিক ইমেইল ঠিকানা লিখুন।";
    }
    if (!form.message.trim()) nextErrors.message = "আপনার বার্তা লিখুন।";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <>
      <PageHero
        label="যোগাযোগ"
        title="যোগাযোগ"
        description="গ্রন্থ, প্রবন্ধ বা যেকোনো আলোচনার জন্য বার্তা পাঠান।"
      />

      <section className="section">
        <div className="contact-layout">
          <div className="contact-info">
            <div className="info-card">
              <div className="feature-icon" style={{ marginBottom: "16px" }}>
                ✉️
              </div>
              <h3>ইমেইল</h3>
              <p>যোগাযোগের ইমেইল ঠিকানা শীঘ্রই যুক্ত করা হবে।</p>
            </div>
            <div className="info-card">
              <div className="feature-icon" style={{ marginBottom: "16px" }}>
                📍
              </div>
              <h3>ঠিকানা</h3>
              <p>বিস্তারিত ঠিকানা ও যোগাযোগের তথ্য এখানে প্রকাশ করা হবে।</p>
            </div>
            <div className="info-card">
              <div className="feature-icon" style={{ marginBottom: "16px" }}>
                🕊️
              </div>
              <h3>আলোচনার আমন্ত্রণ</h3>
              <p>
                পাঠচক্র, প্রকাশনা উৎসব বা বিষয়ভিত্তিক সংলাপের প্রস্তাব নিয়ে
                বার্তা পাঠাতে পারেন।
              </p>
            </div>
          </div>

          <div className="contact-form">
            {submitted ? (
              <div className="form-success">
                <div className="feature-icon">✅</div>
                <h3>ধন্যবাদ!</h3>
                <p>আপনার বার্তা গ্রহণ করা হয়েছে। শীঘ্রই যোগাযোগ করা হবে।</p>
                <button
                  type="button"
                  className="btn submit-btn"
                  onClick={() => setSubmitted(false)}
                >
                  নতুন বার্তা লিখুন
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2>বার্তা পাঠান</h2>
                <div className="form-group">
                  <label htmlFor="name">নাম</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="আপনার নাম"
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="email">ইমেইল</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="আপনার ইমেইল ঠিকানা"
                  />
                  {errors.email && <p className="form-error">{errors.email}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="subject">বিষয়</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="বার্তার বিষয়"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">বার্তা</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="আপনার ভাবনা বা প্রশ্ন লিখুন..."
                  />
                  {errors.message && <p className="form-error">{errors.message}</p>}
                </div>
                <button type="submit" className="btn submit-btn">
                  বার্তা পাঠান
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
