//auto suggestion drop down 
import {test} from "@playwright/test"
test("Auto Suggest",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("#twotabsearchtextbox").fill("shoes");
    await page.waitForSelector("//div[@class='s-suggestion-container'][1]");
    let all_suggestions=await page.locator("//div[@class='s-suggestion-container']").all();
    for(let option of all_suggestions)
    {
        let text=await option.textContent();
        if(text.includes(" men formal"))
        {
            option.click();
        }

    }
    await page.waitForTimeout(2000);
})

//one more approach to select the auto suggestion using keyboard arrow keys

test.only("auto using keyboard",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(2000);
    await page.getByPlaceholder("Search Amazon.in").fill("shoes");
    await page.waitForTimeout(2000);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(3000);

})