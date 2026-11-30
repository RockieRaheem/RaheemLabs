import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { getGalleryEntries } from "@/lib/gallery-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Blog", description: "Field notes from Kamwanga Rahiim’s talks, technology communities, product work, and learning across East Africa." };

export default async function BlogPage() {
  const entries = await getGalleryEntries();
  return <main id="main" className="page-shell gallery-page blog-page"><header className="gallery-hero gallery-hero--journal"><div><p className="eyebrow">Blog / Field notes</p><h1 className="display">Ideas in motion.<br /><em>Impact in frame.</em></h1></div><p>Short, first-hand stories from the rooms where I learn, speak, build, and contribute—from Uganda to Kenya. Every entry links to its original post.</p><span aria-hidden="true">{String(entries.length).padStart(2, "0")} STORIES</span></header><GalleryGrid entries={entries} /></main>;
}
