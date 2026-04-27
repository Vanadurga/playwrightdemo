import {test,chromium} from "@playwright/test"
test("browser controls", async() =>
{
    let browser=await chromium.launch();
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://www.amazon.com");
    
    let title=await page.title();
    console.log(title);
})