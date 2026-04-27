import {test} from "@playwright/test"
test("instance",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage();
    console.log(await context.cookies()); //without launching url if try to get cookies it will return an empty array
    await page.goto("https://www.youtube.com");
   console.log(await context.cookies());
})