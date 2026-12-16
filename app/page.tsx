import Link from "next/link";
import { ActionLink, MediaPlaceholder, SectionIntro, StoryCard } from "./components";
import { stories } from "./data";
import TownExplorer from "./town-explorer";

const experiences = [
  { title: "Buhay", text: "Meet the people, everyday stories, and traditions that make Bataan feel like home.", tone: "orange" as const },
  { title: "Sarap", text: "Find local kitchens, comfort food, and new favorites worth a return trip.", tone: "red" as const },
  { title: "Tara", text: "Plan your next outing through coastlines, heritage sites, and quiet escapes.", tone: "teal" as const },
];

export default function Home() {
  return <>
    <section className="home-hero"><div className="hero-grain" /><div className="container home-hero-content"><h1>Buhay, Sarap, Tara.<br />Dito Sa Bataan!</h1><p>A local guide to the people, flavors, and places that make Bataan worth exploring.</p><div className="hero-actions"><ActionLink href="/story">Know our story</ActionLink><ActionLink href="/explore" secondary>Explore Bataan</ActionLink></div></div><span className="hero-placeholder">Bataan aerial photo or video placeholder</span></section>
    <section className="welcome-section"><div className="container welcome-inner"><span className="motif motif-left" aria-hidden="true">〰</span><p><strong>Dito Sa Bataan</strong> is your gateway to the peninsula’s local stories, rich heritage, memorable food, and next adventure.</p><ActionLink href="/story">See more</ActionLink><span className="motif motif-right" aria-hidden="true">〰</span></div></section>
    <section className="experience-grid" aria-label="Explore by experience">{experiences.map(item => <Link href="/explore" key={item.title} className={`experience-card experience-${item.tone}`}><MediaPlaceholder label={`${item.title} feature`} tone={item.tone} /><div><h2>{item.title}</h2><p>{item.text}</p><span>Explore <b aria-hidden="true">↗</b></span></div></Link>)}</section>
    <section className="town-section section-pad"><div className="container"><SectionIntro title="Discover the places that make Bataan">Explore all twelve towns and cities, grouped into three districts. Pick a place and start mapping your trail.</SectionIntro><TownExplorer /><div className="center-action"><ActionLink href="/explore">Explore the district guide</ActionLink></div></div></section>
    <section className="reads-section section-pad"><div className="container"><SectionIntro title="Local guides & latest reads">Stories, ideas, and discoveries from around the province.</SectionIntro><div className="stories-grid">{stories.slice(0, 3).map((story, index) => <StoryCard key={story.slug} {...story} featured={index === 0} />)}</div><div className="center-action"><ActionLink href="/stories" secondary>Read all stories</ActionLink></div></div></section>
    <section className="community-section section-pad"><div className="container community-grid"><div><h2>Join our community</h2><p>Share your Bataan finds, photos, and local recommendations. This space will grow with the people who know the province best.</p><ActionLink href="/contact">Get in touch</ActionLink></div><div className="community-mosaic">{["People", "Coast", "Food", "Heritage"].map((item, i) => <MediaPlaceholder key={item} label={item} tone={i % 2 ? "teal" : "orange"} />)}</div></div></section>
  </>;
}
