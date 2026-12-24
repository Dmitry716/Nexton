"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Send, ArrowUp, ExternalLink } from "lucide-react";
import VkIcon from "@/components/icons/VkIcon";
import YoutubeIcon from "@/components/icons/YoutubeIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import TikTokIcon from "@/components/icons/TikTokIcon";
import WorkTimeStatus from "@/components/WorkTimeStatus";
import PaymentMethods from "@/components/PaymentMethods";

const directions = [
  { name: "Ремонт вебасто", href: "/remont-vebasto" },
  { name: "Автокондиционеры", href: "/avtokondicionery" },
  { name: "Кузовной ремонт", href: "/kuzovnoy-remont" },
  { name: "Автостекла", href: "/avtostekla" },
  { name: "Антикор", href: "/antikorrozijnaya-obrabotka" },
  { name: "Китайские авто", href: "/remont-kitayskih-avto" },
  { name: "Детейлинг", href: "/detailing" },
  { name: "Вибростенд", href: "/usluga/diagnostika-podveski-vibrostend" },
  { name: "Все услуги", href: "/avtoservis" },
];

const cities = [
  { name: "Полоцк", href: "/polotsk" },
  { name: "Новополоцк", href: "/novopolotsk" },
  { name: "Глубокое", href: "/glubokoe" },
  { name: "Верхнедвинск", href: "/verhnedvinsk" },
  { name: "Витебск", href: "/vitebsk" },
  { name: "Орша", href: "/orsha" },
  { name: "Браслав", href: "/braslav" },
];

const company = [
  { name: "О нас", href: "/#about" },
  { name: "Блог", href: "/blog" },
  { name: "Оплата", href: "/payment" },
  { name: "Контакты", href: "/#contacts" },
  { name: "Политика", href: "/privacy" },
];

const socialLinkClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800"
      role="contentinfo"
      aria-label="Подвал сайта"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Бренд + контакты */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:rounded"
              aria-label="На главную"
            >
              <span className="text-2xl font-bold tracking-tight text-black dark:text-white">
                NEXTON
              </span>
            </Link>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
              Автосервис в Полоцке: вебасто, автокондиционер, кузов, антикор,
              вибростенд. С 2010 года.
            </p>

            <div className="space-y-2.5 text-sm">
              <a
                href="tel:+375297115091"
                className="flex items-center gap-2.5 text-black dark:text-white font-medium hover:opacity-70 transition-opacity"
              >
                <Phone size={16} aria-hidden="true" />
                +375 (29) 711-50-91
              </a>
              <a
                href="mailto:info@nexton.vip"
                className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
              >
                <Mail size={16} aria-hidden="true" />
                info@nexton.vip
              </a>
              <div className="flex items-start gap-2.5 text-gray-600 dark:text-gray-400">
                <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  г. Полоцк, ул. Строительная 21в/3
                  <br />
                  блок 9, бокс 3
                </address>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="https://t.me/+375297115091"
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="Telegram"
              >
                <Send size={16} aria-hidden="true" />
              </a>
              <a
                href="https://vk.com/club164841898"
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="ВКонтакте"
              >
                <VkIcon width={16} height={16} aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com/@nextonlife?si=cKMyhJcID9OWUFKQ"
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="YouTube"
              >
                <YoutubeIcon size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/nextonservice/"
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="Instagram"
              >
                <InstagramIcon width={16} height={16} aria-hidden="true" />
              </a>
              <a
                href="https://tiktok.com/@nextonservice"
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="TikTok"
              >
                <TikTokIcon width={16} height={16} aria-hidden="true" />
              </a>
            </div>

            <WorkTimeStatus />
          </div>

          {/* Направления */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
              Направления
            </h3>
            <nav className="space-y-2.5" aria-label="Направления">
              {directions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Города */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
              Города
            </h3>
            <nav className="space-y-2.5" aria-label="Города">
              {cities.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Компания + оплата */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
                Компания
              </h3>
              <nav className="space-y-2.5" aria-label="Компания">
                {company.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>

            <PaymentMethods />

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
              aria-label="Вернуться наверх"
            >
              <ArrowUp size={16} aria-hidden="true" />
              Наверх
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-gray-500 dark:text-gray-500">
          <p>
            © {currentYear} Nexton · ИП Корчако С.Л. · УНП 391450537
          </p>
          <p className="flex items-center gap-1.5">
            Разработка:
            <a
              href="https://www.apsod.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
            >
              APSOD
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
