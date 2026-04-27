import {test,chromium} from "@playwright/test"
test("screenshot", async()=> {
    let browser=await chromium.launch();
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://www.youtube.com");
    await page.screenshot({path: "screenshot/ss1.png"});
})