import {test,expect} from "@playwright/test"
test("fixturs",async({page})=> {

await page.goto('https://www.amazon.in');

await page.waitForLoadState('domcontentloaded');

await expect(page).toHaveTitle(/Amazon/);

console.log(await page.title());

})