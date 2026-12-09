import manifest from "@/data/photos.generated.json";

type Slug = keyof typeof manifest;

type Props = {
  slug: Slug;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Fixed CSS aspect ratio such as "4/5"; the image is cropped with object-fit. Omit to keep the original ratio. */
  ratio?: string;
  /** Focal point for cropping, e.g. "50% 20%". */
  position?: string;
  /** Fill the parent's height instead of keeping a ratio. */
  fill?: boolean;
};

export function Photo({ slug, sizes, priority, className = "", ratio, position = "50% 50%", fill }: Props) {
  const p = manifest[slug];
  const srcSet = p.widths.map((w) => `/photos/${slug}-${w}.webp ${w}w`).join(", ");
  const fallback = `/photos/${slug}-${p.widths[Math.min(2, p.widths.length - 1)]}.webp`;
  return (
    <div
      className={`overflow-hidden bg-warm-grey ${fill ? "h-full" : ""} ${className}`}
      style={{
        aspectRatio: fill ? undefined : (ratio ?? `${p.width} / ${p.height}`),
        backgroundImage: `url(${p.blur})`,
        backgroundSize: "cover",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallback}
        srcSet={srcSet}
        sizes={sizes}
        alt={p.alt}
        width={p.width}
        height={p.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
