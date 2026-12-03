import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "./serve.mjs";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const outputDir = resolve(root, "screenshots");

const shots = [
    {
        name: "landing-desktop.png",
        viewport: { width: 1440, height: 1000 },
        deviceScaleFactor: 1
    },
    {
        name: "landing-mobile.png",
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true
    }
];

const { url, close } = await startServer();
const browser = await chromium.launch();

try {
    await mkdir(outputDir, { recursive: true });

    for (const shot of shots) {
        const context = await browser.newContext({
            viewport: shot.viewport,
            deviceScaleFactor: shot.deviceScaleFactor,
            isMobile: shot.isMobile || false,
            hasTouch: shot.hasTouch || false,
            reducedMotion: "reduce"
        });

        const page = await context.newPage();
        await page.goto(url, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);

        const output = resolve(outputDir, shot.name);
        await page.screenshot({ path: output, fullPage: true });
        console.log(`Saved ${output}`);

        await context.close();
    }
} finally {
    await browser.close();
    await close();
}
