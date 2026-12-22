import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import { posts, categories } from "@/lib/content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Dil ve konuşma terapisi, kekemelik, artikülasyon bozuklukları, otizm ve çocuk gelişimi üzerine yazılar.",
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Blog</h1>
          <p>Dil, konuşma ve ses terapistliği üzerine yazılar.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-row">
            <Link href="/blog" className="active">
              Tümü
            </Link>
            {categories.map((c) => (
              <Link key={c.slug} href={`/kategori/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </div>

          <div className="card-grid">
            {sorted.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
