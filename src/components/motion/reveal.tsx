"use client";

import { useEffect, useRef } from "react";

/**
 * Fades content in as it scrolls into view. Content is visible in the server HTML, and anything
 * already on screen is left alone, so this never delays the first paint or depends on JavaScript.
 */
export function Reveal({ index = 0, style, ...props }: React.ComponentProps<"div"> & { index?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  const delay = { "--reveal-delay": `${Math.min(index, 5) * 70}ms` } as React.CSSProperties;
  return <div {...props} ref={ref} style={{ ...style, ...delay }} />;
}
