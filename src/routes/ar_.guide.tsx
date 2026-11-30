import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/guide";
import { guideHead } from "@/lib/guide";

export const Route = createFileRoute("/ar_/guide")({
  head: () => guideHead("ar", "guide"),
  component: () => <GuidePage lang="ar" />,
});
