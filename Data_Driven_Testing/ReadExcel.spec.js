//reading the data from excel
import {test} from "@playwright/test"
import excel from "exceljs";
import path from "path";
test("read excel single data",async({page})=>{
    let book=new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../../tests/Test Data/excel_data.xlsx"));
    let sheet=await book.getWorksheet("Sheet1");
    let data=await sheet.getRow(1).getCell(1).toString();
    console.log(data);

})

test("read multiple data",async({page})=>{
    let book=new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../../tests/Test Data/excel_data.xlsx"));
    let sheet=book.getWorksheet("Sheet2");
    //for reading multiple data
    for(let row=1;row<=sheet.actualRowCount;row++)
    {
        for(let col=1;col<=sheet.actualColumnCount;col++)
        {
            let data=sheet.getRow(row).getCell(col).toString();
            console.log(data);
        }
    }
})
//multiple applications to practice
//http:////49:249.28.218.8081/

test.only("crm application",async({page})=>{
    //get first all the test data from workbook
    let book=new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../../tests/Test Data/excel_data.xlsx"));
    let sheet=book.getWorksheet("Sheet3");
    let alldata=[]
    for(let r=1;r<=sheet.actualRowCount;r++)
    {
        let row=sheet.getRow(r);
        let url=row.getCell(1).toString();
        let username=row.getCell(2).toString();
        let password=row.getCell(3).toString();
        alldata.push({url:url,user:username,pass:password})
    }
    console.log(alldata);
    for(let value of alldata)
    {
        await page.goto(value.url);
        await page.waitForTimeout(2000);
        await page.getByRole("link",{name:"CRM"}).click();
        await page.waitForTimeout(2000);
        let p2=page.waitForEvent("popup");
        await page.locator("//a[text()='V-Tiger']").click();
        let page2=await p2;
        await page2.locator("//input[@name='user_name']").fill(value.user);
        await page2.waitForTimeout(2000);
        await page2.locator("//input[@name='user_password']").fill(value.pass);
        await page2.waitForTimeout(2000);
        await page2.locator("#submitButton").click();
        await page2.waitForTimeout(2000);
        
    }

})

