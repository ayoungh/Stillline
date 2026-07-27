import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AppFilter } from "@/components/app-filter";
import { Faq } from "@/components/faq";
import { Pricing } from "@/components/pricing";
import { ProductDemo } from "@/components/product-demo";
import { SiteHeader } from "@/components/site-header";
import { siteContent } from "@/content/site";

describe("Stillline interactions", () => {
  it("searches and filters the app catalogue", async () => {
    const user = userEvent.setup();
    render(<AppFilter apps={siteContent.apps} />);

    await user.click(screen.getByRole("button", { name: /available/i }));
    await user.type(
      screen.getByRole("searchbox", { name: /search apps/i }),
      "maps",
    );
    const results = screen.getByRole("region", { name: /filtered apps/i });
    expect(within(results).getByText("Maps")).toBeInTheDocument();
    expect(within(results).queryByText("Instagram")).not.toBeInTheDocument();

    await user.clear(screen.getByRole("searchbox", { name: /search apps/i }));
    await user.click(screen.getByRole("button", { name: /quieted/i }));
    expect(within(results).getByText("Instagram")).toBeInTheDocument();
    expect(within(results).queryByText("Maps")).not.toBeInTheDocument();
  });

  it("pauses the timer and creates a schedule", async () => {
    const user = userEvent.setup();
    render(<ProductDemo />);

    await user.click(screen.getByRole("button", { name: "Pause" }));
    expect(
      screen.getByRole("button", { name: "Resume" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /new schedule/i }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("open");
    await user.type(
      within(dialog).getByRole("textbox", { name: /schedule name/i }),
      "Reading",
    );
    await user.click(
      within(dialog).getByRole("button", { name: /add schedule/i }),
    );
    expect(screen.getByText("Reading")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Reading schedule added",
    );
  });

  it("updates the local pricing summary", async () => {
    const user = userEvent.setup();
    render(<Pricing plans={siteContent.plans} />);

    await user.click(screen.getByRole("button", { name: "Choose Household" }));
    expect(screen.getByText(/Household · \$199/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /selected/i }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("opens multiple FAQ answers", async () => {
    const user = userEvent.setup();
    render(<Faq items={siteContent.faqs} />);

    const first = screen.getByRole("button", {
      name: siteContent.faqs[0].question,
    });
    const second = screen.getByRole("button", {
      name: siteContent.faqs[1].question,
    });
    await user.click(first);
    await user.click(second);

    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("manages the mobile navigation with the keyboard", async () => {
    const user = userEvent.setup();
    render(
      <SiteHeader
        navigation={siteContent.navigation}
        cta={siteContent.hero.cta}
      />,
    );

    const trigger = screen.getByRole("button", { name: /open navigation/i });
    await user.click(trigger);
    expect(document.body).toHaveStyle({ overflow: "hidden" });
    expect(
      screen.getByRole("navigation", { name: /mobile navigation/i }),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("navigation", { name: /mobile navigation/i }),
    ).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });
});
