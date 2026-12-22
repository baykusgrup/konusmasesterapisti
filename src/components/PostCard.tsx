import Link from "next/link";
import type { Post } from "@/lib/content";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="post-card">
      <Link href={`/blog/${post.slug}`} className="cover" aria-hidden tabIndex={-1}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt="" width={800} height={500} />
      </Link>
      <div className="card-body">
        <h3>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <div className="post-date">{post.dateLabel}</div>
        <p style={{ margin: 0, color: "var(--muted)", fontSize: 14.5 }}>
          {post.excerpt}
        </p>
        <Link href={`/blog/${post.slug}`} className="card-link">
          [ Detaylar için tıklayınız ]
        </Link>
      </div>
    </article>
  );
}
