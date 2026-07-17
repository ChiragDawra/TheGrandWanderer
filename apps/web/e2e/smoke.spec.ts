import { readFileSync } from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";

/** §8 Definition of Done: nav, contact→pipeline, admin login/logout, deep link. */

const apiEnv = readFileSync(path.resolve(process.cwd(), "../api/.env"), "utf8");
const ADMIN_EMAIL = /ADMIN_EMAIL=(.+)/.exec(apiEnv)![1]!.trim();
const ADMIN_PASSWORD = /ADMIN_PASSWORD=(.+)/.exec(apiEnv)![1]!.trim();

test("nav: header anchors land flush under the fixed header", async ({ page }) => {
  await page.goto("/");
  await page.click("header >> text=About");
  await page.waitForTimeout(1600); // lenis glide
  const top = await page.evaluate(
    () => Math.round(document.querySelector("#about")!.getBoundingClientRect().top)
  );
  expect(Math.abs(top - 64)).toBeLessThanOrEqual(4);
});

test("case study deep link renders; unknown slug 404s", async ({ page }) => {
  await page.goto("/work/weavyn");
  await expect(page.locator("h1")).toHaveText("Weavyn");

  const res = await page.goto("/work/does-not-exist");
  expect(res!.status()).toBe(404);
});

test("contact form submit appears in the admin pipeline; login/logout works", async ({
  page,
}) => {
  const name = `E2E Run ${Date.now()}`;

  await page.goto("/");
  await page.fill("input[name=name]", name);
  await page.fill("input[name=email]", "e2e-suite@example.com");
  await page.fill(
    "textarea[name=message]",
    "Automated smoke-test inquiry with sufficient length for validation."
  );
  await page.click("text=Send message");
  await expect(page.locator("text=Message sent.")).toBeVisible({ timeout: 8_000 });

  // Wrong password first — must show an error, not log in.
  await page.goto("/admin");
  await page.fill("input[name=email]", ADMIN_EMAIL);
  await page.fill("input[name=password]", "definitely-wrong-password");
  await page.click("text=Sign in");
  await expect(page.locator("text=Invalid email or password.")).toBeVisible();

  await page.fill("input[name=password]", ADMIN_PASSWORD);
  await page.click("text=Sign in");
  await page.waitForURL("**/admin/pipeline");
  await expect(page.locator(`[data-column=NEW] >> text=${name}`)).toBeVisible();

  await page.click("text=Sign out");
  await page.waitForURL("**/admin");

  // Session really gone: pipeline bounces back to login.
  await page.goto("/admin/pipeline");
  await page.waitForURL("**/admin");
});
