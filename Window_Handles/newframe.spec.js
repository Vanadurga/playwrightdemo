//handling frames
import {test,expect} from "@playwright/test";
test("handling frames",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    //total frames
    let frames_count=await page.frames();
    console.log("Total Frames ::"+frames_count.length);
    //iterating over all the frames
    for(let frame of frames_count)
    {
        console.log(await frame.title());
    }
    console.log(await page.title());
})

//approach 1 to locate frame 
//----------A1--USING-FRAME METHOD--IT ACCEPTS NAME ATTRIBUTE AND URL 

test("locating forame",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    let frame1=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"});
    await frame1.locator("//input[@name='mytext1']").fill("vanadurga");
    await expect(await frame1.locator("//input[@name='mytext1']").inputValue()).toContain("vanadurga");
})

//---------2. Approach using frame.locator------------
test("2nd method",async({page})=>
{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    let frame1=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"});
    await frame1.locator("//input[@name='mytext1']").fill("vanadurga");
    await page.waitForTimeout(3000);
    await expect(await frame1.locator("//input[@name='mytext1']").inputValue()).toContain("vanadurga");
    const frame=await page.frameLocator("//frame[@src='frame_4.html']").locator("//input[@name='mytext4']");
    await frame.fill("vana");
    await page.waitForTimeout(2000);
    //contentFrame()---> This method is going to return the frame object on which frame you are using.
    //=====================3. Approach =============
    let frame2=await page.locator("//frame[@src='frame_2.html']").contentFrame();
    await frame2.locator("//input[@name='mytext2']").fill("yajushi");
    await page.waitForTimeout(3000);

    //await page.locator("//div[@class='ulDsOb' and .='I am a human']").fill("vanadurga"); -->error
    //it's not possible to enter into nested frames driectly

})

//handling nested frames or frame within a frame

test.only("iframes",async({page})=>{
    await page.goto("https://ui.vision/demo/webtest/frames/");
    let frame3=await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"});
    let button=await frame3.frameLocator("//iframe").locator("//div[@class='ulDsOb' and .='I am a human']");
    await button.click();
    await page.waitForTimeout(2000);
    console.log(await button.textContent());
    await page.waitForTimeout(2000);
})

