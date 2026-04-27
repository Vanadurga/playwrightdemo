//reading the data from json file
import {test,expect} from "@playwright/test"
import fs from "fs";
let datafile=fs.readFileSync("C:/P WRIGHT/tests/Test Data/singleTestData.json");
//this json object file we need to convert js object
let data=JSON.parse(datafile);
test("get data from json",async({page})=>{
    //console.log(data.greet);
    data.forEach(d=>{
        console.log(d.name);
    });
})
test("login test using json",async({page})=>{
    const data=JSON.parse(fs.readFileSync('C:/P WRIGHT/tests/Test Data/singleTestData.json','utf-8'));

    await page.goto(data.url);
    await page.fill("#username",data.user);
    await page.fill("#password",data.password);
    await page.getByRole("button",{name:"Submit"}).click();
    await page.waitForTimeout(2000);
    let title=await page.title();
    console.log(await title);

})
//practice programs
test("positive login test",async({page})=>{
     const data=JSON.parse(fs.readFileSync('C:/P WRIGHT/tests/Test Data/singleTestData.json','utf-8'));

    await page.goto(data.url);
    await page.fill("#username",data.user);
    await page.fill("#password",data.password);
    await page.getByRole("button",{name:"Submit"}).click();
    await page.waitForTimeout(2000);
    let url=await page.url();
    console.log(url);
    await expect(url).toBe("https://practicetestautomation.com/logged-in-successfully/");
    let message=await page.locator("//strong[text()='Congratulations student. You successfully logged in!']");
    await expect(message).toContainText("successfully logged in",);
    await console.log("hello");

})

test("login test using json1",async({page})=>{
    const data=JSON.parse(fs.readFileSync('C:/P WRIGHT/tests/Test Data/singleTestData.json','utf-8'));

    await page.goto(data.url);
    await page.fill("#username",data.user);
    await page.fill("#password",data.password);
    await page.getByRole("button",{name:"Submit"}).click();
    await page.waitForTimeout(2000);
    let title=await page.title();
    if(title=="Logged In Successfully | Practice Test Automation")
        console.log("valid credentials");
    else
        console.log("invalid credentials");
})
//reading multiple set of data from json file
test.only("multiple set of data",async({page})=>{
    const data=JSON.parse(fs.readFileSync('C:/P WRIGHT/tests/Test Data/singleTestData.json','utf-8'));
   /* data.forEach(d=>{
        let url=d.url;
        let username=d.username;
        let password=d.password;
    }) */  //for each loop is not working why because inside for each we unable to write async
    for(let testdata of data)
    {
        let url=testdata.url;
        let user=testdata.user;
        let pass=testdata.password;
        await page.goto(url);
        await page.fill("#username",user);
        await page.fill("#password",pass);
        await page.getByRole("button",{name:"Submit"}).click();
    await page.waitForTimeout(2000);
    let title=await page.title();
    if(title=="Logged In Successfully | Practice Test Automation")
        console.log("valid credentials");
    else
        console.log("invalid credentials");

    }


})