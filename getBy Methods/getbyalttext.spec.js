import {test} from "@playwright/test"
test("alt text",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/");
    await page.getByAltText("nopCommerce demo store",{exact:true}).first().click();
})