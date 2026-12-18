import {test,expect} from "@playwright/test"

test ("Text Content Test", async ({page}) => {

    await page.goto("https://senthilsmartqahub.blogspot.com/2025/11/quantity-update.html?from=success");

    await page.locator('text=Update Quantity').click();

    const textContent = await page.locator("#msg").textContent();

    console.log("Text Content is : " + textContent);

    expect(textContent).toBe("Your quantity has been updated to: 1");

    await page.waitForTimeout(5000);

    
})