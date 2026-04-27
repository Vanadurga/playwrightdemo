import {test} from "@playwright/test"
test.use({actionTimeout:5000})
test("check ", async({page})=>{
    page.setDefaultTimeout(3000);
    await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0");
    await page.locator("//input[@id='attended']").check();
})
test("fill",async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.locator("//input[@id='name']").fill("vanadurga");

})
test.only("check 2",async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.locator("//button[@id='submit']").click({timeout:1000});
})