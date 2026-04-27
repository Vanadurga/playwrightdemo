//one more example for auto suggestion in flipkart searching for watches
import {test} from "@playwright/test"
test("auto ",async({page})=>{
    await page.goto("https://www.flipkart.com/");
    await page.waitForTimeout(2000);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(2000);
    await page.fill('input[name="q"]', 'watches');
    await page.waitForSelector("//div[@class='XIrhM_'][1]");
    let auto_sugg=await page.locator("//div[@class='XIrhM_']").all();
    for(let value of auto_sugg)
    {
        let text=await value.textContent();
        if(text.includes("Bracelet Watches: Trending Now "))
        {
            value.click();
        }
    }
    await page.waitForTimeout(5000);
})

