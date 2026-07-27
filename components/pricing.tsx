"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import type { PricingPlan } from "@/content/site";

export function Pricing({ plans }: { plans: PricingPlan[] }) {
  const [selectedId, setSelectedId] = useState(
    plans.find((plan) => plan.featured)?.id ?? plans[0]?.id,
  );
  const selected = plans.find((plan) => plan.id === selectedId);

  return (
    <section className="section pricing-section" id="pricing">
      <div className="section-heading">
        <h2>Choose the boundary that fits.</h2>
        <p>One simple purchase. Replace these sample plans with your own.</p>
      </div>
      <p className="sample-disclaimer">
        Demo pricing only — no checkout is connected.
      </p>
      <div className="pricing-grid">
        {plans.map((plan) => (
          <article
            className={`pricing-card ${plan.featured ? "pricing-card--featured" : ""} ${
              selectedId === plan.id ? "pricing-card--selected" : ""
            }`}
            key={plan.id}
          >
            <h3>{plan.name}</h3>
            <p className="device-label">{plan.deviceLabel}</p>
            <div className="price-orbit">
              <strong>{plan.price}</strong>
            </div>
            <p>{plan.description}</p>
            <button
              className="button button--dark focus-ring"
              type="button"
              aria-pressed={selectedId === plan.id}
              onClick={() => setSelectedId(plan.id)}
            >
              {selectedId === plan.id ? (
                <>
                  <Icon name="check" /> Selected
                </>
              ) : (
                plan.cta
              )}
            </button>
          </article>
        ))}
      </div>
      <div className="plan-summary" aria-live="polite">
        <span>
          <Icon name="check" />
        </span>
        <p>
          <small>Your demo selection</small>
          <strong>
            {selected?.name} · {selected?.price}
          </strong>
        </p>
        <a className="text-link focus-ring" href="#faq">
          Review the FAQ <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
