import {chromium,test} from "@playwright/test"
test("screenshot",async({page})=>{
    await page.goto("https://www.google.com/");
    await page.screenshot({path : "screenshot/ss.png"});
    let time=new Date().getTime();
    await page.screenshot({path:`screenshot/screenshot-page-${time}.png`}); //for multiple screenshots
})