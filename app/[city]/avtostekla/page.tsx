import { notFound } from "next/navigation";
import { cities } from "@/data/cities";
import { services } from "@/data/services";
import Link from "next/link";
import { Car, Droplets, Sparkles, Wrench } from "lucide-react";
import type { Metadata } from "next";
import ReviewsSection from "@/components/ReviewsSection";
import {
  geoPhrase,
  isLocalMarket,
  landingKeywords,
  landingTitle,
  remoteGeoRobots,
  schemaAreaServed,
  schemaProvider,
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
  const title = landingTitle(
    "Автостекла",
    city,
    cityData.name,
    cityData.nameGenitive || cityData.name,
    cityPrep,
  );

  return {
    title: {
      absolute: title,
    },
    description: isLocalMarket(city)
      ? `Автостекла в ${cityPrep}: продажа, установка и замена лобового стекла, ремонт сколов и трещин, полировка. Nexton, ул. Строительная 21в/3. +375 (29) 711-50-91`
      : `Автостекла для клиентов из ${cityData.nameGenitive || cityData.name}: замена лобового, ремонт сколов и трещин в Полоцке. Nexton. +375 (29) 711-50-91`,
    keywords: landingKeywords(city, [
      "автостекла",
      "автостекло",
      "продажа автостекол",
      "установка автостекла",
      "ремонт автостекол",
      "замена автостекла",
      "замена лобового стекла",
      "ремонт сколов на лобовом стекле",
      "ремонт трещин на лобовом стекле",
      "полировка лобового стекла",
      "полировка автостекол",
    ]),
    openGraph: {
      title,
      description: `Автостекла в ${cityPrep}: замена лобового стекла, ремонт сколов и трещин, полировка.`,
      url: `https://nexton.vip${categoryLandingHref(city, "avtostekla")}`,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://nexton.vip${categoryLandingHref(city, "avtostekla")}`,
    },
    ...remoteGeoRobots(city),
  };
}

export default async function AvtosteklaPage({ params }: PageProps) {
  const { city } = await params;
  const cityData = cities.find((c) => c.slug === city);
  if (!cityData) notFound();

  const cityPrep = cityData.namePrepositional || cityData.name;
  const geo = geoPhrase(city, cityPrep);

  const glassServices = services.filter((s) => s.category === "avtostekla");

  const serviceIcons: Record<string, React.ElementType> = {
    "Замена автостекла": Car,
    "Ремонт трещин и сколов автостекла": Wrench,
    "Полировка автостекол": Sparkles,
  };

  const faqItems = [
    {
      question: "Продаёте автостекло или только ставите своё?",
      answer:
        "Продаём и устанавливаем. Подбираем стекло под марку и модель — оригинал или качественный аналог — и согласовываем вариант до начала работ.",
    },
    {
      question: "Можно ли отремонтировать трещину или скол без замены?",
      answer:
        "Да, если скол небольшой и трещина короткая, без выхода к краю стекла. Пришлите фото: скажем, ремонт или нужна замена.",
    },
    {
      question: "Сколько стоит замена или ремонт автостекла?",
      answer:
        "Стоимость зависит от модели, типа стекла и повреждения. Считаем после осмотра или по фото — без скрытых доплат.",
    },
    {
      question: "Делаете полировку лобового стекла?",
      answer:
        "Да. Полировка убирает потёртости от дворников, водный камень и лёгкие царапины. Глубокую трещину полировкой не закрываем — сначала ремонт или замена.",
    },
    {
      question: "Какие стёкла меняете?",
      answer:
        "Лобовое, боковые и заднее. Если на стекле датчик дождя, обогрев или камера — комплектацию уточняем по модели и фото.",
    },
  ];

  return (
    <main
      className="min-h-screen bg-white dark:bg-black"
      role="main"
      aria-label="Страница автостёкол"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Автостекла в ${cityPrep}`,
            description: `Продажа, установка и ремонт автостекол в ${geo}: замена лобового стекла, ремонт сколов и трещин, полировка.`,
            url: `https://nexton.vip${categoryLandingHref(city, "avtostekla")}`,
            provider: schemaProvider(),
            areaServed: schemaAreaServed(city, cityData.name),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Услуги по автостеклам",
              itemListElement: glassServices.map((service) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: service.name,
                  url: `https://nexton.vip${uslugaHref(city, service.slug)}`,
                },
              })),
            },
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
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          <span
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <Link
              href="/"
              className="hover:text-black dark:hover:text-white transition-colors"
              itemProp="item"
            >
              <span itemProp="name">Главная</span>
            </Link>
            <meta itemProp="position" content="1" />
          </span>
          <span aria-hidden="true">/</span>
          <span
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <Link
              href={`/${city}`}
              className="hover:text-black dark:hover:text-white transition-colors"
              itemProp="item"
            >
              <span itemProp="name">{cityData.name}</span>
            </Link>
            <meta itemProp="position" content="2" />
          </span>
          <span aria-hidden="true">/</span>
          <span
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <span className="text-black dark:text-white" itemProp="name">
              Автостёкла
            </span>
            <meta itemProp="position" content="3" />
          </span>
        </nav>

        <header className="mb-8" aria-labelledby="main-title">
          <h1
            id="main-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white mb-3"
            itemProp="headline"
          >
            Автостекла в {cityPrep}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Продажа, установка и ремонт автостекол: замена лобового стекла,
            ремонт сколов и трещин, полировка. Стоимость после осмотра.
          </p>
        </header>

        <article
          className="prose prose-lg max-w-none dark:prose-invert mb-10"
          itemScope
          itemType="https://schema.org/Article"
        >
          <h2>
            Продажа, установка и ремонт автостекол в {geo}
          </h2>
          <p>
            В{" "}
            <a
              href={`/${city}`}
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
            >
              Nexton в {geo}
            </a>{" "}
            продаём и ставим автостекло, делаем замену лобового стекла, меняем
            боковые и заднее, ремонтируем сколы и трещины, полируем лобовое.
            Работаем с легковыми автомобилями. Оценку делаем по осмотру или по
            фото. Адрес: Полоцк, ул. Строительная 21в/3.
          </p>

          <h3>Что делаем со стёклами</h3>
          <ul>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "zamena-avtostekla")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Замена автостекла
                </Link>
              </strong>{" "}
              — лобовое, боковые, заднее. Подбор стекла и установка с
              герметизацией
            </li>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "remont-treshchin-skolov")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Ремонт трещин и сколов
                </Link>
              </strong>{" "}
              — останавливаем повреждение, если стекло ещё ремонтопригодно
            </li>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "polirovka-avtostekol")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Полировка автостекол
                </Link>
              </strong>{" "}
              — потёртости от дворников, водный камень, лёгкие царапины
            </li>
          </ul>

          <h3>Продажа и установка</h3>
          <p>
            Стекло подбираем под конкретную модель: учитываем обогрев, датчик
            дождя, камеру и молдинги. Вариант — оригинал или аналог —
            согласовываем с вами. После установки проверяем посадку и
            герметичность.
          </p>

          <h3>Когда ремонт, когда замена</h3>
          <p>
            Небольшой скол и короткая трещина часто ремонтируются на месте.
            Длинная трещина к краю, повреждение внутреннего слоя или разбитое
            стекло — повод для замены. Решение принимаем после фото или осмотра,
            без навязывания лишних работ.
          </p>
        </article>

        <section aria-labelledby="services-title">
          <h2
            id="services-title"
            className="text-2xl font-bold text-black dark:text-white mb-6"
          >
            Услуги по автостеклам в {geo}
          </h2>
          <div
            className="grid sm:grid-cols-2 gap-6 mb-10"
            role="list"
            aria-label="Список услуг по автостеклам"
          >
            {glassServices.map((service) => {
              const Icon = serviceIcons[service.name] || Droplets;
              return (
                <Link
                  key={service.id}
                  href={uslugaHref(city, service.slug)}
                  className="group block rounded-2xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  role="listitem"
                  aria-label={`Подробнее об услуге: ${service.name}`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 group-hover:bg-[#1e3a5f]/10 dark:group-hover:bg-[#7a9bcb]/10 transition-colors"
                      aria-hidden="true"
                    >
                      <Icon className="w-6 h-6 text-[#1e3a5f] dark:text-[#7a9bcb]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-black dark:text-white group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] transition-colors mb-1">
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {service.description}
                      </p>
                      <span className="inline-block mt-3 text-sm text-[#1e3a5f] dark:text-[#7a9bcb] font-medium group-hover:translate-x-1 transition-transform">
                        Подробнее →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section
          className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 sm:p-8 mb-10 border border-gray-200 dark:border-gray-800"
          aria-labelledby="advantages-title"
        >
          <h2
            id="advantages-title"
            className="text-2xl font-bold text-black dark:text-white mb-4"
          >
            Почему автостекла в Nexton
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                title: "Продажа и установка в одном месте",
                text: "Подбираем стекло под модель и ставим сами",
              },
              {
                title: "Сначала ремонт, если стекло позволяет",
                text: "Скол и короткую трещину не всегда нужно менять целиком",
              },
              {
                title: "Оценка по фото",
                text: "Пришлите снимок повреждения — скажем ремонт или замена",
              },
              {
                title: "Прозрачная смета",
                text: "Стоимость называем после осмотра, без скрытых доплат",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] text-xl"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <div>
                  <h4 className="font-semibold text-black dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10" aria-labelledby="faq-title">
          <h2
            id="faq-title"
            className="text-2xl font-bold text-black dark:text-white mb-6"
          >
            Частые вопросы об автостеклах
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

        <article
          className="prose prose-lg max-w-none dark:prose-invert mb-10"
          itemScope
          itemType="https://schema.org/Article"
        >
          <h2>Как проходит работа с автостеклом в {geo}</h2>
          <ol>
            <li>
              <strong>Заявка</strong> — звонок, Telegram или фото повреждения
            </li>
            <li>
              <strong>Оценка</strong> — ремонт, полировка или замена
            </li>
            <li>
              <strong>Подбор стекла</strong> — если нужна замена или продажа
            </li>
            <li>
              <strong>Работа</strong> — ремонт скола, полировка или установка
            </li>
            <li>
              <strong>Сдача</strong> — проверка посадки, видимости и
              герметичности
            </li>
          </ol>

          <h3>Сколько стоит ремонт и замена автостекла в {geo}</h3>
          <p>
            Цена зависит от модели, типа стекла и повреждения. Фиксированных
            «цен с улицы» нет: называем стоимость после осмотра или по фото.
            Звоните, чтобы записаться: +375 (29) 711-50-91.
          </p>
        </article>

        <section
          className="bg-[#1e3a5f] dark:bg-[#1a2a3a] rounded-2xl p-6 sm:p-8 text-white"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title" className="text-2xl font-bold mb-4">
            Запишитесь на работы по автостеклам в {geo}
          </h2>
          <p className="text-white/80 mb-6">
            Пришлите фото скола, трещины или данные автомобиля — подскажем ремонт
            или замену и согласуем время.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+375297115091"
              className="px-6 py-3 bg-white text-[#1e3a5f] font-semibold rounded-xl hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1e3a5f]"
              aria-label="Позвонить в сервис Nexton"
            >
              📞 Позвонить
            </a>
            <a
              href="https://t.me/+375297115091"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1e3a5f]"
              aria-label="Написать в Telegram"
            >
              💬 Написать в Telegram
            </a>
          </div>
          <address className="text-white/60 text-sm mt-4 not-italic">
            Адрес: г. Полоцк, ул. Строительная 21в/3, блок 9, бокс 3
          </address>
        </section>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <ReviewsSection />
      </div>
    </main>
  );
}
