import {test,expect} from "@playwright/test"
test("radio button",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0");
    await page.locator("//input[@id='attended']");
    await page.waitForTimeout(2000);
    //asserting
    //console.log(await page.locator("//input[@id='attended']").isChecked()); //it is not for asserting only for checking
   // await expect(await page.locator("//input[@id='attended']")).toBeChecked();
    await expect(await page.locator("//input[@id='attended']").isChecked()).toBeFalsy();


})
//click and check methods both will work with radio buttons
