import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { detailingServices, detailingCitySlugs } from "@/data/detailing";
import { cities } from "@/data/cities";
import WhyChooseUsDetailing from "@/components/WhyChooseUsDetailing";
import DetailingServicesLinks from "@/components/DetailingServicesLinks";
import DetailingContacts from "@/components/DetailingContacts";
import DetailingServiceCard from "@/components/DetailingServiceCard";
import { isMajorByGeo, isTwinCity } from "@/lib/seo-geo";
import {
  detailingCityHref,
  detailingServiceHref,
  isHomeCity,
} from "@/lib/paths";

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return detailingCitySlugs.map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { city } = await params;
  const cityData = cities.find((c) => c.slug === city);
  if (!cityData) return { title: "Страница не найдена" };

  const cityPrep = cityData.namePrepositional || cityData.name;
  const isTwin = isTwinCity(city);
  const isMajor = isTwin || isMajorByGeo(city);
  const title = isTwin
    ? `Детейлинг ${cityData.name} — студия Nexton | оклейка от 660, тонировка от 330, химчистка`
    : isMajor
      ? `Детейлинг ${cityData.name} — оклейка, тонировка, химчистка | Nexton`
      : `Детейлинг-студия Nexton в ${cityPrep} — оклейка, тонировка, химчистка`;
  const canonical = `https://nexton.vip${detailingCityHref(city)}`;

  return {
    title: { absolute: title },
    description: isTwin
      ? `Детейлинг в ${cityPrep}: оклейка плёнкой от 660 BYN, тонировка по ГОСТ от 330 BYN, химчистка салона, полировка, керамика. Студия Nexton. Запись +375 (29) 711-50-91`
      : isMajor
        ? `Детейлинг для клиентов из ${cityData.nameGenitive || cityData.name}: оклейка плёнкой от 660 BYN, тонировка от 330 BYN, химчистка салона. Студия Nexton. +375 (29) 711-50-91`
        : `Детейлинг-студия Nexton в ${cityPrep}: оклейка авто защитной плёнкой от 660 BYN, тонировка по ГОСТ от 330 BYN, химчистка салона, полировка, керамика, антикор. Звоните: +375297115091`,
    keywords: [
      `детейлинг ${cityData.name}`,
      `детейлинг-студия ${cityData.name}`,
      `детейлинг студия ${cityPrep}`,
      `оклейка авто ${cityData.name}`,
      `тонировка авто ${cityData.name}`,
      `тонировка ${cityData.name}`,
      `химчистка авто ${cityData.name}`,
      `химчистка салона авто`,
      `полировка кузова ${cityData.name}`,
    ],
    alternates: { canonical },
    openGraph: {
      title,
      description: `Оклейка, тонировка, химчистка, полировка, керамика в детейлинг-студии Nexton в ${cityPrep}.`,
      url: canonical,
      siteName: "Nexton",
      images: [
        { url: "/detailing-hero-poster.jpg", width: 1920, height: 1080 },
      ],
      locale: "ru_RU",
      type: "website",
    },
  };
}

export default async function DetailingCityPage({ params }: PageProps) {
  const { city } = await params;
  const cityData = cities.find((c) => c.slug === city);
  if (
    !cityData ||
    !detailingCitySlugs.includes(city as (typeof detailingCitySlugs)[number])
  )
    notFound();

  const cityPrep = cityData.namePrepositional || cityData.name;
  const home = isHomeCity(city);
  const twinFirst = ["polotsk", "novopolotsk"];
  const otherCities = home
    ? cities
        .filter((c) =>
          detailingCitySlugs.includes(
            c.slug as (typeof detailingCitySlugs)[number],
          ),
        )
        .filter((c) => c.slug !== city)
        .sort((a, b) => {
          const ai = twinFirst.indexOf(a.slug);
          const bi = twinFirst.indexOf(b.slug);
          if (ai === -1 && bi === -1) return 0;
          if (ai === -1) return 1;
          if (bi === -1) return -1;
          return ai - bi;
        })
    : [];

  return (
    <main className="min-h-screen bg-white dark:bg-black pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoDetailing",
            name: `Детейлинг-студия Nexton в ${cityData.name}`,
            alternateName: `Nexton Detailing ${cityData.name}`,
            description: `Детейлинг-студия Nexton в ${cityPrep}: оклейка, тонировка, химчистка, полировка, керамика, антикор.`,
            url: `https://nexton.vip${detailingCityHref(city)}`,
            telephone: "+375297115091",
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              streetAddress: home
                ? "ул. Строительная 21в/3, блок 9, бокс 3"
                : undefined,
              addressLocality: cityData.name,
              addressRegion: home ? "Витебская область" : undefined,
              addressCountry: cityData.country,
            },
            areaServed: { "@type": "City", name: cityData.name },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Услуги детейлинг-студии",
              itemListElement: detailingServices.map((s) => ({
                "@type": "Offer",
                name: s.name,
                priceCurrency: cityData.currency,
                price: s.priceFrom,
              })),
            },
          }),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4">
        <nav
          className="text-sm text-gray-500 dark:text-gray-400 mb-3 sm:mb-4"
          aria-label="Хлебные крошки"
        >
          <Link
            href="/"
            className="hover:text-black dark:hover:text-white transition-colors focus:outline-none focus-visible:underline"
          >
            Главная
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          {home ? (
            <span className="text-black dark:text-white font-medium">
              Детейлинг-студия
            </span>
          ) : (
            <>
              <Link
                href="/detailing"
                className="hover:text-black dark:hover:text-white transition-colors focus:outline-none focus-visible:underline"
              >
                Детейлинг-студия
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span className="text-black dark:text-white font-medium">
                {cityData.name}
              </span>
            </>
          )}
        </nav>
      </div>

      <header className="relative w-full overflow-hidden mb-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-[center_70%] sm:bg-center"
          style={{ backgroundImage: "url(/detailing-hero-poster.jpg?v=m5)" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1e3a5f]/40 dark:bg-black/50"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 md:py-32 text-center">
          <p className="text-sm sm:text-base font-semibold tracking-[0.2em] uppercase text-[#a8c4e8] mb-4 hero-fade-in">
            Nexton Detailing
          </p>
          <h1
            lang="ru"
            className="text-[2rem] sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-[1.05] tracking-tight text-balance hero-slide-in"
          >
            Детейлинг-студия в {cityPrep}
          </h1>
          <p
            lang="ru"
            className="mt-4 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed hero-fade-in"
            style={{ animationDelay: "80ms" }}
          >
            Оклейка защитной плёнкой, тонировка по ГОСТ, химчистка салона,
            полировка, керамика и антикор — услуги студии Nexton.
          </p>
          <div
            className="mt-10 flex flex-wrap justify-center gap-4 hero-fade-in"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="tel:+375297115091"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#1e3a5f] hover:bg-gray-100 font-semibold rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e3a5f]"
              aria-label={`Позвонить в детейлинг-студию в ${cityPrep}`}
            >
              <span aria-hidden="true">📞</span> Позвонить
            </a>
            <a
              href="https://t.me/+375297115091"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/80 text-white hover:bg-white hover:text-[#1e3a5f] font-semibold rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e3a5f]"
              aria-label={`Написать в Telegram детейлинг-студии в ${cityPrep}`}
            >
              <span aria-hidden="true">💬</span> Telegram
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section aria-labelledby="services-title" className="mb-16">
          <h2
            id="services-title"
            className="text-3xl font-bold text-black dark:text-white mb-8 text-center"
          >
            Услуги детейлинг-студии в {cityPrep}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {detailingServices.map((service) => (
              <DetailingServiceCard
                key={service.slug}
                service={service}
                href={detailingServiceHref(city, service.slug)}
                currency={cityData.currency}
                ariaLabel={`${service.name} в ${cityPrep} — от ${service.priceFrom} ${cityData.currency}`}
              />
            ))}
          </div>
        </section>
      </div>

      <WhyChooseUsDetailing />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <DetailingServicesLinks
          city={city}
          title={`Все услуги детейлинга в ${cityPrep}`}
        />
      </div>

      <DetailingContacts cityName={cityData.name} showMap={home} />

      {home && otherCities.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <section aria-labelledby="cities-title">
            <div className="text-center mb-10">
              <h2
                id="cities-title"
                className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-3"
              >
                Детейлинг по городам
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Услуги студии Nexton для клиентов из других городов.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  href={detailingCityHref(c.slug)}
                  className="group relative flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-200 dark:border-gray-800 bg-gradient-to-br from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e3a5f] dark:focus-visible:ring-[#7a9bcb] focus-visible:ring-offset-2"
                  aria-label={`Детейлинг-студия Nexton в ${c.namePrepositional || c.name}`}
                >
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#1e3a5f]/10 dark:bg-[#7a9bcb]/15 text-[#1e3a5f] dark:text-[#7a9bcb] shrink-0 group-hover:scale-110 transition-transform duration-300"
                  >
                    <MapPin className="w-5 h-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-lg font-bold text-black dark:text-white group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] transition-colors">
                      {c.name}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}

      {!home && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <div className="text-center pb-16">
            <Link
              href="/detailing"
              className="inline-flex items-center gap-2 text-[#1e3a5f] dark:text-[#7a9bcb] hover:underline font-medium focus:outline-none focus-visible:underline"
            >
              ← Детейлинг в Полоцке и другие города
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
