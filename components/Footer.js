import Link from "next/link";
import { navItems, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link href="/" className="footer-logo">
          {site.name}
        </Link>
        <div className="footer-links">
          {navItems.map((item) => (
            <Link key={item.key} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-copy">{site.copyright}</div>
        <div className="footer-admin">
          <Link href="/admin">অ্যাডমিন</Link>
        </div>
      </div>
    </footer>
  );
}
