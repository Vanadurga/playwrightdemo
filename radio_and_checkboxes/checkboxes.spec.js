import {test,expect} from "@playwright/test"
test("checkbxes",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0");
    await page.locator("#domain_b").check();
    await page.waitForTimeout(2000);

     //using assertions
     await expect(page.locator("#domain_b")).toBeChecked();

      //uncheck method
     await page.locator("#domain_b").uncheck();
     await page.waitForTimeout(2000);

     await expect(await page.locator("#domain_b").isChecked()).toBeFalsy();
     await page.waitForTimeout(2000);
    
})