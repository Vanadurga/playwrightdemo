import {test} from "@playwright/test"
test("browser controls",async({page})=>{
    await page.goto("https://www.flipkart.com");
    //await page.setViewportSize({width:1200, height : 700});
    let size=await page.viewportSize();
    console.log(await size);
    let title=await page.title();
    console.log(await title);
    const url=await page.url();
    console.log(await url);
}
)