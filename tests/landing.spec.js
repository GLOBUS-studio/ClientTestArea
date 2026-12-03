const { test, expect } = require("@playwright/test");

test.describe("landing page", () => {
    test("has the right metadata", async ({ page }) => {
        await page.goto("/");

        await expect(page).toHaveTitle("Customer Test Area — GLOBUS.studio");
        await expect(page.locator('meta[name="description"]')).toHaveAttribute(
            "content",
            /private test area/i
        );
    });

    test("hero, features and access steps render", async ({ page }) => {
        await page.goto("/");

        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("h1")).toContainText("staged");
        await expect(page.locator(".card")).toHaveCount(4);
        await expect(page.locator(".step")).toHaveCount(3);
        await expect(page.locator(".cta-panel")).toBeVisible();
        await expect(page.locator(".workspace")).toBeVisible();
    });

    test("primary contact links are wired", async ({ page }) => {
        await page.goto("/");

        await expect(page.locator(".header-actions .button")).toHaveAttribute(
            "href",
            "https://t.me/GLOBUSstudio"
        );
        await expect(page.locator(".access-copy .button")).toHaveAttribute(
            "href",
            "https://t.me/GLOBUSstudio"
        );
        await expect(page.locator('.footer-col a[href^="mailto:"]')).toHaveAttribute(
            "href",
            "mailto:hello@globus.studio"
        );
        await expect(page.locator('.footer-col a[href^="sms:"]')).toHaveAttribute(
            "href",
            "sms:+972559662184"
        );
    });

    test("static assets load", async ({ request }) => {
        for (const asset of ["/", "/ui/globus.css", "/ui/globus.js"]) {
            const response = await request.get(asset);
            expect(response.ok(), `${asset} should load`).toBeTruthy();
        }
    });

    test("social preview images exist", async ({ page, request }) => {
        await page.goto("/");

        await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
            "content",
            /og-test-area-1200x630\.jpg$/
        );
        await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
            "content",
            /og-test-area-1024x512\.jpg$/
        );

        for (const asset of [
            "/og-test-area-1200x630.jpg",
            "/og-test-area-1024x512.jpg"
        ]) {
            const response = await request.get(asset);
            expect(response.ok(), `${asset} should load`).toBeTruthy();
            expect(response.headers()["content-type"]).toContain("image/jpeg");
        }
    });

    test("does not scroll horizontally on desktop", async ({ page }) => {
        for (const width of [1440, 1280, 1024, 768]) {
            await page.setViewportSize({ width, height: 1000 });
            await page.goto("/");

            const overflows = await page.evaluate(
                () => document.documentElement.scrollWidth > window.innerWidth + 1
            );
            expect(overflows, `${width}px should not overflow`).toBe(false);
        }
    });
});

test.describe("mobile", () => {
    test.use({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true
    });

    test("menu opens, navigates and closes", async ({ page }) => {
        await page.goto("/");

        const toggle = page.locator(".nav-toggle");
        const nav = page.locator("#primary-nav");

        await expect(toggle).toBeVisible();
        await expect(nav).toBeHidden();

        await toggle.click();
        await expect(toggle).toHaveAttribute("aria-expanded", "true");
        await expect(nav).toBeVisible();

        await nav.locator('a[href="#inside"]').click();
        await expect(toggle).toHaveAttribute("aria-expanded", "false");
        await expect(page.locator("body")).not.toHaveClass(/nav-open/);
    });

    test("does not scroll horizontally", async ({ page }) => {
        await page.goto("/");

        const overflows = await page.evaluate(
            () => document.documentElement.scrollWidth > window.innerWidth + 1
        );
        expect(overflows).toBe(false);
    });
});
