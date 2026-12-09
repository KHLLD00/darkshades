import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { INSTAGRAM_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Enquire about a shoot with Darkshade Photos. Enquiries and bookings are handled on WhatsApp.",
};

const STEPS = ["Fill in the details", "Copy the message", "Open WhatsApp and paste it"];

export default function ContactPage() {
  return (
    <main className="section pt-16 md:pt-24">
      <div className="grid-page gap-y-12">
        <div className="col-span-4 md:col-span-5">
          <p className="label text-ash">Contact</p>
          <h1 className="display mt-5 text-[56px] md:text-[88px]">Book a shoot</h1>
          <p className="mt-8 max-w-[440px] text-lg text-charcoal">
            Enquiries and bookings are handled on WhatsApp. Tell us what you have in mind and we will take it from there.
          </p>
          <ol className="mt-10 space-y-4">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-baseline gap-4 border-b border-warm-grey pb-4">
                <span className="label w-6 text-ash">0{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            Prefer to see more first?{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="border-b border-ink pb-0.5">
              Follow @darkshade_photos on Instagram
            </a>
            .
          </p>
        </div>
        <div className="col-span-4 md:col-span-6 md:col-start-7">
          <EnquiryForm />
        </div>
      </div>
    </main>
  );
}
