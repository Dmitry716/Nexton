/** Домашний рынок: Полоцк, Новополоцк и радиус ~100 км. */

export const LOCAL_RADIUS_SLUGS = [
  "vitebsk",
  "orsha",
  "glubokoe",
  "braslav",
  "verhnedvinsk",
  "rossony",
  "sharkovshchina",
  "shumilino",
] as const;

export const LOCAL_MARKET_SLUGS = [
  "polotsk",
  "novopolotsk",
  ...LOCAL_RADIUS_SLUGS,
] as const;

const LOCAL_SET = new Set<string>(LOCAL_MARKET_SLUGS);

export function isLocalMarket(citySlug: string): boolean {
  return LOCAL_SET.has(citySlug);
}

/** Meta robots: дальние GEO не индексируем (страницы остаются для прямых заходов). */
export function remoteGeoRobots(citySlug: string): {
  robots?: { index: false; follow: true };
} {
  if (isLocalMarket(citySlug)) return {};
  return { robots: { index: false, follow: true } };
}
