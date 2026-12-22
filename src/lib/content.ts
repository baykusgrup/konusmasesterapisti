export const site = {
  name: "Konuşma Ses Terapisti",
  fullName: "Dil, Konuşma ve Ses Terapisi — Sermîn Kumdakcı",
  tagline: "Ankara Dil, Konuşma ve Ses Terapisti",
  description:
    "Ankara'da dil ve konuşma terapisi, çocuk gelişimi değerlendirme paketleri, ses terapisi ve danışmanlık hizmetleri. Fonomer Ankara — Sermîn Kumdakcı.",
  url: "https://konusmasesterapisti.vercel.app",
  nav: [
    { label: "Ana Sayfa", href: "/" },
    { label: "Hakkımda", href: "/hakkinda" },
    { label: "Hizmetler", href: "/hizmetler" },
    { label: "Blog", href: "/blog" },
    { label: "İletişim", href: "/iletisim" },
  ],
  contact: {
    clinic: "Fonomer Ankara",
    addressLines: [
      "Neorama İş Merkezi, Kat 5 No: 20",
      "Yaşam Caddesi No.13",
      "Çukurambar/Söğütözü Ankara",
    ],
    phone: "0532 179 77 29",
    phoneHref: "tel:+905321797729",
    email: "info@konusmasesterapisti.com",
  },
  social: {
    facebook: "#",
    twitter: "#",
    instagram: "#",
  },
};

export type Category = { name: string; slug: string };

export const categories: Category[] = [
  { name: "Akıcılık Bozuklukları", slug: "akicilik-bozukluklari" },
  { name: "Alıcı Dil Bozukluğu", slug: "alici-dil-bozuklugu" },
  { name: "Artikülasyon Bozuklukları", slug: "artikulasyon-bozukluklari" },
  { name: "Dil ve Konuşma Terapisi", slug: "dil-ve-konusma-terapisi" },
  { name: "Dil ve Konuşma Terapisti", slug: "dil-ve-konusma-terapisti" },
  { name: "Dilin Gramatik Yapısı", slug: "dilin-gramatik-yapisi" },
  { name: "Down Sendromu", slug: "down-sendromu" },
  { name: "Erken Müdahale", slug: "erken-mudahale" },
  { name: "Fonolojik Bozukluklar", slug: "fonolojik-bozukluklar" },
  { name: "Kekemelik", slug: "kekemelik" },
  { name: "Motor Konuşma Bozuklukları", slug: "motor-konusma-bozukluklari" },
  { name: "Otizm", slug: "otizm" },
  { name: "Selektif Mutizm", slug: "selektif-mutizm" },
  { name: "Ses Bozuklukları", slug: "ses-bozukluklari" },
  { name: "Ses Terapisi", slug: "ses-terapisi" },
  { name: "Video", slug: "video" },
  { name: "Yaşamın İlk 3 Yılı", slug: "yashamin-ilk-3-yili" },
  { name: "Yeni Yaklaşımlar", slug: "yeni-yaklasimlar" },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export type Service = {
  name: string;
  slug: string;
  color: "blue" | "green" | "gray";
  description: string;
};

export const services: Service[] = [
  {
    name: "Yarık Damak Dudak",
    slug: "yarik-damak-dudak",
    color: "gray",
    description:
      "Yarık damak ve dudak anomalilerinde beslenme, velofaringeal yetmezlik ve artikülasyon değerlendirmesi; cerrahi sonrası konuşma terapisi ve aile danışmanlığı.",
  },
  {
    name: "Otizm Spektrum Bozuklukları",
    slug: "otizm-spektrum-bozukluklari",
    color: "green",
    description:
      "Erken dönemde başlanan sosyal iletişim ve oyun temelli çalışmalar, alternatif ve destekleyici iletişim (ADAS) uygulamaları ve aile eğitimi.",
  },
  {
    name: "Motor Konuşma Bozuklukları",
    slug: "motor-konusma-bozukluklari",
    color: "blue",
    description:
      "Apraksi ve dizartri gibi motor konuşma bozukluklarında anlaşılırlığı artırmaya yönelik duyusal-motor yaklaşım ve destekleyici iletişim uygulamaları.",
  },
  {
    name: "İşitme Kaybı",
    slug: "isitme-kaybi",
    color: "gray",
    description:
      "İşitme cihazı veya koklear implant sonrası işitsel rehabilitasyon, işitsel antrenman ve dil-gelişim takibi.",
  },
  {
    name: "Disleksi",
    slug: "disleksi",
    color: "blue",
    description:
      "Özgül öğrenme güçlüğüne yönelik fonolojik farkındalık, okuma-yazma becerilerinin desteklenmesi ve çok duyulu eğitim yaklaşımları.",
  },
  {
    name: "Konuşma Sesi Bozuklukları",
    slug: "konusma-sesi-bozukluklari",
    color: "blue",
    description:
      "Artikülasyon ve fonolojik bozukluklarda sesletim değerlendirmesi ve yapılandırılmış terapi programlarıyla anlaşılır konuşmanın geliştirilmesi.",
  },
  {
    name: "Gecikmiş Konuşma",
    slug: "gecikmis-konusma",
    color: "green",
    description:
      "İfade edici dil gecikmelerinde erken müdahale, sözel öncüllü iletişim çalışmaları ve oyun temelli dil öğretimi.",
  },
  {
    name: "Akıcılık Bozuklukları",
    slug: "akicilik-bozukluklari",
    color: "gray",
    description:
      "Kekemelik ve hızlı/bozuk konuşmada akıcılık şekillendirme, kekemelik farkındalığı ve iletişim tutumlarına yönelik terapi programları.",
  },
];

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  dateLabel: string;
  categories: string[]; // category slugs
  excerpt: string;
  cover: string;
  body: string; // HTML
};

export const posts: Post[] = [
  {
    slug: "okul-cagi-cocuklari-ve-kekemelik",
    title: "Okul Çağı Çocukları ve Kekemelik",
    date: "2017-07-16",
    dateLabel: "Temmuz 16, 2017",
    categories: ["kekemelik", "akicilik-bozukluklari"],
    excerpt:
      "Okul çağı, kekemeliğin sosyal boyutunun öne çıktığı dönemdir. Çocuğun sınıf içinde yaşadığı güçlükler ve aile ile öğretmene düşen sorumluluklar.",
    cover: "/covers/kekemelik-okul.svg",
    body: `
<p>Kekemelik, konuşmanın akıcılığının; tekrarlar, uzatmalar, bloklar ve duraklamalar ile bozulduğu bir akıcılık bozukluğudur. Okul öncesi dönemde başlayan kekemelik, çoğu çocukta kendiliğinden düzelirken bir kısmında kalıcı hale gelir ve okul çağıyla birlikte yeni bir boyut kazanır: <strong>çevrenin farkındalığı</strong>.</p>

<h3>Okul Çağında Neden Önemlidir?</h3>
<p>Okul çağındaki çocuk, akranlarından farklı konuştuğunun farkına varmaya başlar. Bu farkındalık; konuşma durumlarından kaçınma, sınıf içinde söz almama, telefonla konuşmaktan çekinme, hatta bazı durumlarda okula gitmek istememe gibi davranışlara yol açabilir. Kekemeliğin kendisi kadar, çocuğun kekemeliğe geliştirdiği <em>tutum</em> da terapide belirleyicidir.</p>

<h3>Ailelere Öneriler</h3>
<ul>
<li>Çocuğun konuşmasını <strong>bölmeden, tamamlamadan</strong> sabırla dinleyin.</li>
<li>"Yavaş konuş", "derin nefes al" gibi uyarılardan kaçının; bu uyarılar farkındalığı ve kaygıyı artırır.</li>
<li>Konuşma sırası bekleme gerektiren uzun cümleler yerine, size bakarak konuşmasına fırsat verin.</li>
<li>Aile içinde tempo biraz yavaşlatıldığında çocuğun konuşma akıcılığının da olumlu etkilendiğini gözleyeceksiniz.</li>
<li>Doğrudan kekemelikten çok, <strong>iletmeye çalıştığı mesaja</strong> odaklandığınızı davranışlarınızla hissettirin.</li>
</ul>

<h3>Öğretmenlere Öneriler</h3>
<ul>
<li>Sözlü katılımı zorunlu tutmak yerine kademeli katılım yolları (grup içinde okuma, kısa yanıtlar) sunun.</li>
<li>Sınıfta sıra alma kültürü oluşturun; aynı anda konuşan öğrenciler kekemeliği artırır.</li>
<li>Çocuğun kekemeliğini sınıfa açıklamayı, öncelikle çocuğun kendisiyle konuşarak kararlaştırın.</li>
<li>Akran zorbalığının erken işaretlerini izleyin ve gerektiğinde okul rehberlik servisi ile iş birliği yapın.</li>
</ul>

<h3>Ne Zaman Terapiye Başlanmalı?</h3>
<p>Altı aydan uzun süren, şiddeti artan, eşlik eden kaçınma davranışları (göz temasını kesme, kelime değiştirme, konuşma durumlarından uzaklaşma) ile seyreden ya da ailede kekemelik öyküsü bulunan olgularda vakit kaybetmeden bir dil ve konuşma terapistinden değerlendirme alınmalıdır. Okul çağı terapisi yalnızca konuşma akıcılığını değil; iletişim tutumunu, sınıf içi katılımı ve akademik motivasyonu da hedefler. Erken ve doğru planlanmış bir terapi ile çocuklar sınıf içinde kendilerini rahatça ifade eden, akıcı iletişimciler olabilirler.</p>
`,
  },
  {
    slug: "sinifinizda-konusma-bozuklugu-olan-ogrenciniz-var-ise-2",
    title: "Sınıfınızda Konuşma Bozukluğu Olan Öğrenciniz Var İse: 2",
    date: "2017-05-28",
    dateLabel: "Mayıs 28, 2017",
    categories: ["dil-ve-konusma-terapisi", "dil-ve-konusma-terapisti"],
    excerpt:
      "Öğretmenlere öneriler serisinin ikinci yazısında; sınıf içi dinleme kültürü, iletişim düzenlemeleri ve terapist-aile-öğretmen iş birliği ele alınıyor.",
    cover: "/covers/oneriler-2.svg",
    body: `
<p>Öğretmenlere öneriler serimizin ilk yazısında konuşma bozukluklarının sınıfta nasıl fark edilebileceğini ele almıştık. Bu yazıda ise <strong>sınıf içi iletişim ortamını</strong> konuşma güçlüğü olan öğrenciler için nasıl daha destekleyici hale getirebileceğinizi özetliyoruz.</p>

<h3>Dinleme Kültürü Oluşturun</h3>
<ul>
<li>Sınıfta <strong>tek sözcü kuralı</strong> net ve tutarlı olsun. Bir öğrenci konuşurken diğerlerinin sözünü kesmesini alışkanlıktan çıkarın.</li>
<li>Konuşan öğrenciyle göz teması kurun ve cümlesini bitirmesini bekleyin. Bekleme süresi, güçlüğü olan öğrencinin konuşma kaygısını belirgin şekilde azaltır.</li>
<li>Tahtaya yazarak, jest-mimikle veya sözel olarak ipucu vermeden önce öğrencinin kendi başına bulması için zaman tanıyın.</li>
</ul>

<h3>İletim Biçiminizi Düzenleyin</h3>
<ul>
<li>Yönergelerinizi kısa ve tek adımlı verin; uzun talimatları parçalara bölün.</li>
<li>Yeni kavramları anlatırken görsel destek, eş zamanlı yazılı not ve somut örneği bir arada kullanın. Bu, özellikle dilbozukluğu olan öğrencilerin dersi takip etmesini kolaylaştırır.</li>
<li>Tahtadaki içeriğin fotoğrafını çekmesine izin vermek veya özet not paylaşmak, yazarken konuşması aksayan öğrencinin dersten kopmasını önler.</li>
</ul>

<h3>Sözel Katılımı Çeşitlendirin</h3>
<p>Sözlü sınav ve yüksek sesle okuma, konuşma güçlüğü olan öğrenciler için en zorlayıcı durumlardır. Mümkün olduğunca alternatif katılım yolları sunun: el kaldırma, yazılı yanıt, küçük grup içinde sunum, kayıtlı ödev. Katılımı tamamen kaldırmak yerine <em>biçimini değiştirmek</em>, hem akademik beklentiyi korur hem de öğrenciyi iletişimden koparmaz.</li>

<h3>Düzeltme Yaparken Dikkat</h3>
<p>"Öyle denmez, tekrar söyle" yaklaşımı çoğu öğrencide konuşma durumuna karşı olumsuz tutum geliştirir. Bunun yerine doğru modeli yeniden sunun: öğrenci "kalemliyi getirdim" dediğinde "Tamam, kalemi getirdin" diyerek doğru biçimi duymasını sağlayın.</p>

<h3>İş Birliği Şart</h3>
<p>Terapide kazanılan becerilerin kalıcılığı, sınıf ve evde pekiştirilmesine bağlıdır. Ailenin ve terapistin bilgisi dahilinde sınıf içinde uygulayacağınız küçük düzenlemeleri paylaşın; terapistten sınıf için uygulanabilir hedefler isteyin. Unutmayın: sınıfta atacağınız küçük bir adım, terapide haftalarca çalışılan becerinin gerçek hayata taşınması demektir.</p>
`,
  },
  {
    slug: "sinifinizda-artikulasyon-fonolojik-bozuklugu-olan-ogrenciniz-var-ise-1",
    title: "Sınıfınızda Artikülasyon/Fonolojik Bozukluğu Olan Öğrenciniz Var İse: 1",
    date: "2017-05-22",
    dateLabel: "Mayıs 22, 2017",
    categories: ["artikulasyon-bozukluklari", "fonolojik-bozukluklar"],
    excerpt:
      "Öğretmenlere ipuçları: Artikülasyon ve fonolojik bozukluk nedir, sınıf içinde nasıl fark edilir, öğretmen neler yapabilir?",
    cover: "/covers/ogretmenlere-ipuclari.svg",
    body: `
<p>Sınıfta konuşması yaşıtlarına göre daha az anlaşılır olan öğrenciler, en sık karşılaşılan iletişim güçlüklerinden birini oluşturur. Bu öğrencilerin bir kısmında sorun sesletim düzeyindedir (<strong>artikülasyon bozukluğu</strong>), bir kısmında ise ses kuralları düzeyindedir (<strong>fonolojik bozukluk</strong>).</p>

<h3>Fark Nedir?</h3>
<ul>
<li><strong>Artikülasyon bozukluğu:</strong> Çocuk bazı sesleri hiç üretemez (r yerine y), farklı üretir (ş yerine s) veya sesleri düşürür. Sorun, o sesin motor olarak üretimiyle ilgilidir.</li>
<li><strong>Fonolojik bozukluk:</strong> Çocuk sesi fiziksel olarak çıkarabilir ancak dilin ses kurallarını sistematik olarak basitleştirir: her kelimenin son sesini düşürmek, tüm sert ünsüzleri yumuşatmak gibi. Sorun, seslerin zihindeki örgütlenmesiyle ilgilidir ve anlaşılırlığı artikülasyon bozukluğuna göre daha çok düşürür.</li>
</ul>

<h3>Sınıfta Nasıl Fark Edersiniz?</h3>
<ul>
<li>Öğrencinin konuşmasını yalnızca tanıyan kişiler (anne-babası, öğretmeni) anlayabiliyordur.</li>
<li>Aynı hatayı birçok kelimede ve tutarlı biçimde tekrarlıyordur.</li>
<li>4 yaşını geçmiş çocukta "r, ş, ç, j" dışındaki seslerde bile belirgin hatalar sürüyordur.</li>
<li>Öğrenci anlaşılmadığını fark edince konuşmaktan vazgeçmiş, çekingen bir profile bürünmüştür.</li>
</ul>

<h3>Öğretmen Olarak Neler Yapabilirsiniz?</h3>
<ul>
<li><strong>Sürekli düzeltmeyin.</strong> Her hatanın düzeltilmesi, öğrencinin konuşma isteğini kırar. İletişimin akışına odaklanın.</li>
<li><strong>Doğru model olun.</strong> Öğrencinin hatalı söylediği sözcüğü, cümlenizin içinde doğru biçimde tekrar edin.</li>
<li><strong>Zaman baskısını azaltın.</strong> Hızlı soru-cevap yarışmaları bu öğrenciler için yıpratıcıdır; bekleme süresi verin.</li>
<li><strong>Okuma sırasında destekleyin.</strong> Yüksek sesle okuma görevlerini kısa pasajlarla ve önceden çalışma fırsatı vererek yaptırın.</li>
<li><strong>Akran baskısını yönetin.</strong> Taklit eden, alay eden öğrencilere karşı sınıf içi normları net koyun.</li>
<li><strong>Aile ile erken iletişime geçin.</strong> Kalıcı hale gelmeden, bir dil ve konuşma terapistinden değerlendirme istemesini önerin; 5-6 yaş, terapi için altın dönemdir.</li>
</ul>

<p>Unutmayın: bozukluğu ne olursa olsun, sınıfta yapacağınız düzenlemeler terapi kadar belirleyicidir. Anlaşıldığını hisseden çocuk, konuştuğunu hisseden çocuktur.</p>
`,
  },
  {
    slug: "alici-dil-bozuklugu-olan-cocugunuz-icin-neler-yapabilirsiniz",
    title: "Alıcı Dil Bozukluğu Olan Çocuğunuz İçin Neler Yapabilirsiniz?",
    date: "2017-05-01",
    dateLabel: "Mayıs 1, 2017",
    categories: ["alici-dil-bozuklugu", "erken-mudahale"],
    excerpt:
      "Çocuğunuza sık sık kitap okuyun: Alıcı dil bozukluğunda evde uygulanabilecek, kanıta dayalı ve uygulanabilir öneriler.",
    cover: "/covers/kitap-okuyun.svg",
    body: `
<p>Dil, iki yönlü bir sistemdir: <em>alıcı dil</em> duyduklarımızı anlamamızı, <em>ifade edici dil</em> ise kendimizi anlatmamızı sağlar. Alıcı dil bozukluğu olan çocuklar, söylenenleri yaşından beklenen düzeyde anlayamaz; uzun cümleleri, sıralı yönergeleri ve soyut kavramları takip etmekte güçlük çeker. "Dinlemiyor" sanılan bu çocukların asıl sorunu duymak değil, <strong>dil kodunu çözümleyememektir</strong>.</p>

<h3>Çocuğunuza Sık Sık Kitap Okuyun</h3>
<p>Ortak kitap paylaşımı, alıcı dili desteklemenin en güçlü yollarından biridir. Ancak önemli olan <em>nasıl</em> okuduğunuzdur:</p>
<ul>
<li>Kelime kelime okumak yerine resmi gösterip adlandırın, sonra basit cümlelerle anlatın.</li>
<li>Her sayfada durup bir soru sorun; yanıt veremese de kendiniz cevaplayıp tekrarlayın.</li>
<li>Yeni kelimeleri resimle eşleştirin: "Bu bir merdiven. Merdivenden çıkıyoruz."</li>
<li>Aynı kitabı tekrar tekrar okumaktan çekinmeyin; tekrar, alıcı dilde öğrenmenin temelidir.</li>
</ul>

<h3>Günlük Hayatta Yapabilecekleriniz</h3>
<ul>
<li><strong>Yönergeleri kısaltın.</strong> "Oyuncaklarını topla, ellerini yıka ve gel" yerine tek tek verin; her basamakta onay alın.</li>
<li><strong>Duygu ve olayları seslendirin.</strong> Yaptığınız her işi kısa cümlelerle anlatın ("Şimdi su dolduruyorum. Bardağa su koyuyorum."). Dil gürültüsü, dil öğrenimini besler.</li>
<li><strong>Görsel destek kullanın.</strong> Resimli çizelgeler, adım adım fotoğraflar; duyduğunu tutmakta zorlanan çocuğun hafızasına kol kanat gerer.</li>
<li><strong>Seçenek sunun.</strong> Açık uçlu "Ne istersin?" yerine "Elma mı, muz mu?" diye sorun; hem anlaşmayı hem sözel ifadeyi kolaylaştırır.</li>
<li><strong>İletişimi çocuğun ilgi alanında kurun.</strong> Odaklandığı oyunun yanına geçin, onun başlattığı etkinliği dil ile eşleştirin.</li>
<li><strong>Söz verip tutun.</strong> "İki dakika sonra parka gideceğiz" cümlesi, zaman kavramını ve dili güvenilir bir sistem olarak deneyimlemesini sağlar.</li>
</ul>

<h3>Ne Zaman Uzman Desteği?</h3>
<p>İki yaşında tek kelimelik ifadeleri yoksa, üç yaşında iki kelimelik birleştirmeler başlamadıysa ya da yönergeleri sık sık göz teması kurmadan/tekrar isteyerek geçiştiriyorsa, bir dil ve konuşma terapistinden değerlendirme alın. Alıcı dil bozukluğu erken ve yoğun müdahale ile belirgin şekilde geriler; ev, terapi programının en güçlü tamamlayıcısıdır.</p>
`,
  },
  {
    slug: "basarili-bir-konusma-terapisi-nasil-olur",
    title:
      "Başarılı Bir Konuşma Terapisi Nasıl Olur? İyi Bir Konuşma Terapisti mi, İyi Bir Konuşma Terapisi mi?",
    date: "2017-04-18",
    dateLabel: "Nisan 18, 2017",
    categories: ["dil-ve-konusma-terapisi", "dil-ve-konusma-terapisti", "erken-mudahale"],
    excerpt:
      "İyi bir gelişim değerlendirmesi ve doğru tanı, doğru anlamlı hedefler, küçük adımlar ilkesi ve uygun pekiştireç sistemi: başarılı terapinin dört taşıyıcı kolonu.",
    cover: "/covers/basarili-terapi.svg",
    body: `
<p>Aileler sıkça şu soruyu sorar: "İyi bir terapist bulsam sorun çözülür mü?" Cevap tek başına "evet" değil. Çünkü başarı; kişiden çok, <strong>doğru kurgulanmış bir terapi sürecinin</strong> ürünüdür. Peki başarılı bir konuşma terapisinin taşıyıcı kolonları nelerdir?</p>

<h3>1. İyi Bir Gelişim Değerlendirmesi ve Doğru Tanı</h3>
<p>Her terapinin temelinde sağlam bir değerlendirme yatar. Aile-çocuk öyküsü, odyolojik ve nörolojik raporların incelenmesi, oyun gözllemi ve standart testlerden oluşan bütüncül bir değerlendirme yapılmadan; yalnızca "konuşmuyor" şikâyetiyle başlanan terapi, hedefi yanlış koyar. Doğru tanı, doğru terapidir.</p>

<h3>2. Doğru ve Anlamlı Hedefler</h3>
<p>Hedef; test protokolünden kopyalanmış bir ses değil, çocuğun <strong>günlük yaşamında işine yarayacak</strong> bir iletişim becerisi olmalıdır. "R sesini üretmek" bir araçtır; asıl hedef, çocuğun adını söyletebilen, marketten istediğini isteyebilen, arkadaşına oyun önerebilen bir iletişimci olmasıdır. Anlamlı hedef, ailenin de terapistin de aynı yere bakmasını sağlar.</p>

<h3>3. Küçük Adımlar İlkesi</h3>
<p>Beceriler merdiven gibi öğretilir. Sessiz bir odada tek başına üretilen bir ses; hece, kelime, cümle, konuşma dili ve genelleme basamaklarından geçmeden gerçek kazanç olmaz. Terapi planında bu basamaklar görünür olmalı; aile, çocuğun hangi basamakta olduğunu ve sıradaki basamağı bilmelidir. Bir seans "iyi geçti" cümlesi, ancak hangi adımda kalıcılaşıldığını anlatıyorsa bir anlam taşır.</p>

<h3>4. Uygun Pekiştireç Sistemi</h3>
<p>Çocuğu bir beceriye bağlayan şey motivasyondur. Pekiştireç; yaşa, ilgi alanına ve becerinin zorluğuna göre bireyselleştirilmeli; sosyal ödül (alkış, sarılma, birlikte oyun) zamanla doğal pekiştirecin (iletişimin kendi kazancı) yerini alacak biçimde planlanmalıdır. Her çocukta aynı pekiştireç çalışmaz; iyi bir terapist pekiştireç repertuvarını aile ile birlikte sürekli günceller.</p>

<h3>Peki Ya Terapist?</h3>
<p>İşte tam bu noktada "iyi terapist" devreye girer: Değerlendirmeyi doğru yapan, hedefi aileyle ortak kuran, küçük adımları tutarlı işleyen, verileri izleyen ve işe yaramayan yöntemi değiştiren terapist. İyi terapist, kendine değil <strong>iyi terapiye</strong> bağımlı bir süreç kuran kişidir. Terapi bitip çocuk kendi başına iletişim kurabildiğinde, asıl kazanç ortaya çıkar.</p>

<p>Bir başka deyişle: İyi bir konuşma terapisti, iyi bir konuşma terapisini mümkün kılandır. Önemli olan, o sürecin evde ve okulda da yaşatılmasıdır.</p>
`,
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function postsByCategory(slug: string): Post[] {
  return posts.filter((p) => p.categories.includes(slug));
}

export function latestPosts(n = 4): Post[] {
  return [...posts]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, n);
}

export const introParagraph =
  "Erken müdahalenin önemi; risk faktörlerinin belirlenerek önlenmesi amacıyla; aileden alınan aile-çocuk öyküsü, hekim ve hastanelerden alınan odyolojik, nörolojik ve fiziksel değerlendirme raporları temel alınarak, çocuğun genel gelişiminin değerlendirilmesi, dil ve konuşma gelişiminin ayrıntılı değerlendirilmesi terapi ve danışmanlık hizmetlerimizin içinde yer almaktadır. Konuşma ve ses bozuklukları uzmanının görev alanları içinde yer alan konuşma terapisi öncesinde konuşma ve ses bozukluklarının değerlendirilip, tanılanması ve sonrasına terapi/tedavi sürecinde Ankara'da konuşma terapisti hizmeti vermekteyiz.";

export const beneficiaries = {
  left: [
    "Kekemelik",
    "Artikülasyon Bozuklukları",
    "İşitme Kaybı",
    "Fonolojik Bozukluklar",
    "Dizartri (Serebral Palsi ve diğer motor konuşma bozuklukları)",
    "Yarık Damak Dudak",
  ],
  right: [
    "Otizm",
    "Disleksi (Özgün Öğrenme Güçlüğü)",
    "Hızlı/Bozuk Konuşma",
    "Apraksi",
    "Yaygın Gelişimsel Bozukluklar",
    "Asperger Sendromu",
    "Gecikmiş Konuşma",
  ],
};
