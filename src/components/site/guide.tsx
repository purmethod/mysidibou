/**
 * mysidibou: /events and /guide. Plain, indexable pages for people who search
 * Google for a party, an event or a café in Sidi Bou Said. Every page leads on
 * to COMPAZ, where the full map and agenda live.
 */
import type { ReactNode } from "react";

import type { Lang } from "@/lib/i18n";
import { allPlaces, COMPAZ_URL, guideCopy, type GuideEvent, type Place } from "@/lib/guide";
import { SITE_URL } from "@/lib/seo";
import { BrandWordmark } from "./ui";

const home = (lang: Lang) => (lang === "en" ? "/" : `/${lang}`);
const page = (lang: Lang, p: "events" | "guide") => (lang === "en" ? `/${p}` : `/${lang}/${p}`);

function Shell({ lang, children, current }: { lang: Lang; children: ReactNode; current: "events" | "guide" }) {
  const c = guideCopy[lang];
  const other = current === "events" ? "guide" : "events";
  return (
    <div className="guide" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <header className="guide__head">
        <a href={home(lang)} aria-label={c.back} className="guide__brand">
          <BrandWordmark />
        </a>
        <nav className="guide__nav" aria-label="Guide">
          <a href={page(lang, other)}>{other === "events" ? c.toEvents : c.toGuide}</a>
          <a href={COMPAZ_URL} className="guide__nav-compaz">COMPAZ</a>
        </nav>
      </header>
      <main className="guide__main">{children}</main>
      <CompazCta lang={lang} />
      <footer className="guide__foot">
        <a href={home(lang)}>{c.back}</a>
        <span>
          {(["en", "fr", "de", "ar"] as const).map((l) => (
            <a key={l} href={page(l, current)} hrefLang={l} aria-current={l === lang ? "page" : undefined}>
              {l.toUpperCase()}
            </a>
          ))}
        </span>
      </footer>
    </div>
  );
}

function CompazCta({ lang }: { lang: Lang }) {
  const c = guideCopy[lang];
  return (
    <section className="guide__cta">
      <a href={COMPAZ_URL} className="guide__cta-link">
        <img src="/kompas/compaz-mark.webp" width="144" height="147" alt="" decoding="async" />
        <span>
          <strong>{c.openCompaz}</strong>
          <span>{c.compazLine}</span>
        </span>
      </a>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

function when(e: GuideEvent, locale: string) {
  const tz = "Africa/Tunis";
  const start = new Date(e.start);
  const day = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "long", timeZone: tz }).format(start);
  if (e.dateOnly) return day;
  const time = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(start);
  return `${day}, ${time}`;
}

function eventJsonLd(events: GuideEvent[]) {
  return {
    "@context": "https://schema.org",
    "@graph": events
      .filter((e) => e.location)
      .slice(0, 40)
      .map((e) => ({
        "@type": "Event",
        name: e.title,
        startDate: e.start,
        ...(e.end ? { endDate: e.end } : {}),
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "Place", name: e.location, address: e.location },
        ...(e.summary ? { description: e.summary } : {}),
        ...(e.url ? { url: e.url } : {}),
      })),
  };
}

export function EventsPage({ lang, events, updatedAt }: { lang: Lang; events: GuideEvent[]; updatedAt: string }) {
  const c = guideCopy[lang];
  const parties = events.filter((e) => e.category === "parties" || e.category === "live-music");
  const rest = events.filter((e) => !parties.includes(e));
  const ordered = [...parties, ...rest];
  return (
    <Shell lang={lang} current="events">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd(events)) }} />
      <h1 className="guide__title">{c.eventsHeading}</h1>
      <p className="guide__intro">{c.eventsIntro}</p>
      <p className="guide__updated">
        {c.updated}:{" "}
        {new Intl.DateTimeFormat(c.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Tunis" }).format(new Date(updatedAt))}
      </p>
      {ordered.length === 0 ? (
        <p className="guide__intro">{c.none}</p>
      ) : (
        <ol className="guide__list">
          {ordered.map((e) => (
            <li key={e.id} className="guide__item">
              <p className="guide__meta">
                <span>{c.categories[e.category] ?? e.category}</span>
                <time dateTime={e.start}>{when(e, c.locale)}</time>
              </p>
              <h2 className="guide__name">{e.title}</h2>
              {e.location ? <p className="guide__where">{e.location}</p> : null}
              {e.url ? (
                <a className="guide__source" href={e.url} rel="noopener noreferrer" target="_blank">
                  {c.source}: {e.sourceName ?? new URL(e.url).hostname}
                </a>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Cafés and favourite places                                          */
/* ------------------------------------------------------------------ */

function placeJsonLd(places: Place[]) {
  return {
    "@context": "https://schema.org",
    "@graph": places.map((p) => ({
      "@type": /café|cafe|coffee/i.test(p.type) ? "CafeOrCoffeeShop" : "LocalBusiness",
      name: p.name,
      description: p.reason,
      ...(p.address ? { address: p.address } : {}),
      ...(p.website ? { url: p.website } : {}),
      ...(p.url ? { hasMap: p.url } : {}),
      review: {
        "@type": "Review",
        author: { "@type": "Person", name: "Paul Brinkmann" },
        reviewBody: p.reason,
        publisher: { "@type": "Organization", name: "mysidibou", url: SITE_URL },
      },
    })),
  };
}

export function GuidePage({ lang }: { lang: Lang }) {
  const c = guideCopy[lang];
  const cafes = allPlaces.filter((p) => /café|cafe|coffee/i.test(p.type));
  const others = allPlaces.filter((p) => !cafes.includes(p));
  return (
    <Shell lang={lang} current="guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeJsonLd(allPlaces)) }} />
      <h1 className="guide__title">{c.guideHeading}</h1>
      <p className="guide__intro">{c.guideIntro}</p>
      <ol className="guide__list">
        {[...cafes, ...others].map((p) => (
          <li key={p.name} className="guide__item">
            <p className="guide__meta">
              <span>{p.type}</span>
              {p.city ? <span>{p.city}</span> : null}
            </p>
            <h2 className="guide__name">{p.name}</h2>
            <p className="guide__reason" lang="en" dir="ltr">{p.reason}</p>
            {p.address ? <p className="guide__where">{p.address}</p> : null}
            {p.hours ? (
              <p className="guide__where">
                {c.hours}: {p.hours}
              </p>
            ) : null}
            <p className="guide__links">
              {p.url ? (
                <a href={p.url} rel="noopener noreferrer" target="_blank">
                  {c.map}
                </a>
              ) : null}
              {p.website ? (
                <a href={p.website} rel="noopener noreferrer" target="_blank">
                  {c.website}
                </a>
              ) : null}
            </p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}
