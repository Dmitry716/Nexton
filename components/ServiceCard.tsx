import Link from "next/link";
import { Service } from "@/data/services";
import { cities } from "@/data/cities";
import { ArrowRight } from "lucide-react";
import CategoryCover from "@/components/CategoryCover";
import {
  getExchangeRates,
  localizePricesInHtml,
} from "@/lib/nbrb-rates";
import { replaceCityInText } from "@/lib/seo-geo";
import { uslugaHref } from "@/lib/paths";

interface ServiceCardProps {
  service: Service;
  city?: string;
}

export default async function ServiceCard({ service, city }: ServiceCardProps) {
  const href = uslugaHref(city || "polotsk", service.slug);

  const cityData = city ? cities.find((c) => c.slug === city) : undefined;
  const rates = await getExchangeRates();
  const localizedCity = cityData
    ? replaceCityInText(
        service.description,
        cityData.name,
        cityData.namePrepositional || cityData.name,
        city,
      )
    : service.description;
  const description = localizePricesInHtml(
    localizedCity,
    cityData?.currency ?? "BYN",
    rates,
  );

  return (
    <article
      className="group relative overflow-hidden rounded-2xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:border-[#1e3a5f] dark:hover:border-[#7a9bcb] hover:shadow-xl hover:shadow-[#1e3a5f]/10 dark:hover:shadow-[#7a9bcb]/10 transition-all duration-300 flex flex-col h-full focus-within:ring-2 focus-within:ring-[#1e3a5f] dark:focus-within:ring-[#7a9bcb] focus-within:ring-offset-2 focus-within:ring-offset-white dark:focus-within:ring-offset-black"
      aria-labelledby={`service-title-${service.id}`}
    >
      <CategoryCover
        categoryId={service.category}
        alt={service.name}
        className="relative h-40 sm:h-44 w-full overflow-hidden bg-gray-100 dark:bg-gray-900"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      <div className="relative flex-1 flex flex-col p-5 sm:p-6">
        <h3
          id={`service-title-${service.id}`}
          className="text-lg sm:text-xl font-bold mb-2 text-black dark:text-white group-hover:text-[#1e3a5f] dark:group-hover:text-[#7a9bcb] transition-colors"
        >
          {service.name}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1 mb-5">
          {description}
        </p>

        <Link
          href={href}
          className="inline-flex items-center gap-2 text-[#1e3a5f] dark:text-[#7a9bcb] font-semibold text-sm hover:gap-3 transition-all duration-300 focus:outline-none focus-visible:underline"
          aria-label={`Подробнее: ${service.name}`}
        >
          <span>Подробнее</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <span className="sr-only">
        {service.name} — {description}. Перейти на страницу услуги.
      </span>
    </article>
  );
}
