import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory, postsByCategory } from "@/lib/content";
import PostCard from "@/components/PostCard";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return { title: "Kategori bulunamadı" };
  return {
    title: `Kategori: ${cat.name}`,
    description: `${cat.name} hakkında yazılar.`,
  };
}

export default async function KategoriPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const list = postsByCategory(slug).sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{cat.name}</h1>
          <p>
            <Link href="/blog">Blog</Link> / {cat.name}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {list.length === 0 ? (
            <p>
              Bu kategoride henüz yazı bulunmuyor.{" "}
              <Link href="/blog">Tüm yazılara göz atabilirsiniz.</Link>
            </p>
          ) : (
            <div className="card-grid">
              {list.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}

          <div className="filter-row" style={{ marginTop: 36 }}>
            <Link href="/blog">Tümü</Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/kategori/${c.slug}`}
                className={c.slug === slug ? "active" : ""}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
