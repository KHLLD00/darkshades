import Link from "next/link";
import { INSTAGRAM_URL, NAV_LINKS, WHATSAPP_URL } from "@/data/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="grid-page py-16 md:py-24">
        <div className="col-span-4 md:col-span-6">
          <Wordmark light />
          <p className="display mt-6 text-4xl text-paper md:text-5xl">
            People. Places. <em>Things.</em>
          </p>
        </div>

        <nav aria-label="Footer" className="col-span-2 mt-12 md:col-span-3 md:col-start-7 md:mt-0">
          <p className="label mb-4 text-taupe">Pages</p>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-taupe">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 mt-12 md:col-span-3 md:mt-0">
          <p className="label mb-4 text-taupe">Contact</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-taupe"
          >
            WhatsApp
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block transition-colors hover:text-taupe"
          >
            Instagram
          </a>
          <p className="mt-2 text-ash">Nigeria</p>
        </div>

        <p className="label col-span-4 mt-16 border-t border-charcoal pt-6 text-ash md:col-span-12 md:mt-24">
          © {new Date().getFullYear()} Darkshade Photos
        </p>
      </div>
    </footer>
  );
}
