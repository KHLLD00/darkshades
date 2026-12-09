import { Button } from "@/components/Button";
import { Photo } from "@/components/Photo";

export function AboutTeaser() {
  return (
    <section className="section">
      <div className="grid-page items-center gap-y-10">
        <div className="col-span-4 md:col-span-5">
          <Photo slug="green-corset-chair" ratio="4/5" position="50% 30%" sizes="(min-width:768px) 40vw, 100vw" />
        </div>
        <div className="col-span-4 md:col-span-5 md:col-start-8">
          <p className="label text-ash">The photographer</p>
          <h2 className="display mt-5 text-5xl md:text-7xl">Behind the lens</h2>
          <p className="mt-8 max-w-[440px] text-lg text-charcoal">
            Every shoot starts with what is in front of the camera: a person, a place or a thing that matters to someone.
          </p>
          <Button href="/about" variant="outline" className="mt-10">Read the story</Button>
        </div>
      </div>
    </section>
  );
}
