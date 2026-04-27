import {test} from "@playwright/test"
test("timeout", async({page})=>{
   await page.goto("https://www.amazon.com/");
   await page.getByRole("searchbox").fill("shirts") 
   await page.locator("input.a-button-input").click();

   //.waitFor({timeOut : 3000});
   //let arr=await page.locator("//div[@role='row']").allTextContents();
   //console.log(arr);
})