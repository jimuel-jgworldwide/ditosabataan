import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaPlaceholder } from "../../components";
import { stories } from "../../data";

export async function generateStaticParams() { return stories.map(story => ({ slug: story.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; return { title: stories.find(story => story.slug === slug)?.title ?? "Story" }; }

export default async function StoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = stories.find(item => item.slug === slug);
  if (!story) notFound();
  return <article><div className="container article-top"><Link href="/stories" className="back-link dark-back">← All stories</Link><span className="article-category">{story.category} · Draft article</span><h1>{story.title}</h1><p>Article introduction placeholder. The final editorial copy can be added here.</p></div><MediaPlaceholder label="Article cover" tone="orange" className="article-cover" /><div className="container article-body"><h2>A story worth sharing</h2><p>This section is reserved for the first part of the article. Add the approved story, photography, credits, and related links before publishing this page.</p><h2>More to discover</h2><p>Use this space for supporting details, quotes, and recommendations that help readers explore Bataan.</p><Link href="/stories" className="text-link">← Back to all stories</Link></div></article>;
}
