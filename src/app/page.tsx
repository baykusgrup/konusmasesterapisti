import Link from "next/link";
import PostCard from "@/components/PostCard";
import { site, services, latestPosts, introParagraph, beneficiaries } from "@/lib/content";

export default function HomePage() {
  const recent = latestPosts(4);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>
              Ankara&apos;da <span className="accent">Dil, Konuşma</span> ve Ses
              Terapisi
            </h1>
            <p className="lead">
              Uzman dil ve konuşma terapisti <strong>Sermîn Kumdakcı</strong> —
              Fonomer Ankara bünyesinde çocuklarda dil ve konuşma gelişimi
              değerlendirmesi, konuşma terapisi ve danışmanlık hizmetleri.
            </p>
            <Link href="/iletisim" className="btn btn-primary">
              Randevu Alın
            </Link>
            <Link href="/hizmetler" className="btn btn-outline">
              Hizmetler
            </Link>
          </div>
          <div className="hero-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.jpg" alt={site.fullName} />
          </div>
        </div>
      </section>

      <section className="section alt" id="hizmetler">
        <div className="container">
          <h2>Hizmetler</h2>
          <div className="tag-row">
            <span className="tag">Dil ve Konuşma Terapisi</span>
            <span className="tag green">Çocuk Gelişimi Değerlendirme Testleri</span>
          </div>
          <div className="bubbles">
            {services.map((s) => (
              <Link key={s.slug} href="/hizmetler" className={`bubble ${s.color}`}>
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-box">
            <span className="intro-label">Çocuk Gelişimi Değerlendirme Paketleri</span>
            <p style={{ margin: 0 }}>{introParagraph}</p>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Dil ve Konuşma Terapisinden Kimler Yararlanabilir?</h2>
          <div className="benefit-cols">
            <ul>
              {beneficiaries.left.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul>
              {beneficiaries.right.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Son Yazılar</h2>
          <p className="section-sub">
            Dil, konuşma ve ses terapistliğine dair güncel yazılar için{" "}
            <Link href="/blog">blog</Link>&apos;a göz atabilirsiniz.
          </p>
          <div className="card-grid">
            {recent.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <div className="cta-band">
        <a className="cta-phone" href={site.contact.phoneHref}>
          {site.contact.phone}
          <small>SERVİS</small>
        </a>
        <Link className="cta-contact" href="/iletisim">
          İLETİŞİM
        </Link>
      </div>
    </>
  );
}
