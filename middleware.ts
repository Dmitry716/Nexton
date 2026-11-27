import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  CATEGORY_LANDING_PATHS,
  HOME_CITY_SLUG,
} from "@/lib/paths";

/** Синхронно с data/detailing.ts — без тяжёлых импортов в edge. */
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
  "himchistka-dvigatelya",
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

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const parts = pathname.split("/").filter(Boolean);

  // --- /detailing → Полоцк (каноникал «детейлинг Полоцк») ---
  if (parts[0] === "detailing" && parts.length === 1) {
    return rewrite(req, `/${HOME_CITY_SLUG}/detailing`);
  }

  // --- Detailing: старые /detailing/:city/:service ---
  if (parts[0] === "detailing" && parts.length === 2) {
    const a = parts[1];
    if (a === HOME_CITY_SLUG) {
      return redirect(req, "/detailing");
    }
    if (DETAILING_CITIES.has(a)) {
      return redirect(req, `/${a}/detailing`);
    }
    if (DETAILING_SERVICES.has(a)) {
      // короткий Полоцк: /detailing/tonirovka → внутренне /polotsk/detailing/tonirovka
      return rewrite(req, `/${HOME_CITY_SLUG}/detailing/${a}`);
    }
  }

  if (parts[0] === "detailing" && parts.length === 3) {
    const [, city, service] = parts;
    if (DETAILING_CITIES.has(city) && DETAILING_SERVICES.has(service)) {
      if (city === HOME_CITY_SLUG) {
        return redirect(req, `/detailing/${service}`);
      }
      return redirect(req, `/${city}/detailing/${service}`);
    }
  }

  // --- Полоцк: /polotsk/detailing/... → короткие ---
  if (parts[0] === HOME_CITY_SLUG && parts[1] === "detailing") {
    if (parts.length === 2) return redirect(req, "/detailing");
    if (parts.length === 3 && DETAILING_SERVICES.has(parts[2])) {
      return redirect(req, `/detailing/${parts[2]}`);
    }
  }

  // --- Полоцк: /polotsk/usluga/:slug → /usluga/:slug ---
  if (
    parts[0] === HOME_CITY_SLUG &&
    parts[1] === "usluga" &&
    parts.length === 3
  ) {
    return redirect(req, `/usluga/${parts[2]}`);
  }

  // --- короткий /usluga/:slug → rewrite на /polotsk/usluga/:slug ---
  if (parts[0] === "usluga" && parts.length === 2) {
    return rewrite(req, `/${HOME_CITY_SLUG}/usluga/${parts[1]}`);
  }

  // --- Полоцк категорийные лендинги → короткие ---
  if (parts[0] === HOME_CITY_SLUG && parts.length === 2 && CATEGORY_SET.has(parts[1])) {
    return redirect(req, `/${parts[1]}`);
  }

  // --- короткие категорийные → rewrite на /polotsk/... ---
  if (parts.length === 1 && CATEGORY_SET.has(parts[0])) {
    return rewrite(req, `/${HOME_CITY_SLUG}/${parts[0]}`);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/detailing",
    "/detailing/:path*",
    "/polotsk/detailing",
    "/polotsk/detailing/:path*",
    "/polotsk/usluga/:path*",
    "/usluga/:path*",
    "/polotsk/avtokondicionery",
    "/polotsk/remont-vebasto",
    "/polotsk/antikorrozijnaya-obrabotka",
    "/polotsk/kuzovnoy-remont",
    "/polotsk/remont-kitayskih-avto",
    "/polotsk/avtoservis",
    "/avtokondicionery",
    "/remont-vebasto",
    "/antikorrozijnaya-obrabotka",
    "/kuzovnoy-remont",
    "/remont-kitayskih-avto",
    "/avtoservis",
  ],
};
