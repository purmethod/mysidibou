import {
  ContributionSection,
  FinaleSection,
  FollowSection,
  FooterSection,
  TeamSection,
  TransparencySection,
} from "@/components/site/sections";
import { IntroSection, ParticipateSection, PostsSection, StorySection } from "@/components/site/story";
import { SiteNav } from "@/components/site/nav";
import { ScrollProgress } from "@/components/site/ui";

/** The homepage. Rendered at /, /fr, /de and /ar, each in its own language. */
export function Home() {
  return (
    <main id="top">
      <SiteNav />
      <ScrollProgress />
      <IntroSection />
      <StorySection />
      <PostsSection />
      <ParticipateSection />
      <TeamSection />
      <ContributionSection />
      <TransparencySection />
      <FollowSection />
      <FinaleSection />
      <FooterSection />
    </main>
  );
}
