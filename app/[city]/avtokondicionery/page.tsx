import { notFound } from "next/navigation";
import { cities } from "@/data/cities";
import { services } from "@/data/services";
import Link from "next/link";
import { Wind, Wrench, Droplets, Search } from "lucide-react";
import type { Metadata } from "next";
import ReviewsSection from "@/components/ReviewsSection";
import {
  geoPhrase,
  isMajorByGeo,
  isTwinCity,
  landingKeywords,
} from "@/lib/seo-geo";
import { categoryLandingHref, uslugaHref } from "@/lib/paths";

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { city } = await params;
  const cityData = cities.find((c) => c.slug === city);
  if (!cityData) return { title: "Страница не найдена" };

  const cityPrep = cityData.namePrepositional || cityData.name;
  const geo = geoPhrase(city, cityPrep);
  const isMajor = isTwinCity(city) || isMajorByGeo(city);
  const title = isMajor
    ? city === "minsk"
      ? `Автокондиционеры для Минска — заправка от 50 Br | Nexton в Полоцке`
      : `Автокондиционеры ${cityData.name} — заправка от 50 Br, ремонт | Nexton`
    : `Заправка и ремонт автокондиционеров в ${geo} | Nexton`;

  return {
    title: { absolute: title },
    description: isMajor
      ? `Заправка и ремонт автокондиционеров для клиентов из ${cityData.nameGenitive || cityData.name}: от 50 Br, поиск утечек фреона, пайка трубок. Работы в Полоцке. +375 (29) 711-50-91`
      : `Заправка автокондиционера от 50 Br и ремонт утечек фреона в ${geo}. Автоклимат Nexton, ул. Строительная 21в/3. +375 (29) 711-50-91`,
    keywords: landingKeywords(city, [
      "заправка автокондиционера",
      "ремонт автокондиционеров",
      "автокондиционер",
      "автоклимат",
      "заправка кондиционера авто",
      "утечка фреона",
    ]),
    openGraph: {
      title,
      description: `Заправка от 50 Br, ремонт утечек фреона в ${geo}. Nexton.`,
      url: `https://nexton.vip${categoryLandingHref(city, "avtokondicionery")}`,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://nexton.vip${categoryLandingHref(city, "avtokondicionery")}`,
    },
  };
}

export default async function AvtokondicioneryPage({ params }: PageProps) {
  const { city } = await params;
  const cityData = cities.find((c) => c.slug === city);
  if (!cityData) notFound();

  const cityPrep = cityData.namePrepositional || cityData.name;
  const cityName = cityData.name;
  const geo = geoPhrase(city, cityPrep);
  const isMinsk = city === "minsk";
  const h1 = isMinsk
    ? "Автокондиционеры для Минска — работы в Полоцке"
    : `Заправка и ремонт автокондиционеров в ${geo}`;

  const acServices = services.filter((s) => s.category === "avtokondicionery");

  const serviceIcons: Record<string, React.ElementType> = {
    "zapravka-kondicionera": Droplets,
    "remont-kondicionera-utechki": Search,
    "payka-trubok-kondicionera": Wrench,
    "bakterialnaya-ochistka": Wind,
  };

  const faqItems = [
    {
      question: "Сколько стоит заправка автокондиционера?",
      answer:
        "Легковые от 50 Br, внедорожники и минивэны от 100 Br. В работу входят вакуум, фреон, масло и проверка системы.",
    },
    {
      question: "Почему кондиционер дует тёплым воздухом?",
      answer:
        "Чаще всего — утечка фреона, неисправный компрессор или забитый конденсатор. Сначала ищем утечку, затем заправляем.",
    },
    {
      question: "Нужно ли искать утечку перед заправкой?",
      answer:
        "Да, если фреон уходит быстрее 15% в год. Иначе заправка даст лишь краткий эффект. Делаем поиск утечек и ремонт, затем заправку.",
    },
  ];

  return (
    <main
      className="min-h-screen bg-white dark:bg-black"
      role="main"
      aria-label="Страница автокондиционеров"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoRepair",
            name: `Автокондиционеры Nexton — ${cityName}`,
            description: `Заправка и ремонт автокондиционеров в ${geo}. От 50 Br.`,
            url: `https://nexton.vip${categoryLandingHref(city, "avtokondicionery")}`,
            telephone: "+375297115091",
            address: {
              "@type": "PostalAddress",
              streetAddress: "ул. Строительная 21в/3, блок 9, бокс 3",
              addressLocality: "Полоцк",
              addressRegion: cityData.region,
              addressCountry: "BY",
            },
            areaServed: { "@type": "City", name: cityName },
            openingHours: "Mo-Fr 10:00-18:00",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-6 sm:pb-8">
        <nav
          className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3 sm:mb-4"
          aria-label="Хлебные крошки"
        >
          <Link href="/" className="hover:text-black dark:hover:text-white">
            Главная
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/${city}`}
            className="hover:text-black dark:hover:text-white"
          >
            {cityData.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-black dark:text-white">Автокондиционеры</span>
        </nav>

        <header className="mb-8" aria-labelledby="main-title">
          <h1
            id="main-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white mb-3"
          >
            {h1}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Заправка от 50 Br, поиск утечек фреона, пайка трубок, замена
            компрессора, бактериальная очистка. Автоклимат Nexton с 2010 года.
            Гарантия до 6 месяцев.
          </p>
        </header>

        <article className="prose prose-lg max-w-none dark:prose-invert mb-10">
          <h2>Автокондиционеры в {geo}: заправка и ремонт</h2>
          <p>
            {isMinsk
              ? "Принимаем клиентов из Минска в сервисе Nexton в Полоцке."
              : `В ${geo} принимаем на заправку и ремонт автокондиционеров.`}{" "}
            Вакуумируем систему, заправляем фреон и масло, ищем утечки УФ и
            азотом, паяем трубки аргоном.
          </p>
          <ul>
            <li>
              <strong>
                <Link href={uslugaHref(city, "zapravka-kondicionera")}>
                  Заправка автокондиционера
                </Link>
              </strong>{" "}
              — от 50 Br
            </li>
            <li>
              <strong>
                <Link href={uslugaHref(city, "remont-kondicionera-utechki")}>
                  Ремонт автокондиционеров
                </Link>
              </strong>{" "}
              — поиск и устранение утечек фреона
            </li>
            <li>
              <strong>
                <Link href={uslugaHref(city, "payka-trubok-kondicionera")}>
                  Пайка трубок
                </Link>
              </strong>{" "}
              — алюминий и медь аргоном
            </li>
            <li>
              <strong>
                <Link href={uslugaHref(city, "bakterialnaya-ochistka")}>
                  Бактериальная очистка
                </Link>
              </strong>{" "}
              — запах и бактерии из испарителя
            </li>
          </ul>
        </article>

        <section aria-labelledby="services-title">
          <h2
            id="services-title"
            className="text-2xl font-bold text-black dark:text-white mb-6"
          >
            Услуги автокондиционера в {geo}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-10" role="list">
            {acServices.map((service) => {
              const Icon = serviceIcons[service.slug] || Wind;
              return (
                <Link
                  key={service.id}
                  href={uslugaHref(city, service.slug)}
                  className="group block rounded-2xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  role="listitem"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800">
                      <Icon className="w-6 h-6 text-[#1e3a5f] dark:text-[#7a9bcb]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-black dark:text-white group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] mb-1">
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {service.description}
                      </p>
                      <span className="inline-block mt-3 text-sm text-[#1e3a5f] dark:text-[#7a9bcb] font-medium">
                        Подробнее →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mb-10" aria-labelledby="faq-title">
          <h2
            id="faq-title"
            className="text-2xl font-bold text-black dark:text-white mb-6"
          >
            Частые вопросы
          </h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5"
              >
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                  {item.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="bg-[#1e3a5f] dark:bg-[#1a2a3a] rounded-2xl p-6 sm:p-8 text-white"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title" className="text-2xl font-bold mb-4">
            Запись на автокондиционер
          </h2>
          <p className="text-white/80 mb-6">
            Заправка от 50 Br, ремонт утечек — смета до старта работ. Цены в
            BYN.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+375297115091"
              className="px-6 py-3 bg-white text-[#1e3a5f] font-semibold rounded-xl hover:bg-gray-100 transition-colors"
            >
              Позвонить
            </a>
            <a
              href="https://t.me/+375297115091"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors"
            >
              Telegram
            </a>
          </div>
          <address className="text-white/60 text-sm mt-4 not-italic">
            г. Полоцк, ул. Строительная 21в/3, блок 9, бокс 3
          </address>
        </section>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <ReviewsSection />
      </div>
    </main>
  );
}
