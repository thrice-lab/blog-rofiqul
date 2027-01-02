import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { getBooks, getEssays } from "@/lib/store";
import { logoutAction } from "../actions";

export const metadata = {
  title: "অ্যাডমিন প্যানেল",
};

export default async function AdminDashboardPage() {
  if (!(await isAdmin())) redirect("/admin");

  const [books, essays] = await Promise.all([getBooks(), getEssays()]);

  return (
    <section className="section admin-wrap">
      <div className="admin-head">
        <div>
          <p className="admin-eyebrow">অ্যাডমিন প্যানেল</p>
          <h1>কনটেন্ট ব্যবস্থাপনা</h1>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="admin-btn admin-btn-ghost">
            লগআউট
          </button>
        </form>
      </div>

      <div className="admin-actions">
        <Link href="/admin/books/new" className="admin-btn admin-btn-primary">
          + নতুন বই যোগ করুন
        </Link>
        <Link href="/admin/essays/new" className="admin-btn admin-btn-primary">
          + নতুন প্রবন্ধ যোগ করুন
        </Link>
      </div>

      <div className="admin-grid">
        <div className="admin-card">
          <h2>বইসমূহ ({books.length})</h2>
          <ul className="admin-list">
            {books.map((book) => (
              <li key={book.slug}>
                <strong>{book.title}</strong>
                <span>{book.tag}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="admin-card">
          <h2>প্রবন্ধসমূহ ({essays.length})</h2>
          <ul className="admin-list">
            {essays.map((essay) => (
              <li key={essay.slug}>
                <strong>{essay.title}</strong>
                <span>{essay.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
