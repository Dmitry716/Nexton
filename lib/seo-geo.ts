/** GEO/SEO helpers for city landings and service pages. */

import { cities } from "@/data/cities";
import { services } from "@/data/services";
import {
  isLocalMarket,
  LOCAL_MARKET_SLUGS,
  LOCAL_RADIUS_SLUGS,
  remoteGeoRobots,
} from "@/lib/local-market";

export {
  isLocalMarket,
  LOCAL_MARKET_SLUGS,
  LOCAL_RADIUS_SLUGS,
  remoteGeoRobots,
};

export function isTwinCity(citySlug: string): boolean {
  return citySlug === "polotsk" || citySlug === "novopolotsk";
}

/** @deprecated alias — радиус ~100 км */
export const MAJOR_BY_GEO = LOCAL_RADIUS_SLUGS;

export function isMajorByGeo(citySlug: string): boolean {
  return isLocalMarket(citySlug) && !isTwinCity(citySlug);
}

/**
 * Title под поисковый запрос: «запрос Город | Nexton».
 * Клиент пишет услугу + город, не бренд.
 */
export function queryCityTitle(
  query: string,
  cityName: string,
  geo?: string,
): string {
  let q = stripGeoFromTitle(query, geo || "").trim();
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  q = q
    .replace(/\s*\|\s*Nexton\s*$/i, "")
    .replace(new RegExp(`\\s+${escape(cityName)}\\b`, "gi"), "")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (q) q = q.charAt(0).toUpperCase() + q.slice(1);
  // «Заправка — от 50 Br» → «Заправка Город — от 50 Br»
  const dash = q.match(/^(.*?)\s*[—\-–]\s*(.+)$/);
  if (dash) {
    return `${dash[1].trim()} ${cityName} — ${dash[2].trim()} | Nexton`;
  }
  return `${q} ${cityName} | Nexton`;
}

/** Убрать «в городе» из title — город ставим именительным в конце запроса. */
export function stripGeoFromTitle(title: string, geo: string): string {
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let t = title.replace(/\s*\|\s*Nexton\s*$/i, "");
  if (geo) {
    t = t.replace(new RegExp(`\\s+в\\s+${escape(geo)}`, "gi"), "");
  }
  t = t.replace(/\s+в\s+Полоцке и Новополоцке/gi, "");
  t = t.replace(
    /\s+в\s+(Полоцке|Новополоцке|Витебске|Орше|Минске|Глубоком|Браславе|Верхнедвинске|Россонах|Шарковщине|Шумилино)\b/gi,
    "",
  );
  t = t.replace(/\s{2,}/g, " ").trim();
  t = t.replace(/^\s*[—\-–|]\s*/, "").trim();
  t = t.replace(/\s*[—\-–]\s*[—\-–]\s*/g, " — ");
  return t;
}

/** @deprecated use queryCityTitle / landingTitle */
export function cityFirstTitle(cityName: string, rest: string): string {
  return queryCityTitle(rest, cityName);
}

/**
 * Дальние GEO (noindex): запрос + «для клиентов из … — работы в Полоцке».
 */
export function remoteQueryTitle(query: string, cityGen: string): string {
  let q = stripGeoFromTitle(query, "")
    .replace(/\s*\|\s*Nexton\s*$/i, "")
    .replace(/\s+для клиентов из\s+.+$/i, "")
    .replace(/\s+—\s*работы в Полоцке\s*$/i, "")
    // «в Минске / в Великих Луках» перед ценой или концом
    .replace(
      /\s+в\s+[А-ЯЁ][А-ЯЁа-яё\-]*(?:\s+[А-ЯЁа-яё\-]+)?(?=\s*[—\-–|]|$)/g,
      "",
    )
    .replace(/\s{2,}/g, " ")
    .trim();
  if (q) q = q.charAt(0).toUpperCase() + q.slice(1);
  const dash = q.match(/^(.*?)\s*[—\-–]\s*(.+)$/);
  if (dash) {
    return `${dash[1].trim()} для клиентов из ${cityGen} — ${dash[2].trim()} | Nexton`;
  }
  return `${q} для клиентов из ${cityGen} — работы в Полоцке | Nexton`;
}

/** Единый title: локальный рынок → queryCityTitle; дальние → remoteQueryTitle. */
export function landingTitle(
  query: string,
  citySlug: string,
  cityName: string,
  cityGen: string,
  geo?: string,
): string {
  if (isLocalMarket(citySlug)) {
    return queryCityTitle(query, cityName, geo);
  }
  return remoteQueryTitle(query, cityGen);
}

/**
 * City hub title/description.
 * Локальный рынок — коммерческий интент в городе.
 * Дальние GEO — честный service-area из Полоцка (+ noindex снаружи).
 */
export function cityHubSeo(
  citySlug: string,
  cityName: string,
  cityGen: string,
  cityPrep: string,
): { title: string; description: string } {
  if (citySlug === "polotsk") {
    return {
      // Главная держит «Автосервис Полоцк»; хаб — с услугами, без каннибализации
      title: queryCityTitle(
        "Автосервис — вебасто, автокондиционер, кузов",
        "Полоцк",
      ),
      description: `Автосервис в Полоцке: ремонт вебасто, заправка автокондиционера, кузовной, вибростенд. Ул. Строительная 21в/3. С 2010. +375 (29) 711-50-91`,
    };
  }
  if (citySlug === "novopolotsk") {
    return {
      title: "Автосервис Новополоцк | Nexton",
      description: `Автосервис в Новополоцке: ремонт вебасто, заправка автокондиционера, кузовной, вибростенд. С 2010. +375 (29) 711-50-91`,
    };
  }
  if (isLocalMarket(citySlug)) {
    return {
      title: `Автосервис ${cityName} | Nexton`,
      description: `Автосервис в ${cityPrep}: ремонт вебасто, заправка автокондиционера, кузовной, вибростенд. С 2010. +375 (29) 711-50-91`,
    };
  }
  return {
    title: remoteQueryTitle("Автосервис — вебасто, автокондиционер", cityGen),
    description: `Принимаем клиентов из ${cityGen} в автосервисе в Полоцке: ремонт вебасто, заправка автокондиционера, кузовной, вибростенд. Ул. Строительная 21в/3. +375 (29) 711-50-91`,
  };
}

/** «Полоцке и Новополоцке» for home market; otherwise city prepositional. */
export function geoPhrase(citySlug: string, cityPrep: string): string {
  return isTwinCity(citySlug) ? "Полоцке и Новополоцке" : cityPrep;
}

export function replaceCityInText(
  text: string,
  cityName: string,
  cityPrep: string,
  citySlug?: string,
): string {
  if (citySlug && isTwinCity(citySlug)) {
    return text;
  }
  return text
    .replace(/Полоцке и Новополоцке/g, cityPrep)
    .replace(/Полоцк и Новополоцк/g, cityName)
    .replace(/Полоцке/g, cityPrep)
    .replace(/Полоцк/g, cityName)
    .replace(/Новополоцке/g, cityPrep)
    .replace(/Новополоцк/g, cityName);
}

/** Keywords with city name: twin → Полоцк+Новополоцк; else → city name. */
export function twinCityKeywords(
  citySlug: string,
  phrases: string[],
): string[] {
  const cityName = cities.find((c) => c.slug === citySlug)?.name;
  const out: string[] = [];
  for (const p of phrases) {
    const base = p.trim();
    if (!base) continue;
    if (isTwinCity(citySlug)) {
      out.push(`${base} Полоцк`, `${base} Новополоцк`);
    } else if (cityName) {
      out.push(base, `${base} ${cityName}`);
    } else {
      out.push(base);
    }
  }
  return [...new Set(out)];
}

export type ServiceSeoBlock = {
  title: string;
  description: string;
  h1: string;
  keywords: string[];
};

type SeoDraft = Omit<ServiceSeoBlock, "keywords"> & { kw: string[] };

/**
 * Priority commercial queries → dedicated title/H1/description.
 * `geo` = twin phrase for Полоцк/Новополоцк; `cityPrep` = single city.
 * Unknown slugs get a strong generic GEO template (all services).
 */
export function serviceSeoForSlug(
  slug: string,
  geo: string,
  citySlug: string,
  cityPrep?: string,
): ServiceSeoBlock | null {
  const local = cityPrep || geo;

  const map: Record<string, SeoDraft> = {
    "zapravka-kondicionera": {
      title: `Заправка автокондиционера в ${geo} — от 50 Br`,
      description: `Заправка автокондиционера в ${geo}: вакуум, фреон R134a/1234yf, масло, УФ. Легковые от 50 Br, внедорожники от 100 Br. Автоклимат Nexton, ул. Строительная 21в/3. Запись +375 (29) 711-50-91`,
      h1: `Заправка автокондиционера в ${geo}`,
      kw: [
        "заправка автокондиционера",
        "заправка автокондиционеров",
        "заправить автокондиционер",
        "сколько стоит заправить автокондиционер",
        "стоимость заправки автокондиционера",
        "заправка автокондиционера цена",
        "перезаправка автокондиционера",
        "автоклимат",
        "заправка кондиционера авто",
        "автокондиционер",
      ],
    },
    "remont-kondicionera-utechki": {
      title: `Ремонт автокондиционеров в ${geo} — утечки фреона`,
      description: `Ремонт автокондиционеров в ${geo}: поиск утечки фреона, пайка трубок, уплотнители, осушитель. Гарантия до 6 месяцев. Автоклимат Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт автокондиционеров в ${geo}`,
      kw: [
        "ремонт автокондиционеров",
        "ремонт автокондиционера",
        "утечка фреона автокондиционер",
        "поиск утечки фреона в автомобиле",
        "автоклимат",
        "ремонт кондиционера авто",
      ],
    },
    "payka-trubok-kondicionera": {
      title: `Пайка трубок автокондиционера в ${geo}`,
      description: `Пайка алюминиевых и медных трубок автокондиционера аргоном в ${geo}. Восстановление герметичности. Nexton. +375 (29) 711-50-91`,
      h1: `Пайка трубок автокондиционера в ${geo}`,
      kw: ["пайка трубок автокондиционера", "ремонт трубок автокондиционера"],
    },
    "izgotovlenie-shlangov": {
      title: `Изготовление шлангов автокондиционера в ${geo}`,
      description: `Шланги автокондиционера под заказ в ${geo}: по образцу или размерам. Nexton. +375 (29) 711-50-91`,
      h1: `Изготовление шлангов автокондиционера в ${geo}`,
      kw: [
        "изготовление шлангов автокондиционера",
        "шланги автокондиционера",
        "ремонт шлангов кондиционера",
      ],
    },
    "zamena-zadnego-kontura": {
      title: `Замена заднего контура автокондиционера в ${geo}`,
      description: `Замена металлических трубок заднего контура на шланги в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Замена заднего контура автокондиционера в ${geo}`,
      kw: [
        "замена заднего контура автокондиционера",
        "задний контур кондиционера",
      ],
    },
    "zamena-kompressora": {
      title: `Замена компрессора автокондиционера в ${geo}`,
      description: `Замена компрессора автокондиционера с промывкой системы в ${geo}. Гарантия до 6 месяцев. Nexton. +375 (29) 711-50-91`,
      h1: `Замена компрессора автокондиционера в ${geo}`,
      kw: [
        "замена компрессора автокондиционера",
        "компрессор автокондиционера",
      ],
    },
    "promyvka-sistemy": {
      title: `Промывка системы автокондиционера в ${geo}`,
      description: `Промывка контура автокондиционера специальным оборудованием в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Промывка системы автокондиционера в ${geo}`,
      kw: [
        "промывка системы автокондиционера",
        "промывка автокондиционера",
      ],
    },
    "bakterialnaya-ochistka": {
      title: `Бактериальная очистка автокондиционера в ${geo}`,
      description: `Антибактериальная очистка испарителя и воздуховодов в ${geo}: убираем запах и бактерии. Nexton. +375 (29) 711-50-91`,
      h1: `Бактериальная очистка автокондиционера в ${geo}`,
      kw: [
        "бактериальная очистка автокондиционера",
        "чистка кондиционера авто",
        "запах из кондиционера",
      ],
    },
    "ustanovka-otopiteley": {
      title: `Установка автономных отопителей в ${geo}`,
      description: `Установка автономных отопителей в ${geo}: Webasto, Eberspacher, Планар, Бинар. Подбор, монтаж, запуск. Nexton. +375 (29) 711-50-91`,
      h1: `Установка автономных отопителей в ${geo}`,
      kw: [
        "установка автономных отопителей",
        "установка вебасто",
        "установка Webasto",
        "монтаж вебасто",
        "установка автономного отопителя",
      ],
    },
    "diagnostika-otopiteley": {
      title: `Диагностика вебасто в ${geo} — Webasto, Eberspacher`,
      description: `Компьютерная диагностика автономных отопителей Webasto, Eberspacher, Планар в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Диагностика вебасто в ${geo}`,
      kw: [
        "диагностика вебасто",
        "диагностика автономного отопителя",
        "диагностика eberspacher",
      ],
    },
    "remont-otopiteley": {
      title: `Ремонт вебасто и Eberspacher в ${geo}`,
      description: `Ремонт вебасто и автономных отопителей Eberspacher в ${geo}: диагностика, свечи, камера, блоки Webasto/Планар/Бинар. Гарантия до 6 месяцев. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт вебасто и Eberspacher в ${geo}`,
      kw: [
        "ремонт вебасто",
        "ремонт Webasto",
        "ремонт webasto",
        "ремонт автономных отопителей",
        "ремонт eberspacher",
        "ремонт автономных отопителей eberspacher",
        "вебасто",
        "eberspacher",
      ],
    },
    "obsluzhivanie-otopiteley": {
      title: `Обслуживание вебасто в ${geo} — перед зимой`,
      description: `Регламентное обслуживание автономных отопителей Webasto и аналогов в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Обслуживание вебасто в ${geo}`,
      kw: [
        "обслуживание вебасто",
        "обслуживание автономного отопителя",
        "чистка вебасто",
      ],
    },
    "remont-blokov-upravleniya": {
      title: `Ремонт блоков управления вебасто в ${geo}`,
      description: `Ремонт электронных блоков Webasto, Eberspacher в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт блоков управления вебасто в ${geo}`,
      kw: [
        "ремонт блока вебасто",
        "ремонт блока управления Webasto",
      ],
    },
    "remont-radiatora-ohlazhdeniya": {
      title: `Ремонт радиатора охлаждения в ${geo}`,
      description: `Ремонт радиаторов охлаждения пайкой и аргоном в ${geo}. Легковые и грузовые. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт радиатора охлаждения в ${geo}`,
      kw: [
        "ремонт радиатора",
        "ремонт радиаторов",
        "ремонт радиатора охлаждения",
        "пайка радиатора",
      ],
    },
    "remont-radiatora-pechki": {
      title: `Ремонт радиатора печки в ${geo} — пайка, аргон`,
      description: `Ремонт радиатора печки (отопителя) в ${geo}: пайка и аргон, устранение течи. Снятие/установку не выполняем. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт радиатора печки в ${geo}`,
      kw: [
        "ремонт радиатора печки",
        "радиатор отопителя",
        "ремонт печки авто",
      ],
    },
    "promyvka-radiatorov": {
      title: `Промывка и чистка радиаторов в ${geo}`,
      description: `Промывка радиатора охлаждения в ${geo}: внутри и снаружи — накипь, пух, грязь. Nexton. +375 (29) 711-50-91`,
      h1: `Промывка и чистка радиаторов в ${geo}`,
      kw: [
        "промывка радиатора",
        "промывка радиаторов",
        "чистка радиатора",
        "промывка радиатора охлаждения",
        "чистка сот радиатора",
      ],
    },
    "promyvka-radiatora-pechki": {
      title: `Промывка радиатора отопителя (печки) в ${geo}`,
      description: `Промывка радиатора печки в ${geo}: убираем накипь и грязь, возвращаем тепло в салон. Без разборки торпедо. Nexton. +375 (29) 711-50-91`,
      h1: `Промывка радиатора отопителя (печки) в ${geo}`,
      kw: [
        "промывка радиатора печки",
        "промывка радиатора отопителя",
        "промывка печки авто",
        "печка не греет",
        "прочистка радиатора печки",
      ],
    },
    "zamena-radiatora-ohlazhdeniya": {
      title: `Замена радиатора охлаждения в ${geo}`,
      description: `Замена радиатора охлаждения двигателя в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Замена радиатора охлаждения в ${geo}`,
      kw: ["замена радиатора охлаждения", "замена радиатора"],
    },
    "zamena-radiatora-kondicionera": {
      title: `Замена радиатора кондиционера в ${geo}`,
      description: `Замена конденсатора (радиатора автокондиционера) в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Замена радиатора автокондиционера в ${geo}`,
      kw: [
        "замена радиатора кондиционера",
        "замена конденсатора",
        "радиатор автокондиционера",
      ],
    },
    "argon-svarka-alyuminiya": {
      title: `Аргонная сварка алюминия в ${geo}`,
      description: `Аргонная сварка алюминия: радиаторы, трубки, детали кузова в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Аргонная сварка алюминия в ${geo}`,
      kw: ["аргонная сварка", "аргонная сварка алюминия", "сварка алюминия"],
    },
    "argon-svarka-nerzhaveyki": {
      title: `Аргонная сварка нержавейки в ${geo}`,
      description: `Сварка нержавеющей стали аргоном в ${geo}: глушители, баки, крепления. Nexton. +375 (29) 711-50-91`,
      h1: `Аргонная сварка нержавейки в ${geo}`,
      kw: ["аргонная сварка нержавейки", "сварка нержавейки"],
    },
    "payka-radiatorov-med-latun": {
      title: `Пайка радиаторов медь/латунь в ${geo}`,
      description: `Пайка медных и латунных радиаторов в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Пайка радиаторов медь и латунь в ${geo}`,
      kw: ["пайка радиаторов", "пайка медного радиатора"],
    },
    "remont-radiatora-gruzovika": {
      title: `Ремонт радиатора грузовика в ${geo}`,
      description: `Ремонт радиаторов грузовых авто в ${geo}: пайка, аргон. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт радиатора грузовика в ${geo}`,
      kw: ["ремонт радиатора грузовика", "ремонт радиаторов грузовых"],
    },
    "remont-toplivnogo-baka-gruzovika": {
      title: `Ремонт топливного бака грузовика в ${geo}`,
      description: `Ремонт и восстановление топливных баков грузовых авто в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт топливного бака грузовика в ${geo}`,
      kw: ["ремонт топливного бака", "ремонт бака грузовика"],
    },
    "remont-bampera": {
      title: `Ремонт бампера в ${geo} — сварка и покраска`,
      description: `Ремонт бамперов в ${geo}: пластиковая сварка, крепления, шпаклёвка, покраска. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт бампера в ${geo}`,
      kw: ["ремонт бампера", "ремонт бамперов", "сварка бампера", "покраска бампера"],
    },
    "remont-bachkov-patrubkov": {
      title: `Ремонт бачков и патрубков в ${geo}`,
      description: `Ремонт пластиковых бачков и патрубков в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт бачков и патрубков в ${geo}`,
      kw: ["ремонт бачка омывателя", "ремонт патрубков", "сварка пластика авто"],
    },
    "plastic-svarka-pokraska": {
      title: `Сварка и покраска пластика в ${geo}`,
      description: `Пластиковая сварка и покраска автоэлементов в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Сварка и покраска автопластика в ${geo}`,
      kw: ["сварка пластика", "покраска пластика авто"],
    },
    "vosstanovlenie-geometrii-kuzova": {
      title: `Восстановление геометрии кузова в ${geo}`,
      description: `Стапель, восстановление геометрии кузова после ДТП в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Восстановление геометрии кузова в ${geo}`,
      kw: ["восстановление геометрии кузова", "стапель", "рихтовка кузова"],
    },
    "rihtovka-kuzova": {
      title: `Рихтовка кузова в ${geo}`,
      description: `Рихтовка кузовных элементов в ${geo}: споттер, вытяжка, подготовка под покраску. Nexton. +375 (29) 711-50-91`,
      h1: `Рихтовка кузова в ${geo}`,
      kw: ["рихтовка кузова", "рихтовка авто", "кузовной ремонт"],
    },
    "bespokrasochnoe-udalenie-vmyatin": {
      title: `Удаление вмятин без покраски методом PDR в ${geo}`,
      description: `Удаление вмятин без покраски методом PDR в ${geo}: град, парковочные удары, заломы с сохранением заводского ЛКП. Оценка по фото. Nexton. +375 (29) 711-50-91`,
      h1: `Удаление вмятин без покраски методом PDR в ${geo}`,
      kw: [
        "удаление вмятин без покраски",
        "удаление вмятин без покраски методом PDR",
        "PDR",
        "беспокрасочное удаление вмятин",
        "рихтовка без покраски",
        "удаление града",
      ],
    },
    "lokalnaya-pokraska": {
      title: `Локальная покраска в ${geo}`,
      description: `Локальная покраска в ${geo}: сколы, царапины, потёртости на кузове. Подбор цвета, незаметный переход. От 50 Br. Nexton. +375 (29) 711-50-91`,
      h1: `Локальная покраска в ${geo}`,
      kw: [
        "локальная покраска",
        "локальная покраска авто",
        "локальная покраска кузова",
        "локальная покраска автомобиля",
        "точечная покраска авто",
        "покраска скола",
        "покраска царапины",
      ],
    },
    "pokraska-kuzova": {
      title: `Покраска авто в ${geo} — элемент и полная`,
      description: `Покраска авто в ${geo}: покраска детали и полная покраска кузова, подбор цвета. Гарантия на ЛКП. Nexton. +375 (29) 711-50-91`,
      h1: `Покраска авто в ${geo}`,
      kw: [
        "покраска авто",
        "покраска кузова",
        "покраска автомобиля",
        "полная покраска авто",
      ],
    },
    "remont-alyuminievyh-paneley": {
      title: `Ремонт алюминиевых панелей кузова в ${geo}`,
      description: `Ремонт алюминиевых панелей и элементов кузова в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт алюминиевых панелей в ${geo}`,
      kw: ["ремонт алюминиевого кузова", "алюминиевые панели авто"],
    },
    "obrabotka-skrytyh-polostej": {
      title: `Антикор скрытых полостей в ${geo}`,
      description: `Обработка скрытых полостей антикором в ${geo}: пороги, лонжероны. Nexton. +375 (29) 711-50-91`,
      h1: `Антикор скрытых полостей в ${geo}`,
      kw: [
        "антикор скрытых полостей",
        "обработка скрытых полостей",
        "антикор порогов",
      ],
    },
    "antikor-dnishcha-arok": {
      title: `Антикор днища и арок в ${geo}`,
      description: `Антикоррозийная обработка днища и колёсных арок в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Антикор днища и арок в ${geo}`,
      kw: ["антикор днища", "антикор арок", "антикоррозийная обработка"],
    },
    "antikorrozijnaya-obrabotka-kompleks": {
      title: `Комплексный антикор в ${geo} — гарантия до 3 лет`,
      description: `Комплексная антикоррозийная обработка в ${geo}: грунт, полости, днище. Nexton. +375 (29) 711-50-91`,
      h1: `Комплексная антикоррозийная обработка в ${geo}`,
      kw: [
        "антикор",
        "антикоррозийная обработка",
        "комплексный антикор",
        "антикор автомобиля",
      ],
    },
    "diagnostika-podveski-vibrostend": {
      title: isTwinCity(citySlug)
        ? "Диагностика подвески на вибростенде — от 70 Br"
        : isLocalMarket(citySlug)
          ? "Диагностика подвески — вибростенд от 70 Br"
          : `Диагностика подвески в ${local} — вибростенд от 70 Br`,
      description: isTwinCity(citySlug)
        ? `Диагностика подвески на вибростенде в Полоцке: 15–20 мин, отчёт по амортизаторам. Легковые 70 Br, кроссоверы 90 Br. Запись +375 (29) 711-50-91`
        : `Диагностика подвески в ${local} на вибростенде: 15–20 мин, отчёт по амортизаторам. Легковые 70 Br, кроссоверы 90 Br. Nexton. +375 (29) 711-50-91`,
      h1: isTwinCity(citySlug)
        ? `Диагностика подвески на вибростенде в ${geo}`
        : `Вибростенд в ${local} — диагностика подвески`,
      kw: [
        "вибростенд",
        "диагностика подвески",
        "диагностика подвески на вибростенде",
        "проверка подвески на вибростенде",
        "вибростенд для диагностики подвески",
        "диагностика подвески цена",
      ],
    },
    "remont-kitayskih-avtomobiley": {
      title: `Ремонт китайских авто в ${geo} — Geely, Haval, Chery`,
      description: `Ремонт бензиновых китайских авто в ${geo}: Geely, Chery, Haval, Changan, Exeed, Omoda, Tank. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт китайских автомобилей в ${geo}`,
      kw: [
        "ремонт китайских авто",
        "ремонт geely",
        "ремонт haval",
        "ремонт chery",
        "СТО китайские авто",
      ],
    },
    "diagnostika-kitayskogo-avto": {
      title: `Диагностика китайского авто в ${geo}`,
      description: `Компьютерная диагностика Geely, Chery, Haval, Changan в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Диагностика китайских автомобилей в ${geo}`,
      kw: [
        "диагностика китайского авто",
        "диагностика geely",
        "диагностика haval",
      ],
    },
    "vosstanovlenie-kitayskogo-avto": {
      title: `Восстановление китайских авто после ДТП в ${geo}`,
      description: `Кузовной ремонт Geely, Haval, Chery после ДТП в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Восстановление китайских авто после ДТП в ${geo}`,
      kw: [
        "восстановление после ДТП",
        "кузовной ремонт китайских авто",
      ],
    },
    "remont-dvigatelya-hodovoy-kitayskogo-avto": {
      title: `Ремонт двигателя и ходовой китайских авто в ${geo}`,
      description: `Двигатель, подвеска, тормоза бензиновых китайских авто в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт двигателя и ходовой китайских авто в ${geo}`,
      kw: [
        "ремонт двигателя geely",
        "ходовая китайских авто",
        "ремонт подвески haval",
      ],
    },
    "obsluzhivanie-remont-pnevmosistem": {
      title: `Ремонт пневмосистем легковых авто в ${geo}`,
      description: `Диагностика и ремонт пневмоподвески легковых авто в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Обслуживание и ремонт пневмосистем в ${geo}`,
      kw: ["ремонт пневмоподвески", "пневмосистема авто", "ремонт пневмосистем"],
    },
    "remont-pnevmoballonov": {
      title: `Ремонт пневмобаллонов в ${geo}`,
      description: `Ремонт и замена пневмобаллонов подвески в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт пневмобаллонов в ${geo}`,
      kw: ["ремонт пневмобаллонов", "пневмобаллон"],
    },
    "remont-pnevmostoek": {
      title: `Ремонт пневмостоек в ${geo}`,
      description: `Ремонт пневмостоек легковых авто в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт пневмостоек в ${geo}`,
      kw: ["ремонт пневмостоек", "пневмостойка"],
    },
    "remont-pnevmo-podushek": {
      title: `Ремонт пневмоподушек в ${geo}`,
      description: `Ремонт пневмоподушек подвески в ${geo}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт пневмоподушек в ${geo}`,
      kw: ["ремонт пневмоподушек", "пневмоподушка"],
    },
  };

  const block = map[slug];
  if (block) {
    return finalizeRemoteServiceSeo(
      {
        title: block.title,
        description: block.description,
        h1: block.h1,
        keywords: twinCityKeywords(citySlug, block.kw),
      },
      citySlug,
      geo,
    );
  }

  const service = services.find((s) => s.slug === slug);
  if (!service) return null;

  const nameLower = service.name.toLowerCase();
  return finalizeRemoteServiceSeo(
    {
      title: `${service.name} в ${geo}`,
      description: `${service.name} в ${geo}. Гарантия до 6 месяцев. Nexton. Запись: +375 (29) 711-50-91`,
      h1: `${service.name} в ${geo}`,
      keywords: twinCityKeywords(citySlug, [
        nameLower,
        nameLower.replace(/автокондиционеров?/g, "автокондиционера"),
      ]),
    },
    citySlug,
    geo,
  );
}

/**
 * Дальние GEO: description/H1 — честный service-area.
 * Title оставляем с «в geo» — финалит landingTitle на странице.
 */
function finalizeRemoteServiceSeo(
  seo: ServiceSeoBlock,
  citySlug: string,
  geo: string,
): ServiceSeoBlock {
  if (isLocalMarket(citySlug)) return seo;
  const city = cities.find((c) => c.slug === citySlug);
  const cityName = city?.name ?? geo;
  const cityGen = city?.nameGenitive || cityName;
  const inGeo = ` в ${geo}`;
  return {
    title: seo.title,
    description: seo.description.includes("Полоцк")
      ? seo.description.replace(inGeo, ` для клиентов из ${cityGen}`)
      : seo.description.replace(
          inGeo,
          ` в Полоцке для клиентов из ${cityGen}`,
        ),
    h1: seo.h1.includes("для ")
      ? seo.h1
      : seo.h1.replace(inGeo, ` для клиентов из ${cityGen} (работы в Полоцке)`),
    keywords: seo.keywords,
  };
}

export function landingKeywords(
  citySlug: string,
  phrases: string[],
): string[] {
  return twinCityKeywords(citySlug, phrases);
}

/** Физический адрес сервиса (всегда Полоцк). */
export const POLOTSK_ADDRESS = {
  "@type": "PostalAddress" as const,
  streetAddress: "ул. Строительная 21в/3, блок 9, бокс 3",
  addressLocality: "Полоцк",
  addressRegion: "Витебская область",
  postalCode: "211400",
  addressCountry: "BY",
};

/** areaServed: twin → оба города; иначе один. */
export function schemaAreaServed(citySlug: string, cityName: string) {
  if (isTwinCity(citySlug)) {
    return [
      { "@type": "City" as const, name: "Полоцк" },
      { "@type": "City" as const, name: "Новополоцк" },
    ];
  }
  return { "@type": "City" as const, name: cityName };
}

/** Provider для Service / вложенного AutoRepair. */
export function schemaProvider() {
  return {
    "@type": "AutoRepair" as const,
    name: "Автосервис Nexton",
    alternateName: "Nexton",
    url: "https://nexton.vip",
    telephone: "+375297115091",
    address: POLOTSK_ADDRESS,
  };
}

/** Имя бизнеса в JSON-LD: «Автосервис Город» (запрос, не бренд в середине). */
export function schemaBusinessName(cityName: string): string {
  return `Автосервис ${cityName}`;
}
