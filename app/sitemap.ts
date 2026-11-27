import { services } from "@/data/services";
import { cities } from "@/data/cities";
import { detailingServices, detailingCitySlugs } from "@/data/detailing";
import { articles } from "@/app/blog/data/articles";
import { isTwinCity } from "@/lib/seo-geo";
import {
  categoryLandingHref,
  detailingCityHref,
  detailingServiceHref,
  uslugaHref,
} from "@/lib/paths";
import type { MetadataRoute } from "next";

const BASE_URL = "https://nexton.vip";

/** Commercial priority for Polotsk/Novopolotsk twin market. */
const PRIORITY_SERVICE_SLUGS = new Set([
  "zapravka-kondicionera",
  "remont-kondicionera-utechki",
  "payka-trubok-kondicionera",
  "zamena-kompressora",
  "remont-otopiteley",
  "diagnostika-otopiteley",
  "remont-radiatora-ohlazhdeniya",
  "remont-radiatora-pechki",
  "promyvka-radiatorov",
  "diagnostika-podveski-vibrostend",
  "pokraska-kuzova",
  "remont-bampera",
  "bespokrasochnoe-udalenie-vmyatin",
  "vosstanovlenie-geometrii-kuzova",
]);

/** Antikor tiers → prefer landing hub; keep usluga indexable but lower. */
const ANTIKOR_TIER_SLUGS = new Set([
  "obrabotka-skrytyh-polostej",
  "antikor-dnishcha-arok",
  "antikorrozijnaya-obrabotka-kompleks",
]);

function cityPriority(slug: string): number {
  // Домашний рынок выше дальнего GEO — crawl budget на twin
  if (slug === "polotsk" || slug === "novopolotsk") return 1.0;
  if (
    slug === "vitebsk" ||
    slug === "minsk" ||
    slug === "brest" ||
    slug === "grodno" ||
    slug === "gomel" ||
    slug === "mogilev" ||
    slug === "orsha" ||
    slug === "glubokoe"
  )
    return 0.7;
  if (
    slug === "riga" ||
    slug === "vilnius" ||
    slug === "kaunas" ||
    slug === "daugavpils" ||
    slug === "pskov" ||
    slug === "smolensk" ||
    slug === "velikie-luki"
  )
    return 0.4;
  return 0.55;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "daily",
      // Чуть ниже twin-хабов: «автосервис Полоцк» → /polotsk
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/payment`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  const blogCategorySlugs = [...new Set(articles.map((a) => a.categorySlug))];
  const blogCategoryPages: MetadataRoute.Sitemap = blogCategorySlugs.map(
    (slug) => ({
      url: `${BASE_URL}/blog/category/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.55,
    }),
  );
  const blogArticlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const cityPages: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${BASE_URL}/${city.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: cityPriority(city.slug),
  }));

  const landing = (
    path: string,
    priority = 0.9,
    opts?: { skipTwin?: boolean },
  ): MetadataRoute.Sitemap =>
    cities
      .filter((city) => !(opts?.skipTwin && isTwinCity(city.slug)))
      .map((city) => ({
        url: `${BASE_URL}${categoryLandingHref(city.slug, path)}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority:
          city.slug === "polotsk" || city.slug === "novopolotsk"
            ? priority
            : priority - 0.1,
      }));

  const kuzovnyePages = landing("kuzovnoy-remont", 0.9);
  const kitayskiePages = landing("remont-kitayskih-avto", 0.88);
  const vebastoPages = landing("remont-vebasto", 0.92);
  const antikorPages = landing("antikorrozijnaya-obrabotka", 0.92);
  const acPages = landing("avtokondicionery", 0.92);
  // Twin hubs own «автосервис» intent — /avtoservis там noindex + canonical на хаб
  const avtoservisPages = landing("avtoservis", 0.45, { skipTwin: true });

  const cityServicePages: MetadataRoute.Sitemap = [];
  for (const city of cities) {
    const base = cityPriority(city.slug);
    for (const service of services) {
      const boost = PRIORITY_SERVICE_SLUGS.has(service.slug)
        ? 0.05
        : ANTIKOR_TIER_SLUGS.has(service.slug)
          ? -0.15
          : 0;
      cityServicePages.push({
        url: `${BASE_URL}${uslugaHref(city.slug, service.slug)}`,
        lastModified,
        changeFrequency: "weekly",
        priority: Math.max(0.3, Math.min(0.95, base - 0.15 + boost)),
      });
    }
  }

  const detailingCityPages: MetadataRoute.Sitemap =
    detailingCitySlugs.flatMap((slug) => {
      const city = cities.find((c) => c.slug === slug);
      if (!city) return [];
      const twin = slug === "polotsk" || slug === "novopolotsk";
      return [
        {
          url: `${BASE_URL}${detailingCityHref(slug)}`,
          lastModified,
          changeFrequency: "weekly" as const,
          priority: twin ? 1.0 : 0.75,
        },
        ...detailingServices.map((service) => ({
          url: `${BASE_URL}${detailingServiceHref(slug, service.slug)}`,
          lastModified,
          changeFrequency: "weekly" as const,
          priority: twin ? 0.95 : 0.7,
        })),
      ];
    });

  return [
    ...staticPages,
    ...blogCategoryPages,
    ...blogArticlePages,
    ...cityPages,
    ...kuzovnyePages,
    ...kitayskiePages,
    ...vebastoPages,
    ...antikorPages,
    ...acPages,
    ...avtoservisPages,
    ...cityServicePages,
    ...detailingCityPages,
  ];
}
