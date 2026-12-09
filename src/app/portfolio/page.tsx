import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { COLLECTIONS } from "@/data/collections";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Photography collections by Darkshade Photos: studio portraits, outdoor work and more.",
};

export default function PortfolioPage() {
  return (
    <main className="section pt-16 md:pt-24">
      <div className="grid-page">
        <p className="label col-span-4 text-ash md:col-span-12">Portfolio</p>
        <h1 className="display col-span-4 mt-5 text-[56px] md:col-span-12 md:text-[96px]">Collections</h1>

        {COLLECTIONS.map((c, i) => (
          <Link
            key={c.slug}
            href={`/portfolio/${c.slug}`}
            className={`group col-span-4 mt-12 block transition-transform duration-300 hover:-translate-y-0.5 md:mt-16 ${i < 2 ? "md:col-span-6" : "md:col-span-4"}`}
          >
            <Photo
              slug={c.cover}
              ratio={i < 2 ? "4/5" : "4/5"}
              position={c.coverPosition}
              sizes={i < 2 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 33vw, 100vw"}
            />
            <div className="mt-4 flex items-baseline justify-between border-b border-warm-grey pb-4">
              <h2 className="display text-3xl md:text-4xl">{c.name}</h2>
              <span className="label text-ash">{c.photos.length} photos</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
