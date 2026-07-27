"use client";

import { useEffect } from "react";

const revealSelector = [
  ".section-heading",
  ".product-stage",
  ".app-filter-stage",
  ".feature-rail",
  ".comparison-band",
  ".story-rail-shell",
  ".pricing-grid",
  ".faq-list",
].join(",");

export function ScrollReveals() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelector),
    );
    elements.forEach((element) => element.setAttribute("data-reveal", ""));
    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
