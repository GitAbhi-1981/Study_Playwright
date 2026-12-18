import {test, expect} from '@playwright/test';

// test ("Open Website", async ({page}) => {
//     await page.goto("https://www.google.com/");
//     // await expect(page).toHaveTitle(/Google/);
// }
// )

// test ("Get By text", async ({page}) => {

//     await page.goto("https://www.google.com/");
//     const Link= page.getByText("Gmail");

//     await Link.click();

//     await page.waitForTimeout(3000);

// })

// test ("Get By Label", async ({page}) => {

//     await page.goto("https://www.wikipedia.org/");
//     const Label=page.getByLabel("Search Wikipedia");
//     await Label.fill("Abhishek Shah");

//     await page.waitForTimeout(3000);
// }
// )

// test ("Get By Placeholder", async ({page}) => {

//     await page.goto("https://www.amazon.com/");
//     const Placeholder=page.getByPlaceholder("Search Amazon");
//     await Placeholder.fill("Night Lamp");

//     await page.waitForTimeout(3000);
// }
// )

// test ("Get by AltText", async ({page}) => {

//     await page.goto("https://blinkit.com//");

//     const AltText=page.getByAltText("masthead_web_pet_care");

//     await AltText.click();

//     await page.waitForTimeout(3000);
// })

// test ("Get By Title", async ({page}) => {
//     await page.goto("https://www.bing.com/");

//     const Title=page.getByTitle("Enter your search term");

//     await Title.fill("Abhishek Shah");
//     await page.waitForTimeout(3000);
// })

// test ("Get by TestId",async({page}) => {
//     await page.goto("https://www.jio.com/");

//     const TestId=page.getByTestId("JDSLink-jds-text").nth(3);

//     await TestId.click();

//     await page.waitForTimeout(3000);
// })

// test("Get by Role Link", async ({page}) => {

//     await page.goto("https://www.google.com/");

//     const link=page.getByRole("link", {name:"About",exact:true});

//     await link.click();

//     await page.waitForTimeout(3000);
// })

// test ("Get by Role Button", async({page}) => {
//     await page.goto("https://www.google.com/");

//     const button=page.getByRole("button", {name:"I'm Feeling Lucky"});

//     await button.click();

//     await page.waitForTimeout(3000);
// })

// test ("Get by Role Heading", async({page}) => {
//     await page.goto("https://parabank.parasoft.com/parabank/index.htm");

//     const heading=page.getByRole("heading", {level: 2, name: "Customer Login"});

//     await expect(heading).toBeVisible();

//     await page.waitForTimeout(3000);
// })

// test ("Get by Role Textbox", async({page}) => {
//     await page.goto("https://www.google.com/");

//     const textbox=page.getByRole("combobox", {name: "Search"});

//     await textbox.fill("Abhishek Shah");

//     await page.waitForTimeout(3000);
// })

// test ("Get by role checkbox", async({page}) => {
//     await page.goto("https://www.qa-practice.com/elements/checkbox/mult_checkbox");

//     const checkbox=page.getByRole("checkbox", {name: "Two"});

//     await checkbox.check();

//     await page.waitForTimeout(3000);
// })


test ("Get by role dialog", async ({page}) => {

    await page.goto("https://www.demoblaze.com/");

    const dialog=page.getByRole("dialog", {name: "Log in"});

    await expect(dialog).toBeHidden();

    await page.getByRole('link', { name: 'Log in' }).click();
    await expect(dialog).toBeVisible();

    await page.waitForTimeout(3000);
})