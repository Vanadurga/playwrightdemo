//keyboard Actions
import {test} from "@playwright/test"
test("keyboard actions",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.locator("#name").fill("vanadurga");
    //type
    await page.locator("#name").type("peduru");
    await page.locator("#name").click();
    await page.keyboard.type("vanadurga");
    await page.waitForTimeout(2000);
    //using keyboard actions
    //inserttext method-->cannot use directly with textfield
    //control has to be in text field
    await page.locator("#name").click();
    await page.keyboard.insertText("vanadurga");
    await page.waitForTimeout(2000);

    await page.locator("#name").fill("vana");
    await page.waitForTimeout(5000);
})
//down and up() method
test("keyboard up method",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.locator("#name").click();
    await page.keyboard.insertText("vanadurga");
    await page.waitForTimeout(2000);
    await page.keyboard.down("Space");
    await page.keyboard.insertText("peduru");
    await page.keyboard.up("Space");
    await page.keyboard.press("Tab");
    await page.keyboard.insertText("vanadurga@gmail.com");
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Control+V");
    await page.waitForTimeout(2000);

})

//for scrolling up and down using keyboard actions
test("scroll using keyboard actions",async({page})=>{
     test.slow();
    await page.goto("https://www.amazon.in/");
    for(let i=1;i<=10;i++)
    {
        await page.keyboard.press("ArrowDown");
    }
    await page.waitForTimeout(2000);
    for(let i=1;i<=5;i++)
    {
        await page.keyboard.press("ArrowUp");
    }
    await page.waitForTimeout(3000);
})

//difference between locator.press() and page.,keyboard.pres()
test.only("press and keypress",async({page})=>{
    test.slow();
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    //await page.locator("#name").press("Tab");
    for(let i=0;i<6;i++){
    await page.keyboard.press("Tab");
    }
    await page.waitForTimeout(10000);

})

//type("string");
//insertText("");
//press("A"+"B"+"C");