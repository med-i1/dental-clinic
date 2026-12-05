import type { Localized } from "@/i18n/config";

/**
 * Medical team. Entries marked `placeholder: true` are shown with a "to be added" style.
 * Replace each with the real doctor's details and set `photo` to a file in /public/team/,
 * e.g. "/team/dr-name.jpg" (portrait, at least 800×1000).
 */
export interface Doctor {
  placeholder: boolean;
  name: Localized;
  specialty: Localized;
  qualifications: Localized<string[]>;
  bio: Localized;
  photo: string | null;
}

const placeholderDoctor = (n: number): Doctor => ({
  placeholder: true,
  name: { ar: `[اسم الطبيب ${n}]`, en: `[Doctor ${n} name]` },
  specialty: { ar: "[التخصص]", en: "[Specialty]" },
  qualifications: { ar: ["[المؤهل العلمي]", "[جهة الحصول عليه]"], en: ["[Degree]", "[Awarding institution]"] },
  bio: {
    ar: "[نبذة قصيرة عن خبرة الطبيب واهتماماته المهنية، في سطرين أو تلاتة.]",
    en: "[A short bio covering the doctor's experience and professional interests, in two or three lines.]",
  },
  photo: null,
});

export const doctors: Doctor[] = [placeholderDoctor(1), placeholderDoctor(2), placeholderDoctor(3)];
