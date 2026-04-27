import {test} from "@playwright/test"
import signuppage from "../../PageObjectModel/signupform.page";
import testdata from "../../tests/Test Data/RegisterForm.json";
//implementation class for signup for signup page
test("signup form",async({page})=>{

    let signup=new signuppage(page);
    let url=testdata.url;
    let firstname=testdata.First_name;
    let lastname=testdata.Last_Name;
    let email=testdata.Email;
    let password=testdata.Password;
    await page.goto(url);
    await signup.firstnameTextField.fill(firstname);
    await signup.lastnameTextField.fill(lastname);
    await signup.emailTextField.fill(email);
    await signup.passwordTextField.fill(password);
    await signup.signupButton.click();
    await page.waitForTimeout(2000);

})