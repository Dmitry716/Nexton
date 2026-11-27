import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import ReviewsSection from "@/components/ReviewsSection"; // ← ЭТО ДОБАВИТЬ
import CategoryCover from "@/components/CategoryCover";
import { services } from "@/data/services";
import { getCategoryPageHref, hasCategoryLandingPage } from "@/data/categories";
import { getBlogListVideo } from "@/data/categoryMedia";
import VkIcon from "@/components/icons/VkIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import YoutubeGallery from "@/components/YoutubeGallery";
import TikTokIcon from "@/components/icons/TikTokIcon";
import PaymentInfo from "@/components/PaymentInfo";
import {
  Thermometer,
  Wind,
  Truck,
  Flame,
  Wrench,
  Zap,
  Send,
  Car, // 👈 ДОБАВЬ
  ArrowRight, // 👈 ДОБАВЬТЕ ЭТО!
} from "lucide-react";
import type { Metadata } from "next";

const YANDEX_MAP_URL =
  "https://yandex.ru/map-widget/v1/?um=constructor%3A091537b61c73c1e9afc0a1a9fdee72b65a2a03cf0ed761b60d52a61f2d0ea669&source=constructor";

// ✅ ИМПОРТЫ ДЛЯ БЛОГА
import Link from "next/link";
import { articles } from "@/app/blog/data/articles";
import { Calendar, Clock } from "lucide-react";

// ✅ Функция форматирования даты для блога
function formatDate(dateString: string) {
  const date = new Date(dateString);
  const months = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

// Метаданные для главной — коммерческий title как до просадки (ключи впереди, бренд в конце)
export const metadata: Metadata = {
  title: {
    absolute:
      "Ремонт автокондиционеров, вебасто и систем охлаждения авто в Полоцке | Nexton",
  },
  description:
    "Автосервис Nexton в Полоцке и Новополоцке: ремонт вебасто и автономных отопителей, заправка и ремонт автокондиционера, кузовной, вибростенд. Ул. Строительная 21в/3. С 2010. +375 (29) 711-50-91",
  keywords: [
    "автосервис Полоцк",
    "автосервис Новополоцк",
    "ремонт вебасто Полоцк",
    "ремонт автокондиционеров Полоцк",
    "заправка автокондиционера Полоцк",
    "ремонт автономных отопителей",
    "антикор Полоцк",
    "вибростенд Полоцк",
    "кузовной ремонт Полоцк",
    "Nexton",
  ],
  alternates: {
    canonical: "https://nexton.vip",
  },
  openGraph: {
    title:
      "Ремонт автокондиционеров, вебасто и систем охлаждения авто в Полоцке | Nexton",
    description:
      "Ремонт вебасто и автономных отопителей, заправка и ремонт автокондиционера, кузовной, вибростенд. С 2010. +375 (29) 711-50-91",
    url: "https://nexton.vip",
    siteName: "Nexton",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Автосервис Nexton в Полоцке и Новополоцке",
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
};

// Категории услуг
const categories = [
  {
    id: "otopiteli",
    name: "Автономные отопители",
    icon: Flame,
    description: "Ремонт вебасто: Webasto, Eberspacher, Планар, Бинар",
  },
  {
    id: "avtokondicionery",
    name: "Заправка и ремонт автокондиционера",
    icon: Wind,
    description: "Заправка фреоном, поиск утечек, пайка трубок",
  },
  {
    id: "radiatory",
    name: "Ремонт радиаторов",
    icon: Thermometer,
    description: "Все виды радиаторов охлаждения",
  },
  {
    id: "svarka",
    name: "Аргонная сварка",
    icon: Zap,
    description: "Сварка алюминия, нержавейки, пайка",
  },
  {
    id: "gruzovye",
    name: "Ремонт радиаторов и топливных баков для грузовиков",
    icon: Truck,
    description: "Радиаторы и топливные баки для грузовиков",
  },
  {
    id: "pnevmosistemy_legkovyh",
    name: "Пневмосистемы легковых авто",
    // Пневмоподвеска/пневмоприводы по смыслу ближе к работам по узлам и ремонту
    icon: Wrench,
    description: "Диагностика и ремонт пневмоподвески легковых автомобилей",
  },
  {
    id: "plastik",
    name: "Ремонт автопластика",
    icon: Wrench,
    description: "Бамперы, бачки, патрубки",
  },
  // ↓↓↓ СЮДА ВСТАВИТЬ НОВУЮ КАТЕГОРИЮ ↓↓↓
  {
    id: "kuzovnye",
    name: "Кузовной ремонт",
    icon: Wrench,
    description: "Восстановление геометрии кузова, рихтовка на стапеле",
  },
  {
    id: "antikor",
    name: "Антикоррозийная обработка",
    icon: Wrench,
    description: "Скрытые полости · + днище · с грунтом — 3 фиксированных варианта",
  },
  {
    id: "kitayskie_avto",
    name: "Ремонт китайских автомобилей",
    icon: Car,
    description:
      "Geely, Chery, Haval, Changan — бензиновые, без электромобилей",
  },
  {
    id: "diagnostika_podveski",
    name: "Диагностика подвески",
    icon: Car,
    description: "Проверка подвески на вибростенде",
  },
];

export default function Home() {
  // Schema.org разметка для услуг на главной
  const serviceSchema = services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "AutoRepair",
      name: "Nexton",
      url: "https://nexton.vip",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ул. Строительная 21в/3, блок 9, бокс 3",
        addressLocality: "Полоцк, Новополоцк",
        addressRegion: "Витебская область",
        postalCode: "211400",
        addressCountry: "BY",
      },
      telephone: "+375297115091",
    },
    areaServed: [
      { "@type": "City", name: "Полоцк" },
      { "@type": "City", name: "Новополоцк" },
    ],
  }));

  return (
    <>
      {/* Schema.org разметка */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />

      {/* Hero секция */}
      <HeroSection />

      {/* Быстрые ссылки на ключевые услуги — вне hero, без конкуренции с H1 */}
      <section
        className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black"
        aria-label="Популярные услуги"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col items-center gap-3 text-sm sm:text-base">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/polotsk"
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline-offset-4 hover:underline"
            >
              Автосервис Полоцк
            </Link>
            <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">|</span>
            <Link
              href="/novopolotsk"
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline-offset-4 hover:underline"
            >
              Автосервис Новополоцк
            </Link>
            <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">|</span>
            <Link
              href="/avtokondicionery"
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline-offset-4 hover:underline"
            >
              Кондиционер
            </Link>
            <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">|</span>
            <Link
              href="/antikorrozijnaya-obrabotka"
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline-offset-4 hover:underline"
            >
              Антикор Полоцк
            </Link>
            <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">|</span>
            <Link
              href="/detailing"
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline-offset-4 hover:underline"
            >
              Детейлинг Полоцк
            </Link>
            <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">|</span>
            <Link
              href="/usluga/diagnostika-podveski-vibrostend"
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline-offset-4 hover:underline"
            >
              Вибростенд
            </Link>
            <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">|</span>
            <Link
              href="/kuzovnoy-remont"
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline-offset-4 hover:underline"
            >
              Кузовной
            </Link>
            <span className="text-gray-300 dark:text-gray-700" aria-hidden="true">|</span>
            <Link
              href="/remont-vebasto"
              className="font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] underline-offset-4 hover:underline"
            >
              Вебасто
            </Link>
          </div>
        </div>
      </section>

      {/* Почему мы */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-black dark:text-white mb-12">
            Почему выбирают Nexton
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                title: "Гарантия до 6 месяцев",
                text: "На все виды работ. Исправляем недостатки бесплатно в течение гарантийного срока.",
              },
              {
                title: "Опыт с 2010 года",
                text: "Тысячи довольных клиентов в Полоцке, Новополоцке и области. Знаем каждую систему.",
              },
              {
                title: "Профессиональное оборудование",
                text: "Станции заправки, диагностики, аргонная сварка, пайка. Работаем по технологии.",
              },
              {
                title: "Прозрачные цены",
                text: "Озвучиваем стоимость после осмотра. Никаких скрытых доплат. Цены в BYN.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] hover:shadow-lg transition-all duration-300"
              >
                <h3 className="font-bold text-lg text-black dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Услуги */}
      <section
        id="services"
        className="py-20 bg-white dark:bg-black border-y border-gray-200 dark:border-gray-800 relative overflow-hidden"
      >
        {/* Легкий синий градиент */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a5f]/5 via-transparent to-transparent dark:from-[#7a9bcb]/10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            {/* Добавил анимацию появления для заголовка */}
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black dark:text-white animate-fade-in">
              Услуги автосервиса в{" "}
              <span className="bg-gradient-to-r from-[#1e3a5f] to-[#2b4c7c] dark:from-[#7a9bcb] dark:to-[#5a7bb0] bg-clip-text text-transparent">
                Полоцке и Новополоцке
              </span>
            </h2>

            {/* Добавил анимацию с задержкой для описания */}
            <p
              className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto animate-fade-in mb-6"
              style={{ animationDelay: "0.2s" }}
            >
              Ремонт климата и кузова, бензиновые китайские авто, диагностика
              подвески. Ниже — все направления с описанием и ценами в BYN.
            </p>
            <p
              className="text-sm text-gray-500 dark:text-gray-500 max-w-3xl mx-auto animate-fade-in"
              style={{ animationDelay: "0.3s" }}
            >
              Ниже — полный перечень услуг с описанием и ориентировочными ценами
              в белорусских рублях (BYN). На каждой странице услуги вы найдёте
              подробное описание работ, этапы и контакты для записи.
            </p>
          </div>

          {/* Категории с изображениями */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.id}
                  href={getCategoryPageHref(category.id)}
                  className="group block rounded-2xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-hidden hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] hover:shadow-xl transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-36 w-full">
                    <CategoryCover
                      categoryId={category.id}
                      alt={category.name}
                      className="absolute inset-0 overflow-hidden bg-gray-100 dark:bg-gray-900"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute bottom-3 left-4 z-10">
                      <Icon className="w-8 h-8 text-white drop-shadow-lg" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-2 text-black dark:text-white group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {category.description}
                    </p>
                    {hasCategoryLandingPage(category.id) && (
                      <p className="mt-3 text-sm font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] inline-flex items-center gap-1">
                        Открыть раздел
                        <ArrowRight className="w-4 h-4" />
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Услуги по категориям */}
          {categories.map((category) => {
            const categoryServices = services.filter(
              (s) => s.category === category.id,
            );
            if (categoryServices.length === 0) return null;

            const Icon = category.icon;

            return (
              <div
                key={category.id}
                id={category.id}
                className="mb-20 scroll-mt-24"
              >
                <div className="flex items-center gap-3 mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
                  <Icon className="w-6 h-6 text-black dark:text-white shrink-0" />
                  {hasCategoryLandingPage(category.id) ? (
                    <Link
                      href={getCategoryPageHref(category.id)}
                      className="group min-w-0 flex-1 flex items-center gap-3"
                    >
                      <h2 className="text-2xl font-bold text-black dark:text-white group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] transition-colors">
                        {category.name} в{" "}
                        <span className="bg-gradient-to-r from-[#1e3a5f] to-[#2b4c7c] dark:from-[#7a9bcb] dark:to-[#5a7bb0] bg-clip-text text-transparent">
                          Полоцке и Новополоцке
                        </span>
                      </h2>
                      <span className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a5f] dark:text-[#7a9bcb] shrink-0">
                        Подробнее
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  ) : (
                    <h2 className="text-2xl font-bold text-black dark:text-white">
                      {category.name} в{" "}
                      <span className="bg-gradient-to-r from-[#1e3a5f] to-[#2b4c7c] dark:from-[#7a9bcb] dark:to-[#5a7bb0] bg-clip-text text-transparent">
                        Полоцке и Новополоцке
                      </span>
                    </h2>
                  )}
                  <span className="text-sm text-gray-500 dark:text-gray-500 ml-auto shrink-0">
                    {categoryServices.length} услуг
                  </span>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryServices.map((service, idx) => (
                    <div
                      key={service.id}
                      className="animate-fade-in"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                      <ServiceCard service={service} city="polotsk" />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* О компании */}
      <section
        id="about"
        className="py-20 bg-gray-50 dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/5 via-transparent to-transparent dark:from-[#7a9bcb]/10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <span className="inline-block px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-gray-200 dark:border-gray-700 shadow-sm">
                О компании
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white leading-tight">
                Автосервис Nexton в{" "}
                <span className="gradient-text">Полоцке и Новополоцке</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Автосервис Nexton работает с 2010 года. Мы специализируемся на
                ремонте систем охлаждения и автокондиционеров, выполняем
                кузовной ремонт и обслуживаем китайские автомобили. За это время
                помогли тысячам автовладельцев в Полоцке, Новополоцке и области.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Наши мастера проходят регулярное обучение и используют
                профессиональное оборудование: станции заправки и диагностики,
                аргонная сварка, пайка. Гарантия до 6 месяцев на все виды работ.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Работаем с частными лицами и организациями. Выезжаем на место
                при необходимости. Цены фиксируем после осмотра — без скрытых
                доплат.
              </p>
              {/* <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a5f] dark:bg-[#7a9bcb]" />
                  Легковые и грузовые автомобили
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a5f] dark:bg-[#7a9bcb]" />
                  Автокондиционеры, отопители, радиаторы, пневмосистемы
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a5f] dark:bg-[#7a9bcb]" />
                  Кузовной ремонт и китайские автомобили
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a5f] dark:bg-[#7a9bcb]" />
                  Ремонт автопластика и аргонная сварка
                </li>
              </ul> */}
              {/* // Стало: */}
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a5f] dark:bg-[#7a9bcb]" />
                  Легковые и грузовые автомобили
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a5f] dark:bg-[#7a9bcb]" />
                  Вебасто и автономные отопители, заправка и ремонт
                  автокондиционера, радиаторы, кузов
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a5f] dark:bg-[#7a9bcb]" />
                  Ремонт автопластика и аргонная сварка
                </li>
              </ul>
              {/* Статистика - с темно-красным акцентом и анимацией */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="text-center group">
                  <div className="text-4xl md:text-5xl font-bold text-[#800020] dark:text-[#b3545e] animate-count">
                    15+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 group-hover:text-[#800020] dark:group-hover:text-[#b3545e] transition-colors duration-300">
                    лет опыта
                  </div>
                </div>
                <div className="text-center group">
                  <div
                    className="text-4xl md:text-5xl font-bold text-[#800020] dark:text-[#b3545e] animate-count"
                    style={{ animationDelay: "0.2s" }}
                  >
                    1000+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 group-hover:text-[#800020] dark:group-hover:text-[#b3545e] transition-colors duration-300">
                    клиентов
                  </div>
                </div>
                <div className="text-center group">
                  <div
                    className="text-4xl md:text-5xl font-bold text-[#800020] dark:text-[#b3545e] animate-count"
                    style={{ animationDelay: "0.4s" }}
                  >
                    6
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 group-hover:text-[#800020] dark:group-hover:text-[#b3545e] transition-colors duration-300">
                    мес гарантии
                  </div>
                </div>
              </div>
            </div>

            {/* Видео вместо смайлика */}
            <div className="relative h-[400px] border border-gray-200 dark:border-gray-800 overflow-hidden group">
              {/* Видео фон */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
              >
                <source src="/videos/about-bg.mp4" type="video/mp4" />
              </video>

              {/* Затемнение для текста */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-500"></div>

              {/* Темно-синий градиент */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Текст поверх видео */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center transform group-hover:scale-110 transition-transform duration-500">
                  <p className="text-3xl font-bold text-white mb-2 drop-shadow-lg">
                    Качество
                  </p>
                  <p className="text-xl text-white/90 drop-shadow">
                    которому доверяют
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ✅ ПОСЛЕДНИЕ СТАТЬИ ИЗ БЛОГА С ВИДЕО - ПО ОДНОЙ ИЗ КАЖДОЙ КАТЕГОРИИ */}
      {/* ============================================================ */}
      <section className="py-16 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-black dark:text-white flex items-center gap-3">
              <span className="text-3xl">📖</span>
              Полезные статьи
            </h2>
            <Link
              href="/blog"
              className="text-[#1e3a5f] dark:text-[#7a9bcb] hover:underline font-medium flex items-center gap-1 transition-all hover:translate-x-1"
            >
              Все статьи <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {(() => {
              // Группируем статьи по категориям
              const categoriesMap: Record<string, typeof articles> = {};
              articles.forEach((article) => {
                if (!categoriesMap[article.category]) {
                  categoriesMap[article.category] = [];
                }
                categoriesMap[article.category].push(article);
              });

              // Берём по одной свежей статье из каждой категории
              const featuredArticles: typeof articles = [];
              const categoryKeys = Object.keys(categoriesMap);

              // Приоритет категорий для отображения
              const priorityCategories = [
                "Ремонт автокондиционеров",
                "Ремонт Webasto",
                "Ремонт радиаторов",
                "Советы автовладельцам",
                "Кузовные работы", // 👈 ДОБАВИТЬ ЭТУ СТРОКУ
              ];

              // Сначала добавляем по приоритету
              priorityCategories.forEach((cat) => {
                if (categoriesMap[cat] && categoriesMap[cat].length > 0) {
                  // Берём самую свежую статью из категории
                  const sorted = [...categoriesMap[cat]].sort(
                    (a, b) =>
                      new Date(b.date).getTime() - new Date(a.date).getTime(),
                  );
                  featuredArticles.push(sorted[0]);
                }
              });

              // Если нужно больше 4 статей, добираем из остальных
              const remainingCategories = categoryKeys.filter(
                (cat) => !priorityCategories.includes(cat),
              );
              remainingCategories.forEach((cat) => {
                if (
                  featuredArticles.length < 6 &&
                  categoriesMap[cat].length > 0
                ) {
                  const sorted = [...categoriesMap[cat]].sort(
                    (a, b) =>
                      new Date(b.date).getTime() - new Date(a.date).getTime(),
                  );
                  featuredArticles.push(sorted[0]);
                }
              });

              // Если всё ещё меньше 6, добираем свежими из любых категорий
              if (featuredArticles.length < 6) {
                const allSorted = [...articles].sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime(),
                );
                const existingSlugs = new Set(
                  featuredArticles.map((a) => a.slug),
                );
                for (const article of allSorted) {
                  if (
                    !existingSlugs.has(article.slug) &&
                    featuredArticles.length < 6
                  ) {
                    featuredArticles.push(article);
                  }
                }
              }

              return featuredArticles.map((article, index) => {
                const videoSrc = getBlogListVideo(article.category);

                return (
                  <Link
                    key={article.id}
                    href={`/blog/${article.slug}`}
                    className="group block rounded-2xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-hidden hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-900">
                      <video
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                      >
                        <source src={videoSrc} type="video/mp4" />
                      </video>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10" />

                      <div className="absolute top-3 left-3 z-20">
                        <span className="inline-block px-3 py-1 bg-black/70 dark:bg-white/20 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                          {article.category}
                        </span>
                      </div>

                      <div className="absolute bottom-3 right-3 z-20 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-white/80 text-[10px] flex items-center gap-1">
                        <svg
                          className="w-3 h-3"
                          fill="white"
                          viewBox="0 0 24 24"
                        >
                          <polygon points="5,3 19,12 5,21" />
                        </svg>
                        HD
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="text-xl font-bold text-black dark:text-white mb-2 group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">
                        {article.description}
                      </p>

                      {article.keywords && article.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {article.keywords.slice(0, 3).map((keyword, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-[10px] text-gray-600 dark:text-gray-400 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-[#1e3a5f] dark:hover:bg-[#7a9bcb] hover:text-white dark:hover:text-black hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] transition-all duration-300 cursor-pointer"
                            >
                              #{keyword}
                            </span>
                          ))}
                          {article.keywords.length > 3 && (
                            <span className="px-2.5 py-0.5 text-[10px] text-gray-400 dark:text-gray-600">
                              +{article.keywords.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" aria-hidden="true" />
                            <time dateTime={article.date}>
                              {formatDate(article.date)}
                            </time>
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            {article.readingTime} мин
                          </span>
                        </div>
                        <span className="text-[#1e3a5f] dark:text-[#7a9bcb] font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          Читать{" "}
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              });
            })()}
          </div>
        </div>
      </section>
      {/* Отзывы клиентов */}
      <ReviewsSection />
      {/* Контакты */}
      <section
        id="contacts"
        className="py-20 bg-white dark:bg-black relative overflow-hidden"
      >
        {/* Темно-синий градиент - очень тонкий */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#1e3a5f]/5 to-transparent dark:from-[#7a9bcb]/10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium mb-4 border border-gray-200 dark:border-gray-700">
              Свяжитесь с нами
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">
              Контакты в{" "}
              <span className="gradient-text">Полоцке и Новополоцке</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Ответим на все вопросы и запишем на удобное время
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Телефон / Telegram",
                content: "+375 (29) 711-50-91",
                link: "tel:+375297115091",
                icon: "📞",
                delay: "0s",
              },
              {
                title: "Адрес",
                content: "ул. Строительная 21в/3, блок 9, бокс 3",
                link: YANDEX_MAP_URL,
                icon: "📍",
                delay: "0.2s",
              },
              {
                title: "Режим работы",
                content: "Пн-Пт: 10.00-18.00\nСб-Вс: выходной",
                icon: "🕐",
                delay: "0.4s",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="card p-6 text-center hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] transition-all duration-500 hover:shadow-xl hover:shadow-[#1e3a5f]/10 group"
                style={{ animationDelay: item.delay }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-bold mb-2 text-black dark:text-white group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] transition-colors">
                  {item.title}
                </h3>
                {item.link ? (
                  <a
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.link.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-gray-600 dark:text-gray-400 hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] text-lg transition-colors block"
                  >
                    {item.content}
                  </a>
                ) : (
                  <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">
                    {item.content}
                  </p>
                )}
              </div>
            ))}
          </div>
          {/* Схема проезда */}
          <div className="mt-12 text-center">
            <div className="border border-gray-200 dark:border-gray-800 p-8 max-w-2xl mx-auto hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] transition-all duration-500 group">
              <h3 className="text-2xl font-bold mb-4 text-black dark:text-white group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] transition-colors">
                Как нас найти
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                <span className="font-medium">Ориентир:</span> Северный рынок,
                г. Полоцк. Обслуживаем Полоцк и Новополоцк.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                <span className="font-medium">Режим работы:</span> Пн-Пт:
                10.00-18.00, Сб-Вс - выходной
              </p>

              {/* YouTube ссылка */}
              <div className="mt-8 mb-6 text-center">
                <a
                  href="https://youtube.com/@nextonlife?si=cKMyhJcID9OWUFKQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 border-2 border-[#1e3a5f] dark:border-[#7a9bcb] rounded-xl bg-gray-50 dark:bg-gray-900/50 hover:bg-[#1e3a5f] dark:hover:bg-[#7a9bcb] hover:text-white dark:hover:text-black text-[#1e3a5f] dark:text-[#7a9bcb] transition-all duration-300 group shadow-sm hover:shadow-md"
                  aria-label="Наш YouTube канал (откроется в новом окне)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 text-[#1e3a5f] dark:text-[#7a9bcb] group-hover:text-white dark:group-hover:text-black transition-colors duration-300"
                    aria-hidden="true"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span className="font-medium transition-colors duration-300">
                    Смотрите наши видео на YouTube
                  </span>
                </a>
              </div>

              <div className="mb-6 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800">
                <iframe
                  src={YANDEX_MAP_URL}
                  width="100%"
                  height="420"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Карта проезда Nexton"
                  className="w-full"
                />
              </div>

              {/* ДВЕ КНОПКИ В СТОЛБИК (вертикально) */}
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
                <a
                  href={YANDEX_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center justify-center gap-2"
                  aria-label="Открыть карту в Яндексе"
                >
                  🗺️ Открыть карту в Яндекс
                </a>
                <a
                  href="https://yandex.ru/maps/?rtext=~Витебская область, Полоцк, Строительная улица, 21В блок 9к3&rtt=auto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center justify-center gap-2 bg-[#1e3a5f] hover:bg-[#2b4c7c] text-white"
                  aria-label="Проложить маршрут до автосервиса в Яндекс Картах"
                >
                  🧭 Проложить маршрут
                  <Send size={16} aria-hidden="true" />
                </a>
              </div>

              {/* Социальные кнопки (оставляем как есть) */}
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://t.me/+375297115091"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2 group/btn"
                  aria-label="Написать в Telegram"
                >
                  <span>Telegram</span>
                  <Send
                    size={16}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="https://vk.com/club164841898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2 group/btn"
                  aria-label="Перейти в группу ВКонтакте"
                >
                  <span>ВКонтакте</span>
                  <VkIcon
                    width={16}
                    height={16}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="https://www.instagram.com/nextonservice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2 group/btn"
                  aria-label="Перейти в Instagram"
                >
                  <span>Instagram</span>
                  <InstagramIcon
                    width={16}
                    height={16}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="https://tiktok.com/@nextonservice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2 group/btn"
                  aria-label="Перейти в TikTok"
                >
                  <span>TikTok</span>
                  <TikTokIcon
                    width={16}
                    height={16}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="tel:+375297115091"
                  className="btn-primary bg-black text-white dark:bg-white dark:text-black hover:bg-[#1e3a5f] dark:hover:bg-[#7a9bcb] hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb]"
                  aria-label="Позвонить в сервис Nexton"
                >
                  Позвонить
                </a>
              </div>
              {/* Способы оплаты */}
              <PaymentInfo />

              {/* 👇 НОВЫЙ БЛОК С ВИДЕО (ПОСЛЕ КАРТЫ) */}
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                <h3 className="text-2xl font-bold text-black dark:text-white mb-4 text-center">
                  Наши видео
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-6">
                  Смотрите наши работы и процессы в реальных видео
                </p>
                <YoutubeGallery />
                <div className="text-center mt-6">
                  <a
                    href="https://youtube.com/@nextonlife?si=cKMyhJcID9OWUFKQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1e3a5f] dark:text-[#7a9bcb] hover:underline font-medium inline-flex items-center gap-2"
                    aria-label="Все видео на YouTube канале"
                  >
                    Все видео на YouTube
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
