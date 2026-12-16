import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaPlaceholder } from "../../components";
import { churches } from "../../data";

export async function generateStaticParams() { return churches.map(church => ({ slug: church.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; return { title: churches.find(church => church.slug === slug)?.name ?? "Church" }; }

export default async function ChurchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const church = churches.find(item => item.slug === slug);
  if (!church) notFound();
  return <><section className="detail-hero detail-orange"><div className="container detail-hero-grid"><div><Link href="/churches" className="back-link">← All churches</Link><h1>{church.name}</h1><p>{church.town}, Bataan</p><p className="detail-description">Church history, visitor notes, and approved contact information will go here.</p><div className="detail-facts"><span>Visiting hours <strong>To be confirmed</strong></span><span>Contact <strong>To be confirmed</strong></span></div></div><MediaPlaceholder label={`${church.name} exterior`} tone="orange" className="detail-main-media" /></div></section><section className="detail-gallery section-pad"><div className="container"><h2>Photo gallery</h2><div className="gallery-grid">{["Church facade", "Architecture", "Interior", "Community"].map(label => <MediaPlaceholder key={label} label={label} tone="orange" />)}</div></div></section><div className="map-placeholder map-full"><span className="map-shape" aria-hidden="true">⌖</span><h3>Find {church.name}</h3><p>Map embed placeholder</p></div></>;
}
