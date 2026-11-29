"use client";

import Link from "next/link";
import Image from "next/image";
import { withBasePath } from "../../base-path";
import { OPEN_CATALOG_GROUP, OPEN_CATALOG_SLUG } from "./constants";
import { useLanguage } from "../language-provider";
import type { CatalogGroup } from "./data";

const translations = {
  az: {
    nav: {
      products: "Məhsullar",
      projects: "Layihələr",
      about: "Haqqımızda",
      contact: "Əlaqə",
    },
    eyebrow: "ARMADA / KATALOQ",
    title: "Məhsullar",
    text: "Məhsullarımızın çeşidi ilə tanış olun.",
    back: "Ana səhifəyə qayıt",
    backCatalog: "Bütün növlərə qayıt",
    openGroup: "Məhsullara bax",
    inStock: "Stokda var",
    outOfStock: "Stokda yoxdur",
    footer: "© 2026 Armada. Bütün hüquqlar qorunur.",
  },
  ru: {
    nav: {
      products: "Продукция",
      projects: "Наши работы",
      about: "О компании",
      contact: "Контакты",
    },
    eyebrow: "ARMADA / КАТАЛОГ",
    title: "Продукция",
    text: "Ознакомьтесь с ассортиментом нашей продукции.",
    back: "Вернуться на главную",
    backCatalog: "Вернуться ко всем видам",
    openGroup: "Смотреть товары",
    inStock: "В наличии",
    outOfStock: "Нет в наличии",
    footer: "© 2026 Armada. Все права защищены.",
  },
  en: {
    nav: {
      products: "Products",
      projects: "Projects",
      about: "About us",
      contact: "Contact",
    },
    eyebrow: "ARMADA / CATALOG",
    title: "Products",
    text: "Explore our product range.",
    back: "Back to home",
    backCatalog: "Back to all types",
    openGroup: "Browse products",
    inStock: "In stock",
    outOfStock: "Out of stock",
    footer: "© 2026 Armada. All rights reserved.",
  },
};

function CardImage({ image, alt }: { image?: string; alt: string }) {
  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-zinc-100">
      {image ? (
        <Image
          src={withBasePath(image)}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      ) : (
        <span aria-hidden="true" className="h-8 w-8 border border-zinc-300" />
      )}
    </div>
  );
}

export default function CatalogContent({
  groups,
  selectedGroup,
}: {
  groups: CatalogGroup[];
  selectedGroup?: CatalogGroup;
}) {
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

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
            <Link href="/catalog" className="font-semibold transition hover:text-zinc-500">
              {t.nav.products}
            </Link>
            <Link href="/#projects" className="transition hover:text-zinc-500">
              {t.nav.projects}
            </Link>
            <Link href="/#about" className="transition hover:text-zinc-500">
              {t.nav.about}
            </Link>
            <Link href="/#contact" className="transition hover:text-zinc-500">
              {t.nav.contact}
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
          href={selectedGroup ? "/catalog" : "/"}
          className="inline-flex min-h-12 max-w-full items-center justify-center whitespace-normal break-words rounded-full bg-zinc-950 px-5 py-3 text-center text-sm font-medium leading-snug text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 sm:min-h-10 sm:px-4 sm:py-2.5"
        >
          {selectedGroup ? t.backCatalog : t.back}
        </Link>

        <div className="mt-12 max-w-2xl">
          <div className="text-xs tracking-[0.25em] text-zinc-400">
            {t.eyebrow}
          </div>
          <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
            {selectedGroup?.name ?? t.title}
          </h1>
          <p className="mt-5 text-zinc-500">{t.text}</p>
        </div>

        {selectedGroup ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {selectedGroup.products.map((product) => (
              <article
                key={product.id}
                data-product-id={product.id}
                className="group border border-zinc-200 p-8 transition hover:border-zinc-400"
              >
                <CardImage image={product.image} alt={product.name} />
                <h2 className="mt-7 break-words text-xl font-medium">
                  {product.name}
                </h2>
                <p className="mt-3 flex items-center gap-2 text-sm text-zinc-500">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      product.inStock ? "bg-emerald-600" : "bg-zinc-400"
                    }`}
                  />
                  {product.inStock ? t.inStock : t.outOfStock}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => {
              const cardContent = (
                <>
                  <CardImage image={group.image} alt={group.name} />
                  <h2 className="mt-7 break-words text-2xl font-medium">
                    {group.name}
                  </h2>
                  <div className="mt-3 flex items-center justify-between text-sm text-zinc-500 transition group-hover:text-zinc-900">
                    <span>{t.openGroup}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      -&gt;
                    </span>
                  </div>
                </>
              );

              const cardClassName = "block border border-zinc-200 p-8";

              return group.name === OPEN_CATALOG_GROUP ? (
                <Link
                  key={group.name}
                  href={`/catalog/${OPEN_CATALOG_SLUG}`}
                  aria-label={`${t.openGroup}: ${group.name}`}
                  className={`group ${cardClassName} transition hover:border-zinc-400`}
                >
                  {cardContent}
                </Link>
              ) : (
                <div key={group.name} className={cardClassName}>
                  {cardContent}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <footer className="bg-zinc-950 px-6 pb-8 text-zinc-500">
        <div className="mx-auto flex max-w-7xl justify-between border-t border-zinc-800 pt-8 text-xs">
          <span>ARMADA</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </main>
  );
}