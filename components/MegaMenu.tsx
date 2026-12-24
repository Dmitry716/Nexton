"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Send } from "lucide-react";
import { detailingServices } from "@/data/detailing";
import { services } from "@/data/services";
import {
  categoryLandingHref,
  detailingCityHref,
  detailingServiceHref,
  uslugaHref,
} from "@/lib/paths";

const DIRECTIONS: { name: string; href: string }[] = [
  {
    name: "Ремонт вебасто",
    href: categoryLandingHref("polotsk", "remont-vebasto"),
  },
  {
    name: "Заправка и ремонт автокондиционера",
    href: categoryLandingHref("polotsk", "avtokondicionery"),
  },
  {
    name: "Кузовной ремонт",
    href: categoryLandingHref("polotsk", "kuzovnoy-remont"),
  },
  {
    name: "Автостекла",
    href: categoryLandingHref("polotsk", "avtostekla"),
  },
  {
    name: "Антикор",
    href: categoryLandingHref("polotsk", "antikorrozijnaya-obrabotka"),
  },
  {
    name: "Китайские авто",
    href: categoryLandingHref("polotsk", "remont-kitayskih-avto"),
  },
  { name: "Детейлинг", href: "/detailing" },
];

export default function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mainServices = services.slice(0, 6);
  const detailing = detailingServices.slice(0, 5);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      className="relative py-4"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href="/#services"
        onClick={() => setIsOpen(false)}
        className="whitespace-nowrap text-[14px] xl:text-[15px] font-medium text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 relative flex items-center gap-1"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        Услуги
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </Link>

      <div
        className={`fixed top-[120px] left-1/2 -translate-x-1/2 w-[95vw] max-w-[1100px] bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ease-out origin-top z-50 ${
          isOpen
            ? "opacity-100 translate-y-0 visible pointer-events-auto"
            : "opacity-0 -translate-y-2 invisible pointer-events-none"
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="p-6 md:p-7 grid grid-cols-1 md:grid-cols-12 gap-7">
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
              Направления
            </h3>
            <ul className="space-y-2.5">
              {DIRECTIONS.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-[15px] font-medium text-gray-700 dark:text-gray-300 hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] transition-colors leading-snug"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
              Автосервис
            </h3>
            <ul className="space-y-2.5">
              {mainServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={uslugaHref("polotsk", service.slug)}
                    onClick={() => setIsOpen(false)}
                    className="block text-[15px] font-medium text-gray-700 dark:text-gray-300 hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] transition-colors leading-snug"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#services"
                  onClick={() => setIsOpen(false)}
                  className="inline-block mt-3 text-sm font-bold text-[#1e3a5f] dark:text-[#7a9bcb] hover:underline"
                >
                  Все услуги →
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5 flex flex-col gap-6">
            <div>
              <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
                Детейлинг
              </h3>
              <ul className="space-y-2.5">
                {detailing.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={detailingServiceHref("polotsk", service.slug)}
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="block text-[15px] font-medium text-gray-700 dark:text-gray-300 hover:text-[#1e3a5f] dark:hover:text-[#7a9bcb] transition-colors leading-snug"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={detailingCityHref("polotsk")}
                    onClick={() => setIsOpen(false)}
                    className="inline-block mt-3 text-sm font-bold text-[#1e3a5f] dark:text-[#7a9bcb] hover:underline"
                  >
                    Весь детейлинг →
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mt-auto rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 flex flex-col sm:flex-row gap-2">
              <a
                href="tel:+375297115091"
                className="inline-flex flex-1 items-center justify-center px-4 py-2.5 bg-[#1e3a5f] text-white text-sm font-semibold rounded-lg hover:bg-[#2b4c7c] transition-colors"
              >
                +375 (29) 711-50-91
              </a>
              <a
                href="https://t.me/+375297115091"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 border border-[#1e3a5f] dark:border-[#7a9bcb] text-[#1e3a5f] dark:text-[#7a9bcb] hover:bg-[#1e3a5f] dark:hover:bg-[#7a9bcb] hover:text-white dark:hover:text-black text-sm font-semibold rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Telegram
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
