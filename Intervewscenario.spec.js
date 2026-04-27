//Clicking a link opens a new tab where you need to validate content. How do you switch and
//validate?
import {test,expect} from "@playwright/test"

test.only('Switch and validate new tab', async ({ page, context }) => {
  await page.goto('https://www.tutorialspoint.com/selenium/practice/browser-windows.php');

  // 1. Setup the listener and click the link concurrently
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),      // Wait for the popup event
    page.getByText('New Tab').click() // Trigger the event (link click)
  ]);

  // 2. Wait for the new page to finish loading
  await newPage.waitForLoadState();

  // 3. Validate content on the new tab
    const title=await newPage.title();
    await expect(title).toBe("Selenium Practice - Web Tables");

  //await expect(newPage).toHaveURL('https://www.tutorialspoint.com/selenium/practice/new-tab-sample.php');
  //await expect(newPage.locator('h1')).toHaveText('Sample New Tab');

  // 4. Switch back or perform actions on the original page
    await page.bringToFront();
    await expect(page).toHaveTitle('Selenium Practice - Browser Windows');
    let url=await page.url();
    console.log(url);
});