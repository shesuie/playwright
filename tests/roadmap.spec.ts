import { test, expect } from "@playwright/test";

test("roadmap login test", async ({ page }) => {
  await page.goto("https://roadmap.sh/");

  await page.getByRole("link", { name: "Login" }).click();
  await page.getByRole("button", { name: "Continue with GitHub" }).click();

  // GitHub login form (always present in your case)
  await page
    .getByRole("textbox", { name: "Username or email address" })
    .fill("shesuie");
  await page.getByRole("textbox", { name: "Password" }).fill("Iloveyouself11");

  await page.getByRole("button", { name: "Sign in" }).click();

  // handle possible OAuth consent screen safely
  const authorizeButton = page.getByRole("button", { name: /Authorize/i });

  if ((await authorizeButton.count()) > 0) {
    await authorizeButton.click();
  }

  // wait for return to roadmap
  await page.waitForURL(/roadmap\.sh/);

  // stable assertion
  await expect(page).toHaveURL(/roadmap\.sh/);
});
