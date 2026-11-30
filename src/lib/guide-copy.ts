import type { Lang } from "./i18n";

export type GuideCopy = {
  eventsTitle: string;
  eventsDescription: string;
  eventsHeading: string;
  eventsIntro: string;
  guideTitle: string;
  guideDescription: string;
  guideHeading: string;
  guideIntro: string;
  openCompaz: string;
  compazLine: string;
  source: string;
  map: string;
  website: string;
  hours: string;
  none: string;
  updated: string;
  back: string;
  toEvents: string;
  toGuide: string;
  categories: Record<string, string>;
  locale: string;
};

export const guideCopy: Record<Lang, GuideCopy> = {
  en: {
    eventsTitle: "Events and parties in Sidi Bou Said and Tunis | mysidibou",
    eventsDescription:
      "Concerts, exhibitions, parties, cinema and markets in Sidi Bou Said, La Marsa, Carthage and Tunis. Updated every night from public calendars.",
    eventsHeading: "Events and parties in Sidi Bou Said and Tunis",
    eventsIntro:
      "Concerts, exhibitions, parties, cinema and markets in Sidi Bou Said, La Marsa, Carthage and Tunis. Updated every night from public calendars.",
    guideTitle: "Sidi Bou Said guide: cafés and favourite places | mysidibou",
    guideDescription:
      "Cafés and places in Sidi Bou Said that Paul Brinkmann has visited and recommends. Find more cafés, restaurants, places to stay and parties with COMPAZ.",
    guideHeading: "Sidi Bou Said guide: cafés and favourite places",
    guideIntro:
      "Places Paul Brinkmann has visited and recommends. For more cafés, restaurants, places to stay and parties, open COMPAZ.",
    openCompaz: "Explore Sidi Bou Said with COMPAZ",
    compazLine: "Cafés, restaurants, places to stay, parties and what's next, all around Sidi Bou Said.",
    source: "Source",
    map: "Map",
    website: "Website",
    hours: "Hours",
    none: "No upcoming events right now. Open COMPAZ for the latest.",
    updated: "Updated",
    back: "mysidibou home",
    toEvents: "Events and parties",
    toGuide: "Cafés and favourite places",
    categories: {
      parties: "Party", "live-music": "Live music", "arts-culture": "Art and culture", cinema: "Cinema",
      community: "Community", wellness: "Wellness", festivals: "Festival", sports: "Sport",
      workshops: "Workshop", "yoga-retreats": "Yoga",
    },
    locale: "en-GB",
  },
  fr: {
    eventsTitle: "Événements et soirées à Sidi Bou Saïd et Tunis | mysidibou",
    eventsDescription:
      "Concerts, expositions, soirées, cinéma et marchés à Sidi Bou Saïd, La Marsa, Carthage et Tunis. Mis à jour chaque nuit à partir des agendas publics.",
    eventsHeading: "Événements et soirées à Sidi Bou Saïd et Tunis",
    eventsIntro:
      "Concerts, expositions, soirées, cinéma et marchés à Sidi Bou Saïd, La Marsa, Carthage et Tunis. Mis à jour chaque nuit à partir des agendas publics.",
    guideTitle: "Guide de Sidi Bou Saïd : cafés et adresses préférées | mysidibou",
    guideDescription:
      "Cafés et adresses à Sidi Bou Saïd que Paul Brinkmann a visités et recommande. Plus de cafés, restaurants, hébergements et soirées avec COMPAZ.",
    guideHeading: "Guide de Sidi Bou Saïd : cafés et adresses préférées",
    guideIntro:
      "Des adresses que Paul Brinkmann a visitées et recommande. Pour plus de cafés, restaurants, hébergements et soirées, ouvrez COMPAZ.",
    openCompaz: "Explorer Sidi Bou Saïd avec COMPAZ",
    compazLine: "Cafés, restaurants, hébergements, soirées et agenda, tout autour de Sidi Bou Saïd.",
    source: "Source",
    map: "Carte",
    website: "Site",
    hours: "Horaires",
    none: "Aucun événement à venir pour le moment. Ouvrez COMPAZ pour les dernières nouvelles.",
    updated: "Mis à jour",
    back: "Accueil mysidibou",
    toEvents: "Événements et soirées",
    toGuide: "Cafés et adresses préférées",
    categories: {
      parties: "Soirée", "live-music": "Concert", "arts-culture": "Art et culture", cinema: "Cinéma",
      community: "Communauté", wellness: "Bien-être", festivals: "Festival", sports: "Sport",
      workshops: "Atelier", "yoga-retreats": "Yoga",
    },
    locale: "fr-FR",
  },
  de: {
    eventsTitle: "Events und Partys in Sidi Bou Said und Tunis | mysidibou",
    eventsDescription:
      "Konzerte, Ausstellungen, Partys, Kino und Märkte in Sidi Bou Said, La Marsa, Karthago und Tunis. Jede Nacht aus öffentlichen Kalendern aktualisiert.",
    eventsHeading: "Events und Partys in Sidi Bou Said und Tunis",
    eventsIntro:
      "Konzerte, Ausstellungen, Partys, Kino und Märkte in Sidi Bou Said, La Marsa, Karthago und Tunis. Jede Nacht aus öffentlichen Kalendern aktualisiert.",
    guideTitle: "Sidi Bou Said Guide: Cafés und Lieblingsorte | mysidibou",
    guideDescription:
      "Cafés und Orte in Sidi Bou Said, die Paul Brinkmann besucht hat und empfiehlt. Mehr Cafés, Restaurants, Unterkünfte und Partys mit COMPAZ.",
    guideHeading: "Sidi Bou Said Guide: Cafés und Lieblingsorte",
    guideIntro:
      "Orte, die Paul Brinkmann besucht hat und empfiehlt. Für mehr Cafés, Restaurants, Unterkünfte und Partys öffne COMPAZ.",
    openCompaz: "Sidi Bou Said mit COMPAZ entdecken",
    compazLine: "Cafés, Restaurants, Unterkünfte, Partys und was als Nächstes kommt, rund um Sidi Bou Said.",
    source: "Quelle",
    map: "Karte",
    website: "Website",
    hours: "Öffnungszeiten",
    none: "Gerade keine kommenden Events. Öffne COMPAZ für das Neueste.",
    updated: "Aktualisiert",
    back: "mysidibou Startseite",
    toEvents: "Events und Partys",
    toGuide: "Cafés und Lieblingsorte",
    categories: {
      parties: "Party", "live-music": "Livemusik", "arts-culture": "Kunst und Kultur", cinema: "Kino",
      community: "Community", wellness: "Wellness", festivals: "Festival", sports: "Sport",
      workshops: "Workshop", "yoga-retreats": "Yoga",
    },
    locale: "de-DE",
  },
  ar: {
    eventsTitle: "فعاليات وحفلات في سيدي بوسعيد وتونس | mysidibou",
    eventsDescription:
      "حفلات موسيقية ومعارض وسهرات وسينما وأسواق في سيدي بوسعيد والمرسى وقرطاج وتونس. يُحدَّث كل ليلة من الرزنامات العامة.",
    eventsHeading: "فعاليات وحفلات في سيدي بوسعيد وتونس",
    eventsIntro:
      "حفلات موسيقية ومعارض وسهرات وسينما وأسواق في سيدي بوسعيد والمرسى وقرطاج وتونس. يُحدَّث كل ليلة من الرزنامات العامة.",
    guideTitle: "دليل سيدي بوسعيد: مقاهٍ وأماكن مفضلة | mysidibou",
    guideDescription:
      "مقاهٍ وأماكن في سيدي بوسعيد زارها بول برينكمان ويوصي بها. المزيد من المقاهي والمطاعم وأماكن الإقامة والسهرات مع COMPAZ.",
    guideHeading: "دليل سيدي بوسعيد: مقاهٍ وأماكن مفضلة",
    guideIntro:
      "أماكن زارها بول برينكمان ويوصي بها. للمزيد من المقاهي والمطاعم وأماكن الإقامة والسهرات، افتح COMPAZ.",
    openCompaz: "اكتشف سيدي بوسعيد مع COMPAZ",
    compazLine: "مقاهٍ ومطاعم وأماكن إقامة وسهرات وما هو قادم، حول سيدي بوسعيد.",
    source: "المصدر",
    map: "الخريطة",
    website: "الموقع",
    hours: "الساعات",
    none: "لا توجد فعاليات قادمة حاليًا. افتح COMPAZ لآخر المستجدات.",
    updated: "آخر تحديث",
    back: "الصفحة الرئيسية mysidibou",
    toEvents: "فعاليات وحفلات",
    toGuide: "مقاهٍ وأماكن مفضلة",
    categories: {
      parties: "سهرة", "live-music": "موسيقى حية", "arts-culture": "فن وثقافة", cinema: "سينما",
      community: "مجتمع", wellness: "عافية", festivals: "مهرجان", sports: "رياضة",
      workshops: "ورشة", "yoga-retreats": "يوغا",
    },
    locale: "ar-TN",
  },
};
