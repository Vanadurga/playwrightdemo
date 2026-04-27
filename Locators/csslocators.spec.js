import {test} from "@playwright/test"
test("locators",async({page})=>
{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    //identify username locator
    await page.locator("input#username").fill("student");

    await page.locator("input#password").fill("Password123");

    await page.locator("button#submit").click();

    let title=await page.title();

    await console.log("Title of WebPage is ::",title);

})

//locators by using css selectors 