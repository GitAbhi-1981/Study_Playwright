import {test,expect} from "@playwright/test"

test ("Text Content Test", async ({page}) => {

    await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/currentdatevalue.html");

    // const textContent = await page.locator('#demo1').textContent();

    // const textContent = await page.locator('#demo1').innerText();

    const textContent = await page.locator('#demo1').innerHTML();

    console.log(textContent);

    await page.waitForTimeout(5000);

    
})