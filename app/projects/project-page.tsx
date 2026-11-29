"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { withBasePath } from "../../base-path";
import { useLanguage } from "../language-provider";
import type { Language } from "../language";

const projects = {
  futbolStadionu: {
    title: {
      az: "Mini futbol stadionları",
      ru: "Мини-футбольные стадионы",
      en: "Mini football stadiums",
    },
    galleryImages: [] as string[],
  },
  otel: {
    title: {
      az: "Otel layihələri",
      ru: "Гостиничные проекты",
      en: "Hotel projects",
    },
    galleryImages: [] as string[],
  },
  ofis: {
    title: {
      az: "Ofis interyerləri",
      ru: "Офисные интерьеры",
      en: "Office interiors",
    },
    galleryImages: [] as string[],
  },
  mechid: {
    title: {
      az: "Məscidlər",
      ru: "Мечети",
      en: "Mosques",
    },
    galleryImages: [] as string[],
  },
} satisfies Record<
  string,
  { title: Record<Language, string>; galleryImages: string[] }
>;

type ProjectId = keyof typeof projects;

const translations = {
  az: {
    back: "Portfoliyoya qayıt",
    gallery: "Layihə qalereyası",
    closeImage: "Şəkli bağla",
  },
  ru: {
    back: "Вернуться к портфолио",
    gallery: "Галерея проекта",
    closeImage: "Закрыть изображение",
  },
  en: {
    back: "Back to portfolio",
    gallery: "Project gallery",
    closeImage: "Close image",
  },
};

export default function ProjectPage({
  projectId,
  galleryMedia,
}: {
  projectId: ProjectId;
  galleryMedia?: Array<{ src: string; type: "image" | "video" }>;
}) {
  const { language, setLanguage } = useLanguage();
  const project = projects[projectId];
  const media = galleryMedia ?? project.galleryImages.map((src) => ({
    src,
    type: "image" as const,
  }));
  const t = translations[language];
  const [selectedImageSrc, setSelectedImageSrc] = useState<string | null>(null);
  const images = media.filter((item) => item.type === "image");
  const selectedImage =
    images.find((image) => image.src === selectedImageSrc)?.src ?? null;

  useEffect(() => {
    if (selectedImage === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImageSrc(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedImage]);

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-3 px-6 py-5">
          <Link href="/" aria-label="Armada home">
            <div className="text-xl font-bold tracking-[0.2em]">ARMADA</div>
            <div className="mt-1 text-[10px] tracking-[0.25em] text-zinc-500">
              CARPET & FLOORING
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/#projects" className="transition hover:text-zinc-500">
              {t.back}
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-0 text-sm md:ml-0 md:gap-2">
            {(["az", "ru", "en"] as const).map((item, index) => (
              <div key={item} className="flex items-center gap-2">
                {index > 0 && <span className="text-zinc-300">|</span>}
                <button
                  type="button"
                  onClick={() => setLanguage(item)}
                  className={
                    language === item
                      ? "inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center font-semibold text-zinc-900 md:min-h-0 md:min-w-0"
                      : "inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center text-zinc-400 hover:text-zinc-900 md:min-h-0 md:min-w-0"
                  }
                  aria-pressed={language === item}
                >
                  {item.toUpperCase()}
                </button>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <Link
          href="/#projects"
          className="inline-flex min-h-12 items-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
        >
          {t.back}
        </Link>

        <div className="mt-12 max-w-2xl">
          <div className="text-xs tracking-[0.25em] text-zinc-400">
            PORTFOLIO
          </div>
          <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
            {project.title[language]}
          </h1>
        </div>

        <section aria-label={t.gallery} className="mt-14">
          <h2 className="text-2xl font-medium">{t.gallery}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {media.map((item, index) =>
              item.type === "image" ? (
                <button
                  type="button"
                  key={item.src}
                  onClick={() => setSelectedImageSrc(item.src)}
                  aria-label={`${project.title[language]} ${index + 1}`}
                  className="relative block w-full min-w-0 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
                  style={{ aspectRatio: "3 / 4" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(item.src)}
                    alt={`${project.title[language]} ${index + 1}`}
                    className="absolute inset-0 block h-full w-full object-cover"
                  />
                </button>
              ) : (
                <div
                  key={item.src}
                  className="relative w-full min-w-0 overflow-hidden"
                  style={{ aspectRatio: "3 / 4" }}
                >
                  <video
                    src={withBasePath(item.src)}
                    controls
                    preload="metadata"
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                    aria-label={`${project.title[language]} video ${index + 1}`}
                  />
                  <span className="pointer-events-none absolute left-3 top-3 rounded bg-black/75 px-2 py-1 text-xs font-medium tracking-wide text-white">
                    VIDEO
                  </span>
                </div>
              ),
            )}
          </div>
        </section>
      </div>

      {selectedImage !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title[language]} ${images.findIndex((image) => image.src === selectedImage) + 1}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedImageSrc(null);
            }
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedImageSrc(null)}
            aria-label={t.closeImage}
            className="absolute right-4 top-4 z-10 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ×
          </button>
          <div className="relative h-[min(85vh,1000px)] w-full max-w-6xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath(selectedImage)}
              alt={`${project.title[language]} ${images.findIndex((image) => image.src === selectedImage) + 1}`}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      )}

      <footer className="bg-zinc-950 px-6 pb-8 text-zinc-500">
        <div className="mx-auto flex max-w-7xl justify-between border-t border-zinc-800 pt-8 text-xs">
          <span>ARMADA</span>
          <span>© 2026 Armada</span>
        </div>
      </footer>
    </main>
  );
}
