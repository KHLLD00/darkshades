import { Photo } from "@/components/Photo";

export function Cinematic() {
  return (
    <section className="section bg-ink text-paper">
      <div className="grid-page items-center gap-y-10">
        <div className="col-span-4 md:col-span-5">
          <p className="label text-taupe">Light and shade</p>
          <p className="display mt-6 text-[44px] md:text-[64px] lg:text-[80px]">
            The person, the light and <em>everything between.</em>
          </p>
        </div>
        <div className="col-span-4 md:col-span-6 md:col-start-7">
          <Photo slug="veil-bw" ratio="4/5" position="50% 30%" sizes="(min-width:768px) 50vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
