import { categoryLandingHref } from "@/lib/paths";

export const categories = [
  { id: "otopiteli", name: "Автономные отопители" },
  {
    id: "avtokondicionery",
    name: "Заправка и ремонт автокондиционера",
  },
  { id: "radiatory", name: "Ремонт радиаторов" },
  { id: "svarka", name: "Аргонная сварка" },
  {
    id: "gruzovye",
    name: "Ремонт радиаторов и топливных баков для грузовиков",
  },
  { id: "plastik", name: "Ремонт автопластика" },
  { id: "pnevmosistemy_legkovyh", name: "Пневмосистемы легковых авто" },
  { id: "kuzovnye", name: "Кузовной ремонт" },
  { id: "avtostekla", name: "Автостёкла" },
  { id: "antikor", name: "Антикоррозийная обработка" },
  { id: "kitayskie_avto", name: "Ремонт китайских автомобилей" },
  { id: "diagnostika_podveski", name: "Диагностика подвески" },
];

/** Отдельные посадочные страницы категорий (остальные — якоря на странице услуг). */
const CATEGORY_LANDING_PATHS: Record<string, string> = {
  kuzovnye: "kuzovnoy-remont",
  kitayskie_avto: "remont-kitayskih-avto",
  otopiteli: "remont-vebasto",
  antikor: "antikorrozijnaya-obrabotka",
  avtokondicionery: "avtokondicionery",
  avtostekla: "avtostekla",
};

export function hasCategoryLandingPage(categoryId: string): boolean {
  return Boolean(CATEGORY_LANDING_PATHS[categoryId]);
}

export function getCategoryPageHref(
  categoryId: string,
  city = "polotsk",
): string {
  const landingPath = CATEGORY_LANDING_PATHS[categoryId];
  if (landingPath) {
    return categoryLandingHref(city, landingPath);
  }
  return `#${categoryId}`;
}
