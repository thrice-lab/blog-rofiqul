import crypto from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE_NAME = "admin_session";
const SESSION_SECRET_SUFFIX = "admin-session-v1";

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
  secure: process.env.NODE_ENV === "production",
};

function adminPassword() {
  return process.env.ADMIN_PASSWORD || "";
}

export function isAdminConfigured() {
  return adminPassword().length > 0;
}

function adminToken() {
  return crypto
    .createHmac("sha256", adminPassword())
    .update(SESSION_SECRET_SUFFIX)
    .digest("hex");
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyPassword(input) {
  if (!isAdminConfigured()) return false;
  return safeEqual(input, adminPassword());
}

export async function isAdmin() {
  if (!isAdminConfigured()) return false;
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  if (!value) return false;
  return safeEqual(value, adminToken());
}

export function createSessionToken() {
  return adminToken();
}
