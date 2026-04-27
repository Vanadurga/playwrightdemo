//example for custom drop down
import {test} from "@playwright/test"
test("custom drop down",async({page})=>{
    await page.goto("https://www.amazon.in/s?k=shoes&s=price-asc-rank&crid=1RVNF50G810UQ&qid=1773722860&sprefix=shoe%2Caps%2C399&ref=sr_st_price-asc-rank&ds=v1%3Amk%2BuEkCf2R3aswO4S2g6d%2BacniAGfhlFEwBcC1FoyQc");
    await page.locator("#s-result-sort-select").click({force:true});
    await page.locator("//a[@class='a-dropdown-link']").first().waitFor();
    let options=await page.locator("//a[@class='a-dropdown-link']").all();
    for(let key of options)
    {
        let text=await key.textContent();
        if(text.includes("Best "))
        {
            await key.click();
        }
        await page.waitForTimeout(3000);
    }

})
//variable attached to xpath for text
test.only("custom",async({page})=>{
    await page.goto("https://www.amazon.in/s?k=shoes&s=exact-aware-popularity-rank&crid=1RVNF50G810UQ&qid=1773724351&sprefix=shoe%2Caps%2C399&ref=sr_st_exact-aware-popularity-rank&ds=v1%3ANWuEvihh8qWpQIwRg8zEro0LuUjJqjeWdUgn9%2BOqXeM");
    let text="Price: High to Low";
    await page.locator("//a[@class='a-dropdown-link' and text()=`${text}`]").click();
    await page.waitForTimeout(2000);
})