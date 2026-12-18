import {test, expect} from "@playwright/test";

test ("Fetch Value Test", async ({page}) => {

    await page.goto("https://senthilsmartqahub.blogspot.com/2026/02/user-information.html");

    const cityValue = await page.locator("#city").inputValue();

    console.log("City Value is : " + cityValue);

    expect(cityValue).toBe("Bangalore");

    await page.locator("#city").fill("Ahmedabad");

    const cityName = await page.locator("#city").inputValue();

    console.log("City Value is : " + cityName);

    //expect(cityValue).toBe("Bangalore");

    await page.waitForTimeout(5000);
})