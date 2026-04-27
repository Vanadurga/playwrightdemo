import {test} from "@playwright/test"
import SmallCrm from "../../PageObjectModel/SmallCrm.page"
import datafile from "../../tests/Test Data/SmallCrmdata.json"
test("small crm",async({page})=>{
    
    let smallcrm=new SmallCrm(page);
    await page.goto(datafile.url);
    await page.waitForTimeout(2000);
    await smallcrm.nameTextField.fill(datafile.name);
    await page.waitForTimeout(2000);
    await smallcrm.emailIDTextField.fill(datafile.email);
    await page.waitForTimeout(2000);
    await smallcrm.passwordTextField.fill(datafile.password);
    await page.waitForTimeout(2000);
    await smallcrm.repasswordTextField.fill(datafile.repassword);
    await page.waitForTimeout(2000);
    await smallcrm.contactTextField.fill(datafile.contact_no);
    await page.waitForTimeout(2000);
    await smallcrm.radioButton.click();
    await page.waitForTimeout(2000);
    await smallcrm.submitButton.click();
    await page.waitForTimeout(2000);
    await smallcrm.signupButton.click();
    await page.waitForTimeout(2000);
    

})