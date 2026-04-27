import {test,document} from "@playwright/test"
test("wait for function",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.waitForFunction(()=>{
        document.title.includes(`/Amazon/`);
    })

})