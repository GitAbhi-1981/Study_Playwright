import {test, expect} from "@playwright/test";

test ("Multiline Test", async ({page}) => {

    await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/user-information.html");

 //   await page.locator("#address").fill("Ahmedabad\n Gujarat\n India");
    // or
    await page.locator("#address").fill(`Ahmedabad
Gujarat
India`)
   
    //await page.locator("#city").fill("Ahmedabad")
    await page.locator("#city").clear()

    await page.waitForTimeout(3000);
})