import {test,expect} from "@playwright/test"

test ("Attribute Test", async ({page}) => {

    await page.goto("https://senthilsmartqahub.blogspot.com/2025/04/tooltip.html");

    const titleAttribute = await page.locator(".tooltip-link").getAttribute("title");

    console.log("Title Attribute is : " + titleAttribute);

    expect(titleAttribute).toBe("Click to learn about AI");
})