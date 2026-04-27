import {test} from "@playwright/test"
test("placeholder",async({page})=>{
    await page.goto("https://www.facebook.com/");
    await page.getByLabel("Email address or mobile number",{exact:true}).fill("vanadurga");
    await page.goto("https://demo.nopcommerce.com/login");
    await page.getByLabel("Email:").fill("vanad@gmail.com");

})