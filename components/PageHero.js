export default function PageHero({ label, title, description, note, author }) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        {label && <p className="section-label">{label}</p>}
        <h1>{title}</h1>
        {author && <p className="page-hero-author">{author}</p>}
        {description && <p>{description}</p>}
        {note && <p>{note}</p>}
      </div>
    </section>
  );
}
