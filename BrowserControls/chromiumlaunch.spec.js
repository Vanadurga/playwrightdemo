import {firefox,test} from "@playwright/test"  //it will import chormium and test from node modules
test("browser controls",async({browser})=>{  //anonymous function --means without any name

})
test.only("instance",async() =>{
    let browser=await firefox.launch();
    let context=await browser.newContext()
    let page=await browser.newPage()
    await page.goto("https://www.google.co.in/");
})