import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost, getCategory, postsByCategory } from "@/lib/content";
import PostCard from "@/components/PostCard";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Yazı bulunamadı" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = postsByCategory(post.categories[0])
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <header className="post-header">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>{post.dateLabel}</span>
          <span className="cat-chip-row">
            {post.categories.map((c) => {
              const cat = getCategory(c);
              return cat ? (
                <Link key={c} href={`/kategori/${c}`} className="chip">
                  {cat.name}
                </Link>
              ) : null;
            })}
          </span>
        </div>
      </header>

      <div className="post-cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt="" width={800} height={500} />
      </div>

      <article
        className="post-body"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />

      <section className="section alt">
        <div className="container">
          <h2>İlgili Yazılar</h2>
          <div className="card-grid">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link href="/blog">← Tüm yazılar</Link>
          </p>
        </div>
      </section>
    </>
  );
}
