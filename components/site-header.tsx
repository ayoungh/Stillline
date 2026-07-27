"use client";

import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/brand";
import { Icon } from "@/components/icons";
import type { SiteContent } from "@/content/site";

export function SiteHeader({
  navigation,
  cta,
}: {
  navigation: SiteContent["navigation"];
  cta: SiteContent["hero"]["cta"];
}) {
  const [open, setOpen] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <a className="header-brand focus-ring" href="#top">
          <Brand />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a className="nav-link focus-ring" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta focus-ring" href={cta.href}>
          {cta.label}
        </a>
        <button
          className="menu-button focus-ring"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </header>
      {open ? (
        <div className="mobile-menu" id="mobile-navigation">
          <nav aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <a
                ref={index === 0 ? firstLinkRef : undefined}
                className="mobile-nav-link focus-ring"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
                <Icon name="arrow" />
              </a>
            ))}
            <a
              className="button button--dark mobile-menu-cta focus-ring"
              href={cta.href}
              onClick={() => setOpen(false)}
            >
              {cta.label}
              <Icon name="arrow" />
            </a>
          </nav>
        </div>
      ) : null}
    </>
  );
}
