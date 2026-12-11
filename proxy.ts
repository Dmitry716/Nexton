import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cities } from "@/data/cities";
import { isLocalMarket } from "@/lib/local-market";
import {
  CATEGORY_LANDING_PATHS,
  HOME_CITY_SLUG,
} from "@/lib/paths";

const CITY_SLUGS = new Set(cities.map((c) => c.slug));

function applyRemoteNoIndex(req: NextRequest, res: NextResponse) {
  const city = req.nextUrl.pathname.split("/").filter(Boolean)[0];
  if (city && CITY_SLUGS.has(city) && !isLocalMarket(city)) {
    res.headers.set("X-Robots-Tag", "noindex, follow");
  }
  return res;
}

/** Синхронно с data/detailing.ts — без тяжёлых импортов. */
const DETAILING_CITIES = new Set([
  "polotsk",
  "novopolotsk",
  "vitebsk",
  "minsk",
  "gomel",
  "mogilev",
  "brest",
  "grodno",
  "smolensk",
  "pskov",
  "velikie-luki",
  "riga",
  "daugavpils",
  "vilnius",
  "kaunas",
]);

const DETAILING_SERVICES = new Set([
  "okleyka-avto",
  "tonirovka",
  "himchistka",
  "polirovka",
  "keramika",
  "antikor",
  "vosstanovlenie-lkp",
]);

const CATEGORY_SET = new Set<string>(CATEGORY_LANDING_PATHS);

function redirect(req: NextRequest, pathname: string) {
  const url = req.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url, 308);
}

function rewrite(req: NextRequest, pathname: string) {
  const url = req.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.rewrite(url);
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const parts = pathname.split("/").filter(Boolean);

  // --- снятая услуга: детейлинг двигателя → хаб детейлинга ---
  if (
    parts[0] === "detailing" &&
    parts[1] === "himchistka-dvigatelya"
  ) {
    return applyRemoteNoIndex(req, redirect(req, "/detailing"));
  }
  if (
    CITY_SLUGS.has(parts[0]) &&
    parts[1] === "detailing" &&
    parts[2] === "himchistka-dvigatelya"
  ) {
    const target =
      parts[0] === HOME_CITY_SLUG
        ? "/detailing"
        : `/${parts[0]}/detailing`;
    return applyRemoteNoIndex(req, redirect(req, target));
  }
  if (
    parts[0] === "detailing" &&
    parts.length === 3 &&
    parts[2] === "himchistka-dvigatelya"
  ) {
    const city = parts[1];
    const target =
      city === HOME_CITY_SLUG ? "/detailing" : `/${city}/detailing`;
    return applyRemoteNoIndex(req, redirect(req, target));
  }

  // --- /detailing → Полоцк (каноникал «детейлинг Полоцк») ---
  if (parts[0] === "detailing" && parts.length === 1) {
    return applyRemoteNoIndex(req, rewrite(req, `/${HOME_CITY_SLUG}/detailing`));
  }

  // --- Detailing: старые /detailing/:city/:service ---
  if (parts[0] === "detailing" && parts.length === 2) {
    const a = parts[1];
    if (a === HOME_CITY_SLUG) {
      return applyRemoteNoIndex(req, redirect(req, "/detailing"));
    }
    if (DETAILING_CITIES.has(a)) {
      return applyRemoteNoIndex(req, redirect(req, `/${a}/detailing`));
    }
    if (DETAILING_SERVICES.has(a)) {
      // короткий Полоцк: /detailing/tonirovka → внутренне /polotsk/detailing/tonirovka
      return applyRemoteNoIndex(
        req,
        rewrite(req, `/${HOME_CITY_SLUG}/detailing/${a}`),
      );
    }
  }

  if (parts[0] === "detailing" && parts.length === 3) {
    const [, city, service] = parts;
    if (DETAILING_CITIES.has(city) && DETAILING_SERVICES.has(service)) {
      if (city === HOME_CITY_SLUG) {
        return applyRemoteNoIndex(req, redirect(req, `/detailing/${service}`));
      }
      return applyRemoteNoIndex(
        req,
        redirect(req, `/${city}/detailing/${service}`),
      );
    }
  }

  // --- Полоцк: /polotsk/detailing/... → короткие ---
  if (parts[0] === HOME_CITY_SLUG && parts[1] === "detailing") {
    if (parts.length === 2)
      return applyRemoteNoIndex(req, redirect(req, "/detailing"));
    if (parts.length === 3 && DETAILING_SERVICES.has(parts[2])) {
      return applyRemoteNoIndex(req, redirect(req, `/detailing/${parts[2]}`));
    }
  }

  // --- старый slug промывки радиаторов → промывка радиатора печки ---
  if (
    parts[0] === "usluga" &&
    parts[1] === "promyvka-radiatorov"
  ) {
    return applyRemoteNoIndex(
      req,
      redirect(req, "/usluga/promyvka-radiatora-pechki"),
    );
  }
  if (
    CITY_SLUGS.has(parts[0]) &&
    parts[1] === "usluga" &&
    parts[2] === "promyvka-radiatorov"
  ) {
    const target =
      parts[0] === HOME_CITY_SLUG
        ? "/usluga/promyvka-radiatora-pechki"
        : `/${parts[0]}/usluga/promyvka-radiatora-pechki`;
    return applyRemoteNoIndex(req, redirect(req, target));
  }

  // --- /usluga без slug → каталог услуг ---
  if (parts[0] === "usluga" && parts.length === 1) {
    return applyRemoteNoIndex(req, redirect(req, "/avtoservis"));
  }
  if (
    parts[0] === HOME_CITY_SLUG &&
    parts[1] === "usluga" &&
    parts.length === 2
  ) {
    return applyRemoteNoIndex(req, redirect(req, "/avtoservis"));
  }
  if (
    CITY_SLUGS.has(parts[0]) &&
    parts[1] === "usluga" &&
    parts.length === 2
  ) {
    return applyRemoteNoIndex(req, redirect(req, `/${parts[0]}/avtoservis`));
  }

  // --- Полоцк: /polotsk/usluga/:slug → /usluga/:slug ---
  if (
    parts[0] === HOME_CITY_SLUG &&
    parts[1] === "usluga" &&
    parts.length === 3
  ) {
    return applyRemoteNoIndex(req, redirect(req, `/usluga/${parts[2]}`));
  }

  // --- короткий /usluga/:slug → rewrite на /polotsk/usluga/:slug ---
  if (parts[0] === "usluga" && parts.length === 2) {
    return applyRemoteNoIndex(
      req,
      rewrite(req, `/${HOME_CITY_SLUG}/usluga/${parts[1]}`),
    );
  }

  // --- Полоцк категорийные лендинги → короткие ---
  if (parts[0] === HOME_CITY_SLUG && parts.length === 2 && CATEGORY_SET.has(parts[1])) {
    return applyRemoteNoIndex(req, redirect(req, `/${parts[1]}`));
  }

  // --- короткие категорийные → rewrite на /polotsk/... ---
  if (parts.length === 1 && CATEGORY_SET.has(parts[0])) {
    return applyRemoteNoIndex(
      req,
      rewrite(req, `/${HOME_CITY_SLUG}/${parts[0]}`),
    );
  }

  return applyRemoteNoIndex(req, NextResponse.next());
}

export const config = {
  matcher: [
    /*
     * Городские URL + короткие Полоцк/детейлинг.
     * Дальние GEO получают X-Robots-Tag: noindex, follow.
     */
    "/((?!_next/static|_next/image|favicon.ico|icons/|images/|videos/|api/|.*\\..*).*)",
  ],
};
