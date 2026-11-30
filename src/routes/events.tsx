import { createFileRoute } from "@tanstack/react-router";

import { EventsPage } from "@/components/site/guide";
import { eventsUpdatedAt, guideHead, upcomingEvents } from "@/lib/guide";

export const Route = createFileRoute("/events")({
  loader: () => ({ events: upcomingEvents(), updatedAt: eventsUpdatedAt }),
  head: () => guideHead("en", "events"),
  component: function Events() {
    const { events, updatedAt } = Route.useLoaderData();
    return <EventsPage lang="en" events={events} updatedAt={updatedAt} />;
  },
});
