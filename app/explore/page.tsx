import type { Metadata } from "next";
import Link from "next/link";
import { MediaPlaceholder, PageHero } from "../components";
import { districts, towns } from "../data";

export const metadata: Metadata = { title: "Explore Bataan" };

export default function ExplorePage() {
  return <><PageHero title="Dito Sa Bataan district guide" text="Twelve towns and cities. Three districts. So many ways to make the journey your own." label="Bataan coastline" tone="teal" />
    <div className="district-list">{districts.map(district => <section className={`district-row district-${district.number}`} key={district.number}><div className="container district-inner"><div className="district-copy"><span className="district-label">District {district.number}</span><h2>{district.title}</h2><p>{district.summary}</p></div><div className="district-towns">{towns.filter(town => town.district === district.number).map(town => <Link href={`/explore/${town.slug}`} key={town.slug} className="district-town-card"><MediaPlaceholder label={town.name} tone={district.number === 1 ? "orange" : district.number === 2 ? "red" : "teal"} /><span>{town.name} <b aria-hidden="true">↗</b></span></Link>)}</div></div></section>)}</div>
  </>;
}
