import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { readFile } from "node:fs/promises";

const manualPath = resolve(import.meta.dirname, "..", "..", "knowledgenotebook完整手册.html");
const manualUrl = pathToFileURL(manualPath).href;
const manualHtml = await readFile(manualPath, "utf8");
const maliciousStatePath = resolve(import.meta.dirname, "fixtures", "state-malicious.json");

async function openManual(page: import("@playwright/test").Page, browserName: string): Promise<void> {
  if (browserName === "webkit") await page.setContent(manualHtml, { waitUntil: "load" });
  else await page.goto(manualUrl);
}

test.beforeEach(async ({ page, browserName }) => {
  await openManual(page, browserName);
});

test("is a complete offline single-file manual without console errors", async ({ page, browserName }) => {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  const external: string[] = [];
  page.on("request", (request) => { if (/^https?:/u.test(request.url())) external.push(request.url()); });
  await openManual(page, browserName);
  await expect(page.getByRole("heading", { name: /从第一次记录/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /最终验收中心/ })).toBeVisible();
  await expect(page.locator("body")).toContainText("十五类结构化学习笔记");
  await expect(page.locator("body")).toContainText("Programming Language");
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
  expect(await page.locator("section.chapter").count()).toBeGreaterThanOrEqual(24);
});

test("searches Chinese and English and supports keyboard navigation", async ({ page }) => {
  await page.keyboard.press("/");
  await expect(page.locator("#search")).toBeFocused();
  await page.locator("#search").fill("FSRS Android");
  await expect(page.locator("#search-results")).toBeVisible();
  await expect(page.locator("#search-results")).toContainText("FSRS");
  await page.keyboard.press("Escape");
  await expect(page.locator("#search-results")).toBeHidden();
});

test("persists preferences, bookmarks and acceptance checks", async ({ page, browserName }) => {
  await page.locator("#theme").selectOption("dark");
  await page.locator("#reading-width").selectOption("wide");
  await page.locator("#font-scale").fill("1.2");
  await page.locator("#principles .bookmark").click();
  await page.locator('[data-state-id="test-format"]').evaluate((input) => { (input.closest("details") as HTMLDetailsElement).open = true; });
  await page.locator('[data-state-id="test-format"]').check();
  await openManual(page, browserName);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-width", "wide");
  await expect(page.locator("#principles .bookmark")).toHaveText("★");
  await expect(page.locator('[data-state-id="test-format"]')).toBeChecked();
});

test("exports, validates imports and safely rejects oversized state", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Playwright WebKit on Windows fails file-input reads in an opaque setContent origin; covered by Chromium, Firefox and Android-narrow, with macOS Safari retained for real-device acceptance.");
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#export-state").evaluate((button) => (button as HTMLButtonElement).click());
  expect((await downloadPromise).suggestedFilename()).toBe("knowledge-notebook-manual-state-v2.json");
  page.once("dialog", async (dialog) => { expect(dialog.message()).toContain("状态已验证"); await dialog.accept(); });
  if (browserName === "webkit") {
    await page.locator("#import-state").evaluate((input) => {
      const transfer = new DataTransfer();
      transfer.items.add(new File(['{"version":2,"theme":"light","tests":{"safe":true},"__proto__":{"polluted":true}}'], "state.json", { type: "application/json" }));
      (input as HTMLInputElement).files = transfer.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
  } else await page.locator("#import-state").setInputFiles(maliciousStatePath);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => (Object.prototype as Record<string, unknown>).polluted)).toBeUndefined();
  page.once("dialog", async (dialog) => { expect(dialog.message()).toContain("1 MB"); await dialog.accept(); });
  if (browserName === "webkit") {
    await page.locator("#import-state").evaluate((input) => {
      const transfer = new DataTransfer();
      transfer.items.add(new File([new Uint8Array(1_000_001)], "large.json", { type: "application/json" }));
      (input as HTMLInputElement).files = transfer.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
  } else await page.locator("#import-state").setInputFiles({ name: "large.json", mimeType: "application/json", buffer: Buffer.alloc(1_000_001, 32) });
});

test("remains readable without JavaScript and in print", async ({ browser, browserName }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  if (browserName === "webkit") await page.setContent(manualHtml, { waitUntil: "load" }); else await page.goto(manualUrl);
  await expect(page.getByRole("heading", { name: /最终验收中心/ })).toBeVisible();
  await expect(page.locator(".noscript")).toBeVisible();
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  await expect(page.locator(".sidebar")).toBeHidden();
  await expect(page.locator("#principles")).toBeVisible();
  await context.close();
});

test("meets automated accessibility checks", async ({ page }) => {
  const results = await new AxeBuilder({ page }).exclude(".diagram svg").analyze();
  expect(results.violations.filter((item) => ["critical", "serious"].includes(item.impact ?? ""))).toEqual([]);
});
