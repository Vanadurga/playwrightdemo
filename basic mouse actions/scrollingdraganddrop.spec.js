//scrolling and drag and drop actions
import {test} from "@playwright/test"
test("scrolling using wheel method",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
    await page.waitForTimeout(2000);
    await page.mouse.wheel(0,1000);  //moving in down direction
    await page.waitForTimeout(3000);
    await page.mouse.wheel(0,-500);  //moving in up direction
    await page.waitForTimeout(2000);
})

test("Horizontal Scroll",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabHorizontal");
    await page.waitForTimeout(2000);
    await page.mouse.wheel(300,500);
    await page.waitForTimeout(3000);
    await page.mouse.wheel(-1000,0);
    await page.waitForTimeout(2000);
})
//scroll to particular web element

test("scroll to element",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
    await page.waitForTimeout(2000);
    await page.locator("//input[@type='checkbox']").scrollIntoViewIfNeeded();
    await page.waitForTimeout(3000);
})

//without using scrollintoviewifneeded method automatically playwright will scroll the element using auto wait

test("auto scroll",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical");
    await page.waitForTimeout(2000);
    await page.locator("//input[@type='checkbox']").click();
    await page.waitForTimeout(2000);
})

//drag and drop 
test("drag and drop",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0");
    await page.getByText("Drag Me").hover();
    await page.waitForTimeout(2000);
    await page.mouse.down(); //select and hold
    await page.mouse.move(600,300);
    await page.mouse.up();
    await page.waitForTimeout(2000);
})

//another drag and drop
//drag one element into another element

test("drag and dropping item",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
    await page.waitForTimeout(2000);
    await page.locator("//div[text()='Mobile Charger']").hover();
    await page.waitForTimeout(2000);
    await page.mouse.down();
    await page.waitForTimeout(2000);
    await page.locator("//div[text()='Mobile Accessories']/parent::div").hover();
    await page.mouse.up();
    await page.waitForTimeout(1000);

})

//another example for drag and drop the file in one location
test("drag and drop1 item",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.locator("//p[text()='Drag me to my target']").hover();
    await page.mouse.down();
    await page.locator("//p[text()='Drop here']").hover();
    await page.mouse.up();
    await page.waitForTimeout(4000);


})

//another example for drag and drop

test("drag1",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.getByText("Youtube").scrollIntoViewIfNeeded();
    await page.waitForTimeout(4000);
})

//another method --dragging an element
//dropping it into target element

test("moving taking location",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2");
    await page.locator("//div[text()='Mobile Charger']").hover();
    await page.waitForTimeout(2000);
    await page.mouse.down();
    await page.waitForTimeout(2000);
    let box=await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox();
    await page.mouse.move(box.x,box.y);
    await page.mouse.up();
    await page.waitForTimeout(2000);
})

//another example for 

test.only("drag2",async({page})=>{
    //await page.goto(""
    )
})

page.locator.dragAndDrop("drag",drop);