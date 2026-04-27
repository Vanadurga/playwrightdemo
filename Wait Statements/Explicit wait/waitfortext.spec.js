import {test} from "@playwright/test"
test("explicit", async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.getByRole("searchbox").fill("shoes");
    await page.locator('//div[@role="row"]',{hasText:" for woman"}).waitFor();
    let arr=await page.locator('//div[@role="row"]').allInnerTexts();
    console.log(arr);
})