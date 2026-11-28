"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Send, ArrowUp, ExternalLink } from "lucide-react";
import VkIcon from "@/components/icons/VkIcon";
import YoutubeIcon from "@/components/icons/YoutubeIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import TikTokIcon from "@/components/icons/TikTokIcon";
import WorkTimeStatus from "@/components/WorkTimeStatus";
import PaymentMethods from "@/components/PaymentMethods"; // 👈 ИМПОРТ

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const menuItems = [
    { name: "Главная", href: "/" },
    { name: "Автосервис Полоцк", href: "/polotsk" },
    { name: "Автосервис Новополоцк", href: "/novopolotsk" },
    { name: "Автосервис Глубокое", href: "/glubokoe" },
    { name: "Автосервис Верхнедвинск", href: "/verhnedvinsk" },
    { name: "Автосервис Витебск", href: "/vitebsk" },
    { name: "Автосервис Орша", href: "/orsha" },
    { name: "Автосервис Браслав", href: "/braslav" },
    { name: "Услуги", href: "/#services" },
    { name: "О нас", href: "/#about" },
    { name: "Ремонт вебасто", href: "/remont-vebasto" },
    { name: "Заправка и ремонт автокондиционера", href: "/avtokondicionery" },
    { name: "Кузовной ремонт", href: "/kuzovnoy-remont" },
    { name: "Детейлинг Полоцк", href: "/detailing" },
    { name: "Китайские авто", href: "/remont-kitayskih-avto" },
    { name: "Антикоррозийная обработка", href: "/antikorrozijnaya-obrabotka" },
    { name: "Блог", href: "/blog" },
    { name: "Контакты", href: "/#contacts" },
    { name: "Оплата", href: "/payment" },
    { name: "Политика конфиденциальности", href: "/privacy" },
  ];

  const services = [
    { name: "Ремонт вебасто", href: "/remont-vebasto" },
    {
      name: "Заправка и ремонт автокондиционера",
      href: "/avtokondicionery",
    },
    {
      name: "Ремонт радиаторов",
      href: "/usluga/remont-radiatora-ohlazhdeniya",
    },
    {
      name: "Ремонт радиаторов и топливных баков для грузовиков",
      href: "/usluga/remont-radiatora-gruzovika",
    },
    {
      name: "Обслуживание и ремонт пневмосистем",
      href: "/usluga/obsluzhivanie-remont-pnevmosistem",
    },
    {
      name: "Ремонт автопластика",
      href: "/usluga/remont-bampera",
    },
    { name: "Кузовной ремонт", href: "/kuzovnoy-remont" },
    { name: "Детейлинг Полоцк", href: "/detailing" },
    {
      name: "Антикоррозийная обработка",
      href: "/antikorrozijnaya-obrabotka",
    },
    { name: "Ремонт китайских авто", href: "/remont-kitayskih-avto" },
    {
      name: "Диагностика подвески",
      href: "/usluga/diagnostika-podveski-vibrostend",
    },
  ];

  return (
    <footer
      className="relative bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800"
      role="contentinfo"
      aria-label="Подвал сайта"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-black dark:via-white to-transparent opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Колонка 1: Логотип и информация */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded-lg transition-all duration-500"
              aria-label="На главную"
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-black to-gray-500 dark:from-white dark:to-gray-400 rounded-lg blur opacity-0 group-hover:opacity-30 transition-all duration-700"></div>
                <span className="relative text-3xl font-bold text-black dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-all duration-500 transform group-hover:scale-105 inline-block">
                  NEXTON
                </span>
              </div>
            </Link>

            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-xs">
              Автосервис Nexton в Полоцке и Новополоцке. Климат, кузов и ходовая
              в одном сервисе. С 2010 года, гарантия до 6 месяцев.
            </p>

            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 space-y-2">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                <span className="font-medium text-black dark:text-white">
                  ИП Корчако С.Л.
                </span>
                <br />
                УНП 391450537
                <br />
                Свидетельство N°0250616 выдано Полоцким ГИК от 28.06.2010г.
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                <span className="font-medium text-black dark:text-white">
                  Ориентир:
                </span>{" "}
                Северный рынок, г. Полоцк. Обслуживаем Полоцк, Новополоцк и
                регионы (РБ, Псков / Смоленск, Латвия, Литва).
                <br />
                <span className="font-medium text-black dark:text-white">
                  Режим работы:
                </span>{" "}
                Пн-Пт: 10.00-18.00
                <br />
                Сб-Вс - выходной
              </p>
            </div>

            {/* 👇 ВСТАВЛЯЕМ КОМПОНЕНТ ОПЛАТЫ */}
            <PaymentMethods />

            <WorkTimeStatus />

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-sm text-black dark:text-white border border-gray-200 dark:border-gray-800 px-4 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-all duration-500 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2"
              aria-label="Вернуться наверх"
            >
              <ArrowUp
                size={16}
                className="transition-transform duration-700 group-hover:-translate-y-1"
              />
              <span>Наверх</span>
            </button>
          </div>

          {/* Колонка 2: Навигация */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">
              Навигация
            </h3>
            <nav className="space-y-3" aria-label="Основная навигация">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 hover:translate-x-1 focus:outline-none focus-visible:underline"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
          {/* 


          {/* Колонка 3: Услуги */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">
              Наши услуги
            </h3>
            <nav className="space-y-3" aria-label="Список услуг">
              {services.map((service) => (
                <Link
                  key={service.name}
                  href={service.href}
                  className="block text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 hover:translate-x-1 focus:outline-none focus-visible:underline"
                >
                  {service.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Колонка 4: Контакты */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-lg font-bold text-black dark:text-white mb-4">
              Контакты
            </h3>
            <div className="space-y-4" role="list">
              <a
                href="tel:+375297115091"
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded-lg"
                role="listitem"
                aria-label="Позвонить по телефону +375 29 711-50-91"
              >
                <span className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl group-hover:bg-black dark:group-hover:bg-white transition-all duration-500">
                  <Phone
                    size={16}
                    className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-500"
                    aria-hidden="true"
                  />
                </span>
                <span>+375 (29) 711-50-91</span>
              </a>

              <a
                href="mailto:info@nexton.vip"
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded-lg"
                role="listitem"
                aria-label="Написать на email info@nexton.vip"
              >
                <span className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl group-hover:bg-black dark:group-hover:bg-white transition-all duration-500">
                  <Mail
                    size={16}
                    className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-500"
                    aria-hidden="true"
                  />
                </span>
                <span>info@nexton.vip</span>
              </a>

              <a
                href="https://t.me/+375297115091"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded-lg"
                role="listitem"
                aria-label="Написать в Telegram (откроется в новом окне)"
              >
                <span className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl group-hover:bg-black dark:group-hover:bg-white transition-all duration-500">
                  <Send
                    size={16}
                    className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-500"
                    aria-hidden="true"
                  />
                </span>
                <span>Telegram</span>
                <ExternalLink
                  size={12}
                  className="text-gray-400 opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://vk.com/club164841898"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded-lg"
                role="listitem"
                aria-label="ВКонтакте (откроется в новом окне)"
              >
                <span className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl group-hover:bg-black dark:group-hover:bg-white transition-all duration-500">
                  <VkIcon
                    width={16}
                    height={16}
                    className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-500"
                    aria-hidden="true"
                  />
                </span>
                <span>ВКонтакте</span>
                <ExternalLink
                  size={12}
                  className="text-gray-400 opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://youtube.com/@nextonlife?si=cKMyhJcID9OWUFKQ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded-lg"
                role="listitem"
                aria-label="YouTube канал (откроется в новом окне)"
              >
                <span className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl group-hover:bg-black dark:group-hover:bg-white transition-all duration-500">
                  <YoutubeIcon
                    size={16}
                    className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-500"
                    aria-hidden="true"
                  />
                </span>
                <span>YouTube</span>
                <ExternalLink
                  size={12}
                  className="text-gray-400 opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://www.instagram.com/nextonservice/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded-lg"
                role="listitem"
                aria-label="Instagram (откроется в новом окне)"
              >
                <span className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl group-hover:bg-black dark:group-hover:bg-white transition-all duration-500">
                  <InstagramIcon
                    width={16}
                    height={16}
                    className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-500"
                    aria-hidden="true"
                  />
                </span>
                <span>Instagram</span>
                <ExternalLink
                  size={12}
                  className="text-gray-400 opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://tiktok.com/@nextonservice"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-500 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded-lg"
                role="listitem"
                aria-label="TikTok (откроется в новом окне)"
              >
                <span className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl group-hover:bg-black dark:group-hover:bg-white transition-all duration-500">
                  <TikTokIcon
                    width={16}
                    height={16}
                    className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-500"
                    aria-hidden="true"
                  />
                </span>
                <span>TikTok</span>
                <ExternalLink
                  size={12}
                  className="text-gray-400 opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
              </a>
              <div
                className="flex items-start gap-3 text-gray-600 dark:text-gray-400"
                role="listitem"
              >
                <span className="p-2 bg-gray-100 dark:bg-gray-900 rounded-xl shrink-0">
                  <MapPin
                    size={16}
                    className="text-black dark:text-white"
                    aria-hidden="true"
                  />
                </span>
                <address className="not-italic">
                  г. Полоцк, ул. Строительная 21в/3
                  <br />
                  блок 9, бокс 3
                  <br />
                  <span className="text-xs text-gray-500 dark:text-gray-500">
                    Работаем в Полоцке и Новополоцке
                  </span>
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Нижняя часть */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-500">
              © {currentYear} Nexton. Все права защищены.
            </p>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-500">
                Разработка сайта:
              </span>
              <a
                href="https://www.apsod.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-sm font-medium text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-all duration-500 px-3 py-1.5 bg-gray-100 dark:bg-gray-900 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2"
                aria-label="Перейти на сайт разработчика APSOD (откроется в новом окне)"
              >
                <span>APSOD</span>
                <ExternalLink
                  size={14}
                  className="opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
              </a>
            </div>

            <Link
              href="/privacy"
              className="text-xs text-gray-400 dark:text-gray-600 hover:text-black dark:hover:text-white transition-colors duration-500"
            >
              Политика конфиденциальности
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
