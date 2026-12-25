const KICKER_TEXT = "বইয়ের সারসংক্ষেপ ও পরিচিতি";

export default function BookCard({ book }) {
  const cut = book.summary.indexOf(":");
  const hasKicker = cut > 0 && book.summary.startsWith(KICKER_TEXT);
  const kicker = hasKicker ? book.summary.slice(0, cut) : null;
  const rest = hasKicker ? book.summary.slice(cut + 1).trim() : book.summary;

  return (
    <article className="book-card">
      <div className="book-cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={book.cover}
          alt={`${book.title} — বইয়ের প্রচ্ছদ`}
          width={400}
          height={600}
          loading="lazy"
        />
      </div>

      <div className="book-body">
        <div className="book-meta">
          <span className="tag">{book.tag}</span>
          <span className="book-year">{book.year}</span>
        </div>

        <h3>{book.title}</h3>
        <p className="book-writer">{book.writer}</p>

        <p className="book-summary">
          {kicker && (
            <>
              <span className="book-kicker">{kicker}</span>
              {" — "}
            </>
          )}
          {rest}
        </p>

        <div className="book-foot">
          <a className="book-download" href={book.pdf} download={`${book.title}.pdf`}>
            পিডিএফ ডাউনলোড
          </a>
        </div>
      </div>
    </article>
  );
}
