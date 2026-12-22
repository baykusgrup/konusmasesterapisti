# konusmasesterapisti.com — Yeniden Doğan Site

Ankara dil, konuşma ve ses terapisti **Sermîn Kumdakcı**'ya ait eski
`konusmasesterapisti.com` WordPress sitesinin, **Next.js 15** ile
yeniden yazılmış halidir. Site Vercel'de yayınlanır ve GitHub'daki
`baykusgrup` hesabında barındırılır.

> **Önemli:** Eski WordPress veritabanı yedeği (yazı içerikleri ve
> yorumlar) hiçbir arşivde bulunamadı; elimizde yalnızca eski ana
> sayfanın tam ekran görüntüsü ve logo görseli vardı. Sitenin tüm
> yapısı (menü, hizmetler, kategoriler, iletişim bilgileri ve 5 yazının
> başlık/tarihleri) ekran görüntüsünden birebir çıkarılmış, yazı
> içerikleri başlıklarına uygun biçimde yeniden kaleme alınmıştır.
> Eski yazı metinleri veya yorumlar ele geçerse `src/lib/content.ts`
> içinden kolayca değiştirilebilir.

## Teknoloji

- Next.js 15 (App Router) + React 19 + TypeScript
- Sabit CSS (`src/app/globals.css`) — ek UI kütüphanesi yok
- Tüm içerik tip güvenli biçimde `src/lib/content.ts` içinde tutulur
  (statik site; veritabanı gerekmez)

## Sayfalar

| Rota              | İçerik                                              |
| ----------------- | --------------------------------------------------- |
| `/`               | Ana sayfa (hero, hizmetler, değerlendirme paketi, kimler yararlanır, son yazılar, CTA) |
| `/hakkinda`       | Sermîn Kumdakcı — çalışma alanları ve yaklaşım      |
| `/hizmetler`      | 8 hizmet kartı + çocuk gelişimi değerlendirme paketi |
| `/blog`           | Tüm yazılar                                         |
| `/blog/[slug]`    | Yazı detayı + ilgili yazılar                        |
| `/kategori/[slug]`| 18 kategori sayfası (eski sitedeki kategoriler)     |
| `/iletisim`       | Fonomer Ankara adres, telefon, e-posta              |

## Yerel Geliştirme

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # üretim derlemesi
```

## Vercel'e Yayın

Token'ı ortam değişkeni olarak verip dosya yükleme API'sini kullanabilirsiniz:

```bash
VERCEL_TOKEN=*** VERCEL_SCOPE=<teamId> python3 scripts/deploy_vercel.py
```

Veya Vercel dashboard'da GitHub reposu (`baykusgrup/konusmasesterapisti`)
ile otomatik build başlatabilirsiniz (framework: Next.js, varsayılan ayarlar).

## GitHub

```bash
git init && git add -A && git commit -m "..."
gh repo create baykusgrup/konusmasesterapisti --public --source=. --push
```

## Notlar

- Yazılar, kategoriler, hizmetler ve iletişim bilgileri
  `src/lib/content.ts` dosyasından yönetilir; kod değişikliği gerekmez.
- Kapak görselleri `public/covers/*.svg` dosyalarında, eski sitedeki
  kapak temaları referans alınarak yeniden üretilmiştir.
- Logo: `public/logo.jpg` (orijinal `dktson-1.jpg`).
