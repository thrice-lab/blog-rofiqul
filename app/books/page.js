import Link from "next/link";
import PageHero from "@/components/PageHero";
import BookCard from "@/components/BookCard";
import { getBooks } from "@/lib/store";
import { site } from "@/data/site";

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <>
      <PageHero label="গ্রন্থসমূহ" title="সংকলিত গ্রন্থসমূহ" author={site.name} />

      <section className="section">
        <p className="section-label">সংগ্রহ</p>
        <h2 className="section-title">প্রকাশিত ও সংকলিত কাজ</h2>

        <div className="book-list">
          {books.map((book) => (
            <BookCard book={book} key={book.slug} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link href="/contact" className="link-arrow">
            গ্রন্থ সম্পর্কে জানতে যোগাযোগ করুন →
          </Link>
        </div>
      </section>
    </>
  );
}
