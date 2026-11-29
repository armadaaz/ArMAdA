"use client";

import { useEffect, useRef, useState } from "react";

function isDarkBackgroundAt(x: number, y: number) {
  for (const layer of document.elementsFromPoint(x, y)) {
    if (layer.closest("[data-scroll-to-top]")) continue;

    let element: Element | null = layer;
    while (element && element !== document.documentElement) {
      const color = getComputedStyle(element).backgroundColor;
      const values = color.match(/[\d.-]+/g)?.map(Number);

      if (values && color.startsWith("lab(") && values.length >= 3) {
        if ((values[3] ?? 1) > 0.85) return values[0] < 55;
      } else if (values && color.startsWith("oklab(") && values.length >= 3) {
        if ((values[3] ?? 1) > 0.85) return values[0] < 0.58;
      } else if (values && color.startsWith("rgb") && values.length >= 3) {
        const [red, green, blue, alpha = 1] = values;
        if (alpha > 0.85) {
          const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
          return luminance < 0.45;
        }
      }
      element = element.parentElement;
    }
  }

  return false;
}

export default function BackToTop() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const visibilityRef = useRef(false);
  const darkBackgroundRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [darkBackground, setDarkBackground] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrollTop = document.scrollingElement?.scrollTop ?? window.scrollY;
        const nextVisible = scrollTop > 320;

        if (visibilityRef.current !== nextVisible) {
          visibilityRef.current = nextVisible;
          setVisible(nextVisible);
        }

        if (!nextVisible || !buttonRef.current) return;

        const bounds = buttonRef.current.getBoundingClientRect();
        const nextDarkBackground = isDarkBackgroundAt(
          bounds.left + bounds.width / 2,
          bounds.top + bounds.height / 2,
        );

        if (darkBackgroundRef.current !== nextDarkBackground) {
          darkBackgroundRef.current = nextDarkBackground;
          setDarkBackground(nextDarkBackground);
        }
      });
    };

    const scrollElement = document.scrollingElement ?? document.documentElement;
    scrollElement.addEventListener("scroll", update, { passive: true });
    document.addEventListener("scroll", update, { capture: true, passive: true });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    window.visualViewport?.addEventListener("scroll", update);
    update();

    return () => {
      scrollElement.removeEventListener("scroll", update);
      document.removeEventListener("scroll", update, true);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("scroll", update);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      data-scroll-to-top
      aria-label="Back to top"
      disabled={!visible}
      onClick={() => {
        const scrollElement = document.scrollingElement;
        if (scrollElement) scrollElement.scrollTo({ top: 0, behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className={`fixed z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-[opacity,transform,background-color,color] duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      } ${
        darkBackground
          ? "bg-white text-zinc-950 hover:bg-zinc-100"
          : "bg-zinc-950 text-white hover:bg-zinc-800"
      }`}
      style={{
        position: "fixed",
        zIndex: 1000,
        display: "grid",
        placeItems: "center",
        boxSizing: "border-box",
        padding: 0,
        borderRadius: "50%",
        lineHeight: 1,
        touchAction: "manipulation",
        pointerEvents: visible ? "auto" : "none",
        width: "3rem",
        height: "3rem",
        minWidth: "3rem",
        minHeight: "3rem",
        bottom: "max(1rem, calc(env(safe-area-inset-bottom) + 1rem))",
        right: "max(1rem, env(safe-area-inset-right))",
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        width={20}
        height={20}
        className="pointer-events-none block h-5 w-5 shrink-0"
      >
        <path
          d="M12 19V5m0 0L6 11m6-6 6 6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    </button>
  );
}