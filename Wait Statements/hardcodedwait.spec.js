import {test} from "@playwright/test"
test.skip("hardcoded wait",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.waitForTimeout(10000);
    await page.locator("//input[@id='username']").fill("student");
    await page.waitForTimeout(5000);
    await page.locator("//input[@id='password']").fill("Password123");
    await page.waitForTimeout(2000);
    await page.locator("//button[@id='submit']").click();
    await page.waitForTimeout(4000);
})

test.only("auto suggestion",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.getByRole("searchbox").fill("shoes");
    await page.waitForTimeout(2000); //To avoid the flaky tests
    let con=await page.locator("//div[@role='row']").allTextContents();
    console.log(con);

})