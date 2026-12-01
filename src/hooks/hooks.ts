
import { Browser, BrowserContext, chromium, Page } from "@playwright/test";
import { Before, After, setDefaultTimeout, Status } from "@cucumber/cucumber";
import * as fs from "fs/promises";
import * as path from "path";

export let page: Page;
export let browser: Browser;
let context: BrowserContext;

setDefaultTimeout(60000);

Before(async function () {

    // Local: headless false
    // GitHub Actions: headless true
    browser = await chromium.launch({
        headless: process.env.CI === "true"
    });

    context = await browser.newContext();

    context.setDefaultNavigationTimeout(60000);
    context.setDefaultTimeout(60000);

    // Start tracing
    await context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    });

    page = await context.newPage();

});

After(async function ({ result }) {

    try {

        if (result?.status === Status.FAILED) {

            // Capture screenshot
            await fs.mkdir("screenshots", { recursive: true });

            const screenshotPath = path.join(
                "screenshots",
                `failed-${Date.now()}.png`
            );

            const screenshot = await page.screenshot({
                path: screenshotPath,
                type: "png"
            });

            this.attach(screenshot, "image/png");

            // Capture trace
            await fs.mkdir("traces", { recursive: true });

            const tracePath = path.join(
                "traces",
                `trace-${Date.now()}.zip`
            );

            await context.tracing.stop({
                path: tracePath
            });

            // Attach trace to Allure
            const traceFile = await fs.readFile(tracePath);

            await this.attach(traceFile, {
                mediaType: "application/zip",
                fileName: "playwright-trace.zip"
            });

        } else {

            // Stop tracing for successful scenarios too
            await context.tracing.stop();

        }

    } finally {

        await browser.close();

    }

});
