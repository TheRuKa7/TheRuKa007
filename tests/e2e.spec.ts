import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Rushil Kaul — The Decision Machine E2E", () => {
  test("homepage renders, filters by recruiter lens, switches theme, opens drawers, and passes axe-core", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/", { waitUntil: "domcontentloaded" });

    // 1. Positioning & current employer Moglix visible immediately
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "I build products that make decisions."
    );
    await expect(page.locator("body")).toContainText("Moglix");

    // 2. Toggle Schematic mode and switch station
    await page.getByRole("tab", { name: /Origin/i }).click();
    await expect(page.locator("#machine-stage")).toContainText("The Origin");

    // 3. Operate Scene 02 fork challenge
    await page
      .locator("#first-decision")
      .getByRole("button", { name: /Ask for clarification/i })
      .click();
    await expect(page.locator("#first-decision")).toContainText(
      "Balanced autonomy—learns intent without losing momentum."
    );

    // 4. Open Résumé Drawer
    await page
      .getByRole("banner")
      .getByRole("button", { name: /Résumé/i })
      .click();
    await expect(
      page.getByRole("dialog", { name: /Select a tailored résumé/i })
    ).toBeVisible();
    await page.keyboard.press("Escape");

    // 5. Open Command Palette with Ctrl+K
    await page.keyboard.press("Control+k");
    await expect(
      page.getByRole("dialog", { name: /Command palette/i })
    ).toBeVisible();
    await page.keyboard.press("Escape");

    // 6. Accessibility audit on Day theme first, then switch to Night theme and audit again
    const dayAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    expect(
      dayAxe.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      )
    ).toEqual([]);

    await page
      .getByRole("button", { name: /Switch to Night Workshop theme/i })
      .click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "night");
    await page.waitForFunction(
      () => getComputedStyle(document.body).backgroundColor === "rgb(16, 19, 17)"
    );
    await page.waitForTimeout(450);

    const axeResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const seriousOrCritical = axeResults.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(seriousOrCritical).toEqual([]);
    expect(errors).toEqual([]);
  });

  test("secondary routes and 3-token railway reward work end-to-end", async ({
    page,
  }) => {
    await page.goto("/work/kaneai");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "KaneAI"
    );

    await page.goto("/lab");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Prototypes"
    );

    await page.goto("/resume/ai");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Rushil Kaul"
    );

    // Complete all 3 challenges on homepage to unlock the 2018 Railway Crossing
    await page.goto("/");
    await page
      .locator("#first-decision")
      .getByRole("button", { name: /Ask for clarification/i })
      .click();

    const challengesSection = page.locator("#challenges");
    await challengesSection
      .getByRole("button", { name: "Scale the Network" })
      .click();
    await challengesSection
      .getByRole("button", { name: /Split deterministic policy gates/i })
      .click();

    await challengesSection
      .getByRole("button", { name: "Fix the Funnel" })
      .click();
    await challengesSection
      .getByRole("button", { name: /Zero-config sandbox/i })
      .click();

    await expect(challengesSection).toContainText(
      "All 3 Tokens Collected · 2018 Railway Crossing Unlocked"
    );
  });
});
