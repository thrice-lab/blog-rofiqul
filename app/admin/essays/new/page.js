import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import EssayForm from "../../EssayForm";

export const metadata = {
  title: "নতুন প্রবন্ধ যোগ করুন",
};

export default async function NewEssayPage() {
  if (!(await isAdmin())) redirect("/admin");

  return (
    <section className="section admin-wrap">
      <p className="admin-breadcrumb">
        <Link href="/admin/dashboard">← অ্যাডমিন প্যানেল</Link>
      </p>
      <div className="admin-head">
        <div>
          <p className="admin-eyebrow">নতুন সংযোজন</p>
          <h1>নতুন প্রবন্ধ যোগ করুন</h1>
        </div>
      </div>
      <EssayForm />
    </section>
  );
}
