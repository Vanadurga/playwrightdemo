//implementing pom class
import {test} from "@playwright/test"
import loginpage from "../../PageObjectModel/loginpage.page";
import logindata from  "../../tests/Test Data/logintest.json";
test("loging page pom",async({page})=>{
    let linpage=new loginpage(page);
    let url=logindata.url;
    let user=logindata.username;
    let pass=logindata.password;
    //launch url
    await page.goto(url);
    //pass username
    await linpage.usernameTextField.fill(user)
    //pass password
    await linpage.passwordTextField.fill(pass);
    //click on submit button
    await linpage.submitButton.click();
    await page.waitForTimeout(2000);
})