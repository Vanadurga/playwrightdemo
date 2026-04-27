import {test} from "@playwright/test"
import fs from "fs";
let datafile= "../../tests/Test Data/data.json";
let data=JSON.parse(datafile)
test(" ",async({page})=>{
    //one more approach to read the data from jsonfile
    for(let d of data.valid)
    {
        await page.goto(d.rul);
        await page.locator("#username").fill(d.user);
        await page.locator("#password").fill(d.password);
        await page.getByRole("button",{name:"Submit"}).click();
        await page.waitForTimeout(2000);
    let title=await page.title();
    if(title=="Logged In Successfully | Practice Test Automation")
        console.log("valid credentials");
    else
        console.log("invalid credentials");
    }
    for(let d of data.invalid)
    {
        await page.goto(d.rul);
        await page.locator("#username").fill(d.user);
        await page.locator("#password").fill(d.password);
        await page.getByRole("button",{name:"Submit"}).click();
        await page.waitForTimeout(2000);
    let title=await page.title();
    if(title=="Logged In Successfully | Practice Test Automation")
        console.log("valid credentials");
    else
        console.log("invalid credentials");
    }
})
//to avoid code duplication we will go one more approach
test("iterate over json object ",async({page}) =>{
    const data=JSON.parse(fs.readFileSync('C:/P WRIGHT/tests/Test Data/data.json','utf-8'));
    for(let key in data)
    {
        console.log(key);
        for(let d of data[key])
        {
            await page.goto(d.url);
            await page.locator("#username").fill(d.user);
            await page.locator("#password").fill(d.password);
            await page.getByRole("button",{name:"Submit"}).click();
            await page.waitForTimeout(2000);
            let title=await page.title();
            if(title=="Logged In Successfully | Practice Test Automation")
                console.log("valid credentials");
            else
                console.log("invalid credentials");
        }
    }
})