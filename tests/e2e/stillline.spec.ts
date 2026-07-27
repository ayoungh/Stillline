import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("core journey has no overflow or serious accessibility violations", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Own your attention.",
  );
  await expect(page.locator("main")).toBeVisible();
  await expect(page.locator("footer")).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);

  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? ""),
    ),
  ).toEqual([]);
});

test("catalogue, schedule, pricing and FAQ are functional", async ({ page }) => {
  await page.goto("/");

  const available = page.getByRole("button", { name: "Available" });
  await available.click();
  await expect(available).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("searchbox", { name: /search apps/i }).fill("Maps");
  const results = page.getByRole("region", { name: /filtered apps/i });
  await expect(results.getByText("Maps", { exact: true })).toBeVisible();
  await expect(results.getByText("Instagram", { exact: true })).toBeHidden();

  await page
    .locator("#how-it-works")
    .getByRole("button", { name: /new schedule/i })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page
    .getByRole("textbox", { name: /schedule name/i })
    .fill("Reading");
  await page.getByRole("button", { name: /add schedule/i }).click();
  await expect(page.getByText("Reading", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Choose Household" }).click();
  await expect(page.getByText(/Household · \$199/)).toBeVisible();

  const faq = page.getByRole("button", { name: /how does setup work/i });
  await faq.click();
  await expect(faq).toHaveAttribute("aria-expanded", "true");
});

test("mobile navigation supports focus and escape", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/");

  const trigger = page.getByRole("button", { name: /open navigation/i });
  await trigger.click();
  await expect(
    page.getByRole("navigation", { name: /mobile navigation/i }),
  ).toBeVisible();
  const mobileNavigation = page.getByRole("navigation", {
    name: /mobile navigation/i,
  });
  await expect(
    mobileNavigation.getByRole("link", { name: "How it works" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("navigation", { name: /mobile navigation/i }),
  ).toBeHidden();
});

test("reduced motion removes decorative animation", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(baseURL ?? "/");
  await expect(page.locator(".hero-device")).toHaveCSS(
    "animation-name",
    "none",
  );
  await context.close();
});
