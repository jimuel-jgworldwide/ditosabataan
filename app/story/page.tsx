import type { Metadata } from "next";
import { ActionLink, MediaPlaceholder, SectionIntro } from "../components";

export const metadata: Metadata = { title: "Know Our Story" };

export default function StoryPage() {
  return <>
    <section className="story-opening section-pad"><div className="container"><SectionIntro title="We are your local insider">Bataan is more than a stopover. It is a place of culture, flavor, history, and adventure, best discovered through local eyes.</SectionIntro><div className="story-photo-strip">{["Culture", "Food", "People", "Places"].map((label, index) => <MediaPlaceholder key={label} label={label} tone={index % 2 ? "red" : "teal"} />)}</div></div></section>
    <section className="story-values section-pad"><div className="container split-layout"><div className="statement-mark" aria-hidden="true">D</div><div><h2>A guide made for the curious</h2><p>Dito Sa Bataan brings local stories, food finds, and travel ideas into one easy starting point. This draft section is ready for the client’s approved brand story.</p><div className="value-row"><span>Buhay <small>Community</small></span><b>+</b><span>Sarap <small>Food</small></span><b>+</b><span>Tara <small>Places</small></span></div></div></div></section>
    <section className="orange-band section-pad"><div className="container"><h2>Supporting homegrown hustle</h2><p>Feature local makers, neighborhood businesses, and the people whose work gives Bataan its character. Approved copy and imagery can replace this placeholder.</p></div></section>
    <section className="section-pad"><div className="container split-layout"><div><h2>By locals, for everyone</h2><p>Whether you call Bataan home or you are planning your first visit, start with places and stories worth knowing.</p><ActionLink href="/explore">Start exploring</ActionLink></div><MediaPlaceholder label="Community social feed" tone="teal" className="wide-media" /></div></section>
  </>;
}
