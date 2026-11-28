import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import CookieConsent from "@/components/CookieConsent";
import PWAPrompt from "@/components/PWAPrompt";
import Footer from "@/components/Footer";
import MobileStickyCta from "@/components/MobileStickyCta";
import PartnershipBanner from "@/components/PartnershipBanner";
import PartnershipModal from "@/components/PartnershipModal";
import "./globals.css";

const inter = Inter({ subsets: ["cyrillic"] });

export const metadata: Metadata = {
  title: {
    default: "Автосервис Полоцк | Nexton",
    template: "%s | Nexton",
  },
  description:
    "Автосервис в Полоцке: ремонт вебасто и автономных отопителей, заправка и ремонт автокондиционера, кузов, вибростенд. С 2010 года. +375297115091",
  keywords: [
    "автосервис Полоцк",
    "автосервис Новополоцк",
    "автосервис Полоцк Новополоцк",
    "ремонт вебасто Полоцк",
    "Webasto Полоцк",
    "ремонт автономных отопителей Полоцк",
    "заправка автокондиционера Полоцк",
    "ремонт автокондиционеров Полоцк",
    "заправка и ремонт автокондиционера Полоцк",
    "кузовной ремонт Полоцк",
    "антикоррозийная обработка Полоцк",
    "антикор Полоцк",
    "ремонт китайских авто Полоцк",
    "ремонт радиаторов Полоцк",
    "аргонная сварка Новополоцк",
    "диагностика подвески Полоцк",
    "Nexton Полоцк Новополоцк",
  ],
  metadataBase: new URL("https://nexton.vip"),
  openGraph: {
    title: "Автосервис Полоцк | Nexton",
    description:
      "Автосервис в Полоцке: ремонт вебасто и автономных отопителей, заправка и ремонт автокондиционера. С 2010 года. Запись: +375 (29) 711-50-91.",
    url: "https://nexton.vip",
    siteName: "Nexton",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "ru_RU",
    type: "website",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Nexton",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        {/* Базовые мета-теги */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* PWA - самое важное! */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Nexton" />
        <meta name="theme-color" content="#1e3a5f" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Для iOS иконки */}
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link
          rel="apple-touch-icon"
          sizes="152x152"
          href="/icons/icon-152x152.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/icons/icon-180x180.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="167x167"
          href="/icons/icon-167x167.png"
        />

        {/* Для поисковиков - чтобы видели PWA */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="application-name" content="Nexton" />

        {/* Дополнительные фавиконы (для обратной совместимости) */}
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              "@id": "https://nexton.vip/#business",
              name: "Автосервис Nexton",
              alternateName: ["Автосервис в Полоцке", "Nexton"],
              description:
                "Автосервис в Полоцке: ремонт вебасто и автономных отопителей, заправка и ремонт автокондиционера, кузовной, радиаторы, антикор, вибростенд.",
              url: "https://nexton.vip",
              telephone: "+375297115091",
              address: {
                "@type": "PostalAddress",
                streetAddress: "ул. Строительная 21в/3, блок 9, бокс 3",
                addressLocality: "Полоцк",
                addressRegion: "Витебская область",
                postalCode: "211400",
                addressCountry: "BY",
              },
              areaServed: [
                { "@type": "City", name: "Полоцк" },
                { "@type": "City", name: "Новополоцк" },
              ],
              openingHours: "Mo-Fr 10:00-18:00",
              knowsAbout: [
                "автосервис",
                "ремонт вебасто",
                "ремонт автономных отопителей",
                "заправка и ремонт автокондиционера",
                "кузовной ремонт",
                "ремонт бензиновых китайских автомобилей",
                "диагностика подвески",
                "аргонная сварка",
                "антикоррозийная обработка",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://nexton.vip/#website",
              url: "https://nexton.vip",
              name: "Nexton",
              alternateName: "Автосервис Полоцк",
              description:
                "Автосервис в Полоцке: ремонт вебасто и автономных отопителей, заправка и ремонт автокондиционера.",
              publisher: { "@id": "https://nexton.vip/#business" },
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Бегущая строка над шапкой */}
          <PartnershipBanner />
          <Navbar />
          {/* Отступ = баннер 36px + шапка (~72–76px), с небольшим запасом под крошки. */}
          <main className="min-h-screen bg-white dark:bg-black pt-[112px] sm:pt-[116px]">
            {children}
          </main>
          <Footer />
          <MobileStickyCta />
          <CookieConsent />
          <PWAPrompt />
          {/* Модалка при входе */}
          <PartnershipModal />
        </ThemeProvider>
      </body>
    </html>
  );
}
