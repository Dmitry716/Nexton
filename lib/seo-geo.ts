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
    /\s+в\s+(Полоцке|Новополоцке|Витебске|Орше|Минске|Глубоком|Браславе|Верхнедвинске|Россонах|Шарковщине|Шумилино)/gi,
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
      // Главная держит «Автосервис Полоцк»; хаб не конкурирует за тот же запрос
      title: queryCityTitle(
        "СТО — вебасто, автоклимат, кузов",
        "Полоцк",
      ),
      description: `СТО в Полоцке: ремонт вебасто, заправка автокондиционера, кузовной, вибростенд. Ул. Строительная 21в/3. С 2010. +375 (29) 711-50-91`,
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
      title: `Заправка автокондиционера в ${local} — от 50 Br`,
      description: `Заправка автокондиционера в ${local}: вакуум, фреон R134a/1234yf, масло, УФ. Легковые от 50 Br, внедорожники от 100 Br. Автоклимат Nexton, ул. Строительная 21в/3. Запись +375 (29) 711-50-91`,
      h1: `Заправка автокондиционера в ${local}`,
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
      title: `Ремонт автокондиционеров в ${local} — утечки фреона`,
      description: `Ремонт автокондиционеров в ${local}: поиск утечки фреона, пайка трубок, уплотнители, осушитель. Гарантия до 6 месяцев. Автоклимат Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт автокондиционеров в ${local}`,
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
      title: `Пайка трубок автокондиционера в ${local}`,
      description: `Пайка алюминиевых и медных трубок автокондиционера аргоном в ${local}. Восстановление герметичности. Nexton. +375 (29) 711-50-91`,
      h1: `Пайка трубок автокондиционера в ${local}`,
      kw: ["пайка трубок автокондиционера", "ремонт трубок автокондиционера"],
    },
    "izgotovlenie-shlangov": {
      title: `Изготовление шлангов автокондиционера в ${local}`,
      description: `Шланги автокондиционера под заказ в ${local}: по образцу или размерам. Nexton. +375 (29) 711-50-91`,
      h1: `Изготовление шлангов автокондиционера в ${local}`,
      kw: [
        "изготовление шлангов автокондиционера",
        "шланги автокондиционера",
        "ремонт шлангов кондиционера",
      ],
    },
    "zamena-zadnego-kontura": {
      title: `Замена заднего контура автокондиционера в ${local}`,
      description: `Замена металлических трубок заднего контура на шланги в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Замена заднего контура автокондиционера в ${local}`,
      kw: [
        "замена заднего контура автокондиционера",
        "задний контур кондиционера",
      ],
    },
    "zamena-kompressora": {
      title: `Замена компрессора автокондиционера в ${local}`,
      description: `Замена компрессора автокондиционера с промывкой системы в ${local}. Гарантия до 6 месяцев. Nexton. +375 (29) 711-50-91`,
      h1: `Замена компрессора автокондиционера в ${local}`,
      kw: [
        "замена компрессора автокондиционера",
        "компрессор автокондиционера",
      ],
    },
    "promyvka-sistemy": {
      title: `Промывка системы автокондиционера в ${local}`,
      description: `Промывка контура автокондиционера специальным оборудованием в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Промывка системы автокондиционера в ${local}`,
      kw: [
        "промывка системы автокондиционера",
        "промывка автокондиционера",
      ],
    },
    "bakterialnaya-ochistka": {
      title: `Бактериальная очистка автокондиционера в ${local}`,
      description: `Антибактериальная очистка испарителя и воздуховодов в ${local}: убираем запах и бактерии. Nexton. +375 (29) 711-50-91`,
      h1: `Бактериальная очистка автокондиционера в ${local}`,
      kw: [
        "бактериальная очистка автокондиционера",
        "чистка кондиционера авто",
        "запах из кондиционера",
      ],
    },
    "ustanovka-otopiteley": {
      title: `Установка автономных отопителей в ${local}`,
      description: `Установка автономных отопителей в ${local}: Webasto, Eberspacher, Планар, Бинар. Подбор, монтаж, запуск. Nexton. +375 (29) 711-50-91`,
      h1: `Установка автономных отопителей в ${local}`,
      kw: [
        "установка автономных отопителей",
        "установка вебасто",
        "установка Webasto",
        "монтаж вебасто",
        "установка автономного отопителя",
      ],
    },
    "diagnostika-otopiteley": {
      title: `Диагностика вебасто в ${local} — Webasto, Eberspacher`,
      description: `Компьютерная диагностика автономных отопителей Webasto, Eberspacher, Планар в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Диагностика вебасто в ${local}`,
      kw: [
        "диагностика вебасто",
        "диагностика автономного отопителя",
        "диагностика eberspacher",
      ],
    },
    "remont-otopiteley": {
      title: `Ремонт автономных отопителей в ${local}`,
      description: `Ремонт автономных отопителей в ${local}: Webasto, Eberspacher, Планар, Бинар. Диагностика, свечи, камера, блоки. Гарантия до 6 месяцев. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт автономных отопителей в ${local}`,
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
      title: `Обслуживание вебасто в ${local} — перед зимой`,
      description: `Регламентное обслуживание автономных отопителей Webasto и аналогов в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Обслуживание вебасто в ${local}`,
      kw: [
        "обслуживание вебасто",
        "обслуживание автономного отопителя",
        "чистка вебасто",
      ],
    },
    "remont-blokov-upravleniya": {
      title: `Ремонт блоков управления вебасто в ${local}`,
      description: `Ремонт электронных блоков Webasto, Eberspacher в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт блоков управления вебасто в ${local}`,
      kw: [
        "ремонт блока вебасто",
        "ремонт блока управления Webasto",
      ],
    },
    "remont-radiatora-ohlazhdeniya": {
      title: `Ремонт радиатора охлаждения в ${local}`,
      description: `Ремонт радиаторов охлаждения пайкой и аргоном в ${local}. Легковые и грузовые. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт радиатора охлаждения в ${local}`,
      kw: [
        "ремонт радиатора",
        "ремонт радиаторов",
        "ремонт радиатора охлаждения",
        "пайка радиатора",
      ],
    },
    "remont-radiatora-pechki": {
      title: `Ремонт радиатора печки в ${local}`,
      description: `Ремонт радиатора печки (отопителя) в ${local}: пайка и аргон, устранение течи. Снятие/установку не выполняем. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт радиатора печки в ${local}`,
      kw: [
        "ремонт радиатора печки",
        "радиатор отопителя",
        "ремонт печки авто",
      ],
    },
    "promyvka-radiatorov": {
      title: `Промывка и чистка радиаторов в ${local}`,
      description: `Промывка радиатора охлаждения в ${local}: внутри и снаружи — накипь, пух, грязь. Nexton. +375 (29) 711-50-91`,
      h1: `Промывка и чистка радиаторов в ${local}`,
      kw: [
        "промывка радиатора",
        "промывка радиаторов",
        "чистка радиатора",
        "промывка радиатора охлаждения",
        "чистка сот радиатора",
      ],
    },
    "promyvka-radiatora-pechki": {
      title: `Промывка радиатора печки в ${local}`,
      description: `Промывка радиатора печки в ${local}: убираем накипь и грязь, возвращаем тепло в салон. Без разборки торпедо. Nexton. +375 (29) 711-50-91`,
      h1: `Промывка радиатора печки в ${local}`,
      kw: [
        "промывка радиатора печки",
        "промывка радиатора отопителя",
        "промывка печки авто",
        "печка не греет",
        "прочистка радиатора печки",
      ],
    },
    "zamena-radiatora-ohlazhdeniya": {
      title: `Замена радиатора охлаждения в ${local}`,
      description: `Замена радиатора охлаждения двигателя в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Замена радиатора охлаждения в ${local}`,
      kw: ["замена радиатора охлаждения", "замена радиатора"],
    },
    "zamena-radiatora-kondicionera": {
      title: `Замена радиатора кондиционера в ${local}`,
      description: `Замена конденсатора (радиатора автокондиционера) в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Замена радиатора автокондиционера в ${local}`,
      kw: [
        "замена радиатора кондиционера",
        "замена конденсатора",
        "радиатор автокондиционера",
      ],
    },
    "argon-svarka-alyuminiya": {
      title: `Аргонная сварка алюминия в ${local}`,
      description: `Аргонная сварка алюминия: радиаторы, трубки, детали кузова в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Аргонная сварка алюминия в ${local}`,
      kw: ["аргонная сварка", "аргонная сварка алюминия", "сварка алюминия"],
    },
    "argon-svarka-nerzhaveyki": {
      title: `Аргонная сварка нержавейки в ${local}`,
      description: `Сварка нержавеющей стали аргоном в ${local}: глушители, баки, крепления. Nexton. +375 (29) 711-50-91`,
      h1: `Аргонная сварка нержавейки в ${local}`,
      kw: ["аргонная сварка нержавейки", "сварка нержавейки"],
    },
    "payka-radiatorov-med-latun": {
      title: `Пайка радиаторов медь/латунь в ${local}`,
      description: `Пайка медных и латунных радиаторов в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Пайка радиаторов медь и латунь в ${local}`,
      kw: ["пайка радиаторов", "пайка медного радиатора"],
    },
    "remont-radiatora-gruzovika": {
      title: `Ремонт радиатора грузовика в ${local}`,
      description: `Ремонт радиаторов грузовых авто в ${local}: пайка, аргон. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт радиатора грузовика в ${local}`,
      kw: ["ремонт радиатора грузовика", "ремонт радиаторов грузовых"],
    },
    "remont-toplivnogo-baka-gruzovika": {
      title: `Ремонт топливного бака грузовика в ${local}`,
      description: `Ремонт и восстановление топливных баков грузовых авто в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт топливного бака грузовика в ${local}`,
      kw: ["ремонт топливного бака", "ремонт бака грузовика"],
    },
    "remont-bampera": {
      title: `Ремонт бамперов в ${local}`,
      description: `Ремонт бамперов в ${local}: пластиковая сварка, крепления, шпаклёвка, покраска. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт бамперов в ${local}`,
      kw: ["ремонт бампера", "ремонт бамперов", "сварка бампера", "покраска бампера"],
    },
    "remont-bachkov-patrubkov": {
      title: `Ремонт бачков и патрубков в ${local}`,
      description: `Ремонт пластиковых бачков и патрубков в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт бачков и патрубков в ${local}`,
      kw: ["ремонт бачка омывателя", "ремонт патрубков", "сварка пластика авто"],
    },
    "plastic-svarka-pokraska": {
      title: `Сварка и покраска пластика в ${local}`,
      description: `Пластиковая сварка и покраска автоэлементов в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Сварка и покраска автопластика в ${local}`,
      kw: ["сварка пластика", "покраска пластика авто"],
    },
    "vosstanovlenie-geometrii-kuzova": {
      title: `Восстановление геометрии кузова в ${local}`,
      description: `Стапель, восстановление геометрии кузова после ДТП в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Восстановление геометрии кузова в ${local}`,
      kw: ["восстановление геометрии кузова", "стапель", "рихтовка кузова"],
    },
    "rihtovka-kuzova": {
      title: `Рихтовка кузова в ${local}`,
      description: `Рихтовка кузовных элементов в ${local}: споттер, вытяжка, подготовка под покраску. Nexton. +375 (29) 711-50-91`,
      h1: `Рихтовка кузова в ${local}`,
      kw: ["рихтовка кузова", "рихтовка авто", "кузовной ремонт"],
    },
    "bespokrasochnoe-udalenie-vmyatin": {
      title: `Беспокрасочное удаление вмятин в ${local}`,
      description: `Беспокрасочное удаление вмятин в ${local}: PDR без покраски, град, парковочные удары, заломы. Сохраняем заводское ЛКП. Оценка по фото. Nexton. +375 (29) 711-50-91`,
      h1: `Беспокрасочное удаление вмятин в ${local}`,
      kw: [
        "беспокрасочное удаление вмятин",
        "удаление вмятин без покраски",
        "удаление вмятин без покраски методом PDR",
        "PDR",
        "рихтовка без покраски",
        "удаление града",
      ],
    },
    "lokalnaya-pokraska": {
      title: `Локальная покраска в ${local}`,
      description: `Локальная покраска в ${local}: сколы, царапины, потёртости на кузове. Подбор цвета, незаметный переход. От 50 Br. Nexton. +375 (29) 711-50-91`,
      h1: `Локальная покраска в ${local}`,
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
      title: `Покраска авто в ${local}`,
      description: `Покраска авто в ${local}: покраска детали и полная покраска кузова, подбор цвета. Гарантия на ЛКП. Nexton. +375 (29) 711-50-91`,
      h1: `Покраска авто в ${local}`,
      kw: [
        "покраска авто",
        "покраска кузова",
        "покраска автомобиля",
        "полная покраска авто",
      ],
    },
    "zamena-avtostekla": {
      title: `Замена лобового стекла в ${local}`,
      description: `Замена лобового стекла в ${local}: продажа и установка автостекла, боковые и заднее. Подбор под модель. Nexton, ул. Строительная 21в/3. +375 (29) 711-50-91`,
      h1: `Замена лобового стекла в ${local}`,
      kw: [
        "замена лобового стекла",
        "замена автостекла",
        "замена лобового стекла цена",
        "установка автостекла",
        "продажа автостекол",
        "замена заднего стекла",
        "замена бокового стекла",
        "вклейка лобового стекла",
      ],
    },
    "remont-treshchin-skolov": {
      title: `Ремонт сколов и трещин лобового стекла в ${local}`,
      description: `Ремонт сколов и трещин на лобовом стекле в ${local}. Оценка по фото, без замены, если стекло ремонтопригодно. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт сколов и трещин лобового стекла в ${local}`,
      kw: [
        "ремонт сколов на лобовом стекле",
        "ремонт скола лобового стекла",
        "ремонт трещин на лобовом стекле",
        "ремонт трещин на стекле",
        "ремонт сколов автостекла",
        "скол на лобовом стекле",
        "трещина на лобовом стекле",
        "ремонт лобового стекла",
      ],
    },
    "polirovka-avtostekol": {
      title: `Полировка лобового стекла в ${local}`,
      description: `Полировка лобового стекла в ${local}: потёртости от дворников, водный камень, лёгкие царапины. Не полировка кузова. Nexton. +375 (29) 711-50-91`,
      h1: `Полировка лобового стекла в ${local}`,
      kw: [
        "полировка лобового стекла",
        "полировка автостекол",
        "полировка стекла автомобиля",
        "царапины на лобовом стекле",
        "потёртости от дворников на стекле",
        "водный камень на стекле",
      ],
    },
    "remont-alyuminievyh-paneley": {
      title: `Ремонт алюминиевых панелей кузова в ${local}`,
      description: `Ремонт алюминиевых панелей и элементов кузова в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт алюминиевых панелей в ${local}`,
      kw: ["ремонт алюминиевого кузова", "алюминиевые панели авто"],
    },
    "obrabotka-skrytyh-polostej": {
      title: `Антикор скрытых полостей в ${local}`,
      description: `Обработка скрытых полостей антикором в ${local}: пороги, лонжероны. Nexton. +375 (29) 711-50-91`,
      h1: `Антикор скрытых полостей в ${local}`,
      kw: [
        "антикор скрытых полостей",
        "обработка скрытых полостей",
        "антикор порогов",
      ],
    },
    "antikor-dnishcha-arok": {
      title: `Антикор днища и арок в ${local}`,
      description: `Антикоррозийная обработка днища и колёсных арок в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Антикор днища и арок в ${local}`,
      kw: ["антикор днища", "антикор арок", "антикоррозийная обработка"],
    },
    "antikorrozijnaya-obrabotka-kompleks": {
      title: `Комплексный антикор в ${local} — гарантия до 3 лет`,
      description: `Комплексная антикоррозийная обработка в ${local}: грунт, полости, днище. Nexton. +375 (29) 711-50-91`,
      h1: `Комплексная антикоррозийная обработка в ${local}`,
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
        ? `Диагностика подвески на вибростенде в ${local}`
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
      title: `Ремонт китайских авто в ${local} — Geely, Haval, Chery`,
      description: `Ремонт бензиновых китайских авто в ${local}: Geely, Chery, Haval, Changan, Exeed, Omoda, Tank. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт китайских автомобилей в ${local}`,
      kw: [
        "ремонт китайских авто",
        "ремонт geely",
        "ремонт haval",
        "ремонт chery",
        "СТО китайские авто",
      ],
    },
    "diagnostika-kitayskogo-avto": {
      title: `Диагностика китайского авто в ${local}`,
      description: `Компьютерная диагностика Geely, Chery, Haval, Changan в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Диагностика китайских автомобилей в ${local}`,
      kw: [
        "диагностика китайского авто",
        "диагностика geely",
        "диагностика haval",
      ],
    },
    "vosstanovlenie-kitayskogo-avto": {
      title: `Восстановление китайских авто после ДТП в ${local}`,
      description: `Кузовной ремонт Geely, Haval, Chery после ДТП в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Восстановление китайских авто после ДТП в ${local}`,
      kw: [
        "восстановление после ДТП",
        "кузовной ремонт китайских авто",
      ],
    },
    "remont-dvigatelya-hodovoy-kitayskogo-avto": {
      title: `Ремонт двигателя и ходовой китайских авто в ${local}`,
      description: `Двигатель, подвеска, тормоза бензиновых китайских авто в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт двигателя и ходовой китайских авто в ${local}`,
      kw: [
        "ремонт двигателя geely",
        "ходовая китайских авто",
        "ремонт подвески haval",
      ],
    },
    "obsluzhivanie-remont-pnevmosistem": {
      title: `Ремонт пневмосистем легковых авто в ${local}`,
      description: `Диагностика и ремонт пневмоподвески легковых авто в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Обслуживание и ремонт пневмосистем в ${local}`,
      kw: ["ремонт пневмоподвески", "пневмосистема авто", "ремонт пневмосистем"],
    },
    "remont-pnevmoballonov": {
      title: `Ремонт пневмобаллонов в ${local}`,
      description: `Ремонт и замена пневмобаллонов подвески в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт пневмобаллонов в ${local}`,
      kw: ["ремонт пневмобаллонов", "пневмобаллон"],
    },
    "remont-pnevmostoek": {
      title: `Ремонт пневмостоек в ${local}`,
      description: `Ремонт пневмостоек легковых авто в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт пневмостоек в ${local}`,
      kw: ["ремонт пневмостоек", "пневмостойка"],
    },
    "remont-pnevmo-podushek": {
      title: `Ремонт пневмоподушек в ${local}`,
      description: `Ремонт пневмоподушек подвески в ${local}. Nexton. +375 (29) 711-50-91`,
      h1: `Ремонт пневмоподушек в ${local}`,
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
      title: `${service.name} в ${local}`,
      description: `${service.name} в ${local}. Гарантия до 6 месяцев. Nexton. Запись: +375 (29) 711-50-91`,
      h1: `${service.name} в ${local}`,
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
