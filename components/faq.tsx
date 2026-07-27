"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import type { FaqItem } from "@/content/site";

export function Faq({ items }: { items: FaqItem[] }) {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <section className="section faq-section" id="faq">
      <div className="faq-heading">
        <h2>Questions, answered.</h2>
        <p>Everything you need to know before you begin.</p>
      </div>
      <div className="faq-list">
        {items.map((item, index) => {
          const isOpen = openItems.has(index);
          const panelId = `faq-panel-${index}`;
          return (
            <article className="faq-item" key={item.question}>
              <h3>
                <button
                  className="focus-ring"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                >
                  {item.question}
                  <Icon
                    className={isOpen ? "is-rotated" : ""}
                    name="chevron"
                  />
                </button>
              </h3>
              <div className="faq-answer" id={panelId} hidden={!isOpen}>
                <p>{item.answer}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
