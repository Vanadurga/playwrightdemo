import {test} from "@playwright/test"
test("new tab",async({browser})=>{
    //creating multi tab manually
    let context=await browser.newContext();
    let page1=await context.newPage();
    await page1.goto("https://www.flipkart.com/");
    let page2=await context.newPage();
    await page2.goto("https://www.amazon.in/");
    
})
//opening new tab  via user actions

test("launching new tab",async({browser})=>{
    //navigating from one tab to another tab
    let context=await browser.newContext();
    let page1=await context.newPage();
    await page1.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off");
    await page1.click("(//a[@class='CIaYa1'])[1]");
    await page1.waitForTimeout(3000);
})

//another example
test("click tabs",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off");
    await page.click("(//a[@class='CIaYa1'])[1]");
    await page.waitForTimeout(3000);
    await page.goto("https://www.redbus.in/");
    await page.click("//a[text()='Contact us']");
    await page.waitForTimeout(3000);
   // await page.click("//span[text()='Account']");
})

//handling multiple tabs
test("multiple tabs",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off");
    await page.waitForTimeout(3000);
    let [page2]=await Promise.all([
    page.waitForEvent('popup'),
    page.click("(//a[@class='CIaYa1'])[1]") ])
    await page.waitForTimeout(2000)
    console.log(await page2.url())

    await expect(page2.url()).not.toBe("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off")
})

//handling multiple tabs another example
test("multiple",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://www.redbus.in/");
    let [page2]=await Promise.all([
        page.waitForEvent("popup"),
        page.click("//a[text()='Contact us']")
    ]) 
     await page2.click("#account_dd");
     await page.waitForTimeout(2000);
})

//handling multiplw windows

test("Multiple Windows",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2");
    let [window2]=await Promise.all([
        page.waitForEvent("popup"),
        page.click("//button[text()='Shop Now']")
    ])
    await window2.click("//button[text()='Add to Cart']");
    await page.waitForTimeout(3000);
    let title=await page.title();
    await expect(await window2.title().not.toBe(title))
})

//handling multiple windows

test("handle multiple windows",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2");
    let windowTitle=await page.title();
    let [newWindow]=await Promise.all([
        page.waitForEvent("pop up"),
        page.locator("//button[text()='Shop Now']").click()])
    await page.waitForTimeout(2000);
    await newWindow.locator("//button[text()='Add to Cart']").click();
    await page.waitForTimeout(2000);
    await expect( await newWindow.title()).not.toBe(windowTitle);

    await page.waitForTimeout(2000);
})

