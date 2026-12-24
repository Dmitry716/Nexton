"use client";

import MegaMenu from "./MegaMenu";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "./ThemeSwitcher";
import { Menu, X, Phone, Send } from "lucide-react";
import VkIcon from "@/components/icons/VkIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import YoutubeIcon from "@/components/icons/YoutubeIcon";
import TikTokIcon from "@/components/icons/TikTokIcon";
import WorkTimeStatus from "@/components/WorkTimeStatus";

const desktopLinks = [
  { name: "Вебасто", href: "/remont-vebasto" },
  { name: "Детейлинг", href: "/detailing" },
  { name: "Блог", href: "/blog" },
  { name: "Контакты", href: "/#contacts" },
] as const;

const mobileSections = [
  {
    title: "Направления",
    items: [
      { name: "Ремонт вебасто", href: "/remont-vebasto" },
      { name: "Заправка и ремонт автокондиционера", href: "/avtokondicionery" },
      { name: "Детейлинг", href: "/detailing" },
      { name: "Кузовной ремонт", href: "/kuzovnoy-remont" },
      { name: "Автостекла", href: "/avtostekla" },
      { name: "Антикор", href: "/antikorrozijnaya-obrabotka" },
      { name: "Китайские авто", href: "/remont-kitayskih-avto" },
      { name: "Все услуги", href: "/#services" },
    ],
  },
  {
    title: "Ещё",
    items: [
      { name: "Автосервис Полоцк", href: "/" },
      { name: "Автосервис Новополоцк", href: "/novopolotsk" },
      { name: "Блог", href: "/blog" },
      { name: "О нас", href: "/#about" },
      { name: "Контакты", href: "/#contacts" },
    ],
  },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // На Android мгновенный unmount Link в onClick срывает переход.
  // Закрываем меню после смены маршрута; для якорей — с короткой задержкой.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.dataset.navOpen = isOpen ? "1" : "0";
    const prev = document.body.style.overflow;
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = prev || "";
    return () => {
      document.body.dataset.navOpen = "0";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenuSoon = useCallback(() => {
    window.setTimeout(() => setIsOpen(false), 180);
  }, []);

  return (
    <nav
      className={`fixed top-[36px] w-full z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-white/95 dark:bg-black/95 border-gray-200 dark:border-gray-800 py-3"
          : "bg-white dark:bg-black border-gray-200 dark:border-gray-800 py-4"
      }`}
      role="navigation"
      aria-label="Главное меню"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-4">
          <Link
            href="/"
            className="relative group outline-none focus:outline-none shrink-0"
            aria-label="Автосервис Nexton — главная страница"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-gray-300 to-gray-100 dark:from-gray-400 dark:to-gray-600 rounded-lg blur-xl opacity-0 group-hover:opacity-40 transition-all duration-700" />
            <span className="relative text-2xl md:text-3xl font-bold text-black dark:text-white transition-all duration-500 transform group-hover:scale-105 inline-block">
              NEXTON
            </span>
            <span className="sr-only">Автосервис в Полоцке и Новополоцке</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1 xl:gap-2 min-w-0">
            <MegaMenu />
            {desktopLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="whitespace-nowrap px-2.5 text-[14px] xl:text-[15px] font-medium text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-2.5 w-0 h-0.5 bg-black dark:bg-white group-hover:w-[calc(100%-1.25rem)] transition-all duration-300" />
              </Link>
            ))}

            <div className="flex items-center gap-1 ml-2 pl-3 border-l border-gray-200 dark:border-gray-700 shrink-0">
              <a
                href="tel:+375297115091"
                className="inline-flex items-center gap-2 px-3 py-2 mr-1 rounded-lg bg-[#1e3a5f] text-white text-sm font-semibold hover:bg-[#2b4c7c] transition-colors"
                aria-label="Позвонить +375 29 711-50-91"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="hidden xl:inline">+375 (29) 711-50-91</span>
                <span className="xl:hidden">Звонок</span>
              </a>
              <a
                href="https://t.me/+375297115091"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Telegram"
              >
                <Send className="w-[18px] h-[18px] text-black dark:text-white hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] transition-colors" />
              </a>
              <a
                href="https://vk.com/club164841898"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Группа ВКонтакте"
              >
                <VkIcon className="w-[18px] h-[18px] text-black dark:text-white hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] transition-colors" />
              </a>
              <a
                href="https://www.instagram.com/nextonservice/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-[18px] h-[18px] text-black dark:text-white hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] transition-colors" />
              </a>
              <a
                href="https://tiktok.com/@nextonservice"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-[18px] h-[18px] text-black dark:text-white hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] transition-colors" />
              </a>
              <a
                href="https://youtube.com/@nextonlife?si=cKMyhJcID9OWUFKQ"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Наш YouTube канал"
              >
                <YoutubeIcon className="w-[18px] h-[18px] text-black dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors" />
              </a>
              <div className="ml-1">
                <ThemeSwitcher />
              </div>
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-1.5">
            <a
              href="tel:+375297115091"
              className="p-2 rounded-lg bg-[#1e3a5f] text-white"
              aria-label="Позвонить"
            >
              <Phone className="w-5 h-5" />
            </a>
            <ThemeSwitcher />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-800"
              aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 dark:border-gray-800 mt-3 max-h-[min(70vh,640px)] overflow-y-auto overscroll-contain pb-24 [-webkit-overflow-scrolling:touch]">
            {mobileSections.map((section) => (
              <div key={section.title} className="mb-4">
                <p className="px-1 mb-1 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  {section.title}
                </p>
                {section.items.map((item) => {
                  const isHash = item.href.includes("#");
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      prefetch={item.href === "/detailing" ? true : undefined}
                      className="flex items-center min-h-11 py-3 px-1 text-black dark:text-white hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] active:bg-gray-50 dark:active:bg-gray-900 font-medium border-b border-gray-100 dark:border-gray-900 last:border-0 touch-manipulation"
                      onClick={isHash ? closeMenuSoon : undefined}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            ))}

            <div className="pt-2 border-t border-gray-200 dark:border-gray-800">
              <a
                href="tel:+375297115091"
                className="flex items-center gap-2 min-h-11 py-3 text-black dark:text-white font-semibold touch-manipulation"
                onClick={closeMenuSoon}
                aria-label="Позвонить по номеру +375 29 711-50-91"
              >
                <Phone size={18} />
                <span>+375 (29) 711-50-91</span>
              </a>
              <a
                href="https://t.me/+375297115091"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 min-h-11 py-3 text-black dark:text-white touch-manipulation"
                onClick={closeMenuSoon}
                aria-label="Написать в Telegram"
              >
                <Send size={18} />
                <span>Telegram</span>
              </a>
              <div className="flex items-center gap-3 pt-3">
                <a
                  href="https://vk.com/club164841898"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ВКонтакте"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <VkIcon className="w-5 h-5 text-black dark:text-white" />
                </a>
                <a
                  href="https://www.instagram.com/nextonservice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <InstagramIcon className="w-5 h-5 text-black dark:text-white" />
                </a>
                <a
                  href="https://tiktok.com/@nextonservice"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <TikTokIcon className="w-5 h-5 text-black dark:text-white" />
                </a>
                <a
                  href="https://youtube.com/@nextonlife?si=cKMyhJcID9OWUFKQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <YoutubeIcon className="w-5 h-5 text-black dark:text-white" />
                </a>
              </div>
              <WorkTimeStatus className="mt-4" />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
