import { ROUTES_META } from "@/data/routesMeta";
import { SITE } from "@/data/site";

// The site is one drawing set: every canonical route is a numbered sheet.
const SERIES = [
  [/^\/$/, "G"],
  [/^\/business\//, "B"],
  [/^\/student-project/, "S"],
  [/^\/projects\//, "P"],
  [/^\/resources\//, "R"],
  [/-company-/, "L"],
  [/^\/about\//, "A"],
  [/^\/contact\//, "C"],
  [/^\/talent\//, "T"],
  [/^\/(privacy|terms)\//, "X"],
];

const CANONICAL_ROUTES = Object.entries(ROUTES_META)
  .filter(([route, meta]) => meta.canonical === `${SITE.siteUrl}${route}`)
  .map(([route]) => route);

function seriesOf(route) {
  const hit = SERIES.find(([pattern]) => pattern.test(route));
  return hit ? hit[1] : "Z";
}

export function normalisePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function sheetFor(pathname) {
  const path = normalisePath(pathname);
  const meta = ROUTES_META[path];
  const canonicalPath = meta?.canonical ? meta.canonical.replace(SITE.siteUrl, "") : path;
  const index = CANONICAL_ROUTES.indexOf(canonicalPath);
  const series = seriesOf(canonicalPath);
  const inSeries = CANONICAL_ROUTES.filter((route) => seriesOf(route) === series);
  const n = Math.max(inSeries.indexOf(canonicalPath), 0) + 1;
  const title = (meta?.ogTitle || meta?.title || "Zenith Softworks").split(" | ")[0];
  return {
    number: `ZS-${series}-${String(n).padStart(2, "0")}`,
    sheet: index >= 0 ? index + 1 : null,
    total: CANONICAL_ROUTES.length,
    title,
  };
}
