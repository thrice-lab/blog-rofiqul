"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";

export default function LoginForm({ configured }) {
  const [state, formAction, pending] = useActionState(loginAction, { error: "" });

  return (
    <div className="admin-auth">
      <div className="admin-auth-card">
        <p className="admin-eyebrow">অ্যাডমিন</p>
        <h1>প্রবেশ করুন</h1>
        <p className="admin-sub">
          নতুন বই ও প্রবন্ধ যোগ করতে অ্যাডমিন পাসওয়ার্ড দিন।
        </p>

        {!configured && (
          <p className="admin-alert">
            ADMIN_PASSWORD সেট করা হয়নি। সার্ভারের .env.local ফাইলে পাসওয়ার্ড যোগ করে
            সার্ভার আবার চালু করুন।
          </p>
        )}

        <form action={formAction}>
          <div className="form-group">
            <label htmlFor="admin-password">পাসওয়ার্ড</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="আপনার পাসওয়ার্ড"
              required
            />
          </div>

          {state?.error && <p className="form-error">{state.error}</p>}

          <button type="submit" className="submit-btn" disabled={pending}>
            {pending ? "অপেক্ষা করুন..." : "লগইন করুন"}
          </button>
        </form>
      </div>
    </div>
  );
}
