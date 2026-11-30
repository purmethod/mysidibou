import { createFileRoute } from "@tanstack/react-router";

import { Home } from "@/components/site/home";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/fr")({
  head: () => homeHead("fr"),
  component: Home,
});
