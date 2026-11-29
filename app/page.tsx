"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { withBasePath } from "../base-path";
import { useLanguage } from "./language-provider";

const translations = {
  az: {
    nav: {
      products: "Məhsullar",
      projects: "Layihələr",
      about: "Haqqımızda",
      contact: "Əlaqə",
    },
    hero: {
      eyebrow: "ARMADA",
      title: "Məkan düzgün örtüklə başlayır.",
      text: "Müasir interyerlər, kommersiya və yaşayış məkanları üçün xalça, kovrolin və döşəmə örtükləri.",
      button1: "Məhsullara bax",
      button2: "İşlərimiz",
    },
    products: {
      title: "Məhsullar",
      text: "Müxtəlif interyerlər üçün seçilmiş döşəmə və xalça həlləri.",
      carpet: "Kovrolin",
      carpetText: "Ofis, otel və yaşayış məkanları üçün müasir kovrolin kolleksiyaları.",
      rugs: "Xalçalar",
      rugsText: "İnteryerə xarakter və rahatlıq qatan xalça modelləri.",
      flooring: "Döşəmə örtükləri",
      flooringText: "Müxtəlif məkanlar üçün funksional və estetik döşəmə həlləri.",
      catalogButton: "Bütün məhsullara bax",
    },
    projects: {
      title: "Gördüyümüz işlər",
      text: "Müxtəlif məkanlarda həyata keçirdiyimiz layihələrdən seçmələr.",
      project1: "Mini futbol stadionları",
      project2: "Otel layihələri",
      project3: "Ofis interyerləri",
      project4: "Məscidlər",
    },
    about: {
      title: "Haqqımızda",
      text: "ARMADA xalça və döşəmə örtükləri sahəsində müasir və funksional həllər təqdim edən şirkətdir. Məqsədimiz hər məkan üçün uyğun məhsul və keyfiyyətli xidmət təqdim etməkdir.",
    },
    contact: {
      title: "Əlaqə",
      text: "Layihənizi müzakirə edək.",
      button: "Əlaqə saxlayın",
      modalTitle: "Əlaqə məlumatları",
      phoneLabel: "Telefon",
    },
    footer: "© 2026 Armada. Bütün hüquqlar qorunur.",
  },

  ru: {
    nav: {
      products: "Продукция",
      projects: "Наши работы",
      about: "О компании",
      contact: "Контакты",
    },
    hero: {
      eyebrow: "ARMADA",
      title: "Пространство начинается с правильного покрытия.",
      text: "Ковролин, ковры и напольные покрытия для современных интерьеров, коммерческих и жилых помещений.",
      button1: "Смотреть продукцию",
      button2: "Наши работы",
    },
    products: {
      title: "Продукция",
      text: "Подобранные решения для различных интерьеров и пространств.",
      carpet: "Ковролин",
      carpetText: "Современные коллекции ковролина для офисов, отелей и жилых помещений.",
      rugs: "Ковры",
      rugsText: "Модели ковров, которые добавляют интерьеру характер и комфорт.",
      flooring: "Напольные покрытия",
      flooringText: "Функциональные и эстетичные решения для различных пространств.",
      catalogButton: "Смотреть весь каталог",
    },
    projects: {
      title: "Наши работы",
      text: "Подборка проектов, реализованных нами в различных пространствах.",
      project1: "Мини-футбольные стадионы",
      project2: "Гостиничные проекты",
      project3: "Офисные интерьеры",
      project4: "Мечети",
    },
    about: {
      title: "О компании",
      text: "ARMADA предлагает современные и функциональные решения в сфере ковровых и напольных покрытий. Наша цель — подобрать подходящий продукт и обеспечить качественный сервис для каждого пространства.",
    },
    contact: {
      title: "Контакты",
      text: "Давайте обсудим ваш проект.",
      button: "Связаться с нами",
      modalTitle: "Контактная информация",
      phoneLabel: "Телефон",
    },
    footer: "© 2026 Armada. Все права защищены.",
  },

  en: {
    nav: {
      products: "Products",
      projects: "Projects",
      about: "About us",
      contact: "Contact",
    },
    hero: {
      eyebrow: "ARMADA",
      title: "Every space starts with the right flooring.",
      text: "Carpets, rugs, and flooring for modern interiors, commercial spaces, and homes.",
      button1: "Explore products",
      button2: "Our projects",
    },
    products: {
      title: "Products",
      text: "Curated flooring and rug solutions for every kind of interior.",
      carpet: "Carpet",
      carpetText: "Contemporary carpet collections for offices, hotels, and homes.",
      rugs: "Rugs",
      rugsText: "Rug designs that bring character and comfort to your interior.",
      flooring: "Flooring",
      flooringText: "Functional and elegant flooring solutions for any space.",
      catalogButton: "Browse full catalog",
    },
    projects: {
      title: "Our projects",
      text: "A selection of projects we've completed in a range of spaces.",
      project1: "Mini football stadiums",
      project2: "Hotel projects",
      project3: "Office interiors",
      project4: "Mosques",
    },
    about: {
      title: "About us",
      text: "ARMADA provides modern, functional solutions in carpets and flooring. Our goal is to find the right product and deliver quality service for every space.",
    },
    contact: {
      title: "Contact",
      text: "Let's discuss your project.",
      button: "Get in touch",
      modalTitle: "Contact Information",
      phoneLabel: "Phone",
    },
    footer: "© 2026 Armada. All rights reserved.",
  },
};

export default function Home() {
  const { language: lang, setLanguage: setLang } = useLanguage();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isContactClosing, setIsContactClosing] = useState(false);
  const contactButtonRef = useRef<HTMLButtonElement>(null);
  const contactCloseButtonRef = useRef<HTMLButtonElement>(null);
  const contactDialogRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeContactModal = useCallback(() => {
    setIsContactClosing(true);
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setIsContactOpen(false);
      setIsContactClosing(false);
      closeTimerRef.current = null;
    }, 200);
  }, []);

  useEffect(() => {
    if (!isContactOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const contactButton = contactButtonRef.current;
    document.body.style.overflow = "hidden";
    contactCloseButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeContactModal();
        return;
      }

      if (event.key === "Tab") {
        const focusableElements =
          contactDialogRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          );
        if (!focusableElements?.length) {
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      contactButton?.focus();
    };
  }, [closeContactModal, isContactOpen]);

  useEffect(
    () => () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );

  const t = translations[lang];
  const projects = [
    {
      href: "/projects/futbol-stadionu",
      image: "/images/main/futbol_stadionu.jpg",
      title: t.projects.project1,
    },
    {
      href: "/projects/otel",
      image: "/images/main/otel.jpg",
      title: t.projects.project2,
    },
    {
      href: "/projects/ofis",
      image: "/images/main/ofis.jpg",
      title: t.projects.project3,
    },
    {
      href: "/projects/mechid",
      image: "/images/main/mechid.JPG",
      title: t.projects.project4,
    },
  ];

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* HEADER */}
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-3 px-6 py-5">
          <div>
            <div className="text-xl font-bold tracking-[0.2em]">
              ARMADA
            </div>
            <div className="mt-1 text-[10px] tracking-[0.25em] text-zinc-500">
              CARPET & FLOORING
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#products" className="transition hover:text-zinc-500">
              {t.nav.products}
            </a>

            <a href="#projects" className="transition hover:text-zinc-500">
              {t.nav.projects}
            </a>

            <a href="#about" className="transition hover:text-zinc-500">
              {t.nav.about}
            </a>

            <a href="#contact" className="transition hover:text-zinc-500">
              {t.nav.contact}
            </a>
          </nav>

          <div className="ml-auto flex items-center gap-0 text-sm md:ml-0 md:gap-2">
            <button
              type="button"
              onClick={() => setLang("az")}
              className={
                lang === "az"
                  ? "inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center font-semibold text-zinc-900 md:min-h-0 md:min-w-0"
                  : "inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center text-zinc-400 hover:text-zinc-900 md:min-h-0 md:min-w-0"
              }
              aria-pressed={lang === "az"}
            >
              AZ
            </button>

            <span className="text-zinc-300">|</span>

            <button
              type="button"
              onClick={() => setLang("ru")}
              className={
                lang === "ru"
                  ? "inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center font-semibold text-zinc-900 md:min-h-0 md:min-w-0"
                  : "inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center text-zinc-400 hover:text-zinc-900 md:min-h-0 md:min-w-0"
              }
              aria-pressed={lang === "ru"}
            >
              RU
            </button>

            <span className="text-zinc-300">|</span>

            <button
              type="button"
              onClick={() => setLang("en")}
              className={
                lang === "en"
                  ? "inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center font-semibold text-zinc-900 md:min-h-0 md:min-w-0"
                  : "inline-flex min-h-11 min-w-11 touch-manipulation items-center justify-center text-zinc-400 hover:text-zinc-900 md:min-h-0 md:min-w-0"
              }
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-zinc-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:py-32">
          <div>
            <div className="mb-6 text-xs tracking-[0.3em] text-zinc-400">
              {t.hero.eyebrow}
            </div>

            <h1 className="max-w-3xl text-5xl font-medium leading-tight tracking-tight md:text-7xl">
              {t.hero.title}
            </h1>

            <p className="mt-8 max-w-xl text-base leading-7 text-zinc-400 md:text-lg">
              {t.hero.text}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#products"
                className="bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
              >
                {t.hero.button1}
              </a>

              <a
                href="#projects"
                className="border border-zinc-700 px-6 py-3 text-sm font-medium text-white transition hover:border-zinc-500"
              >
                {t.hero.button2}
              </a>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[400px] overflow-hidden">
            <Image
              src={withBasePath("/logo/А.png")}
              alt="Armada Carpet and Flooring"
              fill
              sizes="(min-width: 768px) 400px, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <div className="text-xs tracking-[0.25em] text-zinc-400">
              ARMADA
            </div>

            <h2 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
              {t.products.title}
            </h2>

            <p className="mt-5 text-zinc-500">
              {t.products.text}
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <div className="group border border-zinc-200 p-8 transition hover:border-zinc-400">
              <div className="relative h-56 overflow-hidden bg-zinc-100">
                <Image
                  src={withBasePath("/images/main/carpet.JPG")}
                  alt={t.products.carpet}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 112px), (max-width: 1279px) calc((100vw - 288px) / 3), 346px"
                  className="object-cover"
                />
              </div>

              <h3 className="mt-7 text-2xl font-medium">
                {t.products.carpet}
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-500">
                {t.products.carpetText}
              </p>
            </div>

            <div className="group border border-zinc-200 p-8 transition hover:border-zinc-400">
              <div className="flex h-56 items-center justify-center bg-zinc-100">
                <span className="text-4xl font-light text-zinc-300">
                  02
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-medium">
                {t.products.rugs}
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-500">
                {t.products.rugsText}
              </p>
            </div>

            <div className="group border border-zinc-200 p-8 transition hover:border-zinc-400">
              <div className="flex h-56 items-center justify-center bg-zinc-100">
                <span className="text-4xl font-light text-zinc-300">
                  03
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-medium">
                {t.products.flooring}
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-500">
                {t.products.flooringText}
              </p>
            </div>
          </div>

          <Link
            href="/catalog"
            className="mt-10 inline-block bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
          >
            {t.products.catalogButton}
          </Link>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bg-zinc-100">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <div className="text-xs tracking-[0.25em] text-zinc-400">
              PORTFOLIO
            </div>

            <h2 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
              {t.projects.title}
            </h2>

            <p className="mt-5 text-zinc-500">
              {t.projects.text}
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                className="group relative flex h-80 items-end overflow-hidden bg-zinc-300 p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
              >
                <Image
                  src={withBasePath(project.image)}
                  alt={project.title}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                />
                <span className="relative text-sm font-medium text-white">
                  {project.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-xs tracking-[0.25em] text-zinc-400">
              ARMADA
            </div>

            <h2 className="mt-4 text-4xl font-medium tracking-tight md:text-5xl">
              {t.about.title}
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-zinc-500">
              {t.about.text}
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-zinc-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 py-24 md:flex-row md:items-end">
          <div>
            <div className="text-xs tracking-[0.25em] text-zinc-500">
              CONTACT
            </div>

            <h2 className="mt-4 text-4xl font-medium tracking-tight md:text-6xl">
              {t.contact.title}
            </h2>

            <p className="mt-5 text-zinc-400">
              {t.contact.text}
            </p>
          </div>

          <button
            ref={contactButtonRef}
            type="button"
            onClick={() => {
              if (closeTimerRef.current) {
                clearTimeout(closeTimerRef.current);
                closeTimerRef.current = null;
              }
              setIsContactClosing(false);
              setIsContactOpen(true);
            }}
            className="w-fit bg-white px-7 py-4 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
          >
            {t.contact.button}
          </button>
        </div>
      </section>

      {isContactOpen && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity duration-200 ${
            isContactClosing ? "opacity-0" : "animate-contact-overlay-in"
          }`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeContactModal();
            }
          }}
        >
          <div
            ref={contactDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className={`relative w-full max-w-sm rounded-2xl border-2 border-black bg-white p-7 text-zinc-950 shadow-2xl transition duration-200 ${
              isContactClosing
                ? "translate-y-2 scale-[0.98] opacity-0"
                : "animate-contact-dialog-in"
            }`}
          >
            <button
              ref={contactCloseButtonRef}
              type="button"
              onClick={closeContactModal}
              aria-label="Bağla"
              className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-black text-zinc-900 transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="size-5"
              >
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <h2
              id="contact-modal-title"
              className="pr-10 text-2xl font-medium tracking-tight"
            >
              {t.contact.modalTitle}
            </h2>

            <div className="mt-7 space-y-3">
              <a
                href="tel:+994504554255"
                className="flex items-center gap-4 rounded-xl border border-black p-4 transition hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="size-5"
                  >
                    <path
                      d="M7.2 3.8h2.5l1.2 4.1-1.8 1.8a15 15 0 0 0 5.2 5.2l1.8-1.8 4.1 1.2v2.5a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5.2 6a2 2 0 0 1 2-2.2Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500">
                    {t.contact.phoneLabel}
                  </span>
                  <span className="mt-1 block font-medium tracking-wide">
                    +994 50 455 42 55
                  </span>
                </span>
              </a>

              <a
                href="https://wa.me/994504554255"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-black p-4 transition hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="size-5"
                  >
                    <path
                      d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4.1A8 8 0 1 1 20 11.7Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 8.5c.3-.5.6-.5.9-.5h.3c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.5c.2-.1.4-.1.6 0l1.6.7c.3.1.4.3.4.5v.3c0 .3 0 .6-.5.9-.5.3-1.3.4-2.3 0-1-.4-2.2-1.1-3.3-2.2-1.1-1.1-1.8-2.3-2.2-3.3-.4-1-.3-1.8 0-2.3Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500">WhatsApp</span>
                  <span className="mt-1 block font-medium tracking-wide">
                    +994 50 455 42 55
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-zinc-950 px-6 pb-8 text-zinc-500">
        <div className="mx-auto flex max-w-7xl justify-between border-t border-zinc-800 pt-8 text-xs">
          <span>ARMADA</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </main>
  );
}