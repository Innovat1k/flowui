import { test, expect } from "@playwright/test";

test.describe("Tunnel Onboarding", () => {
  test("completes the 3-step onboarding flow successfully", async ({
    page,
  }) => {
    // Step 1
    await page.goto("/tunnel/1");

    await expect(
      page.getByRole("heading", { name: /begin your journey/i }),
    ).toBeVisible();

    await page.getByLabel(/email/i).click();
    await page.getByLabel(/email/i).pressSequentially("test@flowui.com");

    const nextButton = page.getByRole("button", { name: /continue/i });

    page.on("console", (msg) => {
      console.log("BROWSER:", msg.text());
    });

    await expect(nextButton).toBeEnabled();

    await nextButton.click();

    // Step 2
    await expect(
      page.getByRole("heading", { name: /personalize your offer/i }),
    ).toBeVisible();

    await page
      .getByRole("radio", { name: /Pro 29€ Most popular choice/i })
      .click();

    await page
      .locator("label")
      .filter({ hasText: "Advanced Analytics" })
      .click();

    await page.getByRole("button", { name: /continue/i }).click();

    // Step 3
    await expect(
      page.getByRole("heading", { name: /review your order/i }),
    ).toBeVisible();

    await expect(page.getByText(/test@flowui.com/i)).toBeVisible();
    await expect(page.getByText(/pro \(29€\/mo\)/i)).toBeVisible();

    const deployButton = page.getByRole("button", {
      name: /confirm & deploy/i,
    });
    await deployButton.click();

    await expect(page.getByText(/deploying workspace/i)).toBeVisible();

    // Final step
    await expect(
      page.getByRole("heading", { name: /setup complete/i }),
    ).toBeVisible();

    await expect(page.getByText(/test@flowui.com/i)).toBeVisible();
  });

  test("persists selected plan when navigating back from Step 3", async ({
    page,
  }) => {
    // Step 1
    await page.goto("/tunnel/1");

    await page.getByLabel(/email/i).click();
    await page.getByLabel(/email/i).pressSequentially("test@flowui.com");

    await page.getByRole("button", { name: /continue/i }).click();

    // Step 2
    await expect(
      page.getByRole("heading", { name: /personalize your offer/i }),
    ).toBeVisible();
    const proRadio = page.getByRole("radio", {
      name: /Pro 29€ Most popular choice/i,
    });
    await proRadio.click();

    await page
      .locator("label")
      .filter({ hasText: "Advanced Analytics" })
      .click();
    await page
      .locator("label")
      .filter({ hasText: "SSO Authentication" })
      .click();

    // Step 3
    await page.getByRole("button", { name: /continue/i }).click();
    await expect(
      page.getByRole("heading", { name: /review your order/i }),
    ).toBeVisible();

    // Back to step 2
    await page.getByRole("button", { name: /previous/i }).click();

    await expect(
      page.getByRole("heading", { name: /personalize your offer/i }),
    ).toBeVisible();

    await expect(proRadio).toBeChecked();
  });
});
