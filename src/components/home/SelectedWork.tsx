import Link from "next/link";
import { Button } from "@/components/Button";
import { Photo } from "@/components/Photo";

const WORK = [
  { slug: "purple-cape", position: "50% 30%" },
  { slug: "peach-rose", position: "50% 30%" },
  { slug: "green-corset-flare", position: "50% 30%" },
  { slug: "copper-hood", position: "50% 25%" },
  { slug: "navy-suit", position: "50% 25%" },
  { slug: "sunset", position: "50% 40%" },
] as const;

export function SelectedWork() {
  return (
    <section className="section pt-0">
      <div className="grid-page">
        <div className="col-span-4 mb-10 flex items-end justify-between md:col-span-12 md:mb-14">
          <h2 className="display text-5xl md:text-7xl">Selected work</h2>
          <Link href="/portfolio" className="label hidden border-b border-ink pb-1 md:block">
            View all
          </Link>
        </div>
        {WORK.map((w) => (
          <Link
            key={w.slug}
            href="/portfolio"
            className="group col-span-2 mb-4 block transition-transform duration-300 hover:-translate-y-0.5 md:col-span-4 md:mb-6"
          >
            <Photo slug={w.slug} ratio="4/5" position={w.position} sizes="(min-width:1440px) 410px, (min-width:768px) 33vw, 50vw" />
          </Link>
        ))}
        <div className="col-span-4 mt-6 md:col-span-12 md:mt-10 md:flex md:justify-center">
          <Button href="/portfolio" variant="outline" className="w-full md:w-auto">View the full portfolio</Button>
        </div>
      </div>
    </section>
  );
}
