import { Button } from "@/components/Button";
import { WHATSAPP_URL } from "@/data/site";

export function BookingCta() {
  return (
    <section className="section border-t border-warm-grey">
      <div className="grid-page text-center">
        <p className="label col-span-4 text-ash md:col-span-12">Bookings</p>
        <h2 className="display col-span-4 mt-6 text-[48px] md:col-span-10 md:col-start-2 md:text-[88px] lg:text-[112px]">
          Let&apos;s make your <em>photographs.</em>
        </h2>
        <div className="col-span-4 mt-10 flex flex-col items-stretch justify-center gap-4 md:col-span-12 md:flex-row md:items-center">
          <Button href={WHATSAPP_URL} external>Book on WhatsApp</Button>
          <Button href="/contact" variant="outline">Enquiry details</Button>
        </div>
      </div>
    </section>
  );
}
