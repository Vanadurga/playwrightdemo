//implementation of POM class for student management system.
import {test} from "@playwright/test"
import SMSSignup from "../../PageObjectModel/SMSSignup.page"
import data from "../../tests/Test Data/SMSlogin.json";
test("sms pom imp",async({page})=>{

    let signup=new SMSSignup(page);
    
    let url=data.url1;
    let Admin_Email=data.email;
    let password=data.password;
    let index=data.index_number;
    let stu_name=data.full_nmae;
    let surname1=data.initial;
    let address1=data.address;
    let Student_email=data.email1;
    let student_phone=data.phone;
    let student_dob=data.dob;
    //let gender1=data.gender1;
    let parentName=data.parent_name;
    let surname2=data.initial2;
    let address2=data.Address;
    let Parent_email=data.email2;
    let parent_phone=data.phone2;
    let parent_dob=data.dob1;
    //let gender2=data.gender2;
    let student_image=data.photo1;
    let parent_image=data.photo2;


    //actual test script

    //step navigate to URL
    await page.goto(url);
    //enter the username
    await signup.usernameTextField.fill(Admin_Email);
    //enter the password
    await signup.passwordTextField.fill(password);
    //click on submit button
    await signup.submitButton.click();
    //handle the alert pop up
    page.once("dialog",async(dialog)=>{
        await dialog.accept();
    })
    //click on student menu
    await signup.studentLink.click();
    //click on add student menu
    await signup.addstudentLink.click();
    //fill the details start with enter the index number of student
    await signup.indexnumberTextField.fill(index);
    //enter the student full name text field
    await signup.fullnameTextField.fill(stu_name);
    //enter the name with initials of student
    await signup.nameInitialTextField.fill(surname1);
    //enter the address of student
    await signup.addressTextField.fill(address1);
    //enter the student email address
    await signup.email1TextField.fill(Student_email);
    //enter the student phone number
    await signup.phone1TextField.fill(student_phone);
     //enter the student date of birth
     await signup.dob1TextField.fill(student_dob);
      //select the gender drop down for student
      await page.locator("//select[@id='gender']").selectOption({label : "Female"});
     //select photo of the studnet
     await signup.studentphotoFileUpload.setInputFiles(student_image);
      //enter parent fullname
      await signup.parentNameTextField.fill(parentName);
    //enter name with initials
    await signup.parentinitialTextField.fill(surname2);
     //enter address
     await signup.parentAddressTextField.fill(address2);
      //enter email text field
      await signup.parentEmailTextField.fill(Parent_email);;
       //enter phone number of parent
       await signup.phone2TextField.fill(parent_phone);
        //enter dob of parent
        await signup.dob2TextField.fill(parent_dob);
         //enter gender of parent
         await page.locator("//select[@id='g_gender']").selectOption({value : "Male"});
          //uploading parent photo
          await signup.parentphtoFileUpload.setInputFiles(parent_image);
           await page.waitForTimeout(2000);
})