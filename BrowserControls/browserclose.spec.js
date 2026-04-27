import {test,chromium} from "@playwright/test"
test("close",async()=> {
    let browser=await chromium.launch();
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://www.youtube.com/");
    await browser.close();
})