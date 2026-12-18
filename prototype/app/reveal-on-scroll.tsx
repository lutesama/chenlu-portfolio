"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealOnScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = (item: HTMLElement) => { item.dataset.revealed = "true"; };

    if (reduced || !("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(reveal);
      root.dataset.revealReady = "true";
      return () => { delete root.dataset.revealReady; };
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8%", threshold: 0.12 });

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => observer.observe(item));
    root.dataset.revealReady = "true";
    const revealFocused = (event: FocusEvent) => {
      (event.target as HTMLElement).closest<HTMLElement>("[data-reveal]")?.setAttribute("data-revealed", "true");
    };
    document.addEventListener("focusin", revealFocused);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", revealFocused);
      delete root.dataset.revealReady;
    };
  }, [pathname]);

  return null;
}
