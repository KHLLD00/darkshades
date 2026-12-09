import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Photo } from "@/components/Photo";
import { WHATSAPP_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Darkshade Photos is an independent photography brand from Nigeria.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="section pt-16 md:pt-24">
        <div className="grid-page items-end gap-y-12">
          <div className="col-span-4 md:col-span-6">
            <p className="label text-ash">About</p>
            <h1 className="display mt-5 text-[56px] md:text-[96px]">
              People. Places. <em>Things.</em>
            </h1>
            <p className="mt-8 max-w-[480px] text-lg text-charcoal">
              Darkshade Photos is an independent photography brand from Nigeria. The work is cinematic and expressive, built around real people, real places and the things that matter to them.
            </p>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8">
            <Photo slug="silver-earrings" ratio="4/5" position="50% 25%" priority sizes="(min-width:768px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="section border-t border-warm-grey">
        <div className="grid-page items-center gap-y-12">
          <div className="order-2 col-span-4 md:order-1 md:col-span-5">
            <Photo slug="orange-turn" ratio="4/5" position="50% 25%" sizes="(min-width:768px) 40vw, 100vw" />
          </div>
          <div className="order-1 col-span-4 md:order-2 md:col-span-5 md:col-start-8">
            <p className="label text-ash">Approach</p>
            <h2 className="display mt-5 text-5xl md:text-7xl">Planned around you</h2>
            <p className="mt-8 max-w-[440px] text-lg text-charcoal">
              Each shoot is built around the person in front of the camera. Colour, wardrobe and setting are chosen together, then the light is shaped to suit them.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-ink text-paper">
        <div className="grid-page text-center">
          <h2 className="display col-span-4 text-[44px] md:col-span-10 md:col-start-2 md:text-[80px]">
            Have a shoot in mind?
          </h2>
          <div className="col-span-4 mt-10 flex flex-col justify-center gap-4 md:col-span-12 md:flex-row">
            <Button href={WHATSAPP_URL} external variant="light">Book on WhatsApp</Button>
            <Button href="/portfolio" variant="outline" className="!border-paper !text-paper hover:!bg-paper hover:!text-ink">View portfolio</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
