import {test} from "@playwright/test"
test("placeholder",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    await page.getByPlaceholder("Search store").fill("computers");
    await page.locator("//button[@type='submit']").first().click();
})