"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { FocusPhone } from "@/components/focus-phone";
import { AppGlyph, Icon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import type { SiteContent } from "@/content/site";

export function HeroSection({
  navigation,
  hero,
}: {
  navigation: SiteContent["navigation"];
  hero: SiteContent["hero"];
}) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let animationFrame = 0;
    const update = () => {
      animationFrame = 0;
      if (!sceneRef.current) return;
      const offset = Math.min(window.scrollY * 0.12, 90);
      sceneRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
    };
    const onScroll = () => {
      if (!animationFrame) animationFrame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-scene" ref={sceneRef} aria-hidden="true">
        <Image
          className="hero-image hero-image--desktop"
          src={hero.desktopImage}
          alt=""
          fill
          priority
          sizes="(max-width: 700px) 1px, 108vw"
        />
        <Image
          className="hero-image hero-image--mobile"
          src={hero.mobileImage}
          alt=""
          fill
          priority
          sizes="(max-width: 700px) 108vw, 1px"
        />
      </div>
      <div className="hero-inner">
        <SiteHeader navigation={navigation} cta={hero.cta} />
        <div className="hero-copy">
          <h1 id="hero-title">{hero.title}</h1>
          <p>{hero.description}</p>
          <a className="button button--dark hero-button focus-ring" href={hero.cta.href}>
            {hero.cta.label}
            <span className="button-icon">
              <Icon name="arrow" />
            </span>
          </a>
        </div>
        <div className="hero-device" aria-label="Stillline focus session preview">
          <span className="floating-app floating-app--one">
            <AppGlyph name="aperture" tone="muted" />
          </span>
          <span className="floating-app floating-app--two">
            <AppGlyph name="play" tone="muted" />
          </span>
          <span className="floating-app floating-app--three">
            <AppGlyph name="note" tone="muted" />
          </span>
          <FocusPhone compact />
        </div>
      </div>
    </section>
  );
}
