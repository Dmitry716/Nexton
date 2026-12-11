import { notFound } from "next/navigation";
import { cities } from "@/data/cities";
import { services } from "@/data/services";
import Link from "next/link";
import { Wrench, Car, Hammer, Paintbrush, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import ReviewsSection from "@/components/ReviewsSection";
import {
  geoPhrase,
  isLocalMarket,
  landingKeywords,
  landingTitle,
  remoteGeoRobots,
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
  const title = landingTitle(
    "Кузовной ремонт — покраска авто, PDR, рихтовка",
    city,
    cityData.name,
    cityData.nameGenitive || cityData.name,
    geo,
  );

  return {
    title: {
      absolute: title,
    },
    description: isLocalMarket(city)
      ? `Кузовной ремонт и покраска авто в ${geo}: стапель, PDR, споттер, алюминий. Гарантия 12 месяцев. Nexton. +375 (29) 711-50-91`
      : `Кузовной ремонт для клиентов из ${cityData.nameGenitive || cityData.name}: стапель, PDR, покраска в Полоцке. Nexton. +375 (29) 711-50-91`,
    keywords: landingKeywords(city, [
      "кузовной ремонт",
      "покраска авто",
      "рихтовка кузова",
      "беспокрасочное удаление вмятин",
      "PDR",
      "восстановление геометрии кузова",
      "покраска кузова",
      "ремонт кузова",
      "стапель",
      "ремонт бамперов",
    ]),
    openGraph: {
      title,
      description: `Кузовной ремонт в ${geo}: геометрия, PDR, покраска. Гарантия 12 месяцев.`,
      url: `https://nexton.vip${categoryLandingHref(city, "kuzovnoy-remont")}`,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://nexton.vip${categoryLandingHref(city, "kuzovnoy-remont")}`,
    },
    ...remoteGeoRobots(city),
  };
}

export default async function KuzovnoyRemontPage({ params }: PageProps) {
  const { city } = await params;
  const cityData = cities.find((c) => c.slug === city);
  if (!cityData) notFound();

  const cityPrep = cityData.namePrepositional || cityData.name;
  const geo = geoPhrase(city, cityPrep);

  const kuzovnyeServices = services.filter((s) => s.category === "kuzovnye");

  const serviceIcons: Record<string, React.ElementType> = {
    "Восстановление геометрии кузова на стапеле": Hammer,
    "Удаление вмятин без покраски методом PDR": Sparkles,
    "Удаление вмятин споттером под покраску": Car,
    "Ремонт алюминиевых кузовных панелей": Wrench,
    "Локальная покраска": Paintbrush,
    "Покраска кузова автомобиля": Paintbrush,
  };

  const faqItems = [
    {
      question: "Делаете ли локальную покраску?",
      answer:
        "Да. Локальная покраска — сколы, царапины и потёртости с подбором цвета и переходом. Оценка по фото. Если нужна покраска детали целиком или полная — тоже выполняем.",
    },
    {
      question: "Сколько стоит кузовной ремонт?",
      answer:
        "Стоимость зависит от объёма повреждений, необходимости стапеля и покраски. После осмотра составляем смету до начала работ — без скрытых доплат.",
    },
    {
      question: "Какие авто принимаете на кузовной ремонт?",
      answer:
        "Принимаем автомобили не старше 15 лет (с 2010 г. выпуска). Это связано с геометрией кузова и доступностью запчастей.",
    },
    {
      question: "Делаете ли удаление вмятин без покраски методом PDR?",
      answer:
        "Да. PDR — если лакокрасочное покрытие целое и металл ремонтопригоден. Оценка по фото бесплатно. Если краска повреждена — рихтовка споттером и покраска.",
    },
    {
      question: "Есть ли гарантия на кузовные работы?",
      answer:
        "Гарантия до 12 месяцев на выполненные работы. Условия уточняем при сдаче автомобиля.",
    },
  ];

  return (
    <main
      className="min-h-screen bg-white dark:bg-black"
      role="main"
      aria-label="Страница кузовного ремонта"
    >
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
        {/* Хлебные крошки (Breadcrumbs) - для SEO */}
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
              Кузовной ремонт
            </span>
            <meta itemProp="position" content="3" />
          </span>
        </nav>

        {/* HERO */}
        <header className="mb-8" aria-labelledby="main-title">
          <h1
            id="main-title"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white mb-3"
            itemProp="headline"
          >
            Кузовной ремонт в {geo}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Профессиональное восстановление кузова любой сложности. Работаем с
            2010 года. Гарантия до 12 месяцев.
          </p>
        </header>

        {/* ОГРАНИЧЕНИЕ ПО ВОЗРАСТУ АВТО */}
        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 sm:p-6 mb-8">
          <p className="text-amber-800 dark:text-amber-200 font-semibold text-base sm:text-lg flex items-center gap-2">
            <span className="text-2xl text-red-500">⚠️</span>
            На кузовной ремонт принимаются автомобили{" "}
            <strong>не старше 15 лет</strong> (с 2010 г. выпуска)
          </p>
          <p className="text-amber-700 dark:text-amber-300/80 text-sm mt-1">
            Это связано с особенностями восстановления геометрии и доступностью
            запчастей.
          </p>
        </div>

        {/* ВИДЕО */}
        <div
          className="relative w-full aspect-video rounded-2xl overflow-hidden mb-8 border border-gray-200 dark:border-gray-800 bg-gray-900"
          role="img"
          aria-label="Видео о кузовном ремонте"
        >
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/videos/blog/body-repair.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <span
                className="text-5xl sm:text-6xl block mb-2"
                aria-hidden="true"
              >
                🔧
              </span>
              <p className="text-xl sm:text-2xl font-bold">
                Кузовной ремонт любой сложности
              </p>
              <p className="text-sm sm:text-lg text-white/80">
                Восстановим кузов вашего автомобиля
              </p>
            </div>
          </div>
        </div>

        {/* КОНТЕНТ С SEO-ТЕКСТОМ */}
        <article
          className="prose prose-lg max-w-none dark:prose-invert mb-10"
          itemScope
          itemType="https://schema.org/Article"
        >
          <h2>Кузовной ремонт в {geo}: профессиональное восстановление</h2>
          <p>
            Кузовной ремонт — один из самых сложных видов ремонта автомобиля. Мы
            в{" "}
            <a
              href={`/${city}`}
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
            >
              Nexton в {geo}
            </a>{" "}
            выполняем полный спектр кузовных работ: от мелкой рихтовки до
            восстановления геометрии на стапеле.
          </p>

          <h3>Виды кузовного ремонта в {geo}</h3>
          <ul>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "vosstanovlenie-geometrii-kuzova")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Восстановление геометрии кузова на стапеле
                </Link>
              </strong>{" "}
              — правка лонжеронов, устранение перекосов после ДТП
            </li>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "bespokrasochnoe-udalenie-vmyatin")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Удаление вмятин без покраски методом PDR
                </Link>
              </strong>{" "}
              — град, парковочные удары и заломы с сохранением заводского ЛКП
            </li>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "rihtovka-kuzova")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Удаление вмятин споттером
                </Link>
              </strong>{" "}
              — вытяжка вмятин на стальных панелях под покраску
            </li>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "remont-alyuminievyh-paneley")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Ремонт алюминиевых кузовных панелей
                </Link>
              </strong>{" "}
              — вмятины, разрывы и трещины; споттер по алюминию, аргон, рихтовка
            </li>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "lokalnaya-pokraska")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Локальная покраска
                </Link>
              </strong>{" "}
              — сколы, царапины, потёртости с подбором цвета
            </li>
            <li>
              <strong>
                <Link
                  href={uslugaHref(city, "pokraska-kuzova")}
                  className="text-[#1e3a5f] dark:text-[#7a9bcb] underline hover:no-underline"
                >
                  Покраска кузова
                </Link>
              </strong>{" "}
              — покраска детали и полная покраска, подбор цвета по VIN
            </li>
            <li>
              <strong>Замена элементов кузова</strong> — крылья, двери, капот,
              бамперы
            </li>
          </ul>

          <h3>Почему выбирают Nexton для кузовного ремонта в {geo}</h3>
          <ul>
            <li>
              ✅ <strong>Профессиональное оборудование</strong> — стапель для
              правки кузова любой сложности
            </li>
            <li>
              ✅ <strong>Опыт с 2010 года</strong> — более 1000 восстановленных
              автомобилей
            </li>
            <li>
              ✅ <strong>Гарантия 12 месяцев</strong> — на все виды кузовных
              работ
            </li>
            <li>
              ✅ <strong>Собственный подбор цвета</strong> — точное попадание в
              цвет кузова
            </li>
            <li>
              ✅ <strong>Работаем со всеми марками</strong> — от ВАЗ до
              премиум-класса
            </li>
          </ul>
        </article>

        {/* УСЛУГИ */}
        <section aria-labelledby="services-title">
          <h2
            id="services-title"
            className="text-2xl font-bold text-black dark:text-white mb-6"
          >
            Наши услуги по кузовному ремонту в {geo}
          </h2>
          <div
            className="grid sm:grid-cols-2 gap-6 mb-10"
            role="list"
            aria-label="Список услуг кузовного ремонта"
          >
            {kuzovnyeServices.map((service) => {
              const Icon = serviceIcons[service.name] || Wrench;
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

        {/* ПРЕИМУЩЕСТВА */}
        <section
          className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 sm:p-8 mb-10 border border-gray-200 dark:border-gray-800"
          aria-labelledby="advantages-title"
        >
          <h2
            id="advantages-title"
            className="text-2xl font-bold text-black dark:text-white mb-4"
          >
            Преимущества кузовного ремонта в Nexton
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                title: "Профессиональный стапель",
                text: "Восстанавливаем геометрию кузова с точностью до миллиметра",
              },
              {
                title: "Вытяжка вмятин споттером",
                text: "Споттер, обратный молоток и рихтовка — готовим стальную деталь под покраску",
              },
              {
                title: "Удаление вмятин без покраски (PDR)",
                text: "Град, парковочные удары и локальные заломы без потери заводского ЛКП",
              },
              {
                title: "Алюминиевые панели",
                text: "Споттер по алюминию, аргонная сварка и инструменты для рихтовки",
              },
              {
                title: "Точный подбор цвета",
                text: "Используем профессиональный спектрофотометр",
              },
              {
                title: "Гарантия 12 месяцев",
                text: "На все виды кузовных работ",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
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
            Частые вопросы о кузовном ремонте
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

        {/* ДОПОЛНИТЕЛЬНЫЙ SEO-ТЕКСТ */}
        <article
          className="prose prose-lg max-w-none dark:prose-invert mb-10"
          itemScope
          itemType="https://schema.org/Article"
        >
          <h2>Как проходит кузовной ремонт в {geo}</h2>
          <ol>
            <li>
              <strong>Диагностика и оценка повреждений</strong> — осмотр
              автомобиля, составление сметы
            </li>
            <li>
              <strong>Восстановление геометрии</strong> — правка на стапеле (при
              необходимости)
            </li>
            <li>
              <strong>Рихтовка кузова</strong> — удаление вмятин без покраски
              методом PDR, споттер на стали или ремонт алюминиевых панелей
            </li>
            <li>
              <strong>Подготовка к покраске</strong> — шпаклёвка, грунтовка,
              шлифовка
            </li>
            <li>
              <strong>Покраска кузова</strong> — нанесение краски и лака
            </li>
            <li>
              <strong>Полировка</strong> — финальная обработка, удаление шагрени
            </li>
            <li>
              <strong>Сдача автомобиля</strong> — контроль качества, гарантия
            </li>
          </ol>

          <h3>Сколько стоит кузовной ремонт в {geo}</h3>
          <p>Стоимость кузовного ремонта зависит от нескольких факторов:</p>
          <ul>
            <li>
              Сложность повреждений (глубина вмятины, количество элементов)
            </li>
            <li>Необходимость замены деталей</li>
            <li>Тип покраски (полная или локальная)</li>
            <li>Марка автомобиля</li>
          </ul>
          <p>
            Мы проводим <strong>бесплатную диагностику</strong> и составляем
            точную смету до начала работ. Звоните, чтобы записаться на осмотр!
          </p>
        </article>

        {/* КОНТАКТЫ */}
        <section
          className="bg-[#1e3a5f] dark:bg-[#1a2a3a] rounded-2xl p-6 sm:p-8 text-white"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title" className="text-2xl font-bold mb-4">
            Запишитесь на кузовной ремонт в {geo}
          </h2>
          <p className="text-white/80 mb-6">
            Приедем, оценим повреждения и составим смету. Бесплатная диагностика
            перед ремонтом.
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

      {/* ОТЗЫВЫ */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <ReviewsSection />
      </div>
    </main>
  );
}
