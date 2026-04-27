import {test} from "@playwright/test"
test("xpath",async({page})=> {
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.locator("//input[@id='username']");
    await page.locator("//input[@name='password']");
    await page.locator("//button[@id='submit']");
    let title=await page.title();
    await console.log("Title of the webpage is ::",title);
})