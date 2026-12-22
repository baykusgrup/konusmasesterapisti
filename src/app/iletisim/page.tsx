import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Fonomer Ankara — Neorama İş Merkezi, Çukurambar/Söğütözü Ankara. Telefon: 0532 179 77 29",
};

export default function IletisimPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>İletişim</h1>
          <p>Randevu ve bilgi için bize ulaşabilirsiniz.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="info-card">
            <h3>{site.contact.clinic}</h3>
            <div className="info-line">
              <span className="label">Adres</span>
              <span>
                {site.contact.addressLines.map((l) => (
                  <span key={l}>
                    {l}
                    <br />
                  </span>
                ))}
              </span>
            </div>
            <div className="info-line">
              <span className="label">Telefon</span>
              <a href={site.contact.phoneHref}>{site.contact.phone}</a>
            </div>
            <div className="info-line">
              <span className="label">E-posta</span>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </div>
            <div className="info-line" style={{ borderBottom: "none" }}>
              <span className="label">Sosyal</span>
              <span>
                Facebook · Twitter · Instagram —{" "}
                <em>&quot;Beni Takip Edin!&quot;</em>
              </span>
            </div>
          </div>

          <div className="info-card">
            <h3>Sık Sorulanlar</h3>
            <p>
              <strong>Randevu nasıl alınır?</strong>
              <br />
              <a href={site.contact.phoneHref}>{site.contact.phone}</a> numaralı
              telefondan bizi arayarak randevu oluşturabilirsiniz.
            </p>
            <p>
              <strong>İlk görüşmede ne olur?</strong>
              <br />
              Aile-çocuk öyküsü alınır, mevcut raporlar (odyolojik, nörolojik,
              fiziksel) incelenir ve çocuğun genel gelişimi ile dil-konuşma
              gelişimi değerlendirilir.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Neredeyiz?</strong>
              <br />
              Neorama İş Merkezi, Kat 5 No: 20 — Yaşam Caddesi No.13,
              Çukurambar/Söğütözü Ankara.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
