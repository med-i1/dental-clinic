import type { Localized } from "@/i18n/config";

/**
 * Stock photography (Unsplash License) — these are NOT photos of the clinic.
 * Replace `src` with your own files in /public (e.g. "/photos/reception.jpg")
 * and set `stock: false` to remove the "illustrative photo" note.
 */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=75`;

export interface Photo {
  src: string;
  alt: Localized;
  stock: boolean;
}

export const photos = {
  hero: {
    src: unsplash("1629909615184-74f495363b67"),
    alt: { ar: "غرفة علاج أسنان واسعة ومنوّرة فيها كراسي لونها تركواز", en: "A bright, open dental treatment room with teal chairs" },
    stock: true,
  },
  reception: {
    src: unsplash("1629909614456-6b1c5c94cecc"),
    alt: { ar: "منطقة استقبال هادية بكنبة تركواز", en: "A calm reception area with teal seating" },
    stock: true,
  },
  treatmentRoom: {
    src: unsplash("1629909615957-be38d48fbbe6"),
    alt: { ar: "غرفة كشف أسنان مجهزة", en: "An equipped dental examination room" },
    stock: true,
  },
  chair: {
    src: unsplash("1643660527098-559f89e45a92"),
    alt: { ar: "وحدة أسنان حديثة بجانب الأدوات", en: "A modern dental unit with its instruments" },
    stock: true,
  },
} satisfies Record<string, Photo>;
