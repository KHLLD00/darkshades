import Link from "next/link";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Darkshade Photos, home"
      className={`label !tracking-[0.28em] !text-[13px] !font-semibold ${light ? "text-paper" : "text-ink"}`}
    >
      Darkshade <span className={light ? "text-taupe" : "text-ash"}>Photos</span>
    </Link>
  );
}
