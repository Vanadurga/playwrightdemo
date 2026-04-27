import {test} from "@playwright/test"
test("redbus",async({page})=>{
    await page.goto("https://www.redbus.com/");
    await page.getByPlaceholder("Ex: Paris").fill("nagaram");
})