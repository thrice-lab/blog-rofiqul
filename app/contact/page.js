"use client";

import { useState } from "react";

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
      <section className="section contact-section">
        <div className="contact-intro">
          <h2 className="section-title">মতবিনিময় ও পরামর্শের জন্য স্বাগতম</h2>
          <p>
            আমার সংকলিত গ্রন্থসমূহ, প্রবন্ধ ও ভাবনাধর্মী যেকোনো বিষয়ে আপনার সুচিন্তিত মতামত, গঠনমূলক সমালোচনা,
            কিংবা জিজ্ঞাসা থাকলে নিঃসংকোচে যোগাযোগ করতে পারেন। পাঠকের ভাবনা ও
            প্রতিক্রিয়াই আমার আগামী দিনের পথচলা ও সত্যানুসন্ধানের মূল অনুপ্রেরণা।
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <div className="info-card">
              <h3>সরাসরি যোগাযোগের মাধ্যম</h3>
              <ul className="contact-list">
                <li>
                  <span>সংকলক</span>
                  কৃষিবিদ মোহাম্মদ রফিকুল ইসলাম
                </li>
                <li>
                  <span>ইমেইল</span>
                  <a href="mailto:mohammadrafiqulislam@gmail.com">
                    mohammadrafiqulislam@gmail.com
                  </a>
                  , <a href="mailto:riqulislam@yahoo.com">riqulislam@yahoo.com</a>
                </li>
                <li>
                  <span>মোবাইল / হোয়াটসঅ্যাপ</span>
                  <a href="tel:+8801734400051">+৮৮০১৭৩৪৪০০০৫১</a>,{" "}
                  <a href="tel:+8801568746410">+৮৮০১৫৬৮৭৪৬৪১০</a>
                </li>
                <li>
                  <span>বর্তমান অবস্থান</span>
                  পবিত্র সুপার মার্কেট, দরিচার আনি বাজার, মুক্তাগাছা, ময়মনসিংহ, বাংলাদেশ।
                </li>
                <li>
                  <span>স্থায়ী নিবাস</span>
                  গ্রাম-বরুংকা, উপজেলা-মোহনগঞ্জ, জেলা-নেত্রকোনা, বাংলাদেশ।
                </li>
              </ul>
            </div>
            <div className="info-card">
              <h3>সামাজিক যোগাযোগ মাধ্যম</h3>
              <p>
                নিয়মিত লেখা, প্রবন্ধের অংশবিশেষ এবং নতুন প্রকাশনার আপডেট পেতে
                নিচের মাধ্যমগুলোতে যুক্ত থাকুন।
              </p>
              <ul className="contact-list">
                <li>
                  <span>ফেসবুক</span>
                  Rafiqul Islam
                </li>
                <li>
                  <span>লিংকডইন</span>
                  <a
                    href="https://www.kbdmrafiqulislam.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.kbdmrafiqulislam.com
                  </a>
                </li>
              </ul>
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
                <p className="form-note">
                  যেকোনো পরামর্শ, বই সংগ্রহ বা সত্যানুসন্ধান সংক্রান্ত আলোচনার
                  জন্য নিচের ফরমটি পূরণ করে বার্তা পাঠাতে পারেন। আমি যত দ্রুত
                  সম্ভব আপনার সাথে যোগাযোগ করার চেষ্টা করব।
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
