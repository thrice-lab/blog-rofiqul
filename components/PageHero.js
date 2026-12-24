export default function PageHero({ label, title, description }) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        {label && <p className="section-label">{label}</p>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
