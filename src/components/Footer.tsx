import Link from "next/link";
import { site, categories, services, latestPosts } from "@/lib/content";

export default function Footer() {
  const recent = latestPosts(5);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>En Son Yazılar</h4>
            {recent.map((post) => (
              <div className="footer-post" key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <div className="post-date">{post.dateLabel}</div>
              </div>
            ))}
          </div>

          <div>
            <h4>Kategoriler</h4>
            <ul className="footer-list">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/kategori/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Hizmetler</h4>
            <ul className="footer-list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href="/hizmetler">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>İletişim</h4>
            <ul className="footer-list">
              <li>{site.contact.clinic}</li>
              {site.contact.addressLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                <a href={site.contact.phoneHref}>{site.contact.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
            </ul>
            <h4 style={{ marginTop: 20 }}>Beni Takip Edin!</h4>
            <div className="social-row">
              <a href={site.social.facebook} aria-label="Facebook" rel="noopener noreferrer" target="_blank">
                f
              </a>
              <a href={site.social.twitter} aria-label="Twitter" rel="noopener noreferrer" target="_blank">
                t
              </a>
              <a href={site.social.instagram} aria-label="Instagram" rel="noopener noreferrer" target="_blank">
                ig
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          Ankara Dil, Konuşma ve Ses Terapisti — {new Date().getFullYear()} Tüm
          Hakları Saklıdır. | <Link href="/blog">Blog</Link> |{" "}
          <Link href="/iletisim">İletişim</Link>
        </div>
      </div>
    </footer>
  );
}
