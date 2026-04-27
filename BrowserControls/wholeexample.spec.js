import {test,chromium} from "@playwright/test"
test("browser control methods",async()=>{
  let browser=await chromium.launch();  //1.chromium launch method
  let context=await browser.newContext(); //2.create fresh browser profile
  let page=await context.newPage();  //3.create new page/tab in the browser context
  await page.goto("https://www.flipkart.com/"); //4. navigates to specified URL
  let title=await page.title(); //5. Will return the title of the webpage
  console.log("Title is ::",title)
  const url=page.url();  //6.Gets the current page URL
  console.log("URL IS ::",url);
  const size=page.viewportSize();  //7.returns the current viewport size
  console.log("Size Is ::",size);
  await page.setViewportSize({width:2000,height:1000}) //8. set the viewport size for the current browser
  let cookies=await context.cookies(); //9. retrieve the cookies from the current context in an array
  let time=new Date().getTime();
  await page.screenshot({path:`screenshot/screen-time${time}.png`})  // 10.Used to take multiple screenshots based on time
  await page.close(); //11. Used to close the browser


})