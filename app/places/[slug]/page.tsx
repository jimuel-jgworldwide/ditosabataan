import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaPlaceholder } from "../../components";
import { places, towns } from "../../data";

export async function generateStaticParams() { return places.map(place => ({ slug: place.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; return { title: places.find(place => place.slug === slug)?.name ?? "Place" }; }

export default async function PlacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = places.find(item => item.slug === slug);
  if (!place) notFound();
  const town = towns.find(item => item.name === place.town);
  return <><section className="detail-hero detail-red"><div className="container detail-hero-grid"><div><Link href={`/explore/${town?.slug ?? "abucay"}`} className="back-link">← Back to {place.town}</Link><h1>{place.name}</h1><p>{place.category} · {place.town}, Bataan</p><p className="detail-description">A short description of this local spot will appear here after the client approves the listing.</p><div className="detail-facts"><span>Hours <strong>To be confirmed</strong></span><span>Contact <strong>To be confirmed</strong></span></div></div><MediaPlaceholder label={`${place.name} feature`} tone="red" className="detail-main-media" /></div></section><section className="detail-gallery section-pad"><div className="container"><h2>Explore {place.name}</h2><div className="gallery-grid">{["Featured dish", "Interior", "Menu highlight", "Local favorite"].map(label => <MediaPlaceholder key={label} label={label} tone="red" />)}</div></div></section><div className="map-placeholder map-full"><span className="map-shape" aria-hidden="true">⌖</span><h3>Find {place.name}</h3><p>Map embed placeholder</p></div></>;
}
