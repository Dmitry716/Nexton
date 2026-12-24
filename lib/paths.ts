/** Единые публичные URL. Полоцк (дом) — без города в path. */

export const HOME_CITY_SLUG = "polotsk";

export function isHomeCity(city: string): boolean {
  return city === HOME_CITY_SLUG;
}

/** Хаб города — Полоцк остаётся /polotsk (интент «автосервис Полоцк»). */
export function cityHubHref(city: string): string {
  return `/${city}`;
}

export function uslugaHref(city: string, slug: string): string {
  return isHomeCity(city) ? `/usluga/${slug}` : `/${city}/usluga/${slug}`;
}

export function detailingHubHref(): string {
  return "/detailing";
}

/** Городской хаб детейлинга: Полоцк = /detailing */
export function detailingCityHref(city: string): string {
  return isHomeCity(city) ? "/detailing" : `/${city}/detailing`;
}

export function detailingServiceHref(city: string, service: string): string {
  return isHomeCity(city)
    ? `/detailing/${service}`
    : `/${city}/detailing/${service}`;
}

/** Категорийные лендинги: remont-vebasto, avtokondicionery, … */
export function categoryLandingHref(city: string, landingPath: string): string {
  const path = landingPath.replace(/^\//, "");
  return isHomeCity(city) ? `/${path}` : `/${city}/${path}`;
}

export const CATEGORY_LANDING_PATHS = [
  "avtokondicionery",
  "remont-vebasto",
  "antikorrozijnaya-obrabotka",
  "kuzovnoy-remont",
  "remont-kitayskih-avto",
  "avtostekla",
  "avtoservis",
] as const;
