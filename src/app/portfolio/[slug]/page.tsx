import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Gallery } from "@/components/Gallery";
import { COLLECTIONS, getCollection } from "@/data/collections";
import { WHATSAPP_URL } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => COLLECTIONS.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCollection((await params).slug);
  if (!c) return {};
  return {
    title: c.name,
    description: c.description,
    openGraph: { images: [`/photos/${c.cover}-1200.webp`] },
  };
}

export default async function CollectionPage({ params }: Props) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  const i = COLLECTIONS.indexOf(c);
  const next = COLLECTIONS[(i + 1) % COLLECTIONS.length];

  return (
    <main className="section pt-16 md:pt-24">
      <div className="grid-page">
        <Link href="/portfolio" className="label col-span-4 text-ash transition-colors hover:text-ink md:col-span-12">
          Back to collections
        </Link>
        <h1 className="display col-span-4 mt-5 text-[56px] md:col-span-8 md:text-[96px]">{c.name}</h1>
        <p className="col-span-4 mt-6 max-w-[440px] text-lg text-charcoal md:col-span-4 md:col-start-9 md:mt-0 md:self-end">
          {c.description}
        </p>
        <div className="col-span-4 mt-12 md:col-span-12 md:mt-16">
          <Gallery photos={c.photos} />
        </div>

        <div className="col-span-4 mt-16 grid gap-6 border-t border-warm-grey pt-10 md:col-span-12 md:mt-24 md:grid-cols-2 md:items-center">
          <Link href={`/portfolio/${next.slug}`} className="group block">
            <span className="label text-ash">Next collection</span>
            <span className="display mt-2 block text-4xl transition-transform duration-300 group-hover:translate-x-1 md:text-6xl">{next.name}</span>
          </Link>
          <div className="md:justify-self-end">
            <Button href={WHATSAPP_URL} external className="w-full md:w-auto">Book a shoot</Button>
          </div>
        </div>
      </div>
    </main>
  );
}
