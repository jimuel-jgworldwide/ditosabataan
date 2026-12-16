import type { Metadata } from "next";
import { PageHero, StoryCard } from "../components";
import { stories } from "../data";

export const metadata: Metadata = { title: "Read Stories" };

export default function StoriesPage() {
  return <><PageHero title="Dito Sa Bataan travel logbook" text="Guides, local perspectives, and stories from around the province. This collection is ready for the client’s final articles." label="Stories collage" tone="orange" /><section className="section-pad"><div className="container"><div className="stories-grid stories-index">{stories.map((story, index) => <StoryCard key={story.slug} {...story} featured={index === 0} />)}</div></div></section></>;
}
