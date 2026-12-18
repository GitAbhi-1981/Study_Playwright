import {test, expect} from "@playwright/test";

test ("Open Browser", async ({page}) => {
    await page.goto("https://www.google.com")

    // const width = page.viewportSize().width;
    // const height = page.viewportSize().height;

    // console.log(width,height);

    await page.setViewportSize({width:1920, height:1080}) //Can set in playwright.config.ts file as well

    await page.waitForTimeout(3000);
})