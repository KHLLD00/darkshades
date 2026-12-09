"use client";

import { useState } from "react";
import { WHATSAPP_URL } from "@/data/site";

const FIELDS = [
  { id: "name", label: "Your name" },
  { id: "shoot", label: "What would you like photographed?" },
  { id: "date", label: "Preferred date", type: "date" },
  { id: "location", label: "Location" },
] as const;

type Values = Record<(typeof FIELDS)[number]["id"] | "notes", string>;

const input =
  "mt-2 w-full border border-warm-grey bg-white px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function EnquiryForm() {
  const [v, setV] = useState<Values>({ name: "", shoot: "", date: "", location: "", notes: "" });
  const [copied, setCopied] = useState<"yes" | "no" | null>(null);

  const message = [
    "Hello Darkshade Photos, I would like to enquire about a shoot.",
    v.name && `Name: ${v.name}`,
    v.shoot && `Shoot: ${v.shoot}`,
    v.date && `Preferred date: ${v.date}`,
    v.location && `Location: ${v.location}`,
    v.notes && `Details: ${v.notes}`,
  ]
    .filter(Boolean)
    .join("\n");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCopied(null);
    setV({ ...v, [k]: e.target.value });
  };

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  }

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
      {FIELDS.map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} className="label text-ash">{f.label}</label>
          <input id={f.id} type={"type" in f ? f.type : "text"} value={v[f.id]} onChange={set(f.id)} className={input} />
        </div>
      ))}
      <div>
        <label htmlFor="notes" className="label text-ash">Anything else</label>
        <textarea id="notes" rows={4} value={v.notes} onChange={set("notes")} className={input} />
      </div>

      <div className="border border-warm-grey bg-white p-4">
        <p className="label text-ash">Your message</p>
        <pre className="mt-3 whitespace-pre-wrap font-sans text-base">{message}</pre>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <button
          type="button"
          onClick={copy}
          className="label inline-flex h-12 items-center justify-center border border-ink bg-ink px-8 text-paper transition-colors hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Copy message
        </button>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-flex h-12 items-center justify-center border border-ink px-8 transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Open WhatsApp
        </a>
      </div>
      <p role="status" className="min-h-6 text-charcoal">
        {copied === "yes" && "Copied. Paste it into the WhatsApp chat."}
        {copied === "no" && "Copy was blocked. Select the message above and copy it by hand."}
      </p>
    </form>
  );
}
