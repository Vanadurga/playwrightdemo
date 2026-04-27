import {test} from "@playwright/test";
import { count } from "node:console";
test("mouse action",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
    await page.getByText("Yes").click({button:'left'});
    await page.waitForTimeout(2000);
})
//perform right click 
test("right click",async({page})=>{
    await page.goto("https://www.softwaretestingmentor.com/automation-practice-page-right-click-demo/");
    await page.locator("//h1[text()='Automation Practice Page – Right Click Demo']").click({button:'right'});
    await page.waitForTimeout(2000);
})
test("double click",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.locator("//button[text()='Copy Text']").click({clickCount:2})
    await page.waitForTimeout(4000);
})
//down and up
//we have a scenario like hold and click on the button
//it is exactly similar to click and hold action
test.only("down and up ",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0");
    await page.locator("//div[@id='circle']").hover()
    await page.mouse.down() //down method is not directly accessible
    await page.waitForTimeout(3000);
    await page.mouse.up();
    await page.waitForTimeout(2000);
})
//forcefully clicking on a button when it was disabled
test("force click",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4");
    await page.locator("//input[@id='submit']").click({force:true});
    await page.waitForTimeout(4000);
    let result=await page.locator("//input[@id='submit']").isChecked()
    console.log(result);
})
//force click using dispatchevent
test("dispatch event",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4");
    await page.locator("//input[@id='submit']").dispatchEvent('click');
    await page.waitForTimeout(3000);
})
//mouse hover actions
test("mouse hover",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0");
    await page.locator("//img[@class='w-5 h-5 mt-5 ml-3 cursor-pointer ']").hover();
    await page.waitForTimeout(2000);
    await page.mouse.move(100,200);
    await page.waitForTimeout(2000);
    
})
test("click with counter",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
    await page.waitForTimeout(2000);
    await page.locator("#btn_a").click({clickCount:2});
    await page.waitForTimeout(3000);
})

