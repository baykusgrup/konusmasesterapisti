import type { Metadata } from "next";
import Link from "next/link";
import { services, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Konuşma terapisi, dil terapisi, ses terapisi, kekemelik, artikülasyon bozuklukları, otizm, işitme kaybı, yarık damak dudak, disleksi — Ankara konuşma terapisti hizmetleri.",
};

export default function HizmetlerPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Hizmetler</h1>
          <p>
            Dil, konuşma ve ses bozukluklarında değerlendirme, terapi ve
            danışmanlık hizmetleri.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-grid">
            {services.map((s) => (
              <article className="service-card" key={s.slug}>
                <div className={`dot ${s.color}`} />
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>

          <div className="intro-box" style={{ marginTop: 40 }}>
            <span className="intro-label">Çocuk Gelişimi Değerlendirme Paketleri</span>
            <p style={{ margin: 0 }}>
              Risk faktörlerinin belirlenerek önlenmesi amacıyla; aileden alınan
              aile-çocuk öyküsü, hekim ve hastanelerden alınan odyolojik,
              nörolojik ve fiziksel değerlendirme raporları temel alınarak,
              çocuğun genel gelişiminin değerlendirilmesi ve dil ve konuşma
              gelişiminin ayrıntılı değerlendirilmesi terapi ve danışmanlık
              hizmetlerimizin içinde yer almaktadır.
            </p>
          </div>

          <p style={{ marginTop: 36 }}>
            <Link href="/iletisim" className="btn btn-primary">
              Bilgi ve Randevu: {site.contact.phone}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
