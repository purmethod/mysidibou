import { createFileRoute } from "@tanstack/react-router";

import { GuidePage } from "@/components/site/guide";
import { guideHead } from "@/lib/guide";

export const Route = createFileRoute("/guide")({
  head: () => guideHead("en", "guide"),
  component: () => <GuidePage lang="en" />,
});
