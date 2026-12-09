import photos from "./photos.generated.json";

export type PhotoSlug = keyof typeof photos;

export type Collection = {
  slug: string;
  name: string;
  description: string;
  cover: PhotoSlug;
  coverPosition?: string;
  photos: readonly PhotoSlug[];
};

// blue-hijab and grey-lace are held back until the bag branding and client consent are confirmed.
export const COLLECTIONS: readonly Collection[] = [
  {
    slug: "studio-portraits",
    name: "Studio Portraits",
    description: "Portraits on painted and warm studio backdrops.",
    cover: "copper-hood",
    coverPosition: "50% 25%",
    photos: ["red-gown", "copper-hood", "silver-earrings"],
  },
  {
    slug: "outdoor",
    name: "Outdoor",
    description: "Gardens, corridors, open ground and golden hour.",
    cover: "peach-rose",
    coverPosition: "50% 30%",
    photos: ["peach-rose", "sunset", "navy-suit", "green-print-ground"],
  },
  {
    slug: "green-and-veil",
    name: "Green and Veil",
    description: "A green corset dress and sheer tulle, in colour and in black and white.",
    cover: "green-corset-flare",
    coverPosition: "50% 30%",
    photos: ["green-corset-flare", "green-corset-chair", "veil-bw"],
  },
  {
    slug: "orange",
    name: "Orange",
    description: "Orange florals and a brown head wrap against a warm backdrop.",
    cover: "orange-front-a",
    coverPosition: "50% 25%",
    photos: ["orange-front-a", "orange-front-b", "orange-turn"],
  },
  {
    slug: "purple",
    name: "Purple",
    description: "Lilac and purple lace, alone and together.",
    cover: "purple-cape",
    coverPosition: "50% 30%",
    photos: ["purple-cape", "couple"],
  },
];

export const getCollection = (slug: string) => COLLECTIONS.find((c) => c.slug === slug);
