//what is notification pop-up -->(browser level feature/browser native pop up)
//A notification pop-up is appears on the screen to inform the user about 
//some event,update or action
//a temporary message box
//appears usually at top,bottom or corner of a webpage.
//used to notify not to block user actions.
import {test} from "@playwright/test"
test.only("notification ",async({browser})=>{
    let context=await browser.newContext();
    let page=await context.newPage();
    //playwright automatically denies the notifications also
    //all the notifications are auto-denied by play-wright
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0");
    await page.getByRole("button",{name :'Notification'}).click();
    //to return the permission status of notification we need to interact with the
    //javascript which is present inside a browser
    //validation of permission status
    let result=await page.evaluate(()=>{
       return  Notification.requestPermission();
    })
    console.log(`permission result : ${result}`);
})
//output : permission denied

//instead of denying i want to check the notification
test.only("notif",async({browser})=>{
    let context=await browser.newContext({permissions :['notifications','microphone','geolocation','camera']})
    let page=await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0");
    await page.getByRole("button",{name :'Notification'}).click();
     let result=await page.evaluate(()=>{
       return  Notification.requestPermission();
    })
    console.log(`permission result : ${result}`);
    //revoke all permissions
    await context.clearPermissions();
    let result2=await page.evaluate(()=>{return Notification.requestPermission()})
    console.log(`permissions :${result2}`);
})

//under configuration file goto use add the permissions
//use { permissions :["notifications"]} //globally granting the notifications
//no need to mention in newContext 