/**
 * mysidibou: what Google sees for each language version of the homepage.
 * Every language has its own address (/, /fr, /de, /ar), its own title and
 * description, and links to the others (hreflang), so the page can be found
 * in English, French, German and Arabic searches.
 */
import type { Lang } from "./i18n";

export const SITE_URL = "https://www.mysidibou.com";

export const langPath: Record<Lang, string> = { en: "/", fr: "/fr", de: "/de", ar: "/ar" };

const copy: Record<Lang, { title: string; description: string; locale: string }> = {
  en: {
    title: "mysidibou | Sidi Bou Said, UNESCO World Heritage village in Tunisia",
    description:
      "Sidi Bou Said, the blue and white village above Tunis, UNESCO World Heritage since 2026. Its story from 1231 to today, and how students and architects protect it.",
    locale: "en_US",
  },
  fr: {
    title: "mysidibou | Sidi Bou Saïd, village du patrimoine mondial de l'UNESCO en Tunisie",
    description:
      "Sidi Bou Saïd, le village bleu et blanc au-dessus de Tunis, patrimoine mondial de l'UNESCO depuis 2026. Son histoire depuis 1231 et comment étudiants et architectes le protègent.",
    locale: "fr_FR",
  },
  de: {
    title: "mysidibou | Sidi Bou Said, UNESCO-Welterbe-Dorf in Tunesien",
    description:
      "Sidi Bou Said, das blau-weiße Dorf über Tunis, seit 2026 UNESCO-Welterbe. Seine Geschichte seit 1231 und wie Studenten und Architekten es schützen.",
    locale: "de_DE",
  },
  ar: {
    title: "mysidibou | سيدي بوسعيد، قرية التراث العالمي لليونسكو في تونس",
    description:
      "سيدي بوسعيد، القرية الزرقاء والبيضاء فوق تونس، تراث عالمي لليونسكو منذ 2026. قصتها منذ 1231 وكيف يحميها الطلبة والمعماريون.",
    locale: "ar_TN",
  },
};

export function langFromPath(pathname: string): Lang | null {
  const first = pathname.split("/")[1];
  return first === "fr" || first === "de" || first === "ar" ? first : null;
}

export function homeHead(lang: Lang) {
  const c = copy[lang];
  const url = SITE_URL + (lang === "en" ? "/" : langPath[lang]);
  return {
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:url", content: url },
      { property: "og:locale", content: c.locale },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "en", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "fr", href: SITE_URL + "/fr" },
      { rel: "alternate", hrefLang: "de", href: SITE_URL + "/de" },
      { rel: "alternate", hrefLang: "ar", href: SITE_URL + "/ar" },
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL + "/" },
    ],
  };
}
