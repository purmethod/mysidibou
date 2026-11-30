import { createFileRoute } from "@tanstack/react-router";

import { EventsPage } from "@/components/site/guide";
import { eventsUpdatedAt, guideHead, upcomingEvents } from "@/lib/guide";

export const Route = createFileRoute("/de_/events")({
  loader: () => ({ events: upcomingEvents(), updatedAt: eventsUpdatedAt }),
  head: () => guideHead("de", "events"),
  component: function Events() {
    const { events, updatedAt } = Route.useLoaderData();
    return <EventsPage lang="de" events={events} updatedAt={updatedAt} />;
  },
});
