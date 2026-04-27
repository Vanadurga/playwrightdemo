import {test} from "@playwright/test"
test("title",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    await page.getByTitle("")
})