import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { essays } from "@/data/essays";
import { site } from "@/data/site";

export function generateStaticParams() {
  return essays.map((essay) => ({ slug: essay.slug }));
}

export default async function EssayPage({ params }) {
  const { slug } = await params;
  const essay = essays.find((item) => item.slug === slug);

  if (!essay) {
    notFound();
  }

  return (
    <>
      <PageHero label={essay.tag} title={essay.title} author={site.name} />

      <section className="section">
        <div className="prose essay-body">
          <p className="essay-author">{site.name}</p>
          {essay.body ? (
            essay.body.map((block, index) => {
              if (block.type === "h2") {
                return <h2 key={index}>{block.text}</h2>;
              }
              if (block.type === "ul") {
                return (
                  <ul key={index}>
                    {block.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={index}>{block.text}</p>;
            })
          ) : (
            <p>
              এখানে “{essay.title}” প্রবন্ধের সম্পূর্ণ লেখা যুক্ত করা হবে। সম্পূর্ণ
              লেখা প্রকাশের জন্য যোগাযোগ করুন।
            </p>
          )}
          <p>
            <Link href="/essays" className="link-arrow">
              ← সব প্রবন্ধ ও ভাবনায় ফিরে যান
            </Link>
          </p>
        </div>
      </section>

    </>
  );
}
