//waitforevent is downloading
import {test} from "@playwright/test"
test("event",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
await page.getByPlaceholder("Enter text here").fill("i am downloading file");
let [download]=await Promise.all([
page.waitForEvent("download"),
page.click("#downloadButton"),
])

console.log(await download.path());

})