import { Button } from "@/components/Button";
import { Photo } from "@/components/Photo";
import { WHATSAPP_URL } from "@/data/site";

export function Hero() {
  return (
    <section className="grid-page min-h-[calc(100svh-72px)] items-center gap-y-10 py-10 md:py-12">
      <div className="col-span-4 md:col-span-5 md:col-start-1">
        <p className="label enter text-ash">Photography from Nigeria</p>
        <h1 className="display enter mt-5 text-[64px] md:text-[88px] lg:text-[112px]" style={{ "--d": "0.1s" } as React.CSSProperties}>
          People.
          <br />
          Places.
          <br />
          <em>Things.</em>
        </h1>
        <p className="enter mt-8 max-w-[440px] text-lg text-charcoal" style={{ "--d": "0.25s" } as React.CSSProperties}>
          Darkshade Photos is an independent photography brand making considered, cinematic images for individuals, couples, brands and businesses.
        </p>
        <div className="enter mt-10 flex flex-wrap gap-4" style={{ "--d": "0.4s" } as React.CSSProperties}>
          <Button href={WHATSAPP_URL} external>Book a shoot</Button>
          <Button href="/portfolio" variant="outline">View portfolio</Button>
        </div>
      </div>

      <div className="enter-photo col-span-4 md:col-span-6 md:col-start-7 h-[min(640px,70svh)] md:h-[calc(100svh-72px-96px)] md:max-h-[820px]">
        <Photo slug="red-gown" fill priority position="50% 25%" sizes="(min-width:768px) 50vw, 100vw" />
      </div>
    </section>
  );
}
