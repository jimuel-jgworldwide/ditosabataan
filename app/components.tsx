import Link from "next/link";
import type { ReactNode } from "react";

export function MediaPlaceholder({ label, tone = "teal", className = "" }: { label: string; tone?: "teal" | "orange" | "red" | "green"; className?: string }) {
  return <div className={`media-placeholder media-${tone} ${className}`} role="img" aria-label={`${label} image placeholder`}><span>{label}<small>Image placeholder</small></span></div>;
}

export function SectionIntro({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="section-intro"><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

export function ActionLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link className={`action-link${secondary ? " action-secondary" : ""}`} href={href}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function PageHero({ title, text, tone = "teal", label }: { title: string; text?: string; tone?: "teal" | "orange" | "red" | "green"; label: string }) {
  return <section className={`page-hero hero-${tone}`}><div className="hero-grain" /><div className="container page-hero-content"><h1>{title}</h1>{text && <p>{text}</p>}</div><span className="hero-placeholder">{label} · image placeholder</span></section>;
}

export function StoryCard({ title, slug, category, featured = false }: { title: string; slug: string; category: string; featured?: boolean }) {
  return <Link href={`/stories/${slug}`} className={`story-card${featured ? " story-featured" : ""}`}><MediaPlaceholder label={category} tone={category === "Community" ? "orange" : "teal"} /><div className="story-card-body"><small>{category} · Draft story</small><h3>{title}</h3><p>Story preview placeholder. Add the final excerpt and photography here.</p><span>Read story <b aria-hidden="true">↗</b></span></div></Link>;
}
