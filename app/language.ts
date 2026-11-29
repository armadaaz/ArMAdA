export const languages = ["az", "ru", "en"] as const;

export type Language = (typeof languages)[number];

export function isLanguage(value: string | undefined): value is Language {
  return languages.some((language) => language === value);
}