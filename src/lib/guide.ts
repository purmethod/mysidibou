/**
 * mysidibou: the guide pages that bring Google searches for cafés, events and
 * parties in Sidi Bou Said to mysidibou.com, and from there into COMPAZ.
 *
 * Events come from public/kompas/events.json (refreshed every night from public
 * calendars). Places come from src/data/places.json (Paul's own, visited picks,
 * the same list COMPAZ shows as "Paul's favorites").
 */
import eventsFeed from "../../public/kompas/events.json";
import places from "../data/places.json";
import type { Lang } from "./i18n";
import { guideCopy } from "./guide-copy";
import { SITE_URL } from "./seo";

export type GuideEvent = {
  id: string;
  title: string;
  category: string;
  start: string;
  end: string | null;
  dateOnly: boolean;
  location: string | null;
  summary: string | null;
  url: string | null;
  sourceName: string | null;
};

export type Place = {
  name: string;
  type: string;
  category: string;
  reason: string;
  address?: string;
  hours?: string;
  url?: string;
  website?: string;
  city?: string;
  approvedByPaul?: boolean;
};

export const allPlaces = (places as Place[]).filter((p) => p.approvedByPaul);

/** Events that have not ended yet, soonest first. */
export function upcomingEvents(now = Date.now()): GuideEvent[] {
  const list = (eventsFeed as { events: GuideEvent[] }).events;
  return list
    .filter((e) => new Date(e.end ?? e.start).getTime() >= now - 6 * 3600 * 1000)
    .sort((a, b) => Math.max(new Date(a.start).getTime(), now) - Math.max(new Date(b.start).getTime(), now));
}

export const eventsUpdatedAt = (eventsFeed as { updatedAt: string }).updatedAt;

export const COMPAZ_URL = "/kompas";

export { guideCopy } from "./guide-copy";

const pathFor = (lang: Lang, page: "events" | "guide") => (lang === "en" ? `/${page}` : `/${lang}/${page}`);

export function guideHead(lang: Lang, page: "events" | "guide") {
  const c = guideCopy[lang];
  const title = page === "events" ? c.eventsTitle : c.guideTitle;
  const description = page === "events" ? c.eventsDescription : c.guideDescription;
  const url = SITE_URL + pathFor(lang, page);
  const alt = (l: Lang) => SITE_URL + pathFor(l, page);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "en", href: alt("en") },
      { rel: "alternate", hrefLang: "fr", href: alt("fr") },
      { rel: "alternate", hrefLang: "de", href: alt("de") },
      { rel: "alternate", hrefLang: "ar", href: alt("ar") },
      { rel: "alternate", hrefLang: "x-default", href: alt("en") },
    ],
  };
}

export const guidePaths = { events: pathFor, guide: pathFor };
