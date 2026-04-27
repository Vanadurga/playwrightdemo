import {test,expect} from "@playwright/test"
test("dialogs",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.getByRole("button",{name :'Simple Alert'}).click();
    await page.waitForTimeout(2000);
    await page.getByRole('button',{name : 'Confirmation Alert'}).click();
    await page.waitForTimeout(2000);
    await page.getByRole('button',{name : 'Prompt Alert'}).click();
    await page.waitForTimeout(2000);

    //By default, dialogs are auto-dismissed by Playwright, so you don't have to handle them. However, 
    // you can register a dialog handler before the action that triggers the dialog to either 
    // dialog.accept() or dialog.dismiss() it.
    //page.on('dialog', dialog => dialog.accept());
    //await page.getByRole('button').click();

})

//VALIDATING THE CONFIRMATION POP UP
test("confirm ",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.getByRole("button", {name :'Confirmation Alert'}).click();
    await expect(page.locator("#demo")).toContainText("Cancel");
    await page.waitForTimeout(2000);

    await page.getByRole("button",{name : "Prompt Alert"}).click();
    await expect(page.locator("#demo")).toContainText("cancelled ");
    await page.waitForTimeout(2000);
})

//instead of working on above way
//we will work another way that i want display the dialog and see the options based on that
//decide the script based on accept or reject

//to work with dialogs we have 2 types of listeners 
//In Playwright, page.on() and page.once() are event listeners used to handle browser
// page events like requests, dialogs, downloads, etc.
//page.on() --> Listens to an event continuously (multiple times)
//page.once() --> Listens to an event only one time, then stops automatically

test("handling dialogs",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    //by default dialogs are auto dismissed in playwright
    //instead of that i want to handle the dialogs and i want to 
    //interact with the dialogs
    //dialog is the event
    //page.on()->is a event listener will handle the dialog handler
    //page.on("dialog",(dialog)=>{dialog.accept("abc")})  -->to handle the prompt alert
    page.on("dialog",async(dialog)=>{
        if(dialog.type()=='alert') {
            await dialog.accept();
         }
            else if(dialog.type()=='confirm'){
                await dialog.accept();
            }
            else if(dialog.type()=='prompt')
            {
                await dialog.accept("abc");
            }
        })
    await page.getByRole("button",{name :'Simple Alert'}).click();
    await page.waitForTimeout(3000);
    await page.getByRole("button", {name :'Confirmation Alert'}).click();
    await page.waitForTimeout(2000);
    await expect(await page.locator("#demo")).toContainText("OK")
    await page.getByRole("button",{name : "Prompt Alert"}).click();
    await expect(await page.locator("#demo").textContent()).toBe("Hello abc! How are you today?");
    await page.waitForTimeout(2000);
})

//if suppose i want to validate the message printed by alert
//we have to go down process
//dialog.message method --In Playwright (JavaScript), dialog.message() is used to get the text message 
// displayed inside a browser dialog box (like alert, confirm, or prompt).

test("handling dialogs1",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    page.on("dialog",async(dialog)=>{
        if(dialog.type()=='alert') {
            await dialog.accept();
            console.log(await dialog.message());
         }
            else if(dialog.type()=='confirm'){
                await dialog.accept();
                console.log(await dialog.message());
            }
            else if(dialog.type()=='prompt')
            {
                await dialog.accept("tom");
                console.log(await dialog.message());
                console.log(await dialog.defaultValue()); 
                //In Playwright (JavaScript), dialog.defaultValue() is used to get the default text 
                // present in a prompt dialog input field.
        
            }
        })
    await page.getByRole("button",{name :'Simple Alert'}).click();
    await page.waitForTimeout(3000);
    await page.getByRole("button", {name :'Confirmation Alert'}).click();
    await page.waitForTimeout(2000);
    await expect(await page.locator("#demo")).toContainText("OK")
    await page.getByRole("button",{name : "Prompt Alert"}).click();
    await expect(await page.locator("#demo").textContent()).toBe("Hello tom! How are you today?");
    await page.waitForTimeout(2000);
})

test("dialogs2",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    page.on("dialog",async(dialog)=>{
        if(dialog.type()=='alert')
        {
            await dialog.accept();
        }
        else if(dialog.type()=='confirm')
        {
            await dialog.accept();
        }
        else if(dialog.type()=='prompt')
        {
            if(dialog.defaultValue()=='tom')
            {
                console.log(await dialog.defaultValue());
            }
            else
                await dialog.accept("tom");
        }
    })
    await page.getByRole("button",{name :'Simple Alert'}).click();
    await page.waitForTimeout(3000);
    await page.getByRole("button", {name :'Confirmation Alert'}).click();
    await expect(await page.locator("#demo")).toContainText("OK")
    await page.waitForTimeout(2000);
    await page.getByRole("button",{name : "Prompt Alert"}).click();
    await expect(await page.locator("#demo").textContent()).toBe("Hello tom! How are you today?");
    await page.waitForTimeout(2000);
})

//summarize points
//dialogs are the javascript popups which are
//page level pop-ups this are auto dismissed by playwright
//page.on()--> event listener which event it listens to means dialogs
//dialog is event on page object
//page.on()-->write before the actual dialog event is triggered.

test.only("dialogs using page.once method",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.getByRole("button",{name :'Simple Alert'}).click();
    await page.waitForTimeout(2000);
    await page.getByRole("button", {name :'Confirmation Alert'}).click();
    await page.waitForTimeout(2000);
    page.once("dialog",async(dialog)=>{
        await dialog.accept("djldjfj");
    })
    await page.getByRole("button",{name : "Prompt Alert"}).click();
     let text1=await page.locator("#demo").textContent();
     console.log(await text1)
    await page.waitForTimeout(2000);
    await page.reload();
    await page.getByRole("button", {name :'Prompt Alert'}).click();
    await page.waitForTimeout(2000);
    let text=await page.locator("#demo").textContent();
    console.log(await text);
    await page.waitForTimeout(2000);

})
//difference between page.on() and page.once()
//Both page.on() and page.once() are event listeners used to handle events like
//dialogs, request, response etc.
//page.on() --> runs every time the event occurs
//page.once() --> runs only once
//page.on() --> will stay active until manually removed
//page.once()--> automatically removed after first execution
//page.on()--> use case Repeated events(multiple dialog requests)  when test Multiple alerts in a workflow
//page.once()--> use case one time events (single popup,first dialog) --Handling one-time popup