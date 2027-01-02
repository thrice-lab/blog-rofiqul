import { redirect } from "next/navigation";
import { isAdmin, isAdminConfigured } from "@/lib/auth";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "অ্যাডমিন লগইন",
};

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin/dashboard");

  return <LoginForm configured={isAdminConfigured()} />;
}
