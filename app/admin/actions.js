"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  COOKIE_NAME,
  cookieOptions,
  createSessionToken,
  isAdminConfigured,
  verifyPassword,
} from "@/lib/auth";

export async function loginAction(prevState, formData) {
  if (!isAdminConfigured()) {
    return { error: "ADMIN_PASSWORD সেট করা হয়নি। সার্ভারের .env.local ফাইলে পাসওয়ার্ড যোগ করুন।" };
  }

  const password = String(formData.get("password") || "");
  if (!verifyPassword(password)) {
    return { error: "পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।" };
  }

  const headerList = await headers();
  const isHttps = (headerList.get("x-forwarded-proto") || "").startsWith("https");

  const store = await cookies();
  store.set(COOKIE_NAME, createSessionToken(), { ...cookieOptions, secure: isHttps });
  redirect("/admin/dashboard");
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
  redirect("/admin");
}
