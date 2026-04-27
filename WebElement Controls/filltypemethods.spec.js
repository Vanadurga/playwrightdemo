import {test} from "@playwright/test"
test("fill and type methods",async({page})=>{
    //fill and type methods
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.getByPlaceholder("Enter your name").fill("vanadurga");
    await page.locator("#email").type("vana@gmail.com");
    //click method
    await page.locator("//button[@type='submit']").click();
    await page.pause(3000);

    //innerText() method
    let text=await page.locator("//section[@class='poppins text-[14px]' and text()='Radio Button']").innerText();
    let text1=await page.locator("//section[@class='poppins text-[14px]' and text()='Radio Button']").textContent();
    console.log(text);
    console.log(text1);

    //input value
    let text2=await page.locator("#email").inputValue();
    let text3=await page.getByPlaceholder("Enter your name").inputValue();
    console.log(text2);
    console.log(text3);

    let te=await page.locator("//section[@class='poppins text-[14px]']").allTextContents();
    console.log(te);

    //get attribute methods

})
test.only("all method",async({page})=>{
    await page.goto("https://www.flipkart.com");
    
})