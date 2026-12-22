import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hakkımda",
  description:
    "Uzman dil ve konuşma terapisti Sermîn Kumdakcı — Ankara'da dil, konuşma ve ses terapisi hizmetleri.",
};

export default function HakkindaPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Hakkımda</h1>
          <p>Uzman Dil ve Konuşma Terapisti Sermîn Kumdakcı</p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <p>
            Merhaba, ben <strong>Sermîn Kumdakcı</strong>. Uzman dil ve konuşma
            terapisti olarak Ankara&apos;da, {site.contact.clinic} bünyesinde
            çocuklarda dil ve konuşma gelişimi alanındaki güçlüklerde
            değerlendirme, terapi ve danışmanlık hizmeti vermekteyim.
          </p>

          <h3>Çalışma Alanlarım</h3>
          <ul>
            <li>Gecikmiş konuşma ve ifade edici/alıcı dil bozuklukları</li>
            <li>Artikülasyon ve fonolojik (ses bilgisi) bozukluklar</li>
            <li>Kekemelik ve akıcılık bozuklukları</li>
            <li>Otizm spektrum bozukluklarında sosyal iletişim çalışmaları</li>
            <li>İşitme kaybına bağlı dil ve konuşma güçlükleri</li>
            <li>Motor konuşma bozuklukları (apraksi, dizartri)</li>
            <li>Yarık damak-dudak sonrası konuşma terapisi</li>
            <li>Disleksi ve özgül öğrenme güçlüğüne destek</li>
            <li>Ses bozuklukları ve ses terapisi</li>
          </ul>

          <h3>Yaklaşımım</h3>
          <p>
            Her çocuğun gelişim yolculuğu kendine özgüdür. Bu nedenle terapiler;
            iyi bir gelişim değerlendirmesi ve doğru tanı ile başlar, çocuğun
            günlük yaşamında işine yarayan anlamlı hedeflerle şekillenir, küçük
            adımlar ilkesiyle ilerler ve çocuğa özel seçilmiş bir pekiştireç
            sistemiyle desteklenir. Aile ve okul iş birliği, sürecin ayrılmaz
            parçasıdır; terapi odasında kazanılan becerilerin evde ve sınıfta
            kullanılması asıl hedefimizdir.
          </p>

          <h3>Değerlendirme Süreci</h3>
          <p>
            Sürecin ilk adımında aileden alınan aile-çocuk öyküsü ile hekim ve
            hastanelerden alınan odyolojik, nörolojik ve fiziksel değerlendirme
            raporları temel alınır. Çocuğun genel gelişimi ve dil-konuşma
            gelişimi ayrıntılı biçimde değerlendirilir; ihtiyaç duyulan terapi
            programı ve aile danışmanlığı bu değerlendirme sonucunda
            planlanır.
          </p>

          <p>
            Randevu ve bilgi için{" "}
            <a href={site.contact.phoneHref}>{site.contact.phone}</a> numaralı
            telefondan bize ulaşabilir veya{" "}
            <Link href="/iletisim">iletişim sayfasını</Link> ziyaret
            edebilirsiniz.
          </p>
        </div>
      </section>
    </>
  );
}
