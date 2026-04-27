import { test, expect } from '@playwright/test';

test('Get Amazon title using waitForLoadState', async ({ page }) => {

  await page.goto('https://www.amazon.com');

  // Wait until the page is fully loaded
  await page.waitForLoadState('load');

  // Get the title of the page
  const title = await page.title();

  console.log("Page Title is: " + title);

});