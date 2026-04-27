//searching webelements for demo webshop website
import {test,chromium} from "@playwright/test"
test("demo web shop",async()=>{
    let browser = await chromium.launch();
    let context=await browser.newContext();
    let page=await context.newPage();
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByText("Register").click();
    await page.locator("input#gender-female").click();
    await page.locator("#FirstName").fill("vanadurga");
    await page.locator("#LastName").fill("peduru");
    await page.locator("//input[@name='Email']").fill("vanadurga@gmail.com");
    await page.locator("//input[@id='Password']").fill("vanadurga");
    await page.locator("//input[@name='ConfirmPassword']").fill("vanadurga");
    await page.locator("#register-button").click();

})