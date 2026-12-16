import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaPlaceholder, PageHero, SectionIntro } from "../../components";
import { places, towns } from "../../data";

export async function generateStaticParams() { return towns.map(town => ({ town: town.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ town: string }> }): Promise<Metadata> {
  const { town } = await params;
  return { title: towns.find(item => item.slug === town)?.name ?? "Explore Bataan" };
}

export default async function TownPage({ params }: { params: Promise<{ town: string }> }) {
  const { town: slug } = await params;
  const town = towns.find(item => item.slug === slug);
  if (!town) notFound();
  const localPlaces = places.filter(place => place.town === town.name);
  return <><PageHero title={town.name} text={`Explore the people, food, and places of ${town.name}. This introduction is a placeholder for the town guide.`} label={`${town.name} destination`} tone={town.district === 1 ? "orange" : town.district === 2 ? "red" : "teal"} />
    <section className="section-pad"><div className="container"><div className="category-tabs" aria-label="Town guide categories"><a href="#buhay">Buhay</a><a href="#sarap">Sarap</a><a href="#tara">Tara</a></div><div id="buhay" className="category-section"><SectionIntro title="Buhay in town">Local life, people, and traditions to discover.</SectionIntro><div className="feature-placeholders"><MediaPlaceholder label="Community feature" tone="orange" /><MediaPlaceholder label="Local story" tone="orange" /><MediaPlaceholder label="Culture feature" tone="orange" /></div></div><div id="sarap" className="category-section"><SectionIntro title="Sarap finds">A starting list for restaurants, cafes, and flavors.</SectionIntro><div className="place-grid">{localPlaces.length ? localPlaces.map(place => <Link href={`/places/${place.slug}`} key={place.slug} className="place-card"><MediaPlaceholder label={place.name} tone="red" /><strong>{place.name}</strong><span>{place.town} · View place ↗</span></Link>) : <p className="empty-note">Place listings for {town.name} will be added here.</p>}</div></div><div id="tara" className="category-section"><SectionIntro title="Tara, let’s go">Ideas for attractions and stops around town.</SectionIntro><div className="feature-placeholders"><MediaPlaceholder label="Destination" tone="teal" /><MediaPlaceholder label="Outdoor stop" tone="teal" /><MediaPlaceholder label="Itinerary" tone="teal" /></div></div></div></section>
    <div className="map-placeholder map-full"><span className="map-shape" aria-hidden="true">⌖</span><h3>{town.name} location map</h3><p>Map embed placeholder</p></div>
  </>;
}
