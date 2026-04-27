import {test} from "@playwright/test"
import excel from "exceljs";
import path from "path";
test.only("write data",async({page})=>{
    let book=new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../../tests/Test Data/excel_data.xlsx"));
    let sheet=book.getWorksheet("Sheet6");
    if(!sheet){
        sheet=book.addWorksheet("Sheet6");
    }
    await page.goto("https://www.amazon.in/");
    await page.getByPlaceholder("Search Amazon.in").fill("shoes")
    await page.locator("//div[@class='s-suggestion-container']").first().waitFor();
    let allopt=await page.locator("//div[@class='s-suggestion-container']").allTextContents();
    await page.waitForTimeout(2000);
    console.log(await allopt);
    for(let key of allopt)
    {
        let i=allopt.indexOf(key);
        sheet.getRow(1).getCell(i+1).value=key;

    }

    sheet.getRow(1).getCell(1).value="heelo";
    await book.xlsx.writeFile(path.join(__dirname,"../../tests/Test Data/excel_data.xlsx"));

})