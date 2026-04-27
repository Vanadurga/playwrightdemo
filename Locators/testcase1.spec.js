/*Open page
Type username student into Username field
Type password Password123 into Password field
Push Submit button
Verify new page URL contains practicetestautomation.com/logged-in-successfully/
Verify new page contains expected text ('Congratulations' or 'successfully logged in')
Verify button Log out is displayed on the new page
*/
import {test} from "@playwright/test"
test("test case1",async({page})=>
{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.locator("//input[@name='username']").fill("incorrectUser");
    await page.locator("//input[@type='password']").fill("Password123 ");
    await page.locator("//button[.='Submit']").click();
}
)