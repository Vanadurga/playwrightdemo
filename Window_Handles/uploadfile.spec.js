//upload files
import {test} from "@playwright/test"
import path from "path";
import fs from "fs";
test("file upload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#singleFileInput").setInputFiles("C:/Users/91833/OneDrive/Desktop/abcde.jpg");
    await page.waitForTimeout(2000);
    await page.getByRole("button",{name:"Upload Single File"}).click();
    await page.waitForTimeout(3000);
    let file_Status=await page.locator("//p[@id='singleFileStatus']").textContent();
    console.log(await file_Status);
})
//upload multiple files
test("multiple files",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#multipleFilesInput").setInputFiles(["C:/P WRIGHT/tests/upload files/re.txt","C:/P WRIGHT/tests/upload files/resume.txt"]);
    await page.waitForTimeout(2000);
    await page.getByRole("button",{name : "Upload Multiple Files"}).click();
    let file_status=await page.locator("#multipleFilesStatus").textContent();
    console.log(await file_status);
    await page.waitForTimeout(2000);
})
//how to upload file from local directory

test.only("file upload local",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.locator("#singleFileInput").setInputFiles("C:/Users/91833/OneDrive/Desktop/abcde.jpg");
    await page.locator("#singleFileInput").setInputFiles([]);
    let text=await page.getByRole("button",{name :"Upload Single File"}).textContent();
    console.log(await text);
    await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/91833/OneDrive/Desktop/b084a5fe-1af2-4dcb-a26c-86a3f0d76266.png","C:/Users/91833/OneDrive/Desktop/abcde.jpg"]);
    await page.locator("#multipleFilesInput").setInputFiles([]);
    let text1=await page.getByRole("button",{name:"Upload Multiple Files"}).textContent();
    console.log(await text1);
    await page.waitForTimeout(5000);
    //how to remove the files which are attached

})

//how to download files
test("download",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.getByPlaceholder("Enter text here").fill("hello i am downloading file");
    await page.locator("#fileName").fill("newfile.txt");
    let [download]=await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button",{name:"Download"}).click()])

    //suppose to check the path of the file which was downloaded
    let download_folder="C:/P WRIGHT/tests/Window_Handles/downloaded_file";
    let filename=download.suggestedFilename();
    await download.saveAs(path.join(__dirname,"../../downloaded_file",filename));
    //console.log(await download.path());
    await page.waitForTimeout(2000);


})
//how do you download to your local system
test("download to local",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.getByPlaceholder("Enter text here").fill("hello i am downloading file");
    await page.locator("#fileName").fill("newfile.txt");
    let [download]=await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button",{name:"Download"}).click()])
     let download_folder="C:/Users/91833/OneDrive/Desktop/Downloads";
    let filename=download.suggestedFilename();
    await download.saveAs(path.join(download_folder,filename));
    //console.log(await download.path());
    await page.waitForTimeout(2000);
})
//without using promise.all() method we can maintain synchronization while downloading the file
test("without promises",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.getByPlaceholder("Enter text here").fill("hello i am downloading file");
    await page.locator("#fileName").fill("file.txt");
    let download=page.waitForEvent("download");
    await page.getByRole("button",{name:"Download"}).click()
    let downloadfile=await download;
    let download_folder="C:/Users/91833/OneDrive/Desktop/Downloads";
     let filename=downloadfile.suggestedFilename();
     let fullpath=path.join(download_folder,filename);
    await downloadfile.saveAs(path.join(download_folder,filename));
    //through the script we have to check whether the particular file is downloaded or not
    if(fs.existsSync(fullpath))
    {
        console.log("file exists in the particular path :")
    }
    else
    {
        console.log("file not exist in the folder");
    }

})