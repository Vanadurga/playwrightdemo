import {test} from "@playwright/test"
test("browser controls ",async({page})=>{
    await page.goto("https://www.flipkart.com");
    let size1=await page.viewportSize();
    await page.setViewportSize({width:1000,height:500});
    let size=await page.viewportSize();
    console.log(size1);
    console.log(size);
})