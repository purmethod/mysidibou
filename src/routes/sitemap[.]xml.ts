import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const today = new Date().toISOString().split("T")[0];
        const alternates = [
          ["en", "/"],
          ["fr", "/fr"],
          ["de", "/de"],
          ["ar", "/ar"],
          ["x-default", "/"],
        ]
          .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${origin}${p}"/>`)
          .join("\n");
        const home = (path: string) =>
          [
            "  <url>",
            `    <loc>${origin}${path}</loc>`,
            `    <lastmod>${today}</lastmod>`,
            "    <changefreq>weekly</changefreq>",
            "    <priority>1.0</priority>",
            alternates,
            "  </url>",
          ].join("\n");
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          home("/"),
          home("/fr"),
          home("/de"),
          home("/ar"),
          ...(["events", "guide"] as const).flatMap((page) => {
            const paths: [string, string][] = [
              ["en", `/${page}`],
              ["fr", `/fr/${page}`],
              ["de", `/de/${page}`],
              ["ar", `/ar/${page}`],
              ["x-default", `/${page}`],
            ];
            const alt = paths
              .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${origin}${p}"/>`)
              .join("\n");
            return paths.slice(0, 4).map(([, p]) =>
              [
                "  <url>",
                `    <loc>${origin}${p}</loc>`,
                `    <lastmod>${today}</lastmod>`,
                `    <changefreq>${page === "events" ? "daily" : "weekly"}</changefreq>`,
                "    <priority>0.9</priority>",
                alt,
                "  </url>",
              ].join("\n"),
            );
          }),
          `  <url><loc>${origin}/kompas</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`,
          `  <url><loc>${origin}/kompas/whats-next</loc><changefreq>daily</changefreq><priority>0.7</priority></url>`,
          "</urlset>",
].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

