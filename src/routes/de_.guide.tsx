import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/guide";
import { guideHead } from "@/lib/guide";

export const Route = createFileRoute("/de_/guide")({
  head: () => guideHead("de", "guide"),
  component: () => <GuidePage lang="de" />,
});
