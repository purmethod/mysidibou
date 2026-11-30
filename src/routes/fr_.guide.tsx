import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/guide";
import { guideHead } from "@/lib/guide";

export const Route = createFileRoute("/fr_/guide")({
  head: () => guideHead("fr", "guide"),
  component: () => <GuidePage lang="fr" />,
});
