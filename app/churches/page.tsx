import type { Metadata } from "next";
import Link from "next/link";
import { MediaPlaceholder, PageHero } from "../components";
import { churches } from "../data";

export const metadata: Metadata = { title: "Heritage & Sanctuary" };

export default function ChurchesPage() {
  return <><PageHero title="Heritage & sanctuary" text="Explore the church landmarks found across Bataan. Details and visitor information will be added as they are confirmed." label="Bataan church aerial" tone="orange" />
    <section className="section-pad"><div className="container"><div className="church-grid">{churches.map((church, index) => <Link href={`/churches/${church.slug}`} key={church.slug} className="church-card"><MediaPlaceholder label="Church photograph" tone={index < 4 ? "orange" : index < 8 ? "red" : "teal"} /><span><strong>{church.name}</strong><small>{church.town}</small></span></Link>)}</div></div></section>
  </>;
}
