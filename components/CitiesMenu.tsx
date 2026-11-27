"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const CITIES = [
  { name: "Полоцк", href: "/polotsk", hint: "Автосервис и студия" },
  { name: "Новополоцк", href: "/novopolotsk", hint: "Автосервис" },
] as const;

export default function CitiesMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const open = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const close = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      className="relative py-4"
      onMouseEnter={open}
      onMouseLeave={close}
    >
      <button
        type="button"
        className="whitespace-nowrap text-[14px] xl:text-[15px] font-medium text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 relative flex items-center gap-1"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen((v) => !v)}
      >
        Города
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-1 transition-all duration-200 z-50 ${
          isOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
        onMouseEnter={open}
        onMouseLeave={close}
      >
        <div className="min-w-[220px] rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-xl p-2">
          {CITIES.map((city) => (
            <Link
              key={city.href}
              href={city.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-3 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
            >
              <span className="block text-sm font-semibold text-black dark:text-white">
                {city.name}
              </span>
              <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {city.hint}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
