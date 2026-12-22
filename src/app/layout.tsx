import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ankara Dil, Konuşma ve Ses Terapisti | Konuşma Ses Terapisti",
    template: "%s | Konuşma Ses Terapisti",
  },
  description: site.description,
  keywords: [
    "konuşma terapisi",
    "dil ve konuşma terapisti Ankara",
    "kekemelik tedavisi",
    "artikülasyon bozukluğu",
    "otizm konuşma terapisi",
    "ses terapisi Ankara",
    "Fonomer Ankara",
    "Sermîn Kumdakcı",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
