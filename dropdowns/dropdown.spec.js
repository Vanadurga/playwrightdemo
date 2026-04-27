//practice for dropdowns
import {test} from "@playwright/test"
test("dropdown",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");
   // await page.locator("#select3").selectOption({value:"India"}); //select through value
    //selectOption -->only used for the dropdowns which were developed using select tag
    await page.waitForTimeout(3000);
    //await page.locator("#select3").selectOption({label :"India"}); //select by using label or visible test
    await page.waitForTimeout(2000);
    //select an element using index value --index always start from 0
    //await page.locator("#select3").selectOption({index : 7});
    await page.waitForTimeout(2000);

    //using directly pass value of visible text
    let options=await page.locator("#select3").allTextContents();
    for(let value of  options)
    {
        await console.log(value+"\n");
    }
    await page.waitForTimeout(2000);
    await page.locator("#select3").selectOption("India");
    let selectOption=await page.locator("#select3").inputValue();
    console.log(selectOption);
    await page.waitForTimeout(2000);


})